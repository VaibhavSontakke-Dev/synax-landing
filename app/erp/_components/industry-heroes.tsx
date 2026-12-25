import { Fragment } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Check, ChevronRight, Users } from "lucide-react";
import { PRODUCT_DATA, hrefFor } from "../_data/products";
import { isProductHosted, tourTitleOf, type IndustryPage } from "../_data/industries";
import { Breadcrumb } from "./site-page";
import { SectionTag } from "./section-tag";
import { DemoButton, TourButton } from "./demo-buttons";
import { Reveal } from "./reveal";
import { HeroFit } from "./hero-fit";
import { CountUp } from "./count-up";
import { HrmsHeroVisual } from "./product-pages/people-hero-visuals";
import { OilGasMotion } from "./oil-gas-motion";
import { AeroSky } from "./aero-sky";
import { MachineMotion } from "./machine-motion";
import { RubberMotion } from "./rubber-motion";
import { PrecisionHeroVisual } from "./product-pages/precision-hero-visual";
import { RubberHeroVisual } from "./product-pages/rubber-hero-visual";
import { MachineScene } from "./machine-scene";
import { ItStaffingScene } from "./it-staffing-scene";

/**
 * One hero per industry page, each with its own composition (they are meant to look different from each
 * other and from the product pages):
 *   aerospace-defence            "Flight deck"  full-bleed sky photo, corner brackets, a glass gate bar
 *   precision-cnc-machining      "Drawing"      copy beside our own drawn picture of a turned shaft and its part record
 *   it-services-staffing         "Pipeline"     centred headline over a requirement-to-billing board
 *   (any other page)             "Poster"       oversized type on the page's heroImage, a six-step line
 *                                              (industrial-machinery-equipment, oil-gas-energy)
 *   plant-workforce-hcm          "Roster"       copy beside one card with a plant-floor photo header
 * Copy and flow steps come from `_data/industries.ts`; the small numbers and names inside the mock cards and
 * boards are samples and say so. Photos are the files in /public/images. Server components.
 */

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

/** Where the coloured part of the headline starts. A translated page carries the two parts itself. */
function splitTitle(page: IndustryPage) {
  if (page.titleHead !== undefined) return { head: page.titleHead, tail: page.titleTail ?? "" };
  const cut = page.title.indexOf(" for ");
  return cut > 0 ? { head: page.title.slice(0, cut + 5), tail: page.title.slice(cut + 5) } : { head: page.title, tail: "" };
}

/** Parent links above the page name: Solutions, or Products › Manufacturing ERP for the pages that belong to it. */
function useCrumbParents(page: IndustryPage): { label: string; href: string }[] {
  const t = useTranslations("SolutionPage.hero");
  const tps = useTranslations("ProductShared");
  const tpr = useTranslations("Products");
  return isProductHosted(page.slug)
    ? [
        { label: tps("breadcrumbProducts"), href: "/products" },
        { label: tpr("precision.name"), href: hrefFor("precision") },
      ]
    : [{ label: t("crumbSolutions"), href: "/solutions" }];
}

function DarkCrumbs({ page }: { page: IndustryPage }) {
  const t = useTranslations("SolutionPage.hero");
  const ts = useTranslations("Shared");
  const parents = useCrumbParents(page);
  return (
    <nav aria-label={ts("breadcrumb")} className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
      <Link href="/" className="hover:text-white hover:underline">
        {t("crumbHome")}
      </Link>
      {parents.map((p) => (
        <Fragment key={p.href}>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link href={p.href} className="hover:text-white hover:underline">
            {p.label}
          </Link>
        </Fragment>
      ))}
      <ChevronRight className="size-3.5" aria-hidden="true" />
      <span aria-current="page" className="font-semibold text-white">
        {page.name}
      </span>
    </nav>
  );
}

function LightCrumbs({ page }: { page: IndustryPage }) {
  const parents = useCrumbParents(page);
  return <Breadcrumb items={[...parents, { label: page.name }]} />;
}

/* -------------------------------------------------------------------------- */
/* 1 · Aerospace & Defence — "Flight deck"                                    */
/* -------------------------------------------------------------------------- */

function FlightDeckHero({ page, scene = "aero" }: { page: IndustryPage; scene?: "aero" | "machinery" }) {
  const t = useTranslations("SolutionPage.hero");
  const ta = useTranslations(`Industries.${page.slug}`);
  const { head, tail } = splitTitle(page);
  // The quality gate is the "Inspection & FAIR" step of the page's own six-step flow (industries.ts), the fifth one.
  const gate = Math.min(4, page.flow.length - 1);
  const bracket = "absolute hidden size-6 border-orange-300 sm:block";
  return (
    <section aria-labelledby="page-heading" className="synax-screen-hero keep-light-palette relative isolate overflow-hidden bg-blue-950 text-white">
      <HeroFit />
      {/* A drawn full-background scene: for Aerospace a dusk sky with three jets, afterburners lit (aero-sky.tsx); for Machinery a gear train over a factory skyline (machine-scene.tsx). */}
      {scene === "machinery" ? <MachineScene label={ta("heroAlt")} /> : <AeroSky label={ta("heroAlt")} />}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-blue-950/80 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-blue-950/95 via-blue-950/60 to-blue-950/5 lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-blue-950/80 to-transparent" />
        <span className={`${bracket} top-4 left-4 border-t-2 border-l-2`} />
        <span className={`${bracket} top-4 right-4 border-t-2 border-r-2`} />
        <span className={`${bracket} bottom-4 left-4 border-b-2 border-l-2`} />
        <span className={`${bracket} right-4 bottom-4 border-r-2 border-b-2`} />
      </div>

      <div className="mx-auto flex min-h-[34rem] max-w-7xl flex-col justify-between gap-12 px-4 pt-8 pb-8 sm:px-6 lg:px-8 lg:pt-10">
        <div>
          <DarkCrumbs page={page} />
          <div className="max-w-xl">
            <SectionTag tone="dark" lines="start">
              {page.tag}
            </SectionTag>
            <h1 id="page-heading" className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {head}
              {tail ? <span className="text-sky-200">{tail}</span> : null}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">{page.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TourButton title={tourTitleOf(page.slug)} onDark />
            </div>
          </div>
        </div>

        <ol aria-label={t("gatesAria")} className="grid grid-cols-2 gap-2 rounded-2xl border border-white/25 bg-white/10 p-2.5 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-6">
          {page.flow.map((s, i) => {
            const on = i === gate;
            return (
              <li
                key={s.title}
                className={`rounded-xl px-3.5 py-2.5 transition-colors ${on ? "bg-orange-300 text-blue-950" : "text-slate-100 hover:bg-white/10"}`}
              >
                <p className="font-mono text-[11px] font-semibold opacity-70">{String(i + 1).padStart(2, "0")}</p>
                <p className="text-sm font-bold">{s.title}</p>
                {s.chips?.[0] ? <p className={`truncate text-[11px] ${on ? "text-brand" : "text-slate-300"}`}>{s.chips[0]}</p> : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2 · Precision CNC — "Drawing"                                              */
/* -------------------------------------------------------------------------- */

/** Copy on the left, one of our own drawn pictures (product-pages/*-hero-visual.tsx) on the right. */
function DrawnHero({ page, visual }: { page: IndustryPage; visual: React.ReactNode }) {
  const t = useTranslations(`Industries.${page.slug}.hero`);
  const { head, tail } = splitTitle(page);
  return (
    <section aria-labelledby="page-heading" className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50 lg:flex lg:min-h-[calc(100svh-4.1rem)]">
      <HeroFit grow={1.2} />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_right,#000,transparent_60%)]" />
        <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-orange-200/30 blur-3xl" />
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:py-5">
        <LightCrumbs page={page} />
        <div className="grid items-center gap-10 lg:my-auto lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-4">
          {/* Copy: eyebrow, headline in two lines, the menu line, a one-line promise, three points and both buttons (same design as the HRMS and Staffing pages) */}
          <div className="max-w-xl">
            <SectionTag lines="start">{page.tag}</SectionTag>
            <h1 id="page-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-3xl lg:text-[2.1rem]">
              {head}
              {tail ? <span className="block text-accent-strong">{tail}</span> : null}
            </h1>
            <p className="mt-2 text-[15px] font-semibold text-slate-700">{page.menu}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">{t("lead")}</p>
            <ul className="mt-4 space-y-2">
              {(["p1", "p2", "p3"] as const).map((k) => (
                <li key={k} className="flex items-start gap-3 text-[13.5px] leading-snug font-medium text-slate-800">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-accent-strong">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t(k)}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
              <DemoButton product={page.demoName} />
              <TourButton title={tourTitleOf(page.slug)} />
            </div>
          </div>

          {/* Same style as the Manufacturing ERP, HRMS and Staffing pictures */}
          <div className="mx-auto aspect-[680/470] w-full max-w-xl lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
            {visual}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3 · IT Services & Staffing — "Pipeline"                                    */
/* -------------------------------------------------------------------------- */

/** Seconds each step of the IT services flow stays active. */
const PIPE_STEP_S = 2;

function PipelineHero({ page }: { page: IndustryPage }) {
  const t = useTranslations("SolutionPage.hero");
  const ts = useTranslations("Industries.it-services-staffing.samples");
  const { head, tail } = splitTitle(page);
  const last = page.flow.length - 1;
  // The flow runs step by step: each card is active for STEP_S seconds, and a dot on the track above reaches the middle
  // of each card while it is active (globals.css, "IT services pipeline").
  const steps = page.flow.length;
  return (
    <section
      aria-labelledby="page-heading"
      className="synax-screen-hero keep-light-palette relative isolate overflow-hidden bg-blue-950 text-white"
      style={{ "--pipe-steps": steps, "--pipe-step": `${PIPE_STEP_S}s` } as React.CSSProperties}
    >
      <HeroFit />
      {/* Night-sky backdrop in the Oil & Gas colours: stars, a soft dot grid and a warm orange glow, with an
          illustrated IT staffing scene (skyline, tower, talent network; it-staffing-scene.tsx) along the bottom. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950 via-blue-950 to-[#1b2a5c]" />
        <div className="synax-stars synax-stars-always absolute inset-0 opacity-70" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_70%_60%_at_65%_100%,rgba(251,146,60,0.32),rgba(251,146,60,0.08)_45%,transparent_75%)]" />
        <ItStaffingScene />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-orange-300/60 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-10 lg:pb-14">
        <DarkCrumbs page={page} />
        <div className="mx-auto max-w-3xl text-center">
          <SectionTag tone="dark" lines="both">
            {page.tag}
          </SectionTag>
          <h1 id="page-heading" className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {head}
            {tail ? <span className="text-sky-200">{tail}</span> : null}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">{page.lead}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <TourButton title={tourTitleOf(page.slug)} onDark />
          </div>
        </div>

        <div className="mt-10">
          <p className="mb-3 text-center text-xs font-semibold tracking-wider text-slate-300 uppercase">{page.flowTitle}</p>
          <div className="relative">
            {/* The track and the dot that runs along it, one card per step (desktop, where the cards sit in a row). */}
            <div className="synax-pipe-track absolute inset-x-0 -top-2.5 hidden h-px bg-white/15 lg:block" aria-hidden="true">
              <span className="synax-pipe-runner" />
            </div>
            <ol className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {page.flow.map((s, i) => (
                <Reveal key={s.title} as="li" delay={i * 60} className="flex">
                  <div
                    className={`synax-pipe-card relative flex w-full flex-col rounded-xl border border-white/15 bg-white/[0.06] p-3.5 text-white shadow-sm backdrop-blur-sm ${
                      i === last ? "synax-pipe-current" : ""
                    }`}
                    // Already mid-loop from the start (a negative delay), so only the card whose turn it is is lit.
                    style={{ animationDelay: `${i === 0 ? 0 : -(steps - i) * PIPE_STEP_S}s` }}
                  >
                    <p className="synax-pipe-num font-mono text-[11px] font-semibold text-sky-200/80">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-1 text-sm leading-snug font-bold">{s.title}</p>
                    <p className="mt-2.5 rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium text-slate-200">
                      {i < 6 ? ts(`s${i + 1}`) : t("inProgress")}
                    </p>
                    {i < last ? (
                      <ChevronRight
                        className="absolute top-1/2 -right-2.5 z-10 hidden size-4 -translate-y-1/2 rounded-full border border-white/20 bg-blue-950 text-orange-300 shadow lg:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-400">{t("sample")}</p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4 · Machinery, Oil & Gas (and any page without its own) — "Poster"         */
/* -------------------------------------------------------------------------- */

function PosterHero({ page }: { page: IndustryPage }) {
  const t = useTranslations("SolutionPage.hero");
  const locale = useLocale();
  const { head, tail } = splitTitle(page);
  const active = Math.min(3, page.flow.length - 1);
  return (
    <section aria-labelledby="page-heading" className="synax-screen-hero keep-light-palette relative isolate overflow-hidden bg-blue-950 text-white">
      <HeroFit />
      <Image
        src={page.heroImage?.src ?? "/images/robot-floor.webp"}
        alt={page.heroImage?.alt ?? "Industrial robot arms on a factory floor"}
        fill
        priority
        sizes="100vw"
        quality={75}
        className="-z-20 object-cover object-[60%_40%]"
      />
      {/* Oil & Gas: the flare burns, the wind turbines turn, sparks rise and stars twinkle (placed for this picture and
          its 60% 40% crop; the picture is the version without rotors). */}
      {page.slug === "oil-gas-energy" ? <OilGasMotion /> : null}
      {/* The pump and gears in the Machinery blueprint turn (placed for this picture and its 60% 40% crop). */}
      {page.slug === "industrial-machinery-equipment" ? <MachineMotion /> : null}
      {/* Rubber: a moulding cycle runs on the blueprint (the picture is the version without the mould's top plate). */}
      {page.slug === "rubber-polymer-moulding" ? <RubberMotion /> : null}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {page.slug === "industrial-machinery-equipment" || page.slug === "oil-gas-energy" || page.slug === "rubber-polymer-moulding" ? (
          // Machinery and Oil & Gas: dark only behind the copy on the left, clear on the right, so the animated scene
          // shows in full colour (an even wash greyed out the orange). The bottom fade keeps the step line readable.
          // Phones keep a light even wash, since the copy runs across the whole width there.
          <>
            <div className="absolute inset-0 bg-blue-950/60 lg:hidden" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-blue-950/90 via-blue-950/55 to-transparent lg:block" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-blue-950/85 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/55 via-blue-950/75 to-blue-950/95" />
        )}
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(148,163,184,0.1)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-8 sm:px-6 lg:px-8 lg:pt-10 lg:pb-10">
        <DarkCrumbs page={page} />

        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="relative pl-5 sm:pl-7">
            <span className="absolute top-1 bottom-1 left-0 w-1.5 rounded-full bg-orange-300" aria-hidden="true" />
            <SectionTag tone="dark" lines="start">
              {page.tag}
            </SectionTag>
            <h1 id="page-heading" className="mt-3 max-w-3xl text-4xl leading-[1.05] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              {head}
              {tail ? <span className="text-sky-200">{tail}</span> : null}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">{page.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TourButton title={tourTitleOf(page.slug)} onDark />
            </div>
          </div>

          <div className="hidden text-right lg:block">
            <p className="text-7xl leading-none font-black tracking-tight text-white">{page.flow.length}</p>
            <p className="mt-1 text-sm text-slate-300">{t("stepsLine", { title: locale === "de" ? page.flowTitle : page.flowTitle.toLowerCase() })}</p>
          </div>
        </div>

        {/* The production line */}
        <ol className="relative mt-12 grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-6" aria-label={t("flowAria")}>
          <span className="absolute top-[0.4375rem] right-[8.3%] left-[8.3%] hidden h-0.5 bg-white/25 sm:block" aria-hidden="true" />
          <span className="synax-prod-dash-x absolute top-[0.4375rem] right-[8.3%] left-[8.3%] hidden h-0.5 text-orange-300/70 sm:block" aria-hidden="true" />
          {page.flow.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title} className="relative flex flex-col items-center text-center">
                <span
                  className={`relative z-10 block size-4 rounded-full border-2 border-surface ${on ? "synax-prod-pulse bg-orange-300" : i < active ? "bg-surface" : "bg-white/30"}`}
                  aria-hidden="true"
                />
                <span className="mt-2.5 text-xs leading-snug font-semibold text-slate-100">{s.title}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5 · Plant Workforce & HCM — "Roster"                                       */
/* -------------------------------------------------------------------------- */

function RosterHero({ page }: { page: IndustryPage }) {
  const { head, tail } = splitTitle(page);
  return (
    <section aria-labelledby="page-heading" className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-100 lg:flex lg:min-h-[calc(100svh-4.1rem)]">
      <HeroFit grow={1.2} />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 [background-image:radial-gradient(var(--grid-line)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-orange-200/30 blur-3xl" />
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:py-5">
        <LightCrumbs page={page} />
        <div className="grid items-center gap-10 lg:my-auto lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-4">
          <div>
            <SectionTag lines="start">{page.tag}</SectionTag>
            <h1 id="page-heading" className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {head}
              {tail ? <span className="text-brand">{tail}</span> : null}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">{page.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TourButton title={tourTitleOf(page.slug)} />
            </div>
          </div>

          {/* The same drawn picture as the HRMS product page (product-pages/people-hero-visuals.tsx) */}
          <div className="mx-auto aspect-[680/470] w-full max-w-xl lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
            <HrmsHeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

export function IndustryHero({ page }: { page: IndustryPage }) {
  switch (page.slug) {
    case "aerospace-defence":
      return <FlightDeckHero page={page} />;
    case "precision-cnc-machining":
      return <DrawnHero page={page} visual={<PrecisionHeroVisual />} />;
    case "rubber-polymer-moulding":
      return <DrawnHero page={page} visual={<RubberHeroVisual />} />;
    case "industrial-machinery-equipment":
      return <FlightDeckHero page={page} scene="machinery" />;
    case "it-services-staffing":
      return <PipelineHero page={page} />;
    case "plant-workforce-hcm":
      return <RosterHero page={page} />;
    default:
      return <PosterHero page={page} />;
  }
}

/** Band under every hero: who it is for, the products that deliver it (each with its icon), and four counts. */
export function HeroFoot({ page, stats }: { page: IndustryPage; stats: { value: number; label: string }[] }) {
  const t = useTranslations("SolutionPage.hero");
  const tpr = useTranslations("Products");
  return (
    <section aria-label={t("glanceAria")} className="border-b border-slate-200 bg-gradient-to-b from-page to-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid gap-0 divide-y divide-slate-200 lg:divide-x lg:divide-y-0 ${stats.length ? "lg:grid-cols-[1fr_1.15fr_auto]" : "lg:grid-cols-[1fr_1.15fr]"}`}>
          {/* Built for */}
          <div className="flex items-start gap-4 py-6 lg:pr-8">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-surface text-brand shadow-xs">
              <Users className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">{t("builtFor")}</p>
              <p className="mt-1 text-sm leading-relaxed font-medium text-slate-800">{page.whoFor}</p>
            </div>
          </div>

          {/* Delivered by */}
          <div className="py-6 lg:px-8">
            <p className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">{t("deliveredBy")}</p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {page.products.map((key, i) => {
                const PIcon = PRODUCT_DATA[key].icon;
                return (
                  <li key={key}>
                    <Link
                      href={hrefFor(key)}
                      className={`group flex items-center gap-2 rounded-xl border bg-surface py-1.5 pr-3 pl-1.5 text-xs font-semibold shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-line hover:shadow-md ${FOCUS} ${
                        i === 0 ? "border-brand-line/40 text-brand" : "border-slate-300 text-slate-800"
                      }`}
                    >
                      <span className="flex size-7 items-center justify-center rounded-lg bg-slate-100 text-brand transition-colors group-hover:bg-brand-solid group-hover:text-white">
                        <PIcon className="size-4" aria-hidden="true" />
                      </span>
                      {tpr(`${key}.name`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Counts */}
          {stats.length ? (
          <ul className="grid grid-cols-4 gap-2 py-6 lg:gap-0 lg:pl-8" aria-label={t("countsAria")}>
            {stats.map((s, i) => (
              <Reveal key={s.label} as="li" delay={i * 60}>
                <div className="px-1 text-center lg:min-w-24 lg:border-l lg:border-slate-200 lg:first:border-l-0">
                  <p className="text-3xl leading-none font-extrabold tracking-tight text-brand sm:text-4xl"><CountUp value={s.value} delay={i * 150} /></p>
                  <p className="mt-1.5 text-[11px] leading-tight font-semibold tracking-wide text-slate-500 uppercase">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
