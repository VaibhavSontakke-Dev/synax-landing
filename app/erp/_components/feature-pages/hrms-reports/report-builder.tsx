"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** Sample manpower requests: department (1 production, 2 quality, 3 stores), seats and joined. */
const ROWS = [
  { dept: 1, seats: 3, joined: 1 },
  { dept: 2, seats: 1, joined: 1 },
  { dept: 3, seats: 2, joined: 0 },
  { dept: 1, seats: 2, joined: 2 },
];

/** The visitor filters a sample manpower request report, the way the real one is filtered. */
export function ReportBuilder() {
  const t = useTranslations("FeaturePage.reports.try");
  const [dept, setDept] = useState(0);
  const [openOnly, setOpenOnly] = useState(false);
  const rows = ROWS.filter((r) => (dept === 0 || r.dept === dept) && (!openOnly || r.joined < r.seats));

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
        <label className="flex items-center gap-2">
          {t("dept")}
          <select value={dept} onChange={(e) => setDept(Number(e.target.value))} className="cursor-pointer rounded-lg border border-slate-300 bg-surface px-2 py-1.5">
            {[0, 1, 2, 3].map((i) => (
              <option key={i} value={i}>
                {t(`d${i}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} className="size-4 accent-orange-500" />
          {t("openOnly")}
        </label>
      </div>
      <table className="mt-3 w-full text-left text-sm">
        <thead className="text-xs text-slate-500">
          <tr>
            {["c1", "c2", "c3", "c4"].map((c) => (
              <th key={c} scope="col" className="border-b border-slate-200 py-1.5 font-semibold">
                {t(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-semibold text-slate-900" aria-live="polite">
          {rows.map((r) => (
            <tr key={`${r.dept}-${r.seats}`} className="border-b border-slate-100">
              <td className="py-1.5">{t(`d${r.dept}`)}</td>
              <td>{r.seats}</td>
              <td>{r.joined}</td>
              <td className={r.joined < r.seats ? "text-accent-strong" : "text-emerald-700"}>{r.seats - r.joined}</td>
            </tr>
          ))}
          {rows.length === 0 ? (
            <tr>
              <td colSpan={4} className="py-3 text-slate-500">
                {t("none")}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
