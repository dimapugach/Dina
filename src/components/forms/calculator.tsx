"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { localeMeta } from "@/lib/i18n/config";

type Vals = { age: string; income: string; mortgage: string; debts: string; dependants: string; existing: string; years: string };
const limits: Record<keyof Vals, [number, number]> = { age: [18, 85], income: [0, 10_000_000], mortgage: [0, 50_000_000], debts: [0, 50_000_000], dependants: [0, 15], existing: [0, 100_000_000], years: [1, 40] };

export function lifeNeed(v: Record<keyof Vals, number>) {
  const income = v.income * v.years;
  const debts = v.mortgage + v.debts;
  return { income, debts, existing: v.existing, need: Math.max(0, income + debts - v.existing) };
}

export function Calculator() {
  const { dict, locale } = useI18n();
  const c = dict.calculator;
  // Fields start empty; empty amounts count as 0. Age and income are needed for an estimate.
  const [v, setV] = useState<Vals>({ age: "", income: "", mortgage: "", debts: "", dependants: "", existing: "", years: "10" });
  const nums = useMemo(() => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x === "" ? 0 : Number(x)])) as Record<keyof Vals, number>, [v]);
  const invalid = (Object.keys(limits) as (keyof Vals)[]).filter((k) => v[k] !== "" && (!Number.isFinite(nums[k]) || nums[k] < limits[k][0] || nums[k] > limits[k][1]));
  const ready = v.age !== "" && v.income !== "" && invalid.length === 0;
  const r = lifeNeed(nums);
  const money = (n: number) => new Intl.NumberFormat(localeMeta[locale].intl, { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(n);
  const notes = !ready ? [] : [v.dependants !== "" && nums.dependants === 0 && c.noDependants, nums.age + nums.years > 65 && c.pastRetirement].filter(Boolean) as string[];

  function toQuote() {
    if (!ready) return;
    try { sessionStorage.setItem("dg-calc", JSON.stringify({ ...nums, estimate: Math.round(r.need / 1000) * 1000 })); } catch {}
  }

  const field = (k: keyof Vals, label: string, step = 1000) => (
    <div>
      <label htmlFor={`calc-${k}`} className="mb-1.5 block text-[0.82rem] font-medium text-white/75">{label}</label>
      <input id={`calc-${k}`} type="number" inputMode="numeric" min={limits[k][0]} max={limits[k][1]} step={step} value={v[k]}
        aria-invalid={invalid.includes(k)} onChange={(e) => setV({ ...v, [k]: e.target.value })}
        className="min-h-12 w-full rounded-xl border border-white/18 bg-white/6 px-3.5 text-white focus:border-gold focus:ring-[3px] focus:ring-gold/25 focus:outline-none aria-[invalid=true]:border-[#ff8a80]" />
    </div>
  );

  return (
    <div className="relative z-[1] grid gap-7 lg:grid-cols-[1.2fr_.8fr]">
      <form className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-describedby="calc-warning">
        <div className="grid gap-4 sm:grid-cols-2">
          {field("age", c.age, 1)}
          {field("income", c.income)}
          {field("mortgage", c.mortgage)}
          {field("debts", c.debts)}
          {field("dependants", c.dependants, 1)}
          {field("existing", c.existing)}
          <div className="sm:col-span-2">
            <label htmlFor="calc-years" className="mb-1.5 block text-[0.82rem] font-medium text-white/75">{c.years}: <b className="text-gold-2">{v.years} {c.yearsUnit}</b></label>
            <input id="calc-years" type="range" min={1} max={30} value={v.years} onChange={(e) => setV({ ...v, years: e.target.value })} className="w-full accent-gold" />
          </div>
        </div>
        {invalid.length > 0 && <p role="alert" className="mt-4 text-sm text-[#ffb4ab]">{c.invalid}</p>}
      </form>
      <div className="flex flex-col gap-3.5 rounded-3xl bg-gradient-to-br from-white to-[#f4efe4] p-7 text-navy md:p-8" aria-live="polite">
        <p className="eyebrow">{c.estimate}</p>
        <p className="font-serif text-[clamp(2.2rem,4vw,3rem)] leading-none text-emerald">{ready ? money(Math.round(r.need / 1000) * 1000) : "—"}</p>
        {!ready && invalid.length === 0 && <p className="text-sm text-muted">{c.enterValues}</p>}
        <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm">
          <dt className="text-muted">{c.incomeReplacement}</dt><dd className="text-end font-semibold">{ready ? money(r.income) : "—"}</dd>
          <dt className="text-muted">{c.mortgageDebts}</dt><dd className="text-end font-semibold">{ready ? money(r.debts) : "—"}</dd>
          <dt className="text-muted">{c.minusExisting}</dt><dd className="text-end font-semibold">{ready ? `− ${money(r.existing)}` : "—"}</dd>
        </dl>
        {notes.map((n) => <p key={n} className="rounded-lg bg-emerald/8 px-3 py-2 text-sm text-emerald">{n}</p>)}
        <details className="text-sm text-muted"><summary className="cursor-pointer font-medium text-navy"><Info className="me-1 inline size-4" aria-hidden />{c.howCalculated}</summary><p className="mt-2">{c.formula}</p></details>
        <Button asChild><Link href={`/${locale}/quote?type=life-insurance&from=calculator`} onClick={toQuote}>{c.cta}</Link></Button>
        <p id="calc-warning" className="mt-auto border-t border-[#e6dcc8] pt-3.5 text-xs text-muted">{c.warning}</p>
      </div>
    </div>
  );
}
