import { Facebook, Linkedin } from "@/components/brand-icons";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { ContactCards } from "@/components/sections/contact-cards";
import { ContactForm } from "@/components/forms/contact-form";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/contact", d.contact.title, d.contact.metaDescription);
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = asLocale((await params).locale);
  const [dict, settings] = await Promise.all([getDictionary(locale), getSettings()]);
  const mapQ = settings.contact.mapEmbedQuery;
  return (
    <>
      <PageHero eyebrow={dict.nav.contact} title={dict.contact.heading} sub={dict.contact.sub} />
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <ContactCards dict={dict} locale={locale} settings={settings} />
            <p className="mt-6 text-sm text-muted">{dict.contact.servingArea}</p>
            <h2 className="mt-8 text-xl">{dict.contact.social}</h2>
            <div className="mt-3 flex gap-3">
              {settings.social.facebook && <a href={settings.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 hover:border-emerald"><Facebook className="size-4" aria-hidden />Facebook</a>}
              {settings.social.linkedin && <a href={settings.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 hover:border-emerald"><Linkedin className="size-4" aria-hidden />LinkedIn</a>}
            </div>
          </div>
          <ContactForm />
        </div>
        <div className="container-x mt-12">
          <h2 className="sr-only">{dict.contact.map}</h2>
          {mapQ && settings.contact.confirmed ? (
            <iframe title={dict.contact.map} className="h-[380px] w-full rounded-3xl border border-line" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQ)}&output=embed`} />
          ) : (
            <div className="grid h-48 place-items-center rounded-3xl border-[1.5px] border-dashed border-[#cdd6e2] bg-white text-muted">{dict.contact.mapPending}</div>
          )}
        </div>
      </section>
    </>
  );
}
