import "server-only";
import { unstable_cache } from "next/cache";
import { adminDb } from "@/lib/supabase/admin";
import { bundledPosts, type BlogPost } from "@/content/blog";
import { services } from "@/content/services";
import { getServiceSettings } from "@/lib/settings";
import { fetchGoogleReviews, type GoogleReviews } from "@/lib/google";
import type { Locale } from "@/lib/i18n/config";

/** Published posts from the database. Without a database, bundled DRAFT articles are shown (flagged). */
export const getPosts = unstable_cache(
  async (locale: Locale): Promise<{ posts: BlogPost[]; fromDb: boolean }> => {
    const db = adminDb();
    if (!db) return { posts: bundledPosts.filter((p) => p.locale === locale), fromDb: false };
    const { data } = await db
      .from("posts")
      .select("slug,locale,title,excerpt,body,category,published_at,updated_at,cover_url,video_url,seo_title,seo_description,legal_reviewed")
      .eq("locale", locale).eq("status", "published").lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });
    return {
      fromDb: true,
      posts: (data ?? []).map((r) => ({
        slug: r.slug, locale: r.locale, title: r.title, excerpt: r.excerpt ?? "", body: r.body, category: r.category,
        publishedAt: r.published_at, updatedAt: r.updated_at, coverUrl: r.cover_url, videoUrl: r.video_url,
        seoTitle: r.seo_title, seoDescription: r.seo_description, legalReviewed: r.legal_reviewed,
      })),
    };
  },
  ["posts"],
  { tags: ["posts"], revalidate: 600 },
);

export async function getPost(locale: Locale, slug: string) {
  const { posts, fromDb } = await getPosts(locale);
  return { post: posts.find((p) => p.slug === slug) ?? null, fromDb };
}

export async function getEnabledServices() {
  const cfg = await getServiceSettings().catch(() => ({}) as Record<string, { enabled: boolean; sort: number }>);
  return services
    .filter((s) => cfg[s.slug]?.enabled !== false)
    .sort((a, b) => (cfg[a.slug]?.sort ?? 0) - (cfg[b.slug]?.sort ?? 0));
}

export type ManualReview = { id: string; author: string; rating: number | null; text: string; date: string | null; source: string; sourceUrl: string | null };

export const getManualReviews = unstable_cache(
  async (): Promise<ManualReview[]> => {
    const db = adminDb();
    if (!db) return [];
    const { data } = await db.from("reviews").select("id,author_name,rating,body,review_date,source,source_url").eq("approved", true).order("sort_order").order("review_date", { ascending: false });
    return (data ?? []).map((r) => ({ id: r.id, author: r.author_name, rating: r.rating, text: r.body, date: r.review_date, source: r.source, sourceUrl: r.source_url }));
  },
  ["manual-reviews"],
  { tags: ["reviews"], revalidate: 3600 },
);

export async function getReviews(locale: Locale): Promise<{ google: GoogleReviews | null; manual: ManualReview[] }> {
  const [google, manual] = await Promise.all([fetchGoogleReviews(locale === "he" ? "iw" : locale), getManualReviews().catch(() => [])]);
  return { google, manual };
}
