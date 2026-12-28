"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { LucideIcon } from "lucide-react";
import { Building2, Check, ChevronLeft, ChevronRight, Factory, FolderKanban, Laptop, Users } from "lucide-react";
import { SectionTag } from "./section-tag";
import { industryHref } from "../_data/industries";
import { useDemo } from "./demo-provider";
import { ERP_SUPPORTS, hrefFor, type ProductKey } from "../_data/products";

/**
 * "Market-Ready Platforms" — the product cards.
 *
 * Icon colours are the Products menu's (green / navy / orange). Buttons follow the
 * hero's two styles: Demo = solid navy (the primary action), Explore = 2px orange outline. The carousel
 * state that used to live in HomeView (and re-rendered the whole page on every
 * scroll tick) is local here. Copy is the original section's.
 */

type Tone = "emerald" | "navy" | "orange";

const TONES: Record<Tone, { bar: string; chipTile: string }> = {
  emerald: { bar: "border-t-emerald-600", chipTile: "bg-emerald-50 text-emerald-600" },
  navy: { bar: "border-t-blue-900", chipTile: "bg-slate-100 text-brand" },
  orange: { bar: "border-t-orange-600", chipTile: "bg-orange-50 text-accent-strong" },
};

interface Product {
  Icon: LucideIcon;
  tone: Tone;
  /** The product's own page: /products/<slug>. Also the message id: texts live in messages/*.json under "Carousel.items.<key>". */
  key: ProductKey;
  demoName: string;
}

// Listed in carousel order. Names come from "Products.<key>.name"; everything else from "Carousel.items.<key>".
// The five products (see MAIN_PRODUCTS in _data/products.ts).
const PRODUCTS: Product[] = [
  { Icon: Factory, tone: "emerald", key: "precision", demoName: "Manufacturing ERP" },
  { Icon: Building2, tone: "navy", key: "hrms", demoName: "HRMS" },
  { Icon: Users, tone: "orange", key: "staffing", demoName: "Staffing & Resource Management" },
  { Icon: FolderKanban, tone: "navy", key: "projects", demoName: "Project Management" },
  { Icon: Laptop, tone: "emerald", key: "assets", demoName: "Asset Management" },
];

const BULLETS = ["b1", "b2", "b3", "b4", "b5"] as const;

/** The industry pages each product is used in: the same ones its own page lists. */
const BUILT_FOR: Record<string, readonly string[]> = {
  hrms: ["plant-workforce-hcm", "it-services-staffing"],
  staffing: ["it-services-staffing"],
  projects: ["it-services-staffing"],
  assets: ["plant-workforce-hcm", "it-services-staffing"],
};

export function Products() {
  const t = useTranslations("Carousel");
  const tp = useTranslations("Products");
  const tn = useTranslations("Nav");
  const tb = useTranslations("Buttons");
  const ti = useTranslations("Industries");
  const { openDemo } = useDemo();
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  /** The card picked with a tab; on wide screens (all cards visible, nothing to scroll) it is shown with an orange outline. */
  const [picked, setPicked] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [edges, setEdges] = useState({ canPrev: false, canNext: true });

  const step = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!track || !(first instanceof HTMLElement)) return 0;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };

  const behavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const scrollBy = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * step(), behavior: behavior() });
  };

  const scrollToIndex = (index: number) => {
    trackRef.current?.scrollTo({ left: index * step(), behavior: behavior() });
  };

  /**
   * A tab click: scrolls the row on phones and tablets (where the cards slide), and on every screen marks the card as picked,
   * brings it into view if it is off screen, and moves keyboard focus to it. Where every card is on screen the row does not scroll
   * on a desktop, so scrolling alone did nothing there.
   */
  const pick = (index: number) => {
    setActiveIndex(index);
    setPicked(index);
    scrollToIndex(index);
    const card = cardRefs.current[index];
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ behavior: behavior(), block: "nearest", inline: "nearest" });
  };

  const onScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget;
    const max = Math.max(scrollWidth - clientWidth, 0);
    setProgress(max === 0 ? 0 : scrollLeft / max);
    setEdges({ canPrev: scrollLeft > 1, canNext: scrollLeft < max - 1 });
    const s = step();
    if (s > 0) setActiveIndex(Math.min(PRODUCTS.length - 1, Math.round(scrollLeft / s)));
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollBy(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <section id="products" aria-labelledby="products-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div data-anim-stagger="rise" className="mb-8 space-y-3 text-center">
        <SectionTag>{t("tag")}</SectionTag>
        <h2 id="products-heading" className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mx-auto max-w-2xl text-xs text-slate-600 sm:text-sm">
          {t("lead")}
        </p>
      </div>

      {/* Quick picks: only where the cards slide (from lg all are on screen). */}
      <ul data-anim="rise" className="mb-6 flex flex-wrap justify-center gap-2 lg:hidden" aria-label={t("jumpAria")}>
        {PRODUCTS.map((p, i) => {
          const tone = TONES[p.tone];
          const active = i === activeIndex;
          return (
            <li key={p.key}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-current={active ? "true" : undefined}
                className={`flex cursor-pointer items-center gap-2 rounded-full bg-surface py-1.5 pr-3 pl-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                  active
                    ? "border-2 border-brand-line font-semibold text-slate-900"
                    : "border border-slate-300 text-slate-700 hover:border-slate-400"
                }`}
              >
                <span className={`flex size-6 items-center justify-center rounded-lg ${tone.chipTile}`}>
                  <p.Icon className="size-3.5" aria-hidden="true" />
                </span>
                {t(`items.${p.key}.short`)}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Carousel controls */}
      <div className="mb-3 flex items-center justify-end gap-3 lg:hidden">
        <span className="text-xs font-medium text-slate-500">
          {t("position", { current: activeIndex + 1, total: PRODUCTS.length })}
        </span>
        <div
          className="h-1 w-16 overflow-hidden rounded-full bg-slate-200 sm:w-24"
          role="progressbar"
          aria-label={t("progressAria")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <div
            className="h-full rounded-full bg-brand-solid transition-[width] duration-200"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          disabled={!edges.canPrev}
          aria-label={t("prev")}
          className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-surface text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          disabled={!edges.canNext}
          aria-label={t("next")}
          className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-surface text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      {/* Cards */}
      <div
        id="product-cards"
        ref={trackRef}
        role="region"
        aria-label={t("region")}
        tabIndex={0}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        data-anim="rise-lg"
        className="grid auto-cols-[84%] grid-flow-col snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] sm:auto-cols-[47%] lg:grid-flow-row lg:grid-cols-6 lg:snap-none lg:overflow-visible lg:[&>*]:col-span-2 lg:[&>*:nth-child(4)]:col-start-2 [&::-webkit-scrollbar]:hidden"
      >
        {PRODUCTS.map((p, i) => {
          const tone = TONES[p.tone];
          return (
            <article
              key={p.key}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              tabIndex={-1}
              data-product-slide
              aria-roledescription="slide"
              aria-label={t("slide", { current: i + 1, total: PRODUCTS.length, title: tp(`${p.key}.name`) })}
              className={`group flex h-full min-w-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-md transition-[box-shadow,outline-color,transform] duration-300 outline-2 outline-offset-2 hover:-translate-y-1.5 hover:shadow-2xl focus-visible:outline-orange-400 ${picked === i ? "outline-orange-400 shadow-xl" : "outline-transparent"}`}
            >
              {/* Head: name, the question the product answers, and where its work ends up. One quiet style for all; only the thin bar differs. */}
              <div className={`border-b border-t-4 border-b-slate-200 bg-slate-50 p-4 ${tone.bar}`}>
                <div className="flex items-center">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-surface text-brand">
                    <p.Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-2.5 min-h-[2.75rem] text-lg leading-tight font-extrabold text-slate-900">{tp(`${p.key}.name`)}</h3>
                <p className="mt-1 min-h-[2.5rem] text-[13px] leading-snug font-semibold text-brand">{t(`items.${p.key}.hook`)}</p>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  {t(`items.${p.key}.statLabel`)}: <span className="font-bold text-slate-700">{t(`items.${p.key}.statValue`)}</span>
                </p>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="min-h-[2.25rem] text-xs leading-snug font-medium text-slate-600">{t(`items.${p.key}.tagline`)}</p>
                <ul className="mt-3 space-y-1.5 text-xs font-medium text-slate-800">
                  {BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className={`mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full ${tone.chipTile}`}>
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{t(`items.${p.key}.${bullet}`)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <p className="w-full text-[10px] font-bold tracking-wide text-slate-500 uppercase">{tn("erpSupports")}</p>
                  {(p.key === "precision"
                    ? ERP_SUPPORTS.map((s) => ({ href: s.href, label: tn(s.key) }))
                    : BUILT_FOR[p.key].map((id) => ({ href: industryHref(id), label: ti(`${id}.name`) }))
                  ).map((l) => (
                    <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:border-slate-400">
                      {l.label}
                      <ChevronRight className="size-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => openDemo(p.demoName)}
                    className="flex flex-1 cursor-pointer items-center justify-center rounded-lg bg-brand-solid px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                  >
                    {tb("scheduleDemo")}
                  </button>
                  <Link
                    href={hrefFor(p.key)}
                    aria-label={t("exploreAria", { title: tp(`${p.key}.name`) })}
                    className="flex items-center justify-center gap-1 rounded-lg border-2 border-orange-500 px-3 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                  >
                    <span>{t("explore")}</span>
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
