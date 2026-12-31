"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Screen } from "../erp-sales/table";

type Group = { name: string; does: string; why: string; how: string; value: string; screen: { title: string; cols: string[]; rows: string[][] } };

/** Six capabilities, one at a time: four answers beside the screen they are about. */
export function Capabilities({ root = "FeaturePage.customerMaterial" }: { root?: string }) {
  const t = useTranslations(root);
  const groups = t.raw("capabilities.groups") as Group[];
  const [at, setAt] = useState(0);
  const g = groups[at];

  return (
    <div className="grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <ul className="flex flex-wrap gap-2 lg:block lg:space-y-1">
        {groups.map((x, i) => (
          <li key={x.name}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`w-full cursor-pointer rounded-lg border-l-4 px-3 py-2.5 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 bg-orange-50 text-slate-900" : "border-transparent text-slate-600 hover:bg-orange-50"}`}
            >
              {x.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="min-w-0" aria-live="polite">
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {(["does", "why", "how", "value"] as const).map((k) => (
            <div key={k} className="border-t-2 border-orange-300 pt-3">
              <dt className="text-xs font-bold text-slate-500 uppercase">{t(`capabilities.parts.${k}`)}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">{g[k]}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5">
          <Screen title={g.screen.title} sample={t("sample")} cols={g.screen.cols} rows={g.screen.rows} />
        </div>
      </div>
    </div>
  );
}
