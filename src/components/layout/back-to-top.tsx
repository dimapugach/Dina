"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Finds the first non-transparent background colour behind a screen point. */
function isDarkBehind(x: number, y: number, self: HTMLElement | null): boolean {
  const stack = document.elementsFromPoint(x, y);
  for (const start of stack) {
    if (self && (start === self || self.contains(start))) continue;
    let el: Element | null = start;
    while (el) {
      const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (m) {
        const [r, g, b, a = "1"] = m;
        if (Number(a) > 0.5) {
          const lum = (0.2126 * +r + 0.7152 * +g + 0.0722 * +b) / 255;
          return lum < 0.5;
        }
      }
      el = el.parentElement;
    }
    return false;
  }
  return false;
}

export function BackToTop({ label }: { label: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > 400);
      const btn = ref.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      setOnDark(isDarkBehind(r.left + r.width / 2, r.top + r.height / 2, btn));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      data-on-dark={onDark || undefined}
      className={`fixed right-4 bottom-24 z-40 grid size-12 place-items-center rounded-full text-white shadow-soft ring-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold md:right-6 md:bottom-6 ${
        onDark ? "bg-[#d93a3a] ring-white/60 hover:bg-[#b82e2e]" : "bg-navy ring-gold/40 hover:bg-emerald"
      } ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
