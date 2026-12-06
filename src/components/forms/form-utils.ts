"use client";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export type SubmitResult = { ok: true; emailed?: boolean } | { ok: false; error: string; fields?: Record<string, string> };

export async function postJson(url: string, body: unknown): Promise<SubmitResult> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({ ok: false, error: "serverError" }));
    return j as SubmitResult;
  } catch {
    return { ok: false, error: "serverError" };
  }
}

export function errorText(dict: Dictionary, code: string | undefined): string | undefined {
  if (!code) return undefined;
  const e = dict.forms.errors as Record<string, string>;
  return e[code] ?? e.required;
}

export function apiErrorText(dict: Dictionary, code: string): string {
  const m: Record<string, string> = {
    notConfigured: dict.forms.notConfigured, rateLimited: dict.forms.rateLimited, spamCheckFailed: dict.forms.spamCheckFailed,
    slotTaken: dict.booking.slotTaken, invalidLink: dict.booking.invalidLink, tooLate: dict.booking.tooLate,
  };
  return m[code] ?? dict.forms.serverError;
}
