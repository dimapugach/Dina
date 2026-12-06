import type { MetadataRoute } from "next";
import { locales, localeMeta } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo";
import { services } from "@/content/services";
import { legalDocs } from "@/content/legal";
import { getPosts } from "@/lib/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["", "/about", "/insurance", "/calculator", "/quote", "/quote/travel", "/quote/visitors", "/quote/super-visa", "/book", "/faq", "/blog", "/contact",
    ...services.map((s) => `/insurance/${s.slug}`), ...legalDocs.map((d) => `/legal/${d}`)];
  const entry = (p: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}/en${p}`,
    lastModified: lastModified ? new Date(lastModified) : new Date(),
    changeFrequency: "weekly",
    priority,
    alternates: { languages: Object.fromEntries(locales.map((l) => [localeMeta[l].hreflang, `${SITE_URL}/${l}${p}`])) },
  });
  const out: MetadataRoute.Sitemap = paths.map((p) => entry(p, p === "" ? 1 : p.startsWith("/insurance") ? 0.9 : p.startsWith("/legal") ? 0.3 : 0.7));
  // Blog: only published posts (DB). Bundled drafts are not listed.
  const { posts, fromDb } = await getPosts("en");
  if (fromDb) for (const p of posts) out.push(entry(`/blog/${p.slug}`, 0.6, p.updatedAt ?? p.publishedAt ?? undefined));
  return out;
}
