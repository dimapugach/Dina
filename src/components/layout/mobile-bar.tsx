import Link from "next/link";
import { CalendarDays, FileText, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";
import { telHref } from "@/lib/utils";

/** Sticky quick actions on phones: Call · Get a Quote · Book. */
export function MobileBar({ locale, dict, phone }: { locale: Locale; dict: Dictionary; phone: string }) {
  const item = "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl p-1.5 text-center text-[0.72rem] font-semibold leading-tight";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-1 border-t border-line bg-white/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(16,36,58,.25)] backdrop-blur md:hidden">
      <a href={phone ? telHref(phone) : `/${locale}/contact`} className={item}><Phone className="size-5" aria-hidden />{dict.common.call}</a>
      <Link href={`/${locale}/quote`} className={`${item} bg-emerald text-white`}><FileText className="size-5" aria-hidden />{dict.common.getQuote}</Link>
      <Link href={`/${locale}/book`} className={item}><CalendarDays className="size-5" aria-hidden />{dict.common.book}</Link>
    </nav>
  );
}
