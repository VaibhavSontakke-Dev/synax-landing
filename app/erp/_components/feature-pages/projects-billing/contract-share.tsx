"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";
import { rupees, share } from "./money";

/** The tracker counts a contract after its deductions, and shows billing as a share of that. */
export function ContractShare() {
  const t = useTranslations("FeaturePage.projectBilling.try");
  const [contract, setContract] = useState(1200000);
  const [deduction, setDeduction] = useState(100000);
  const [billed, setBilled] = useState(500000);
  const value = Math.max(0, contract - deduction);
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";
  const slider = (label: string, v: number, max: number, set: (n: number) => void) => (
    <label className={box}>
      {label}
      <input type="range" min={0} max={max} step={50000} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
    </label>
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {slider(t("contract", { amount: rupees(contract) }), contract, 2000000, setContract)}
        {slider(t("deduction", { amount: rupees(deduction) }), deduction, 500000, setDeduction)}
        {slider(t("billed", { amount: rupees(billed) }), billed, 2000000, setBilled)}
      </div>
      <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-bold text-slate-900" aria-live="polite">
        {t("result", { value: rupees(value), n: share(billed, value) })}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
