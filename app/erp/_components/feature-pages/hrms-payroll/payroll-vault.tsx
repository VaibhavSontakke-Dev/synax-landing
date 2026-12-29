"use client";

import { useEffect, useState } from "react";
import { Check, Lock, LockOpen, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

/** A sample salary run: initials and net amount. */
const ROWS = [
  ["RK", "₹ 28,400"],
  ["SP", "₹ 31,250"],
  ["AM", "₹ 26,900"],
  ["VN", "₹ 42,000"],
];
/** 0 locked, 1 open and waiting, 2–5 one approval more each. */
const DONE = 5;

/**
 * The hero picture of Payroll: a locked salary sheet. The visitor unlocks it, gives the approvals one by one and
 * watches the month lock. It plays by itself until touched. Sample data.
 */
export function PayrollVault() {
  const t = useTranslations("FeaturePage.payroll.vault");
  const [step, setStep] = useState(3);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => (n + 1) % (DONE + 1)), 1700);
    return () => window.clearInterval(id);
  }, [held]);

  const open = step > 0;
  const next = () => {
    setHeld(true);
    setStep((n) => (n === DONE ? 0 : n + 1));
  };

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="grid gap-4 sm:grid-cols-[1.15fr_1fr]">
        {/* The sheet: unreadable until unlocked */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
            {t("sheet")}
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${step === DONE ? "bg-emerald-600 text-white dark:text-[#0b1220]" : "bg-orange-50 text-accent-strong"}`}>
              {step === DONE ? t("locked") : t("open")}
            </span>
          </p>
          <ul className={`mt-2 space-y-1.5 transition-[filter] duration-500 ${open ? "" : "blur-sm select-none"}`} aria-hidden={!open}>
            {ROWS.map(([who, pay]) => (
              <li key={who} className="flex items-center justify-between rounded-lg border border-slate-200 bg-surface px-3 py-2 text-sm">
                <span className="font-bold text-slate-700">{who}</span>
                <span className="font-extrabold tabular-nums text-slate-900">{pay}</span>
              </li>
            ))}
          </ul>
          {!open ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface/60">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-solid text-white shadow-lg">
                <Lock className="size-5" aria-hidden="true" />
              </span>
              <p className="text-sm font-bold text-slate-900">{t("needCode")}</p>
            </div>
          ) : null}
        </div>

        {/* The approvals */}
        <div className="flex flex-col">
          <ol className="flex-1 space-y-1.5">
            {[1, 2, 3, 4].map((n) => {
              const given = step > n;
              const waiting = step === n;
              return (
                <li key={n} className={`flex items-center gap-3 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors duration-300 ${given ? "border-emerald-200 bg-emerald-50 text-slate-900" : waiting ? "border-orange-200 bg-orange-50 text-slate-900" : "border-slate-200 bg-surface text-slate-500"}`}>
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${given ? "bg-emerald-600 text-white dark:text-[#0b1220]" : waiting ? "bg-accent-strong text-white dark:text-[#0b1220] motion-safe:animate-pulse" : "border border-slate-300"}`}>
                    {given ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : n}
                  </span>
                  {t(`a${n}`)}
                </li>
              );
            })}
          </ol>
          <button type="button" onClick={next} className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-solid px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
            {step === 0 ? <LockOpen className="size-4" aria-hidden="true" /> : step === DONE ? <RotateCcw className="size-4" aria-hidden="true" /> : <Check className="size-4" aria-hidden="true" />}
            {step === 0 ? t("unlock") : step === DONE ? t("again") : t("approve", { n: step })}
          </button>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
