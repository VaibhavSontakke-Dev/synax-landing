"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
const CATEGORIES = ["LTP", "DTS", "PRT", "SRV", "FUR"];
const LOCATIONS = ["KSN", "KHD", "TRM", "QLT", "PRD", "MNT"];

/**
 * The hero picture of Asset details: the ERP's "Asset code" block. In Auto mode the asset number is AST, the category
 * code, the location code and a three digit running number. It moves through the codes until touched.
 */
export function CodeBuilder() {
  const t = useTranslations("FeaturePage.assetDetails.hero");
  const [category, setCategory] = useState(0);
  const [location, setLocation] = useState(1);
  const [run, setRun] = useState(1);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setRun((v) => (v % 9) + 1);
      setCategory((v) => (v + 1) % CATEGORIES.length);
      setLocation((v) => (v + 1) % LOCATIONS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [held]);

  const number = String(run).padStart(3, "0");
  const chips = (label: string, list: string[], at: number, set: (i: number) => void) => (
    <div>
      <p className="text-[11px] font-semibold text-slate-600">{label}</p>
      <div className="mt-1 flex flex-wrap gap-1">
        {list.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-pressed={at === i}
            onClick={() => {
              setHeld(true);
              set(i);
            }}
            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${at === i ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
  const parts = [
    { value: "AST", label: t("asset") },
    { value: CATEGORIES[category], label: t("category") },
    { value: LOCATIONS[location], label: t("location") },
    { value: number, label: t("run") },
  ];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_0.8fr]">
        {chips(t("category"), CATEGORIES, category, setCategory)}
        {chips(t("location"), LOCATIONS, location, setLocation)}
        <label className="block text-[11px] font-semibold text-slate-600">
          {t("run")}
          <input
            type="number"
            min={1}
            max={999}
            value={run}
            onChange={(e) => {
              setHeld(true);
              setRun(Math.min(999, Math.max(1, Math.round(Number(e.target.value)) || 1)));
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-surface px-2 py-1.5 text-xs font-bold text-slate-900"
          />
        </label>
      </div>
      <p className="mt-3 text-[11px] font-semibold text-slate-600">{t("number")}</p>
      <div className="mt-1 grid grid-cols-4 gap-1.5 text-center" aria-live="polite">
        {parts.map((p, i) => (
          <div key={p.label} className={`rounded-2xl border py-3 ${i ? "border-orange-300 bg-orange-50" : "border-slate-200 bg-slate-50"}`}>
            <span className="block text-xl font-extrabold tracking-wider text-slate-900 sm:text-3xl">{p.value}</span>
            <span className="block text-[10px] font-semibold text-slate-600">{p.label}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
