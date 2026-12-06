import Link from "next/link";
import { Plane, Stamp, Users } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteForm } from "@/components/forms/quote-form";

export async function generateMetadata({ params }: PageProps<"/[locale]/quote">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/quote", d.quote.title, d.quote.metaDescription);
}

export default async function QuotePage({ params, searchParams }: PageProps<"/[locale]/quote">) {
  const locale = asLocale((await params).locale);
  const sp = await searchParams;
  const type = typeof sp.type === "string" ? sp.type : undefined;
  const dict = await getDictionary(locale);
  const special = [
    { href: "travel", label: dict.quote.travelTitle, Icon: Plane },
    { href: "visitors", label: dict.quote.visitorsTitle, Icon: Users },
    { href: "super-visa", label: dict.quote.superVisaTitle, Icon: Stamp },
  ];
  return (
    <>
      <PageHero eyebrow={dict.quote.title} title={dict.quote.heading} sub={dict.quote.sub} />
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_.6fr]">
          <QuoteForm key={type} defaultType={type} />
          <aside>
            <p className="font-semibold">{dict.quote.specialized}</p>
            <ul className="mt-4 grid gap-3">
              {special.map(({ href, label, Icon }) => (
                <li key={href}><Link href={`/${locale}/quote/${href}`} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:border-emerald"><Icon className="size-5 text-emerald" aria-hidden />{label}</Link></li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-white p-5 text-sm text-muted">{dict.quote.noPrices}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
