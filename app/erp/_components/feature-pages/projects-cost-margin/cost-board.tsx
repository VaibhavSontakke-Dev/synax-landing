"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { BAND_STYLE, PROJECTS, band, percent, rupees } from "./health";

/**
 * The hero picture of Cost & margin: each project's health band, and for the chosen one the "what-if" of the ERP:
 * untick a developer or change the billing and the margin follows. It moves through the projects until touched.
 */
export function CostBoard() {
  const t = useTranslations("FeaturePage.costMargin.board");
  const [at, setAt] = useState(3);
  const [off, setOff] = useState<number[]>([]);
  const [changed, setChanged] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAt((v) => (v + 1) % PROJECTS.length), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  const project = PROJECTS[at];
  const cost = project.team.reduce<number>((sum, c, i) => sum + (off.includes(i) ? 0 : c), 0);
  const billing = changed ?? project.billing;
  const state = band(cost, billing);
  const pill = "rounded-full px-2 py-0.5 text-[11px] font-bold whitespace-nowrap";

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-1.5">
          {PROJECTS.map((p, i) => {
            const spend = p.team[0] + p.team[1];
            const b = band(spend, p.billing);
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => {
                    setHeld(true);
                    setAt(i);
                    setOff([]);
                    setChanged(null);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-brand bg-slate-100" : "border-slate-200 bg-slate-50"}`}
                >
                  <span>
                    <span className="block text-xs font-extrabold text-slate-900">{t(p.id)}</span>
                    <span className="block text-[11px] font-semibold text-slate-600 tabular-nums">{t("devPct", { n: percent(spend, p.billing) })}</span>
                  </span>
                  <span className={`${pill} ${BAND_STYLE[b]}`}>{t(b)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-sm font-extrabold text-slate-900">{t("whatIf", { project: t(project.id) })}</p>
          <div className="mt-2 space-y-1">
            {project.team.map((c, i) => (
              <label key={i} className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={!off.includes(i)}
                  onChange={() => {
                    setHeld(true);
                    setOff((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]));
                  }}
                  className="size-4 cursor-pointer accent-orange-500"
                />
                <span className="mr-auto">{t("developer", { n: at * 2 + i + 1 })}</span>
                <span className="tabular-nums">{rupees(c)}</span>
              </label>
            ))}
          </div>
          <label className="mt-2 block text-xs font-semibold text-slate-600">
            {t("billing", { amount: rupees(billing) })}
            <input
              type="range"
              min={0}
              max={400000}
              step={10000}
              value={billing}
              onChange={(e) => {
                setHeld(true);
                setChanged(Number(e.target.value));
              }}
              className="mt-1 w-full cursor-pointer accent-orange-500"
            />
          </label>
          <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-surface p-2.5" aria-live="polite">
            <span>
              <span className="block text-[11px] font-semibold text-slate-600">{t("margin", { n: percent(billing - cost, billing) })}</span>
              <span className="block text-xl font-extrabold text-slate-900 tabular-nums">{rupees(billing - cost)}</span>
            </span>
            <span className={`${pill} ${BAND_STYLE[state]}`}>{t(state)}</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
