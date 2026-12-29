"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck, Check, QrCode } from "lucide-react";
import { useTranslations } from "next-intl";

const STEPS = [1, 2, 3, 4];

/**
 * The hero picture of GST & Tally: one invoice on paper. Each step adds to it (approval, IRN and QR, e-way bill) and
 * the last one writes the voucher in Tally. It plays until touched. Sample data.
 */
export function InvoiceJourney() {
  const t = useTranslations("FeaturePage.gstTally.journey");
  const [step, setStep] = useState(4);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => (n + 1) % 6), 1500);
    return () => window.clearInterval(id);
  }, [held]);
  const at = Math.min(step, 4);
  const shown = (n: number) => `transition-opacity duration-500 ${at >= n ? "opacity-100" : "opacity-20"}`;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STEPS.map((n) => (
          <li key={n}>
            <button
              type="button"
              aria-pressed={at === n}
              onClick={() => {
                setHeld(true);
                setStep(n);
              }}
              className={`flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${at >= n ? "border-emerald-600 bg-emerald-50 text-slate-900" : "border-slate-300 text-slate-600"}`}
            >
              {at >= n ? <Check className="size-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" /> : <span>{n}.</span>}
              {t(`s${n}`)}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <div className="relative rounded-xl border border-slate-300 bg-slate-50 p-3">
          <p className="flex justify-between gap-2 text-sm font-extrabold text-slate-900">
            <span>{t("invoice")}</span>
            <span className={`-rotate-3 rounded border-2 px-2 text-xs tracking-widest uppercase ${at >= 1 ? "border-emerald-600 text-emerald-600" : "border-slate-300 text-slate-500"}`}>{at >= 1 ? t("approved") : t("draft")}</span>
          </p>
          <p className="mt-2 flex justify-between text-xs text-slate-600"><span>{t("part")}</span><span className="font-bold tabular-nums">₹ 1,00,000</span></p>
          <p className="flex justify-between border-b border-dashed border-slate-300 pb-1 text-xs text-slate-600"><span>{t("gst")}</span><span className="font-bold tabular-nums">₹ 18,000</span></p>
          <p className="mt-1 flex justify-between text-sm font-extrabold text-slate-900"><span>{t("total")}</span><span className="tabular-nums">₹ 1,18,000</span></p>
          <div className={`mt-2 flex items-center gap-2 ${shown(2)}`}>
            <QrCode className="size-9 shrink-0 text-slate-900" aria-hidden="true" />
            <p className="min-w-0 text-[11px] text-slate-600"><span className="block font-bold text-slate-900">IRN</span><span className="block truncate font-mono">{at >= 2 ? "9f2c41a7b0e85d36c1f4a2…" : "—"}</span></p>
          </div>
          <p className={`mt-1 text-[11px] font-bold text-slate-900 ${shown(3)}`}>{t("eway")}: {at >= 3 ? "3214 5678 9012" : "—"}</p>
        </div>
        <ArrowRight className={`mx-auto size-7 rotate-90 text-accent-strong sm:rotate-0 ${shown(4)}`} aria-hidden="true" />
        <div className={`rounded-xl border-2 p-3 ${at >= 4 ? "border-emerald-600 bg-emerald-50" : "border-slate-200"}`} aria-live="polite">
          <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <BookOpenCheck className="size-5 text-brand" aria-hidden="true" /> {t("books")}
          </p>
          <div className={`mt-2 space-y-1 text-xs text-slate-600 ${shown(4)}`}>
            <p className="flex justify-between gap-2"><span>{t("voucher")}</span><span className="font-bold text-slate-900">{t("sales")}</span></p>
            <p className="flex justify-between gap-2"><span>{t("party")}</span><span className="font-bold text-slate-900">{t("customer")}</span></p>
            <p className="flex justify-between gap-2"><span>{t("total")}</span><span className="font-bold text-slate-900 tabular-nums">₹ 1,18,000</span></p>
          </div>
          <p className="mt-2 text-xs font-bold text-slate-900">{at >= 4 ? t("posted") : t("waiting")}</p>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
