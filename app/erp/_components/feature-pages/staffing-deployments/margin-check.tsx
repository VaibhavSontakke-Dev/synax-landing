"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const rupees = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(n).toLocaleString("en-IN")}`;

/** Margin as the ERP's margin report counts it: bill rate less cost rate. */
export function MarginCheck() {
  const t = useTranslations("FeaturePage.deployments.try");
  const [bill, setBill] = useState(150000);
  const [cost, setCost] = useState(110000);
  const margin = bill - cost;
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("bill", { n: rupees(bill) })}
          <input type="range" min={50000} max={300000} step={5000} value={bill} onChange={(e) => setBill(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("cost", { n: rupees(cost) })}
          <input type="range" min={40000} max={250000} step={5000} value={cost} onChange={(e) => setCost(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <p className={`mt-3 rounded-xl border p-3 text-center ${margin > 0 ? "border-emerald-200 bg-emerald-50" : "border-orange-200 bg-orange-50"}`} aria-live="polite">
        <span className="block text-2xl font-extrabold text-slate-900 tabular-nums">{rupees(margin)}</span>
        <span className="text-xs font-semibold text-slate-600">{t(margin > 0 ? "good" : "bad")}</span>
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
