import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function interpolate(s: string, vars: Record<string, string | number>) {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

export function telHref(phone: string) {
  const d = phone.replace(/[^\d+]/g, "");
  // Canadian 10-digit numbers get the +1 country code
  return "tel:" + (/^\d{10}$/.test(d) ? "+1" + d : d);
}
