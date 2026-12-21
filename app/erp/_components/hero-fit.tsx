"use client";

import { useEffect, useRef } from "react";

/**
 * Keeps a hero inside the first screen on short desktop screens (for example a 1366×768 laptop, where only about
 * 540 px is left under the header). Put `<HeroFit />` as the first child of a screen-high hero section.
 *
 * On desktop (≥1024 px wide), if the hero's content is taller than the space under the header, its in-flow content is
 * scaled down with CSS `zoom` just enough to fit (never below MIN_ZOOM). On taller screens, and on phones and tablets,
 * nothing changes. It re-measures on resize and once images and fonts have loaded.
 *
 * `grow` (for example 1.2): the content may also be scaled UP, by at most that factor, when it is shorter than the screen, so a
 * short hero (copy and one picture) fills the first screen instead of leaving a wide empty band.
 */
const MIN_ZOOM = 0.64;

export function HeroFit({ grow = 1 }: { grow?: number } = {}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = ref.current?.parentElement;
    if (!hero) return;
    const desktop = window.matchMedia("(min-width: 1024px)");

    const targets = () =>
      Array.from(hero.children).filter((c): c is HTMLElement => {
        if (!(c instanceof HTMLElement) || c === ref.current) return false;
        const pos = getComputedStyle(c).position;
        return pos !== "absolute" && pos !== "fixed";
      });

    const STYLE_PROPS = ["zoom", "width", "maxWidth", "paddingLeft", "paddingRight"] as const;
    const reset = (els: HTMLElement[]) => els.forEach((el) => STYLE_PROPS.forEach((p) => (el.style[p] = "")));

    let frame = 0;
    const fit = () => {
      frame = 0;
      const els = targets();
      reset(els);
      if (!desktop.matches) return;
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 65;
      const avail = window.innerHeight - header;

      // Width and side padding of each block before scaling, so a scaled block keeps exactly the same left and right
      // edges as the header and the other pages (zoom alone would shrink it sideways too).
      const base = els
        .map((el) => {
          const cs = getComputedStyle(el);
          return { el, w: el.getBoundingClientRect().width, pl: parseFloat(cs.paddingLeft) || 0, pr: parseFloat(cs.paddingRight) || 0 };
        })
        .filter((b) => b.w > 0);

      const apply = (zoom: number) => {
        if (zoom === 1) return reset(els);
        for (const b of base) {
          b.el.style.zoom = String(zoom);
          b.el.style.width = `${b.w / zoom}px`;
          b.el.style.maxWidth = "none";
          b.el.style.paddingLeft = `${b.pl / zoom}px`;
          b.el.style.paddingRight = `${b.pr / zoom}px`;
        }
      };

      // The content's own height, without the hero's min-height (which would hide an overshoot).
      const contentHeight = () => {
        const min = hero.style.minHeight;
        hero.style.minHeight = "0";
        const h = hero.getBoundingClientRect().height;
        hero.style.minHeight = min;
        return h;
      };

      // A few passes: lines rewrap when the block widens, and the hero's own padding is not scaled.
      let zoom = 1;
      for (let i = 0; i < 4; i++) {
        const h = contentHeight();
        if (Math.abs(h - avail) <= 1 || (zoom === 1 && h <= avail && grow <= 1)) break;
        zoom = Math.min(grow, Math.max(MIN_ZOOM, zoom * (avail / h)));
        apply(zoom);
      }
    };
    // A short timer instead of requestAnimationFrame: animation frames do not fire in a background tab, and a resize
    // burst still collapses into one measurement.
    const request = () => {
      if (!frame) frame = window.setTimeout(fit, 30);
    };

    request();
    const later = [window.setTimeout(request, 400), window.setTimeout(request, 1500)];
    window.addEventListener("resize", request);
    window.addEventListener("load", request);
    document.fonts?.ready.then(request).catch(() => {});

    return () => {
      later.forEach(window.clearTimeout);
      if (frame) window.clearTimeout(frame);
      window.removeEventListener("resize", request);
      window.removeEventListener("load", request);
      reset(targets());
    };
  }, []);

  return <span ref={ref} hidden />;
}
