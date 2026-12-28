"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/** Sample new joiners and the month their probation ends. */
const JOINERS = [
  { who: "RK", ends: 3 },
  { who: "SP", ends: 6 },
  { who: "AM", ends: 9 },
];

/** The visitor moves time on and sees whose probation is running, due for review or overdue. */
export function ProbationClock() {
  const t = useTranslations("FeaturePage.joining.try");
  const [month, setMonth] = useState(3);
  const [reviewed, setReviewed] = useState<string[]>([]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <label className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold text-slate-900">
        <span>{t("title")}</span>
        <span className="text-brand">{t("month", { n: month })}</span>
        <input type="range" min={1} max={10} value={month} onChange={(e) => setMonth(Number(e.target.value))} className="w-full cursor-pointer accent-orange-500" />
      </label>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {JOINERS.map((j) => {
          const state = reviewed.includes(j.who) ? "done" : month > j.ends ? "overdue" : month === j.ends ? "due" : "active";
          const look = { done: "border-emerald-200 bg-emerald-50", overdue: "border-red-200 bg-red-50", due: "border-orange-200 bg-orange-50", active: "border-slate-200 bg-slate-50" }[state];
          return (
            <li key={j.who} className={`rounded-xl border p-3 transition-colors ${look}`}>
              <p className="flex justify-between text-sm font-bold text-slate-900">
                {j.who} <span className="text-xs font-semibold text-slate-500">{t("ends", { n: j.ends })}</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{t(state)}</p>
              {state === "due" || state === "overdue" ? (
                <button type="button" onClick={() => setReviewed([...reviewed, j.who])} className="mt-2 cursor-pointer rounded-lg bg-brand-solid px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-solid-hover">
                  {t("review")}
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex justify-between gap-3">
        <button type="button" onClick={() => setReviewed([])} className="cursor-pointer text-xs font-bold text-brand hover:underline">
          {t("reset")}
        </button>
        <span className="text-[11px] text-slate-500">{t("sample")}</span>
      </div>
    </div>
  );
}
