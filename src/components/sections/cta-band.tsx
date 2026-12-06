import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";

export function CtaBand({ locale, dict, quoteHref }: { locale: Locale; dict: Dictionary; quoteHref?: string }) {
  return (
    <section className="container-x my-20">
      <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white md:p-14">
        <div className="absolute -end-32 -top-32 size-96 rounded-full bg-[radial-gradient(circle,rgba(23,107,89,.55),transparent_65%)]" aria-hidden />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div><h2 className="text-3xl md:text-4xl">{dict.services.ctaTitle}</h2><p className="mt-3 max-w-xl text-white/75">{dict.services.ctaText}</p></div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="gold"><Link href={quoteHref ?? `/${locale}/quote`}>{dict.common.getQuote}</Link></Button>
            <Button asChild variant="ghost"><Link href={`/${locale}/book`}>{dict.common.bookConsultation}</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
