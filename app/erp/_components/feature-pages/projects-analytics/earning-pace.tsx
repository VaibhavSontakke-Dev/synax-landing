"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { rupees } from "./money";

const DAYS = 20;
const MONTH_VALUE = 400000;
const PER_DAY = MONTH_VALUE / DAYS;
const START = Array.from({ length: DAYS }, (_, i) => ![5, 6, 11, 12, 13, 18].includes(i));
const W = 400;
const H = 72;
const x = (day: number) => (day / DAYS) * W;
const y = (value: number) => H - 4 - (value / MONTH_VALUE) * (H - 8);

/**
 * The hero picture of Analytics: what a project has earned from its timesheets against the pace of its contract, and
 * the two signals the ERP raises when weekdays have no hours. It fills the missing days until touched. Sample data.
 */
export function EarningPace() {
  const t = useTranslations("FeaturePage.projectAnalytics.pace");
  const [filled, setFilled] = useState(START);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setFilled((v) => {
        const gap = v.indexOf(false);
        return gap < 0 ? START : v.map((f, i) => (i === gap ? true : f));
      });
    }, 1300);
    return () => window.clearInterval(id);
  }, [held]);

  const missing = filled.filter((f) => !f).length;
  const earned = (DAYS - missing) * PER_DAY;
  const points = filled.reduce<number[]>((list, f) => [...list, list[list.length - 1] + (f ? PER_DAY : 0)], [0]);
  const line = points.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="flex flex-wrap justify-between gap-2 text-sm font-extrabold text-slate-900">
        <span>{t("title")}</span>
        <span className="text-xs font-semibold text-slate-600">{t("value", { amount: rupees(MONTH_VALUE) })}</span>
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={t("chart", { earned: rupees(earned), due: rupees(MONTH_VALUE) })}>
        <line x1={x(0)} y1={y(0)} x2={x(DAYS)} y2={y(MONTH_VALUE)} className="stroke-slate-400" strokeWidth="2" strokeDasharray="6 5" />
        <polyline points={line} fill="none" className="stroke-orange-500" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <p className="flex gap-4 text-[11px] font-semibold text-slate-600">
        <span><span className="mr-1 inline-block h-1 w-4 bg-orange-500 align-middle" />{t("earned", { amount: rupees(earned) })}</span>
        <span><span className="mr-1 inline-block w-4 border-t-2 border-dashed border-slate-400 align-middle" />{t("pace")}</span>
      </p>
      <div className="mt-2 grid grid-cols-10 gap-1">
        {filled.map((f, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={f}
            aria-label={t("day", { n: i + 1 })}
            onClick={() => {
              setHeld(true);
              setFilled((v) => v.map((d, k) => (k === i ? !d : d)));
            }}
            className={`cursor-pointer rounded-md border py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${f ? "border-emerald-600 bg-emerald-600 text-white dark:text-[#0b1220]" : "border-dashed border-orange-400 bg-orange-50 text-accent-strong"}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className={`mt-2 grid gap-1.5 ${missing ? "sm:grid-cols-2" : ""}`} aria-live="polite">
        {missing ? (
          <>
            <p className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-slate-800">
              <b>{t("behind")}</b> · {t("behindText", { n: Math.round((earned / MONTH_VALUE) * 100) })}
            </p>
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800">
              <b>{t("missing")}</b> · {t("missingText", { n: missing, amount: rupees(missing * PER_DAY) })}
            </p>
          </>
        ) : (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center text-xs font-bold text-slate-900">{t("onPace")}</p>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
