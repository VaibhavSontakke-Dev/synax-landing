"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Screen } from "../erp-sales/table";

type Tab = { tab: string; title: string; text: string; cols: string[]; rows: string[][] };

/** One sample batch read four ways: its formula, weighing report, route and test, and where it was used. */
export function BatchRecord() {
  const t = useTranslations("FeaturePage.rubber");
  const tabs = t.raw("record.tabs") as Tab[];
  const [at, setAt] = useState(0);
  const x = tabs[at];

  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-slate-200">
        {tabs.map((tab, i) => (
          <button
            key={tab.tab}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`-mb-px cursor-pointer border-b-2 pb-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 text-slate-900" : "border-transparent text-slate-500 hover:text-brand"}`}
          >
            {tab.tab}
          </button>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]" aria-live="polite">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">{x.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{x.text}</p>
        </div>
        <Screen title={t("record.id")} sample={t("sample")} cols={x.cols} rows={x.rows} />
      </div>
    </div>
  );
}
