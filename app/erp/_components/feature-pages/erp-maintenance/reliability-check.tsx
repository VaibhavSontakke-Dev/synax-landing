"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** Thirty days, in hours. */
const PERIOD = 720;

/** The visitor sets the breakdowns of a month and sees repair time, time between failures and availability. */
export function ReliabilityCheck() {
  const t = useTranslations("FeaturePage.maintenance.try");
  const [count, setCount] = useState(3);
  const [hours, setHours] = useState(12);
  const results = [
    { key: "mttr", value: `${Math.round((hours * 60) / count)} min` },
    { key: "mtbf", value: `${Math.round((PERIOD - hours) / count)} h` },
    { key: "avail", value: `${(((PERIOD - hours) / PERIOD) * 100).toFixed(1)}%` },
  ];
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("count", { n: count })}
          <input type="range" min={1} max={12} value={count} onChange={(e) => setCount(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("hours", { n: hours })}
          <input type="range" min={1} max={72} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-3 text-center" aria-live="polite">
        {results.map((r) => (
          <div key={r.key} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <dd className="text-xl font-extrabold text-slate-900 tabular-nums sm:text-2xl">{r.value}</dd>
            <dt className="text-xs font-semibold text-slate-600">{t(r.key)}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
