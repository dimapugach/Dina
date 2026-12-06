"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { SlotPicker, TimezoneSelect, useTimezone } from "@/components/forms/slot-picker";
import { apiErrorText, postJson } from "@/components/forms/form-utils";
import { localeMeta } from "@/lib/i18n/config";

type Info = { startsAt: string; format: "phone" | "video" | "in_person"; status: string; firstName: string; timezone: string };

export function ManageBooking() {
  const { dict, locale } = useI18n();
  const b = dict.booking;
  const token = useSearchParams().get("token") || "";
  const [tz, setTz] = useTimezone();
  const [info, setInfo] = useState<Info | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const r = await fetch("/api/booking/manage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, action: "info" }) }).then((x) => x.json()).catch(() => ({ ok: false }));
      if (r.ok) { setInfo(r.consultation); setTz(r.consultation.timezone); } else setMsg(b.invalidLink);
    })();
  }, [token, b.invalidLink, setTz]);

  async function act(action: "cancel" | "slots" | "reschedule") {
    if (action === "cancel" && !confirm(b.confirmCancel)) return;
    setBusy(true);
    const r = (await postJson("/api/booking/manage", { token, action, startsAt: slot ?? undefined })) as { ok: boolean; error?: string; slots?: string[]; startsAt?: string };
    setBusy(false);
    if (!r.ok) return setMsg(apiErrorText(dict, r.error ?? "serverError"));
    if (action === "slots") return setSlots(r.slots ?? []);
    if (action === "cancel") { setInfo((i) => i && { ...i, status: "cancelled" }); return setMsg(b.cancelled); }
    setInfo((i) => i && { ...i, startsAt: r.startsAt! }); setSlots(null); setMsg(b.rescheduled);
  }

  if (!info) return <p className="rounded-2xl bg-white p-6 text-muted" aria-live="polite">{msg ?? b.loading}</p>;
  const when = new Intl.DateTimeFormat(localeMeta[locale].intl, { timeZone: tz, dateStyle: "full", timeStyle: "short" }).format(new Date(info.startsAt));
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-soft md:p-8">
      <p className="eyebrow">{b.summary}</p>
      <p className={`mt-2 text-xl font-semibold ${info.status === "cancelled" ? "line-through text-muted" : ""}`}>{when}</p>
      <p className="text-sm text-muted">{b.formats[info.format]}</p>
      <div className="mt-3"><TimezoneSelect tz={tz} setTz={setTz} /></div>
      {msg && <p role="status" className="mt-4 rounded-xl bg-mist px-4 py-3">{msg}</p>}
      {info.status === "scheduled" && !slots && (
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => act("slots")} disabled={busy}>{b.reschedule}</Button>
          <Button variant="outline" onClick={() => act("cancel")} disabled={busy}>{b.cancel}</Button>
        </div>
      )}
      {slots && (
        <div className="mt-6">
          <SlotPicker slots={slots} tz={tz} value={slot} onChange={setSlot} />
          <Button className="mt-5" disabled={!slot || busy} onClick={() => act("reschedule")}>{b.confirm}</Button>
        </div>
      )}
    </div>
  );
}
