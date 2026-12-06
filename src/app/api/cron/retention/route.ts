import { NextResponse } from "next/server";
import { isCronAuthorized } from "@/lib/cron";
import { adminDb } from "@/lib/supabase/admin";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

/** Data-retention policy: delete old closed requests, past consultations, audit entries and rate-limit rows. */
export async function GET() {
  if (!(await isCronAuthorized())) return new NextResponse("Unauthorized", { status: 401 });
  const db = adminDb();
  if (!db) return NextResponse.json({ ok: false, error: "notConfigured" });
  const { retention } = await getSettings();
  const monthsAgo = (m: number) => new Date(Date.now() - m * 30 * 86400_000).toISOString();
  const leadCut = monthsAgo(retention.leadMonths);
  const [leads, cons, audit, rl] = await Promise.all([
    db.from("leads").delete({ count: "exact" }).in("status", ["completed", "closed"]).lt("updated_at", leadCut),
    db.from("consultations").delete({ count: "exact" }).lt("ends_at", leadCut),
    db.from("audit_log").delete({ count: "exact" }).lt("at", monthsAgo(retention.auditMonths)),
    db.from("rate_limits").delete({ count: "exact" }).lt("window_start", new Date(Date.now() - 86400_000).toISOString()),
  ]);
  return NextResponse.json({ ok: true, deleted: { leads: leads.count, consultations: cons.count, audit: audit.count, rateLimits: rl.count } });
}
