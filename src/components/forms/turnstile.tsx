"use client";
import Script from "next/script";
import { useEffect, useRef } from "react";

declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void } } }
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Cloudflare Turnstile (privacy-friendly CAPTCHA). Renders nothing when not configured. */
export function Turnstile({ onToken, locale }: { onToken: (t: string | null) => void; locale: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);
  useEffect(() => {
    if (!SITE_KEY) return;
    const t = setInterval(() => {
      if (window.turnstile && ref.current && !id.current) {
        id.current = window.turnstile.render(ref.current, { sitekey: SITE_KEY, language: locale, callback: onToken, "expired-callback": () => onToken(null) });
        clearInterval(t);
      }
    }, 200);
    return () => clearInterval(t);
  }, [onToken, locale]);
  if (!SITE_KEY) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" />
      <div ref={ref} className="my-3" />
    </>
  );
}
