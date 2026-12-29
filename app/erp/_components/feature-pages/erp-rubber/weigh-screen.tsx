"use client";

import { useEffect, useState } from "react";
import { Check, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { RECIPE } from "./recipe";

const BATCH = 50;
const START = 90;

/**
 * The hero picture of Rubber compounds: the weighing screen of one mixing order. Material goes on the scale, the
 * screen says below, inside or above tolerance, and only a good weight can be confirmed. Four ingredients make a mix
 * lot. It weighs by itself until touched. Sample data.
 */
export function WeighScreen() {
  const t = useTranslations("FeaturePage.rubber.screen");
  const [{ done, level }, setWeigh] = useState({ done: 1, level: 100 });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () =>
        setWeigh((w) => {
          if (w.done === RECIPE.length) return w.level < 106 ? { ...w, level: w.level + 1 } : { done: 0, level: START };
          return w.level < 100 ? { ...w, level: w.level + 1 } : { done: w.done + 1, level: w.done + 1 === RECIPE.length ? 100 : START };
        }),
      260,
    );
    return () => window.clearInterval(id);
  }, [held]);

  const finished = done === RECIPE.length;
  const now = RECIPE[Math.min(done, RECIPE.length - 1)];
  const target = (BATCH * now.share) / 100;
  const weight = (target * level) / 100;
  const state = Math.abs(weight - target) <= now.tolerance + 1e-9 ? "inside" : weight < target ? "below" : "above";
  const tone = { inside: "text-[#34d399]", below: "text-[#fdba74]", above: "text-[#f87171]" }[state];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold text-slate-900">
        <span>{t("title")}</span>
        <span className="text-xs font-semibold text-slate-600">{t("order", { n: BATCH })}</span>
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1.1fr]">
        <ol className="space-y-1.5">
          {RECIPE.map((r, i) => (
            <li key={i} className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold text-slate-900 ${i < done ? "border-emerald-200 bg-emerald-50" : i === done ? "border-orange-500 bg-orange-50" : "border-slate-200"}`}>
              {i < done ? <Check className="size-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" /> : <span className="w-4 shrink-0 text-center text-slate-500">{i + 1}</span>}
              <span className="mr-auto">{t(`i${i + 1}`)}</span>
              <span className="tabular-nums">{((BATCH * r.share) / 100).toFixed(2)} kg</span>
            </li>
          ))}
        </ol>
        {finished ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-3 text-center" aria-live="polite">
            <Check className="size-10 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            <p className="text-base font-extrabold text-slate-900">{t("lot")}</p>
            <p className="text-xs font-semibold text-slate-600">{t("lotNote")}</p>
            <button
              type="button"
              onClick={() => {
                setHeld(true);
                setWeigh({ done: 0, level: START });
              }}
              className="cursor-pointer rounded-full border border-slate-300 bg-surface px-4 py-1.5 text-xs font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-orange-500"
            >
              {t("again")}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#101a30] p-3">
            <p className="flex items-center justify-between gap-2 text-xs font-semibold text-[#cbd5e1]">
              <span className="flex items-center gap-1.5">
                <Scale className="size-4" aria-hidden="true" /> {t("onScale")}
              </span>
              <span>{t("tolerance", { n: now.tolerance.toFixed(2) })}</span>
            </p>
            <p className={`text-center text-4xl font-extrabold tabular-nums ${tone}`}>{weight.toFixed(2)} kg</p>
            <input
              type="range"
              min={START}
              max={110}
              step={0.25}
              value={level}
              aria-label={t("add")}
              onChange={(e) => {
                setHeld(true);
                setWeigh({ done, level: Number(e.target.value) });
              }}
              className="w-full cursor-pointer accent-orange-500"
            />
            <p className={`min-h-8 text-center text-xs font-bold ${tone}`} aria-live="polite">
              {t(state)}
            </p>
            <button
              type="button"
              disabled={state !== "inside"}
              onClick={() => {
                setHeld(true);
                setWeigh({ done: done + 1, level: done + 1 === RECIPE.length ? 100 : START });
              }}
              className="w-full cursor-pointer rounded-xl bg-emerald-600 py-2 text-sm font-bold text-white dark:text-[#0b1220] focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("confirm")}
            </button>
          </div>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
