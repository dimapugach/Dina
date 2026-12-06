"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/lib/admin-auth";
import { audit } from "@/lib/audit";
import { encrypt } from "@/lib/crypto";
import { adminDb } from "@/lib/supabase/admin";
import { env } from "@/lib/env";
import { deleteCalendarEvent } from "@/lib/google";
import { consultationEmail, type ConsultationRow } from "@/lib/consultations";
import { sendReport } from "@/lib/reports";
import { bundledPosts } from "@/content/blog";
import { flatten, baseDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { getSettings } from "@/lib/settings";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const LEAD_STATUSES = ["new", "contacted", "consultation_scheduled", "in_progress", "completed", "closed"] as const;

// ── Leads ────────────────────────────────────────────────────────────
export async function updateLead(fd: FormData) {
  const { db } = await requireStaff("admin");
  const id = z.string().uuid().parse(str(fd, "id"));
  const status = z.enum(LEAD_STATUSES).parse(str(fd, "status"));
  const notes = str(fd, "notes").slice(0, 5000);
  const { error } = await db.from("leads").update({ status, internal_notes_enc: encrypt(notes) }).eq("id", id);
  if (error) throw new Error(error.message);
  await audit("lead_update", "leads", id, { status });
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id}`);
}

export async function deleteLead(fd: FormData) {
  const { db } = await requireStaff("admin");
  const id = z.string().uuid().parse(str(fd, "id"));
  await db.from("leads").delete().eq("id", id);
  await audit("lead_delete", "leads", id);
  redirect("/admin/leads");
}

// ── Consultations ────────────────────────────────────────────────────
export async function updateConsultation(fd: FormData) {
  const { db } = await requireStaff("admin");
  const id = z.string().uuid().parse(str(fd, "id"));
  const status = z.enum(["scheduled", "cancelled", "completed", "no_show"]).parse(str(fd, "status"));
  const { data } = await db.from("consultations").select("*").eq("id", id).single();
  if (!data) return;
  await db.from("consultations").update({ status }).eq("id", id);
  if (status === "cancelled" && data.status === "scheduled") {
    if (data.google_event_id) await deleteCalendarEvent(data.google_event_id);
    if (fd.get("notify") === "on") await consultationEmail("cancel", { ...(data as ConsultationRow), status });
  }
  await audit("consultation_update", "consultations", id, { status });
  revalidatePath("/admin/consultations");
}

export async function saveAvailability(fd: FormData) {
  const { db } = await requireStaff("admin");
  const rows: { weekday: number; start_time: string; end_time: string }[] = [];
  for (let wd = 0; wd < 7; wd++) {
    for (const range of str(fd, `day${wd}`).split(",").map((x) => x.trim()).filter(Boolean)) {
      const m = range.match(/^(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/);
      if (!m || m[2] <= m[1].padStart(5, "0")) throw new Error(`Invalid time range "${range}" — use 10:00-17:00`);
      rows.push({ weekday: wd, start_time: m[1].padStart(5, "0"), end_time: m[2].padStart(5, "0") });
    }
  }
  await db.from("availability_rules").delete().gte("id", 0);
  if (rows.length) await db.from("availability_rules").insert(rows);
  await audit("availability_update", "availability_rules", undefined, { rows: rows.length });
  revalidatePath("/admin/consultations");
}

export async function addBlockedDate(fd: FormData) {
  const { db } = await requireStaff("admin");
  const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).parse(str(fd, "day"));
  await db.from("blocked_dates").upsert({ day, reason: str(fd, "reason").slice(0, 200) || null });
  await audit("blocked_date_add", "blocked_dates", day);
  revalidatePath("/admin/consultations");
}
export async function removeBlockedDate(fd: FormData) {
  const { db } = await requireStaff("admin");
  const day = str(fd, "day");
  await db.from("blocked_dates").delete().eq("day", day);
  await audit("blocked_date_remove", "blocked_dates", day);
  revalidatePath("/admin/consultations");
}

// ── Reviews (manual, verified) ───────────────────────────────────────
export async function saveReview(fd: FormData) {
  const { db } = await requireStaff("editor");
  const r = z.object({
    id: z.string().uuid().optional().or(z.literal("")),
    author_name: z.string().min(1).max(100),
    rating: z.coerce.number().int().min(1).max(5).optional().or(z.literal("").transform(() => undefined)),
    body: z.string().min(1).max(3000),
    review_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("").transform(() => undefined)),
    source: z.enum(["google", "facebook", "email", "other"]),
    source_url: z.string().url().optional().or(z.literal("").transform(() => undefined)),
    verified_by: z.string().min(2).max(100),
  }).parse(Object.fromEntries(fd));
  const row = { author_name: r.author_name, rating: r.rating ?? null, body: r.body, review_date: r.review_date ?? null, source: r.source, source_url: r.source_url ?? null, verified_by: r.verified_by, approved: fd.get("approved") === "on" };
  const q = r.id ? db.from("reviews").update(row).eq("id", r.id) : db.from("reviews").insert(row);
  const { error } = await q;
  if (error) throw new Error(error.message);
  await audit(r.id ? "review_update" : "review_create", "reviews", r.id || undefined, { approved: row.approved });
  revalidateTag("reviews", "max");
  revalidatePath("/admin/reviews");
}
export async function deleteReview(fd: FormData) {
  const { db } = await requireStaff("editor");
  const id = z.string().uuid().parse(str(fd, "id"));
  await db.from("reviews").delete().eq("id", id);
  await audit("review_delete", "reviews", id);
  revalidateTag("reviews", "max");
  revalidatePath("/admin/reviews");
}

// ── Blog posts ───────────────────────────────────────────────────────
export async function savePost(fd: FormData) {
  const { db } = await requireStaff("editor");
  const p = z.object({
    id: z.string().uuid().optional().or(z.literal("")),
    slug: z.string().regex(/^[a-z0-9-]+$/, "Slug: lowercase letters, numbers and dashes only").max(120),
    locale: z.enum(["en", "ru", "he"]),
    title: z.string().min(1).max(200),
    excerpt: z.string().max(400),
    body: z.string().max(100_000),
    category: z.enum(["guides", "life", "health", "travel", "immigration", "news", "tips", "video"]),
    cover_url: z.string().url().optional().or(z.literal("").transform(() => null)),
    video_url: z.string().url().optional().or(z.literal("").transform(() => null)),
    seo_title: z.string().max(70).optional(),
    seo_description: z.string().max(170).optional(),
    status: z.enum(["draft", "published"]),
  }).parse(Object.fromEntries(fd));
  const legal_reviewed = fd.get("legal_reviewed") === "on";
  if (p.status === "published" && !legal_reviewed) throw new Error("Confirm that the article was reviewed for accuracy before publishing.");
  const row = { ...p, id: undefined, legal_reviewed, published_at: p.status === "published" ? str(fd, "published_at") || new Date().toISOString() : null };
  delete (row as { id?: string }).id;
  const { data, error } = p.id ? await db.from("posts").update(row).eq("id", p.id).select("id").single() : await db.from("posts").insert(row).select("id").single();
  if (error) throw new Error(error.message);
  await audit(p.id ? "post_update" : "post_create", "posts", data?.id, { slug: p.slug, locale: p.locale, status: p.status });
  revalidateTag("posts", "max");
  redirect(`/admin/posts/${data!.id}?saved=1`);
}
export async function deletePost(fd: FormData) {
  const { db } = await requireStaff("editor");
  const id = z.string().uuid().parse(str(fd, "id"));
  await db.from("posts").delete().eq("id", id);
  await audit("post_delete", "posts", id);
  revalidateTag("posts", "max");
  redirect("/admin/posts");
}
export async function importStarterArticles() {
  const { db } = await requireStaff("editor");
  const rows = bundledPosts.map((p) => ({ slug: p.slug, locale: p.locale, title: p.title, excerpt: p.excerpt, body: p.body, category: p.category, status: "draft", legal_reviewed: false }));
  const { error } = await db.from("posts").upsert(rows, { onConflict: "slug,locale", ignoreDuplicates: true });
  if (error) throw new Error(error.message);
  await audit("posts_import_starters", "posts", undefined, { count: rows.length });
  revalidatePath("/admin/posts");
}

// ── Site settings ────────────────────────────────────────────────────
const emails = (s: string) => s.split(/[\s,;]+/).map((x) => x.trim().toLowerCase()).filter(Boolean).map((e) => z.string().email().parse(e));

export async function saveSettings(fd: FormData) {
  const section = str(fd, "section");
  const min = ["notifications", "reports", "booking", "retention"].includes(section) ? "admin" : "editor";
  const { db } = await requireStaff(min);
  const current = (await getSettings()) as unknown as Record<string, Record<string, unknown>>;
  let value: Record<string, unknown>;
  switch (section) {
    case "contact":
      value = { phone: str(fd, "phone"), email: str(fd, "email") ? z.string().email().parse(str(fd, "email")) : "", address: str(fd, "address"), city: str(fd, "city") || "Winnipeg, Manitoba",
        hours: { en: str(fd, "hours_en"), ru: str(fd, "hours_ru"), he: str(fd, "hours_he") }, mapEmbedQuery: str(fd, "mapEmbedQuery"), confirmed: fd.get("confirmed") === "on" };
      break;
    case "social":
      value = Object.fromEntries(["facebook", "linkedin", "instagram", "youtube"].map((k) => [k, str(fd, k) ? z.string().url().parse(str(fd, k)) : ""]));
      break;
    case "media":
      value = Object.fromEntries(["heroPhoto", "aboutPhoto", "ogImage"].map((k) => [k, str(fd, k) ? z.string().url().parse(str(fd, k)) : ""]));
      break;
    case "licensing": {
      const numbers: Record<string, string> = {};
      for (const line of str(fd, "licenceNumbers").split("\n")) { const [p, ...n] = line.split(":"); if (p?.trim() && n.join(":").trim()) numbers[p.trim().toUpperCase()] = n.join(":").trim(); }
      value = { provinces: fd.getAll("provinces").map(String), licenceNumbers: numbers, verifiedAt: str(fd, "verifiedAt") || null };
      break;
    }
    case "notifications":
      value = { leadEmails: emails(str(fd, "leadEmails")), sendClientConfirmations: fd.get("sendClientConfirmations") === "on" };
      break;
    case "reports":
      value = { ...current.reports, frequency: z.enum(["off", "daily", "weekly", "monthly"]).parse(str(fd, "frequency")), weekday: z.coerce.number().int().min(0).max(6).parse(str(fd, "weekday")), recipients: emails(str(fd, "recipients")) };
      break;
    case "booking":
      value = {
        enabled: fd.get("enabled") === "on", timezone: str(fd, "timezone") || "America/Winnipeg",
        slotMinutes: z.coerce.number().int().min(15).max(180).parse(str(fd, "slotMinutes")), bufferMinutes: z.coerce.number().int().min(0).max(120).parse(str(fd, "bufferMinutes")),
        minNoticeHours: z.coerce.number().int().min(0).max(336).parse(str(fd, "minNoticeHours")), maxDaysAhead: z.coerce.number().int().min(1).max(180).parse(str(fd, "maxDaysAhead")),
        formats: fd.getAll("formats").map(String).filter((f) => ["phone", "video", "in_person"].includes(f)), inPersonAddress: str(fd, "inPersonAddress"), videoLink: str(fd, "videoLink"),
      };
      break;
    case "retention":
      value = { leadMonths: z.coerce.number().int().min(1).max(120).parse(str(fd, "leadMonths")), auditMonths: z.coerce.number().int().min(6).max(120).parse(str(fd, "auditMonths")) };
      break;
    default:
      throw new Error("Unknown settings section");
  }
  const { error } = await db.from("site_settings").upsert({ key: section, value, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
  await audit("settings_update", "site_settings", section);
  revalidateTag("settings", "max");
  revalidatePath("/admin", "layout");
}

export async function saveService(fd: FormData) {
  const { db } = await requireStaff("editor");
  const slug = str(fd, "slug");
  await db.from("service_settings").upsert({ slug, enabled: fd.get("enabled") === "on", sort_order: Number(str(fd, "sort_order")) || 0 });
  await audit("service_update", "service_settings", slug);
  revalidateTag("services", "max");
  revalidatePath("/admin/content");
}

/** Upload a photo to Supabase Storage (bucket "media") and store its URL in media settings. */
export async function uploadMedia(fd: FormData) {
  const { db } = await requireStaff("editor");
  const field = z.enum(["heroPhoto", "aboutPhoto", "ogImage"]).parse(str(fd, "field"));
  const file = fd.get("file");
  if (!(file instanceof File) || !file.size) throw new Error("Choose an image");
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Only JPG, PNG or WebP images");
  if (file.size > 8 * 1024 * 1024) throw new Error("Max 8 MB");
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${field}-${Date.now()}.${ext}`;
  const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);
  const url = db.storage.from("media").getPublicUrl(path).data.publicUrl;
  const media = (await getSettings()).media;
  await db.from("site_settings").upsert({ key: "media", value: { ...media, [field]: url } });
  await audit("media_upload", "site_settings", field, { path });
  revalidateTag("settings", "max");
  revalidatePath("/admin/content");
}

// ── Translations ─────────────────────────────────────────────────────
export async function saveTranslation(fd: FormData) {
  const { db } = await requireStaff("editor");
  const locale = str(fd, "locale");
  const key = str(fd, "key");
  if (!isLocale(locale) || !(key in flatten(baseDictionary(locale)))) throw new Error("Unknown key");
  const value = String(fd.get("value") ?? "").slice(0, 5000);
  if (!value.trim() || fd.get("reset") === "1") await db.from("translation_overrides").delete().eq("locale", locale).eq("key", key);
  else await db.from("translation_overrides").upsert({ locale, key, value, updated_at: new Date().toISOString() });
  await audit("translation_update", "translation_overrides", `${locale}:${key}`);
  revalidateTag("translations", "max");
  revalidatePath("/admin/translations");
}

// ── Users & roles (owner only) ───────────────────────────────────────
export async function inviteUser(fd: FormData) {
  await requireStaff("owner");
  const email = z.string().email().parse(str(fd, "email").toLowerCase());
  const role = z.enum(["owner", "admin", "editor", "viewer"]).parse(str(fd, "role"));
  const svc = adminDb();
  if (!svc) throw new Error("Database not configured");
  const { data, error } = await svc.auth.admin.inviteUserByEmail(email, { redirectTo: `${env.siteUrl}/admin/auth/set-password` });
  if (error || !data.user) throw new Error(error?.message || "Invite failed");
  await svc.from("staff").upsert({ user_id: data.user.id, email, full_name: str(fd, "full_name") || null, role, active: true });
  await audit("user_invite", "staff", data.user.id, { email, role });
  revalidatePath("/admin/users");
}

export async function updateStaff(fd: FormData) {
  const { db, user } = await requireStaff("owner");
  const id = z.string().uuid().parse(str(fd, "user_id"));
  const role = z.enum(["owner", "admin", "editor", "viewer"]).parse(str(fd, "role"));
  const active = fd.get("active") === "on";
  if (id === user.id && (role !== "owner" || !active)) throw new Error("You cannot remove your own owner access.");
  await db.from("staff").update({ role, active }).eq("user_id", id);
  await audit("user_update", "staff", id, { role, active });
  revalidatePath("/admin/users");
}

// ── Reports ──────────────────────────────────────────────────────────
export async function sendReportNow(fd: FormData) {
  await requireStaff("admin");
  const days = z.coerce.number().int().min(1).max(366).parse(str(fd, "days") || "7");
  const r = await sendReport("manual", days);
  await audit("report_send", "report_log", undefined, { days, sent: r.sent });
  redirect(`/admin?report=${r.sent ? "sent" : "failed"}`);
}
