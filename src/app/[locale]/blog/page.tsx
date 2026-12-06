import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { BlogList } from "@/components/sections/blog-list";

export const revalidate = 600;

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/blog", d.blog.title, d.blog.metaDescription);
}

export default async function BlogIndex({ params }: PageProps<"/[locale]/blog">) {
  const locale = asLocale((await params).locale);
  const [dict, { posts, fromDb }] = await Promise.all([getDictionary(locale), getPosts(locale)]);
  return (
    <>
      <PageHero eyebrow={dict.nav.blog} title={dict.blog.heading} sub={dict.blog.sub} />
      <section className="section bg-mist"><div className="container-x">
        {!fromDb && <p role="note" className="mb-8 rounded-xl bg-[#fff4dd] px-4 py-3 text-sm text-gold-ink">{dict.blog.draftNotice}</p>}
        <BlogList posts={posts} />
      </div></section>
    </>
  );
}
