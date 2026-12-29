"use client";

import { useEffect, useState } from "react";
import { Check, CircleAlert, CircleCheck, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";

/** A breakdown's work order: raised, started, completed, then verified and closed. */
const LAST = 3;

/**
 * The hero picture of Maintenance & reports: one breakdown work order, moved along with the same buttons as the ERP.
 * The machine stays red until the order is verified and closed. It plays until touched. Sample data.
 */
export function WorkOrder() {
  const t = useTranslations("FeaturePage.maintenance.order");
  const [step, setStep] = useState(1);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => (n + 1) % (LAST + 1)), 2200);
    return () => window.clearInterval(id);
  }, [held]);
  const go = (to: number) => {
    setHeld(true);
    setStep(to);
  };
  const done = step === LAST;
  const Light = done ? CircleCheck : CircleAlert;
  const button = "cursor-pointer rounded-xl px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <ol className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <li key={i} className={`rounded-full border px-2 py-1 text-center text-[11px] font-bold sm:text-xs ${i < step || done ? "border-emerald-600 bg-emerald-50 text-slate-900" : i === step ? "border-orange-500 bg-orange-50 text-slate-900" : "border-slate-200 text-slate-500"}`} aria-current={i === step ? "step" : undefined}>
            {t(`s${i + 1}`)}
          </li>
        ))}
      </ol>
      <div className="mt-3 grid gap-3 sm:grid-cols-[13rem_1fr]">
        <div className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-colors duration-500 ${done ? "border-emerald-600 bg-emerald-50" : "border-red-300 bg-red-50"}`} aria-live="polite">
          <Light className={`size-10 ${done ? "text-emerald-600" : "text-red-600"}`} aria-hidden="true" />
          <p className="mt-1 text-base font-extrabold text-slate-900">VMC M-03</p>
          <p className={`text-xs font-bold ${done ? "text-slate-700" : "text-red-700"}`}>{done ? t("up") : t("down")}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="flex flex-wrap justify-between gap-2 text-sm font-extrabold text-slate-900">
            <span className="flex items-center gap-2">
              <Wrench className="size-4 text-brand" aria-hidden="true" /> {t("problem")}
            </span>
            <span className="text-xs font-semibold text-slate-600">{t("type")}</span>
          </p>
          <ul className="mt-2 space-y-1 text-xs font-semibold">
            {[1, 2, 3].map((n) => {
              const got = step >= 2;
              return (
                <li key={n} className={`flex items-center gap-2 ${got ? "text-slate-900" : "text-slate-500"}`}>
                  <Check className={`size-3.5 shrink-0 ${got ? "text-emerald-600" : "opacity-20"}`} strokeWidth={3} aria-hidden="true" />
                  {t(`c${n}`)}
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => go(done ? 0 : step + 1)} className={`${button} bg-brand-solid text-white hover:bg-brand-solid-hover`}>
              {t(`b${step + 1}`)}
            </button>
            {step === 2 ? (
              <button type="button" onClick={() => go(1)} className={`${button} border border-slate-300 bg-surface text-slate-900`}>
                {t("reject")}
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
