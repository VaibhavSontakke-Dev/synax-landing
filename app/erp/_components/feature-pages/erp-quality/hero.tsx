"use client";

import { useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";

/** Records of one sample part, in the order they are made. Each question lights the records that answer it. */
const ASK = [
  { from: 7, lit: [0, 1, 2, 3, 4, 5, 6, 7] },
  { from: 0, lit: [0, 1, 2, 6, 7, 8] },
  { from: 4, lit: [4, 3, 2, 6, 8] },
];
type Node = { label: string; value: string; detail: string };
type Question = { ask: string; answer: string };

/** Headline beside a demonstration trace: ask a question, watch the chain answer it, open any record. */
export function QualityHero() {
  const t = useTranslations("FeaturePage.quality");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const nodes = t.raw("hero.nodes") as Node[];
  const questions = t.raw("hero.questions") as Question[];
  const [q, setQ] = useState(0);
  const [at, setAt] = useState(ASK[0].from);
  const lit = ASK[q].lit;

  return (
    <section aria-labelledby="feature-heading" className="border-b border-slate-200 bg-gradient-to-b from-orange-50 via-surface to-sky-50">
      <style>{`@keyframes qa-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){[data-qa]{animation:none!important}}`}</style>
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
            <div className="mt-3 space-y-1.5">
              {questions.map((x, i) => (
                <button
                  key={x.ask}
                  type="button"
                  aria-pressed={i === q}
                  onClick={() => {
                    setQ(i);
                    setAt(ASK[i].from);
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-orange-400 ${i === q ? "border-orange-300 bg-white/15" : "border-white/15 bg-white/5 hover:border-orange-300"}`}
                >
                  <Search className="size-3.5 shrink-0 text-orange-300" aria-hidden="true" /> {x.ask}
                </button>
              ))}
            </div>
            <ol key={q} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {nodes.map((n, i) => (
                <li key={n.label}>
                  <button
                    type="button"
                    data-qa
                    aria-pressed={i === at}
                    onClick={() => setAt(i)}
                    style={{ animation: `qa-in .4s ease ${lit.indexOf(i) * 90}ms both` }}
                    className={`h-full w-full cursor-pointer rounded-xl border px-2.5 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-orange-400 ${i === at ? "border-orange-300 bg-surface" : lit.includes(i) ? "border-orange-400/70 bg-white/15" : "border-white/10 bg-white/5"}`}
                  >
                    <span className={`block text-[10px] font-bold uppercase ${i === at ? "text-slate-500" : "text-white/70"}`}>{n.label}</span>
                    <span className={`block text-xs font-extrabold ${i === at ? "text-slate-900" : "text-white"}`}>{n.value}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-3 min-h-20 rounded-xl bg-white/10 px-3 py-2 text-xs leading-relaxed text-white" aria-live="polite">
              <b className="block text-orange-300">{questions[q].answer}</b>
              {nodes[at].detail}
            </div>
            <figcaption className="mt-2 text-right text-[10px] text-white/60">{t("sample")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
