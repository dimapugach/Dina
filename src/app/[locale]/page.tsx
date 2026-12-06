import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSettings } from "@/lib/settings";
import { getEnabledServices, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { HomeHero, TrustStrip } from "@/components/sections/home-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { SectionHead } from "@/components/sections/page-hero";
import { ReviewsSection } from "@/components/sections/reviews";
import { SocialSection } from "@/components/sections/social";
import { Calculator } from "@/components/forms/calculator";
import { QuoteForm } from "@/components/forms/quote-form";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ContactCards } from "@/components/sections/contact-cards";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  const s = await getSettings();
  return pageMetadata(locale, "/", d.meta.homeTitle, d.meta.homeDescription, { image: s.media.ogImage || undefined });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const [dict, settings, services, { posts }] = await Promise.all([getDictionary(locale), getSettings(), getEnabledServices(), getPosts(locale)]);
  const h = dict.home;
  return (
    <>
      <HomeHero locale={locale} dict={dict} photo={settings.media.heroPhoto} />
      <TrustStrip dict={dict} />

      <section className="section" id="about">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative aspect-square overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-mist to-[#e9eef5]">
            {settings.media.aboutPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.media.aboutPhoto} alt={h.photoAlt} className="size-full object-cover" loading="lazy" />
            ) : (
              <div className="grid size-full place-items-center p-12">
                <p className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] leading-snug"><Quote className="mb-4 size-10 text-gold" aria-hidden />{h.aboutTitle}</p>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">{h.aboutEyebrow}</p>
            <h2 className="h-section mt-3 mb-5">{h.aboutTitle}</h2>
            <p className="text-lg text-muted">{h.aboutText}</p>
            <ul className="my-8 grid gap-3.5">
              {[h.aboutPoint1, h.aboutPoint2, h.aboutPoint3].map((p) => <li key={p} className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald" aria-hidden />{p}</li>)}
            </ul>
            <Button asChild variant="outline"><Link href={`/${locale}/about`}>{h.aboutMore}<ArrowRight className="rtl-flip size-4" aria-hidden /></Link></Button>
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist" id="services">
        <div className="container-x">
          <SectionHead center eyebrow={h.servicesEyebrow} title={h.servicesTitle} sub={h.servicesSub} />
          <ServicesGrid locale={locale} services={services} more={dict.common.learnMore} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow={h.whyEyebrow} title={h.whyTitle} />
          <ol className="grid gap-5 md:grid-cols-3">
            {[[h.why1Title, h.why1Text], [h.why2Title, h.why2Text], [h.why3Title, h.why3Text]].map(([t, x], i) => (
              <li key={t}><Reveal delay={i * 0.08} className="h-full rounded-[18px] border border-line p-8">
                <span className="font-serif text-4xl text-gold" aria-hidden>0{i + 1}</span>
                <h3 className="mt-3 mb-2 text-xl">{t}</h3><p className="text-muted">{x}</p>
              </Reveal></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-navy text-white" id="calculator">
        <div className="pointer-events-none absolute -end-48 -top-48 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(23,107,89,.5),transparent_65%)]" aria-hidden />
        <div className="container-x relative">
          <div className="mb-12 max-w-3xl"><p className="eyebrow !text-gold">{dict.calculator.eyebrow}</p><h2 className="h-section mt-3">{dict.calculator.heading}</h2><p className="mt-4 text-lg text-white/72">{dict.calculator.sub}</p></div>
          <Calculator />
        </div>
      </section>

      <ReviewsSection locale={locale} dict={dict} />
      <SocialSection posts={posts} facebook={settings.social.facebook} linkedin={settings.social.linkedin} />

      <section className="section" id="contact">
        <div className="container-x grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="eyebrow">{h.contactEyebrow}</p>
            <h2 className="h-section mt-3 mb-4">{h.contactTitle}</h2>
            <p className="text-muted">{h.contactText}</p>
            <ContactCards dict={dict} locale={locale} settings={settings} />
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
