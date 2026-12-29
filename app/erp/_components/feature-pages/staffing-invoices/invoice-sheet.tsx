"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { rupees } from "./money";

const WEEKS = [40, 36, 40];
const RATE = 1000;
const OVERTIME_HOURS = 6;
const MULTIPLIER = 1.5;
const TAX = 0.18;
const WITHHOLDING = 0.1;
/** What plays until the visitor touches it: the weeks are picked one by one, then overtime is added. */
const FRAMES = [
  { weeks: [true, false, false], extra: false },
  { weeks: [true, true, false], extra: false },
  { weeks: [true, true, true], extra: false },
  { weeks: [true, true, true], extra: true },
];

/**
 * The hero picture of Invoices & payments: an invoice that builds itself from the chosen weekly hours, the way the
 * ERP's billing workspace adds overtime, tax and withholding. Sample data.
 */
export function InvoiceSheet() {
  const t = useTranslations("FeaturePage.invoices.sheet");
  const [{ weeks, extra }, setSheet] = useState(FRAMES[2]);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 2;
    const id = window.setInterval(() => {
      n = (n + 1) % FRAMES.length;
      setSheet(FRAMES[n]);
    }, 2200);
    return () => window.clearInterval(id);
  }, [held]);
  const change = (next: (typeof FRAMES)[number]) => {
    setHeld(true);
    setSheet(next);
  };

  const hours = WEEKS.reduce((sum, h, i) => sum + (weeks[i] ? h : 0), 0);
  const base = hours * RATE;
  const overtime = extra ? OVERTIME_HOURS * RATE * MULTIPLIER : 0;
  const subtotal = base + overtime;
  const lines = [
    { label: t("base", { hours, rate: rupees(RATE) }), value: rupees(base) },
    { label: t("overtimeLine"), value: rupees(overtime) },
    { label: t("tax"), value: `+ ${rupees(subtotal * TAX)}` },
    { label: t("withholding"), value: `− ${rupees(subtotal * WITHHOLDING)}` },
  ];
  const chip = (on: boolean) =>
    `cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${on ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex flex-wrap gap-2">
        {WEEKS.map((h, i) => (
          <button key={i} type="button" aria-pressed={weeks[i]} onClick={() => change({ weeks: weeks.map((v, k) => (k === i ? !v : v)), extra })} className={chip(weeks[i])}>
            {t("week", { n: i + 1, hours: h })}
          </button>
        ))}
        <button type="button" aria-pressed={extra} onClick={() => change({ weeks, extra: !extra })} className={chip(extra)}>
          {t("addOvertime", { n: OVERTIME_HOURS })}
        </button>
      </div>
      <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
        <p className="flex flex-wrap justify-between gap-2 text-sm font-extrabold text-slate-900">
          <span>{t("title")}</span>
          <span className="text-xs font-semibold text-slate-600">{t("terms")}</span>
        </p>
        <dl className="mt-2 space-y-1 text-xs font-semibold text-slate-700">
          {lines.map((l) => (
            <div key={l.label} className="flex justify-between gap-3 border-b border-dashed border-slate-200 pb-1">
              <dt>{l.label}</dt>
              <dd className="tabular-nums">{l.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 flex items-center justify-between gap-3" aria-live="polite">
          <span className="text-sm font-extrabold text-slate-900">{t("total")}</span>
          <span className="text-2xl font-extrabold text-slate-900 tabular-nums">{rupees(subtotal * (1 + TAX - WITHHOLDING))}</span>
        </p>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
