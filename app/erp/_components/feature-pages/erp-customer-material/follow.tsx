"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/** The 100 kg of the sample bar, in four parts. */
const SEGMENTS = [
  { key: "sent", kg: 52, colour: "bg-emerald-500" },
  { key: "scrap", kg: 8, colour: "bg-red-500" },
  { key: "floor", kg: 10, colour: "bg-amber-500" },
  { key: "store", kg: 30, colour: "bg-sky-400" },
] as const;
/** Which parts each view of the material is about. */
const LIT = [
  ["sent", "scrap", "floor", "store"],
  ["sent", "scrap", "floor", "store"],
  ["sent", "scrap", "floor"],
  ["sent", "scrap"],
  ["floor", "store"],
  ["sent", "scrap", "floor", "store"],
];

type View = { tab: string; title: string; text: string; rows: [string, string][] };

/** One sample material, looked at six ways, with the quantities it concerns lit up. */
export function Follow() {
  const t = useTranslations("FeaturePage.customerMaterial.follow");
  const views = t.raw("views") as View[];
  const [at, setAt] = useState(0);
  const v = views[at];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-base font-extrabold text-slate-900">{t("material")}</p>
        <p className="text-sm font-semibold text-slate-600">{t("customer")}</p>
      </div>
      <div className="mt-4 flex h-12 gap-0.5 overflow-hidden rounded-xl">
        {SEGMENTS.map((s) => (
          <span
            key={s.key}
            className={`flex items-center justify-center text-sm font-extrabold text-white transition-opacity duration-500 ${s.colour} ${LIT[at].includes(s.key) ? "" : "opacity-20"}`}
            style={{ width: `${s.kg}%` }}
          >
            {s.kg}
          </span>
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        {SEGMENTS.map((s) => (
          <li key={s.key} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <span className={`size-2.5 rounded-sm ${s.colour}`} aria-hidden="true" /> {t(`segments.${s.key}`)}: {s.kg} kg
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed font-semibold text-slate-900">{t("sums")}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {views.map((x, i) => (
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
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" aria-live="polite">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">{v.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
        </div>
        <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {v.rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
              <dt className="font-semibold text-slate-600">{label}</dt>
              <dd className="text-right font-extrabold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-3 text-[11px] text-slate-500">{t("note")}</figcaption>
    </figure>
  );
}
