import { requireStaff, hasRole } from "@/lib/admin-auth";
import { getSettings } from "@/lib/settings";
import { updateConsultation, saveAvailability, addBlockedDate, removeBlockedDate } from "../../actions";
import { Card, PageTitle, btnCls, btnOutline, inputCls } from "../../ui";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (t: string) => t.slice(0, 5);

export default async function Consultations({ searchParams }: PageProps<"/admin/consultations">) {
  const sp = await searchParams;
  const { db, staff } = await requireStaff("viewer");
  const tz = (await getSettings()).booking.timezone;
  const past = sp.view === "past";
  const now = new Date().toISOString();
  let q = db.from("consultations").select("id,first_name,last_name,email,phone,insurance_type,language,format,starts_at,client_timezone,status,lead_id");
  q = past ? q.lt("starts_at", now).order("starts_at", { ascending: false }).limit(100) : q.gte("starts_at", now).order("starts_at").limit(200);
  const [{ data }, { data: rules }, { data: blocked }] = await Promise.all([q, db.from("availability_rules").select("weekday,start_time,end_time").order("start_time"), db.from("blocked_dates").select("day,reason").gte("day", now.slice(0, 10)).order("day")]);
  const byDay = DAYS.map((_, i) => (rules ?? []).filter((r) => r.weekday === i).map((r) => `${hhmm(r.start_time)}-${hhmm(r.end_time)}`).join(", "));
  const canEdit = hasRole(staff.role, "editor");
  const fmt = (d: string) => new Date(d).toLocaleString("en-CA", { timeZone: tz, weekday: "short", dateStyle: "medium", timeStyle: "short" });

  return (
    <>
      <PageTitle sub={`Times shown in ${tz}.`}>Consultations</PageTitle>
      <div className="mb-4 flex gap-2"><a href="?view=upcoming" className={past ? btnOutline : btnCls}>Upcoming</a><a href="?view=past" className={past ? btnCls : btnOutline}>Past</a></div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase text-muted"><tr>{["When", "Client", "Topic", "Format / Lang", "Status"].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">
            {data?.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 whitespace-nowrap">{fmt(c.starts_at)}<span className="block text-xs text-muted">Client TZ: {c.client_timezone}</span></td>
                <td className="px-4 py-3"><span className="font-semibold">{c.first_name} {c.last_name}</span><a href={`tel:${c.phone}`} className="block text-muted hover:underline">{c.phone}</a><a href={`mailto:${c.email}`} className="text-muted hover:underline">{c.email}</a></td>
                <td className="px-4 py-3">{c.insurance_type ?? "—"}{c.lead_id && <a className="block text-xs text-emerald underline" href={`/admin/leads/${c.lead_id}`}>Lead</a>}</td>
                <td className="px-4 py-3">{c.format} · {c.language.toUpperCase()}</td>
                <td className="px-4 py-3">
                  {canEdit ? (
                    <form action={updateConsultation} className="flex flex-wrap items-center gap-2">
                      <input type="hidden" name="id" value={c.id} />
                      <select name="status" defaultValue={c.status} className={`${inputCls} w-36`} aria-label="Status"><option value="scheduled">Scheduled</option><option value="completed">Completed</option><option value="no_show">No-show</option><option value="cancelled">Cancelled</option></select>
                      <label className="flex items-center gap-1 text-xs"><input type="checkbox" name="notify" defaultChecked /> email client if cancelled</label>
                      <button className={btnOutline}>Update</button>
                    </form>
                  ) : c.status}
                </td>
              </tr>
            ))}
            {!data?.length && <tr><td colSpan={5} className="px-4 py-10 text-center text-muted">No consultations.</td></tr>}
          </tbody>
        </table>
      </div>

      {canEdit && (
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <Card title="Weekly availability">
            <p className="mb-4 text-sm text-muted">Working hours in {tz}. Format: <code>10:00-13:00, 14:00-17:00</code>. Leave empty for a day off. Busy times in Google Calendar (if connected) are excluded automatically.</p>
            <form action={saveAvailability} className="space-y-3">
              {DAYS.map((d, i) => <label key={d} className="grid grid-cols-[110px_1fr] items-center gap-3 text-sm"><span>{d}</span><input name={`day${i}`} defaultValue={byDay[i]} pattern="^(\s*\d{2}:\d{2}-\d{2}:\d{2}\s*,?)*$" className={inputCls} /></label>)}
              <button className={btnCls}>Save availability</button>
            </form>
          </Card>
          <Card title="Days off / blocked dates">
            <form action={addBlockedDate} className="flex flex-wrap items-end gap-3">
              <label className="text-sm">Date<input type="date" name="day" required className={`${inputCls} mt-1`} /></label>
              <label className="text-sm">Reason (internal)<input name="reason" className={`${inputCls} mt-1 w-48`} /></label>
              <button className={btnCls}>Block date</button>
            </form>
            <ul className="mt-4 divide-y divide-line text-sm">
              {blocked?.map((b) => <li key={b.day} className="flex items-center justify-between py-2"><span>{b.day}{b.reason && <span className="text-muted"> — {b.reason}</span>}</span><form action={removeBlockedDate}><input type="hidden" name="day" value={b.day} /><button className="cursor-pointer text-sm text-[#b42318] underline">Remove</button></form></li>)}
              {!blocked?.length && <li className="py-2 text-muted">No blocked dates.</li>}
            </ul>
          </Card>
        </div>
      )}
    </>
  );
}
