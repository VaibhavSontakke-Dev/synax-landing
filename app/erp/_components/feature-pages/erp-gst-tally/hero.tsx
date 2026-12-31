"use client";

import { useEffect, useState } from "react";
import { Check, ChevronRight, Minus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";

/** Three sample invoices and what happens at each of the five stages: done, not needed, stopped here, or not reached. */
const PATHS = [
  ["done", "done", "done", "done", "done"],
  ["done", "done", "skip", "done", "done"],
  ["stop", "wait", "wait", "wait", "wait"],
] as const;
const MARK = {
  done: "border-emerald-400 bg-emerald-500 text-white",
  skip: "border-white/30 bg-white/10 text-white/70",
  stop: "border-red-400 bg-red-500 text-white",
  wait: "border-white/20 text-white/40",
};

type Invoice = { id: string; buyer: string; amount: string; details: string[] };

/** Headline beside a demonstration billing desk: pick an invoice and follow it from approval to the books. */
export function GstHero() {
  const t = useTranslations("FeaturePage.gstTally");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const invoices = t.raw("hero.invoices") as Invoice[];
  const stages = t.raw("hero.stages") as string[];
  const [pick, setPick] = useState(0);
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const path = PATHS[pick];
  const inv = invoices[pick];

  // Walk the invoice through its stages until the visitor takes over.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setAt((n) => (n + 1) % 5), 2400);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <section aria-labelledby="feature-heading" className="border-b border-slate-200 bg-gradient-to-b from-orange-50 via-surface to-sky-50">
      <div className="mx-auto max-w-7xl px-4 pt-3 pb-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            <li>
              <Link href="/products" className="hover:text-brand hover:underline">{ts("breadcrumbProducts")}</Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li>
              <Link href={hrefFor("precision")} className="hover:text-brand hover:underline">{name}</Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li aria-current="page" className="text-slate-900">{t("name")}</li>
          </ol>
        </nav>

        <div className="mt-3 grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent-strong uppercase">{t("eyebrow")}</p>
            <h1 id="feature-heading" className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-brand sm:text-4xl">
              {t("titleHead")} <span className="text-accent-strong">{t("titleTail")}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t("lead")}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <DemoButton product={name} />
              <a href="#flow" className="inline-flex items-center rounded-md border border-slate-300 bg-surface px-4 py-3 text-sm font-semibold text-brand hover:border-orange-300 focus-visible:outline-2 focus-visible:outline-orange-500">
                {t("hero.explore")}
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-3xl bg-[#0f1b33] p-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-white">{t("hero.title")}</p>
              <span className="rounded-full border border-orange-300/50 px-2 py-0.5 text-[10px] font-bold text-orange-300 uppercase">{t("hero.demo")}</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {invoices.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={i === pick}
                  onClick={() => {
                    setPick(i);
                    setAt(0);
                  }}
                  className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-orange-400 ${i === pick ? "border-orange-300 bg-white/15" : "border-white/15 bg-white/5 hover:border-orange-300"}`}
                >
                  <span className="block text-xs font-extrabold text-white">{x.id}</span>
                  <span className="block text-[11px] leading-tight text-white/70">{x.buyer}</span>
                  <span className="mt-1 block text-sm font-extrabold text-orange-300 tabular-nums">{x.amount}</span>
                </button>
              ))}
            </div>
            <ol className="mt-3 space-y-1.5">
              {stages.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    aria-pressed={i === at}
                    onClick={() => {
                      setAuto(false);
                      setAt(i);
                    }}
                    className={`grid w-full cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-orange-400 ${i === at ? "border-orange-300 bg-white/15" : "border-transparent bg-white/5"}`}
                  >
                    <span className={`flex size-6 items-center justify-center rounded-full border ${MARK[path[i]]}`} aria-hidden="true">
                      {path[i] === "done" ? <Check className="size-3.5" /> : path[i] === "stop" ? <X className="size-3.5" /> : path[i] === "skip" ? <Minus className="size-3.5" /> : <span className="text-[10px]">{i + 1}</span>}
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-white">{label}</span>
                      {i === at && <span className="block text-[11px] leading-snug text-white/80">{inv.details[i]}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <figcaption className="mt-2 text-right text-[10px] text-white/60">{t("sample")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
