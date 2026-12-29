"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";

const STAGE_WIDTHS = ["100%", "88%", "76%", "64%", "52%", "40%"];
const LAST = STAGE_WIDTHS.length - 1;

/**
 * The narrowing hiring funnel. A fill runs through it stage by stage, ticking the ones passed, then starts again.
 * It waits while the mouse rests on it. Words are "ProductPage.staffing.pipeline.s<n>".
 */
export function StaffingPipeline() {
  const t = useTranslations("ProductPage.staffing.pipeline");
  // -1: all empty; 0–5: that stage is filling; 6: all done, held for a beat.
  const [step, setStep] = useState(-1);
  const [reading, setReading] = useState(false);
  useEffect(() => {
    if (reading) return;
    const id = window.setTimeout(() => setStep((n) => (n > LAST ? -1 : n + 1)), step > LAST ? 2000 : step < 0 ? 500 : 1300);
    return () => window.clearTimeout(id);
  }, [step, reading]);

  return (
    <ol className="mx-auto max-w-4xl space-y-3" onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)} onPointerLeave={() => setReading(false)}>
      {STAGE_WIDTHS.map((width, i) => {
        const current = i === step;
        const done = i < step;
        return (
          <li key={i} className="grid items-center gap-2 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-5">
            <div
              className={`relative flex min-w-max items-center gap-3 overflow-hidden rounded-xl border px-4 py-3 transition-all duration-500 ${current ? "border-orange-500 shadow-md" : "border-orange-200"}`}
              style={{ width, backgroundColor: `rgba(249, 115, 22, ${0.07 - i * 0.008})` }}
            >
              <span
                className="absolute inset-y-0 left-0 bg-orange-500/20 transition-[width] ease-linear"
                style={{ width: current || done ? "100%" : "0%", transitionDuration: current ? "1200ms" : "300ms" }}
                aria-hidden="true"
              />
              <span
                className={`relative flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white transition-all duration-300 ${done ? "bg-emerald-600" : "bg-brand-solid"} ${current ? "scale-125" : ""}`}
              >
                {done ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : i + 1}
              </span>
              <p className="relative text-sm font-bold text-slate-900">{t(`s${i + 1}.title`)}</p>
            </div>
            <p className={`text-[13px] leading-relaxed transition-colors ${current ? "font-semibold text-slate-900" : "text-slate-600"}`}>{t(`s${i + 1}.copy`)}</p>
          </li>
        );
      })}
    </ol>
  );
}
