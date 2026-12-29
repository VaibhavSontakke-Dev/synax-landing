"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const SHIFT = 480;
const RUSH = 96;
const MACHINES = [
  { name: "VMC M-01", minutes: 192 },
  { name: "VMC M-02", minutes: 346 },
  { name: "VMC M-03", minutes: 422 },
  { name: "VMC M-04", minutes: 538 },
];

/**
 * A rush job arrives: the visitor picks a machine and saves it as planned, and only then does the capacity load change,
 * as in the ERP (amber from 85 %, red above 100 %).
 */
export function RushJob() {
  const t = useTranslations("FeaturePage.routeCards.rush");
  const [on, setOn] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const load = (minutes: number) => Math.round((minutes / SHIFT) * 100);
  const after = on === null ? 0 : load(MACHINES[on].minutes + RUSH);
  const state = on === null ? "ask" : !saved ? "picked" : after > 100 ? "over" : after >= 85 ? "full" : "room";

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-6">
      <p className="mx-auto w-fit -rotate-1 rounded-lg border-2 border-dashed border-orange-500 bg-orange-50 px-4 py-2 text-center text-sm font-extrabold text-slate-900">{t("job", { n: RUSH })}</p>
      <ul className="mt-5 space-y-2">
        {MACHINES.map((m, i) => {
          const now = load(m.minutes);
          const planned = on === i && saved;
          const total = planned ? after : now;
          return (
            <li key={m.name}>
              <button
                type="button"
                aria-pressed={on === i}
                onClick={() => {
                  setSaved(false);
                  setOn(on === i ? null : i);
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border bg-surface p-3 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${on === i ? "border-orange-500 shadow-md" : "border-slate-200 hover:border-orange-300"}`}
              >
                <span className="w-20 shrink-0 text-xs font-extrabold text-slate-900">{m.name}</span>
                <span className="relative h-5 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <span
                    className={`absolute inset-y-0 left-0 transition-all duration-500 ${total > 100 ? "bg-red-600" : total >= 85 ? "bg-orange-500" : "bg-emerald-600"}`}
                    style={{ width: `${Math.min(total, 100)}%` }}
                  />
                  {planned && <span className="absolute inset-y-0 border-l-2 border-white" style={{ left: `${Math.min(now, 98)}%` }} />}
                </span>
                <span className={`w-12 text-right text-sm font-extrabold tabular-nums ${total > 100 ? "text-red-600" : "text-slate-900"}`}>{total}%</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        disabled={on === null}
        onClick={() => setSaved(!saved)}
        className="mx-auto mt-4 flex cursor-pointer rounded-xl bg-brand-solid px-5 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {t(saved ? "back" : "save")}
      </button>
      <p className="mt-3 min-h-12 text-center text-base font-bold text-slate-900" aria-live="polite">
        {t(state, { machine: on === null ? "" : MACHINES[on].name, n: after })}
      </p>
      <p className="text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
