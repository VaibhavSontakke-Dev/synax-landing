"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Activity, CalendarRange, ScanLine } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { ShopFloorArt } from "./shop-floor-art";

/** Plan, run, watch. The names are the Shop Floor page's; the short lines are "ProductPage.precision.shop.l<n>". `sub` is the page that goes deeper. */
const LAYERS: { Icon: LucideIcon; sub?: string }[] = [{ Icon: CalendarRange, sub: "route-cards" }, { Icon: ScanLine }, { Icon: Activity, sub: "machine-monitoring" }];

/** The picture on the left, the three steps on the right. It walks through them by itself; pointing at a step holds it. */
export function ShopFloorBoard() {
  const tsf = useTranslations("ProductPage.shopfloor");
  const t = useTranslations("ProductPage.precision.shop");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % LAYERS.length), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] lg:gap-8">
      <ShopFloorArt active={active} />
      <ol className="space-y-3" onMouseLeave={() => setHeld(false)}>
        {LAYERS.map(({ Icon, sub }, i) => {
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
              className={`flex items-start gap-3 rounded-2xl border border-l-4 p-4 shadow-sm transition-all duration-300 ${lit ? "border-brand-line border-l-blue-900 bg-sky-50 lg:-translate-x-1.5" : "border-slate-200 border-l-sky-200 bg-surface"}`}
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${lit ? "border-brand-line bg-brand-solid text-white" : "border-sky-200 bg-sky-100 text-brand"}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  <span className="mr-2 text-brand">{i + 1}.</span>
                  {tsf(`layers.l${i + 1}.title`)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{t(`l${i + 1}`)}</p>
                {sub && (
                  <Link href={`${hrefFor("precision")}/${sub}`} className="mt-1.5 inline-block text-xs font-bold text-brand hover:underline">
                    {t(`link${i + 1}`)} →
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
