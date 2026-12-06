import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, readJson } from "@/lib/api";
import { adminDb } from "@/lib/supabase/admin";
import { sha256 } from "@/lib/crypto";
import { rateLimit, sameOrigin } from "@/lib/request";
import { availableSlots } from "@/lib/booking";
import { getSettings } from "@/lib/settings";
import { deleteCalendarEvent, updateCalendarEvent } from "@/lib/google";
import { consultationEmail, notifyBroker, type ConsultationRow } from "@/lib/consultations";

const schema = z.object({
  token: z.string().min(20).max(100),
  action: z.enum(["info", "slots", "cancel", "reschedule"]),
  startsAt: z.string().datetime({ offset: true }).optional(),
});
const CUTOFF_MS = 2 * 3600_000; // changes allowed until 2 hours before the start

export async function POST(req: Request) {
  const db = adminDb();
  if (!db) return fail("notConfigured", 503);
  if (!(await sameOrigin())) return fail("serverError", 403);
  if (!(await rateLimit("manage", 30, 600))) return fail("rateLimited", 429);
  const parsed = schema.safeParse(await readJson(req));
  if (!parsed.success) return fail("invalidLink", 400);
  const { token, action, startsAt } = parsed.data;

  const { data } = await db.from("consultations").select("*").eq("manage_token_hash", sha256(token)).maybeSingle();
  if (!data) return fail("invalidLink", 404);
  const c = data as ConsultationRow & { google_event_id: string | null };
  const view = { startsAt: c.starts_at, endsAt: c.ends_at, format: c.format, language: c.language, insuranceType: c.insurance_type, status: c.status, timezone: c.client_timezone, firstName: c.first_name };
  if (action === "info") return NextResponse.json({ ok: true, consultation: view });

  const changeable = c.status === "scheduled" && Date.parse(c.starts_at) - Date.now() > CUTOFF_MS;
  if (!changeable) return fail("tooLate", 409);
  const settings = await getSettings();

  if (action === "slots") {
    return NextResponse.json({ ok: true, slots: await availableSlots(settings.booking, c.id), slotMinutes: settings.booking.slotMinutes });
  }
  if (action === "cancel") {
    await db.from("consultations").update({ status: "cancelled" }).eq("id", c.id);
    if (c.google_event_id) await deleteCalendarEvent(c.google_event_id);
    const updated = { ...c, status: "cancelled" };
    await Promise.all([consultationEmail("cancel", updated), notifyBroker("cancelled", updated)]);
    return NextResponse.json({ ok: true });
  }
  // reschedule
  if (!startsAt) return fail("validation", 422);
  const startIso = new Date(startsAt).toISOString();
  const slots = await availableSlots(settings.booking, c.id);
  if (!slots.includes(startIso)) return fail("slotTaken", 409);
  const endIso = new Date(Date.parse(startIso) + settings.booking.slotMinutes * 60_000).toISOString();
  const { error } = await db.from("consultations").update({ starts_at: startIso, ends_at: endIso, reminder_sent_at: null }).eq("id", c.id);
  if (error) return error.code === "23505" ? fail("slotTaken", 409) : fail("serverError", 500);
  if (c.google_event_id) await updateCalendarEvent(c.google_event_id, startIso, endIso);
  const updated = { ...c, starts_at: startIso, ends_at: endIso };
  const [emailed] = await Promise.all([consultationEmail("reschedule", updated, token), notifyBroker("rescheduled", updated)]);
  return NextResponse.json({ ok: true, emailed, startsAt: startIso });
}
