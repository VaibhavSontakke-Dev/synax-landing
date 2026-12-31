"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

type Step = { name: string; happens: string; recorded: string; why: string; next: string };

/** Nine stages from arrival to return; pick one to see what happens, what is kept and what it leads to. */
export function Flow({ root = "FeaturePage.customerMaterial" }: { root?: string }) {
  const t = useTranslations(`${root}.flow`);
  const steps = t.raw("steps") as Step[];
  const [at, setAt] = useState(0);
  const s = steps[at];
  const arrow = "flex size-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-surface text-slate-700 hover:border-orange-300 focus-visible:outline-2 focus-visible:outline-orange-500 disabled:cursor-default disabled:opacity-40";

  return (
    <div>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-9">
        {steps.map((x, i) => (
          <li key={x.name}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`h-full w-full cursor-pointer rounded-xl border px-2 py-3 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "-translate-y-1 border-orange-500 bg-orange-50 text-slate-900 shadow-md" : "border-slate-200 bg-surface text-slate-600 hover:border-orange-300"}`}
            >
              <span className="mb-1 block text-accent-strong tabular-nums">{i + 1}</span>
              {x.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
        <span className="block h-full bg-orange-500 transition-all duration-500" style={{ width: `${((at + 1) / steps.length) * 100}%` }} />
      </div>
      <dl className="mt-4 grid gap-5 rounded-3xl border border-slate-200 bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
        {(["happens", "recorded", "why", "next"] as const).map((k) => (
          <div key={k}>
            <dt className="text-xs font-bold tracking-wide text-accent-strong uppercase">{t(`parts.${k}`)}</dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-slate-700">{s[k]}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" className={arrow} disabled={at === 0} onClick={() => setAt(at - 1)} aria-label={t("back")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <button type="button" className={arrow} disabled={at === steps.length - 1} onClick={() => setAt(at + 1)} aria-label={t("forward")}>
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
