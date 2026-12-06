"use client";
import Link from "next/link";
import { useState } from "react";
import { PlayCircle } from "lucide-react";
import { Facebook, Linkedin } from "@/components/brand-icons";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/content/blog";

const FB_PAGE = process.env.NEXT_PUBLIC_FACEBOOK_PAGE_URL;

/** Tips/news/videos from the site's own blog + official Facebook Page Plugin (click-to-load, privacy-friendly). */
export function SocialSection({ posts, facebook, linkedin }: { posts: BlogPost[]; facebook: string; linkedin: string }) {
  const { dict, locale } = useI18n();
  const [showFb, setShowFb] = useState(false);
  return (
    <section className="section bg-mist">
      <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <p className="eyebrow">{dict.social.eyebrow}</p>
          <h2 className="h-section mt-3">{dict.social.title}</h2>
          <p className="mt-4 max-w-xl text-muted">{dict.social.sub}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {posts.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link href={`/${locale}/blog/${p.slug}`} className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:border-emerald">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald">{dict.blog.categories[p.category]}{p.videoUrl && <PlayCircle className="ms-1 inline size-4" aria-hidden />}</span>
                  <span className="mt-2 font-serif text-lg leading-snug">{p.title}</span>
                  <span className="mt-2 line-clamp-2 text-sm text-muted">{p.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-6"><Link href={`/${locale}/blog`}>{dict.nav.blog}</Link></Button>
        </div>
        <div>
          <div className="flex gap-3">
            {facebook && <Button asChild variant="outline" size="sm"><a href={facebook} target="_blank" rel="noopener noreferrer"><Facebook className="size-4" aria-hidden />{dict.social.follow} Facebook</a></Button>}
            {linkedin && <Button asChild variant="outline" size="sm"><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="size-4" aria-hidden />LinkedIn</a></Button>}
          </div>
          {FB_PAGE && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
              {showFb ? (
                <iframe title="Facebook" className="h-[500px] w-full" loading="lazy"
                  src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(FB_PAGE)}&tabs=timeline&width=380&height=500&small_header=true&adapt_container_width=true&hide_cover=false&locale=${locale === "he" ? "he_IL" : locale === "ru" ? "ru_RU" : "en_US"}`} />
              ) : (
                <div className="p-6 text-center">
                  <p className="text-sm text-muted">{dict.social.embedNotice}</p>
                  <Button className="mt-4" size="sm" onClick={() => setShowFb(true)}><Facebook className="size-4" aria-hidden />{dict.social.loadEmbed}</Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
