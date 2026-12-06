"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Cookie-less aggregate page-view counter (first-party statistics for the admin panel). */
export function PageViewTracker({ locale }: { locale: string }) {
  const path = usePathname();
  useEffect(() => {
    const body = JSON.stringify({ path, locale });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
  }, [path, locale]);
  return null;
}
