import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { BookingWidget } from "@/components/forms/booking-widget";

const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL;
// Google Calendar appointment schedule (booking page). Full "calendar.google.com/calendar/appointments/..." links are embedded;
// short "calendar.app.google/..." links are opened in a new tab.
const GOOGLE_APPT = (process.env.NEXT_PUBLIC_GOOGLE_APPOINTMENT_URL || "").trim();
const googleEmbed = /^https:\/\/calendar\.google\.com\/calendar\/appointments\//.test(GOOGLE_APPT)
  ? GOOGLE_APPT + (GOOGLE_APPT.includes("?") ? "&" : "?") + "gv=true" : null;
const googleLink = /^https:\/\/(calendar\.app\.google|calendar\.google\.com)\//.test(GOOGLE_APPT) ? GOOGLE_APPT : null;

export async function generateMetadata({ params }: PageProps<"/[locale]/book">) {
  const locale = asLocale((await params).locale);
  const d = await getDictionary(locale);
  return pageMetadata(locale, "/book", d.booking.title, d.booking.metaDescription);
}

export default async function BookPage({ params, searchParams }: PageProps<"/[locale]/book">) {
  const locale = asLocale((await params).locale);
  const sp = await searchParams;
  const dict = await getDictionary(locale);
  return (
    <>
      <PageHero eyebrow={dict.common.bookConsultation} title={dict.booking.heading} sub={dict.booking.sub} />
      <section className="section bg-mist">
        <div className="container-x">
          {googleEmbed ? (
            <iframe title={dict.booking.title} src={googleEmbed} className="h-[800px] w-full rounded-3xl border border-line bg-white" loading="lazy" />
          ) : googleLink ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-8 text-center">
              <p className="text-lg">{dict.booking.googleText}</p>
              <a href={googleLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-emerald px-7 font-semibold text-white hover:bg-emerald-2">{dict.booking.googleButton}</a>
            </div>
          ) : CALENDLY ? (
            <iframe title={dict.booking.title} src={`${CALENDLY}?embed_type=Inline&hide_gdpr_banner=1`} className="h-[760px] w-full rounded-3xl border border-line bg-white" loading="lazy" />
          ) : (
            <BookingWidget defaultType={typeof sp.type === "string" ? sp.type : undefined} />
          )}
        </div>
      </section>
    </>
  );
}
