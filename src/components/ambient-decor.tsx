import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Purely decorative background layer: slow floating geometric shapes plus a
 * very subtle moving gradient. Never interactive, never contains content.
 */
export function AmbientDecor({ variant = "a", className }: { variant?: "a" | "b" | "c"; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("ambient-decor", `ambient-decor-${variant}`, className)}>
      <span className="ambient-gradient" />
      <span className="ambient-shape ambient-shape-1" />
      <span className="ambient-shape ambient-shape-2" />
      <span className="ambient-shape ambient-shape-3" />
    </div>
  );
}

/**
 * Thin SVG line that draws itself once when it scrolls into view.
 */
export function DrawLine({ shape = "line", className }: { shape?: "line" | "curve" | "corner"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setDrawn(true); observer.disconnect(); } }, { threshold: .2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const d = shape === "curve" ? "M0 30 C 160 30, 220 2, 400 2" : shape === "corner" ? "M0 30 L 60 30 L 60 2 L 400 2" : "M0 16 L 400 16";
  return (
    <div ref={ref} aria-hidden="true" className={cn("draw-line", drawn && "draw-line-active", className)}>
      <svg viewBox="0 0 400 32" preserveAspectRatio="none" fill="none">
        <path d={d} stroke="currentColor" strokeWidth="1.25" pathLength={1} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
