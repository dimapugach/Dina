"use client";
import Link from "next/link";
import { useCallback, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Turnstile } from "@/components/forms/turnstile";
import { apiErrorText, errorText, postJson } from "@/components/forms/form-utils";
import { contactSchema, flattenErrors } from "@/lib/validation";

export function ContactForm() {
  const { dict, locale } = useI18n();
  const f = dict.forms;
  const [s, setS] = useState({ firstName: "", lastName: "", phone: "", email: "", message: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "done" | "error"; text?: string }>({ kind: "idle" });
  const [token, setToken] = useState<string | null>(null);
  const onToken = useCallback((t: string | null) => setToken(t), []);
  const set = (k: keyof typeof s) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setS((p) => ({ ...p, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = { ...s, locale, turnstileToken: token };
    const v = contactSchema.safeParse(body);
    if (!v.success) { setErrors(flattenErrors(v.error)); return; }
    setErrors({});
    setStatus({ kind: "sending" });
    const r = await postJson("/api/contact", body);
    if (r.ok) setStatus({ kind: "done", text: f.contactSuccess });
    else { if (r.fields) setErrors(r.fields); setStatus({ kind: "error", text: apiErrorText(dict, r.error) }); }
  }

  if (status.kind === "done") return <div role="status" className="rounded-3xl border border-line bg-white p-8 text-center"><CheckCircle2 className="mx-auto size-10 text-emerald" aria-hidden /><p className="mt-3">{status.text}</p></div>;
  const a = (k: string) => ({ id: `c-${k}`, name: k, "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": `c-${k}-error` });
  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-white p-6 shadow-soft md:p-9">
      <h2 className="mb-5 text-2xl">{f.contactTitle}</h2>
      <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden"><input tabIndex={-1} name="website" autoComplete="off" value={s.website} onChange={set("website")} /></div>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Field id="c-firstName" label={f.firstName} error={errorText(dict, errors.firstName)}><Input {...a("firstName")} autoComplete="given-name" value={s.firstName} onChange={set("firstName")} /></Field>
        <Field id="c-lastName" label={f.lastName} error={errorText(dict, errors.lastName)}><Input {...a("lastName")} autoComplete="family-name" value={s.lastName} onChange={set("lastName")} /></Field>
        <Field id="c-phone" label={f.phone} error={errorText(dict, errors.phone)}><Input {...a("phone")} type="tel" dir="ltr" autoComplete="tel" value={s.phone} onChange={set("phone")} /></Field>
        <Field id="c-email" label={f.email} error={errorText(dict, errors.email)}><Input {...a("email")} type="email" dir="ltr" autoComplete="email" value={s.email} onChange={set("email")} /></Field>
      </div>
      <Field id="c-message" label={f.message} hint={f.noSensitive} error={errorText(dict, errors.message)}><Textarea {...a("message")} maxLength={1500} value={s.message} onChange={set("message")} /></Field>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" checked={s.consent} onChange={set("consent")} aria-invalid={Boolean(errors.consent) || undefined} aria-describedby="c-consent-error" className="mt-0.5 size-5 shrink-0 accent-emerald" />
        <span>{f.consent} <Link href={`/${locale}/legal/privacy`} className="text-emerald underline" target="_blank">{f.privacyLink}</Link></span>
      </label>
      <p id="c-consent-error" role={errors.consent ? "alert" : undefined} className="mt-1 min-h-[1.1em] text-xs text-[#b42318]">{errorText(dict, errors.consent)}</p>
      <Turnstile onToken={onToken} locale={locale} />
      {status.kind === "error" && <p role="alert" className="mt-3 rounded-xl bg-[#fdecea] px-4 py-3 text-sm text-[#8a1c12]">{status.text}</p>}
      <Button type="submit" className="mt-5" disabled={status.kind === "sending"}>{status.kind === "sending" ? dict.common.sending : dict.common.submit}</Button>
    </form>
  );
}
