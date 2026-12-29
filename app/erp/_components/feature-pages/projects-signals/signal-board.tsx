"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

type Flag = "leakage" | "notInvoiced" | "behind" | "missing" | "ending" | "past";
const RED = "bg-accent-strong text-white dark:text-[#0b1220]";
const AMBER = "border border-orange-300 bg-orange-50 text-accent-strong";
const TONE: Record<Flag, string> = {
  leakage: RED,
  notInvoiced: RED,
  behind: AMBER,
  missing: AMBER,
  ending: AMBER,
  past: "border border-slate-300 bg-slate-100 text-slate-700",
};
const SIGNALS = [
  { id: "pace", risk: true, flag: "behind" },
  { id: "sheets", risk: false, flag: "missing" },
  { id: "end", risk: false, flag: "past" },
] as const;
const PROJECTS: { id: "a" | "b" | "c" | "d"; flags: Flag[] }[] = [
  { id: "a", flags: ["behind", "missing", "notInvoiced"] },
  { id: "b", flags: ["ending"] },
  { id: "c", flags: ["past", "missing", "leakage"] },
  { id: "d", flags: ["behind", "ending"] },
];

/**
 * The hero picture of Signals: the warnings on the left, and for the chosen one the projects behind it with all their
 * flags, as the ERP's arrow opens the filtered project list. It moves through the signals until touched. Sample data.
 */
export function SignalBoard() {
  const t = useTranslations("FeaturePage.projectSignals.board");
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAt((v) => (v + 1) % SIGNALS.length), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  const chosen = SIGNALS[at];
  const hit = PROJECTS.filter((p) => p.flags.includes(chosen.flag));

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-2">
        <ul className="space-y-1.5">
          {SIGNALS.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                aria-pressed={at === i}
                onClick={() => {
                  setHeld(true);
                  setAt(i);
                }}
                className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${at === i ? "border-brand bg-slate-100" : "border-slate-200 bg-slate-50"}`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-900">{t(s.id)}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${s.risk ? RED : AMBER}`}>{t(s.risk ? "risk" : "watch")}</span>
                </span>
                <span className="block text-[11px] font-semibold text-slate-600">{t("projects", { n: PROJECTS.filter((p) => p.flags.includes(s.flag)).length })}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3" aria-live="polite">
          <p className="text-sm font-extrabold text-slate-900">{t(`${chosen.id}Text`)}</p>
          <ul className="mt-2 space-y-2">
            {hit.map((p) => (
              <li key={p.id} className="rounded-xl border border-slate-200 bg-surface p-2">
                <span className="block text-xs font-bold text-slate-900">{t(p.id)}</span>
                <span className="mt-1 flex flex-wrap gap-1">
                  {p.flags.map((f) => (
                    <span key={f} className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${TONE[f]}`}>{t(f)}</span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
