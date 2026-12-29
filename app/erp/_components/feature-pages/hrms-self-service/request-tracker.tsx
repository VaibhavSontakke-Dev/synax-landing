"use client";

import { useState } from "react";
import { Check, MousePointerClick, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

const KINDS = [1, 2, 3];
const STEPS = [1, 2, 3];

/** The visitor raises a sample request and moves it along, seeing the status the employee would see. */
export function RequestTracker() {
  const t = useTranslations("FeaturePage.selfService.try");
  const [kind, setKind] = useState<number>();
  const [step, setStep] = useState(0);
  const button = "cursor-pointer rounded-lg px-4 py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
              setStep(1);
            }}
            className={`${button} border ${kind === k ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700 hover:bg-sky-50"}`}
          >
            {t(`k${k}`)}
          </button>
        ))}
      </div>
      <ol className="mt-3 grid gap-3 sm:grid-cols-3">
        {STEPS.map((n) => (
          <li key={n} className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-colors ${step >= n ? "border-emerald-200 bg-emerald-50 text-slate-900" : "border-slate-200 bg-slate-50 text-slate-500"}`}>
            <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${step >= n ? "bg-emerald-600 text-white dark:text-[#0b1220]" : "border border-slate-300"}`}>
              {step >= n ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : n}
            </span>
            {t(`s${n}`)}
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p className="text-sm font-bold text-slate-900" aria-live="polite">{t(`m${step}`)}</p>
        {step > 0 && step < STEPS.length ? (
          <button type="button" onClick={() => setStep(step + 1)} className={`${button} bg-brand-solid text-white hover:bg-brand-solid-hover`}>
            {t("next")}
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setKind(undefined);
            setStep(0);
          }}
          className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand hover:underline"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" /> {t("reset")}
        </button>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
