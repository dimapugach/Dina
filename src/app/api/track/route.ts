import { NextResponse } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { rateLimit } from "@/lib/request";
import { isLocale } from "@/lib/i18n/config";

/** First-party, cookie-less, aggregate page-view counter (no personal data stored). */
export async function POST(req: Request) {
  const db = adminDb();
  if (!db) return new NextResponse(null, { status: 204 });
  const { path, locale } = (await req.json().catch(() => ({}))) as { path?: string; locale?: string };
  if (typeof path !== "string" || !path.startsWith("/") || path.length > 200 || !isLocale(locale)) return new NextResponse(null, { status: 204 });
  if (!(await rateLimit("track", 120, 600))) return new NextResponse(null, { status: 204 });
  await db.rpc("track_page_view", { p_path: path.split("?")[0], p_locale: locale });
  return new NextResponse(null, { status: 204 });
}
