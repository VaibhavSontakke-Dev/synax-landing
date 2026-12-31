"use client";

import { useState } from "react";
import { BookOpenCheck } from "lucide-react";
import { useTranslations } from "next-intl";

type Voucher = { tab: string; title: string; text: string; lines: [string, string, string][] };

/** The four documents that post to Tally, each as the sample debit and credit lines it would carry. */
export function Vouchers() {
  const t = useTranslations("FeaturePage.gstTally.case");
  const items = t.raw("vouchers") as Voucher[];
  const [at, setAt] = useState(0);
  const v = items[at];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl sm:p-6">
      <div className="flex flex-wrap gap-2">
        {items.map((x, i) => (
          <button
            key={x.tab}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-brand-solid bg-brand-solid text-white" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
          >
            {x.tab}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" aria-live="polite">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
            <BookOpenCheck className="size-5 text-accent-strong" aria-hidden="true" /> {v.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[22rem] text-sm">
            <thead className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
              <tr>
                <th scope="col" className="px-4 py-2 text-left">{t("ledger")}</th>
                <th scope="col" className="px-4 py-2 text-right">{t("debit")}</th>
                <th scope="col" className="px-4 py-2 text-right">{t("credit")}</th>
              </tr>
            </thead>
            <tbody>
              {v.lines.map(([ledger, debit, credit]) => (
                <tr key={ledger} className="border-t border-slate-200">
                  <th scope="row" className="px-4 py-2.5 text-left font-semibold text-slate-700">{ledger}</th>
                  <td className="px-4 py-2.5 text-right font-extrabold text-slate-900 tabular-nums">{debit}</td>
                  <td className="px-4 py-2.5 text-right font-extrabold text-slate-900 tabular-nums">{credit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <figcaption className="mt-3 text-[11px] text-slate-500">{t("note")}</figcaption>
    </figure>
  );
}
