"use client";

import { Fragment, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { OPS, QTY, type OpWords } from "./job";

/** The sample job as a route card: one row per operation; a row opens to show what gets recorded there. */
export function RouteSheet() {
  const t = useTranslations("FeaturePage.routeCards");
  const words = t.raw("job.ops") as OpWords[];
  const [open, setOpen] = useState<number | null>(2);
  const heads = ["op", "operation", "machine", "time", "good", "reject", "rework", "hold"] as const;

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-xl">
      <p className="bg-[#0f1b33] px-4 py-3 text-sm font-extrabold text-white">
        {t("hero.card")} · {t("hero.part", { n: QTY })}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              {heads.map((h) => (
                <th key={h} scope="col" className="px-3 py-2.5 font-bold">
                  {t(`card.cols.${h}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {OPS.map((o, i) => (
              <Fragment key={o.code}>
                <tr onClick={() => setOpen(open === i ? null : i)} className={`cursor-pointer border-b border-slate-200 ${open === i ? "bg-sky-50" : "hover:bg-slate-50"}`}>
                  <td className="px-3 py-3 font-bold text-brand tabular-nums">{o.code}</td>
                  <th scope="row" className="px-3 py-3 font-bold text-slate-900">
                    <button type="button" aria-expanded={open === i} className="flex cursor-pointer items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-orange-500">
                      {words[i].name}
                      <ChevronDown className={`size-4 shrink-0 text-brand transition-transform ${open === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  </th>
                  <td className="px-3 py-3 text-slate-700">{o.machine}</td>
                  <td className="px-3 py-3 text-slate-600">{o.time}</td>
                  <td className="px-3 py-3 font-bold text-slate-900 tabular-nums">{o.good}</td>
                  {[o.reject, o.rework, o.hold].map((n, k) => (
                    <td key={k} className={`px-3 py-3 font-bold tabular-nums ${n ? (k === 0 ? "text-red-600" : "text-amber-600") : "text-slate-400"}`}>
                      {n}
                    </td>
                  ))}
                </tr>
                {open === i && (
                  <tr className="border-b border-slate-200 bg-sky-50">
                    <td />
                    <td colSpan={7} className="px-3 pb-3 text-sm leading-relaxed text-slate-700">
                      {words[i].records}
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="px-3 py-1.5 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
