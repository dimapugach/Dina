import "server-only";
import { headers } from "next/headers";
import { adminDb } from "@/lib/supabase/admin";
import { hashIp } from "@/lib/crypto";
import { env, features } from "@/lib/env";

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "0.0.0.0").trim();
}

/** Returns true if the request is allowed. Uses a Postgres function (works across serverless instances). */
export async function rateLimit(bucket: string, max: number, windowSeconds: number): Promise<boolean> {
  const db = adminDb();
  if (!db) return true;
  const key = `${bucket}:${hashIp(await clientIp())}`;
  const { data, error } = await db.rpc("hit_rate_limit", { p_key: key, p_window_seconds: windowSeconds, p_max: max });
  if (error) { console.error("rate limit error", error.message); return true; }
  return data === true;
}

/** Cloudflare Turnstile verification (skipped when not configured; honeypot still applies). */
export async function verifyTurnstile(token: string | undefined | null): Promise<boolean> {
  if (!features.turnstile) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret: env.turnstileSecret, response: token, remoteip: await clientIp() });
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const j = (await r.json().catch(() => ({}))) as { success?: boolean };
  return j.success === true;
}

/** Reject cross-site form posts (defence in depth on top of SameSite cookies). */
export async function sameOrigin(): Promise<boolean> {
  const h = await headers();
  const origin = h.get("origin");
  if (!origin) return true;
  const host = h.get("x-forwarded-host") || h.get("host");
  try { return new URL(origin).host === host; } catch { return false; }
}
