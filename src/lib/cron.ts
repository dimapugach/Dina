import "server-only";
import { headers } from "next/headers";
import { env } from "@/lib/env";
import { safeEqual } from "@/lib/crypto";

/** Vercel Cron sends `Authorization: Bearer <CRON_SECRET>`. */
export async function isCronAuthorized() {
  if (!env.cronSecret) return false;
  const h = (await headers()).get("authorization") || "";
  return safeEqual(h, `Bearer ${env.cronSecret}`);
}
