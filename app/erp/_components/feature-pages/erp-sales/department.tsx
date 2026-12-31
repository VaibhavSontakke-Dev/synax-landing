"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Screen } from "./table";

type Feature = { name: string; what: string; why: string; how: string; solves: string; screen: { title: string; cols: string[]; rows: string[][] } };
const PARTS = ["what", "why", "how", "solves"] as const;

/** One department's features as tabs: what each does, why, how and what it solves, beside its screen. */
export function Department({ id }: { id: "sales" | "purchase" | "stores" }) {
  const t = useTranslations("FeaturePage.sales");
  const features = t.raw(`${id}.features`) as Feature[];
  const [at, setAt] = useState(0);
  const f = features[at];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {features.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-brand-solid bg-brand-solid text-white" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2" aria-live="polite">
        <dl className="grid gap-4 sm:grid-cols-2">
          {PARTS.map((part) => (
            <div key={part} className="border-l-2 border-orange-300 pl-4">
              <dt className="text-xs font-bold tracking-wide text-brand uppercase">{t(`parts.${part}`)}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-slate-700">{f[part]}</dd>
            </div>
          ))}
        </dl>
        <Screen title={f.screen.title} sample={t("sample")} cols={f.screen.cols} rows={f.screen.rows} />
      </div>
    </div>
  );
}
