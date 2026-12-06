import { NextResponse } from "next/server";
import { availableSlots } from "@/lib/booking";
import { getSettings } from "@/lib/settings";
import { features } from "@/lib/env";
import { rateLimit } from "@/lib/request";

export const dynamic = "force-dynamic";

export async function GET() {
  const s = await getSettings();
  if (!features.database || !s.booking.enabled) return NextResponse.json({ ok: false, error: "notConfigured" }, { status: 503 });
  if (!(await rateLimit("slots", 60, 600))) return NextResponse.json({ ok: false, error: "rateLimited" }, { status: 429 });
  const slots = await availableSlots(s.booking);
  return NextResponse.json({ ok: true, slots, slotMinutes: s.booking.slotMinutes, formats: s.booking.formats, timezone: s.booking.timezone }, { headers: { "Cache-Control": "no-store" } });
}
