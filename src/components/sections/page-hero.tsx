import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white" style={{ background: "radial-gradient(900px 400px at 90% -20%, rgba(23,107,89,.45), transparent 60%), #10243A" }}>
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="container-x relative py-16 md:py-24">
        {eyebrow && <p className="eyebrow !text-gold">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1]">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-lg text-white/75">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, sub, center }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto mb-14 max-w-3xl text-center" : "mb-14 max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-3">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted">{sub}</p>}
    </div>
  );
}
