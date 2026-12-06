"use client";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const KEY = "dg-consent"; // "granted" | "denied"
const GA = process.env.NEXT_PUBLIC_GA4_ID;

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } }

/** Cookie banner + Google Analytics 4 with Consent Mode v2 (analytics denied by default). */
export function CookieConsent() {
  const { dict, locale } = useI18n();
  const [choice, setChoice] = useState<string | null | undefined>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    setChoice(localStorage.getItem(KEY));
    const open = () => setChoice(null);
    window.addEventListener("dg:cookie-settings", open);
    return () => window.removeEventListener("dg:cookie-settings", open);
  }, []);

  useEffect(() => {
    if (choice === "granted") window.gtag?.("consent", "update", { analytics_storage: "granted" });
  }, [choice]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; } // initial view is sent by gtag config
    if (choice === "granted" && GA) window.gtag?.("event", "page_view", { page_path: pathname });
  }, [pathname, choice]);

  function decide(v: "granted" | "denied") {
    localStorage.setItem(KEY, v);
    window.gtag?.("consent", "update", { analytics_storage: v });
    setChoice(v);
  }

  return (
    <>
      {GA && choice === "granted" && (
        <>
          <Script id="ga-consent" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
        </>
      )}
      {choice === null && (
        <div role="dialog" aria-live="polite" aria-label={dict.cookies.settings} className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-2xl rounded-2xl border border-line bg-white p-5 shadow-soft md:bottom-6">
          <p className="text-sm text-muted">{dict.cookies.text} <Link className="text-emerald underline" href={`/${locale}/legal/cookies`}>{dict.legal.cookies}</Link></p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button size="sm" onClick={() => decide("granted")}>{dict.cookies.accept}</Button>
            <Button size="sm" variant="outline" onClick={() => decide("denied")}>{dict.cookies.reject}</Button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsLink({ label }: { label: string }) {
  return <button type="button" className="cursor-pointer hover:text-gold-2" onClick={() => window.dispatchEvent(new Event("dg:cookie-settings"))}>{label}</button>;
}
