import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Check, ExternalLink } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getEnabledServices } from "@/lib/content";
import { services } from "@/content/services";
import { locales } from "@/lib/i18n/config";
import { pageMetadata, breadcrumbJsonLd, faqJsonLd, SITE_URL } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";

export const revalidate = 3600;
export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/insurance/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata(locale, `/insurance/${slug}`, s.content[locale].metaTitle, s.content[locale].metaDescription);
}

const quotePath = { quote: "quote", travel: "quote/travel", visitors: "quote/visitors", super_visa: "quote/super-visa" } as const;

export default async function ServicePage({ params }: PageProps<"/[locale]/insurance/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const enabled = await getEnabledServices();
  const svc = enabled.find((x) => x.slug === slug);
  if (!svc) notFound();
  const dict = await getDictionary(locale);
  const c = svc.content[locale];
  const quoteHref = `/${locale}/${quotePath[svc.quoteSource]}${svc.quoteSource === "quote" ? `?type=${svc.slug}` : ""}`;
  return (
    <>
      <PageHero eyebrow={dict.nav.insurance} title={c.title} sub={c.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="gold"><Link href={quoteHref}>{dict.common.getQuote}</Link></Button>
          <Button asChild variant="ghost"><Link href={`/${locale}/book`}>{dict.common.bookConsultation}</Link></Button>
        </div>
      </PageHero>
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1.3fr_.7fr]">
          <div className="space-y-14">
            <Reveal><h2 className="text-3xl">{dict.services.whatItIs}</h2><p className="mt-4 text-lg leading-relaxed text-[#2a3d55]">{c.whatItIs}</p>
              {svc.officialLinks?.map((o) => <a key={o.href} href={o.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-emerald underline underline-offset-4">{o.label}<ExternalLink className="size-4" aria-hidden /></a>)}
            </Reveal>
            <div>
              <h2 className="text-3xl">{dict.services.options}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {c.options.map((o, i) => <li key={o.title}><Reveal delay={i * 0.05} className="h-full rounded-2xl border border-line bg-white p-6"><h3 className="text-lg">{o.title}</h3><p className="mt-2 text-muted">{o.text}</p></Reveal></li>)}
              </ul>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal className="rounded-2xl bg-emerald/6 p-7"><h2 className="text-2xl">{dict.services.benefits}</h2><ul className="mt-4 space-y-3">{c.benefits.map((b) => <li key={b} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-emerald" aria-hidden />{b}</li>)}</ul></Reveal>
              <Reveal delay={0.05} className="rounded-2xl bg-[#fff8ec] p-7"><h2 className="text-2xl">{dict.services.limitations}</h2><ul className="mt-4 space-y-3">{c.limitations.map((b) => <li key={b} className="flex gap-2.5"><AlertTriangle className="mt-1 size-4 shrink-0 text-gold-ink" aria-hidden />{b}</li>)}</ul></Reveal>
            </div>
            <div>
              <h2 className="text-3xl">{dict.services.faqs}</h2>
              <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
                {c.faqs.map((f) => <details key={f.q} className="group p-5"><summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary><p className="mt-3 text-muted">{f.a}</p></details>)}
              </div>
            </div>
            <p className="rounded-xl bg-mist p-5 text-sm text-muted">{dict.services.disclaimer} {dict.services.availabilityNote}</p>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald/10 to-gold/15 text-emerald"><ServiceIcon name={svc.icon} className="size-7" /></span>
              <p className="mt-4 font-serif text-2xl">{dict.services.ctaTitle}</p>
              <p className="mt-2 text-sm text-muted">{dict.quote.noPrices}</p>
              <div className="mt-5 grid gap-3"><Button asChild><Link href={quoteHref}>{dict.common.getQuote}</Link></Button><Button asChild variant="outline"><Link href={`/${locale}/book`}>{dict.common.bookConsultation}</Link></Button></div>
            </div>
            <nav aria-label={dict.services.related} className="mt-6 rounded-3xl border border-line p-6">
              <p className="font-semibold">{dict.services.related}</p>
              <ul className="mt-3 space-y-2">{enabled.filter((x) => x.slug !== svc.slug).map((x) => <li key={x.slug}><Link href={`/${locale}/insurance/${x.slug}`} className="text-muted hover:text-emerald">{x.content[locale].title}</Link></li>)}</ul>
            </nav>
          </aside>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} quoteHref={quoteHref} />
      <JsonLd data={faqJsonLd(c.faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: dict.common.home, url: `${SITE_URL}/${locale}` }, { name: dict.nav.insurance, url: `${SITE_URL}/${locale}/insurance` }, { name: c.title, url: `${SITE_URL}/${locale}/insurance/${slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: c.title, description: c.metaDescription, provider: { "@id": `${SITE_URL}/#broker` }, areaServed: "CA", url: `${SITE_URL}/${locale}/insurance/${slug}` }} />
    </>
  );
}
