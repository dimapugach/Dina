import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { BookingWidget } from "@/components/forms/booking-widget";

const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL;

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
          {CALENDLY ? (
            <iframe title={dict.booking.title} src={`${CALENDLY}?embed_type=Inline&hide_gdpr_banner=1`} className="h-[760px] w-full rounded-3xl border border-line bg-white" loading="lazy" />
          ) : (
            <BookingWidget defaultType={typeof sp.type === "string" ? sp.type : undefined} />
          )}
        </div>
      </section>
    </>
  );
}
