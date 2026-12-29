"use client";

import { useEffect, useState } from "react";
import { Building2 } from "lucide-react";
import { useTranslations } from "next-intl";

/** Two sample customers and who works there, with each person's allocation. */
const SITES = [
  [{ id: 0, share: 100 }, { id: 1, share: 50 }],
  [{ id: 2, share: 100 }, { id: 3, share: 75 }],
];
/** A replacement request's states, as in the ERP; -1 means none was raised. */
const REPLACEMENT = ["open", "progress", "closed"] as const;

/**
 * The hero picture of Deployments: a board of customers and the people placed with them. Pick a person and raise a
 * replacement, then move it to closed. It plays until touched. Sample data.
 */
export function SiteBoard() {
  const t = useTranslations("FeaturePage.deployments.board");
  const [{ who, stage }, setBoard] = useState({ who: 1, stage: -1 });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setBoard((b) => (b.stage === 2 ? { who: (b.who + 1) % 4, stage: -1 } : { ...b, stage: b.stage + 1 })), 2000);
    return () => window.clearInterval(id);
  }, [held]);
  const set = (next: { who: number; stage: number }) => {
    setHeld(true);
    setBoard(next);
  };
  const flagged = stage === 0 || stage === 1;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-2">
        {SITES.map((people, s) => (
          <div key={s} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Building2 className="size-4 text-brand" aria-hidden="true" /> {t(`site${s + 1}`)}
            </p>
            <ul className="mt-2 space-y-2">
              {people.map((p) => {
                const on = who === p.id;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => set({ who: p.id, stage: -1 })}
                      className={`w-full cursor-pointer rounded-xl border-2 bg-surface p-2 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${on ? (flagged ? "border-red-600" : "border-orange-500") : "border-slate-200"}`}
                    >
                      <span className="flex justify-between gap-2 text-xs font-bold text-slate-900">
                        <span>{t(`p${p.id + 1}`)}</span>
                        <span className="tabular-nums">{p.share}%</span>
                      </span>
                      <span className="mt-1.5 block h-1.5 rounded-full bg-slate-200">
                        <span className={`block h-full rounded-full ${on && flagged ? "bg-red-600" : "bg-emerald-600"}`} style={{ width: `${p.share}%` }} />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3" aria-live="polite">
        <p className="text-xs font-bold text-slate-900">
          {t(`p${who + 1}`)} · {stage < 0 ? t("active") : t("replacement", { status: t(REPLACEMENT[stage]) })}
        </p>
        <button
          type="button"
          onClick={() => set({ who, stage: stage === 2 ? -1 : stage + 1 })}
          className="cursor-pointer rounded-xl bg-brand-solid px-4 py-2 text-sm font-bold text-white hover:bg-brand-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          {t(`b${stage + 2}`)}
        </button>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
