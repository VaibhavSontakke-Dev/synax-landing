"use client";

import { useEffect, useState } from "react";
import { Headphones, Laptop, Monitor, Smartphone, Tablet } from "lucide-react";
import { useTranslations } from "next-intl";
const TYPES = ["laptop", "desktop", "tablet", "mobile", "headphone"] as const;
const ICONS = { laptop: Laptop, desktop: Monitor, tablet: Tablet, mobile: Smartphone, headphone: Headphones };
const ASSETS: { type: (typeof TYPES)[number]; no: string; end: string; over: boolean; assigned: boolean }[] = [
  { type: "laptop", no: "ASTLTPKHD001", end: "16-Nov-2027", over: false, assigned: true },
  { type: "laptop", no: "ASTLTPQLT002", end: "05-May-2027", over: false, assigned: true },
  { type: "laptop", no: "ASTLTPPRD003", end: "26-Dec-2026", over: true, assigned: false },
  { type: "desktop", no: "ASTDTSKHD001", end: "31-Mar-2028", over: false, assigned: false },
  { type: "tablet", no: "ASTTAB002", end: "12-Jun-2027", over: false, assigned: true },
  { type: "mobile", no: "ASTMOB001", end: "10-Oct-2026", over: true, assigned: false },
  { type: "headphone", no: "ASTHPH001", end: "01-Aug-2027", over: false, assigned: false },
];
const TABS = [...TYPES, "all", "assigned"] as const;

/**
 * The hero picture of the Asset register: the ERP's type tabs with their counts, and the assets under the chosen one
 * with their warranty end in green or red, as on the ERP's list. It moves through the tabs until touched. Sample data.
 */
export function RegisterBoard() {
  const t = useTranslations("FeaturePage.assetRegister.hero");
  const [tab, setTab] = useState<(typeof TABS)[number]>("laptop");
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTab((v) => TABS[(TABS.indexOf(v) + 1) % TABS.length]), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  const under = (id: (typeof TABS)[number]) => ASSETS.filter((a) => id === "all" || (id === "assigned" ? a.assigned : a.type === id));

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex flex-wrap gap-1.5">
        {TABS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => {
              setHeld(true);
              setTab(id);
            }}
            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${tab === id ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}
          >
            {t(id)} ({under(id).length})
          </button>
        ))}
      </div>
      <ul className="mt-3 grid min-h-[9.5rem] content-start gap-2 sm:grid-cols-4" aria-live="polite">
        {under(tab).map((a) => {
          const Icon = ICONS[a.type];
          return (
            <li key={a.no} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <span className="mt-1 block text-xs font-extrabold text-slate-900">{a.no}</span>
              <span className="block text-[11px] text-slate-600">{t("warrantyEnd")}</span>
              <span className={`block text-xs font-bold ${a.over ? "text-red-600" : "text-emerald-600"}`}>{a.end}</span>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
