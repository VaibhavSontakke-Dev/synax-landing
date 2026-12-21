"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * A number that counts up from 0 to `value` the first time it is on screen (about 1.2 s, easing out). The server renders the
 * final number, so it reads correctly without JavaScript and for search engines; in the browser it starts at 0 before the first
 * paint and counts up. With reduced motion it simply shows the final number. `tabular-nums` keeps the width steady while it counts.
 */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function CountUp({ value, duration = 1200, delay = 0, className = "" }: { value: number; duration?: number; delay?: number; className?: string }) {
  const [n, setN] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          timer = window.setTimeout(run, delay);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [value, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={String(value)}>
      <span aria-hidden="true">{n}</span>
    </span>
  );
}
