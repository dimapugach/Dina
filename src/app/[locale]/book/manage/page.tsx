import { Suspense } from "react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { asLocale } from "@/lib/i18n/params";
import { PageHero } from "@/components/sections/page-hero";
import { ManageBooking } from "@/components/forms/manage-booking";

export const metadata = { robots: { index: false, follow: false } };

export default async function ManagePage({ params }: PageProps<"/[locale]/book/manage">) {
  const locale = asLocale((await params).locale);
  const dict = await getDictionary(locale);
  return (
    <>
      <PageHero title={dict.booking.manageTitle} />
      <section className="section bg-mist"><div className="container-x max-w-3xl"><Suspense><ManageBooking /></Suspense></div></section>
    </>
  );
}
