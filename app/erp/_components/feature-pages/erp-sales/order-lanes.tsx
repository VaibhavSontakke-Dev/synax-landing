"use client";

import { useEffect, useState } from "react";
import { Check, ClipboardCheck, ClipboardList, FileQuestion, FileText, PackageCheck, ReceiptText, ShoppingCart, Truck, Warehouse } from "lucide-react";
import { useTranslations } from "next-intl";

/** The documents of one sample job: what is sold (first four), then what is bought for it. */
const SELL = [FileQuestion, ReceiptText, FileText, ClipboardCheck];
const BUY = [ClipboardList, ShoppingCart, Truck, PackageCheck];
const LAST = SELL.length + BUY.length;

/**
 * The hero picture of Sales, purchase & stores: the selling lane and the buying lane meeting at the store. Each
 * document lights in turn; the visitor may pick any one to read about it. It plays until touched. Sample data.
 */
export function OrderLanes() {
  const t = useTranslations("FeaturePage.sales.lanes");
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => (n + 1) % (LAST + 1)), 1600);
    return () => window.clearInterval(id);
  }, [held]);

  const lane = (icons: typeof SELL, from: number, label: string) => (
    <div>
      <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">{label}</p>
      <ol className="mt-1 grid grid-cols-4 gap-2">
        {icons.map((Icon, i) => {
          const n = from + i;
          const done = step > n;
          const now = step === n;
          return (
            <li key={n} className="flex">
              <button
                type="button"
                aria-pressed={now}
                onClick={() => {
                  setHeld(true);
                  setStep(n);
                }}
                className={`flex w-full cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 text-center text-[11px] leading-tight font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-orange-500 sm:text-xs ${now ? "-translate-y-0.5 border-orange-500 bg-orange-50 text-slate-900 shadow-md" : done ? "border-emerald-200 bg-emerald-50 text-slate-900" : "border-slate-200 bg-surface text-slate-500"}`}
              >
                {done ? <Check className="size-5 text-emerald-600" strokeWidth={3} aria-hidden="true" /> : <Icon className={`size-5 ${now ? "text-accent-strong" : "text-brand"}`} aria-hidden="true" />}
                {t(`d${n + 1}`)}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="grid gap-4 sm:grid-cols-[1fr_13rem]">
        <div className="space-y-3">
          {lane(SELL, 0, t("sell"))}
          {lane(BUY, SELL.length, t("buy"))}
        </div>
        <div className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-colors duration-500 ${step === LAST ? "border-emerald-600 bg-emerald-50" : "border-brand bg-sky-50"}`} aria-live="polite">
          <Warehouse className="size-9 text-brand" aria-hidden="true" />
          <p className="mt-1 text-sm font-extrabold text-slate-900">{t("job")}</p>
          <p className="mt-2 text-xs font-semibold text-slate-700">{step === LAST ? t("ready") : t(`n${step + 1}`)}</p>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
