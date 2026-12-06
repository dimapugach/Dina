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
  contact: { phone: "", email: "", address: "", city: "Winnipeg, Manitoba", hours: { en: "", ru: "", he: "" }, mapEmbedQuery: "", confirmed: false },
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/dina.griman",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://ca.linkedin.com/in/dina-griman-029ba4b0",
    instagram: "", youtube: "",
  },
  media: { heroPhoto: "", aboutPhoto: "", ogImage: "" },
  booking: { enabled: true, timezone: "America/Winnipeg", slotMinutes: 30, bufferMinutes: 15, minNoticeHours: 24, maxDaysAhead: 45, formats: ["phone", "video"], inPersonAddress: "" },
  reports: { frequency: "weekly", weekday: 1, recipients: [], lastSentAt: null },
  notifications: { leadEmails: [], sendClientConfirmations: true },
  licensing: { provinces: ["MB", "SK", "AB", "BC", "ON", "NB", "NS"], licenceNumbers: {}, verifiedAt: null },
  retention: { leadMonths: 24, auditMonths: 36 },
};

export const getSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const db = adminDb();
    if (!db) return defaultSettings;
    const { data, error } = await db.from("site_settings").select("key,value");
    if (error || !data) return defaultSettings;
    const merged = structuredClone(defaultSettings) as Record<string, unknown>;
    for (const row of data) {
      if (row.key in merged) merged[row.key] = { ...(merged[row.key] as object), ...(row.value as object) };
    }
    return merged as SiteSettings;
  },
  ["site-settings"],
  { tags: ["settings"], revalidate: 3600 },
);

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
