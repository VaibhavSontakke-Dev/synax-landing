"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, Check, FileText, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

/** The papers of a sample new joiner, in the order of "FeaturePage.joining.file.d<n>". */
const PAPERS = [1, 2, 3, 4, 5, 6];

/**
 * The hero picture of Joining & records: a new joiner's loose papers beside their employee file. Each tap files
 * one; the ring fills and the file is stamped ready. It plays by itself until touched. Sample data.
 */
export function JoiningFile() {
  const t = useTranslations("FeaturePage.joining.file");
  const [filed, setFiled] = useState<number[]>([1, 2]);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFiled((f) => (f.length === PAPERS.length ? [] : [...f, PAPERS.find((p) => !f.includes(p))!])), 1400);
    return () => window.clearInterval(id);
  }, [held]);

  const complete = filed.length === PAPERS.length;
  const percent = Math.round((filed.length / PAPERS.length) * 100);
  const toggle = (n: number) => {
    setHeld(true);
    setFiled((f) => (f.includes(n) ? f.filter((x) => x !== n) : [...f, n]));
  };

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
        {/* Loose papers */}
        <div>
          <p className="text-sm font-bold text-slate-900">{t("desk")}</p>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {PAPERS.map((n) => {
              const done = filed.includes(n);
              return (
                <li key={n} className="flex">
                  <button
                    type="button"
                    onClick={() => toggle(n)}
                    aria-pressed={done}
                    className={`flex min-h-16 w-full cursor-pointer flex-col items-start justify-center gap-1 rounded-xl border p-2.5 text-left text-xs font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-orange-500 ${done ? "scale-95 border-dashed border-slate-300 bg-slate-50 text-slate-500" : "border-orange-200 bg-orange-50 text-slate-900 shadow-sm hover:-translate-y-0.5"}`}
                  >
                    {done ? <Check className="size-4 text-emerald-600" strokeWidth={3} aria-hidden="true" /> : <FileText className="size-4 text-accent-strong" aria-hidden="true" />}
                    {t(`d${n}`)}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* The employee file */}
        <div className="flex flex-col">
          <span className="ml-4 w-32 rounded-t-xl bg-brand-solid px-3 py-1 text-center text-[11px] font-bold text-white">{t("tab")}</span>
          <div className="flex-1 rounded-2xl border-2 border-brand bg-sky-50 p-3">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 36 36" className="size-16 shrink-0" aria-hidden="true">
                <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" className="stroke-slate-200" />
                <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray={`${percent} 100`} transform="rotate(-90 18 18)" className={`transition-all duration-500 ${complete ? "stroke-emerald-600" : "stroke-orange-500"}`} />
                <text x="18" y="21" textAnchor="middle" className="fill-slate-900 text-[9px] font-extrabold">{percent}%</text>
              </svg>
              <p className="text-sm">
                <span className="block font-extrabold text-slate-900">{t("who")}</span>
                <span className="block text-xs text-slate-600">{t("role")}</span>
              </p>
            </div>
            <ul className="mt-3 grid min-h-24 grid-cols-2 content-start gap-1">
              {filed.map((n) => (
                <li key={n} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-surface px-2 py-1 text-xs font-semibold text-slate-800">
                  <Check className="size-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" /> {t(`d${n}`)}
                </li>
              ))}
              {complete ? null : (
                <li className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-2 py-1 text-xs text-slate-500">
                  <Plus className="size-3.5 shrink-0" aria-hidden="true" /> {t("left", { n: PAPERS.length - filed.length })}
                </li>
              )}
            </ul>
            <p className={`mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-1.5 text-sm font-bold text-white dark:text-[#0b1220] ${complete ? "" : "invisible"}`} aria-live="polite">
              <BadgeCheck className="size-4" aria-hidden="true" /> {t("ready")}
            </p>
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
