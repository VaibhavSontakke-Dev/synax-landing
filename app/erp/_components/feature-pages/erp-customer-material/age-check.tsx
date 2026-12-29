"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const CHALLAN = 100;

/** The visitor sets how much of a challan went back and how old it is, and sees what is pending and whether it is late. */
export function AgeCheck() {
  const t = useTranslations("FeaturePage.customerMaterial.try");
  const [back, setBack] = useState(60);
  const [days, setDays] = useState(105);
  const pending = CHALLAN - back;
  const state = pending === 0 ? "closed" : days > 90 ? "late" : "open";
  const tone = { closed: "border-emerald-600 bg-emerald-50 text-slate-900", open: "border-slate-200 bg-slate-50 text-slate-900", late: "border-red-300 bg-red-50 text-red-700" }[state];
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title", { n: CHALLAN })}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("back", { n: back })}
          <input type="range" min={0} max={CHALLAN} step={5} value={back} onChange={(e) => setBack(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("days", { n: days })}
          <input type="range" min={0} max={200} step={5} value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <div className={`mt-3 flex items-center justify-between gap-3 rounded-xl border p-3 ${tone}`} aria-live="polite">
        <p className="text-2xl font-extrabold tabular-nums">{t("pending", { n: pending })}</p>
        <p className="text-right text-xs font-bold">{t(state)}</p>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
