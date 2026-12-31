"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

type Step = { name: string; who: string; done: string; record: [string, string][] };

/** One sample nonconformance the visitor moves to closure, step by step; the file fills as they go. */
export function NcrCase() {
  const t = useTranslations("FeaturePage.quality.case");
  const steps = t.raw("steps") as Step[];
  const [at, setAt] = useState(0);
  const s = steps[at];
  const last = at === steps.length - 1;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-base font-extrabold text-slate-900">{t("file")}</p>
        <p className="text-sm font-semibold text-slate-600">{t("problem")}</p>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map((x, i) => (
          <li key={x.name}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex h-full w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-brand-solid bg-brand-solid text-white" : i < at ? "border-emerald-600 bg-emerald-50 text-slate-900" : "border-slate-200 text-slate-600 hover:border-orange-300"}`}
            >
              {i < at ? <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" /> : <span className="tabular-nums">{i + 1}</span>}
              {x.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" aria-live="polite">
        <div>
          <p className="text-xs font-bold text-accent-strong uppercase">{s.who}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{s.done}</p>
          <button
            type="button"
            onClick={() => setAt(last ? 0 : at + 1)}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md bg-brand-solid px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            {last ? t("again") : t("next")}
            {last ? <RotateCcw className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </div>
        <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {s.record.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
              <dt className="font-semibold text-slate-600">{label}</dt>
              <dd className="text-right font-extrabold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-3 text-[11px] text-slate-500">{t("note")}</figcaption>
    </figure>
  );
}
