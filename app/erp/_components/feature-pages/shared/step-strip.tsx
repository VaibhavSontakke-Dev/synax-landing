"use client";

import { useEffect, useState } from "react";

/**
 * A feature's steps as one connected line. The highlight walks along it, and pointing at or tapping a step
 * holds it and shows what happens there.
 */
export function StepStrip({ label, steps }: { label: string; steps: { title: string; copy: string }[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % steps.length), 2400);
    return () => window.clearInterval(id);
  }, [held, steps.length]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-surface p-4 shadow-md" onMouseLeave={() => setHeld(false)}>
      <p className="text-sm font-bold text-slate-900">{label}</p>
      <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map((step, i) => {
          const on = i === active;
          const show = () => {
            setActive(i);
            setHeld(true);
          };
          return (
            <li key={step.title} className="flex">
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={show}
                onFocus={show}
                onClick={show}
                className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl border p-2.5 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${on ? "border-orange-200 bg-orange-50" : "border-transparent"}`}
              >
                <span className="relative flex w-full justify-center">
                  {/* The line to the next step, filled once the highlight has passed it */}
                  {i < steps.length - 1 ? (
                    <span className={`absolute top-1/2 left-[calc(50%+1.25rem)] hidden h-0.5 w-[calc(100%-1.5rem)] lg:block ${i < active ? "bg-brand-solid" : "bg-slate-200"}`} aria-hidden="true" />
                  ) : null}
                  <span className={`flex size-9 items-center justify-center rounded-full text-sm font-bold transition-colors ${i <= active ? "bg-brand-solid text-white" : "border border-slate-300 bg-surface text-slate-600"}`}>
                    {i + 1}
                  </span>
                </span>
                <span className="text-xs font-bold text-slate-900">{step.title}</span>
                <span className={`text-[11px] leading-snug text-slate-600 ${on ? "" : "lg:hidden"}`}>{step.copy}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
