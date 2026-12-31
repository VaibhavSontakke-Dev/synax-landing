"use client";

import { useState } from "react";
import { ChevronRight, Cog, Drill, Factory, Scissors } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";

/** The four sample machines: their icon and the colour of their state. */
const MACHINES = [
  { icon: Cog, dot: "bg-red-500", text: "text-red-300" },
  { icon: Drill, dot: "bg-amber-400", text: "text-amber-300" },
  { icon: Factory, dot: "bg-sky-400", text: "text-sky-300" },
  { icon: Scissors, dot: "bg-emerald-400", text: "text-emerald-300" },
];

type Machine = { id: string; kind: string; state: string; views: [string, string][][] };

/** Headline beside a demonstration maintenance control centre: pick a machine, then what to look at. */
export function MaintenanceHero() {
  const t = useTranslations("FeaturePage.maintenance");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const machines = t.raw("hero.machines") as Machine[];
  const tabs = t.raw("hero.tabs") as string[];
  const [pick, setPick] = useState(0);
  const [tab, setTab] = useState(0);
  const machine = machines[pick];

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
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {machines.map((m, i) => {
                const { icon: Icon, dot, text } = MACHINES[i];
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={i === pick}
                    onClick={() => setPick(i)}
                    className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-300 ${i === pick ? "border-sky-300 bg-white/15" : "border-white/15 bg-white/5 hover:border-sky-300"}`}
                  >
                    <span className="flex items-center justify-between">
                      <Icon className="size-7 text-white/80" strokeWidth={1.4} aria-hidden="true" />
                      <span className={`size-2.5 rounded-full ${dot}`} aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 block text-xs font-extrabold text-white">{m.id}</span>
                    <span className="block text-[10px] text-white/60">{m.kind}</span>
                    <span className={`mt-0.5 block text-[11px] leading-tight font-bold ${text}`}>{m.state}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex gap-1 rounded-xl bg-white/5 p-1">
              {tabs.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={i === tab}
                  onClick={() => setTab(i)}
                  className={`flex-1 cursor-pointer rounded-lg px-1 py-1.5 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-sky-300 ${i === tab ? "bg-white text-[#111a2b]" : "text-white/70 hover:text-white"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <dl key={`${pick}-${tab}`} data-mnt className="mt-2 min-h-[10rem]" aria-live="polite">
              <style>{"@keyframes mnt-in{from{opacity:0;transform:translateY(4px)}}[data-mnt]{animation:mnt-in .3s ease}@media(prefers-reduced-motion:reduce){[data-mnt]{animation:none}}"}</style>
              {machine.views[tab].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-white/10 py-2 text-xs last:border-0">
                  <dt className="text-white/60">{k}</dt>
                  <dd className="text-right font-bold text-white">{v}</dd>
                </div>
              ))}
            </dl>
            <figcaption className="mt-1 text-right text-[10px] text-white/60">{t("sample")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
