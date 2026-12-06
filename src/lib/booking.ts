import "server-only";
import { adminDb } from "@/lib/supabase/admin";
import { calendarBusy } from "@/lib/google";
import type { BookingSettings } from "@/lib/settings";

/** Offset (ms) of `tz` from UTC at instant `d`. */
function tzOffset(d: Date, tz: string): number {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
      .formatToParts(d).filter((x) => x.type !== "literal").map((x) => [x.type, Number(x.value)]),
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - d.getTime();
}

/** Convert a wall-clock time in `tz` to a UTC Date (DST-safe). */
export function zonedToUtc(ymd: string, hm: string, tz: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  const [h, mi] = hm.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, h, mi);
  let utc = guess - tzOffset(new Date(guess), tz);
  utc = guess - tzOffset(new Date(utc), tz);
  return new Date(utc);
}

export function ymdInTz(d: Date, tz: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}
function weekdayInTz(ymd: string): number {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

type Range = { start: number; end: number };
const overlaps = (a: Range, b: Range) => a.start < b.end && b.start < a.end;

/** All bookable slot start times (ISO, UTC) between now and maxDaysAhead. */
export async function availableSlots(cfg: BookingSettings, excludeConsultationId?: string): Promise<string[]> {
  const db = adminDb();
  if (!db) return [];
  const now = Date.now();
  const earliest = now + cfg.minNoticeHours * 3600_000;
  const latest = now + cfg.maxDaysAhead * 86400_000;
  const fromIso = new Date(now).toISOString(), toIso = new Date(latest).toISOString();

  const [rules, blocked, booked, busy] = await Promise.all([
    db.from("availability_rules").select("weekday,start_time,end_time"),
    db.from("blocked_dates").select("day"),
    db.from("consultations").select("id,starts_at,ends_at").eq("status", "scheduled").gte("ends_at", fromIso).lte("starts_at", toIso),
    calendarBusy(fromIso, toIso),
  ]);
  const blockedDays = new Set((blocked.data ?? []).map((b) => b.day as string));
  const buffer = cfg.bufferMinutes * 60_000;
  const taken: Range[] = [
    ...(booked.data ?? []).filter((c) => c.id !== excludeConsultationId).map((c) => ({ start: Date.parse(c.starts_at) - buffer, end: Date.parse(c.ends_at) + buffer })),
    ...busy.map((b) => ({ start: Date.parse(b.start), end: Date.parse(b.end) })),
  ];

  const slots: string[] = [];
  const len = cfg.slotMinutes * 60_000;
  const [y0, m0, d0] = ymdInTz(new Date(now), cfg.timezone).split("-").map(Number);
  for (let i = 0; i <= cfg.maxDaysAhead + 1; i++) {
    const ymd = new Date(Date.UTC(y0, m0 - 1, d0 + i)).toISOString().slice(0, 10);
    if (blockedDays.has(ymd)) continue;
    const wd = weekdayInTz(ymd);
    for (const r of (rules.data ?? []).filter((x) => x.weekday === wd)) {
      const start = zonedToUtc(ymd, String(r.start_time).slice(0, 5), cfg.timezone).getTime();
      const end = zonedToUtc(ymd, String(r.end_time).slice(0, 5), cfg.timezone).getTime();
      for (let s = start; s + len <= end; s += len) {
        if (s < earliest || s > latest) continue;
        if (taken.some((x) => overlaps(x, { start: s, end: s + len }))) continue;
        slots.push(new Date(s).toISOString());
      }
    }
  }
  return [...new Set(slots)].sort();
}

/** iCalendar invitation attached to confirmation emails (works in Google, Outlook, Apple). */
export function buildIcs(o: { uid: string; start: string; end: string; summary: string; description: string; location?: string; sequence?: number; cancel?: boolean }) {
  const f = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const escText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//dinagriman.ca//Booking//EN", `METHOD:${o.cancel ? "CANCEL" : "PUBLISH"}`,
    "BEGIN:VEVENT", `UID:${o.uid}@dinagriman.ca`, `SEQUENCE:${o.sequence ?? 0}`, `DTSTAMP:${f(new Date().toISOString())}`,
    `DTSTART:${f(o.start)}`, `DTEND:${f(o.end)}`, `SUMMARY:${escText(o.summary)}`, `DESCRIPTION:${escText(o.description)}`,
    o.location ? `LOCATION:${escText(o.location)}` : "", o.cancel ? "STATUS:CANCELLED" : "STATUS:CONFIRMED",
    "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean).join("\r\n");
}

export function formatInTz(iso: string, tz: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { timeZone: tz, dateStyle: "full", timeStyle: "short", timeZoneName: "short" }).format(new Date(iso));
}
