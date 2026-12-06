"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import type { BlogPost } from "@/content/blog";
import { cn } from "@/lib/utils";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const { dict, locale } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const cats = [...new Set(posts.map((p) => p.category))];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter((p) => (cat === "all" || p.category === cat) && (!s || `${p.title} ${p.excerpt} ${p.body}`.toLowerCase().includes(s)));
  }, [posts, q, cat]);
  const minutes = (b: string) => Math.max(1, Math.round(b.split(/\s+/).length / 200));
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Categories" className="flex flex-wrap gap-2">
          {["all", ...cats].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("min-h-10 cursor-pointer rounded-full border px-4 text-sm", cat === c ? "border-emerald bg-emerald text-white" : "border-line bg-white hover:border-emerald")}>
              {c === "all" ? dict.blog.all : dict.blog.categories[c as keyof typeof dict.blog.categories]}
            </button>
          ))}
        </div>
        <label className="relative block md:w-80">
          <span className="sr-only">{dict.blog.search}</span>
          <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={dict.blog.search} className="min-h-12 w-full rounded-full border border-line bg-white ps-12 pe-4 focus:border-emerald focus:outline-none" />
        </label>
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/${locale}/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-soft">
              <div className="aspect-[16/9] bg-gradient-to-br from-navy to-emerald" aria-hidden>
                {p.coverUrl
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={p.coverUrl} alt="" className="size-full object-cover" loading="lazy" />
                  : <div className="grid size-full place-items-center font-serif text-5xl text-gold/80">DG</div>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald">{dict.blog.categories[p.category]} · {dict.blog.minRead.replace("{n}", String(minutes(p.body)))}</span>
                <h2 className="mt-2 text-xl leading-snug group-hover:text-emerald">{p.title}</h2>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{p.excerpt}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && <p className="mt-10 text-muted">{dict.blog.noResults}</p>}
    </div>
  );
}
