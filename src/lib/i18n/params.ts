import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

export function asLocale(v: string): Locale {
  if (!isLocale(v)) notFound();
  return v;
}
