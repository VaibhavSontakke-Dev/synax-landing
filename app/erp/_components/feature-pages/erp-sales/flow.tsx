"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

type Step = { lane: number; name: string; does: string; gives: string };

/** Sales, Purchase and Stores as three lanes; the order moves across them, one hand-off at a time. */
export function Flow() {
  const t = useTranslations("FeaturePage.sales.flow");
  const lanes = t.raw("lanes") as string[];
  const steps = t.raw("steps") as Step[];
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setAt((n) => (n + 1) % steps.length), 3200);
    return () => window.clearTimeout(id);
  }, [held, at, steps.length]);
  const step = steps[at];

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl sm:p-6">
      <div className="space-y-3">
        {lanes.map((lane, l) => (
          <div key={lane} className="grid items-center gap-2 sm:grid-cols-[6rem_1fr]">
            <p className="text-sm font-extrabold text-slate-900">{lane}</p>
            {/* Every lane has one column per step, so left to right is the order of work. */}
            <ol className="flex flex-wrap gap-2 rounded-xl bg-slate-50 p-2 lg:grid lg:grid-cols-9">
              {steps.map((s, i) =>
                s.lane === l ? (
                  <li key={s.name} className="lg:row-start-1" style={{ gridColumnStart: i + 1 }}>
                    <button
                      type="button"
                      aria-pressed={i === at}
                      onClick={() => {
                        setAt(i);
                        setHeld(true);
                      }}
                      className={`h-full w-full cursor-pointer rounded-lg border px-2 py-2 text-xs font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "-translate-y-0.5 border-brand-solid bg-brand-solid text-white shadow-md" : i < at ? "border-orange-300 bg-sky-100 text-slate-900" : "border-slate-200 bg-surface text-slate-600"}`}
                    >
                      <span className="block text-[10px] opacity-70">{i + 1}</span>
                      {s.name}
                    </button>
                  </li>
                ) : null,
              )}
            </ol>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 rounded-2xl bg-[#0f1b33] p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center" aria-live="polite">
        <p className="text-sm leading-relaxed text-white">
          <b className="block text-xs text-orange-300 uppercase">
            {lanes[step.lane]} · {step.name}
          </b>
          {step.does}
        </p>
        <ArrowRight className="hidden size-5 text-orange-300 sm:block" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-white">
          <b className="block text-xs text-orange-300 uppercase">{t("passes")}</b>
          {step.gives}
        </p>
      </div>
    </div>
  );
}
