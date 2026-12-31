"use client";

import { useState } from "react";
import { Check, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";

/** Three sample 100 kg batches: planned kg per ingredient, what was weighed so far, and the state of each stage. */
const PLAN = [60, 28, 8, 4];
const BATCHES = [
  { weighed: [60.04, 27.97, 8.01, 4], stages: ["done", "done", "done", "done", "done"], at: 4 },
  { weighed: [60.02, 27.99], stages: ["done", "now", "wait", "wait", "wait"], at: 1 },
  { weighed: [59.96, 28.03, 7.99, 4.01], stages: ["done", "done", "done", "stop", "wait"], at: 3 },
] as const;
const DOT = {
  done: "border-emerald-400 bg-emerald-500 text-white",
  now: "border-sky-300 bg-sky-500 text-white",
  stop: "border-red-400 bg-red-500 text-white",
  wait: "border-white/25 bg-[#111a2b] text-white/50",
};

type Batch = { id: string; compound: string; status: string; notes: string[] };

/** Headline beside a demonstration batch explorer: pick a batch, then a stage, and see what is on record. */
export function RubberHero() {
  const t = useTranslations("FeaturePage.rubber");
  const ts = useTranslations("ProductShared");
  const names = useTranslations("FeaturePage.rubber.screen");
  const name = useTranslations("Products")("precision.name");
  const batches = t.raw("hero.batches") as Batch[];
  const stages = t.raw("hero.stages") as string[];
  const [pick, setPick] = useState(0);
  const [at, setAt] = useState<number>(BATCHES[0].at);
  const data = BATCHES[pick];
  const batch = batches[pick];

  return (
    <section aria-labelledby="feature-heading" className="border-b border-slate-200 bg-gradient-to-b from-sky-50 via-surface to-surface">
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

          <figure className="rounded-3xl bg-[#111a2b] p-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-white">{t("hero.title")}</p>
              <span className="rounded-full border border-sky-300/50 px-2 py-0.5 text-[10px] font-bold text-sky-300 uppercase">{t("hero.demo")}</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {batches.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={i === pick}
                  onClick={() => {
                    setPick(i);
                    setAt(BATCHES[i].at);
                  }}
                  className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-300 ${i === pick ? "border-sky-300 bg-white/15" : "border-white/15 bg-white/5 hover:border-sky-300"}`}
                >
                  <span className="block text-xs font-extrabold text-white">{b.id}</span>
                  <span className="block text-[11px] text-white/70">{b.compound}</span>
                  <span className="mt-1 block text-[11px] font-bold text-sky-300">{b.status}</span>
                </button>
              ))}
            </div>

            <ol className="relative mt-4 grid grid-cols-5 before:absolute before:top-3.5 before:right-[10%] before:left-[10%] before:h-0.5 before:bg-white/15">
              {stages.map((label, i) => (
                <li key={label} className="relative">
                  <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="flex w-full cursor-pointer flex-col items-center gap-1 rounded-lg focus-visible:outline-2 focus-visible:outline-sky-300">
                    <span className={`flex size-7 items-center justify-center rounded-full border-2 text-[11px] font-bold ${DOT[data.stages[i]]} ${i === at ? "ring-2 ring-sky-300 ring-offset-2 ring-offset-[#111a2b]" : ""}`}>
                      {data.stages[i] === "done" ? <Check className="size-3.5" aria-hidden="true" /> : data.stages[i] === "stop" ? <X className="size-3.5" aria-hidden="true" /> : i + 1}
                    </span>
                    <span className={`text-center text-[11px] leading-tight font-bold ${i === at ? "text-white" : "text-white/60"}`}>{label}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-3 min-h-[3.25rem] rounded-xl bg-white/10 px-3 py-2 text-xs leading-relaxed text-white" aria-live="polite">
              {batch.notes[at]}
            </p>

            <table className="mt-3 w-full text-xs">
              <thead className="text-[10px] font-bold text-white/50 uppercase">
                <tr>
                  <th scope="col" className="py-1 text-left">{t("hero.ingredient")}</th>
                  <th scope="col" className="py-1 text-right">{t("hero.planned")}</th>
                  <th scope="col" className="py-1 text-right">{t("hero.weighed")}</th>
                </tr>
              </thead>
              <tbody>
                {PLAN.map((kg, i) => {
                  const got: number | undefined = data.weighed[i];
                  return (
                    <tr key={i} className="border-t border-white/10">
                      <th scope="row" className="py-1.5 text-left font-semibold text-white/80">{names(`i${i + 1}`)}</th>
                      <td className="py-1.5 text-right font-bold text-white tabular-nums">{kg.toFixed(2)} kg</td>
                      <td className="py-1.5 text-right font-bold text-sky-300 tabular-nums">{at === 0 || got === undefined ? "—" : `${got.toFixed(2)} kg`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <figcaption className="mt-2 text-right text-[10px] text-white/60">{t("sample")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
