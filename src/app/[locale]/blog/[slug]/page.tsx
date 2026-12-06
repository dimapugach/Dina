import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPost, getPosts } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { localeMeta } from "@/lib/i18n/config";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";

export const revalidate = 600;

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const { post } = await getPost(locale, slug);
  if (!post) return {};
  return pageMetadata(locale, `/blog/${slug}`, post.seoTitle || post.title, post.seoDescription || post.excerpt, { type: "article", image: post.coverUrl ?? undefined });
}

function youtubeId(url: string) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

export default async function BlogPostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const [{ post, fromDb }, dict, { posts }] = await Promise.all([getPost(locale, slug), getDictionary(locale), getPosts(locale)]);
  if (!post) {
    // The article may exist in another language only (e.g. after switching language): go to this language's blog.
    for (const other of ["en", "ru", "he"] as const) if (other !== locale && (await getPost(other, slug)).post) redirect(`/${locale}/blog`);
    notFound();
  }
  const yt = post.videoUrl ? youtubeId(post.videoUrl) : null;
  const fmt = (d: string) => new Intl.DateTimeFormat(localeMeta[locale].intl, { dateStyle: "long" }).format(new Date(d));
  return (
    <>
      <article>
        <header className="bg-navy text-white"><div className="container-x max-w-3xl py-16 md:py-20">
          <Link href={`/${locale}/blog`} className="inline-flex items-center gap-1.5 text-sm text-gold-2 hover:underline"><ArrowLeft className="rtl-flip size-4" aria-hidden />{dict.blog.backToBlog}</Link>
          <p className="eyebrow mt-6 !text-gold">{dict.blog.categories[post.category]}</p>
          <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.12]">{post.title}</h1>
          <p className="mt-4 text-lg text-white/75">{post.excerpt}</p>
          {post.publishedAt && <p className="mt-4 text-sm text-white/60">{dict.blog.published} {fmt(post.publishedAt)}</p>}
        </div></header>
        <div className="container-x max-w-3xl py-14">
          {!fromDb && <p role="note" className="mb-8 rounded-xl bg-[#fff4dd] px-4 py-3 text-sm text-gold-ink">{dict.blog.draftNotice}</p>}
          {yt && <div className="mb-10 aspect-video overflow-hidden rounded-2xl"><iframe className="size-full" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={post.title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen /></div>}
          <div className="prose-dg">
            {/* react-markdown does not render raw HTML — safe against XSS from admin content */}
            <ReactMarkdown components={{ a: ({ href, children }) => <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a> }}>{post.body}</ReactMarkdown>
          </div>
          <p className="mt-12 rounded-xl bg-mist p-5 text-sm text-muted">{dict.blog.disclaimer}</p>
          <nav className="mt-12 border-t border-line pt-8" aria-label={dict.nav.blog}>
            <ul className="grid gap-3 sm:grid-cols-2">{posts.filter((p) => p.slug !== post.slug).slice(0, 4).map((p) => <li key={p.slug}><Link className="block rounded-xl border border-line p-4 hover:border-emerald" href={`/${locale}/blog/${p.slug}`}>{p.title}</Link></li>)}</ul>
          </nav>
        </div>
      </article>
      <CtaBand locale={locale} dict={dict} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt, inLanguage: locale, datePublished: post.publishedAt ?? undefined, dateModified: post.updatedAt ?? post.publishedAt ?? undefined, author: { "@type": "Person", name: "Dina Griman" }, publisher: { "@id": `${SITE_URL}/#broker` }, mainEntityOfPage: `${SITE_URL}/${locale}/blog/${slug}`, ...(post.coverUrl ? { image: post.coverUrl } : {}) }} />
      <JsonLd data={breadcrumbJsonLd([{ name: dict.common.home, url: `${SITE_URL}/${locale}` }, { name: dict.nav.blog, url: `${SITE_URL}/${locale}/blog` }, { name: post.title, url: `${SITE_URL}/${locale}/blog/${slug}` }])} />
    </>
  );
}
