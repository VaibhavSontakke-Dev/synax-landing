"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Screen } from "../erp-sales/table";

type View = { name: string; answers: string; cols: string[]; rows: string[][] };
/** Sample pieces held at each plant location, in the order of the location names in the messages. */
const HELD = [120, 210, 96, 45, 12, 8, 160, 95];

/** What a manager opens: three reports, pieces by location, and the card's read-only QR status. */
export function Visibility() {
  const t = useTranslations("FeaturePage.routeCards.visibility");
  const sample = useTranslations("FeaturePage.routeCards")("sample");
  const views = t.raw("views") as View[];
  const [at, setAt] = useState(0);
  const view = views[at];
  const places = t.raw("places") as string[];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {views.map((v, i) => (
          <button
            key={v.name}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-brand-solid bg-brand-solid text-white" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
          >
            {v.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-lg font-bold text-slate-900" aria-live="polite">
        {view.answers}
      </p>
      <div className="mt-4">
        {/* A view without columns is the location chart. */}
        {view.cols.length ? (
          <Screen title={view.name} sample={sample} cols={view.cols} rows={view.rows} />
        ) : (
          <figure className="rounded-2xl border border-slate-200 bg-surface p-5 shadow-xl">
            <ul className="space-y-2.5">
              {places.map((place, i) => (
                <li key={place} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-3 text-xs font-bold text-slate-700">
                  {place}
                  <span className="h-4 overflow-hidden rounded bg-slate-100">
                    <span className="block h-full rounded bg-brand-solid" style={{ width: `${(HELD[i] / Math.max(...HELD)) * 100}%` }} />
                  </span>
                  <span className="text-right text-slate-900 tabular-nums">{HELD[i]}</span>
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-right text-[11px] text-slate-500">{sample}</figcaption>
          </figure>
        )}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{t("note")}</p>
    </div>
  );
}
