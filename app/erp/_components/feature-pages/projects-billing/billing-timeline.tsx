"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { rupees, share } from "./money";

const CONTRACT = 1200000;
const STEP = 10000;
/** Invoice and received amount of each month, January first. */
const START: [number, number][] = [
  [100000, 100000],
  [100000, 100000],
  [100000, 100000],
  [100000, 60000],
  [100000, 0],
  ...Array.from({ length: 7 }, (): [number, number] => [0, 0]),
];

/**
 * The hero picture of Project billing: one project's year. Choose a month, set what was invoiced and received, and
 * billed, received and outstanding follow as in the ERP's billing tracker. It walks the billed months until touched.
 */
export function BillingTimeline() {
  const t = useTranslations("FeaturePage.projectBilling.timeline");
  const months = t("months").split(",");
  const [data, setData] = useState(START);
  const [at, setAt] = useState(3);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAt((v) => (v + 1) % 5), 2200);
    return () => window.clearInterval(id);
  }, [held]);

  const billed = data.reduce((sum, [b]) => sum + b, 0);
  const received = data.reduce((sum, [, r]) => sum + r, 0);
  const due = data.reduce((sum, [b, r]) => sum + Math.max(0, b - r), 0);
  const set = (column: 0 | 1, value: number) => {
    setHeld(true);
    setData((d) => d.map((row, i) => (i === at ? (column === 0 ? [value, row[1]] : [row[0], value]) : row)));
  };
  const totals = [
    { label: t("contract"), value: CONTRACT, note: "" },
    { label: t("billed"), value: billed, note: `${share(billed, CONTRACT)}%` },
    { label: t("received"), value: received, note: `${share(received, CONTRACT)}%` },
    { label: t("outstanding"), value: due, note: `${share(due, CONTRACT)}%` },
  ];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="text-sm font-extrabold text-slate-900">{t("title")}</p>
      <dl className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {totals.map((x) => (
          <div key={x.label} className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-1.5">
            <dt className="text-[10px] font-semibold text-slate-600">{x.label}</dt>
            <dd className="text-sm font-extrabold text-slate-900 tabular-nums">{rupees(x.value)}</dd>
            <dd className="text-[10px] font-semibold text-slate-500">{x.note ? t("ofContract", { n: x.note }) : t("year")}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 grid grid-cols-6 gap-1">
        {months.map((m, i) => {
          const [b, r] = data[i];
          const tone = !b ? "border-slate-200 bg-surface text-slate-500" : r >= b ? "border-emerald-600 bg-emerald-600 text-white dark:text-[#0b1220]" : "border-orange-300 bg-orange-50 text-accent-strong";
          return (
            <button
              key={m}
              type="button"
              aria-pressed={at === i}
              onClick={() => {
                setHeld(true);
                setAt(i);
              }}
              className={`cursor-pointer rounded-lg border py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${tone} ${at === i ? "ring-2 ring-orange-500 ring-offset-1" : ""}`}
            >
              {m}
            </button>
          );
        })}
      </div>
      <div className="mt-3 grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-slate-600">
          {t("invoiceAmount", { month: months[at], amount: rupees(data[at][0]) })}
          <input type="range" min={0} max={200000} step={STEP} value={data[at][0]} onChange={(e) => set(0, Number(e.target.value))} className="mt-1 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className="block text-xs font-semibold text-slate-600">
          {t("receivedAmount", { amount: rupees(data[at][1]) })}
          <input type="range" min={0} max={200000} step={STEP} value={data[at][1]} onChange={(e) => set(1, Number(e.target.value))} className="mt-1 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
