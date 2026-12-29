"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";
import { rupees } from "./money";

const COMMITTED = 8000000;
const RENEWALS = 2000000;
const PIPELINE = 500000;
const STRONG = 1000000;

/** The 12-month outlook of the ERP in small: committed, expected and best, with the renewal chance in your hand. */
export function Outlook() {
  const t = useTranslations("FeaturePage.projectAnalytics.try");
  const [chance, setChance] = useState(80);
  const cases = [
    { key: "worst", value: COMMITTED },
    { key: "base", value: COMMITTED + (RENEWALS * chance) / 100 + PIPELINE },
    { key: "best", value: COMMITTED + RENEWALS + STRONG },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <label className="mt-3 block rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
        {t("chance", { n: chance })}
        <input type="range" min={0} max={100} step={5} value={chance} onChange={(e) => setChance(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
      </label>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3" aria-live="polite">
        {cases.map((c) => (
          <li key={c.key} className={`rounded-xl border p-3 text-center ${c.key === "base" ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
            <span className="block text-xs font-bold text-slate-900">{t(c.key)}</span>
            <span className="my-1 block text-xl font-extrabold text-slate-900 tabular-nums">{rupees(c.value)}</span>
            <span className="block text-[11px] font-semibold text-slate-600">{t(`${c.key}Note`)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
