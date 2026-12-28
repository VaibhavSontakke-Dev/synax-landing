"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Award, Gauge, PackageSearch, SearchCheck, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { QualityArt } from "./quality-art";

const STEPS: LucideIcon[] = [PackageSearch, Gauge, SearchCheck, Award, TriangleAlert];

/** The picture on the left, the five steps on the right. It walks through them by itself; pointing at a step holds it. */
export function QualityBoard() {
  const t = useTranslations("ProductPage.precision.quality");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % STEPS.length), 2200);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-12">
      <QualityArt active={active} />
      <ol className="space-y-2.5" onMouseLeave={() => setHeld(false)}>
        {STEPS.map((Icon, i) => {
          const lit = i === active;
          const show = () => {
            setActive(i);
            setHeld(true);
          };
          return (
            <li
              key={i}
              onMouseEnter={show}
              onClick={show}
              className={`flex items-center gap-4 rounded-2xl border border-l-4 p-3.5 shadow-sm transition-all duration-300 ${lit ? "border-violet-200 border-l-violet-600 bg-violet-50 lg:-translate-x-1.5" : "border-slate-200 border-l-violet-200 bg-surface"}`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-violet-600">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[15px] font-bold text-slate-900">
                  <span className="mr-2 text-violet-600">{i + 1}.</span>
                  {t(`s${i + 1}.title`)}
                </h3>
                <p className="mt-0.5 text-[13px] leading-snug text-slate-600">{t(`s${i + 1}.copy`)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
