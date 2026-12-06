import "server-only";
import { NextResponse } from "next/server";
import { rateLimit, sameOrigin, verifyTurnstile } from "@/lib/request";
import { features } from "@/lib/env";

export type ApiError = "notConfigured" | "rateLimited" | "spamCheckFailed" | "serverError" | "validation" | "slotTaken" | "invalidLink" | "tooLate";

export const fail = (code: ApiError, status: number, fields?: Record<string, string>) => NextResponse.json({ ok: false, error: code, fields }, { status });

/** Shared protections for public form endpoints. Returns an error response or null. */
export async function guardPublicPost(bucket: string, body: { website?: string; turnstileToken?: string | null }, max = 5, windowSec = 600) {
  if (!features.database) return fail("notConfigured", 503);
  if (!(await sameOrigin())) return fail("serverError", 403);
  // Honeypot: bots fill hidden fields. Pretend nothing happened? No — reject without saving.
  if (body.website) return fail("spamCheckFailed", 400);
  if (!(await rateLimit(bucket, max, windowSec))) return fail("rateLimited", 429);
  if (!(await verifyTurnstile(body.turnstileToken))) return fail("spamCheckFailed", 400);
  return null;
}

/** Parses a JSON body; returns null for cross-site requests, oversized or malformed bodies. */
export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  if (!(await sameOrigin())) return null;
  const len = Number(req.headers.get("content-length") || 0);
  if (len > 20_000) return null;
  try { return (await req.json()) as Record<string, unknown>; } catch { return null; }
}
