"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** A lead's steps; the number is how far each sample lead has got. */
const STAGES = ["applied", "replied", "meeting", "converted"] as const;
const START = [3, 2, 1, 0, 0, 1];

/**
 * The hero picture: the lead funnel. Each bar counts the leads that reached that step; pick a lead to move it one step
 * on. It plays by itself until touched. Sample data.
 */
export function LeadFunnel() {
  const t = useTranslations("FeaturePage.projectLeads.funnel");
  const [leads, setLeads] = useState(START);
  const [held, setHeld] = useState(false);
  const move = (list: number[], i: number) => list.map((s, k) => (k === i ? s + 1 : s));
  useEffect(() => {
    if (held) return;
    const id = window.setTimeout(
      () =>
        setLeads((list) => {
          const i = list.findIndex((s) => s < STAGES.length - 1);
          return i < 0 ? START : move(list, i);
        }),
      1800,
    );
    return () => window.clearTimeout(id);
  }, [held, leads]);

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <ul className="space-y-1.5">
        {STAGES.map((stage, s) => {
          const count = leads.filter((l) => l >= s).length;
          return (
            <li key={stage} className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-xs font-bold text-slate-700">{t(stage)}</span>
              <span className="flex h-7 flex-1 justify-center">
                <span className={`flex h-full min-w-9 items-center justify-center rounded-lg text-sm font-extrabold text-white transition-all duration-700 ${s === 3 ? "bg-emerald-600" : "bg-brand-solid"}`} style={{ width: `${(count / leads.length) * 100}%` }}>
                  {count}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs font-semibold text-slate-600">{t("hint")}</p>
      <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {leads.map((stage, i) => (
          <li key={i}>
            <button
              type="button"
              disabled={stage === STAGES.length - 1}
              onClick={() => {
                setHeld(true);
                setLeads((list) => move(list, i));
              }}
              className={`w-full cursor-pointer rounded-xl border px-3 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-orange-500 disabled:cursor-default ${stage === 3 ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50 hover:border-orange-300"}`}
            >
              <span className="block text-sm font-bold text-slate-900">{t("lead", { n: i + 1 })}</span>
              <span className="block text-[11px] font-semibold text-slate-600">{t(STAGES[stage])}</span>
            </button>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 flex justify-between gap-3 text-[11px] text-slate-500">
        {held ? (
          <button type="button" onClick={() => setLeads(START)} className="cursor-pointer font-bold underline">
            {t("again")}
          </button>
        ) : (
          <span />
        )}
        {t("sample")}
      </figcaption>
    </figure>
  );
}
