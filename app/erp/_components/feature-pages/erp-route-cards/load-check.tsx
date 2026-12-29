"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const SHIFT = 480;

/** The visitor loads one machine for a shift and sees the load turn amber from 85 % and red above 100 %. */
export function LoadCheck() {
  const t = useTranslations("FeaturePage.routeCards.try");
  const [minutes, setMinutes] = useState(360);
  const load = Math.round((minutes / SHIFT) * 100);
  const state = load > 100 ? "over" : load >= 85 ? "full" : "room";
  const bar = { over: "bg-red-600", full: "bg-orange-500", room: "bg-emerald-600" }[state];

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title", { n: SHIFT })}
      </p>
      <label className="mt-3 block rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
        {t("planned", { n: minutes })}
        <input type="range" min={0} max={600} step={24} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
      </label>
      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3" aria-live="polite">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-2xl font-extrabold text-slate-900 tabular-nums">{load}%</span>
          <span className="text-right text-xs font-bold text-slate-700">{t(state)}</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
          <div className={`h-full rounded-full transition-all duration-300 ${bar}`} style={{ width: `${Math.min(load, 100)}%` }} />
        </div>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
