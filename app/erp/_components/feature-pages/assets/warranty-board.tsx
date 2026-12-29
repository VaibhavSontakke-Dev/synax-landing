"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
// months counted from January 2026; today in this sample is late December 2026
const TODAY = 11.9;
const ASSETS = [
  { no: "ASTLTPKHD001", bought: "17-Nov-2026", end: "16-Nov-2027", from: 10.5, to: 22.5 },
  { no: "ASTLTPQLT002", bought: "06-May-2026", end: "05-May-2027", from: 4.2, to: 16.2 },
  { no: "ASTLTPPRD003", bought: "26-Nov-2025", end: "26-Dec-2026", from: -1.2, to: 11.8 },
  { no: "ASTDTSKHD001", bought: "01-Feb-2026", end: "31-Jul-2026", from: 1, to: 7 },
];
const place = (m: number) => `${(Math.max(0, m) / 24) * 100}%`;

/**
 * The hero picture of Warranty: each asset's warranty from start to end on a two year line, green while it runs and
 * red once over, as the ERP colours "Warranty End". It moves down the list until touched. Sample data.
 */
export function WarrantyBoard() {
  const t = useTranslations("FeaturePage.assetWarranty.hero");
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAt((v) => (v + 1) % ASSETS.length), 2400);
    return () => window.clearInterval(id);
  }, [held]);

  const chosen = ASSETS[at];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex justify-between pl-28 text-[10px] font-semibold text-slate-500">
        <span>2026</span>
        <span>2027</span>
        <span>2028</span>
      </div>
      <ul className="mt-1 space-y-1.5">
        {ASSETS.map((a, i) => (
          <li key={a.no}>
            <button
              type="button"
              aria-pressed={at === i}
              onClick={() => {
                setHeld(true);
                setAt(i);
              }}
              className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border px-2 py-2 focus-visible:outline-2 focus-visible:outline-orange-500 ${at === i ? "border-brand bg-slate-100" : "border-slate-200 bg-slate-50"}`}
            >
              <span className="w-24 shrink-0 text-left text-[11px] font-bold text-slate-900">{a.no}</span>
              <span className="relative h-3 flex-1 rounded-full bg-slate-200">
                <span className={`absolute inset-y-0 rounded-full ${a.to < TODAY ? "bg-red-600" : "bg-emerald-600"}`} style={{ left: place(a.from), width: `calc(${place(a.to)} - ${place(a.from)})` }} />
                <span className="absolute -inset-y-1 w-0.5 bg-orange-500" style={{ left: place(TODAY) }} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dl className="mt-3 grid grid-cols-3 gap-1.5 text-center" aria-live="polite">
        {[
          [t("purchase"), chosen.bought],
          [t("start"), chosen.bought],
          [t("end"), chosen.end],
        ].map(([label, value], i) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 py-1.5">
            <dt className="text-[10px] font-semibold text-slate-600">{label}</dt>
            <dd className={`text-sm font-extrabold ${i < 2 ? "text-slate-900" : chosen.to < TODAY ? "text-red-600" : "text-emerald-600"}`}>{value}</dd>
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
