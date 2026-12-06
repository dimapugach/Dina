export const locales = ["en", "ru", "he"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeMeta: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl"; intl: string; hreflang: string; ogLocale: string }> = {
  en: { label: "English", short: "EN", dir: "ltr", intl: "en-CA", hreflang: "en-CA", ogLocale: "en_CA" },
  ru: { label: "Русский", short: "RU", dir: "ltr", intl: "ru-RU", hreflang: "ru", ogLocale: "ru_RU" },
  he: { label: "עברית", short: "HE", dir: "rtl", intl: "he-IL", hreflang: "he", ogLocale: "he_IL" },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (locales as readonly string[]).includes(v);
}

export const provinces = ["MB", "SK", "AB", "BC", "ON", "NB", "NS"] as const;
export type Province = (typeof provinces)[number];
