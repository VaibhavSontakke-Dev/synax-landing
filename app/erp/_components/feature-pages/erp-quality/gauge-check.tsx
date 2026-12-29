"use client";

import { useState } from "react";
import { MousePointerClick, ShieldCheck, ShieldX } from "lucide-react";
import { useTranslations } from "next-intl";

/** The visitor ages a gauge's calibration; once it has lapsed, the job that needs it cannot start. */
export function GaugeCheck() {
  const t = useTranslations("FeaturePage.quality.try");
  const [days, setDays] = useState(20);
  const ok = days >= 0;
  const Icon = ok ? ShieldCheck : ShieldX;

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <label className="mt-3 block rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
        {ok ? t("due", { n: days }) : t("over", { n: -days })}
        <input type="range" min={-30} max={60} step={1} value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
      </label>
      <div className={`mt-3 flex items-center gap-3 rounded-xl border p-3 ${ok ? "border-emerald-600 bg-emerald-50 text-slate-900" : "border-red-300 bg-red-50 text-red-700"}`} aria-live="polite">
        <Icon className="size-8 shrink-0" aria-hidden="true" />
        <p className="text-sm font-bold">{ok ? t("start") : t("blocked")}</p>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
