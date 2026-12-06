import "server-only";
import { JWT } from "google-auth-library";
import { env, features } from "@/lib/env";

// ── Google Calendar (service account; Dina shares her calendar with the service account) ──
let jwt: JWT | null = null;
function calendarAuth() {
  jwt ??= new JWT({ email: env.gsaEmail, key: env.gsaKey, scopes: ["https://www.googleapis.com/auth/calendar"] });
  return jwt;
}
const CAL = () => `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(env.calendarId)}`;

async function calFetch(path: string, init: RequestInit = {}) {
  const { token } = await calendarAuth().getAccessToken();
  const r = await fetch(path, { ...init, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers || {}) }, cache: "no-store" });
  if (!r.ok) throw new Error(`Google Calendar ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.status === 204 ? null : r.json();
}

/** Busy intervals from Dina's calendar (so personal appointments block booking slots). */
export async function calendarBusy(fromIso: string, toIso: string): Promise<{ start: string; end: string }[]> {
  if (!features.calendar) return [];
  try {
    const j = await calFetch("https://www.googleapis.com/calendar/v3/freeBusy", {
      method: "POST",
      body: JSON.stringify({ timeMin: fromIso, timeMax: toIso, items: [{ id: env.calendarId }] }),
    });
    return j?.calendars?.[env.calendarId]?.busy ?? [];
  } catch (e) {
    console.error((e as Error).message);
    return [];
  }
}

type EventInput = { summary: string; description: string; start: string; end: string; location?: string };

export async function createCalendarEvent(ev: EventInput): Promise<string | null> {
  if (!features.calendar) return null;
  try {
    const j = await calFetch(`${CAL()}/events`, {
      method: "POST",
      body: JSON.stringify({
        summary: ev.summary, description: ev.description, location: ev.location,
        start: { dateTime: ev.start }, end: { dateTime: ev.end },
        reminders: { useDefault: false, overrides: [{ method: "popup", minutes: 30 }] },
      }),
    });
    return j?.id ?? null;
  } catch (e) { console.error((e as Error).message); return null; }
}

export async function updateCalendarEvent(id: string, start: string, end: string) {
  if (!features.calendar || !id) return;
  try { await calFetch(`${CAL()}/events/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ start: { dateTime: start }, end: { dateTime: end } }) }); }
  catch (e) { console.error((e as Error).message); }
}

export async function deleteCalendarEvent(id: string) {
  if (!features.calendar || !id) return;
  try { await calFetch(`${CAL()}/events/${encodeURIComponent(id)}`, { method: "DELETE" }); }
  catch (e) { console.error((e as Error).message); }
}

// ── Google Places API (New): rating, count and up to 5 reviews ──
export type GoogleReviews = {
  rating: number | null;
  count: number | null;
  mapsUrl: string | null;
  writeReviewUrl: string | null;
  reviews: { author: string; authorUrl?: string; photo?: string; rating: number; text: string; relativeTime: string; publishTime: string; language?: string }[];
};

/**
 * The Place ID from GOOGLE_PLACE_ID, or — if not set — found once a week with Places Text Search.
 * Only a result whose name contains "Griman" is accepted, so another business is never shown by mistake.
 */
async function resolvePlaceId(): Promise<string | null> {
  if (env.placeId) return env.placeId;
  try {
    const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": env.placesKey, "X-Goog-FieldMask": "places.id,places.displayName" },
      body: JSON.stringify({ textQuery: env.placeQuery, regionCode: "CA" }),
      next: { revalidate: 604800, tags: ["google-reviews"] },
    });
    if (!r.ok) { console.error("Places searchText", r.status); return null; }
    const j = (await r.json()) as { places?: { id: string; displayName?: { text?: string } }[] };
    const match = j.places?.find((p) => /griman/i.test(p.displayName?.text ?? ""));
    if (!match) console.error("Places searchText: no Griman listing found for", env.placeQuery);
    return match?.id ?? null;
  } catch (e) { console.error((e as Error).message); return null; }
}

export async function fetchGoogleReviews(languageCode = "en"): Promise<GoogleReviews | null> {
  if (!features.places) return null;
  try {
    const placeId = await resolvePlaceId();
    if (!placeId) return null;
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${languageCode}`, {
      headers: { "X-Goog-Api-Key": env.placesKey, "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri" },
      next: { revalidate: 21600, tags: ["google-reviews"] }, // refresh every 6 hours
    });
    if (!r.ok) { console.error("Places API", r.status); return null; }
    const j = await r.json();
    type R = { authorAttribution?: { displayName?: string; uri?: string; photoUri?: string }; rating?: number; originalText?: { text?: string; languageCode?: string }; text?: { text?: string }; relativePublishTimeDescription?: string; publishTime?: string };
    return {
      rating: typeof j.rating === "number" ? j.rating : null,
      count: typeof j.userRatingCount === "number" ? j.userRatingCount : null,
      mapsUrl: j.googleMapsUri ?? null,
      writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
      reviews: ((j.reviews ?? []) as R[]).map((x) => ({
        author: x.authorAttribution?.displayName ?? "Google user",
        authorUrl: x.authorAttribution?.uri,
        photo: x.authorAttribution?.photoUri,
        rating: x.rating ?? 0,
        text: x.originalText?.text ?? x.text?.text ?? "",
        language: x.originalText?.languageCode,
        relativeTime: x.relativePublishTimeDescription ?? "",
        publishTime: x.publishTime ?? "",
      })),
    };
  } catch (e) { console.error((e as Error).message); return null; }
}
