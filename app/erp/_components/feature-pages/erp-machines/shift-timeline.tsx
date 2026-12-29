"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** Each machine's shift as [percent of the shift, state] slices: r running, i idle, s stopped. */
const MACHINES = [
  { name: "CNC T-02", slices: [[30, "r"], [8, "i"], [34, "r"], [6, "s"], [22, "r"]] },
  { name: "VMC M-03", slices: [[18, "r"], [20, "s"], [40, "r"], [10, "i"], [12, "r"]] },
  { name: "VMC M-04", slices: [[52, "r"], [6, "i"], [14, "r"], [18, "s"], [10, "r"]] },
] as const;
const COLOUR = { r: "bg-emerald-600", i: "bg-orange-400", s: "bg-red-600" };
const STOPS = ["1-1", "0-3", "2-3"];

/**
 * The hero picture of Machine monitoring: one shift of three machines filling up as the clock moves. A red slice is a
 * stop; picking it shows who stopped, for how long, and lets the visitor give the reason. Sample data.
 */
export function ShiftTimeline() {
  const t = useTranslations("FeaturePage.machines.line");
  const [now, setNow] = useState(100);
  const [pick, setPick] = useState(STOPS[0]);
  const [reasons, setReasons] = useState<Record<string, number>>({});
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setNow((n) => (n >= 130 ? 0 : n + 2)), 140);
    return () => window.clearInterval(id);
  }, [held]);
  const shown = Math.min(now, 100);
  const [m, s] = pick.split("-").map(Number);
  const minutes = Math.round((MACHINES[m].slices[s][0] / 100) * 480);

  return (
    <figure className="rounded-3xl border border-[#27344f] bg-[#101a30] p-4 text-left shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 text-white">
        <p className="text-sm font-extrabold">{t("title")}</p>
        <ul className="flex gap-3 text-[11px] font-semibold">
          {(["r", "i", "s"] as const).map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <span className={`size-2.5 rounded-sm ${COLOUR[k]}`} aria-hidden="true" /> {t(k)}
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-3 space-y-2">
        {MACHINES.map((machine, mi) => {
          let from = 0;
          return (
            <li key={machine.name} className="grid grid-cols-[5rem_1fr] items-center gap-2">
              <span className="text-xs font-bold text-white">{machine.name}</span>
              <div className="relative h-8 overflow-hidden rounded-lg bg-[#33415c]">
                {machine.slices.map(([width, state], si) => {
                  const left = from;
                  from += width;
                  const id = `${mi}-${si}`;
                  const style = { left: `${left}%`, width: `${Math.max(0, Math.min(width, shown - left))}%` };
                  return state === "s" ? (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={pick === id}
                      aria-label={`${machine.name}: ${t("s")}`}
                      onClick={() => {
                        setHeld(true);
                        setNow(100);
                        setPick(id);
                      }}
                      style={style}
                      className={`absolute inset-y-0 cursor-pointer bg-red-600 focus-visible:outline-2 focus-visible:outline-white ${pick === id ? "ring-2 ring-white ring-inset" : ""}`}
                    >
                      {reasons[id] !== undefined && <span className="text-xs font-extrabold text-white">✓</span>}
                    </button>
                  ) : (
                    <span key={id} className={`absolute inset-y-0 ${COLOUR[state]}`} style={style} />
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-surface p-2.5" aria-live="polite">
        <p className="mr-auto text-xs font-bold text-slate-900">{t("stop", { machine: MACHINES[m].name, n: minutes })}</p>
        {[1, 2, 3].map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={reasons[pick] === r}
            onClick={() => {
              setHeld(true);
              setNow(100);
              setReasons({ ...reasons, [pick]: r });
            }}
            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${reasons[pick] === r ? "border-emerald-600 bg-emerald-50 text-slate-900" : "border-slate-300 text-slate-600"}`}
          >
            {t(`w${r}`)}
          </button>
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-[11px] text-[#cbd5e1]">
        <span className="font-bold">{t("hint")}</span>
        <span>{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
