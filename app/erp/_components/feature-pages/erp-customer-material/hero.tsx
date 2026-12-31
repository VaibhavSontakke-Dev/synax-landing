"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";

/** Three sample materials: quantities and how far each has travelled (0 received … 5 sent back). */
const MATERIALS = [
  { id: "CM-2026-001", received: 100, store: 30, floor: 10, sent: 52, scrap: 8, at: 5 },
  { id: "CM-2026-002", received: 40, store: 12, floor: 22, sent: 6, scrap: 0, at: 4 },
  { id: "CM-2026-003", received: 24, store: 24, floor: 0, sent: 0, scrap: 0, at: 2 },
];
const PARTS = [
  ["store", "bg-sky-400"],
  ["floor", "bg-amber-400"],
  ["sent", "bg-emerald-400"],
  ["scrap", "bg-red-400"],
] as const;

type Item = { name: string; customer: string; unit: string; records: string[] };

/** Headline beside a demonstration ledger: pick a material ID, then a stage, and read what is on record there. */
export function MaterialHero() {
  const t = useTranslations("FeaturePage.customerMaterial");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const items = t.raw("hero.materials") as Item[];
  const stages = t.raw("hero.stages") as string[];
  const [pick, setPick] = useState(0);
  const [stage, setStage] = useState(0);
  const [auto, setAuto] = useState(true);
  const m = MATERIALS[pick];
  const item = items[pick];

  // Walk the material along its journey until the visitor takes over.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStage((s) => (s >= m.at ? 0 : s + 1)), 2600);
    return () => clearInterval(timer);
  }, [auto, m.at]);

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
              <p className="text-sm font-extrabold text-white">{t("hero.ledger")}</p>
              <span className="rounded-full border border-orange-300/50 px-2 py-0.5 text-[10px] font-bold text-orange-300 uppercase">{t("hero.demo")}</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {MATERIALS.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={i === pick}
                  onClick={() => {
                    setPick(i);
                    setStage(0);
                  }}
                  className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-orange-400 ${i === pick ? "border-orange-300 bg-white/15" : "border-white/15 bg-white/5 hover:border-orange-300"}`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-extrabold text-white">
                    <Package className="size-3.5 text-orange-300" aria-hidden="true" /> {x.id}
                  </span>
                  <span className="mt-1 block text-[11px] leading-tight text-white/70">{items[i].name}</span>
                </button>
              ))}
            </div>

            <p className="mt-3 text-xs text-white/70">
              {item.customer} · <b className="text-white">{m.received} {item.unit}</b> {t("hero.received")}
            </p>
            <div className="mt-1.5 flex h-3 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              {PARTS.map(([key, colour]) => (
                <span key={key} className={`h-full transition-all duration-700 ${colour}`} style={{ width: `${(m[key] / m.received) * 100}%` }} />
              ))}
            </div>
            <dl className="mt-2 grid grid-cols-4 gap-2">
              {PARTS.map(([key, colour]) => (
                <div key={key} className="rounded-xl bg-white/10 px-2 py-1.5">
                  <dd className="text-base font-extrabold text-white tabular-nums">{m[key]}</dd>
                  <dt className="flex items-center gap-1 text-[10px] leading-tight text-white/70">
                    <span className={`size-1.5 shrink-0 rounded-full ${colour}`} aria-hidden="true" /> {t(`hero.parts.${key}`)}
                  </dt>
                </div>
              ))}
            </dl>

            <ol className="relative mt-4 grid grid-cols-6">
              <span className="absolute top-2 right-[8.3%] left-[8.3%] h-0.5 bg-white/15" aria-hidden="true" />
              <span className="absolute top-2 left-[8.3%] h-0.5 bg-orange-400 transition-all duration-700" style={{ width: `${Math.min(stage, m.at) * 16.67}%` }} aria-hidden="true" />
              {stages.map((label, i) => (
                <li key={label} className="relative flex justify-center">
                  <button
                    type="button"
                    aria-pressed={i === stage}
                    onClick={() => {
                      setAuto(false);
                      setStage(i);
                    }}
                    className="flex cursor-pointer flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-orange-400"
                  >
                    <span className={`size-4 rounded-full border-2 transition-all ${i === stage ? `scale-125 border-white ${i <= m.at ? "bg-orange-400" : "bg-[#0f1b33]"}` : i <= m.at ? "border-orange-400 bg-[#0f1b33]" : "border-white/25 bg-[#0f1b33]"}`} aria-hidden="true" />
                    <span className={`text-center text-[10px] leading-tight font-bold max-sm:sr-only ${i === stage ? "text-orange-300" : "text-white/60"}`}>{label}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-3 min-h-14 rounded-xl bg-white/10 px-3 py-2 text-xs leading-relaxed text-white" aria-live={auto ? "off" : "polite"}>
              <b className="block text-orange-300">{stages[stage]}</b>
              {stage <= m.at ? item.records[stage] : t("hero.notYet")}
            </p>
            <figcaption className="mt-2 text-right text-[10px] text-white/60">{t("sample")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
