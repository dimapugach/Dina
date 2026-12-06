"use client";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { dict } = useI18n();
  return (
    <section className="section"><div className="container-x max-w-xl text-center">
      <h1 className="text-3xl">{dict.error.title}</h1>
      <Button className="mt-8" onClick={reset}>{dict.error.retry}</Button>
    </div></section>
  );
}
