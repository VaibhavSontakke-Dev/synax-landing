"use client";

import { BadgeCheck, BellRing, Check, CircleX, FileSpreadsheet, Fingerprint, Gauge, PackageOpen, ReceiptText, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useDemo } from "./demo-provider";
import { SectionTag } from "./section-tag";

/**
 * "How we compare": the same daily jobs in two columns, "Today, with spreadsheets" and "With Synax". No other vendor is
 * named or described. Two tall panels side by side (stacked on phones), an icon for each job. The visitor taps the
 * jobs that trouble them in the first column; the matching Synax row ticks and lights up, and the picked jobs can be sent
 * with a demo request (they prefill the form's message). Words: "Comparison" (rows "Comparison.rows.r<n>").
 * The older three-way benchmark in _data/benchmark.ts is still used by /why-synax.
 */
const ROWS = [
  { id: "r1", Icon: Gauge },
  { id: "r2", Icon: PackageOpen },
  { id: "r3", Icon: BadgeCheck },
  { id: "r4", Icon: Fingerprint },
  { id: "r5", Icon: ReceiptText },
  { id: "r6", Icon: BellRing },
] as const;

export function Comparison({ onSeeProducts }: { onSeeProducts: () => void }) {
  const t = useTranslations("Comparison");
  const { openDemo } = useDemo();
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  // In the table's order, whatever order they were tapped in.
  const jobs = ROWS.filter(({ id }) => picked.includes(id)).map(({ id }) => t(`rows.${id}.area`));

  return (
    <section id="comparison" aria-labelledby="comparison-heading" className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div data-anim-stagger="rise" className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
        <SectionTag>{t("tag")}</SectionTag>
        <h2 id="comparison-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t("title")}
        </h2>
        <p className="text-xs text-slate-600 sm:text-sm md:text-base">{t("lead")}</p>
      </div>

      <div data-anim="rise" className="mx-auto max-w-5xl">
        {/* From md the two panels share the same row tracks (subgrid), so each job sits level in both. */}
        <div className="grid gap-4 md:grid-cols-2 md:grid-rows-[repeat(7,auto)] md:gap-y-0">
          {/* Today: plain and muted, with a dashed border */}
          <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 sm:p-6 md:row-span-7 md:grid md:grid-rows-subgrid">
            <div className="flex items-center gap-3 pb-5">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-slate-200 text-slate-500">
                <FileSpreadsheet className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-slate-600">{t("today")}</h3>
                <p className="text-xs font-semibold text-accent-strong">{t("pickHint")}</p>
              </div>
            </div>
            <ul className="divide-y divide-slate-200 md:row-span-6 md:grid md:grid-rows-subgrid">
              {ROWS.map(({ id, Icon }) => {
                const on = picked.includes(id);
                return (
                  <li key={id} className="flex">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(id)}
                      className={`-mx-2 flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange-500 sm:py-3.5 ${
                        on ? "bg-orange-100/70 dark:bg-orange-400/15" : "hover:bg-surface"
                      }`}
                    >
                      <span className="max-sm:hidden flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-surface text-slate-400">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase">{t(`rows.${id}.area`)}</span>
                        <span className="block text-sm leading-snug text-slate-600">{t(`rows.${id}.today`)}</span>
                        {/* Stacked panels: the answer shows right under the job. */}
                        {on ? <span className="mt-1.5 block text-sm leading-snug font-semibold text-brand md:hidden">{t(`rows.${id}.synax`)}</span> : null}
                      </span>
                      <span
                        className={`flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                          on ? "border-orange-400 bg-orange-400 text-blue-950" : "border-slate-300 bg-surface"
                        }`}
                        aria-hidden="true"
                      >
                        {on ? <Check className="size-4" /> : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* With Synax: navy, lifted, ticked */}
          <div className="keep-light-palette relative overflow-hidden rounded-3xl border-2 border-transparent bg-gradient-to-br from-blue-900 to-blue-950 p-5 text-white shadow-2xl sm:p-6 md:row-span-7 md:grid md:grid-rows-subgrid">
            <span className="absolute -top-20 -right-16 size-64 rounded-full bg-orange-400/20 blur-3xl" aria-hidden="true" />
            <div className="relative flex items-center gap-3 pb-5">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-orange-400 text-blue-950">
                <Sparkles className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-extrabold">{t("withSynax")}</h3>
            </div>
            <ul className="relative divide-y divide-white/10 md:row-span-6 md:grid md:grid-rows-subgrid">
              {ROWS.map(({ id }, i) => {
                const on = picked.includes(id);
                return (
                  <li
                    key={id}
                    className={`-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-[background-color,opacity] duration-300 sm:py-3.5 ${
                      on ? "bg-white/12" : picked.length ? "opacity-55" : ""
                    }`}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center" aria-hidden="true">
                      <span
                        className={`flex size-7 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-all duration-300 ${
                          on ? "scale-125 border-orange-300 bg-orange-400 text-blue-950" : "border-white/30 text-white/60"
                        }`}
                      >
                        {on ? <Check className="size-4" /> : i + 1}
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold tracking-wider text-sky-300 uppercase">{t(`rows.${id}.area`)}</span>
                      <span className="block text-sm leading-snug font-semibold">{t(`rows.${id}.synax`)}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* What the visitor picked, and the way to see exactly that. */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-orange-300 bg-surface p-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-slate-900" aria-live="polite">
            {picked.length ? t("picked", { count: picked.length, total: ROWS.length }) : t("pickPrompt")}
          </p>
          {picked.length ? (
            <div className="flex shrink-0 items-center gap-3">
              <button type="button" onClick={() => setPicked([])} className="cursor-pointer text-xs font-semibold text-slate-500 underline">
                {t("clear")}
              </button>
              <button
                type="button"
                onClick={() => openDemo(undefined, t("demoMessage", { jobs: jobs.join(", ") }))}
                className="cursor-pointer rounded-lg bg-brand-solid px-4 py-2.5 text-[0.8125rem] font-semibold text-white shadow-sm transition-colors hover:bg-brand-solid-hover"
              >
                {t("pickCta")}
              </button>
            </div>
          ) : null}
        </div>

        <div className="keep-light-palette mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-solid p-5 text-white shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="text-lg leading-snug font-extrabold">{t("ctaTitle")}</h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300">{t("ctaCopy")}</p>
          </div>
          <button
            type="button"
            onClick={onSeeProducts}
            className="shrink-0 cursor-pointer rounded-lg border-2 border-orange-400 bg-transparent px-4 py-[10px] text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
          >
            {t("explore")}
          </button>
        </div>
      </div>
    </section>
  );
}
