"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Monogram } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { locales, localeMeta, LOCALE_COOKIE, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function Header() {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const nav = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/insurance`, label: dict.nav.insurance },
    { href: `/${locale}/calculator`, label: dict.nav.calculator },
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  function switchTo(l: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    const rest = pathname.split("/").slice(2).join("/");
    router.push(`/${l}${rest ? "/" + rest : ""}${window.location.search}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy/92 text-white backdrop-blur-xl backdrop-saturate-150">
      <div className="container-x flex h-16 items-center justify-between gap-2 sm:gap-4 md:h-[76px]">
        <Link href={`/${locale}`} className="flex shrink-0 items-center gap-2 sm:gap-3" aria-label={`Dina Griman — ${dict.common.home}`}>
          <Monogram className="size-10 md:size-11" />
          <span className="leading-tight max-[359px]:hidden">
            <b className="block whitespace-nowrap font-serif text-[1.12rem] font-semibold">Dina Griman</b>
            <small className="hidden whitespace-nowrap text-[0.68rem] uppercase tracking-[0.08em] text-gold-2 sm:block">{dict.common.brandSub}</small>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-5 2xl:gap-6">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined}
                  className={cn("relative whitespace-nowrap py-1.5 text-[0.93rem] text-white/80 transition hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-center after:scale-x-0 after:bg-gold after:transition hover:after:scale-x-100", pathname.startsWith(n.href) && "text-white after:scale-x-100")}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div role="group" aria-label={dict.common.language} className="flex rounded-full bg-white/8 p-[3px]">
            {locales.map((l) => (
              <button key={l} type="button" lang={l} aria-pressed={l === locale} aria-label={localeMeta[l].label} onClick={() => switchTo(l)}
                className={cn("min-w-8 cursor-pointer rounded-full px-2 py-1.5 sm:min-w-9 sm:px-2.5 text-[0.78rem] font-semibold text-white/75 transition hover:text-white", l === locale && "bg-gold text-navy hover:text-navy")}>
                {localeMeta[l].short}
              </button>
            ))}
          </div>
          <Button asChild variant="gold" size="sm" className="hidden whitespace-nowrap xl:inline-flex"><Link href={`/${locale}/quote`}>{dict.common.getQuote}</Link></Button>
          <button type="button" className="cursor-pointer rounded-lg p-1.5 sm:p-2 xl:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? dict.common.close : dict.common.menu} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-white/10 bg-navy px-5 pb-6 xl:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="block border-b border-white/8 py-3.5 text-white/90">{n.label}</Link>
        ))}
        <div className="mt-5 grid gap-3">
          <Button asChild variant="gold"><Link href={`/${locale}/quote`}>{dict.common.getQuote}</Link></Button>
          <Button asChild variant="ghost"><Link href={`/${locale}/book`}>{dict.common.bookConsultation}</Link></Button>
        </div>
      </nav>
    </header>
  );
}
