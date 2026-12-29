"use client";

import { useEffect, useState } from "react";
import { Award, ClipboardCheck, FileCheck2, Flame, PackageCheck, ReceiptText, Route, Search } from "lucide-react";
import { useTranslations } from "next-intl";

/** The record of one part, from the steel's heat code to the invoice. */
const LINKS = [Flame, PackageCheck, Route, ClipboardCheck, FileCheck2, Award, ReceiptText];
/** The records a search can start from; inspection and FAIR only come up in the result. */
const STARTS = [0, 1, 2, 5, 6];

/**
 * The hero picture of Quality & audit: an auditor's question. Pick any record and the chain lights up from it, both
 * ways, one link at a time. It asks by itself until touched. Sample data.
 */
export function TraceChain() {
  const t = useTranslations("FeaturePage.quality.chain");
  const [{ from, reach }, setTrace] = useState({ from: 5, reach: 6 });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () =>
        setTrace((v) => {
          if (v.reach < LINKS.length + 2) return { ...v, reach: v.reach + 1 };
          // Only an untouched picture moves on to the next question.
          return held ? v : { from: STARTS[(STARTS.indexOf(v.from) + 2) % STARTS.length], reach: 0 };
        }),
      420,
    );
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <p className="flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-900" aria-live="polite">
        <Search className="size-4 shrink-0 text-accent-strong" aria-hidden="true" /> {t(`ask${from + 1}`)}
      </p>
      <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-7">
        {LINKS.map((Icon, i) => {
          const lit = Math.abs(i - from) <= reach;
          const start = i === from;
          return (
            <li key={i} className="relative flex">
              {i > 0 && <span className={`absolute top-1/2 -left-2 hidden h-1 w-2 transition-colors duration-300 sm:block ${lit ? "bg-emerald-600" : "bg-slate-200"}`} aria-hidden="true" />}
              <button
                type="button"
                aria-pressed={start}
                disabled={!STARTS.includes(i)}
                onClick={() => {
                  setHeld(true);
                  setTrace({ from: i, reach: 0 });
                }}
                className={`flex w-full cursor-pointer flex-col disabled:cursor-default items-center gap-1 rounded-xl border-2 p-2 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-orange-500 ${start ? "border-orange-500 bg-orange-50" : lit ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}
              >
                <Icon className={`size-5 ${start ? "text-accent-strong" : lit ? "text-emerald-600" : "text-slate-500"}`} aria-hidden="true" />
                <span className="text-[11px] leading-tight font-semibold text-slate-600">{t(`l${i + 1}`)}</span>
                <span className="text-xs font-extrabold text-slate-900">{lit ? t(`v${i + 1}`) : "· · ·"}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
