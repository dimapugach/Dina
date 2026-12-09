import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Facebook, Linkedin } from "@/components/brand-icons";
import { Monogram } from "@/components/logo";
import { CookieSettingsLink } from "@/components/layout/cookie-consent";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";
import type { SiteSettings } from "@/lib/settings";
import type { Service } from "@/content/services";
import { telHref } from "@/lib/utils";

export function Footer({ locale, dict, settings, services }: { locale: Locale; dict: Dictionary; settings: SiteSettings; services: Service[] }) {
  const c = settings.contact;
  return (
    <footer className="bg-navy pb-28 pt-16 text-[0.92rem] text-white/70 md:pb-12">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href={`/${locale}`} className="flex items-center gap-3">
              <Monogram />
              <span><b className="block font-serif text-lg text-white">Dina Griman</b><small className="text-[0.7rem] uppercase tracking-wider text-gold-2">{dict.common.brandSub}</small></span>
            </Link>
            <p className="mt-5 max-w-sm">{dict.footer.text}</p>
            <ul className="mt-5 space-y-2">
              {c.phone && <li><a className="inline-flex items-center gap-2 hover:text-gold-2" href={telHref(c.phone)}><Phone className="size-4" aria-hidden />{c.phone}</a></li>}
              {c.email && <li><a className="inline-flex items-center gap-2 hover:text-gold-2" href={`mailto:${c.email}`}><Mail className="size-4" aria-hidden />{c.email}</a></li>}
              <li className="inline-flex items-center gap-2"><MapPin className="size-4" aria-hidden />{c.address ? `${c.address}, ` : ""}{c.city}</li>
            </ul>
            <div className="mt-5 flex gap-3">
              {settings.social.facebook && <a href={settings.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-white/8 hover:bg-gold hover:text-navy"><Facebook className="size-4" /></a>}
              {settings.social.linkedin && <a href={settings.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full bg-white/8 hover:bg-gold hover:text-navy"><Linkedin className="size-4" /></a>}
            </div>
          </div>
          <div>
            <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white">{dict.nav.insurance}</h2>
            <ul className="space-y-2.5">{services.map((s) => <li key={s.slug}><Link className="hover:text-gold-2" href={`/${locale}/insurance/${s.slug}`}>{s.content[locale].title}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white">{dict.footer.company}</h2>
            <ul className="space-y-2.5">
              {[["about", dict.nav.about], ["calculator", dict.nav.calculator], ["book", dict.common.bookConsultation], ["blog", dict.nav.blog], ["faq", dict.nav.faq], ["contact", dict.nav.contact]].map(([h, l]) => (
                <li key={h}><Link className="hover:text-gold-2" href={`/${locale}/${h}`}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white">{dict.footer.legal}</h2>
            <ul className="space-y-2.5">
              {(["privacy", "terms", "disclaimer", "cookies"] as const).map((d) => <li key={d}><Link className="hover:text-gold-2" href={`/${locale}/legal/${d}`}>{dict.legal[d]}</Link></li>)}
              <li><CookieSettingsLink label={dict.cookies.settings} /></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Dina Griman. {dict.footer.rights}</p>
          <p className="mt-2 max-w-4xl">{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
