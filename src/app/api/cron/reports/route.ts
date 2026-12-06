import { NextResponse } from "next/server";
import { isCronAuthorized } from "@/lib/cron";
import { getSettings } from "@/lib/settings";
import { isReportDue, sendReport } from "@/lib/reports";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isCronAuthorized())) return new NextResponse("Unauthorized", { status: 401 });
  const s = await getSettings();
  if (!isReportDue(s.reports)) return NextResponse.json({ ok: true, sent: false, reason: "not due" });
  const r = await sendReport("schedule");
  return NextResponse.json({ ok: true, sent: r.sent });
}
