import "server-only";
import { unstable_cache } from "next/cache";
import en, { type Dictionary } from "./dictionaries/en";
import ru from "./dictionaries/ru";
import he from "./dictionaries/he";
import type { Locale } from "./config";
import { adminDb } from "@/lib/supabase/admin";

const base: Record<Locale, Dictionary> = { en, ru, he };

export function baseDictionary(locale: Locale): Dictionary {
  return base[locale];
}

/** Flatten nested dictionary into dotted keys (used by the admin translation editor). */
export function flatten(obj: unknown, prefix = "", out: Record<string, string> = {}): Record<string, string> {
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  } else if (typeof obj === "string") out[prefix] = obj;
  return out;
}

function applyOverrides(dict: Dictionary, overrides: { key: string; value: string }[]): Dictionary {
  const copy = structuredClone(dict) as unknown as Record<string, unknown>;
  for (const { key, value } of overrides) {
    const parts = key.split(".");
    let node = copy as Record<string, unknown>;
    for (let i = 0; i < parts.length - 1; i++) {
      const next = node[parts[i]];
      if (!next || typeof next !== "object") { node = {}; break; }
      node = next as Record<string, unknown>;
    }
    const last = parts[parts.length - 1];
    if (typeof node[last] === "string") node[last] = value; // only existing keys can be overridden
  }
  return copy as unknown as Dictionary;
}

const loadOverrides = unstable_cache(
  async (locale: Locale) => {
    const db = adminDb();
    if (!db) return [];
    const { data } = await db.from("translation_overrides").select("key,value").eq("locale", locale);
    return data ?? [];
  },
  ["translation-overrides"],
  { tags: ["translations"], revalidate: 3600 },
);

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const overrides = await loadOverrides(locale).catch(() => []);
  return overrides.length ? applyOverrides(base[locale], overrides) : base[locale];
}
