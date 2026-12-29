"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** The candidate pipeline's stages, as in the ERP. Rejection is possible from screening up to the offer. */
const STAGES = ["sourced", "screening", "shortlisted", "scheduled", "interviewed", "offered", "hired"] as const;
const HIRED = STAGES.length - 1;
const START = [4, 2, 0];

type Lane = { step: number; out: boolean };
const lanes = (): Lane[] => START.map((step) => ({ step, out: false }));

/**
 * The hero picture of Candidates: three people running their own lane from sourced to hired. Pick one and move it
 * with the same actions as the ERP. It plays until touched. Sample data.
 */
export function CandidateLanes() {
  const t = useTranslations("FeaturePage.candidates.lanes");
  const [people, setPeople] = useState(lanes);
  const [picked, setPicked] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let turn = 0;
    const id = window.setInterval(() => {
      const i = turn++ % START.length;
      setPicked(i);
      setPeople((p) => p.map((c, k) => (k === i ? { step: (c.step + 1) % STAGES.length, out: false } : c)));
    }, 1600);
    return () => window.clearInterval(id);
  }, [held]);

  const now = people[picked];
  const change = (to: Lane) => {
    setHeld(true);
    setPeople((p) => p.map((c, k) => (k === picked ? to : c)));
  };
  const stage = now.out ? "rejected" : STAGES[now.step];
  const over = now.out || now.step === HIRED;
  const button = "cursor-pointer rounded-xl px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="flex justify-between gap-2 text-[11px] font-bold text-slate-500">
        <span>{t("sourced")}</span>
        <span>{t("hired")}</span>
      </p>
      <ul className="mt-1 space-y-2">
        {people.map((c, i) => (
          <li key={i}>
            <button
              type="button"
              aria-pressed={picked === i}
              onClick={() => {
                setHeld(true);
                setPicked(i);
              }}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border-2 p-2 focus-visible:outline-2 focus-visible:outline-orange-500 ${picked === i ? "border-orange-500 bg-orange-50" : "border-slate-200 bg-slate-50"}`}
            >
              <span className="w-24 shrink-0 text-left text-xs font-bold text-slate-900 sm:w-28">{t(`c${i + 1}`)}</span>
              <span className="relative mx-2 h-1.5 flex-1 rounded-full bg-slate-200">
                <span className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${c.out ? "bg-red-600" : "bg-emerald-600"}`} style={{ width: `${(c.step / HIRED) * 100}%` }} />
                <span className={`absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface shadow transition-all duration-500 ${c.out ? "bg-red-600" : c.step === HIRED ? "bg-emerald-600" : "bg-brand-solid"}`} style={{ left: `${(c.step / HIRED) * 100}%` }} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3" aria-live="polite">
        <p className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-base font-extrabold text-slate-900">{t(stage)}</span>
          <span className="text-xs font-semibold text-slate-600">{t(`${stage}Note`)}</span>
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {over ? (
            <button type="button" onClick={() => change({ step: 0, out: false })} className={`${button} border border-slate-300 bg-surface text-slate-900`}>
              {t("again")}
            </button>
          ) : (
            <>
              <button type="button" onClick={() => change({ step: now.step + 1, out: false })} className={`${button} bg-brand-solid text-white hover:bg-brand-solid-hover`}>
                {t("move", { stage: t(STAGES[now.step + 1]) })}
              </button>
              {now.step > 0 ? (
                <button type="button" onClick={() => change({ step: now.step, out: true })} className={`${button} border border-slate-300 bg-surface text-slate-900`}>
                  {t("reject")}
                </button>
              ) : null}
            </>
          )}
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
