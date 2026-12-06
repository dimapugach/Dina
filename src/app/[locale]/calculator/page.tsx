import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { Calculator } from "@/components/forms/calculator";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata({ params }: PageProps<"/[locale]/calculator">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/calculator", d.calculator.title, d.calculator.metaDescription);
}

export default async function CalculatorPage({ params }: PageProps<"/[locale]/calculator">) {
  const locale = asLocale((await params).locale);
  const dict = await getDictionary(locale);
  return (
    <>
      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
        <div className="pointer-events-none absolute -end-48 -top-48 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(23,107,89,.5),transparent_65%)]" aria-hidden />
        <div className="container-x relative">
          <div className="mb-12 max-w-3xl"><p className="eyebrow !text-gold">{dict.calculator.eyebrow}</p><h1 className="mt-3 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1]">{dict.calculator.heading}</h1><p className="mt-4 text-lg text-white/72">{dict.calculator.sub}</p></div>
          <Calculator />
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} quoteHref={`/${locale}/quote?type=life-insurance`} />
    </>
  );
}
