"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const PROBLEMS = [1, 2, 3, 4];

/**
 * The owner's four questions on the left, and on the right the screen that answers the chosen one. It moves on by
 * itself until someone picks a question.
 */
export function ProblemSwitcher({ namespace, views }: { /** "FeaturePage.<key>" */ namespace: string; /** One sample screen per question. */ views: React.ReactNode[] }) {
  const t = useTranslations(`${namespace}.problems`);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % PROBLEMS.length), 4000);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      <ul className="space-y-3">
        {PROBLEMS.map((n, i) => {
          const on = i === active;
          return (
            <li key={n}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i);
                  setHeld(true);
                }}
                className={`w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${on ? "border-orange-200 border-l-accent-strong bg-orange-50 lg:translate-x-1.5" : "border-slate-200 border-l-slate-200 bg-surface"}`}
              >
                <span className="block text-[15px] font-bold text-slate-900">{t(`q${n}`)}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{t(`a${n}`)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {views[active]}
    </div>
  );
}
