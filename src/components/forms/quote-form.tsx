"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Turnstile } from "@/components/forms/turnstile";
import { apiErrorText, errorText, postJson } from "@/components/forms/form-utils";
import { flattenErrors, insuranceTypes, quoteSchema, travelSchema } from "@/lib/validation";
import { provinces } from "@/lib/i18n/config";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export type QuoteVariant = "quote" | "travel" | "visitors" | "super_visa";

type State = Record<string, string | boolean>;

const STEP_FIELDS: Record<QuoteVariant, string[][]> = {
  quote: [["firstName", "lastName", "phone", "email"], ["province", "insuranceType", "preferredLanguage", "contactMethod"], ["message", "consent"]],
  travel: [["firstName", "lastName", "phone", "email"], ["province", "travellers", "ages", "startDate", "endDate", "destination", "tripType", "preferredLanguage", "contactMethod"], ["message", "consent"]],
  visitors: [["firstName", "lastName", "phone", "email"], ["province", "travellers", "ages", "startDate", "endDate", "destination", "coverageAmount", "preferredLanguage", "contactMethod"], ["message", "consent"]],
  super_visa: [["firstName", "lastName", "phone", "email"], ["province", "travellers", "ages", "startDate", "destination", "superVisaStatus", "paymentPreference", "preferredLanguage", "contactMethod"], ["message", "consent"]],
};

export function QuoteForm({ variant = "quote", defaultType, compact }: { variant?: QuoteVariant; defaultType?: string; compact?: boolean }) {
  const { dict, locale } = useI18n();
  const f = dict.forms;
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "done" | "error"; text?: string }>({ kind: "idle" });
  const [token, setToken] = useState<string | null>(null);
  const [calc, setCalc] = useState<Record<string, number> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [s, setS] = useState<State>({
    firstName: "", lastName: "", phone: "", email: "", province: "", website: "",
    insuranceType: defaultType && (insuranceTypes as readonly string[]).includes(defaultType) ? defaultType : "",
    preferredLanguage: locale, contactMethod: "phone", message: "", consent: false,
    travellers: variant === "travel" ? "1" : "2", ages: "", startDate: "", endDate: "", destination: "", tripType: "single", coverageAmount: "", superVisaStatus: "planning", paymentPreference: "full",
  });

  useEffect(() => {
    try { const c = sessionStorage.getItem("dg-calc"); if (c && variant === "quote") setCalc(JSON.parse(c)); } catch {}
  }, [variant]);

  const onToken = useCallback((t: string | null) => setToken(t), []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setS((p) => ({ ...p, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  function payload() {
    const common = {
      firstName: s.firstName, lastName: s.lastName, phone: s.phone, email: s.email, province: s.province,
      preferredLanguage: s.preferredLanguage, contactMethod: s.contactMethod, message: s.message, website: s.website,
      consent: s.consent === true, locale, source: variant, turnstileToken: token,
    };
    if (variant === "quote") return { ...common, insuranceType: s.insuranceType, ...(calc ? { calculator: calc } : {}) };
    return {
      ...common,
      travellers: s.travellers, ages: s.ages, startDate: s.startDate, destination: s.destination,
      endDate: variant === "super_visa" ? "" : s.endDate,
      tripType: variant === "travel" ? s.tripType : undefined,
      coverageAmount: variant === "visitors" ? s.coverageAmount : "",
      superVisaStatus: variant === "super_visa" ? s.superVisaStatus : undefined,
      paymentPreference: variant === "super_visa" ? s.paymentPreference : undefined,
    };
  }

  function validate(stepIndex: number | "all") {
    const schema = variant === "quote" ? quoteSchema : travelSchema;
    const r = schema.safeParse(payload());
    const all = r.success ? {} : flattenErrors(r.error);
    const fields = stepIndex === "all" ? STEP_FIELDS[variant].flat() : STEP_FIELDS[variant][stepIndex];
    const scoped = Object.fromEntries(Object.entries(all).filter(([k]) => fields.includes(k)));
    setErrors(scoped);
    const first = Object.keys(scoped)[0];
    if (first) requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
    return Object.keys(scoped).length === 0;
  }

  async function next(e: React.FormEvent) {
    e.preventDefault();
    if (!validate(step)) return;
    if (step < 2) { setStep(step + 1); return; }
    setStatus({ kind: "sending" });
    const r = await postJson("/api/leads", payload());
    if (r.ok) {
      setStatus({ kind: "done", text: r.emailed ? f.success : f.successNoEmail });
      try { sessionStorage.removeItem("dg-calc"); } catch {}
      return;
    }
    if (r.error === "validation" && r.fields) {
      setErrors(r.fields);
      const idx = STEP_FIELDS[variant].findIndex((fs) => fs.some((k) => r.fields![k]));
      if (idx >= 0) setStep(idx);
    }
    setStatus({ kind: "error", text: apiErrorText(dict, r.error === "validation" ? "serverError" : r.error) });
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-3xl border border-line bg-white p-8 text-center shadow-soft md:p-10">
        <CheckCircle2 className="mx-auto size-12 text-emerald" aria-hidden />
        <p className="mt-4 text-lg">{status.text}</p>
      </div>
    );
  }

  const err = (k: string) => errorText(dict, errors[k]);
  const a11y = (k: string) => ({ name: k, id: `q-${k}`, "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": `q-${k}-error` });
  const stepNames = [f.stepDetails, f.stepNeeds, f.stepFinal];
  const isTravel = variant !== "quote";

  return (
    <form ref={formRef} onSubmit={next} noValidate className={cn("rounded-3xl border border-line bg-white p-6 shadow-soft md:p-9", compact && "md:p-8")}>
      <div className="mb-6 flex gap-2" aria-hidden>{[0, 1, 2].map((i) => <span key={i} className={cn("h-1 flex-1 rounded bg-line transition", i <= step && "bg-emerald")} />)}</div>
      <p className="eyebrow mb-5" aria-live="polite">{f.stepOf.replace("{n}", String(step + 1)).replace("{total}", "3")} · {stepNames[step]}</p>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="q-website">{f.honeypot}</label>
        <input id="q-website" name="website" tabIndex={-1} autoComplete="off" value={String(s.website)} onChange={set("website")} />
      </div>

      {step === 0 && (
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Field id="q-firstName" label={f.firstName} error={err("firstName")}><Input {...a11y("firstName")} autoComplete="given-name" maxLength={60} value={String(s.firstName)} onChange={set("firstName")} /></Field>
          <Field id="q-lastName" label={f.lastName} error={err("lastName")}><Input {...a11y("lastName")} autoComplete="family-name" maxLength={60} value={String(s.lastName)} onChange={set("lastName")} /></Field>
          <Field id="q-phone" label={f.phone} error={err("phone")}><Input {...a11y("phone")} type="tel" autoComplete="tel" placeholder="(204) 555-0123" dir="ltr" value={String(s.phone)} onChange={set("phone")} /></Field>
          <Field id="q-email" label={f.email} error={err("email")}><Input {...a11y("email")} type="email" autoComplete="email" dir="ltr" value={String(s.email)} onChange={set("email")} /></Field>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Field id="q-province" label={f.province} error={err("province")}>
            <Select {...a11y("province")} value={String(s.province)} onChange={set("province")}>
              <option value="">{dict.common.select}</option>
              {[...provinces, "OTHER" as const].map((p) => <option key={p} value={p}>{dict.provinces[p]}</option>)}
            </Select>
          </Field>
          {!isTravel && (
            <Field id="q-insuranceType" label={f.insuranceType} error={err("insuranceType")}>
              <Select {...a11y("insuranceType")} value={String(s.insuranceType)} onChange={set("insuranceType")}>
                <option value="">{dict.common.select}</option>
                {services.map((sv) => <option key={sv.slug} value={sv.slug}>{sv.content[locale].title}</option>)}
                <option value="other">{f.otherType}</option>
              </Select>
            </Field>
          )}
          {isTravel && (
            <>
              <Field id="q-travellers" label={f.travellers} error={err("travellers")}><Input {...a11y("travellers")} type="number" min={1} max={12} inputMode="numeric" value={String(s.travellers)} onChange={set("travellers")} /></Field>
              <Field id="q-ages" label={f.travellerAges} hint={f.travellerAgesHint} error={err("ages")}><Input {...a11y("ages")} inputMode="numeric" dir="ltr" maxLength={60} value={String(s.ages)} onChange={set("ages")} /></Field>
              <Field id="q-startDate" label={f.departure} error={err("startDate")}><Input {...a11y("startDate")} type="date" value={String(s.startDate)} onChange={set("startDate")} /></Field>
              {variant !== "super_visa" && <Field id="q-endDate" label={f.returnDate} error={err("endDate")} optional={dict.common.optional}><Input {...a11y("endDate")} type="date" value={String(s.endDate)} onChange={set("endDate")} /></Field>}
              <Field id="q-destination" label={variant === "travel" ? f.destination : f.visitorsFrom} error={err("destination")} optional={dict.common.optional}><Input {...a11y("destination")} maxLength={100} value={String(s.destination)} onChange={set("destination")} /></Field>
              {variant === "travel" && (
                <Field id="q-tripType" label={f.tripType}><Select {...a11y("tripType")} value={String(s.tripType)} onChange={set("tripType")}><option value="single">{f.singleTrip}</option><option value="multi">{f.multiTrip}</option><option value="unsure">{f.notSure}</option></Select></Field>
              )}
              {variant === "visitors" && (
                <Field id="q-coverageAmount" label={f.coverageAmount} optional={dict.common.optional}><Select {...a11y("coverageAmount")} value={String(s.coverageAmount)} onChange={set("coverageAmount")}><option value="">{f.notSure}</option>{["$25,000", "$50,000", "$100,000", "$150,000", "$200,000+"].map((v) => <option key={v} value={v}>{v}</option>)}</Select></Field>
              )}
              {variant === "super_visa" && (
                <>
                  <Field id="q-superVisaStatus" label={f.superVisaStatus}><Select {...a11y("superVisaStatus")} value={String(s.superVisaStatus)} onChange={set("superVisaStatus")}><option value="planning">{f.svPlanning}</option><option value="applied">{f.svApplied}</option><option value="approved">{f.svApproved}</option><option value="extension">{f.svExtension}</option></Select></Field>
                  <Field id="q-paymentPreference" label={f.paymentPreference}><Select {...a11y("paymentPreference")} value={String(s.paymentPreference)} onChange={set("paymentPreference")}><option value="full">{f.payFull}</option><option value="monthly">{f.payMonthly}</option><option value="unsure">{f.notSure}</option></Select></Field>
                </>
              )}
            </>
          )}
          <Field id="q-preferredLanguage" label={f.preferredLanguage}>
            <Select {...a11y("preferredLanguage")} value={String(s.preferredLanguage)} onChange={set("preferredLanguage")}>
              <option value="en">English</option><option value="ru">Русский</option><option value="he">עברית</option>
            </Select>
          </Field>
          <Field id="q-contactMethod" label={f.contactMethod}>
            <Select {...a11y("contactMethod")} value={String(s.contactMethod)} onChange={set("contactMethod")}>
              {(["phone", "email", "text", "any"] as const).map((m) => <option key={m} value={m}>{dict.contactMethods[m]}</option>)}
            </Select>
          </Field>
        </div>
      )}

      {step === 2 && (
        <div>
          <Field id="q-message" label={f.message} hint={f.noSensitive} error={err("message")} optional={dict.common.optional}>
            <Textarea {...a11y("message")} maxLength={1500} value={String(s.message)} onChange={set("message")} aria-describedby="q-message-hint q-message-error" />
          </Field>
          <label className="flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="consent" checked={s.consent === true} onChange={set("consent")} aria-invalid={Boolean(errors.consent) || undefined} aria-describedby="q-consent-error" className="mt-0.5 size-5 shrink-0 accent-emerald" />
            <span>{f.consent} <Link href={`/${locale}/legal/privacy`} className="text-emerald underline" target="_blank">{f.privacyLink}</Link></span>
          </label>
          <p id="q-consent-error" role={errors.consent ? "alert" : undefined} className="mt-1 min-h-[1.1em] text-xs text-[#b42318]">{err("consent")}</p>
          <Turnstile onToken={onToken} locale={locale} />
        </div>
      )}

      {status.kind === "error" && <p role="alert" className="mt-4 rounded-xl bg-[#fdecea] px-4 py-3 text-sm text-[#8a1c12]">{status.text}</p>}

      <div className="mt-6 flex items-center justify-between gap-3">
        {step > 0 ? <Button type="button" variant="outline" onClick={() => { setErrors({}); setStep(step - 1); }}>{dict.common.back}</Button> : <span />}
        <Button type="submit" disabled={status.kind === "sending"}>{status.kind === "sending" ? dict.common.sending : step === 2 ? dict.common.submit : dict.common.continue}</Button>
      </div>
    </form>
  );
}
