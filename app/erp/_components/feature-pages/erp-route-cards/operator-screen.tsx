"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, ClipboardCheck, Play, QrCode, ScanLine, Send } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

/** An operator's six moments at the machine, in order, as on the ERP's shop-floor terminal. */
const STEPS: LucideIcon[] = [BadgeCheck, QrCode, ClipboardCheck, ScanLine, Play, Send];

/**
 * The screen at the machine: the visitor steps through one job and sees what the operator is shown each time. It moves on
 * by itself until touched. Words: "FeaturePage.routeCards.terminal". Sample data.
 */
export function OperatorScreen() {
  const t = useTranslations("FeaturePage.routeCards.terminal");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % STEPS.length), 3500);
    return () => window.clearTimeout(id);
  }, [held, active]);
  const n = active + 1;
  const Icon = STEPS[active];
  const pick = (i: number) => {
    setActive(i);
    setHeld(true);
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <ol className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {STEPS.map((StepIcon, i) => (
          <li key={i}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => pick(i)}
              className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${i === active ? "border-brand-solid bg-brand-solid text-white shadow-lg lg:translate-x-1.5" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
            >
              <StepIcon className="size-5 shrink-0" aria-hidden="true" />
              {t(`s${i + 1}.name`)}
            </button>
          </li>
        ))}
      </ol>

      {/* The terminal: a dark bezel round the screen. */}
      <figure className="rounded-[2rem] border-8 border-[#334155] bg-surface p-4 shadow-2xl sm:p-6" aria-live="polite">
        <p className="flex justify-between gap-3 border-b border-slate-200 pb-3 text-xs font-bold text-slate-500">
          <span>{t("machine")}</span>
          <span>{t("card")}</span>
        </p>
        <div className="flex min-h-[15rem] flex-col items-center justify-center py-4 text-center">
          <span className="flex size-16 items-center justify-center rounded-full border-2 border-orange-300 bg-orange-50 text-brand">
            <Icon className="size-8" aria-hidden="true" />
          </span>
          <p className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">{t(`s${n}.title`)}</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {[1, 2, 3, 4].map((k) => (
              <li key={k} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-slate-900">
                {t(`s${n}.c${k}`)}
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">{t(`s${n}.why`)}</p>
        </div>
        <figcaption className="text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
      </figure>
    </div>
  );
}
