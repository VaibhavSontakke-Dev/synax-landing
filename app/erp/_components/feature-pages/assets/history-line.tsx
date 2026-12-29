"use client";

import { useEffect, useState } from "react";
import { PackagePlus, Undo2, UserCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const EVENTS = [
  { type: "registered", Icon: PackagePlus, date: "02-Feb-2026", person: null, from: null, to: "available" },
  { type: "assigned", Icon: UserCheck, date: "09-Feb-2026", person: "emp1", from: "available", to: "assignedStatus" },
  { type: "returned", Icon: Undo2, date: "30-Sep-2026", person: "emp1", from: "assignedStatus", to: "available" },
  { type: "assigned", Icon: UserCheck, date: "05-Oct-2026", person: "emp2", from: "available", to: "assignedStatus" },
] as const;

/**
 * The hero picture of Asset history, after the ERP's HRMS asset register: one asset's events in order, each with its
 * date, employee, status change and who performed it. It walks the line until touched. Sample data.
 */
export function HistoryLine() {
  const t = useTranslations("FeaturePage.assetHistory.hero");
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAt((v) => (v + 1) % EVENTS.length), 2200);
    return () => window.clearInterval(id);
  }, [held]);

  const chosen = EVENTS[at];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="text-sm font-extrabold text-slate-900">{t("title")} · LAP-000001</p>
      <ol className="relative mt-3 grid grid-cols-4 gap-1">
        <span className="absolute top-5 right-[12%] left-[12%] h-1 rounded-full bg-slate-200" aria-hidden="true" />
        <span className="absolute top-5 left-[12%] h-1 rounded-full bg-orange-500 transition-all" style={{ width: `${(at / (EVENTS.length - 1)) * 76}%` }} aria-hidden="true" />
        {EVENTS.map(({ type, Icon, date }, i) => (
          <li key={date} className="relative text-center">
            <button
              type="button"
              aria-pressed={at === i}
              onClick={() => {
                setHeld(true);
                setAt(i);
              }}
              className="w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-orange-500"
            >
              <span className={`mx-auto flex size-11 items-center justify-center rounded-full border-2 ${i <= at ? "border-orange-500 bg-orange-50 text-accent-strong" : "border-slate-300 bg-surface text-slate-400"}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="mt-1 block text-[11px] font-bold text-slate-900 sm:text-xs">{t(type)}</span>
              <span className="block text-[10px] text-slate-600">{date}</span>
            </button>
          </li>
        ))}
      </ol>
      <dl className="mt-3 grid grid-cols-3 gap-1.5 text-center" aria-live="polite">
        {[
          [t("employee"), chosen.person ? t(chosen.person) : "—"],
          [t("status"), chosen.from ? `${t(chosen.from)} → ${t(chosen.to)}` : t(chosen.to)],
          [t("by"), t("admin")],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 px-1 py-2">
            <dt className="text-[10px] font-semibold text-slate-600">{label}</dt>
            <dd className="text-xs font-extrabold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
