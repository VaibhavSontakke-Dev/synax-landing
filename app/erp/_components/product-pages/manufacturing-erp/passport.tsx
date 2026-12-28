"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { FileCheck2, FileText, Layers, PackageCheck, Receipt, ScanLine, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const PASSPORT: LucideIcon[] = [FileText, PackageCheck, Layers, Wrench, ScanLine, FileCheck2, Receipt];

/**
 * The seven-step part passport under the hero. A highlight walks through the steps; pointing at a step holds it
 * there. It stays still for people who ask for less motion.
 */
export function ErpPassport() {
  const t = useTranslations("ProductPage.precision");
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => (n + 1) % PASSPORT.length), 1800);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="mt-12 rounded-3xl border border-slate-200 bg-surface p-4 shadow-md sm:p-6 lg:mt-[clamp(1.25rem,4vh,3rem)] lg:py-[clamp(0.75rem,2.2vh,1.5rem)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <p className="text-sm font-bold text-slate-900">{t("passportHead")}</p>
        <p>{t("passportTrace")}</p>
      </div>
      <div className="relative">
        <span aria-hidden="true" className="synax-prod-dash-x absolute top-[30px] right-[7.14%] left-[7.14%] hidden h-0.5 text-brand/40 lg:block" />
        <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7" onMouseLeave={() => setHeld(false)}>
          {PASSPORT.map((Icon, i) => {
            const on = i === step;
            return (
              <li
                key={i}
                onMouseEnter={() => {
                  setStep(i);
                  setHeld(true);
                }}
                className={`rounded-2xl border p-2 text-center transition-all duration-300 ${on ? "-translate-y-1 border-orange-300 bg-orange-50 shadow-md" : "border-transparent"}`}
              >
                <span
                  className={`relative mx-auto flex size-11 items-center justify-center rounded-full border-2 transition-colors duration-300 ${on ? "border-orange-500 bg-surface text-accent-strong" : "border-brand-line bg-surface text-brand"}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  <span className={`absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full text-[11px] font-semibold text-white ${on ? "bg-[#c2410c]" : "bg-brand-solid"}`}>
                    {i + 1}
                  </span>
                </span>
                <p className="mt-2 text-[13px] font-bold text-slate-900">{t(`passport.p${i + 1}.title`)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(`passport.p${i + 1}.note`)}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
