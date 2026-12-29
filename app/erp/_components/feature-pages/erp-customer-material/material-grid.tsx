"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** Where the 100 pieces of one challan are, day by day: [still with us, on the floor, sent back, rejected, scrap]. */
const DAYS = [
  [100, 0, 0, 0, 0],
  [60, 40, 0, 0, 0],
  [40, 35, 20, 3, 2],
  [15, 25, 52, 5, 3],
  [0, 0, 92, 5, 3],
];
const BUCKETS = ["bg-sky-500", "bg-orange-400", "bg-emerald-600", "bg-red-600", "bg-slate-500"];

/**
 * The hero picture of Customer material: every square is one piece the customer sent. As the job moves, the squares
 * change colour, and they always add up to 100. It plays until touched. Sample data.
 */
export function MaterialGrid() {
  const t = useTranslations("FeaturePage.customerMaterial.grid");
  const [stage, setStage] = useState(2);
  const [pick, setPick] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStage((n) => (n + 1) % DAYS.length), 2200);
    return () => window.clearInterval(id);
  }, [held]);
  const counts = DAYS[stage];
  const pieces = counts.flatMap((n, bucket) => Array<number>(n).fill(bucket));

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold text-slate-900">{t("title")}</p>
        <ol className="flex flex-wrap gap-1.5">
          {DAYS.map((_, i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={stage === i}
                onClick={() => {
                  setHeld(true);
                  setStage(i);
                }}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${stage === i ? "bg-brand-solid text-white" : "border border-slate-300 text-slate-600"}`}
              >
                {t(`s${i + 1}`)}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_15rem]">
        <div className="grid grid-cols-20 content-center gap-1 rounded-2xl bg-slate-50 p-3" role="img" aria-label={t("alt")}>
          {pieces.map((bucket, i) => (
            <span key={i} className={`aspect-square rounded-sm transition-all duration-500 ${BUCKETS[bucket]} ${pick === null || pick === bucket ? "" : "opacity-15"}`} />
          ))}
        </div>
        <ul className="space-y-1" aria-live="polite">
          {counts.map((n, i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={pick === i}
                onClick={() => {
                  setHeld(true);
                  setPick(pick === i ? null : i);
                }}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1 text-xs font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-orange-500 ${pick === i ? "border-orange-500 bg-orange-50" : "border-slate-200"}`}
              >
                <span className={`size-3 shrink-0 rounded-sm ${BUCKETS[i]}`} aria-hidden="true" />
                <span className="mr-auto">{t(`b${i + 1}`)}</span>
                <span className="text-sm font-extrabold tabular-nums">{n}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
