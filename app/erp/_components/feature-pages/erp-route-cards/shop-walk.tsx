"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Cog, Lock, Minus, Plus, RotateCcw, Scissors, SearchCheck, Wrench, X } from "lucide-react";
import { useTranslations } from "next-intl";

const QTY = 50;
const STATIONS = [
  { id: "o1", machine: "Saw S-01", Icon: Scissors },
  { id: "o2", machine: "CNC T-02", Icon: Cog },
  { id: "o3", machine: "VMC M-03", Icon: Wrench },
  { id: "o4", machine: "QC bench", Icon: SearchCheck },
];
type Entry = { reject: number; rework: number };
const EMPTY: Entry[] = STATIONS.map(() => ({ reject: 0, rework: 0 }));
/** What plays by itself before the visitor takes over. */
const DEMO: Entry[] = [{ reject: 0, rework: 0 }, { reject: 2, rework: 0 }, { reject: 0, rework: 1 }, { reject: 1, rework: 0 }];

/**
 * The hero of Route cards: one job walked across the shop floor. The card stays locked until the three order checks
 * pass; then each station is given what the one before passed, and records rejects and rework. Sample data.
 */
export function ShopWalk() {
  const t = useTranslations("FeaturePage.routeCards.walk");
  const [checks, setChecks] = useState([false, false, false]);
  const [released, setReleased] = useState(false);
  const [at, setAt] = useState(0);
  const [entries, setEntries] = useState(EMPTY);
  const [held, setHeld] = useState(false);

  const restart = () => {
    setChecks([false, false, false]);
    setReleased(false);
    setAt(0);
    setEntries(EMPTY);
  };

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(
      () => {
        const open = checks.indexOf(false);
        if (open >= 0) setChecks(checks.map((c, i) => c || i === open));
        else if (!released) setReleased(true);
        else if (at < STATIONS.length) {
          setEntries(entries.map((e, i) => (i === at ? DEMO[i] : e)));
          setAt(at + 1);
        } else restart();
      },
      released && at >= STATIONS.length ? 4500 : released ? 2000 : 900,
    );
    return () => window.clearTimeout(id);
  }, [held, checks, released, at, entries]);

  /** What reaches station i: the job quantity less everything held back before it. */
  const available = (i: number) => entries.slice(0, i).reduce((n, e) => n - e.reject - e.rework, QTY);
  const finished = at >= STATIONS.length;
  const entry = entries[Math.min(at, STATIONS.length - 1)];
  const ready = checks.every(Boolean);
  const touch = () => setHeld(true);

  const stepper = (key: "reject" | "rework") => (
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
      <span className="w-14">{t(key)}</span>
      {[-1, 1].map((d) => (
        <button
          key={d}
          type="button"
          aria-label={`${t(key)} ${d > 0 ? "+" : "−"}1`}
          onClick={() => {
            touch();
            const limit = available(at) - (key === "reject" ? entry.rework : entry.reject);
            setEntries(entries.map((e, i) => (i === at ? { ...e, [key]: Math.max(0, Math.min(limit, e[key] + d)) } : e)));
          }}
          className={`flex size-7 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-surface text-slate-800 focus-visible:outline-2 focus-visible:outline-orange-500 ${d > 0 ? "order-3" : ""}`}
        >
          {d > 0 ? <Plus className="size-3.5" aria-hidden="true" /> : <Minus className="size-3.5" aria-hidden="true" />}
        </button>
      ))}
      <b className="order-2 w-6 text-center text-base font-extrabold text-slate-900 tabular-nums">{entry[key]}</b>
    </div>
  );

  const primary = "flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-solid px-4 py-2 text-sm font-bold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      {/* The floor: four stations and the card travelling above them. */}
      <div className="relative pt-9">
        <div
          className="absolute top-0 w-1/4 text-center transition-all duration-700 ease-out"
          style={{ left: `${released ? Math.min(at, 3) * 25 : 0}%` }}
          aria-live="polite"
        >
          <span className={`inline-flex -rotate-2 items-center gap-1 rounded-md border-2 bg-surface px-2 py-0.5 text-[11px] font-extrabold shadow-md sm:text-xs ${released ? "border-orange-500 text-slate-900" : "border-red-600 text-red-700"}`}>
            {!released && <Lock className="size-3" aria-hidden="true" />}
            R-0012 · {finished ? available(4) : released ? available(at) : QTY}
          </span>
        </div>
        <ol className="relative grid grid-cols-4 gap-2">
          <span className="absolute top-1/2 right-[12%] left-[12%] h-1 rounded-full bg-slate-200" aria-hidden="true" />
          {STATIONS.map(({ id, machine, Icon }, i) => {
            const done = released && at > i;
            const now = released && at === i;
            return (
              <li key={id} className={`relative rounded-2xl border-2 p-2 text-center transition-colors duration-500 ${done ? "border-emerald-600 bg-emerald-50" : now ? "border-orange-500 bg-orange-50" : "border-slate-200 bg-slate-50"}`}>
                <Icon className={`mx-auto size-6 ${done ? "text-emerald-600" : now ? "text-accent-strong" : "text-slate-400"}`} aria-hidden="true" />
                <span className="block text-xs font-extrabold text-slate-900">{t(id)}</span>
                <span className="block text-[10px] text-slate-600">{machine}</span>
                <span className="block min-h-4 text-[11px] font-bold text-slate-900 tabular-nums">{done ? t("ok", { n: available(i + 1) }) : ""}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-3 min-h-[7.5rem] rounded-2xl border border-slate-200 bg-slate-50 p-3">
        {!released ? (
          <div className="grid gap-3 md:grid-cols-[1fr_13rem] md:items-center">
            <ul className="space-y-1">
              {checks.map((ok, i) => (
                <li key={i}>
                  <button
                    type="button"
                    aria-pressed={ok}
                    onClick={() => {
                      touch();
                      setChecks((v) => v.map((c, k) => (k === i ? !c : c)));
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border bg-surface px-2 py-1 text-left text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${ok ? "border-emerald-200 text-slate-900" : "border-red-300 text-red-700"}`}
                  >
                    {ok ? <Check className="size-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" /> : <X className="size-4 shrink-0" strokeWidth={3} aria-hidden="true" />}
                    {t(ok ? `c${i + 1}` : `x${i + 1}`)}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              disabled={!ready}
              onClick={() => {
                touch();
                setReleased(true);
              }}
              className={primary}
            >
              {t("release")} <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        ) : !finished ? (
          <div className="grid gap-3 md:grid-cols-[1fr_auto_13rem] md:items-center">
            <p className="text-sm font-bold text-slate-900">{t("at", { machine: STATIONS[at].machine, n: available(at) })}</p>
            <div className="space-y-1">
              {stepper("reject")}
              {stepper("rework")}
            </div>
            <button
              type="button"
              onClick={() => {
                touch();
                setAt(at + 1);
              }}
              className={primary}
            >
              {t("confirm", { n: available(at) - entry.reject - entry.rework })} <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-[1fr_13rem] md:items-center">
            <p className="text-base font-bold text-slate-900">
              {t("done", { start: QTY, good: available(4), reject: entries.reduce((n, e) => n + e.reject, 0), rework: entries.reduce((n, e) => n + e.rework, 0) })}
            </p>
            <button
              type="button"
              onClick={() => {
                touch();
                restart();
              }}
              className={primary}
            >
              {t("again")} <RotateCcw className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t(released ? "hintRun" : "hintLock")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
