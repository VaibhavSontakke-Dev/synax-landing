"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Method } from "./data";

const METHODS: Method[] = ["MTCONNECT", "FOCAS", "OEM", "IO"];
/** Per signal, what each method above gives: yes (where the control reports it), depends, or no. */
const SIGNALS: ("y" | "d" | "n")[][] = [
  ["y", "y", "d", "y"], // running / stopped
  ["y", "y", "d", "y"], // alarm and hold
  ["y", "y", "d", "n"], // program
  ["y", "y", "d", "n"], // spindle and feed
  ["y", "y", "d", "n"], // tool
  ["y", "y", "d", "n"], // part count and cycle time
];

/** Old machine or new: pick a connection method and see what it can tell you. */
export function Connect() {
  const t = useTranslations("FeaturePage.machines");
  const [at, setAt] = useState(0);
  const signals = t.raw("connect.signals") as string[];
  const mark = { y: <Check className="mx-auto size-5 text-accent-strong" aria-label={t("connect.yes")} />, n: <Minus className="mx-auto size-5 text-slate-400" aria-label={t("connect.no")} />, d: <span className="text-xs font-bold text-slate-500">{t("connect.depends")}</span> };

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {METHODS.map((m, i) => (
          <button
            key={m}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`cursor-pointer rounded-xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 bg-orange-50 shadow-md" : "border-slate-200 bg-surface hover:border-orange-300"}`}
          >
            <span className="block text-sm font-extrabold text-slate-900">{t(`methods.${m}`)}</span>
            <span className="mt-1 block text-xs leading-snug text-slate-600">{t(`connect.suits.${m}`)}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-surface shadow-md">
        <table className="w-full min-w-[34rem] text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500">
              <th scope="col" className="px-4 py-3 text-left">
                {t("connect.signal")}
              </th>
              {METHODS.map((m, i) => (
                <th key={m} scope="col" className={`px-2 py-3 ${i === at ? "bg-orange-100 text-slate-900" : ""}`}>
                  {t(`methods.${m}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {signals.map((s, r) => (
              <tr key={s} className="border-b border-slate-200 last:border-0">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-slate-700">
                  {s}
                </th>
                {SIGNALS[r].map((v, i) => (
                  <td key={i} className={`px-2 py-3 text-center ${i === at ? "bg-orange-50" : ""}`}>
                    {mark[v]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-600">{t("connect.note")}</p>
    </div>
  );
}
