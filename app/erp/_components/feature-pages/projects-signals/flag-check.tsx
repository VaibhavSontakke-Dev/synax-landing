"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** One project's dates, hours and pace, and the flags they raise. The pace colours are the ERP's: 95% and 85%. */
export function FlagCheck() {
  const t = useTranslations("FeaturePage.projectSignals.try");
  const [days, setDays] = useState(20);
  const [missing, setMissing] = useState(3);
  const [pace, setPace] = useState(82);
  const tone = pace >= 95 ? "green" : pace >= 85 ? "amber" : "red";
  const flags = [days < 0 ? t("past") : days <= 30 ? t("ending") : "", missing > 0 ? t("missing") : ""].filter(Boolean);
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";
  const slider = (label: string, v: number, min: number, max: number, set: (n: number) => void) => (
    <label className={box}>
      {label}
      <input type="range" min={min} max={max} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
    </label>
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {slider(days < 0 ? t("overdue", { n: -days }) : t("days", { n: days }), days, -30, 90, setDays)}
        {slider(t("hours", { n: missing }), missing, 0, 10, setMissing)}
        {slider(t("pace", { n: pace }), pace, 50, 110, setPace)}
      </div>
      <p className={`mt-3 rounded-xl border p-3 text-center text-sm font-bold text-slate-900 ${flags.length || tone !== "green" ? "border-orange-200 bg-orange-50" : "border-emerald-200 bg-emerald-50"}`} aria-live="polite">
        {t("result", { flags: flags.length ? flags.join(", ") : t("none"), colour: t(tone) })}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
