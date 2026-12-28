"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Activity, CalendarRange, ScanLine } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ShopFloorArt } from "./shop-floor-art";

/** Plan, run, watch: the three layers of the shop floor (words from "ProductPage.shopfloor.layers.l<n>", also used on the Shop Floor page). */
const LAYERS: LucideIcon[] = [CalendarRange, ScanLine, Activity];

/** The picture on the left, the three steps on the right. It walks through them by itself; pointing at a step holds it. */
export function ShopFloorBoard() {
  const tsf = useTranslations("ProductPage.shopfloor");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % LAYERS.length), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-12">
      <ShopFloorArt active={active} />
      <ol className="space-y-3" onMouseLeave={() => setHeld(false)}>
        {LAYERS.map((Icon, i) => {
          const lit = i === active;
          return (
            <li
              key={i}
              onMouseEnter={() => {
                setActive(i);
                setHeld(true);
              }}
              onClick={() => {
                setActive(i);
                setHeld(true);
              }}
              className={`flex items-start gap-4 rounded-2xl border border-l-4 p-5 shadow-sm transition-all duration-300 ${lit ? "border-brand-line border-l-blue-900 bg-sky-50 lg:-translate-x-1.5" : "border-slate-200 border-l-sky-200 bg-surface"}`}
            >
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${lit ? "border-brand-line bg-brand-solid text-white" : "border-sky-200 bg-sky-100 text-brand"}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  <span className="mr-2 text-brand">{i + 1}.</span>
                  {tsf(`layers.l${i + 1}.title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tsf(`layers.l${i + 1}.copy`)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
