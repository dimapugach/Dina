import "server-only";
import { unstable_cache } from "next/cache";
import { adminDb } from "@/lib/supabase/admin";

export type ContactSettings = {
  phone: string; email: string; address: string; city: string;
  hours: { en: string; ru: string; he: string }; mapEmbedQuery: string; confirmed: boolean;
};
export type SocialSettings = { facebook: string; linkedin: string; instagram: string; youtube: string };
export type MediaSettings = { heroPhoto: string; aboutPhoto: string; ogImage: string };
export type BookingSettings = {
  enabled: boolean; timezone: string; slotMinutes: number; bufferMinutes: number; minNoticeHours: number;
  maxDaysAhead: number; formats: ("phone" | "video" | "in_person")[]; inPersonAddress: string; videoLink?: string;
};
export type ReportSettings = { frequency: "off" | "daily" | "weekly" | "monthly"; weekday: number; recipients: string[]; lastSentAt: string | null };
export type NotificationSettings = { leadEmails: string[]; sendClientConfirmations: boolean };
export type LicensingSettings = { provinces: string[]; licenceNumbers: Record<string, string>; verifiedAt: string | null };
export type RetentionSettings = { leadMonths: number; auditMonths: number };

export type SiteSettings = {
  contact: ContactSettings; social: SocialSettings; media: MediaSettings; booking: BookingSettings;
  reports: ReportSettings; notifications: NotificationSettings; licensing: LicensingSettings; retention: RetentionSettings;
};

/** Defaults used when the database is not connected. Only data confirmed in the project brief. */
export const defaultSettings: SiteSettings = {
  // Phone and email as published in public directories / the previous dinagriman.ca contact page (owner asked to use them).
  contact: { phone: "(204) 995-1306", email: "contact@dinagriman.ca", address: "1661 Portage Ave, 5th Floor", city: "Winnipeg, MB R3J 3T7", hours: { en: "", ru: "", he: "" }, mapEmbedQuery: "1661 Portage Ave, Winnipeg, MB R3J 3T7", confirmed: true },
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/dina.griman",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://ca.linkedin.com/in/dina-griman-029ba4b0",
    instagram: "", youtube: "",
  },
  // Original photo supplied by the owner — shown as is, no retouching.
  media: { heroPhoto: "/images/dina-griman.jpg", aboutPhoto: "/images/dina-griman.jpg", ogImage: "" },
  booking: { enabled: true, timezone: "America/Winnipeg", slotMinutes: 30, bufferMinutes: 15, minNoticeHours: 24, maxDaysAhead: 45, formats: ["phone", "video"], inPersonAddress: "" },
  reports: { frequency: "weekly", weekday: 1, recipients: [], lastSentAt: null },
  notifications: { leadEmails: [], sendClientConfirmations: true },
  licensing: { provinces: ["MB", "SK", "AB", "BC", "ON", "NB", "NS"], licenceNumbers: {}, verifiedAt: null },
  retention: { leadMonths: 24, auditMonths: 36 },
};

/** Only the database rows are cached; defaults always come from the current code (so a deploy updates them). */
const getSettingRows = unstable_cache(
  async (): Promise<{ key: string; value: unknown }[]> => {
    const db = adminDb();
    if (!db) return [];
    const { data, error } = await db.from("site_settings").select("key,value");
    return error || !data ? [] : data;
  },
  ["site-settings-rows"],
  { tags: ["settings"], revalidate: 3600 },
);

export async function getSettings(): Promise<SiteSettings> {
  const merged = structuredClone(defaultSettings) as Record<string, unknown>;
  for (const row of await getSettingRows()) {
    if (row.key in merged) merged[row.key] = { ...(merged[row.key] as object), ...(row.value as object) };
  }
  // An empty photo field in the database must not hide the bundled original photo.
  const m = merged.media as MediaSettings;
  for (const k of ["heroPhoto", "aboutPhoto"] as const) if (!m[k]) m[k] = defaultSettings.media[k];
  return merged as SiteSettings;
}

export const getServiceSettings = unstable_cache(
  async (): Promise<Record<string, { enabled: boolean; sort: number }>> => {
    const db = adminDb();
    if (!db) return {};
    const { data } = await db.from("service_settings").select("slug,enabled,sort_order");
    return Object.fromEntries((data ?? []).map((r) => [r.slug, { enabled: r.enabled, sort: r.sort_order }]));
  },
  ["service-settings"],
  { tags: ["services"], revalidate: 3600 },
);
