"use client";

import { useState } from "react";
import { MousePointerClick, Star } from "lucide-react";
import { useTranslations } from "next-intl";

const CHOICES = ["select", "hold", "reject"] as const;

/** The interview feedback form of the ERP in small: a rating, a recommendation, and what gets saved. */
export function FeedbackForm() {
  const t = useTranslations("FeaturePage.candidates.try");
  const [rating, setRating] = useState(4);
  const [choice, setChoice] = useState<(typeof CHOICES)[number]>("select");

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-600">{t("rating")}</p>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={t("stars", { n })} aria-pressed={rating === n} onClick={() => setRating(n)} className="cursor-pointer rounded p-1 focus-visible:outline-2 focus-visible:outline-orange-500">
                <Star className={`size-6 ${n <= rating ? "fill-orange-500 text-orange-500" : "text-slate-500"}`} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-600">{t("recommendation")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CHOICES.map((c) => (
              <button key={c} type="button" aria-pressed={choice === c} onClick={() => setChoice(c)} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${choice === c ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
                {t(c)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-bold text-slate-900" aria-live="polite">
        {t("saved", { rating, choice: t(choice) })}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
