"use client";

import { useState } from "react";
import { Plus, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";
const STATUSES = ["pending", "progress", "completed", "cancelled"] as const;
const TONE = {
  pending: "border-orange-300 bg-orange-50 text-accent-strong",
  progress: "border-brand bg-brand-solid text-white",
  completed: "border-emerald-600 bg-emerald-600 text-white dark:text-[#0b1220]",
  cancelled: "border-slate-300 bg-slate-100 text-slate-700",
};
const START: { date: string; vendor: "a" | "b"; cost: number; problem: "battery" | "screen" | "key"; status: (typeof STATUSES)[number] }[] = [
  { date: "04-Dec-2026", vendor: "a", cost: 3500, problem: "battery", status: "completed" },
  { date: "18-Dec-2026", vendor: "b", cost: 6200, problem: "screen", status: "progress" },
];

/**
 * The hero picture of Maintenance: the maintenance records kept on one asset, with the fields and the four statuses
 * of the ERP. "Add record" adds one; pressing a status moves it to the next. Sample data.
 */
export function MaintenanceLog() {
  const t = useTranslations("FeaturePage.assetMaintenance.hero");
  const [records, setRecords] = useState(START);
  const next = (i: number) => setRecords((v) => v.map((r, k) => (k === i ? { ...r, status: STATUSES[(STATUSES.indexOf(r.status) + 1) % STATUSES.length] } : r)));

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
          <Wrench className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
        </p>
        <button
          type="button"
          onClick={() => setRecords((v) => (v.length < 3 ? [...v, { date: "29-Dec-2026", vendor: "a", cost: 800, problem: "key", status: "pending" }] : START))}
          className="flex cursor-pointer items-center gap-1 rounded-lg bg-brand-solid px-3 py-1.5 text-xs font-bold text-white focus-visible:outline-2 focus-visible:outline-orange-500"
        >
          <Plus className="size-3.5" aria-hidden="true" /> {t("add")}
        </button>
      </div>
      <ul className="mt-3 space-y-1.5" aria-live="polite">
        {records.map((r, i) => (
          <li key={r.date} className="grid grid-cols-2 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:grid-cols-[1fr_1fr_1.4fr_0.8fr_1fr]">
            <span className="font-bold text-slate-900">{r.date}</span>
            <span className="text-slate-700">{t(r.vendor)}</span>
            <span className="text-slate-700">{t(r.problem)}</span>
            <span className="font-extrabold text-slate-900 tabular-nums">₹{r.cost.toLocaleString("en-IN")}</span>
            <button type="button" onClick={() => next(i)} className={`cursor-pointer rounded-full border px-2 py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${TONE[r.status]}`}>
              {t(r.status)}
            </button>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
