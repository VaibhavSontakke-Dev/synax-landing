"use client";

import { useState } from "react";
import { FileSpreadsheet } from "lucide-react";
import { useTranslations } from "next-intl";

type Area = { area: string; count: number; report: string; shows: string; decision: string; cols: string[]; rows: [string, number, string][]; also: string };

/** The Report Hub as an explorer: eight areas, one sample report each, read as a table or a chart. */
export function ReportExplorer() {
  const t = useTranslations("FeaturePage.maintenance.explorer");
  const areas = t.raw("areas") as Area[];
  const [at, setAt] = useState(0);
  const [chart, setChart] = useState(false);
  const a = areas[at];
  const max = Math.max(...a.rows.map((r) => r[1]));

  return (
    <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-xl lg:grid-cols-[16rem_minmax(0,1fr)]">
      <ul className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 p-3 lg:block lg:space-y-1 lg:border-r lg:border-b-0">
        {areas.map((x, i) => (
          <li key={x.area}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "bg-brand-solid text-white" : "text-slate-700 hover:bg-slate-200"}`}
            >
              {x.area}
              <span className={`text-xs tabular-nums ${i === at ? "text-white/70" : "text-slate-500"}`}>{x.count}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="min-w-0 p-4 sm:p-6" aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-xl">
            <h3 className="text-xl font-extrabold text-slate-900">{a.report}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.shows}</p>
          </div>
          <div className="flex rounded-full border border-slate-200 p-1">
            {[false, true].map((c) => (
              <button
                key={String(c)}
                type="button"
                aria-pressed={chart === c}
                onClick={() => setChart(c)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${chart === c ? "bg-orange-500 text-white dark:text-[#0b1220]" : "text-slate-600"}`}
              >
                {t(c ? "chart" : "table")}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 min-h-[11rem]">
          {chart ? (
            <ul className="space-y-3">
              {a.rows.map(([label, value]) => (
                <li key={label} className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)_3.5rem] items-center gap-3 text-sm">
                  <span className="font-semibold text-slate-700">{label}</span>
                  <span className="h-4 rounded-r-md bg-brand-solid" style={{ width: `${(value / max) * 100}%` }} aria-hidden="true" />
                  <span className="text-right font-extrabold text-slate-900 tabular-nums">{value}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[22rem] text-sm">
                <thead className="border-b border-slate-300 text-xs font-bold text-slate-500 uppercase">
                  <tr>
                    {a.cols.map((c, i) => (
                      <th key={c} scope="col" className={`py-2 ${i === 1 ? "text-right" : "text-left"} ${i === 2 ? "pl-6" : ""}`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {a.rows.map(([label, value, note]) => (
                    <tr key={label} className="border-b border-slate-100">
                      <th scope="row" className="py-2.5 text-left font-semibold text-slate-700">{label}</th>
                      <td className="py-2.5 text-right font-extrabold text-slate-900 tabular-nums">{value}</td>
                      <td className="py-2.5 pl-6 text-slate-600">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="mt-3 border-l-4 border-orange-500 pl-3 text-sm font-bold text-slate-900">{a.decision}</p>
        <p className="mt-3 text-sm text-slate-600">{a.also}</p>
        <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5 font-semibold text-slate-600">
            <FileSpreadsheet className="size-4 text-emerald-600" aria-hidden="true" /> {t("tools")}
          </span>
          <span>{t("sample")}</span>
        </p>
      </div>
    </div>
  );
}
