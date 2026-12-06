import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { Service } from "@/content/services";
import type { Locale } from "@/lib/i18n/config";

export function ServicesGrid({ locale, services, more }: { locale: Locale; services: Service[]; more: string }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <li key={s.slug}>
          <Reveal delay={(i % 4) * 0.06} className="h-full">
            <Link href={`/${locale}/insurance/${s.slug}`} className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-[18px] border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-soft">
              <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-[0%] scale-x-0 bg-gradient-to-r from-emerald to-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-[100%]" />
              <span className="grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-emerald/10 to-gold/15 text-emerald"><ServiceIcon name={s.icon} className="size-6" /></span>
              <h3 className="text-[1.3rem]">{s.content[locale].title}</h3>
              <p className="flex-1 text-[0.95rem] text-muted">{s.content[locale].short}</p>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald">{more}<ArrowRight className="rtl-flip size-4 transition group-hover:translate-x-0.5" aria-hidden /></span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
