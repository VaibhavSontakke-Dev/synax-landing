"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** Sample counts per department (all, production, quality, stores), in the order of "dash.m<n>". */
const COUNTS = [
  [7, 4, 2, 1],
  [3, 2, 0, 1],
  [2, 1, 0, 1],
  [1, 1, 0, 0],
];
const BARS = ["bg-brand-solid", "bg-accent-strong", "bg-emerald-600", "bg-red-600"];
/** Sample leave mix in percent: casual, sick, earned. */
const MIX = [
  { share: 50, stroke: "stroke-orange-500", dot: "bg-orange-500" },
  { share: 20, stroke: "stroke-red-600", dot: "bg-red-600" },
  { share: 30, stroke: "stroke-emerald-600", dot: "bg-emerald-600" },
];

/**
 * The hero picture of HR reports: the owner's dashboard. The visitor picks a department and the pending work and
 * leave mix follow. It steps through the departments by itself until touched. Sample data.
 */
export function OwnerDashboard() {
  const t = useTranslations("FeaturePage.reports.dash");
  const [dept, setDept] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setDept((d) => (d + 1) % 4), 2500);
    return () => window.clearInterval(id);
  }, [held]);
  const most = Math.max(...COUNTS.map((c) => c[0]));

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="flex flex-wrap items-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            type="button"
            aria-pressed={dept === i}
            onClick={() => {
              setHeld(true);
              setDept(i);
            }}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${dept === i ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700 hover:bg-sky-50"}`}
          >
            {t(`f${i}`)}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[1.5fr_1fr]">
        <ul className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3">
          {COUNTS.map((counts, i) => (
            <li key={i}>
              <p className="flex items-baseline justify-between gap-3 text-xs font-semibold text-slate-700">
                {t(`m${i + 1}`)}
                <span className="text-xl font-extrabold tabular-nums text-slate-900">{counts[dept]}</span>
              </p>
              <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-slate-200">
                <span className={`block h-full rounded-full transition-all duration-700 ${BARS[i]}`} style={{ width: `${(counts[dept] / most) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-bold text-slate-900">{t("mix")}</p>
          <svg viewBox="0 0 36 36" className="my-2 size-28" aria-hidden="true">
            {MIX.map((m, i) => (
              <circle key={i} cx="18" cy="18" r="14" fill="none" strokeWidth="6" pathLength="100" strokeDasharray={`${m.share - 1} 100`} strokeDashoffset={-MIX.slice(0, i).reduce((s, x) => s + x.share, 0)} transform="rotate(-90 18 18)" className={m.stroke} />
            ))}
          </svg>
          <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-600">
            {MIX.map((m, i) => (
              <li key={i} className="flex items-center gap-1">
                <span className={`size-2.5 rounded-full ${m.dot}`} /> {t(`l${i + 1}`)} {m.share}%
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
