import { requireStaff } from "@/lib/admin-auth";
import { getSettings, getServiceSettings } from "@/lib/settings";
import { services } from "@/content/services";
import { provinces } from "@/lib/i18n/config";
import { saveSettings, saveService, uploadMedia } from "../../actions";
import { Card, PageTitle, L, btnCls, btnOutline, inputCls } from "../../ui";

export default async function Content() {
  await requireStaff("editor");
  const [s, svc] = await Promise.all([getSettings(), getServiceSettings()]);
  const c = s.contact;
  return (
    <>
      <PageTitle sub="Only publish information that Dina has confirmed. Unconfirmed contacts are shown as “to be confirmed”.">Content & photos</PageTitle>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Contact information">
          <form action={saveSettings} className="space-y-4">
            <input type="hidden" name="section" value="contact" />
            <L label="Phone"><input name="phone" type="tel" defaultValue={c.phone} className={inputCls} /></L>
            <L label="Email"><input name="email" type="email" defaultValue={c.email} className={inputCls} /></L>
            <L label="City"><input name="city" defaultValue={c.city} className={inputCls} /></L>
            <L label="Office address (only if clients may visit)"><input name="address" defaultValue={c.address} className={inputCls} /></L>
            <L label="Map search query (Google Maps)" hint="e.g. the confirmed office address. Leave empty to hide the map."><input name="mapEmbedQuery" defaultValue={c.mapEmbedQuery} className={inputCls} /></L>
            {(["en", "ru", "he"] as const).map((l) => <L key={l} label={`Hours (${l.toUpperCase()})`}><input name={`hours_${l}`} defaultValue={c.hours[l]} dir={l === "he" ? "rtl" : "ltr"} className={inputCls} /></L>)}
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="confirmed" defaultChecked={c.confirmed} /> These details are confirmed by Dina and may be published</label>
            <button className={btnCls}>Save contacts</button>
          </form>
        </Card>
        <div className="space-y-6">
          <Card title="Social networks">
            <form action={saveSettings} className="space-y-4">
              <input type="hidden" name="section" value="social" />
              {(["facebook", "linkedin", "instagram", "youtube"] as const).map((k) => <L key={k} label={k[0].toUpperCase() + k.slice(1)}><input name={k} type="url" defaultValue={s.social[k]} className={inputCls} /></L>)}
              <button className={btnCls}>Save links</button>
            </form>
          </Card>
          <Card title="Licensing">
            <form action={saveSettings} className="space-y-4">
              <input type="hidden" name="section" value="licensing" />
              <fieldset><legend className="mb-2 text-sm font-medium">Provinces where Dina is licensed</legend><div className="flex flex-wrap gap-3">{provinces.map((p) => <label key={p} className="flex items-center gap-1 text-sm"><input type="checkbox" name="provinces" value={p} defaultChecked={s.licensing.provinces.includes(p)} /> {p}</label>)}</div></fieldset>
              <L label="Licence numbers (one per line, PROVINCE: number)" hint="Shown on the About page only when filled in. Copy exactly from the licence."><textarea name="licenceNumbers" rows={5} defaultValue={Object.entries(s.licensing.licenceNumbers).map(([k, v]) => `${k}: ${v}`).join("\n")} className={inputCls} /></L>
              <L label="Verified on"><input type="date" name="verifiedAt" defaultValue={s.licensing.verifiedAt ?? ""} className={inputCls} /></L>
              <button className={btnCls}>Save licensing</button>
            </form>
          </Card>
        </div>
        <Card title="Photos">
          <p className="mb-4 text-sm text-muted">Upload original photos only. Do not retouch or alter Dina’s face. JPG / PNG / WebP, max 8 MB.</p>
          <div className="space-y-5">
            {([["heroPhoto", "Home page portrait"], ["aboutPhoto", "About page photo"], ["ogImage", "Social sharing image (1200×630)"]] as const).map(([f, label]) => (
              <form key={f} action={uploadMedia} className="flex flex-wrap items-end gap-3 border-b border-line pb-4">
                <input type="hidden" name="field" value={f} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {s.media[f] ? <img src={s.media[f]} alt="" className="size-16 rounded-lg object-cover" /> : <span className="grid size-16 place-items-center rounded-lg bg-mist text-xs text-muted">none</span>}
                <L label={label}><input type="file" name="file" accept="image/jpeg,image/png,image/webp" required className="text-sm" /></L>
                <button className={btnOutline}>Upload</button>
              </form>
            ))}
          </div>
        </Card>
        <Card title="Insurance services">
          <p className="mb-4 text-sm text-muted">Hide a service page if Dina does not currently offer it. Lower order numbers appear first.</p>
          <ul className="divide-y divide-line">
            {services.map((sv, i) => {
              const st = svc[sv.slug];
              return (
                <li key={sv.slug} className="py-2">
                  <form action={saveService} className="flex flex-wrap items-center gap-3 text-sm">
                    <input type="hidden" name="slug" value={sv.slug} />
                    <span className="min-w-48 flex-1 font-medium">{sv.content.en.title}</span>
                    <label className="flex items-center gap-1"><input type="checkbox" name="enabled" defaultChecked={st?.enabled ?? true} /> Visible</label>
                    <input name="sort_order" type="number" defaultValue={st?.sort ?? i} className={`${inputCls} w-20`} aria-label="Order" />
                    <button className={btnOutline}>Save</button>
                  </form>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </>
  );
}
