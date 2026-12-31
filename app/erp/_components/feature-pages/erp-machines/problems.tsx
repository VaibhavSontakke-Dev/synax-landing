"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Problem = { q: string; today: string; shows: string; does: string };

/** Six questions asked at the end of a shift; the one picked is answered underneath. */
export function Problems() {
  const t = useTranslations("FeaturePage.machines.problems");
  const items = t.raw("items") as Problem[];
  const [at, setAt] = useState(0);
  const p = items[at];

  return (
    <div>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x, i) => (
          <li key={x.q}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex h-full w-full cursor-pointer items-start gap-3 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-500 ${i === at ? "bg-[#0f1b33] text-white" : "bg-surface text-slate-900 hover:bg-orange-50"}`}
            >
              <span className={`text-sm font-extrabold tabular-nums ${i === at ? "text-orange-300" : "text-accent-strong"}`}>0{i + 1}</span>
              <span className="text-[15px] leading-snug font-bold">{x.q}</span>
            </button>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-4 md:grid-cols-3" aria-live="polite">
        {(["today", "shows", "does"] as const).map((k) => (
          <div key={k} className={`border-t-4 pt-3 ${k === "today" ? "border-slate-300" : "border-orange-500"}`}>
            <dt className={`text-xs font-bold uppercase ${k === "today" ? "text-slate-500" : "text-accent-strong"}`}>{t(k)}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-slate-700">{p[k]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
