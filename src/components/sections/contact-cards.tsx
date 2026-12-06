import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";
import type { SiteSettings } from "@/lib/settings";
import { telHref } from "@/lib/utils";

/** Shows only confirmed contact data; missing items show a "to be confirmed" badge instead of invented values. */
export function ContactCards({ dict, locale, settings }: { dict: Dictionary; locale: Locale; settings: SiteSettings }) {
  const c = settings.contact;
  const tbc = <span className="ms-1.5 rounded-md bg-[#fff4dd] px-2 py-0.5 text-[0.7rem] font-semibold text-gold-ink">{dict.common.toBeConfirmed}</span>;
  const row = "flex items-center gap-3.5 rounded-2xl border border-line bg-white px-4.5 py-4";
  return (
    <ul className="mt-7 grid gap-3.5">
      <li className={row}><Phone className="size-5 text-emerald" aria-hidden /><span><small className="block text-xs text-muted">{dict.contact.phone}</small>{c.phone ? <a href={telHref(c.phone)} className="font-semibold hover:text-emerald" dir="ltr">{c.phone}</a> : tbc}</span></li>
      <li className={row}><Mail className="size-5 text-emerald" aria-hidden /><span><small className="block text-xs text-muted">{dict.contact.email}</small>{c.email ? <a href={`mailto:${c.email}`} className="font-semibold hover:text-emerald" dir="ltr">{c.email}</a> : tbc}</span></li>
      <li className={row}><MapPin className="size-5 text-emerald" aria-hidden /><span><small className="block text-xs text-muted">{dict.contact.office}</small><span className="font-semibold">{c.address ? `${c.address}, ` : ""}{c.city}</span></span></li>
      <li className={row}><Clock className="size-5 text-emerald" aria-hidden /><span><small className="block text-xs text-muted">{dict.contact.hours}</small>{c.hours[locale] ? <span className="font-semibold">{c.hours[locale]}</span> : <span className="font-semibold">{dict.contact.byAppointment}{tbc}</span>}</span></li>
    </ul>
  );
}
