import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/600-italic.css";
import "@fontsource/heebo/400.css";
import "@fontsource/heebo/500.css";
import "@fontsource/heebo/700.css";
import "@fontsource/frank-ruhl-libre/500.css";
import "@fontsource/frank-ruhl-libre/700.css";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSettings } from "@/lib/settings";
import { getEnabledServices } from "@/lib/content";
import { I18nProvider } from "@/components/i18n-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBar } from "@/components/layout/mobile-bar";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { BackToTop } from "@/components/layout/back-to-top";
import { PageViewTracker } from "@/components/layout/page-view";
import { JsonLd } from "@/components/json-ld";
import { brokerJsonLd, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#10243A", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.homeTitle, template: `%s | Dina Griman` },
    description: dict.meta.homeDescription,
    applicationName: "Dina Griman",
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
    formatDetection: { telephone: true },
    // The site has its own EN/RU/HE switcher, so stop Chrome offering to auto-translate.
    other: { google: "notranslate" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [dict, settings, services] = await Promise.all([getDictionary(locale), getSettings(), getEnabledServices()]);
  return (
    <html lang={locale} dir={localeMeta[locale].dir} translate="no">
      <body className="min-h-dvh">
        <I18nProvider locale={locale} dict={dict}>
          <a href="#main" className="fixed start-2 top-2 z-[100] -translate-y-20 rounded-lg bg-gold px-4 py-2 font-semibold text-navy focus:translate-y-0">{dict.common.skip}</a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer locale={locale} dict={dict} settings={settings} services={services} />
          <MobileBar locale={locale} dict={dict} phone={settings.contact.phone} />
          <BackToTop label={dict.common.backToTop} />
          <CookieConsent />
          <PageViewTracker locale={locale} />
        </I18nProvider>
        <JsonLd data={brokerJsonLd({ phone: settings.contact.phone, email: settings.contact.email, image: settings.media.heroPhoto || undefined, sameAs: [settings.social.facebook, settings.social.linkedin, settings.social.instagram, settings.social.youtube] })} />
      </body>
    </html>
  );
}
