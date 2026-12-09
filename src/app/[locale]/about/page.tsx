import Link from "next/link";
import { HeartHandshake, MessagesSquare, ShieldCheck, Users } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSettings } from "@/lib/settings";
import { pageMetadata, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { Monogram } from "@/components/logo";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/about", d.about.title, d.about.metaDescription);
}

export default async function About({ params }: PageProps<"/[locale]/about">) {
  const locale = asLocale((await params).locale);
  const [dict, settings] = await Promise.all([getDictionary(locale), getSettings()]);
  const a = dict.about;
  const values = [[ShieldCheck, a.value1Title, a.value1Text], [Users, a.value2Title, a.value2Text], [HeartHandshake, a.value3Title, a.value3Text]] as const;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.heading} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-mist to-[#e9eef5]">
            {settings.media.aboutPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.media.aboutPhoto} alt={dict.home.photoAlt} className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center p-10 text-center"><div><Monogram className="mx-auto size-24 text-4xl" /><p className="mt-4 text-sm text-muted">{dict.home.photoPlaceholder}</p></div></div>
            )}
          </Reveal>
          <div className="space-y-10">
            <Reveal><p className="text-xl leading-relaxed">{a.intro}</p></Reveal>
            <Reveal><h2 className="text-3xl">{a.approachTitle}</h2><p className="mt-3 text-lg text-muted">{a.approachText}</p></Reveal>
            <Reveal><h2 className="text-3xl">{a.motivationTitle}</h2><p className="mt-3 text-lg text-muted">{a.motivationText}</p></Reveal>
          </div>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container-x">
          <h2 className="h-section mb-10">{a.valuesTitle}</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {values.map(([Icon, t, x], i) => (
              <li key={t}><Reveal delay={i * 0.06} className="h-full rounded-[18px] border border-line bg-white p-8"><Icon className="size-8 text-emerald" aria-hidden /><h3 className="mt-4 text-xl">{t}</h3><p className="mt-2 text-muted">{x}</p></Reveal></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-line p-8">
            <h2 className="text-2xl">{a.credentialsTitle}</h2>
            <p className="mt-4 font-semibold">{a.licensedIn}:</p>
            <ul className="mt-3 flex flex-wrap gap-2">{settings.licensing.provinces.map((p) => <li key={p} className="rounded-full bg-mist px-3.5 py-1.5 text-sm">{dict.provinces[p as keyof typeof dict.provinces] ?? p}</li>)}</ul>
            {Object.keys(settings.licensing.licenceNumbers).length > 0 ? (
              <ul className="mt-4 space-y-1 text-sm text-muted">{Object.entries(settings.licensing.licenceNumbers).map(([p, n]) => <li key={p}>{dict.provinces[p as keyof typeof dict.provinces] ?? p}: {n}</li>)}</ul>
            ) : <p className="mt-4 text-sm text-muted">{a.licenceNote}</p>}
          </div>
          <div className="rounded-3xl border border-line p-8">
            <h2 className="flex items-center gap-2 text-2xl"><MessagesSquare className="size-6 text-emerald" aria-hidden />{a.languagesTitle}</h2>
            <ul className="mt-5 grid gap-3 text-lg">{({ en: ["en", "ru", "he"], ru: ["ru", "en", "he"], he: ["he", "en", "ru"] } as const)[locale].map((l) => <li key={l} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3"><span>{dict.languages[l]}</span><span lang={l} className="text-muted">{{ en: "English", ru: "Русский", he: "עברית" }[l]}</span></li>)}</ul>
            <Link href={`/${locale}/book`} className="mt-6 inline-block font-semibold text-emerald underline underline-offset-4">{dict.common.bookConsultation}</Link>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
      <JsonLd data={breadcrumbJsonLd([{ name: dict.common.home, url: `${SITE_URL}/${locale}` }, { name: a.title, url: `${SITE_URL}/${locale}/about` }])} />
    </>
  );
}
