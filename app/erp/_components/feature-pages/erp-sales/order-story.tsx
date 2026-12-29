"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

const ORDERED = 100;
/** One order, in the order it happens. Each step leaves one document behind. */
const STEPS = ["rfq", "quote", "po", "review", "indent", "vendor", "inward", "inspect", "grn", "issue"] as const;
const NUMBERS = ["RFQ-0042", "QT-0042", "CPO-0017", "CR-0017", "PI-0031", "PO-RM-0005", "SI-0019", "IQC-0019", "GRN-0012", "MIR-0024"];
const INWARD = STEPS.indexOf("inward");
const INSPECT = STEPS.indexOf("inspect");

/**
 * The hero of Sales, purchase & stores: one sample order the visitor carries from the enquiry to the shop floor.
 * The visitor says how much arrived and how much passed, and every later document and figure follows from that.
 * It plays by itself until touched.
 */
export function OrderStory() {
  const t = useTranslations("FeaturePage.sales.story");
  const [done, setDone] = useState(1);
  const [received, setReceived] = useState(80);
  const [accepted, setAccepted] = useState(75);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setDone((n) => (n >= STEPS.length ? 1 : n + 1)), done >= STEPS.length ? 5000 : 2800);
    return () => window.clearTimeout(id);
  }, [held, done]);

  const good = Math.min(accepted, received);
  const finished = done >= STEPS.length;
  const next = finished ? null : STEPS[done];
  const values = { n: ORDERED, received, good, rejected: received - good, short: ORDERED - received };
  const touch = () => setHeld(true);

  const counter = (label: string, value: number, set: (n: number) => void, max: number) => (
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
      <span>{label}</span>
      {[-5, 5].map((d, i) => (
        <button
          key={d}
          type="button"
          aria-label={`${label} ${d > 0 ? "+" : "−"}5`}
          onClick={() => {
            touch();
            set(Math.max(0, Math.min(max, value + d)));
          }}
          className={`flex size-7 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-surface text-slate-800 focus-visible:outline-2 focus-visible:outline-orange-500 ${i ? "order-3" : ""}`}
        >
          {d > 0 ? <Plus className="size-3.5" aria-hidden="true" /> : <Minus className="size-3.5" aria-hidden="true" />}
        </button>
      ))}
      <b className="order-2 w-8 text-center text-base font-extrabold text-slate-900 tabular-nums">{value}</b>
    </div>
  );

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <ol className="flex gap-1" aria-label={t("thread")}>
        {STEPS.map((s, i) => (
          <li key={s} className="flex-1">
            <button
              type="button"
              aria-label={t(`${s}.doc`)}
              aria-current={done === i + 1 ? "step" : undefined}
              onClick={() => {
                touch();
                setDone(i + 1);
              }}
              className="block w-full cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-orange-500"
            >
              <span className={`block h-1.5 rounded-full transition-colors duration-500 ${i < done ? "bg-orange-500" : "bg-slate-200"}`} />
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-2 grid gap-4 md:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col">
          <div className="min-h-[5.5rem]" aria-live="polite">
            <p className="text-xs font-bold text-accent-strong">{t(`${STEPS[done - 1]}.who`)}</p>
            <p className="mt-1 text-base leading-snug font-bold text-slate-900 sm:text-lg">{t(`${STEPS[done - 1]}.line`, values)}</p>
          </div>

          <div className="min-h-8">
            {done === INWARD + 1 && counter(t("arrived"), received, setReceived, ORDERED)}
            {done === INSPECT + 1 && counter(t("passed"), good, setAccepted, received)}
          </div>

          <button
            type="button"
            onClick={() => {
              touch();
              setDone(finished ? 1 : done + 1);
            }}
            className="mt-2 flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-solid px-4 py-2 text-sm font-bold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            {next ? t(`${next}.action`) : t("again")}
            {next ? <ArrowRight className="size-4" aria-hidden="true" /> : <RotateCcw className="size-4" aria-hidden="true" />}
          </button>

          <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              { key: "ordered", n: done > 2 ? ORDERED : 0, colour: "text-slate-900" },
              { key: "store", n: done > INSPECT ? good : 0, colour: "text-emerald-600" },
              { key: "coming", n: done > INWARD ? ORDERED - received : done > 5 ? ORDERED : 0, colour: "text-accent-strong" },
            ].map((f) => (
              <div key={f.key} className="rounded-xl border border-slate-200 bg-slate-50 py-1.5">
                <dd className={`text-xl font-extrabold tabular-nums ${f.colour}`}>{f.n}</dd>
                <dt className="text-[11px] font-semibold text-slate-600">{t(f.key)}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* The paper trail: the newest document lies on top of the ones before it. */}
        <ol className="relative hidden h-60 md:block" aria-label={t("trail")}>
          {STEPS.slice(0, done).map((s, i) => {
            const depth = done - 1 - i;
            if (depth > 4) return null;
            return (
              <li
                key={s}
                className="absolute inset-x-3 bottom-0 h-28 rounded-lg border border-slate-300 bg-surface px-3 py-2 shadow-md transition-all duration-500 starting:translate-x-8 starting:opacity-0"
                style={{ bottom: depth * 30, rotate: `${depth ? (i % 2 ? 0.5 : -0.5) : 0}deg`, zIndex: 10 - depth }}
              >
                <p className="flex items-center justify-between gap-2 text-xs">
                  <b className="text-slate-900">{t(`${s}.doc`)}</b>
                  <span className="font-mono text-slate-500">{NUMBERS[i]}</span>
                </p>
                {depth === 0 && (
                  <>
                    <p className="mt-1.5 border-t border-dashed border-slate-300 pt-2 text-xs text-slate-600">{t(`${s}.note`, values)}</p>
                    <span className="absolute right-3 bottom-2 -rotate-6 rounded border-2 border-emerald-600 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-emerald-600 uppercase">
                      {t(`${s}.stamp`)}
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
