import type { Metadata } from "next";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Canonical + hreflang alternates for a path that exists in all three languages. `path` has no locale prefix. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string, opts: { image?: string; noindex?: boolean; type?: "website" | "article" } = {}): Metadata {
  const p = path === "/" ? "" : path;
  const languages = Object.fromEntries(locales.map((l) => [localeMeta[l].hreflang, `${SITE_URL}/${l}${p}`]));
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${locale}${p}`, languages: { ...languages, "x-default": `${SITE_URL}/en${p}` } },
    openGraph: {
      type: opts.type ?? "website",
      url: `${SITE_URL}/${locale}${p}`,
      title,
      description,
      siteName: "Dina Griman — Licensed Insurance Broker",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      ...(opts.image ? { images: [{ url: opts.image, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: opts.noindex ? { index: false, follow: false } : undefined,
  };
}

/** Organization / person schema — only verified facts (no invented address, rating or licences). */
export function brokerJsonLd(opts: { phone?: string; email?: string; image?: string; sameAs: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": `${SITE_URL}/#broker`,
    name: "Dina Griman — Licensed Insurance Broker",
    url: SITE_URL,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.phone ? { telephone: opts.phone } : {}),
    ...(opts.email ? { email: opts.email } : {}),
    address: { "@type": "PostalAddress", streetAddress: "1661 Portage Ave, 5th Floor", postalCode: "R3J 3T7", addressLocality: "Winnipeg", addressRegion: "MB", addressCountry: "CA" },
    areaServed: ["Manitoba", "Saskatchewan", "Alberta", "British Columbia", "Ontario", "New Brunswick", "Nova Scotia"].map((n) => ({ "@type": "AdministrativeArea", name: n })),
    knowsLanguage: ["en", "ru", "he"],
    founder: { "@type": "Person", name: "Dina Griman", jobTitle: "Licensed Insurance Broker", knowsLanguage: ["English", "Russian", "Hebrew"] },
    sameAs: opts.sameAs.filter(Boolean),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
