"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** The visitor sets an overtime rule and sees what a sample evening is worth under it. */
export function OvertimeRule() {
  const t = useTranslations("FeaturePage.shifts.try");
  const [worked, setWorked] = useState(90);
  const [minimum, setMinimum] = useState(30);
  const [times, setTimes] = useState(2);
  const counted = worked >= minimum ? worked : 0;
  const slider = "mt-3 w-full cursor-pointer accent-orange-500";
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className={box}>
          {t("worked", { n: worked })}
          <input type="range" min={0} max={180} step={15} value={worked} onChange={(e) => setWorked(Number(e.target.value))} className={slider} />
        </label>
        <label className={box}>
          {t("minimum", { n: minimum })}
          <input type="range" min={0} max={60} step={15} value={minimum} onChange={(e) => setMinimum(Number(e.target.value))} className={slider} />
        </label>
        <label className={box}>
          {t("times", { n: times })}
          <input type="range" min={1} max={3} step={0.5} value={times} onChange={(e) => setTimes(Number(e.target.value))} className={slider} />
        </label>
      </div>
      <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-bold text-slate-900" aria-live="polite">
        {counted ? t("counts", { minutes: counted, paid: counted * times }) : t("none")}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
