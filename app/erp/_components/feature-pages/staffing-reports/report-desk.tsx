"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** The dashboard and the three reports; bar lengths are sample figures out of 100. */
const TABS: { id: string; bars: number[] }[] = [
  { id: "dash", bars: [72, 46, 80] },
  { id: "revenue", bars: [84, 60, 42] },
  { id: "margin", bars: [66, 52, 28] },
  { id: "aging", bars: [20, 45, 88] },
];

/** The hero picture: four views of the business, turning by itself until a tab is picked. Sample data. */
export function ReportDesk() {
  const t = useTranslations("FeaturePage.staffingReports.desk");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % TABS.length), 2800);
    return () => window.clearTimeout(id);
  }, [held, active]);
  const tab = TABS[active];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid grid-cols-4 gap-1.5">
        {TABS.map(({ id }, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setHeld(true);
            }}
            className={`cursor-pointer rounded-xl border px-1 py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === active ? "border-brand-solid bg-brand-solid text-white" : "border-slate-200 text-slate-600 hover:border-orange-300"}`}
          >
            {t(`${id}.tab`)}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3" aria-live="polite">
        <p className="text-sm font-extrabold text-slate-900">{t(`${tab.id}.title`)}</p>
        <ul className="mt-2 space-y-2.5">
          {tab.bars.map((bar, i) => (
            <li key={i}>
              <span className="flex justify-between gap-3 text-xs font-semibold text-slate-700">
                {t(`${tab.id}.r${i + 1}`)}
                <span className="font-extrabold text-slate-900">{t(`${tab.id}.x${i + 1}`)}</span>
              </span>
              <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-slate-200">
                <span
                  className={`block h-full rounded-full transition-all duration-700 ${tab.id === "aging" && i === 2 ? "bg-orange-500" : tab.id === "revenue" ? "bg-emerald-600" : "bg-brand-solid"}`}
                  style={{ width: `${bar}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-2 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
