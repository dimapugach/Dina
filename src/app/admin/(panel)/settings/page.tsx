import { requireStaff } from "@/lib/admin-auth";
import { getSettings } from "@/lib/settings";
import { features } from "@/lib/env";
import { saveSettings } from "../../actions";
import { Card, PageTitle, L, btnCls, inputCls } from "../../ui";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TZS = ["America/Winnipeg", "America/Regina", "America/Edmonton", "America/Vancouver", "America/Toronto", "America/Halifax", "America/Moncton"];

export default async function Settings() {
  await requireStaff("admin");
  const s = await getSettings();
  const b = s.booking;
  const svc = (ok: boolean, name: string) => <li className="flex justify-between"><span>{name}</span><span className={ok ? "text-emerald" : "text-[#b42318]"}>{ok ? "Connected" : "Not configured"}</span></li>;
  return (
    <>
      <PageTitle sub="Notifications, reports, online booking and data retention.">Settings</PageTitle>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Integrations status">
          <ul className="space-y-2 text-sm">{svc(features.database, "Database (Supabase)")}{svc(features.email, "Email (Resend)")}{svc(features.calendar, "Google Calendar")}{svc(features.places, "Google Reviews (Places API)")}{svc(features.turnstile, "Spam protection (Turnstile)")}{svc(!!process.env.NEXT_PUBLIC_GA4_ID, "Google Analytics 4")}</ul>
          <p className="mt-3 text-xs text-muted">API keys are set as environment variables in Vercel, never here. See docs/.</p>
        </Card>
        <Card title="Email notifications">
          <form action={saveSettings} className="space-y-4">
            <input type="hidden" name="section" value="notifications" />
            <L label="Send new lead / booking notifications to" hint="One or more emails, comma separated. Notifications contain no client message text or health data — open the admin panel to read it."><input name="leadEmails" defaultValue={s.notifications.leadEmails.join(", ")} className={inputCls} /></L>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="sendClientConfirmations" defaultChecked={s.notifications.sendClientConfirmations} /> Send confirmation emails to clients</label>
            <button className={btnCls}>Save</button>
          </form>
        </Card>
        <Card title="Statistics reports">
          <form action={saveSettings} className="space-y-4">
            <input type="hidden" name="section" value="reports" />
            <L label="Frequency"><select name="frequency" defaultValue={s.reports.frequency} className={inputCls}><option value="off">Off (send manually from Dashboard)</option><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></L>
            <L label="Day of week (weekly)"><select name="weekday" defaultValue={String(s.reports.weekday)} className={inputCls}>{DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></L>
            <L label="Recipients"><input name="recipients" defaultValue={s.reports.recipients.join(", ")} className={inputCls} /></L>
            <p className="text-xs text-muted">Last sent: {s.reports.lastSentAt ? new Date(s.reports.lastSentAt).toLocaleString("en-CA") : "never"}. Reports contain totals only.</p>
            <button className={btnCls}>Save</button>
          </form>
        </Card>
        <Card title="Online booking">
          <form action={saveSettings} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="section" value="booking" />
            <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" name="enabled" defaultChecked={b.enabled} /> Online booking enabled</label>
            <L label="Broker time zone"><select name="timezone" defaultValue={b.timezone} className={inputCls}>{TZS.map((t) => <option key={t}>{t}</option>)}</select></L>
            <L label="Consultation length (min)"><input type="number" name="slotMinutes" min={15} max={180} defaultValue={b.slotMinutes} className={inputCls} /></L>
            <L label="Buffer between meetings (min)"><input type="number" name="bufferMinutes" min={0} max={120} defaultValue={b.bufferMinutes} className={inputCls} /></L>
            <L label="Minimum notice (hours)"><input type="number" name="minNoticeHours" min={0} max={336} defaultValue={b.minNoticeHours} className={inputCls} /></L>
            <L label="Book up to (days ahead)"><input type="number" name="maxDaysAhead" min={1} max={180} defaultValue={b.maxDaysAhead} className={inputCls} /></L>
            <fieldset className="sm:col-span-2"><legend className="mb-2 text-sm font-medium">Formats offered</legend><div className="flex gap-4 text-sm">{([["phone", "Phone"], ["video", "Video"], ["in_person", "In person"]] as const).map(([v, l]) => <label key={v} className="flex items-center gap-1"><input type="checkbox" name="formats" value={v} defaultChecked={b.formats.includes(v)} /> {l}</label>)}</div></fieldset>
            <L label="In-person meeting address"><input name="inPersonAddress" defaultValue={b.inPersonAddress} className={inputCls} /></L>
            <L label="Video meeting link (Zoom / Meet)" hint="Sent in the confirmation email"><input name="videoLink" type="url" defaultValue={b.videoLink ?? ""} className={inputCls} /></L>
            <div className="sm:col-span-2"><button className={btnCls}>Save</button></div>
          </form>
        </Card>
        <Card title="Data retention (PIPEDA)">
          <form action={saveSettings} className="space-y-4">
            <input type="hidden" name="section" value="retention" />
            <L label="Delete closed/completed leads after (months)" hint="Applied weekly by the retention job. Confirm the period with your compliance requirements (regulator / MGA)."><input type="number" name="leadMonths" min={1} max={120} defaultValue={s.retention.leadMonths} className={inputCls} /></L>
            <L label="Keep audit log (months)"><input type="number" name="auditMonths" min={6} max={120} defaultValue={s.retention.auditMonths} className={inputCls} /></L>
            <button className={btnCls}>Save</button>
          </form>
        </Card>
      </div>
    </>
  );
}
