import { getDictionary } from "@/lib/i18n/dictionaries";
import { getEnabledServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CtaBand } from "@/components/sections/cta-band";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[locale]/insurance">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/insurance", d.services.indexTitle, d.services.indexDescription);
}

export default async function InsuranceIndex({ params }: PageProps<"/[locale]/insurance">) {
  const locale = asLocale((await params).locale);
  const [dict, services] = await Promise.all([getDictionary(locale), getEnabledServices()]);
  return (
    <>
      <PageHero eyebrow={dict.nav.insurance} title={dict.services.indexHeading} sub={dict.services.indexSub} />
      <section className="section bg-mist"><div className="container-x"><ServicesGrid locale={locale} services={services} more={dict.common.learnMore} /><p className="mt-8 text-sm text-muted">{dict.services.availabilityNote}</p></div></section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
