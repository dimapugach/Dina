import "server-only";
import { adminDb } from "@/lib/supabase/admin";
import { getSettings, type ReportSettings } from "@/lib/settings";
import { sendEmail, layout, esc, stripTags } from "@/lib/email";
import { env } from "@/lib/env";
import { revalidateTag } from "next/cache";

export type ReportData = {
  from: string; to: string; newLeads: number; bySource: Record<string, number>; byType: Record<string, number>;
  byStatus: Record<string, number>; consultationsBooked: number; consultationsUpcoming: number; pageViews: number;
};

const count = (rows: Record<string, unknown>[], key: string) =>
  rows.reduce<Record<string, number>>((acc, r) => { const k = String(r[key] ?? "—"); acc[k] = (acc[k] ?? 0) + 1; return acc; }, {});

/** Aggregate statistics only — no names, messages or health information. */
export async function buildReport(from: Date, to: Date): Promise<ReportData | null> {
  const db = adminDb();
  if (!db) return null;
  const f = from.toISOString(), t = to.toISOString();
  const [leads, booked, upcoming, views] = await Promise.all([
    db.from("leads").select("source,insurance_type,status").gte("created_at", f).lt("created_at", t),
    db.from("consultations").select("id", { count: "exact", head: true }).gte("created_at", f).lt("created_at", t),
    db.from("consultations").select("id", { count: "exact", head: true }).eq("status", "scheduled").gte("starts_at", t),
    db.from("page_views").select("views").gte("day", f.slice(0, 10)).lt("day", t.slice(0, 10)),
  ]);
  const rows = (leads.data ?? []) as Record<string, unknown>[];
  return {
    from: f, to: t, newLeads: rows.length, bySource: count(rows, "source"), byType: count(rows, "insurance_type"), byStatus: count(rows, "status"),
    consultationsBooked: booked.count ?? 0, consultationsUpcoming: upcoming.count ?? 0,
    pageViews: (views.data ?? []).reduce((a, r) => a + (r.views as number), 0),
  };
}

const periodDays: Record<Exclude<ReportSettings["frequency"], "off">, number> = { daily: 1, weekly: 7, monthly: 30 };

export function isReportDue(r: ReportSettings, now = new Date()): boolean {
  if (r.frequency === "off") return false;
  const last = r.lastSentAt ? Date.parse(r.lastSentAt) : 0;
  const minGap = periodDays[r.frequency] * 86400_000 - 3600_000;
  if (now.getTime() - last < minGap) return false;
  if (r.frequency === "weekly") return now.getUTCDay() === r.weekday || now.getTime() - last > 8 * 86400_000;
  return true;
}

export async function sendReport(trigger: "schedule" | "manual", days?: number): Promise<{ sent: boolean; data: ReportData | null }> {
  const settings = await getSettings();
  const db = adminDb();
  const freq = settings.reports.frequency === "off" ? "weekly" : settings.reports.frequency;
  const to = new Date();
  const from = new Date(to.getTime() - (days ?? periodDays[freq]) * 86400_000);
  const data = await buildReport(from, to);
  if (!data || !db) return { sent: false, data };
  const recipients = settings.reports.recipients.length ? settings.reports.recipients : env.adminEmail ? [env.adminEmail] : [];
  if (!recipients.length) return { sent: false, data };

  const table = (title: string, o: Record<string, number>) =>
    `<h3 style="font-size:15px;margin:20px 0 6px">${esc(title)}</h3><table cellpadding="4">${Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${esc(k)}</td><td><b>${v}</b></td></tr>`).join("") || "<tr><td>—</td></tr>"}</table>`;
  const html = `<p>${esc(new Date(data.from).toDateString())} – ${esc(new Date(data.to).toDateString())}</p>
    <table cellpadding="6"><tr><td>New requests</td><td><b>${data.newLeads}</b></td></tr>
    <tr><td>Consultations booked</td><td><b>${data.consultationsBooked}</b></td></tr>
    <tr><td>Upcoming consultations</td><td><b>${data.consultationsUpcoming}</b></td></tr>
    <tr><td>Page views (first-party)</td><td><b>${data.pageViews}</b></td></tr></table>
    ${table("Most requested insurance", data.byType)}${table("Request sources", data.bySource)}${table("Status of new requests", data.byStatus)}
    <p style="font-size:12px;color:#51627A">This report contains aggregate statistics only. Client details are available in the secure admin panel.</p>`;
  const sent = await sendEmail({ to: recipients, subject: `Website report — ${new Date().toLocaleDateString("en-CA")}`, html: layout("en", "Website activity report", html), text: stripTags(html) });
  if (sent) {
    await db.from("report_log").insert({ period_start: data.from, period_end: data.to, recipients, trigger });
    await db.from("site_settings").upsert({ key: "reports", value: { ...settings.reports, lastSentAt: new Date().toISOString() } });
    revalidateTag("settings", "max");
  }
  return { sent, data };
}
