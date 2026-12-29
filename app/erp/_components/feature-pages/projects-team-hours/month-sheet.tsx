"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const MARKS = ["full", "long", "paid", "unpaid", "holiday"] as const;
type Mark = (typeof MARKS)[number];
const HOURS: Record<Mark, number> = { full: 8, long: 10, paid: 0, unpaid: 0, holiday: 0 };
const STYLE: Record<Mark, string> = {
  full: "border-slate-200 bg-surface text-slate-900",
  long: "border-brand bg-brand-solid text-white",
  paid: "border-orange-300 bg-orange-50 text-accent-strong",
  unpaid: "border-accent-strong bg-accent-strong text-white dark:text-[#0b1220]",
  holiday: "border-emerald-600 bg-emerald-600 text-white dark:text-[#0b1220]",
};
const MONTH: Mark[] = Array.from({ length: 20 }, () => "full");
/** What plays until the visitor touches it: one day after another is marked. */
const SCRIPT: [number, Mark][] = [
  [2, "long"],
  [6, "paid"],
  [11, "holiday"],
  [15, "unpaid"],
];

/**
 * The hero picture of Team & hours: a month of one project's daily timesheet. Choose a mark, click a day, and the
 * month's totals follow. As in the ERP, a project's paid leave allowance for the month cannot be passed. Sample data.
 */
export function MonthSheet() {
  const t = useTranslations("FeaturePage.teamHours.sheet");
  const [days, setDays] = useState<Mark[]>(MONTH);
  const [mark, setMark] = useState<Mark>("paid");
  const [blocked, setBlocked] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = window.setInterval(() => {
      const step = SCRIPT[n % (SCRIPT.length + 1)];
      setDays((v) => (step ? v.map((m, i) => (i === step[0] ? step[1] : m)) : MONTH));
      n += 1;
    }, 1400);
    return () => window.clearInterval(id);
  }, [held]);

  const count = (m: Mark) => days.filter((d) => d === m).length;
  const apply = (at: number) => {
    setHeld(true);
    const full = mark === "paid" && days[at] !== "paid" && days.includes("paid");
    setBlocked(full);
    if (!full) setDays((v) => v.map((m, i) => (i === at ? mark : m)));
  };
  const totals = [
    { label: t("worked"), value: count("full") + count("long") },
    { label: t("hours"), value: days.reduce((sum, m) => sum + HOURS[m], 0) },
    { label: t("paid"), value: count("paid") },
    { label: t("unpaid"), value: count("unpaid") },
    { label: t("holiday"), value: count("holiday") },
  ];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="flex flex-wrap justify-between gap-2 text-sm font-extrabold text-slate-900">
        <span>{t("title")}</span>
        <span className="text-xs font-semibold text-slate-600">{t("allowance")}</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {MARKS.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mark === m}
            onClick={() => {
              setHeld(true);
              setBlocked(false);
              setMark(m);
            }}
            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${STYLE[m]} ${mark === m ? "ring-2 ring-orange-500 ring-offset-1" : ""}`}
          >
            {t(m)}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {days.map((m, i) => (
          <button key={i} type="button" aria-label={t("day", { n: i + 1, mark: t(m) })} onClick={() => apply(i)} className={`cursor-pointer rounded-lg border py-1 text-center focus-visible:outline-2 focus-visible:outline-orange-500 ${STYLE[m]}`}>
            <span className="block text-[10px] font-semibold">{i + 1}</span>
            <span className="block text-xs font-extrabold">{HOURS[m] ? `${HOURS[m]} h` : t(`${m}Short`)}</span>
          </button>
        ))}
      </div>
      <dl className="mt-3 grid grid-cols-5 gap-1.5 text-center">
        {totals.map((x) => (
          <div key={x.label} className="rounded-lg border border-slate-200 bg-slate-50 py-1">
            <dt className="text-[10px] font-semibold text-slate-600">{x.label}</dt>
            <dd className="text-base font-extrabold text-slate-900 tabular-nums">{x.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs" aria-live="polite">
        <span className={blocked ? "font-bold text-accent-strong" : "font-bold text-slate-900"}>{blocked ? t("noPaid") : t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
