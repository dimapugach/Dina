import "server-only";
import { adminDb } from "@/lib/supabase/admin";
import { encrypt, hashIp } from "@/lib/crypto";
import { clientIp } from "@/lib/request";
import { sendEmail, layout, T, fill, stripTags, esc } from "@/lib/email";
import { env } from "@/lib/env";
import { getSettings } from "@/lib/settings";
import { baseDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export type NewLead = {
  source: "quote" | "contact" | "calculator" | "travel" | "visitors" | "super_visa" | "booking";
  firstName: string; lastName: string; email: string; phone: string;
  province?: string | null; insuranceType?: string | null; preferredLanguage?: Locale; contactMethod?: string | null;
  message?: string; details?: Record<string, unknown>; locale: Locale;
};

/** Saves a lead and sends notifications. Throws if the database insert fails (never fakes success). */
export async function createLead(l: NewLead): Promise<{ id: string; clientEmailed: boolean }> {
  const db = adminDb();
  if (!db) throw new Error("database not configured");
  const dict = baseDictionary(l.locale);
  const { data, error } = await db.from("leads").insert({
    source: l.source,
    first_name: l.firstName, last_name: l.lastName, email: l.email.toLowerCase(), phone: l.phone,
    province: l.province ?? null, insurance_type: l.insuranceType ?? null,
    preferred_language: l.preferredLanguage ?? l.locale, contact_method: l.contactMethod ?? null, locale: l.locale,
    message_enc: encrypt(l.message), details: l.details ?? {},
    consent_contact: true, consent_text: dict.forms.consent,
    ip_hash: hashIp(await clientIp()),
  }).select("id").single();
  if (error || !data) throw new Error(error?.message || "insert failed");

  const settings = await getSettings();
  // Admin notification — intentionally WITHOUT the free-text message (may contain sensitive data).
  const recipients = settings.notifications.leadEmails.length ? settings.notifications.leadEmails : env.adminEmail ? [env.adminEmail] : [];
  if (recipients.length) {
    const rows: [string, string][] = [
      ["Name", `${l.firstName} ${l.lastName}`], ["Source", l.source], ["Insurance type", l.insuranceType || "—"],
      ["Province", l.province || "—"], ["Language", l.preferredLanguage || l.locale], ["Contact method", l.contactMethod || "—"],
      ["Phone", l.phone], ["Email", l.email],
    ];
    const html = `<table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#51627A">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("")}</table>
      <p style="margin-top:20px"><a href="${env.siteUrl}/admin/leads/${data.id}" style="background:#176B59;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Open in admin panel</a></p>
      <p style="font-size:12px;color:#51627A">Messages and details are visible only in the secure admin panel.</p>`;
    await sendEmail({ to: recipients, subject: `New ${l.source.replace("_", " ")} request — ${l.firstName} ${l.lastName}`, html: layout("en", "New website request", html), text: stripTags(html), replyTo: l.email });
  }

  let clientEmailed = false;
  if (settings.notifications.sendClientConfirmations) {
    const t = T[l.locale];
    const body = `<p>${fill(t.leadBody, l.firstName)}</p>`;
    clientEmailed = await sendEmail({ to: l.email, subject: t.leadSubject, html: layout(l.locale, t.leadTitle, body), text: stripTags(body), replyTo: settings.contact.email || undefined });
  }
  return { id: data.id, clientEmailed };
}
