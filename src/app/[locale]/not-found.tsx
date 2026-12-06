"use client";
import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { dict, locale } = useI18n();
  return (
    <section className="section"><div className="container-x max-w-xl text-center">
      <p className="font-serif text-7xl text-gold">404</p>
      <h1 className="mt-4 text-3xl">{dict.notFound.title}</h1>
      <p className="mt-3 text-muted">{dict.notFound.text}</p>
      <Button asChild className="mt-8"><Link href={`/${locale}`}>{dict.notFound.back}</Link></Button>
    </div></section>
  );
}
