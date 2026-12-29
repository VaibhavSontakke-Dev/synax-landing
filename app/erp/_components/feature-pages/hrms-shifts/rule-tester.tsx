"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** Sample shifts: start time in minutes from midnight. */
const SHIFTS = [360, 540, 1320];
const GRACES = [0, 5, 10, 15];
const HALF_DAY_AFTER = 120;

const clock = (m: number) => {
  const d = (m + 1440) % 1440;
  return `${String(Math.floor(d / 60)).padStart(2, "0")}:${String(d % 60).padStart(2, "0")}`;
};

/**
 * The hero picture of Shifts & policies: one rule, tried out. The visitor picks a shift, sets the grace time and
 * moves the punch-in; the verdict follows the rule. The punch-in moves by itself until touched. Sample data.
 */
export function RuleTester() {
  const t = useTranslations("FeaturePage.shifts.rule");
  const [shift, setShift] = useState(1);
  const [grace, setGrace] = useState(10);
  const [after, setAfter] = useState(5);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = [-10, 5, 10, 25, 60, 135];
    let i = 0;
    const id = window.setInterval(() => setAfter(steps[++i % steps.length]), 1600);
    return () => window.clearInterval(id);
  }, [held]);

  const verdict = after <= 0 ? "onTime" : after <= grace ? "grace" : after <= HALF_DAY_AFTER ? "late" : "half";
  const look = {
    onTime: "bg-emerald-600 text-white dark:text-[#0b1220]",
    grace: "bg-sky-100 text-brand",
    late: "bg-accent-strong text-white dark:text-[#0b1220]",
    half: "bg-red-600 text-white",
  }[verdict];
  const chip = "cursor-pointer rounded-lg border px-3 py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";
  const on = "border-brand bg-brand-solid text-white";
  const off = "border-slate-300 bg-surface text-slate-700 hover:bg-sky-50";

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-bold text-slate-600">{t("shift")}</p>
            <div className="mt-1 grid grid-cols-3 gap-2">
              {SHIFTS.map((start, i) => (
                <button key={start} type="button" aria-pressed={shift === i} onClick={() => setShift(i)} className={`${chip} ${shift === i ? on : off}`}>
                  {t(`s${i + 1}`)}
                  <span className="block font-semibold opacity-80">{clock(start)}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-600">{t("graceLabel")}</p>
            <div className="mt-1 grid grid-cols-4 gap-2">
              {GRACES.map((g) => (
                <button key={g} type="button" aria-pressed={grace === g} onClick={() => setGrace(g)} className={`${chip} ${grace === g ? on : off}`}>
                  {t("min", { n: g })}
                </button>
              ))}
            </div>
          </div>
          <label className="block text-xs font-bold text-slate-600">
            {t("punchLabel")}
            <input
              type="range"
              min={-15}
              max={150}
              step={5}
              value={after}
              aria-valuetext={clock(SHIFTS[shift] + after)}
              onPointerDown={() => setHeld(true)}
              onKeyDown={() => setHeld(true)}
              onChange={(e) => setAfter(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-orange-500"
            />
          </label>
        </div>

        <div className={`flex flex-col items-center justify-center rounded-2xl p-4 text-center transition-colors duration-300 ${look}`} aria-live="polite">
          <p className="text-xs font-semibold">{t("punched")}</p>
          <p className="text-4xl font-extrabold tabular-nums">{clock(SHIFTS[shift] + after)}</p>
          <p className="mt-2 text-xl font-extrabold">{t(verdict)}</p>
          <p className="mt-1 text-xs font-semibold">{t(`${verdict}Why`)}</p>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
