import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Globe, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";

export function HomeHero({ locale, dict, photo }: { locale: Locale; dict: Dictionary; photo: string }) {
  const h = dict.home;
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "radial-gradient(1200px 600px at 85% -10%, rgba(23,107,89,.45), transparent 60%), radial-gradient(900px 500px at -10% 110%, rgba(197,164,109,.18), transparent 60%), #10243A" }}>
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="container-x relative grid items-center gap-12 pb-28 pt-14 md:pb-32 md:pt-20 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
        <div>
          <Reveal><p className="eyebrow !text-gold">{h.eyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h1 className="h-display mt-5 mb-5">{h.titleA} <em className="text-gold-2 italic">{h.titleB}</em></h1>
          </Reveal>
          <Reveal delay={0.16}><p className="mb-9 max-w-xl text-[clamp(1.05rem,1.6vw,1.25rem)] text-white/80">{h.subtitle}</p></Reveal>
          <Reveal delay={0.24}>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="gold"><Link href={`/${locale}/quote`}>{dict.common.getQuote}<ArrowRight className="rtl-flip size-4" aria-hidden /></Link></Button>
              <Button asChild variant="ghost"><Link href={`/${locale}/book`}><CalendarDays className="size-4" aria-hidden />{dict.common.bookConsultation}</Link></Button>
              <Button asChild variant="ghost"><Link href={`/${locale}/insurance`}>{dict.common.exploreOptions}</Link></Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="relative mx-auto aspect-[4/5] w-full max-w-[440px]">
          <div className="absolute inset-0 overflow-hidden rounded-t-[200px] rounded-b-3xl border border-gold/40 bg-gradient-to-b from-[#1d3d5f] to-[#0c1b2c]">
            {photo ? (
              // Owner-approved original photo — displayed as is (no retouching or face alteration).
              <Image src={photo} alt={h.photoAlt} fill priority sizes="(max-width: 1024px) 90vw, 440px" className="object-cover" />
            ) : (
              <div className="grid h-full place-items-center px-10 text-center">
                <div><p className="font-[Playfair_Display] text-8xl text-gold" style={{ fontFamily: '"Playfair Display", serif' }}>DG</p><p className="mt-3 text-sm text-white/60">{h.photoPlaceholder}</p></div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-3.5 rounded-t-[190px] rounded-b-2xl border border-gold/25" aria-hidden />
          </div>
          <div className="absolute -start-2 bottom-16 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-navy shadow-soft sm:-start-7">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald/10 text-emerald"><ShieldCheck className="size-5" aria-hidden /></span>
            <span>{h.badgeLicensed}<small className="block font-normal text-muted">{h.badgeLicensedSub}</small></span>
          </div>
          <div className="absolute -end-2 top-12 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-navy shadow-soft sm:-end-5">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald/10 text-emerald"><Globe className="size-5" aria-hidden /></span>
            <span dir="ltr">EN · RU · HE<small className="block font-normal text-muted" dir="auto">{h.badgeLanguages}</small></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustStrip({ dict }: { dict: Dictionary }) {
  const h = dict.home;
  const items = [
    { icon: CalendarDays, t: h.trust1, s: h.trust1Sub },
    { icon: ShieldCheck, t: h.trust2, s: h.trust2Sub },
    { icon: Globe, t: h.trust3, s: "MB · SK · AB · BC · ON · NB · NS" },
    { icon: Globe, t: h.trust4, s: h.trust4Sub },
  ];
  return (
    <div className="container-x relative z-[2] -mt-14">
      <Reveal>
        <ul className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <li key={i} className="flex items-center gap-3.5 border-line p-6 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-s lg:[&:not(:first-child)]:border-t-0 lg:[&:not(:first-child)]:border-s">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mist text-emerald"><it.icon className="size-5" aria-hidden /></span>
              <span><b className="block leading-snug">{it.t}</b><span className="text-[0.8rem] text-muted" dir={i === 2 ? "ltr" : undefined}>{it.s}</span></span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
