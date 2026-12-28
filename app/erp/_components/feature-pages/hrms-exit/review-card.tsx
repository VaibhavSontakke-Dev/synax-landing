"use client";

import { useState } from "react";
import { MousePointerClick, Star } from "lucide-react";
import { useTranslations } from "next-intl";

const SCORES = [1, 2, 3, 4, 5];

/** The visitor reviews a sample employee: a score out of five and the variable pay that goes with it. */
export function ReviewCard() {
  const t = useTranslations("FeaturePage.exit.try");
  const [score, setScore] = useState(0);
  const [pay, setPay] = useState(50);

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-600">{t("score")}</p>
          <div className="mt-1 flex gap-1">
            {SCORES.map((n) => (
              <button key={n} type="button" aria-label={t("give", { n })} aria-pressed={score === n} onClick={() => setScore(n)} className="cursor-pointer rounded p-1 focus-visible:outline-2 focus-visible:outline-orange-500">
                <Star className={`size-7 ${n <= score ? "fill-orange-500 text-orange-500" : "text-slate-400"}`} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <label className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
          {t("pay", { n: pay })}
          <input type="range" min={0} max={100} step={5} value={pay} onChange={(e) => setPay(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-bold text-slate-900" aria-live="polite">
        {score ? t("saved", { score, pay }) : t("empty")}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
