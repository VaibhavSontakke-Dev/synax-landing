"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";
import { BAND_STYLE, PROJECTS, band, percent } from "./health";

/** The ERP's what-if thresholds: move "Review from" and "Act now from" and every project is banded again. */
export function Thresholds() {
  const t = useTranslations("FeaturePage.costMargin.try");
  const tb = useTranslations("FeaturePage.costMargin.board");
  const [review, setReview] = useState(30);
  const [act, setAct] = useState(40);
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("review", { n: review })}
          <input type="range" min={10} max={80} step={5} value={review} onChange={(e) => setReview(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("act", { n: act })}
          <input type="range" min={10} max={80} step={5} value={act} onChange={(e) => setAct(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <div aria-live="polite">
        {review > act ? (
          <p className="mt-3 rounded-xl border border-orange-200 bg-orange-50 p-3 text-center text-sm font-bold text-slate-900">{t("order")}</p>
        ) : (
          <ul className="mt-3 grid gap-2 sm:grid-cols-4">
            {PROJECTS.map((p) => {
              const spend = p.team[0] + p.team[1];
              const b = band(spend, p.billing, review, act);
              return (
                <li key={p.id} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center text-xs font-bold text-slate-900">
                  <span className="block">{tb(p.id)}</span>
                  <span className="my-1 block tabular-nums">{percent(spend, p.billing)}</span>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] ${BAND_STYLE[b]}`}>{tb(b)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
