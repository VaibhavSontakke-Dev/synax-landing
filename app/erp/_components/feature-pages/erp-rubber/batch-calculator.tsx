"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";
import { RECIPE } from "./recipe";

/** The visitor changes the batch size and sees what each ingredient needs. */
export function BatchCalculator() {
  const t = useTranslations("FeaturePage.rubber.try");
  const names = useTranslations("FeaturePage.rubber.screen");
  const [kg, setKg] = useState(240);

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <label className="mt-3 block rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
        {t("quantity", { n: kg })}
        <input type="range" min={20} max={500} step={10} value={kg} onChange={(e) => setKg(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
      </label>
      <ul className="mt-3 space-y-1.5" aria-live="polite">
        {RECIPE.map((r, i) => (
          <li key={i} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            <span className="font-semibold text-slate-700">
              {names(`i${i + 1}`)} · {r.share}%
            </span>
            <span className="font-extrabold text-slate-900 tabular-nums">{((kg * r.share) / 100).toFixed(1)} kg</span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
