import Link from "next/link";
import { requireStaff, hasRole } from "@/lib/admin-auth";
import { features } from "@/lib/env";
import { sendReportNow } from "../actions";
import { Card, PageTitle, StatusBadge, btnCls, inputCls, STATUS_LABELS } from "../ui";

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const sp = await searchParams;
  const { db, staff } = await requireStaff("viewer");
  const since30 = new Date(Date.now() - 30 * 86400_000).toISOString();
  const [leads30, byStatus, upcoming, views, recent] = await Promise.all([
    db.from("leads").select("insurance_type,source").gte("created_at", since30),
    db.from("leads").select("status"),
    db.from("consultations").select("id,first_name,last_name,starts_at,format,language").eq("status", "scheduled").gte("starts_at", new Date().toISOString()).order("starts_at").limit(5),
    db.from("page_views").select("path,views,day").gte("day", since30.slice(0, 10)),
    db.from("leads").select("id,created_at,first_name,last_name,insurance_type,status").order("created_at", { ascending: false }).limit(6),
  ]);
  const statusCount: Record<string, number> = {};
  for (const r of byStatus.data ?? []) statusCount[r.status] = (statusCount[r.status] ?? 0) + 1;
  const types: Record<string, number> = {};
  for (const r of leads30.data ?? []) { const k = r.insurance_type || r.source; types[k] = (types[k] ?? 0) + 1; }
  const pages: Record<string, number> = {};
  let totalViews = 0;
  for (const r of views.data ?? []) { pages[r.path] = (pages[r.path] ?? 0) + r.views; totalViews += r.views; }
  const topPages = Object.entries(pages).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const topTypes = Object.entries(types).sort((a, b) => b[1] - a[1]);

  return (
    <>
      <PageTitle sub={`Welcome${staff.full_name ? `, ${staff.full_name}` : ""}. Figures are from this site's own database — no estimates.`}>Dashboard</PageTitle>
      {sp.report === "sent" && <p role="status" className="mb-4 rounded-lg bg-[#e6f4f0] p-3 text-sm text-emerald">Report sent.</p>}
      {sp.report === "failed" && <p role="alert" className="mb-4 rounded-lg bg-[#fdecea] p-3 text-sm text-[#b42318]">Report was not sent — check email settings (RESEND_API_KEY) and report recipients.</p>}
      {sp.e === "role" && <p role="alert" className="mb-4 rounded-lg bg-[#fdecea] p-3 text-sm text-[#b42318]">Your role does not have access to that section.</p>}
      {!features.email && <p className="mb-4 rounded-lg bg-[#fff4dd] p-3 text-sm text-gold-ink">Email is not configured: notifications, confirmations and reminders are not being sent.</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["New leads (30 days)", leads30.data?.length ?? 0], ["Open: New", statusCount.new ?? 0], ["Upcoming consultations", upcoming.data?.length ?? 0], ["Page views (30 days)", totalViews]].map(([l, v]) => (
          <div key={l as string} className="rounded-2xl border border-line bg-white p-5"><p className="text-sm text-muted">{l}</p><p className="mt-1 text-3xl font-bold">{v}</p></div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Recent leads" actions={<Link href="/admin/leads" className="text-sm text-emerald underline">All leads</Link>}>
          {recent.data?.length ? <ul className="divide-y divide-line">{recent.data.map((l) => (
            <li key={l.id} className="flex items-center justify-between gap-3 py-2 text-sm"><Link href={`/admin/leads/${l.id}`} className="font-medium hover:underline">{l.first_name} {l.last_name}</Link><span className="text-muted">{l.insurance_type ?? "—"}</span><StatusBadge s={l.status} /></li>
          ))}</ul> : <p className="text-sm text-muted">No leads yet.</p>}
        </Card>
        <Card title="Upcoming consultations" actions={<Link href="/admin/consultations" className="text-sm text-emerald underline">All</Link>}>
          {upcoming.data?.length ? <ul className="divide-y divide-line">{upcoming.data.map((c) => (
            <li key={c.id} className="flex justify-between gap-3 py-2 text-sm"><span className="font-medium">{c.first_name} {c.last_name}</span><span className="text-muted">{new Date(c.starts_at).toLocaleString("en-CA", { timeZone: "America/Winnipeg", dateStyle: "medium", timeStyle: "short" })} · {c.format} · {c.language.toUpperCase()}</span></li>
          ))}</ul> : <p className="text-sm text-muted">No upcoming consultations.</p>}
        </Card>
        <Card title="Leads by status (all time)">
          <dl className="grid grid-cols-2 gap-2 text-sm">{Object.entries(STATUS_LABELS).map(([k, l]) => <div key={k} className="flex justify-between rounded-lg bg-mist px-3 py-2"><dt>{l}</dt><dd className="font-semibold">{statusCount[k] ?? 0}</dd></div>)}</dl>
        </Card>
        <Card title="Requested insurance (30 days)">
          {topTypes.length ? <ul className="space-y-2 text-sm">{topTypes.map(([k, v]) => <li key={k} className="flex justify-between"><span>{k}</span><span className="font-semibold">{v}</span></li>)}</ul> : <p className="text-sm text-muted">No data yet.</p>}
        </Card>
        <Card title="Most visited pages (30 days)">
          <p className="mb-3 text-xs text-muted">Cookie-free aggregate count (page + language per day, no personal data). For detailed analytics use Google Analytics 4.</p>
          {topPages.length ? <ul className="space-y-2 text-sm">{topPages.map(([k, v]) => <li key={k} className="flex justify-between gap-3"><span className="truncate">{k}</span><span className="font-semibold">{v}</span></li>)}</ul> : <p className="text-sm text-muted">No data yet.</p>}
        </Card>
        {hasRole(staff.role, "admin") && (
          <Card title="Send a statistics report now">
            <p className="mb-3 text-sm text-muted">Aggregate numbers only — reports never contain names, messages or health information.</p>
            <form action={sendReportNow} className="flex flex-wrap items-end gap-3">
              <label className="text-sm">Period<select name="days" className={`${inputCls} mt-1 w-40`} defaultValue="7"><option value="1">Last day</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></label>
              <button className={btnCls}>Send report</button>
            </form>
          </Card>
        )}
      </div>
    </>
  );
}
