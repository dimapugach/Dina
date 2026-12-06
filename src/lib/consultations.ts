import "server-only";
import { buildIcs, formatInTz } from "@/lib/booking";
import { sendEmail, layout, T, fill, stripTags, esc } from "@/lib/email";
import { env } from "@/lib/env";
import { getSettings } from "@/lib/settings";
import { baseDictionary } from "@/lib/i18n/dictionaries";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import { services } from "@/content/services";

export type ConsultationRow = {
  id: string; first_name: string; last_name: string; email: string; phone: string; insurance_type: string | null;
  language: Locale; format: "phone" | "video" | "in_person"; starts_at: string; ends_at: string; client_timezone: string; locale: Locale; status: string;
};

export function topicLabel(locale: Locale, slug: string | null) {
  return services.find((s) => s.slug === slug)?.content[locale].title ?? (slug || "—");
}

export async function consultationEmail(kind: "confirm" | "reschedule" | "remind" | "cancel", c: ConsultationRow, manageToken?: string) {
  const settings = await getSettings();
  const loc = c.locale;
  const t = T[loc];
  const d = baseDictionary(loc);
  const when = formatInTz(c.starts_at, c.client_timezone, localeMeta[loc].intl);
  const formatText = d.booking.formats[c.format] + (c.format === "in_person" && settings.booking.inPersonAddress ? ` — ${settings.booking.inPersonAddress}` : "") + (c.format === "video" && settings.booking.videoLink ? ` — ${settings.booking.videoLink}` : "");
  const manageUrl = manageToken ? `${env.siteUrl}/${loc}/book/manage?token=${encodeURIComponent(manageToken)}` : null;
  const intro = kind === "remind" ? t.remindBody : kind === "cancel" ? t.cancelBody : t.bookBody;
  const title = kind === "remind" ? t.remindTitle : kind === "cancel" ? t.cancelTitle : t.bookTitle;
  const subject = kind === "remind" ? t.remindSubject : kind === "cancel" ? t.cancelSubject : kind === "reschedule" ? t.reschedSubject : t.bookSubject;
  const body = `<p>${fill(intro, c.first_name)}</p>
    ${kind !== "cancel" ? `<table cellpadding="6"><tr><td style="color:#51627A">${esc(t.when)}</td><td><b>${esc(when)}</b></td></tr>
    <tr><td style="color:#51627A">${esc(t.format)}</td><td><b>${esc(formatText)}</b></td></tr>
    <tr><td style="color:#51627A">${esc(d.booking.topic)}</td><td><b>${esc(topicLabel(loc, c.insurance_type))}</b></td></tr></table>` : ""}
    ${manageUrl && kind !== "cancel" ? `<p style="margin-top:20px"><a href="${manageUrl}" style="background:#176B59;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">${esc(t.manage)}</a></p>` : ""}`;
  const ics = buildIcs({
    uid: c.id, start: c.starts_at, end: c.ends_at, sequence: kind === "reschedule" ? Math.floor(Date.now() / 1000) : 0, cancel: kind === "cancel",
    summary: `${d.booking.title} — Dina Griman`, description: `${formatText}\n${manageUrl ?? ""}`,
    location: c.format === "in_person" ? settings.booking.inPersonAddress : c.format === "video" ? settings.booking.videoLink : undefined,
  });
  const attachments = kind === "remind" ? undefined : [{ filename: "consultation.ics", content: ics, contentType: "text/calendar" }];
  return sendEmail({ to: c.email, subject, html: layout(loc, title, body), text: stripTags(body), attachments, replyTo: settings.contact.email || undefined });
}

export async function notifyBroker(kind: "booked" | "rescheduled" | "cancelled", c: ConsultationRow) {
  const settings = await getSettings();
  const to = settings.notifications.leadEmails.length ? settings.notifications.leadEmails : env.adminEmail ? [env.adminEmail] : [];
  if (!to.length) return false;
  const when = formatInTz(c.starts_at, settings.booking.timezone, "en-CA");
  const html = `<p><b>${esc(c.first_name)} ${esc(c.last_name)}</b> — ${kind}</p>
    <p>${esc(when)} · ${esc(c.format)} · ${esc(c.language.toUpperCase())} · ${esc(topicLabel("en", c.insurance_type))}</p>
    <p>${esc(c.phone)} · ${esc(c.email)}</p>
    <p>Client time zone: ${esc(c.client_timezone)}</p>
    <p><a href="${env.siteUrl}/admin/consultations">Open consultations</a></p>`;
  return sendEmail({ to, subject: `Consultation ${kind}: ${c.first_name} ${c.last_name} — ${when}`, html: layout("en", `Consultation ${kind}`, html), text: stripTags(html) });
}
