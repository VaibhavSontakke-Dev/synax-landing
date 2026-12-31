"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Department } from "./department";

const DESKS = ["sales", "purchase", "stores"] as const;

/** Sales, Purchase and Stores as three tabs of one section, so the page does not repeat the same layout three times. */
export function Desks() {
  const t = useTranslations("FeaturePage.sales");
  const [desk, setDesk] = useState<(typeof DESKS)[number]>("sales");

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        {DESKS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === desk}
            onClick={() => setDesk(id)}
            className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 ${id === desk ? "border-brand-solid bg-brand-solid text-white shadow-md" : "border-slate-200 bg-surface text-slate-900 hover:border-orange-300"}`}
          >
            <span className="block text-base font-extrabold">{t(`jump.${id}`)}</span>
            <span className="mt-1 block text-xs leading-relaxed opacity-80">{t(`${id}.title`)}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 mb-4 text-sm leading-relaxed text-slate-600">{t(`${desk}.lead`)}</p>
      <Department key={desk} id={desk} />
    </div>
  );
}
