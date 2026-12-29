"use client";

import { useEffect, useState } from "react";
import { Headphones, Laptop, Smartphone, Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";

const ASSETS = [
  { code: "LAP-000001", Icon: Laptop, person: "emp1", lost: false },
  { code: "MOB-000002", Icon: Smartphone, person: "emp2", lost: false },
  { code: "HEAD-000003", Icon: Headphones, person: "emp3", lost: true },
];
const CONDITIONS = ["good", "scratched", "damaged"] as const;

/**
 * The hero picture of Returns, after the ERP's HRMS asset register: an assigned asset is returned with a date, a
 * condition and remarks, and a lost one has its assignment closed. It plays through them until touched. Sample data.
 */
export function ReturnsDesk() {
  const t = useTranslations("FeaturePage.assetReturns.hero");
  const [at, setAt] = useState(0);
  const [done, setDone] = useState([false, false, false]);
  const [condition, setCondition] = useState<(typeof CONDITIONS)[number]>("good");
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      if (!done[at]) setDone(done.map((d, i) => d || i === at));
      else {
        const next = (at + 1) % ASSETS.length;
        setAt(next);
        if (next === 0) setDone([false, false, false]);
      }
    }, 1900);
    return () => window.clearTimeout(id);
  }, [held, at, done]);

  const chosen = ASSETS[at];
  const status = (i: number) => (done[i] ? (ASSETS[i].lost ? "closed" : "available") : ASSETS[i].lost ? "lost" : "assigned");
  const tone = { assigned: "bg-brand-solid text-white", lost: "bg-red-600 text-white", available: "bg-emerald-600 text-white dark:text-[#0b1220]", closed: "bg-slate-200 text-slate-800" };

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-1.5">
          {ASSETS.map(({ code, Icon, person }, i) => (
            <li key={code}>
              <button
                type="button"
                aria-pressed={at === i}
                onClick={() => {
                  setHeld(true);
                  setAt(i);
                }}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border p-2 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${at === i ? "border-brand bg-slate-100" : "border-slate-200 bg-slate-50"}`}
              >
                <Icon className="size-6 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-extrabold text-slate-900">{code}</span>
                  <span className="block text-[11px] text-slate-600">{t(person)}</span>
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tone[status(i)]}`}>{t(status(i))}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-sm font-extrabold text-slate-900">
            {t(chosen.lost ? "closeTitle" : "returnTitle")} · {chosen.code}
          </p>
          <p className="mt-2 flex justify-between text-xs">
            <span className="text-slate-600">{t(chosen.lost ? "resolutionDate" : "returnDate")}</span>
            <span className="font-bold text-slate-900">29-Dec-2026</span>
          </p>
          <p className="mt-2 text-[11px] text-slate-600">{t(chosen.lost ? "recorded" : "condition")}</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {CONDITIONS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={condition === c}
                onClick={() => {
                  setHeld(true);
                  setCondition(c);
                }}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${condition === c ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}
              >
                {t(c)}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setHeld(true);
              setDone(done.map((d, i) => (i === at ? !d : d)));
            }}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-brand-solid py-1.5 text-xs font-bold text-white focus-visible:outline-2 focus-visible:outline-orange-500"
          >
            <Undo2 className="size-3.5" aria-hidden="true" />
            {t(done[at] ? "undo" : chosen.lost ? "closeTitle" : "returnTitle")}
          </button>
          <p className="mt-1.5 min-h-8 text-[11px] font-bold text-emerald-600" aria-live="polite">
            {done[at] ? t(chosen.lost ? "closedMessage" : "returnedMessage", { code: chosen.code }) : ""}
          </p>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
