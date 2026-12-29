"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const STATUSES = ["notStarted", "inProgress", "completed"] as const;
const PROJECTS = [
  { id: "a", status: "inProgress" },
  { id: "b", status: "inProgress" },
  { id: "c", status: "notStarted" },
  { id: "d", status: "completed" },
] as const;

/** The project list by the three statuses of the ERP's form. */
export function StatusList() {
  const t = useTranslations("FeaturePage.projectSetup.try");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("inProgress");

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${status === s ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
            {t(s)} · {PROJECTS.filter((p) => p.status === s).length}
          </button>
        ))}
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite">
        {PROJECTS.filter((p) => p.status === status).map((p) => (
          <li key={p.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            <span className="block text-sm font-extrabold text-slate-900">{t(p.id)}</span>
            {t(`${p.id}Text`)}
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
