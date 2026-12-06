import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const base =
  "w-full min-h-12 rounded-xl border bg-white px-3.5 py-3 text-navy placeholder:text-muted/70 transition focus:outline-none focus:border-emerald focus:ring-[3px] focus:ring-emerald/15 aria-[invalid=true]:border-[#b42318]";

type FieldProps = { id: string; label: ReactNode; error?: string; hint?: ReactNode; children: ReactNode; className?: string; optional?: string };

export function Field({ id, label, error, hint, children, className, optional }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label} {optional && <span className="font-normal text-muted">({optional})</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-muted">{hint}</p>}
      <p id={`${id}-error`} role={error ? "alert" : undefined} className="mt-1 mb-3 min-h-[1.1em] text-xs text-[#b42318]">{error}</p>
    </div>
  );
}

export function Input({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(base, "border-[#cfd8e3]", className)} {...p} />;
}
export function Select({ className, children, ...p }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(base, "border-[#cfd8e3] pe-8", className)} {...p}>{children}</select>;
}
export function Textarea({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(base, "min-h-28 resize-y border-[#cfd8e3]", className)} {...p} />;
}
