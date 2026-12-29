"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const STATUSES = ["draft", "submitted", "approved", "rejected"] as const;
type Status = (typeof STATUSES)[number];
type Week = { n: number; hours: number; status: Status; invoiced?: boolean };

const START: Week[] = [
  { n: 1, hours: 40, status: "approved", invoiced: true },
  { n: 2, hours: 40, status: "approved" },
  { n: 3, hours: 36, status: "draft" },
];

/**
 * The hero picture of Timesheets: a new weekly entry on the left, the list on the right. As in the ERP, submitted or
 * approved hours that are not yet invoiced are offered for billing. It plays until touched. Sample data.
 */
export function WeekEntry() {
  const t = useTranslations("FeaturePage.timesheets.entry");
  const [hours, setHours] = useState(40);
  const [status, setStatus] = useState<Status>("submitted");
  const [added, setAdded] = useState<Week | null>(null);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAdded((w) => (w ? null : { n: 4, hours: 40, status: "submitted" })), 2600);
    return () => window.clearInterval(id);
  }, [held]);
  const weeks = added ? [...START, added] : START;
  const ready = weeks.filter((w) => !w.invoiced && (w.status === "submitted" || w.status === "approved")).reduce((sum, w) => sum + w.hours, 0);

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-[1fr_1.1fr]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-sm font-extrabold text-slate-900">{t("new")}</p>
          <label className="mt-1 block text-xs font-semibold text-slate-600">
            {t("hours", { n: hours })}
            <input
              type="range"
              min={8}
              max={60}
              value={hours}
              onChange={(e) => {
                setHeld(true);
                setHours(Number(e.target.value));
              }}
              className="mt-1 w-full cursor-pointer accent-orange-500"
            />
          </label>
          <div className="mt-1 grid grid-cols-2 gap-1.5">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={status === s}
                onClick={() => {
                  setHeld(true);
                  setStatus(s);
                }}
                className={`cursor-pointer rounded-lg border px-2 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${status === s ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}
              >
                {t(s)}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setHeld(true);
              setAdded({ n: 4, hours, status });
            }}
            className="mt-2 w-full cursor-pointer rounded-xl bg-emerald-600 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:text-[#0b1220]"
          >
            {t("submit")}
          </button>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <ul className="space-y-1.5">
            {weeks.map((w) => (
              <li key={w.n} className={`flex items-center justify-between gap-2 rounded-lg border bg-surface px-2.5 py-1.5 text-xs font-bold text-slate-900 ${w.n === 4 ? "border-orange-500" : "border-slate-200"}`}>
                <span className="mr-auto">{t("week", { n: w.n })}</span>
                <span className="tabular-nums">{w.hours} h</span>
                <span className={`w-20 rounded-full px-2 py-0.5 text-center text-[11px] ${w.invoiced ? "bg-emerald-600 text-white dark:text-[#0b1220]" : "bg-orange-50 text-accent-strong"}`}>{t(w.invoiced ? "invoiced" : w.status)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 rounded-xl bg-brand-solid p-2 text-center text-white" aria-live="polite">
            <span className="block text-2xl font-extrabold tabular-nums">{ready} h</span>
            <span className="text-xs font-semibold">{t("ready")}</span>
          </p>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
