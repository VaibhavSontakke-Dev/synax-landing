"use client";

import { useState } from "react";
import { ClipboardCheck, FileText, FileWarning, PackageCheck, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

/** The five papers of one sample order, in the order they are written. Words: "FeaturePage.sales.papers.<id>". */
const PAPERS: { id: string; Icon: LucideIcon; rows: number }[] = [
  { id: "quote", Icon: FileText, rows: 5 },
  { id: "review", Icon: ClipboardCheck, rows: 5 },
  { id: "gate", Icon: Truck, rows: 5 },
  { id: "grn", Icon: PackageCheck, rows: 5 },
  { id: "debit", Icon: FileWarning, rows: 5 },
];

/** Pick a paper on the left; the sheet shows what it holds and why the owner cares. Sample data. */
export function PaperDesk() {
  const t = useTranslations("FeaturePage.sales.papers");
  const [active, setActive] = useState(0);
  const { id, rows } = PAPERS[active];

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
        {PAPERS.map((p, i) => (
          <li key={p.id} className="last:col-span-2 sm:last:col-span-1">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${i === active ? "border-brand-solid bg-brand-solid text-white shadow-lg lg:translate-x-1.5" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
            >
              <p.Icon className="size-5 shrink-0" aria-hidden="true" />
              {t(`${p.id}.name`)}
            </button>
          </li>
        ))}
      </ul>

      <figure className="rounded-3xl border border-slate-200 bg-slate-100 p-3 sm:p-6" aria-live="polite">
        <div className="mx-auto max-w-xl rounded-lg border border-t-8 border-slate-200 border-t-brand-solid bg-surface p-4 shadow-xl sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <p className="text-lg font-extrabold text-slate-900">{t(`${id}.name`)}</p>
              <p className="text-xs font-semibold text-slate-500">{t(`${id}.no`)}</p>
            </div>
            <span className="-rotate-3 rounded-md border-2 border-orange-500 px-2.5 py-1 text-xs font-extrabold tracking-wide text-accent-strong uppercase">{t(`${id}.stamp`)}</span>
          </div>
          <dl className="divide-y divide-slate-200">
            {Array.from({ length: rows }, (_, i) => i + 1).map((n) => (
              <div key={n} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
                <dt className="font-semibold text-slate-600">{t(`${id}.r${n}`)}</dt>
                <dd className="text-right font-extrabold text-slate-900">{t(`${id}.x${n}`)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figcaption className="mx-auto mt-3 max-w-xl">
          <p className="rounded-2xl border border-orange-200 bg-orange-50 p-3 text-sm leading-relaxed font-semibold text-slate-700">{t(`${id}.why`)}</p>
          <p className="mt-2 text-right text-[11px] text-slate-500">{t("sample")}</p>
        </figcaption>
      </figure>
    </div>
  );
}
