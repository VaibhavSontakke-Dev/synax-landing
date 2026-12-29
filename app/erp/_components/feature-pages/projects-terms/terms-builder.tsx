"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const CURRENCIES = ["INR", "USD", "GBP", "EURO", "CAD", "AUD", "ZAR"] as const;
type Terms = { currency: (typeof CURRENCIES)[number]; gst: boolean; next: boolean; auto: boolean };
const FRAMES: Terms[] = [
  { currency: "INR", gst: true, next: false, auto: false },
  { currency: "USD", gst: false, next: true, auto: true },
  { currency: "GBP", gst: false, next: true, auto: false },
];

/**
 * The hero picture of Billing terms: the billing section of the ERP's project form. Total cost less deduction gives
 * the actual value; currency, GST, invoice date, cycle and type are fixed once. It changes until touched. Sample data.
 */
export function TermsBuilder() {
  const t = useTranslations("FeaturePage.projectTerms.form");
  const [terms, setTerms] = useState(FRAMES[0]);
  const [total, setTotal] = useState(1200000);
  const [deduction, setDeduction] = useState(100000);
  const [day, setDay] = useState(5);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = window.setInterval(() => {
      n = (n + 1) % FRAMES.length;
      setTerms(FRAMES[n]);
    }, 2600);
    return () => window.clearInterval(id);
  }, [held]);

  const value = Math.max(0, total - deduction);
  const money = (n: number) => `${terms.currency} ${n.toLocaleString("en-IN")}`;
  const change = (part: Partial<Terms>) => {
    setHeld(true);
    setTerms((v) => ({ ...v, ...part }));
  };
  const pair = (label: string, options: [string, string], second: boolean, set: (second: boolean) => void) => (
    <div>
      <p className="text-[11px] font-semibold text-slate-600">{label}</p>
      <div className="mt-1 grid grid-cols-2 gap-1">
        {options.map((o, i) => (
          <button key={o} type="button" aria-pressed={second === (i === 1)} onClick={() => set(i === 1)} className={`cursor-pointer rounded-lg border px-2 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${second === (i === 1) ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
  const slider = (label: string, v: number, min: number, max: number, step: number, set: (n: number) => void) => (
    <label className="block text-[11px] font-semibold text-slate-600">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e) => {
          setHeld(true);
          set(Number(e.target.value));
        }}
        className="mt-1 w-full cursor-pointer accent-orange-500"
      />
    </label>
  );

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex flex-wrap gap-1">
        {CURRENCIES.map((c) => (
          <button key={c} type="button" aria-pressed={terms.currency === c} onClick={() => change({ currency: c })} className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${terms.currency === c ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {slider(t("total", { amount: money(total) }), total, 0, 2000000, 50000, setTotal)}
        {slider(t("deduction", { amount: money(deduction) }), deduction, 0, 500000, 25000, setDeduction)}
        {slider(t("day", { n: day }), day, 1, 31, 1, setDay)}
      </div>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {pair(t("gst"), [t("withGst"), t("withoutGst")], !terms.gst, (s) => change({ gst: !s }))}
        {pair(t("cycle"), [t("same"), t("next")], terms.next, (s) => change({ next: s }))}
        {pair(t("type"), [t("manual"), t("sheet")], terms.auto, (s) => change({ auto: s }))}
      </div>
      <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-center" aria-live="polite">
        <p className="text-[11px] font-semibold text-slate-600">{t("value")}</p>
        <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{money(value)}</p>
        <p className="text-xs font-bold text-slate-700">{t(terms.next ? "raisedNext" : "raisedSame", { n: day, gst: t(terms.gst ? "withGst" : "withoutGst"), type: t(terms.auto ? "sheet" : "manual") })}</p>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
