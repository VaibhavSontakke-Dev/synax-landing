"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** Sample deployments: resource id and allocation. */
const PEOPLE = [
  { id: 0, share: 100 },
  { id: 1, share: 50 },
  { id: 2, share: 100 },
  { id: 3, share: 75 },
];
const PRIORITY = ["low", "medium", "high"] as const;
type Risk = { who: number; priority: (typeof PRIORITY)[number] | null; closed: boolean };

/**
 * The hero picture: the deployment performance table with the portal's four counters. Pick a person, give the risk a
 * priority, then close it; the open-risk counter follows. It plays by itself until touched. Sample data.
 */
export function HealthBoard() {
  const t = useTranslations("FeaturePage.replacements.board");
  const [{ who, priority, closed }, setRisk] = useState<Risk>({ who: 1, priority: null, closed: false });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held) return;
    const id = window.setTimeout(
      () =>
        setRisk((r) => (r.closed ? { who: (r.who + 1) % PEOPLE.length, priority: null, closed: false } : r.priority ? { ...r, closed: true } : { ...r, priority: "high" })),
      2000,
    );
    return () => window.clearTimeout(id);
  }, [held, who, priority, closed]);
  const touch = (next: Risk) => {
    setHeld(true);
    setRisk(next);
  };
  const open = priority && !closed ? 1 : 0;
  const tiles = [
    ["total", String(PEOPLE.length)],
    ["active", String(PEOPLE.length)],
    ["avg", `${Math.round(PEOPLE.reduce((a, p) => a + p.share, 0) / PEOPLE.length)}%`],
    ["risks", String(open)],
  ];

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <ul className="grid grid-cols-4 gap-2">
        {tiles.map(([key, value]) => (
          <li key={key} className={`rounded-xl border p-2 text-center transition-colors ${key === "risks" && open ? "border-orange-400 bg-orange-50" : "border-slate-200 bg-slate-50"}`}>
            <span className="block text-lg font-extrabold text-slate-900 tabular-nums">{value}</span>
            <span className="block text-[11px] leading-tight font-semibold text-slate-600">{t(key)}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-3 space-y-1.5">
        {PEOPLE.map((p) => {
          const on = who === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => touch({ who: p.id, priority: null, closed: false })}
                className={`grid w-full cursor-pointer grid-cols-[1fr_1fr_auto] items-center gap-3 rounded-xl border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${on ? "border-orange-400 bg-orange-50" : "border-slate-200 bg-surface hover:border-orange-300"}`}
              >
                <span className="text-sm font-bold text-slate-900">{t(`p${p.id + 1}`)}</span>
                <span className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <span className="block h-full rounded-full bg-emerald-600" style={{ width: `${p.share}%` }} />
                </span>
                <span className="w-20 text-right text-xs font-extrabold text-slate-700">
                  {on && priority && !closed ? <span className="text-accent-strong">{t(priority)}</span> : `${p.share}%`}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex min-h-10 flex-wrap items-center justify-center gap-2" aria-live="polite">
        {!priority ? (
          <>
            <span className="text-xs font-semibold text-slate-600">{t("raise", { name: t(`p${who + 1}`) })}</span>
            {PRIORITY.map((x) => (
              <button key={x} type="button" onClick={() => touch({ who, priority: x, closed: false })} className="cursor-pointer rounded-full border border-orange-300 px-3 py-1 text-xs font-bold text-accent-strong hover:bg-orange-50">
                {t(x)}
              </button>
            ))}
          </>
        ) : closed ? (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">{t("done")}</span>
        ) : (
          <>
            <span className="text-xs font-semibold text-slate-600">{t("openRisk", { name: t(`p${who + 1}`) })}</span>
            <button type="button" onClick={() => touch({ who, priority, closed: true })} className="cursor-pointer rounded-xl bg-brand-solid px-3 py-1.5 text-xs font-bold text-white">
              {t("close")}
            </button>
          </>
        )}
      </div>
      <figcaption className="mt-2 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
