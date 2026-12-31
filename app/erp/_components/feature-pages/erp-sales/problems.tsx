"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";

type Problem = { who: string; ask: string; without: string; with: string; value: string };

/** Five everyday situations: pick one to see it without and with the ERP. */
export function Problems() {
  const t = useTranslations("FeaturePage.sales.problems");
  const items = t.raw("items") as Problem[];
  const [at, setAt] = useState(0);
  const p = items[at];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={item.ask}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`w-full cursor-pointer rounded-xl border border-l-4 p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-300 border-l-orange-500 bg-sky-50 shadow-md" : "border-slate-200 bg-surface hover:border-orange-300"}`}
            >
              <span className="block text-xs font-bold text-slate-500">{item.who}</span>
              <span className="block text-[15px] font-bold text-slate-900">{item.ask}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="space-y-3" aria-live="polite">
        <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5">
          <p className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
            <X className="size-4" aria-hidden="true" /> {t("without")}
          </p>
          <p className="mt-2 text-base leading-relaxed text-slate-700">{p.without}</p>
        </div>
        <div className="rounded-2xl bg-[#0f1b33] p-5">
          <p className="flex items-center gap-2 text-xs font-bold text-orange-300 uppercase">
            <Check className="size-4" aria-hidden="true" /> {t("with")}
          </p>
          <p className="mt-2 text-base leading-relaxed font-semibold text-white">{p.with}</p>
          <p className="mt-4 border-t border-white/15 pt-3 text-sm text-white/80">
            <b className="text-white">{t("value")}</b> {p.value}
          </p>
        </div>
      </div>
    </div>
  );
}
