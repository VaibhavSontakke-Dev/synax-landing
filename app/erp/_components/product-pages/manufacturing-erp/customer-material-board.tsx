"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { BookOpen, Check, Settings2, Trash2, Undo2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CustomerMaterialArt } from "./customer-material-art";

const LEDGER: LucideIcon[] = [BookOpen, Settings2, Check, Undo2, Trash2];

/** The five steps on the left, the picture on the right. It walks through them by itself; pointing at a step holds it. */
export function CustomerMaterialBoard() {
  const t = useTranslations("ProductPage.precision.material");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % LEDGER.length), 2200);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-12">
      <ol className="space-y-2.5" onMouseLeave={() => setHeld(false)}>
        {LEDGER.map((Icon, i) => {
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
              className={`flex items-center gap-4 rounded-2xl border border-l-4 p-3.5 shadow-sm transition-all duration-300 ${lit ? "border-emerald-200 border-l-emerald-600 bg-emerald-50 lg:translate-x-1.5" : "border-slate-200 border-l-emerald-200 bg-surface"}`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[15px] font-bold text-slate-900">
                  <span className="mr-2 text-emerald-700">{i + 1}.</span>
                  {t(`l${i + 1}.title`)}
                </h3>
                <p className="mt-0.5 text-[13px] leading-snug text-slate-600">{t(`l${i + 1}.copy`)}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="order-first lg:order-none">
        <CustomerMaterialArt active={active} />
      </div>
    </div>
  );
}
