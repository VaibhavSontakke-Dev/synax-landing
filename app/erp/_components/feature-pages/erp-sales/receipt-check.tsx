"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const ORDERED = 100;

/** The visitor receives a sample vendor order: how much arrived and how much passed inspection. */
export function ReceiptCheck() {
  const t = useTranslations("FeaturePage.sales.try");
  const [received, setReceived] = useState(80);
  const [accepted, setAccepted] = useState(75);
  const good = Math.min(accepted, received);
  const results = [
    { key: "pending", n: ORDERED - received, colour: "text-accent-strong" },
    { key: "rejected", n: received - good, colour: "text-red-700" },
    { key: "stock", n: good, colour: "text-emerald-600" },
  ] as const;
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title", { n: ORDERED })}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("received", { n: received })}
          <input type="range" min={0} max={ORDERED} step={5} value={received} onChange={(e) => setReceived(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("accepted", { n: good })}
          <input type="range" min={0} max={received} step={5} value={good} onChange={(e) => setAccepted(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-3 text-center" aria-live="polite">
        {results.map((r) => (
          <div key={r.key} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <dd className={`text-2xl font-extrabold tabular-nums ${r.colour}`}>{r.n}</dd>
            <dt className="text-xs font-semibold text-slate-600">{t(r.key)}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
