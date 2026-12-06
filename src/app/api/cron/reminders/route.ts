import { NextResponse } from "next/server";
import { isCronAuthorized } from "@/lib/cron";
import { adminDb } from "@/lib/supabase/admin";
import { consultationEmail, type ConsultationRow } from "@/lib/consultations";

export const dynamic = "force-dynamic";

/** Sends one reminder for consultations starting within the next 26 hours (works with hourly or daily cron). */
export async function GET() {
  if (!(await isCronAuthorized())) return new NextResponse("Unauthorized", { status: 401 });
  const db = adminDb();
  if (!db) return NextResponse.json({ ok: false, error: "notConfigured" });
  const now = new Date(), until = new Date(now.getTime() + 26 * 3600_000);
  const { data } = await db.from("consultations").select("*").eq("status", "scheduled").is("reminder_sent_at", null)
    .gte("starts_at", new Date(now.getTime() + 3600_000).toISOString()).lte("starts_at", until.toISOString());
  let sent = 0;
  for (const c of (data ?? []) as ConsultationRow[]) {
    if (await consultationEmail("remind", c)) {
      await db.from("consultations").update({ reminder_sent_at: new Date().toISOString() }).eq("id", c.id);
      sent++;
    }
  }
  return NextResponse.json({ ok: true, sent });
}
