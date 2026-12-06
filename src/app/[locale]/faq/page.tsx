import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { faq } from "@/content/faq";
import { PageHero } from "@/components/sections/page-hero";
import { FaqList } from "@/components/sections/faq-list";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/faq", d.faq.title, d.faq.metaDescription);
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const locale = asLocale((await params).locale);
  const dict = await getDictionary(locale);
  return (
    <>
      <PageHero eyebrow={dict.nav.faq} title={dict.faq.heading} sub={dict.faq.sub} />
      <section className="section bg-mist"><div className="container-x max-w-4xl">
        <FaqList items={faq[locale]} />
        <Button asChild className="mt-10"><Link href={`/${locale}/contact`}>{dict.faq.ask}</Link></Button>
      </div></section>
      <JsonLd data={faqJsonLd(faq[locale])} />
    </>
  );
}
