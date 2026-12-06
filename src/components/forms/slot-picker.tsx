"use client";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { localeMeta } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const ZONES = ["America/Vancouver", "America/Edmonton", "America/Regina", "America/Winnipeg", "America/Toronto", "America/Halifax", "America/St_Johns", "Asia/Jerusalem", "Europe/Moscow", "Europe/Kyiv", "UTC"];

/** Visitor's time zone (detected after hydration to avoid server/client mismatch). */
export function useTimezone() {
  const state = useState("America/Winnipeg");
  const set = state[1];
  useEffect(() => {
    const d = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (d) set(d);
  }, [set]);
  return state;
}

export function TimezoneSelect({ tz, setTz }: { tz: string; setTz: (t: string) => void }) {
  const { dict } = useI18n();
  const zones = ZONES.includes(tz) ? ZONES : [tz, ...ZONES];
  return (
    <label className="inline-flex flex-wrap items-center gap-2 text-sm text-muted">
      {dict.booking.yourTimezone}:
      <select value={tz} onChange={(e) => setTz(e.target.value)} className="min-h-10 rounded-lg border border-line bg-white px-2 text-navy">
        {zones.map((z) => <option key={z} value={z}>{z.replace("_", " ")}</option>)}
      </select>
    </label>
  );
}

/** Groups ISO slots by calendar day in the visitor's time zone and lets them pick one. */
export function SlotPicker({ slots, tz, value, onChange }: { slots: string[]; tz: string; value: string | null; onChange: (iso: string) => void }) {
  const { dict, locale } = useI18n();
  const intl = localeMeta[locale].intl;
  const byDay = useMemo(() => {
    const m = new Map<string, string[]>();
    const key = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
    for (const s of slots) { const k = key.format(new Date(s)); m.set(k, [...(m.get(k) ?? []), s]); }
    return m;
  }, [slots, tz]);
  const days = [...byDay.keys()];
  const [day, setDay] = useState<string | null>(null);
  const activeDay = day && byDay.has(day) ? day : days[0] ?? null;
  const dayLabel = (k: string) => new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(new Date(k + "T12:00:00Z"));
  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date(iso));

  if (!days.length) return <p className="rounded-xl bg-mist p-4 text-muted">{dict.booking.noSlots}</p>;
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{dict.booking.chooseDate}</p>
      <div role="listbox" aria-label={dict.booking.chooseDate} className="flex gap-2 overflow-x-auto pb-2">
        {days.map((d) => (
          <button key={d} type="button" role="option" aria-selected={d === activeDay} onClick={() => setDay(d)}
            className={cn("min-h-14 shrink-0 cursor-pointer rounded-xl border px-3.5 py-2 text-sm whitespace-nowrap transition", d === activeDay ? "border-emerald bg-emerald text-white" : "border-line bg-white hover:border-emerald")}>
            {dayLabel(d)}
          </button>
        ))}
      </div>
      <p className="mt-4 mb-2 text-sm font-semibold">{dict.booking.chooseTime}</p>
      <div role="listbox" aria-label={dict.booking.chooseTime} className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
        {(activeDay ? byDay.get(activeDay)! : []).map((s) => (
          <button key={s} type="button" role="option" aria-selected={s === value} onClick={() => onChange(s)} dir="ltr"
            className={cn("min-h-11 cursor-pointer rounded-lg border text-sm font-medium transition", s === value ? "border-gold bg-gold text-navy" : "border-line bg-white hover:border-emerald")}>
            {time(s)}
          </button>
        ))}
      </div>
    </div>
  );
}
