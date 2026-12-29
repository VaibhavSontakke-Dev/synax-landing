"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** A typed value kept inside its limits; an empty or odd entry falls back to the lowest. */
const within = (text: string, min: number, max: number) => Math.min(max, Math.max(min, Number(text) || min));

/** The visitor sets their own shift length and time per part, then stoppage, output and rejection, and sees availability, performance, quality and OEE. */
export function OeeCheck() {
  const t = useTranslations("FeaturePage.machines.try");
  const [shiftText, setShift] = useState("480");
  const [cycleText, setCycle] = useState("4");
  const [stoppedRaw, setStopped] = useState(60);
  const [made, setMade] = useState(90);
  const [bad, setBad] = useState(4);
  const shift = within(shiftText, 60, 1440);
  const cycle = within(cycleText, 0.5, 60);
  // At least half an hour of running is left, so the figures stay meaningful.
  const stopped = Math.min(stoppedRaw, shift - 30);
  const run = shift - stopped;
  const possible = Math.floor(run / cycle);
  const parts = Math.min(made, possible);
  const rejected = Math.min(bad, parts);
  const a = run / shift;
  const p = (parts * cycle) / run;
  const q = parts ? (parts - rejected) / parts : 0;
  const inputs = [
    { key: "stopped", value: stopped, set: setStopped, max: shift - 30, step: 10 },
    { key: "made", value: parts, set: setMade, max: possible, step: 1 },
    { key: "bad", value: rejected, set: setBad, max: Math.min(50, parts), step: 1 },
  ];
  const results = [
    { key: "a", v: a },
    { key: "p", v: p },
    { key: "q", v: q },
    { key: "oee", v: a * p * q },
  ];

  const fields = [
    { key: "shift", text: shiftText, set: setShift, value: shift, min: 60, max: 1440, step: 30 },
    { key: "cycle", text: cycleText, set: setCycle, value: cycle, min: 0.5, max: 60, step: 0.5 },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {fields.map((i) => (
          <label key={i.key} className="rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs font-semibold text-slate-700">
            {t(i.key)}
            <input
              type="number"
              inputMode="decimal"
              min={i.min}
              max={i.max}
              step={i.step}
              value={i.text}
              onChange={(e) => i.set(e.target.value)}
              onBlur={() => i.set(String(i.value))}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-surface px-3 py-1.5 text-base font-extrabold text-slate-900 tabular-nums focus-visible:outline-2 focus-visible:outline-orange-500"
            />
          </label>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {inputs.map((i) => (
          <label key={i.key} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
            {t(i.key, { n: i.value })}
            <input type="range" min={0} max={i.max} step={i.step} value={i.value} onChange={(e) => i.set(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
          </label>
        ))}
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-center sm:grid-cols-4" aria-live="polite">
        {results.map((r) => (
          <div key={r.key} className={`rounded-xl border p-3 ${r.key === "oee" ? "border-orange-500 bg-orange-50" : "border-slate-200 bg-slate-50"}`}>
            <dd className="text-2xl font-extrabold text-slate-900 tabular-nums">{Math.round(r.v * 100)}%</dd>
            <dt className="text-xs font-semibold text-slate-600">{t(r.key)}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
