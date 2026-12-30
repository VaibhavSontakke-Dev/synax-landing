"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ClipboardCheck, FileCheck2, FileText, FlaskConical, Layers, PackageCheck, Receipt, Scale, ScanLine, Thermometer, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** The same record for the two kinds of factory; "key" is the word group under ProductPage.precision. */
const TRAILS: { id: "precision" | "rubber"; key: string; trace: string; icons: LucideIcon[] }[] = [
  { id: "precision", key: "passport", trace: "passportTrace", icons: [FileText, PackageCheck, Layers, Wrench, ScanLine, FileCheck2, Receipt] },
  { id: "rubber", key: "passportRubber", trace: "passportTraceRubber", icons: [FileText, FlaskConical, Scale, Thermometer, ClipboardCheck, ScanLine, Receipt] },
];
const STEPS = 7;

/**
 * The seven-step part passport under the hero, for a machined or a moulded part. A highlight walks through the steps; pointing at a step holds it
 * there. It stays still for people who ask for less motion.
 */
export function ErpPassport() {
  const t = useTranslations("ProductPage.precision");
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const [kind, setKind] = useState(0);
  const trail = TRAILS[kind];
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => (n + 1) % STEPS), 1800);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="mt-12 rounded-3xl border border-slate-200 bg-surface p-4 shadow-md sm:p-6 lg:mt-[clamp(1.25rem,4vh,3rem)] lg:py-[clamp(0.75rem,2.2vh,1.5rem)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <p className="text-sm font-bold text-slate-900">{t("passportHead")}</p>
        <div className="flex gap-1.5" role="group" aria-label={t("passportKinds")}>
          {TRAILS.map(({ id }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === kind}
              onClick={() => {
                setKind(i);
                setStep(0);
              }}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === kind ? "border-brand-solid bg-brand-solid text-white" : "border-slate-200 text-slate-600 hover:border-orange-300"}`}
            >
              {t(`passportKind.${id}`)}
            </button>
          ))}
        </div>
        <p>{t(trail.trace)}</p>
      </div>
      <div className="relative">
        <span aria-hidden="true" className="synax-prod-dash-x absolute top-[30px] right-[7.14%] left-[7.14%] hidden h-0.5 text-brand/40 lg:block" />
        <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7" onMouseLeave={() => setHeld(false)}>
          {trail.icons.map((Icon, i) => {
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
                <p className="mt-2 text-[13px] font-bold text-slate-900">{t(`${trail.key}.p${i + 1}.title`)}</p>
                <p className="mt-0.5 text-xs text-slate-600">{t(`${trail.key}.p${i + 1}.note`)}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
