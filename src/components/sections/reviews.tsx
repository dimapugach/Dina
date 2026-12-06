import { ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/sections/page-hero";
import { getReviews } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import { interpolate } from "@/lib/utils";

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex" aria-label={`${value} / 5`} role="img">
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} aria-hidden className={`size-4 ${i <= Math.round(value) ? "fill-gold text-gold" : "text-line"}`} />)}
    </span>
  );
}

/**
 * Shows ONLY verified data: the Google rating/count from the Places API, Google reviews from the API,
 * and reviews an administrator has verified and approved. Nothing is shown otherwise.
 */
export async function ReviewsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const r = dict.reviews;
  const { google, manual } = await getReviews(locale);
  const fallbackSearch = "https://www.google.com/search?q=Dina+Griman+Licensed+Insurance+Broker+Reviews";
  const readAll = google?.mapsUrl ?? fallbackSearch;
  const leave = google?.writeReviewUrl ?? fallbackSearch;
  const fmtDate = (d: string) => new Intl.DateTimeFormat(localeMeta[locale].intl, { year: "numeric", month: "long" }).format(new Date(d));
  const cards = [
    ...(google?.reviews ?? []).filter((x) => x.text).map((x) => ({ key: x.publishTime + x.author, author: x.author, rating: x.rating, text: x.text, date: x.publishTime ? fmtDate(x.publishTime) : x.relativeTime, source: "Google", url: x.authorUrl })),
    ...manual.map((m) => ({ key: m.id, author: m.author, rating: m.rating ?? 0, text: m.text, date: m.date ? fmtDate(m.date) : "", source: m.source === "google" ? "Google" : m.source, url: m.sourceUrl ?? undefined })),
  ];
  const hasData = Boolean(google?.rating) || cards.length > 0;

  return (
    <section id="reviews" className="section">
      <div className="container-x">
        <SectionHead center eyebrow={r.eyebrow} title={r.title} />
        {google?.rating != null && google.count != null && (
          <Reveal className="mb-10 flex flex-col items-center gap-2">
            <p className="font-serif text-5xl text-navy">{google.rating.toFixed(1)}</p>
            <Stars value={google.rating} />
            <p className="text-sm text-muted">{interpolate(r.basedOn, { count: google.count })}</p>
          </Reveal>
        )}
        {cards.length > 0 && (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cards.slice(0, 6).map((c, i) => (
              <li key={c.key}>
                <Reveal delay={i * 0.05} className="flex h-full flex-col rounded-[18px] border border-line bg-white p-6">
                  {c.rating > 0 && <Stars value={c.rating} />}
                  <blockquote className="mt-3 line-clamp-6 flex-1 text-[0.95rem] text-[#2a3d55]" dir="auto">“{c.text}”</blockquote>
                  <footer className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-4 text-sm">
                    <span><b dir="auto">{c.author}</b>{c.date && <span className="block text-xs text-muted">{c.date}</span>}</span>
                    <span className="text-xs text-muted">{c.source}</span>
                  </footer>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
        {!hasData && (
          <Reveal className="rounded-3xl border-[1.5px] border-dashed border-[#cdd6e2] bg-mist p-10 text-center">
            <p className="inline-flex items-center gap-2 font-semibold"><Star className="size-5 text-gold" aria-hidden />{r.pendingTitle}</p>
            <p className="mx-auto mt-3 max-w-2xl text-muted">{r.pendingText}</p>
          </Reveal>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline"><a href={readAll} target="_blank" rel="noopener noreferrer">{r.readAll}<ExternalLink className="size-4" aria-hidden /></a></Button>
          <Button asChild><a href={leave} target="_blank" rel="noopener noreferrer">{r.leave}</a></Button>
        </div>
        {google && <p className="mt-4 text-center text-xs text-muted">{r.poweredByGoogle} · {r.translateNote}</p>}
      </div>
    </section>
  );
}
