"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";

const CHECKS = 3;
const OPS = 4;
const END = CHECKS + OPS;

/**
 * The hero picture of Route cards: one paper route card. It stays on hold until the three order checks are ticked,
 * then it is stamped released and the job moves through its operations. It plays until touched. Sample data.
 */
export function TravelCard() {
  const t = useTranslations("FeaturePage.routeCards.card");
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Once the visitor has ticked the checks, the job still runs on to the end by itself.
    const id = window.setInterval(() => setStep((n) => (held ? (n >= CHECKS && n < END ? n + 1 : n) : (n + 1) % (END + 2))), 1300);
    return () => window.clearInterval(id);
  }, [held]);
  const released = step >= CHECKS;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-slate-300 pb-2">
        <p className="text-base font-extrabold text-slate-900">{t("title")}</p>
        <p className="text-xs font-semibold text-slate-600">{t("sub")}</p>
        <p className={`-rotate-3 rounded-md border-2 px-3 py-0.5 text-sm font-extrabold tracking-widest uppercase ${released ? "border-emerald-600 text-emerald-600" : "border-red-600 text-red-700"}`} aria-live="polite">
          {released ? t("released") : t("hold")}
        </p>
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[15rem_1fr]">
        <ul className="space-y-1.5">
          {[0, 1, 2].map((i) => {
            const ok = step > i;
            return (
              <li key={i}>
                <button
                  type="button"
                  aria-pressed={ok}
                  onClick={() => {
                    setHeld(true);
                    setStep(ok ? i : i + 1);
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border p-2 text-left text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${ok ? "border-emerald-200 bg-emerald-50 text-slate-900" : "border-red-300 bg-red-50 text-red-700"}`}
                >
                  {ok ? <Check className="size-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" /> : <X className="size-4 shrink-0" strokeWidth={3} aria-hidden="true" />}
                  {t(`c${i + 1}`)}
                </button>
              </li>
            );
          })}
        </ul>
        <ol className="grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((i) => {
            const done = step > CHECKS + i;
            const now = step === CHECKS + i;
            return (
              <li key={i} className={`flex flex-col items-center justify-center gap-1 rounded-xl border-2 p-2 text-center transition-colors duration-500 ${done ? "border-emerald-600 bg-emerald-50" : now ? "border-orange-500 bg-orange-50" : "border-slate-200 bg-slate-50"}`}>
                <span className="text-[11px] font-bold text-slate-500">{(i + 1) * 10}</span>
                <span className="text-xs font-extrabold text-slate-900 sm:text-sm">{t(`o${i + 1}`)}</span>
                <span className="text-[11px] text-slate-600">{t(`m${i + 1}`)}</span>
                <span className={`text-lg font-extrabold tabular-nums ${done ? "text-emerald-600" : now ? "text-accent-strong" : "text-slate-500"}`}>{done ? 50 : now ? 24 : 0}/50</span>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
