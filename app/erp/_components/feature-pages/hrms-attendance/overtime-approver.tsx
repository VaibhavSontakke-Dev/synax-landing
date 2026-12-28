"use client";

import { useState } from "react";
import { Check, MousePointerClick, RotateCcw, X } from "lucide-react";
import { useTranslations } from "next-intl";

/** Sample overtime requests: initials and hours asked for. */
const REQUESTS = [
  { who: "RK", hours: 2 },
  { who: "SP", hours: 3 },
  { who: "AM", hours: 1.5 },
  { who: "VN", hours: 2.5 },
];

/** The visitor plays the approver: say yes or no to each request and see what reaches payroll. */
export function OvertimeApprover() {
  const t = useTranslations("FeaturePage.attendance.try");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const total = REQUESTS.reduce((sum, r) => sum + (done[r.who] ? r.hours : 0), 0);
  const waiting = REQUESTS.filter((r) => done[r.who] === undefined).length;

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {REQUESTS.map((r) => {
          const state = done[r.who];
          return (
            <li key={r.who} className={`rounded-xl border p-3 transition-colors ${state === undefined ? "border-slate-200 bg-slate-50" : state ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"}`}>
              <p className="text-sm font-bold text-slate-900">{r.who}</p>
              <p className="text-xs text-slate-600">{t("asked", { n: r.hours })}</p>
              {state === undefined ? (
                <div className="mt-2 flex gap-2">
                  <button type="button" onClick={() => setDone({ ...done, [r.who]: true })} className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-brand-solid px-2 py-2 text-xs font-bold text-white hover:bg-brand-solid-hover">
                    <Check className="size-3.5" aria-hidden="true" /> {t("approve")}
                  </button>
                  <button type="button" aria-label={t("reject")} onClick={() => setDone({ ...done, [r.who]: false })} className="flex cursor-pointer items-center rounded-lg border border-slate-300 bg-surface px-2.5 text-slate-600 hover:bg-red-50">
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <p className={`mt-2 py-2 text-xs font-bold ${state ? "text-emerald-700" : "text-red-700"}`}>{state ? t("yes") : t("no")}</p>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p className="text-sm font-bold text-slate-900" aria-live="polite">{t("total", { n: total })}</p>
        <p className="text-xs font-semibold text-slate-600">{t("waiting", { n: waiting })}</p>
        <button type="button" onClick={() => setDone({})} className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand hover:underline">
          <RotateCcw className="size-3.5" aria-hidden="true" /> {t("reset")}
        </button>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
