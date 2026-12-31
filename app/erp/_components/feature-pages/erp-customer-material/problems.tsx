"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Problem = { title: string; today: string; impact: string; synax: string };

/** Six situations: pick one and read it from the problem, to what it costs, to what Synax does. */
export function Problems({ root = "FeaturePage.customerMaterial" }: { root?: string }) {
  const t = useTranslations(`${root}.problems`);
  const items = t.raw("items") as Problem[];
  const [at, setAt] = useState(0);
  const p = items[at];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <ul className="space-y-2">
        {items.map((x, i) => (
          <li key={x.title}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`w-full cursor-pointer rounded-xl border border-l-4 p-3.5 text-left text-[15px] font-bold transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 bg-orange-50 text-slate-900" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
            >
              {x.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="rounded-3xl bg-[#0f1b33] p-6" aria-live="polite">
        {(["today", "impact", "synax"] as const).map((k) => (
          <div key={k} className={k === "synax" ? "mt-5 rounded-2xl bg-white/10 p-4" : "mb-5"}>
            <p className="text-xs font-bold tracking-wide text-orange-300 uppercase">{t(`parts.${k}`)}</p>
            <p className="mt-1.5 text-base leading-relaxed text-white">{p[k]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
