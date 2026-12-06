import { cn } from "@/lib/utils";

/** Proposed "DG" monogram — to be replaced or approved by the owner. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gold to-[#a8864f] font-[Playfair_Display,serif] text-[1.05rem] font-bold text-navy", className)} style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
      DG
    </span>
  );
}
