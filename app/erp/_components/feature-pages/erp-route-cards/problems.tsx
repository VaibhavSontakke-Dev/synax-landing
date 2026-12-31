"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Problem = { title: string; paper: string; card: string };

/** One switch turns every shop-floor problem from how paper handles it to how a route card does. */
export function Problems() {
  const t = useTranslations("FeaturePage.routeCards.problems");
  const [card, setCard] = useState(false);

  return (
    <div>
      <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
        {[false, true].map((v) => (
          <button
            key={String(v)}
            type="button"
            aria-pressed={card === v}
            onClick={() => setCard(v)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 ${card === v ? (v ? "bg-brand-solid text-white shadow" : "bg-surface text-slate-900 shadow") : "text-slate-600"}`}
          >
            {t(v ? "onCard" : "onPaper")}
          </button>
        ))}
      </div>
      <ol className="mt-6 border-t border-slate-200" aria-live="polite">
        {(t.raw("items") as Problem[]).map((p, i) => (
          <li key={p.title} className="grid gap-2 border-b border-slate-200 py-4 md:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center">
            <span className={`text-2xl font-extrabold tabular-nums transition-colors ${card ? "text-brand" : "text-slate-400"}`} aria-hidden="true">
              0{i + 1}
            </span>
            <h3 className="text-base font-extrabold text-slate-900">{p.title}</h3>
            <p className={`border-l-4 py-1 pl-4 text-[15px] leading-relaxed transition-colors duration-300 ${card ? "border-orange-500 font-semibold text-slate-900" : "border-slate-300 text-slate-600"}`}>
              {card ? p.card : p.paper}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
