import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { locales } from "@/lib/i18n/config";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteForm } from "@/components/forms/quote-form";
import { serviceBySlug } from "@/content/services";

const variants = { travel: { v: "travel", slug: "travel-insurance", key: "travelTitle" }, visitors: { v: "visitors", slug: "visitors-to-canada-insurance", key: "visitorsTitle" }, "super-visa": { v: "super_visa", slug: "super-visa-insurance", key: "superVisaTitle" } } as const;
type V = keyof typeof variants;

export function generateStaticParams() {
  return locales.flatMap((locale) => Object.keys(variants).map((variant) => ({ locale, variant })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/quote/[variant]">) {
  const { locale: l, variant } = await params;
  const locale = asLocale(l);
  if (!(variant in variants)) return {};
  const d = await getDictionary(locale);
  const cfg = variants[variant as V];
  return pageMetadata(locale, `/quote/${variant}`, d.quote[cfg.key], serviceBySlug(cfg.slug)!.content[locale].metaDescription);
}

export default async function VariantQuote({ params }: PageProps<"/[locale]/quote/[variant]">) {
  const { locale: l, variant } = await params;
  const locale = asLocale(l);
  if (!(variant in variants)) notFound();
  const cfg = variants[variant as V];
  const dict = await getDictionary(locale);
  const svc = serviceBySlug(cfg.slug)!;
  return (
    <>
      <PageHero eyebrow={dict.quote.title} title={dict.quote[cfg.key]} sub={svc.content[locale].short} />
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_.6fr]">
          <QuoteForm variant={cfg.v} />
          <aside className="space-y-4 text-sm text-muted">
            <p className="rounded-2xl bg-white p-5">{dict.quote.noPrices}</p>
            {svc.officialLinks?.map((o) => <a key={o.href} href={o.href} target="_blank" rel="noopener noreferrer" className="block rounded-2xl bg-white p-5 font-semibold text-emerald underline">{o.label}</a>)}
            <p className="rounded-2xl bg-white p-5">{dict.services.disclaimer}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
