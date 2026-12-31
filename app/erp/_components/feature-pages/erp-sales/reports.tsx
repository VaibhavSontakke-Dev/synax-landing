"use client";

import { useState } from "react";
import { FileBarChart } from "lucide-react";
import { useTranslations } from "next-intl";
import { Screen } from "./table";

type Report = { name: string; answers: string; cols: string[]; rows: string[][] };

/** The registers an owner opens, one at a time. */
export function Reports() {
  const t = useTranslations("FeaturePage.sales");
  const items = t.raw("reports.items") as Report[];
  const [at, setAt] = useState(0);
  const r = items[at];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <ul className="space-y-2">
        {items.map((x, i) => (
          <li key={x.name}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex w-full cursor-pointer gap-3 rounded-xl border p-3 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 bg-orange-50 shadow-md" : "border-slate-200 bg-surface hover:border-orange-300"}`}
            >
              <FileBarChart className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <span className="block text-sm font-bold text-slate-900">{x.name}</span>
                <span className="block text-xs leading-snug text-slate-600">{x.answers}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Screen title={r.name} sample={t("sample")} cols={r.cols} rows={r.rows} />
    </div>
  );
}
