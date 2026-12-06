"use client";
import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import type { FaqItem } from "@/content/faq";

export function FaqList({ items }: { items: FaqItem[] }) {
  const { dict } = useI18n();
  const [q, setQ] = useState("");
  const list = useMemo(() => { const s = q.trim().toLowerCase(); return s ? items.filter((i) => (i.q + " " + i.a).toLowerCase().includes(s)) : items; }, [q, items]);
  return (
    <div>
      <label className="relative block max-w-xl">
        <span className="sr-only">{dict.faq.search}</span>
        <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={dict.faq.search} className="min-h-12 w-full rounded-full border border-line bg-white ps-12 pe-4 focus:border-emerald focus:outline-none" />
      </label>
      <div className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white" aria-live="polite">
        {list.map((f) => (
          <details key={f.q} className="group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">{f.q}<ChevronDown className="size-5 shrink-0 text-emerald transition group-open:rotate-180" aria-hidden /></summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
        {!list.length && <p className="p-6 text-muted">{dict.faq.noResults}</p>}
      </div>
    </div>
  );
}
