"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronRight, Cog, Pause, Play, QrCode } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";
import { OPS, QTY, type OpWords } from "./job";

/** Headline beside a live job card: the sample housing moves operation by operation, and any stop can be opened. */
export function JobHero() {
  const t = useTranslations("FeaturePage.routeCards");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const words = t.raw("job.ops") as OpWords[];
  const [at, setAt] = useState(2);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setAt((n) => (n + 1) % OPS.length), 2600);
    return () => window.clearTimeout(id);
  }, [playing, at]);
  const op = OPS[at];
  const figures = [
    { label: t("hero.good"), value: op.good, tone: "text-emerald-300" },
    { label: t("hero.reject"), value: op.reject, tone: op.reject ? "text-red-300" : "text-white/50" },
    { label: t("hero.rework"), value: op.rework, tone: op.rework ? "text-amber-300" : "text-white/50" },
    { label: t("hero.hold"), value: op.hold, tone: op.hold ? "text-amber-300" : "text-white/50" },
  ];

  return (
    <section aria-labelledby="feature-heading" className="border-b border-slate-200 bg-gradient-to-b from-orange-50 via-surface to-sky-50">
      <div className="mx-auto max-w-7xl px-4 pt-3 pb-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            <li>
              <Link href="/products" className="hover:text-brand hover:underline">
                {ts("breadcrumbProducts")}
              </Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li>
              <Link href={hrefFor("precision")} className="hover:text-brand hover:underline">
                {name}
              </Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li aria-current="page" className="text-slate-900">
              {t("name")}
            </li>
          </ol>
        </nav>

        <div className="mt-3 grid items-center gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent-strong uppercase">{t("eyebrow")}</p>
            <h1 id="feature-heading" className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t("titleHead")} <span className="text-accent-strong">{t("titleTail")}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t("lead")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <DemoButton product={name} />
              <a href="#flow" className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-surface px-4 py-3 text-sm font-semibold text-brand hover:border-orange-300 focus-visible:outline-2 focus-visible:outline-orange-500">
                {t("explore")} <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-3xl bg-[#0f1b33] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
              <p className="flex items-center gap-2.5">
                <QrCode className="size-7 text-orange-300" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-extrabold text-white">{t("hero.card")}</span>
                  <span className="block text-xs text-white/65">{t("hero.part", { n: QTY })}</span>
                </span>
              </p>
              <button
                type="button"
                onClick={() => setPlaying(!playing)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
                {t(playing ? "hero.pause" : "hero.play")}
              </button>
            </div>

            {/* Two rows of four: left to right, down, then right to left, as a job snakes across a floor. */}
            <ol className="grid grid-cols-4 gap-x-3 gap-y-4 px-4 py-4">
              {OPS.map((o, i) => {
                const state = i < at ? "done" : i === at ? "now" : "next";
                const row = i < 4 ? 1 : 2;
                const column = i < 4 ? i + 1 : 8 - i;
                return (
                  <li key={o.code} className="relative" style={{ gridRow: row, gridColumn: column }}>
                    {i !== 3 && i !== 7 && (
                      <span aria-hidden="true" className={`absolute top-1/2 h-1 w-3 ${row === 1 ? "left-full" : "right-full"}`}>
                        <span className={`block h-full transition-colors duration-700 ${i < at ? "bg-orange-400" : "bg-white/15"}`} />
                      </span>
                    )}
                    {i === 3 && <span aria-hidden="true" className={`absolute top-full left-1/2 h-4 w-1 transition-colors duration-700 ${i < at ? "bg-orange-400" : "bg-white/15"}`} />}
                    <button
                      type="button"
                      aria-pressed={state === "now"}
                      onClick={() => {
                        setAt(i);
                        setPlaying(false);
                      }}
                      className={`h-full w-full cursor-pointer rounded-xl border p-2 text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-orange-400 ${state === "now" ? "-translate-y-0.5 border-orange-300 bg-white shadow-lg shadow-orange-500/30" : state === "done" ? "border-orange-400/50 bg-orange-400/15 hover:bg-orange-400/25" : "border-white/15 bg-white/5 hover:bg-white/10"}`}
                    >
                      <span className={`flex items-center justify-between text-[10px] font-bold ${state === "now" ? "text-[#1d3a8a]" : "text-white/55"}`}>
                        OP {o.code}
                        {state === "done" && <Check className="size-3.5 text-orange-300" aria-hidden="true" />}
                        {state === "now" && <Cog className={`size-3.5 ${o.spins ? "animate-spin [animation-duration:2.5s] motion-reduce:animate-none" : ""}`} aria-hidden="true" />}
                      </span>
                      <span className={`mt-0.5 block text-[11px] leading-tight font-extrabold sm:text-xs ${state === "now" ? "text-[#0f1b33]" : "text-white"}`}>{words[i].name}</span>
                      <span className={`mt-0.5 hidden text-[10px] sm:block ${state === "now" ? "text-slate-600" : "text-white/55"}`}>{o.machine}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mx-4 rounded-2xl bg-white/10 p-3" aria-live={playing ? "off" : "polite"}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-extrabold text-white">
                  {words[at].name} · {op.machine}
                </p>
                <p className="text-[11px] text-white/65">
                  {t("hero.time")}: {op.time}
                </p>
              </div>
              <p className="mt-1 min-h-10 text-xs leading-relaxed text-white/80">{words[at].records}</p>
              <dl className="mt-2 grid grid-cols-4 gap-2">
                {figures.map((f) => (
                  <div key={f.label} className="rounded-lg bg-black/25 px-2 py-1 text-center">
                    <dd className={`text-lg font-extrabold tabular-nums ${f.tone}`}>{f.value}</dd>
                    <dt className="text-[10px] leading-tight text-white/65">{f.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="px-4 py-2.5">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full bg-orange-400 transition-all duration-700" style={{ width: `${((at + 1) / OPS.length) * 100}%` }} />
              </div>
              <figcaption className="mt-1.5 flex justify-between gap-3 text-[11px] text-white/60">
                <span>{t("hero.progress", { n: at + 1, total: OPS.length })}</span>
                <span>{t("sample")}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
