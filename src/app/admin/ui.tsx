import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputCls = "w-full min-h-10 rounded-lg border border-[#cfd8e3] bg-white px-3 py-2 text-sm focus:border-emerald focus:outline-none focus:ring-2 focus:ring-emerald/15";
export const btnCls = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald px-4 text-sm font-semibold text-white hover:bg-emerald-2 disabled:opacity-50";
export const btnOutline = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-navy hover:border-emerald";
export const btnDanger = "inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-[#b42318] px-4 text-sm font-semibold text-white hover:bg-[#912018]";

export function Card({ title, children, className, actions }: { title?: ReactNode; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <section className={cn("rounded-2xl border border-line bg-white p-5 md:p-6", className)}>
      {(title || actions) && <div className="mb-4 flex flex-wrap items-center justify-between gap-3">{title && <h2 className="font-sans text-base font-semibold">{title}</h2>}{actions}</div>}
      {children}
    </section>
  );
}

export function L({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="block text-sm"><span className="mb-1 block font-medium">{label}</span>{children}{hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}</label>;
}

export function PageTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return <div className="mb-6"><h1 className="font-sans text-2xl font-bold">{children}</h1>{sub && <p className="mt-1 text-sm text-muted">{sub}</p>}</div>;
}

export const STATUS_LABELS: Record<string, string> = { new: "New", contacted: "Contacted", consultation_scheduled: "Consultation Scheduled", in_progress: "In Progress", completed: "Completed", closed: "Closed" };
export const STATUS_COLORS: Record<string, string> = { new: "bg-[#e8f1ff] text-[#1d4ed8]", contacted: "bg-[#fff4dd] text-gold-ink", consultation_scheduled: "bg-[#efe8ff] text-[#6d28d9]", in_progress: "bg-[#e6f4f0] text-emerald", completed: "bg-[#e7f6e7] text-[#166534]", closed: "bg-line text-muted" };
export function StatusBadge({ s }: { s: string }) {
  return <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold", STATUS_COLORS[s] ?? "bg-line")}>{STATUS_LABELS[s] ?? s}</span>;
}

export function NotConfigured() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <div className="max-w-lg rounded-2xl border border-line bg-white p-8">
        <h1 className="font-sans text-xl font-bold">Admin panel is not connected yet</h1>
        <p className="mt-3 text-sm text-muted">Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY and DATA_ENCRYPTION_KEY, run the database migration and create the first owner account. See docs/DATABASE.md.</p>
      </div>
    </main>
  );
}
