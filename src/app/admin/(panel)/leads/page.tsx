import Link from "next/link";
import { Download } from "lucide-react";
import { requireStaff, hasRole } from "@/lib/admin-auth";
import { Card, PageTitle, StatusBadge, STATUS_LABELS, btnCls, btnOutline, inputCls } from "../../ui";

const PAGE = 50;

export default async function Leads({ searchParams }: PageProps<"/admin/leads">) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const { db, staff } = await requireStaff("viewer");
  const status = one("status"), q = one("q").slice(0, 80), source = one("source"), page = Math.max(1, Number(one("page")) || 1);
  let query = db.from("leads").select("id,created_at,first_name,last_name,email,phone,province,insurance_type,source,preferred_language,status", { count: "exact" }).order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  if (status && status in STATUS_LABELS) query = query.eq("status", status);
  if (source) query = query.eq("source", source);
  if (q) { const s = q.replace(/[%,()]/g, " "); query = query.or(`first_name.ilike.%${s}%,last_name.ilike.%${s}%,email.ilike.%${s}%,phone.ilike.%${s}%`); }
  const { data, count, error } = await query;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE));
  const qs = (p: number) => new URLSearchParams({ ...(status && { status }), ...(source && { source }), ...(q && { q }), page: String(p) }).toString();

  return (
    <>
      <PageTitle sub={`${count ?? 0} lead(s)`}>Leads</PageTitle>
      <Card>
        <form className="flex flex-wrap items-end gap-3" role="search">
          <label className="text-sm">Search<input name="q" defaultValue={q} placeholder="Name, email, phone" className={`${inputCls} mt-1 w-56`} /></label>
          <label className="text-sm">Status<select name="status" defaultValue={status} className={`${inputCls} mt-1 w-52`}><option value="">All</option>{Object.entries(STATUS_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
          <label className="text-sm">Source<select name="source" defaultValue={source} className={`${inputCls} mt-1 w-40`}><option value="">All</option>{["quote", "contact", "calculator", "travel", "visitors", "super_visa", "booking"].map((s) => <option key={s}>{s}</option>)}</select></label>
          <button className={btnCls}>Filter</button>
          <Link href="/admin/leads" className={btnOutline}>Reset</Link>
        </form>
        {hasRole(staff.role, "admin") && (
          <form action="/api/admin/export" method="get" className="mt-4 flex flex-wrap items-end gap-3 border-t border-line pt-4">
            <input type="hidden" name="status" value={status} />
            <label className="text-sm">From<input type="date" name="from" className={`${inputCls} mt-1`} /></label>
            <label className="text-sm">To<input type="date" name="to" className={`${inputCls} mt-1`} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="messages" value="1" /> Include client messages</label>
            <button className={btnOutline}><Download className="size-4" aria-hidden /> Export CSV (Excel)</button>
          </form>
        )}
      </Card>
      {error && <p className="mt-4 text-sm text-[#b42318]">{error.message}</p>}
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase text-muted"><tr>{["Date", "Name", "Contact", "Province", "Insurance", "Source", "Lang", "Status"].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">
            {data?.map((l) => (
              <tr key={l.id} className="hover:bg-mist/60">
                <td className="px-4 py-3 whitespace-nowrap">{new Date(l.created_at).toLocaleDateString("en-CA", { timeZone: "America/Winnipeg" })}</td>
                <td className="px-4 py-3"><Link className="font-semibold text-emerald hover:underline" href={`/admin/leads/${l.id}`}>{l.first_name} {l.last_name}</Link></td>
                <td className="px-4 py-3"><a href={`mailto:${l.email}`} className="block hover:underline">{l.email}</a><a href={`tel:${l.phone}`} className="text-muted hover:underline">{l.phone}</a></td>
                <td className="px-4 py-3">{l.province ?? "—"}</td>
                <td className="px-4 py-3">{l.insurance_type ?? "—"}</td>
                <td className="px-4 py-3">{l.source}</td>
                <td className="px-4 py-3 uppercase">{l.preferred_language ?? "—"}</td>
                <td className="px-4 py-3"><StatusBadge s={l.status} /></td>
              </tr>
            ))}
            {!data?.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-muted">No leads found.</td></tr>}
          </tbody>
        </table>
      </div>
      {pages > 1 && <nav className="mt-4 flex items-center gap-3 text-sm" aria-label="Pagination">{page > 1 && <Link className={btnOutline} href={`?${qs(page - 1)}`}>Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link className={btnOutline} href={`?${qs(page + 1)}`}>Next</Link>}</nav>}
    </>
  );
}
