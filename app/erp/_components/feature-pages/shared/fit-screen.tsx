"use client";

import { useEffect, useRef } from "react";

/**
 * Keeps a hero picture inside the first screen: except on phones, if it would reach below the fold, it is scaled down
 * just enough to fit (never below 60%). Phones scroll as usual.
 */
export function FitScreen({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.zoom = "";
      if (!window.matchMedia("(min-width: 40rem)").matches) return;
      const room = window.innerHeight - (el.getBoundingClientRect().top + window.scrollY) - 12;
      const height = el.offsetHeight;
      if (height > room) el.style.zoom = String(Math.max(0.6, room / height));
    };
    fit();
    // Again once the fonts are in, as they change the height of the words above.
    document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return <div ref={ref}>{children}</div>;
}
