"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Cog, RadioTower } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";
import { MACHINES, TONE, type State } from "./data";
import { DayBar } from "./day-bar";

/** The second machine's state steps through these, to show how a change looks. */
const CHANGES: State[] = ["IDLE", "RUNNING", "RUNNING", "HOLD"];

/** Headline beside a demonstration control room: six sample machines reporting to a gateway; pick one to open it. */
export function ControlRoom() {
  const t = useTranslations("FeaturePage.machines");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const [at, setAt] = useState(1);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 4000);
    return () => window.clearInterval(id);
  }, []);
  const machines = MACHINES.map((m, i) => (i === 1 ? { ...m, state: CHANGES[tick % CHANGES.length] } : m));
  const m = machines[at];
  const count = (states: State[]) => machines.filter((x) => states.includes(x.state)).length;
  const summary = [
    { label: t("states.RUNNING"), n: count(["RUNNING"]), tone: TONE.RUNNING },
    { label: t("hero.waiting"), n: count(["IDLE", "HOLD"]), tone: TONE.IDLE },
    { label: t("states.ALARM"), n: count(["ALARM"]), tone: TONE.ALARM },
  ];
  const facts = [
    { label: t("hero.job"), value: m.card },
    { label: t(m.method === "IO" ? "hero.partsOperator" : "hero.parts"), value: String(m.parts) },
    { label: t("hero.cycle"), value: m.cycle },
    { label: t("hero.load"), value: m.load === null ? null : `${m.state === "RUNNING" ? m.load || 38 : 0}%` },
  ];

  return (
    <section aria-labelledby="feature-heading" className="border-b border-slate-200 bg-gradient-to-b from-orange-50 via-surface to-sky-50">
      <style>{"@keyframes mm-flow{to{background-position:0 12px}}"}</style>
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

        <div className="mt-3 grid items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent-strong uppercase">{t("eyebrow")}</p>
            <h1 id="feature-heading" className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-brand sm:text-4xl">
              {t("titleHead")} <span className="text-accent-strong">{t("titleTail")}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t("lead")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <DemoButton product={name} />
              <a href="#floor" className="rounded-md border border-slate-300 bg-surface px-4 py-3 text-sm font-semibold text-brand hover:border-orange-300 focus-visible:outline-2 focus-visible:outline-orange-500">
                {t("hero.explore")}
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-3xl bg-[#0b1528] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
              <p className="flex items-center gap-2 text-sm font-extrabold text-white">
                {t("hero.title")}
                <span className="rounded-full border border-orange-300/50 px-2 py-0.5 text-[10px] font-bold text-orange-300 uppercase">{t("hero.demo")}</span>
              </p>
              <dl className="flex gap-3">
                {summary.map((s) => (
                  <div key={s.label} className="flex items-center gap-1.5 text-xs">
                    <span className={`size-2 rounded-full ${s.tone.dot}`} aria-hidden="true" />
                    <dt className="text-white/65">{s.label}</dt>
                    <dd className={`font-extrabold tabular-nums ${s.tone.text}`}>{s.n}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* The floor: a faint grid, the machines, and a line from each column down to the gateway. */}
            <div className="bg-[linear-gradient(rgba(253,186,116,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(253,186,116,0.07)_1px,transparent_1px)] bg-[size:24px_24px] px-4 pt-3">
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {machines.map((x, i) => (
                  <li key={x.name}>
                    <button
                      type="button"
                      aria-pressed={i === at}
                      onClick={() => setAt(i)}
                      className={`w-full cursor-pointer rounded-xl border p-2.5 text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-orange-400 ${TONE[x.state].border} ${i === at ? "bg-white/15 shadow-lg shadow-orange-500/20" : "bg-white/5 hover:bg-white/10"}`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-white">{x.name}</span>
                        <span className="relative flex size-2.5" aria-hidden="true">
                          {x.state === "RUNNING" && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${TONE[x.state].dot}`} />}
                          <span className={`relative inline-flex size-2.5 rounded-full ${TONE[x.state].dot}`} />
                        </span>
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2">
                        <span className={`text-[11px] font-bold ${TONE[x.state].text}`}>{t(`states.${x.state}`)}</span>
                        <Cog className={`size-4 text-white/45 ${x.state === "RUNNING" ? "animate-spin [animation-duration:3s] motion-reduce:animate-none" : ""}`} aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 block text-[10px] text-white/50">{t(`methods.${x.method}`)}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex justify-around" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-3 w-0.5 bg-[linear-gradient(#fdba74_50%,transparent_50%)] bg-[size:2px_12px] motion-safe:animate-[mm-flow_0.8s_linear_infinite]" />
                ))}
              </div>
              <p className="mx-auto flex w-fit items-center gap-1.5 rounded-full border border-orange-300/40 bg-orange-400/10 px-3 py-0.5 text-[11px] font-bold text-orange-200">
                <RadioTower className="size-3.5" aria-hidden="true" /> {t("hero.gateway")}
              </p>
            </div>

            <div className="m-3 rounded-2xl bg-white/10 p-3">
              <p className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-extrabold text-white">
                  {m.name} · <span className={TONE[m.state].text}>{t(`states.${m.state}`)}</span>
                </span>
                <span className="text-[11px] text-white/60">{t(`methods.${m.method}`)}</span>
              </p>
              <dl className="mt-2 grid grid-cols-4 gap-2">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-lg bg-black/25 px-2 py-1 text-center">
                    <dd className={`font-extrabold tabular-nums ${f.value === null ? "text-[11px] leading-6 text-white/40" : "text-sm whitespace-nowrap text-white sm:text-base"}`}>{f.value ?? t("hero.notReported")}</dd>
                    <dt className="text-[10px] leading-tight text-white/60">{f.label}</dt>
                  </div>
                ))}
              </dl>
              <DayBar day={m.day} label={t("hero.day")} className="mt-2 h-2.5" />
              <figcaption className="mt-1 flex justify-between gap-3 text-[10px] text-white/55">
                <span>{t("hero.day")}</span>
                <span>{t("sample")}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
