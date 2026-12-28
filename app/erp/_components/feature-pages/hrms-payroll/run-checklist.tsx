"use client";

import { useState } from "react";
import { Check, MousePointerClick, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

const ITEMS = [1, 2, 3, 4];

/** The visitor clears what is waiting; only then can the payroll be run. */
export function RunChecklist() {
  const t = useTranslations("FeaturePage.payroll.try");
  const [done, setDone] = useState<number[]>([]);
  const [ran, setRan] = useState(false);
  const ready = done.length === ITEMS.length;

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((n) => {
          const ok = done.includes(n);
          return (
            <li key={n} className="flex">
              <button
                type="button"
                aria-pressed={ok}
                onClick={() => {
                  setDone(ok ? done.filter((d) => d !== n) : [...done, n]);
                  setRan(false);
                }}
                className={`flex w-full cursor-pointer flex-col gap-1 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${ok ? "border-emerald-200 bg-emerald-50" : "border-orange-200 bg-orange-50"}`}
              >
                <span className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
                  {t(`i${n}`)}
                  {ok ? <Check className="size-4 shrink-0 text-emerald-700" strokeWidth={3} aria-hidden="true" /> : null}
                </span>
                <span className="text-xs text-slate-600">{ok ? t("cleared") : t(`w${n}`)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p className="text-sm font-bold text-slate-900" aria-live="polite">{ran ? t("ran") : ready ? t("ready") : t("left", { n: ITEMS.length - done.length })}</p>
        <button type="button" disabled={!ready} onClick={() => setRan(true)} className="rounded-lg bg-brand-solid px-4 py-2 text-xs font-bold text-white enabled:cursor-pointer enabled:hover:bg-brand-solid-hover disabled:opacity-40">
          {t("run")}
        </button>
        <button
          type="button"
          onClick={() => {
            setDone([]);
            setRan(false);
          }}
          className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand hover:underline"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" /> {t("reset")}
        </button>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
