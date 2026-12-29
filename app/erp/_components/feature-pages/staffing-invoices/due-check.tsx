"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** The visitor sets the payment terms and the invoice's age and sees whether it is due or overdue. */
export function DueCheck() {
  const t = useTranslations("FeaturePage.invoices.try");
  const [terms, setTerms] = useState(15);
  const [age, setAge] = useState(24);
  const late = age - terms;
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("terms", { n: terms })}
          <input type="range" min={0} max={90} value={terms} onChange={(e) => setTerms(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("age", { n: age })}
          <input type="range" min={0} max={120} value={age} onChange={(e) => setAge(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <p className={`mt-3 rounded-xl border p-3 text-center text-sm font-bold text-slate-900 ${late > 0 ? "border-orange-200 bg-orange-50" : "border-emerald-200 bg-emerald-50"}`} aria-live="polite">
        {late > 0 ? t("overdue", { n: late }) : t("due", { n: -late })}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
