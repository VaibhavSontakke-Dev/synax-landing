"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

type Step = { name: string; who: string; what: string; recorded: string[] };

/** The life of a route card, from the customer PO line to a closed dispatch. Click a stage to open it. */
export function Flow() {
  const t = useTranslations("FeaturePage.routeCards.flow");
  const steps = t.raw("steps") as Step[];
  const [at, setAt] = useState(0);
  const s = steps[at];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <ol className="relative">
        <span className="absolute top-5 bottom-5 left-[1.15rem] w-0.5 bg-slate-200" aria-hidden="true" />
        {steps.map((step, i) => (
          <li key={step.name} className="relative">
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-1 text-left text-sm font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "bg-sky-50 text-slate-900" : "text-slate-600 hover:text-slate-900"}`}
            >
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs tabular-nums ${i <= at ? "border-brand-solid bg-brand-solid text-white" : "border-slate-300 bg-surface"}`}>{i + 1}</span>
              {step.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="rounded-3xl border border-slate-200 bg-surface p-5 shadow-xl sm:p-8" aria-live="polite">
        <p className="text-xs font-bold tracking-wide text-brand uppercase">{s.who}</p>
        <h3 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">{s.name}</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{s.what}</p>
        <p className="mt-6 text-xs font-bold text-slate-500 uppercase">{t("recorded")}</p>
        <ul className="mt-2 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
          {s.recorded.map((r) => (
            <li key={r} className="bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700">
              {r}
            </li>
          ))}
        </ul>
        {at < steps.length - 1 && (
          <button type="button" onClick={() => setAt(at + 1)} className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-brand focus-visible:outline-2 focus-visible:outline-orange-500">
            {steps[at + 1].name} <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
