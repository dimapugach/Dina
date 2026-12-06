import { NextResponse } from "next/server";
import { bookingSchema, flattenErrors } from "@/lib/validation";
import { fail, guardPublicPost, readJson } from "@/lib/api";
import { availableSlots } from "@/lib/booking";
import { getSettings } from "@/lib/settings";
import { adminDb } from "@/lib/supabase/admin";
import { encrypt, newToken, sha256 } from "@/lib/crypto";
import { createCalendarEvent } from "@/lib/google";
import { consultationEmail, notifyBroker, topicLabel, type ConsultationRow } from "@/lib/consultations";

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail("validation", 400);
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) return fail("validation", 422, flattenErrors(parsed.error));
  const blocked = await guardPublicPost("booking", parsed.data, 4, 3600);
  if (blocked) return blocked;
  const d = parsed.data;
  const settings = await getSettings();
  if (!settings.booking.enabled) return fail("notConfigured", 503);
  if (!settings.booking.formats.includes(d.format)) return fail("validation", 422, { format: "required" });

  // Server re-checks the slot is still available (never trust the client).
  const startIso = new Date(d.startsAt).toISOString();
  const slots = await availableSlots(settings.booking);
  if (!slots.includes(startIso)) return fail("slotTaken", 409);
  const endIso = new Date(Date.parse(startIso) + settings.booking.slotMinutes * 60_000).toISOString();

  const db = adminDb()!;
  const token = newToken();
  // Create a lead too, so every inquiry appears in one pipeline (status: consultation scheduled).
  let leadId: string | null = null;
  try {
    const lead = await db.from("leads").insert({
      source: "booking", first_name: d.firstName, last_name: d.lastName, email: d.email.toLowerCase(), phone: d.phone,
      insurance_type: d.insuranceType, preferred_language: d.language, locale: d.locale, status: "consultation_scheduled",
      message_enc: encrypt(d.message), consent_contact: true, consent_text: "booking consent", details: { format: d.format, startsAt: startIso },
    }).select("id").single();
    leadId = lead.data?.id ?? null;
  } catch { /* lead is optional */ }

  const { data, error } = await db.from("consultations").insert({
    lead_id: leadId, first_name: d.firstName, last_name: d.lastName, email: d.email.toLowerCase(), phone: d.phone,
    insurance_type: d.insuranceType, language: d.language, format: d.format, starts_at: startIso, ends_at: endIso,
    client_timezone: d.timezone, locale: d.locale, manage_token_hash: sha256(token), message_enc: encrypt(d.message),
  }).select("*").single();
  if (error) {
    if (error.code === "23505") return fail("slotTaken", 409); // unique index — someone booked the same time
    console.error("booking insert", error.message);
    return fail("serverError", 500);
  }
  const c = data as ConsultationRow;
  const eventId = await createCalendarEvent({
    summary: `Consultation: ${d.firstName} ${d.lastName} (${d.language.toUpperCase()}, ${d.format})`,
    description: `Topic: ${topicLabel("en", d.insuranceType)}\nPhone: ${d.phone}\nEmail: ${d.email}\nClient time zone: ${d.timezone}`,
    start: startIso, end: endIso,
  });
  if (eventId) await db.from("consultations").update({ google_event_id: eventId }).eq("id", c.id);
  const [emailed] = await Promise.all([consultationEmail("confirm", c, token), notifyBroker("booked", c)]);
  return NextResponse.json({ ok: true, emailed, calendar: Boolean(eventId), startsAt: startIso, endsAt: endIso });
}
