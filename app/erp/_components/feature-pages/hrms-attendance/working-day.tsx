"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** A sample shift, times in minutes from midnight. No `in` means on leave. */
const PEOPLE: { who: string; in?: number; out?: number }[] = [
  { who: "RK", in: 525, out: 1080 },
  { who: "SP", in: 535, out: 1200 },
  { who: "AM", in: 540, out: 1080 },
  { who: "VN", in: 600, out: 1080 },
  { who: "DJ", in: 530, out: 1140 },
  { who: "PT" },
  { who: "MS", in: 540, out: 1080 },
  { who: "NK", in: 585, out: 1080 },
];
const FIRST = 480;
const LAST = 1200;
const LATE_AFTER = 555;
const SHIFT_END = 1080;

type State = "present" | "late" | "leave" | "notin" | "left" | "overtime";

const LOOK: Record<State, { card: string; dot: string }> = {
  present: { card: "border-emerald-200 bg-emerald-50", dot: "bg-emerald-600" },
  late: { card: "border-orange-200 bg-orange-50", dot: "bg-accent-strong" },
  overtime: { card: "border-sky-200 bg-sky-100", dot: "bg-brand-solid" },
  leave: { card: "border-red-200 bg-red-50", dot: "bg-red-600" },
  notin: { card: "border-dashed border-slate-300 bg-surface", dot: "bg-slate-300" },
  left: { card: "border-slate-200 bg-slate-100", dot: "bg-slate-400" },
};

const stateAt = (p: (typeof PEOPLE)[number], now: number): State => {
  if (p.in === undefined) return "leave";
  if (now < p.in) return "notin";
  if (now >= (p.out ?? SHIFT_END)) return "left";
  if (now >= SHIFT_END) return "overtime";
  return p.in > LATE_AFTER ? "late" : "present";
};

const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/**
 * The hero picture of Attendance & leave: one working day. The visitor drags the clock and watches people punch
 * in, run late, stay for overtime and leave. It runs by itself until touched. Sample data.
 */
export function WorkingDay() {
  const t = useTranslations("FeaturePage.attendance.day");
  const [now, setNow] = useState(570);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setNow((m) => (m >= LAST ? FIRST : m + 15)), 450);
    return () => window.clearInterval(id);
  }, [held]);

  const states = PEOPLE.map((p) => stateAt(p, now));
  const count = (...which: State[]) => states.filter((s) => which.includes(s)).length;
  const moment = now < 540 ? 1 : now < 600 ? 2 : now < SHIFT_END ? 3 : 4;
  const totals = [
    { key: "present", n: count("present", "late", "overtime"), colour: "text-emerald-600" },
    { key: "late", n: count("late"), colour: "text-accent-strong" },
    { key: "leave", n: count("leave"), colour: "text-red-700" },
    { key: "overtime", n: count("overtime"), colour: "text-brand" },
  ] as const;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl sm:p-4">
      <div className="grid gap-4 sm:grid-cols-[13rem_1fr] sm:items-center">
        {/* The clock */}
        <div className="mx-auto text-center">
          <svg viewBox="0 0 120 120" className="mx-auto size-32" aria-hidden="true">
            <circle cx="60" cy="60" r="55" fill="none" strokeWidth="6" className="stroke-slate-200" />
            <circle cx="60" cy="60" r="55" fill="none" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray={`${((now - FIRST) / (LAST - FIRST)) * 100} 100`} transform="rotate(-90 60 60)" className={now >= SHIFT_END ? "stroke-orange-500" : "stroke-emerald-600"} />
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1="60" y1="12" x2="60" y2="17" strokeWidth="2" transform={`rotate(${i * 30} 60 60)`} className="stroke-slate-400" />
            ))}
            <line x1="60" y1="60" x2="60" y2="34" strokeWidth="5" strokeLinecap="round" transform={`rotate(${now / 2} 60 60)`} className="stroke-slate-800" />
            <line x1="60" y1="60" x2="60" y2="21" strokeWidth="3" strokeLinecap="round" transform={`rotate(${(now % 60) * 6} 60 60)`} className="stroke-orange-500" />
            <circle cx="60" cy="60" r="4" className="fill-slate-800" />
          </svg>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">{clock(now)}</p>
        </div>

        {/* The people */}
        <ul className="grid grid-cols-4 gap-2">
          {PEOPLE.map((p, i) => (
            <li key={p.who} className={`rounded-xl border p-2 text-center transition-colors duration-300 ${LOOK[states[i]].card}`}>
              <span className="flex items-center justify-center gap-1.5 text-sm font-bold text-slate-900">
                <span className={`size-2 shrink-0 rounded-full ${LOOK[states[i]].dot}`} />
                {p.who}
              </span>
              <span className="mt-0.5 block truncate text-[10px] font-semibold text-slate-600 sm:text-xs">{t(states[i])}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3">
        <p className="mb-1 flex justify-between gap-3 text-xs font-semibold text-slate-600">
          <span>{t("hint")}</span>
          <span className="tabular-nums">{clock(FIRST)} – {clock(LAST)}</span>
        </p>
        <input
          type="range"
          min={FIRST}
          max={LAST}
          step={15}
          value={now}
          aria-label={t("hint")}
          aria-valuetext={clock(now)}
          onPointerDown={() => setHeld(true)}
          onKeyDown={() => setHeld(true)}
          onChange={(e) => setNow(Number(e.target.value))}
          className="w-full cursor-pointer accent-orange-500"
        />
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center">
        {totals.map((x) => (
          <p key={x.key}>
            <span className={`block text-xl font-extrabold ${x.colour}`}>{x.n}</span>
            <span className="block text-[10px] font-semibold text-slate-600 sm:text-xs">{t(x.key)}</span>
          </p>
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t(`m${moment}`)}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
