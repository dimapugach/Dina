import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { locales, localeMeta } from "@/lib/i18n/config";
import { legal, legalDocs, LEGAL_UPDATED, type LegalDoc } from "@/content/legal";
import { PageHero } from "@/components/sections/page-hero";

export function generateStaticParams() {
  return locales.flatMap((locale) => legalDocs.map((doc) => ({ locale, doc })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/legal/[doc]">) {
  const { locale: l, doc } = await params;
  const locale = asLocale(l);
  if (!legalDocs.includes(doc as LegalDoc)) return {};
  const d = await getDictionary(locale);
  return pageMetadata(locale, `/legal/${doc}`, d.legal[doc as LegalDoc], d.footer.disclaimer);
}

export default async function LegalPage({ params }: PageProps<"/[locale]/legal/[doc]">) {
  const { locale: l, doc } = await params;
  const locale = asLocale(l);
  if (!legalDocs.includes(doc as LegalDoc)) notFound();
  const dict = await getDictionary(locale);
  return (
    <>
      <PageHero title={dict.legal[doc as LegalDoc]} />
      <section className="section"><div className="container-x max-w-3xl">
        <p role="note" className="mb-8 rounded-xl bg-[#fff4dd] px-4 py-3 text-sm text-gold-ink">{dict.legal.draft}</p>
        <p className="text-sm text-muted">{dict.legal.lastUpdated}: {new Intl.DateTimeFormat(localeMeta[locale].intl, { dateStyle: "long" }).format(new Date(LEGAL_UPDATED))}</p>
        <div className="prose-dg mt-6"><ReactMarkdown>{legal[locale][doc as LegalDoc]}</ReactMarkdown></div>
      </div></section>
    </>
  );
}
