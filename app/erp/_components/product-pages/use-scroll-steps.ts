"use client";

import { useEffect, useRef, useState } from "react";

/** How much scrolling one step takes. */
const STEP = 260;
/** The smallest the pinned block may be scaled to fit a short window. */
const MIN_SCALE = 0.7;
/** Where the pinned block sits: under the header and the jump bar, whose height differs between screens. */
const stickyTop = () => {
  const bar = document.querySelector<HTMLElement>("nav.sticky");
  return bar ? parseFloat(getComputedStyle(bar).top) + bar.offsetHeight + 8 : 124;
};

/**
 * A block that stays in place while the page scrolls through its steps, then scrolls on. Wrap the block as
 * `<div ref={track} style={trackStyle}><div ref={panel} style={panelStyle}>`. In a short window the block is scaled down;
 * where even that does not fit, `pinned` is false and the steps change only by click (or as the caller decides).
 */
export function useScrollSteps(count: number) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  /** Height and scale of the block while it can be pinned; height 0 when it cannot. */
  const [{ height, scale, top }, setPin] = useState({ height: 0, scale: 1, top: 0 });

  useEffect(() => {
    const measure = () => {
      // offsetHeight ignores the scale transform, so this is the natural height.
      const h = panel.current?.offsetHeight ?? 0;
      const top = stickyTop();
      const fit = h ? Math.min((window.innerHeight - top - 4) / h, 1) : 0;
      setPin(fit >= MIN_SCALE ? { height: h, scale: fit, top } : { height: 0, scale: 1, top });
    };
    const observer = new ResizeObserver(measure);
    if (panel.current) observer.observe(panel.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Pinned: the scroll position picks the step.
  useEffect(() => {
    if (!height) return;
    const onScroll = () => {
      const passed = top - (track.current?.getBoundingClientRect().top ?? top);
      setActive(Math.min(Math.max(Math.floor(passed / STEP), 0), count - 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [height, top, count]);

  const pinned = height > 0;
  /** A click on a step: scroll there when pinned, else just show it. */
  const go = (i: number) => {
    if (!pinned || !track.current) return setActive(i);
    window.scrollTo({ top: window.scrollY + track.current.getBoundingClientRect().top - top + i * STEP + 2 });
  };

  return {
    active,
    setActive,
    go,
    pinned,
    track,
    panel,
    trackStyle: pinned ? { height: height + count * STEP } : undefined,
    panelStyle: pinned ? { position: "sticky" as const, top, transform: scale < 1 ? `scale(${scale})` : undefined, transformOrigin: "top center" } : undefined,
  };
}
