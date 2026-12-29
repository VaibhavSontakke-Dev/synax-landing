"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const TASKS = ["development", "testing", "support", "meeting", "admin"] as const;

/** The ERP's daily work log in small: hours, overtime, task type and whether it is billable. */
export function DailyLog() {
  const t = useTranslations("FeaturePage.timesheets.try");
  const [task, setTask] = useState<(typeof TASKS)[number]>("development");
  const [hours, setHours] = useState(8);
  const [extra, setExtra] = useState(0);
  const [billable, setBillable] = useState(true);
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {TASKS.map((v) => (
          <button key={v} type="button" aria-pressed={task === v} onClick={() => setTask(v)} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${task === v ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
            {t(v)}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className={box}>
          {t("hours", { n: hours })}
          <input type="range" min={1} max={12} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("overtime", { n: extra })}
          <input type="range" min={0} max={6} value={extra} onChange={(e) => setExtra(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={`${box} flex cursor-pointer items-center justify-center gap-2 text-sm`}>
          <input type="checkbox" checked={billable} onChange={(e) => setBillable(e.target.checked)} className="size-4 cursor-pointer accent-orange-500" />
          {t("billable")}
        </label>
      </div>
      <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-bold text-slate-900" aria-live="polite">
        {t("saved", { hours, extra, task: t(task), bill: t(billable ? "billable" : "notBillable") })}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
