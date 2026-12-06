"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CalendarCheck2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Turnstile } from "@/components/forms/turnstile";
import { SlotPicker, TimezoneSelect, useTimezone } from "@/components/forms/slot-picker";
import { apiErrorText, errorText, postJson } from "@/components/forms/form-utils";
import { bookingSchema, flattenErrors } from "@/lib/validation";
import { localeMeta } from "@/lib/i18n/config";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

type Format = "phone" | "video" | "in_person";

export function BookingWidget({ defaultType }: { defaultType?: string }) {
  const { dict, locale } = useI18n();
  const b = dict.booking, f = dict.forms;
  const [tz, setTz] = useTimezone();
  const [load, setLoad] = useState<{ state: "loading" | "ready" | "unavailable"; slots: string[]; formats: Format[]; minutes: number }>({ state: "loading", slots: [], formats: [], minutes: 30 });
  const [slot, setSlot] = useState<string | null>(null);
  const [s, setS] = useState({ firstName: "", lastName: "", phone: "", email: "", insuranceType: defaultType || "life-insurance", language: locale as string, format: "phone" as Format, message: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "done" | "error"; text?: string }>({ kind: "idle" });
  const [token, setToken] = useState<string | null>(null);
  const onToken = useCallback((t: string | null) => setToken(t), []);

  const fetchSlots = useCallback(async () => {
    try {
      const r = await fetch("/api/booking/slots", { cache: "no-store" });
      const j = await r.json();
      if (!j.ok) return setLoad((p) => ({ ...p, state: "unavailable" }));
      setLoad({ state: "ready", slots: j.slots, formats: j.formats, minutes: j.slotMinutes });
      setS((p) => ({ ...p, format: j.formats.includes(p.format) ? p.format : j.formats[0] }));
    } catch { setLoad((p) => ({ ...p, state: "unavailable" })); }
  }, []);
  useEffect(() => { fetchSlots(); }, [fetchSlots]);

  const set = (k: keyof typeof s) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setS((p) => ({ ...p, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = { ...s, startsAt: slot ?? "", timezone: tz, locale, turnstileToken: token };
    const v = bookingSchema.safeParse(body);
    if (!v.success) { setErrors(flattenErrors(v.error)); return; }
    setErrors({});
    setStatus({ kind: "sending" });
    const r = await postJson("/api/booking", body);
    if (r.ok) { setStatus({ kind: "done", text: r.emailed ? b.successText : b.successNoEmail }); return; }
    if (r.error === "slotTaken") { setSlot(null); fetchSlots(); }
    if (r.fields) setErrors(r.fields);
    setStatus({ kind: "error", text: apiErrorText(dict, r.error) });
  }

  if (load.state === "loading") return <p className="rounded-3xl border border-line bg-white p-8 text-muted" aria-live="polite">{b.loading}</p>;
  if (load.state === "unavailable") {
    return (
      <div className="rounded-3xl border border-line bg-white p-8">
        <p className="text-muted">{b.unavailable}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Button asChild><Link href={`/${locale}/quote`}>{dict.common.getQuote}</Link></Button><Button asChild variant="outline"><Link href={`/${locale}/contact`}>{dict.nav.contact}</Link></Button></div>
      </div>
    );
  }
  if (status.kind === "done" && slot) {
    const when = new Intl.DateTimeFormat(localeMeta[locale].intl, { timeZone: tz, dateStyle: "full", timeStyle: "short" }).format(new Date(slot));
    return (
      <div role="status" className="rounded-3xl border border-line bg-white p-8 text-center shadow-soft md:p-10">
        <CalendarCheck2 className="mx-auto size-12 text-emerald" aria-hidden />
        <h2 className="mt-4 text-2xl">{b.successTitle}</h2>
        <p className="mt-2 text-lg font-semibold">{when}</p>
        <p className="mt-1 text-sm text-muted">{tz} · {b.formats[s.format]} · {load.minutes} {b.minutes}</p>
        <p className="mt-4 text-muted">{status.text}</p>
      </div>
    );
  }

  const a = (k: string) => ({ id: `b-${k}`, name: k, "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": `b-${k}-error` });
  return (
    <form onSubmit={submit} noValidate className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
      <div className="rounded-3xl border border-line bg-white p-6 shadow-soft md:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl">{b.chooseDate}</h2><TimezoneSelect tz={tz} setTz={setTz} /></div>
        <SlotPicker slots={load.slots} tz={tz} value={slot} onChange={setSlot} />
        {errors.startsAt && <p role="alert" className="mt-2 text-xs text-[#b42318]">{b.chooseTime}</p>}
        <fieldset className="mt-6">
          <legend className="mb-2 text-sm font-semibold">{b.format}</legend>
          <div className="flex flex-wrap gap-2">
            {load.formats.map((fm) => (
              <label key={fm} className={cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm", s.format === fm ? "border-emerald bg-emerald/8 text-emerald" : "border-line")}>
                <input type="radio" name="format" value={fm} checked={s.format === fm} onChange={set("format")} className="accent-emerald" />{b.formats[fm]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="rounded-3xl border border-line bg-white p-6 shadow-soft md:p-8">
        <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden"><input tabIndex={-1} name="website" autoComplete="off" value={s.website} onChange={set("website")} /></div>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Field id="b-firstName" label={f.firstName} error={errorText(dict, errors.firstName)}><Input {...a("firstName")} autoComplete="given-name" value={s.firstName} onChange={set("firstName")} /></Field>
          <Field id="b-lastName" label={f.lastName} error={errorText(dict, errors.lastName)}><Input {...a("lastName")} autoComplete="family-name" value={s.lastName} onChange={set("lastName")} /></Field>
          <Field id="b-phone" label={f.phone} error={errorText(dict, errors.phone)}><Input {...a("phone")} type="tel" dir="ltr" autoComplete="tel" value={s.phone} onChange={set("phone")} /></Field>
          <Field id="b-email" label={f.email} error={errorText(dict, errors.email)}><Input {...a("email")} type="email" dir="ltr" autoComplete="email" value={s.email} onChange={set("email")} /></Field>
          <Field id="b-insuranceType" label={b.topic}><Select {...a("insuranceType")} value={s.insuranceType} onChange={set("insuranceType")}>{services.map((sv) => <option key={sv.slug} value={sv.slug}>{sv.content[locale].title}</option>)}<option value="other">{f.otherType}</option></Select></Field>
          <Field id="b-language" label={b.consultationLanguage}><Select {...a("language")} value={s.language} onChange={set("language")}><option value="en">English</option><option value="ru">Русский</option><option value="he">עברית</option></Select></Field>
        </div>
        <Field id="b-message" label={f.message} hint={f.noSensitive} optional={dict.common.optional} error={errorText(dict, errors.message)}><Textarea {...a("message")} maxLength={1000} value={s.message} onChange={set("message")} /></Field>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" checked={s.consent} onChange={set("consent")} aria-invalid={Boolean(errors.consent) || undefined} aria-describedby="b-consent-error" className="mt-0.5 size-5 shrink-0 accent-emerald" />
          <span>{f.consent} <Link href={`/${locale}/legal/privacy`} className="text-emerald underline" target="_blank">{f.privacyLink}</Link></span>
        </label>
        <p id="b-consent-error" role={errors.consent ? "alert" : undefined} className="mt-1 min-h-[1.1em] text-xs text-[#b42318]">{errorText(dict, errors.consent)}</p>
        <Turnstile onToken={onToken} locale={locale} />
        {status.kind === "error" && <p role="alert" className="mt-3 rounded-xl bg-[#fdecea] px-4 py-3 text-sm text-[#8a1c12]">{status.text}</p>}
        <Button type="submit" className="mt-4 w-full" disabled={!slot || status.kind === "sending"}>{status.kind === "sending" ? dict.common.sending : b.confirm}</Button>
      </div>
    </form>
  );
}
