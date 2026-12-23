"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { Activity, AlertTriangle, ArrowRight, Check, CircleCheck, Factory, Fingerprint, Sparkles, UsersRound } from "lucide-react";
import { SectionTag } from "./section-tag";
import { HeroBackdrop } from "./home-hero";
import { hrefFor } from "../_data/products";
import { DashboardMotion, type HazeBox } from "./dashboard-motion";

/**
 * The Manufacturing ERP row's screen is an illustrated machine board in a browser frame (tools/hero-dashboard/machines.html,
 * `usp-machines-v4*.webp`, light and dark): the header and the live machine board (six machines, counts, an alarm on
 * M-03) are sharp, the rest frosted, with light sweeps and live dots but no airplane. Boxes from
 * tools/hero-dashboard/regions-usp-machines.json (the sidebar's small menu rows are left out).
 */
const MACHINES_HAZE: HazeBox[] = [["kpi",0.1442,0.1722,0.2975,0.2641],["kpi",0.3055,0.1722,0.4588,0.2641],["kpi",0.4668,0.1722,0.6201,0.2641],["kpi",0.6281,0.1722,0.7815,0.2641],["wide",0.1442,0.7445,0.7803,0.9856],["machines",0.7895,0.1722,0.992,0.4459],["side",0.7895,0.4612,0.992,0.777],["side",0.7895,0.7923,0.992,0.9856]];
/** M-03's tile (the alarm), for the pulsing orange ring. */
const MACHINES_ALARM = { left: "56.96%", top: "34.74%", width: "19.87%", height: "17.6%" };

/**
 * "What sets Synax apart" — the USP section right after the hero. One story row per product the site sells
 * (Manufacturing ERP, HRMS, Staffing & Resource Management), each a screen in a browser frame with floating live
 * cards, then a navy band: Synax AI (powered by Google Gemini) works inside all three and only proposes. Messages "Usp.*".
 * The pictures are illustrations and every figure in them is sample data. Animations stop for prefers-reduced-motion.
 */

const FRAME_LEFT = "lg:[transform:perspective(1600px)_rotateY(-6deg)_rotateX(2deg)]";
const FRAME_RIGHT = "lg:[transform:perspective(1600px)_rotateY(6deg)_rotateX(2deg)]";
const FLOAT =
  "synax-usp-float z-20 mt-3 rounded-2xl border border-slate-200 bg-surface p-3 text-[13px] leading-snug shadow-[0_22px_40px_-18px_rgba(30,58,138,0.55)] lg:absolute lg:mt-0";
const LINK =
  "inline-flex items-center gap-2 rounded-lg border-2 border-orange-300 bg-surface px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";
const MOCK = "rounded-b-2xl bg-gradient-to-br from-slate-50 via-page to-sky-50 p-5 pl-8 sm:p-6 sm:pl-12 lg:pb-9";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** A counter that steps 0..count (then waits `pause` ticks) every 1.1 s; for reduced motion it is already at the end. */
function useStep(count: number, pause = 2) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (count + pause)), 1100);
    return () => clearInterval(id);
  }, [reduced, count, pause]);
  return reduced ? count : Math.min(step, count);
}

function LiveDot({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${dark ? "text-sky-200" : "text-brand"}`}>
      <span className={`size-2 animate-pulse rounded-full motion-reduce:animate-none ${dark ? "bg-sky-300" : "bg-blue-900/50"}`} aria-hidden="true" />
      {children}
    </span>
  );
}

function Frame({ url, tilt, children }: { url: string; tilt: "left" | "right"; children: React.ReactNode }) {
  const t = useTranslations("Usp");
  return (
    <div
      className={`relative rounded-2xl border border-sky-200 bg-surface shadow-[0_40px_70px_-34px_rgba(30,58,138,0.55)] transition-transform duration-500 motion-reduce:[transform:none] lg:hover:[transform:none] ${
        tilt === "left" ? FRAME_LEFT : FRAME_RIGHT
      }`}
    >
      {/* Gray browser-style title bar; the "AI powered" tag follows the address. */}
      <div className="flex items-center gap-2.5 rounded-t-2xl border-b border-slate-300 bg-slate-200 px-4 py-2.5 text-xs text-slate-600">
        <span className="size-3 rounded-full bg-rose-500" aria-hidden="true" />
        <span className="size-3 rounded-full bg-amber-500" aria-hidden="true" />
        <span className="size-3 rounded-full bg-emerald-500" aria-hidden="true" />
        <span className="ml-2 truncate font-mono text-[11px] text-slate-500" aria-hidden="true">{url}</span>
        <span className="keep-light-palette ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-solid px-2.5 py-0.5 text-[11px] font-bold text-white">
          <Sparkles className="size-3 text-orange-300" aria-hidden="true" />
          {t("aiTag")}
        </span>
      </div>
      {children}
    </div>
  );
}

function Row({
  reverse = false,
  text,
  visual,
  visualClass = "max-sm:hidden",
}: {
  reverse?: boolean;
  text: React.ReactNode;
  visual: React.ReactNode;
  /** Classes for the picture column: phones drop pictures that are too long or too small to read there. */
  visualClass?: string;
}) {
  return (
    <article
      data-anim="rise-lg"
      className={`relative mb-10 grid grid-cols-[minmax(0,1fr)] items-center gap-6 sm:mb-14 sm:gap-8 last:mb-12 lg:mb-20 lg:gap-12 lg:last:mb-14 ${
        reverse ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"
      }`}
    >
      <div className={reverse ? "lg:order-2" : ""}>{text}</div>
      <div className={`relative ${reverse ? "lg:order-1" : ""} ${visualClass}`}>{visual}</div>
    </article>
  );
}

function UspText({
  tile,
  label,
  title,
  body,
  points,
  href,
  cta,
}: {
  tile: React.ReactNode;
  label: string;
  title: string;
  body: string;
  points: string[];
  href: string;
  cta: string;
}) {
  return (
    <>
      <div className="flex items-center gap-2.5 text-xs font-bold tracking-wider text-brand uppercase">
        {tile}
        {label}
      </div>
      <h3 className="mt-3 text-2xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-3xl">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{body}</p>
      <ul className="mt-4 mb-6 grid gap-2.5">
        {points.map((p) => (
          <li key={p} className="flex gap-2.5 text-sm text-slate-700">
            <CircleCheck className="mt-0.5 size-[18px] shrink-0 text-orange-400" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
      <Link href={href} className={LINK}>
        {cta}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return <span className="flex size-10 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-brand">{children}</span>;
}

/** The numbered steps that tick off one after another (sample flow). */
function StepList({ steps, done, aria }: { steps: { title: string; note: string }[]; done: number; aria: string }) {
  return (
    <ol className="relative flex flex-col justify-center gap-4" aria-label={aria}>
      {steps.map((s, i) => {
        const on = i < done;
        return (
          <li key={s.title} className="relative flex gap-3">
            {i < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={`absolute top-7 left-[13px] h-[calc(100%-0.25rem)] w-0.5 transition-colors duration-500 ${i < done - 1 ? "bg-blue-900/40" : "bg-slate-200"}`}
              />
            ) : null}
            <span
              className={`relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-colors duration-500 ${
                on ? "border-brand-line bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-400"
              }`}
            >
              {on ? <Check className="size-3.5" aria-hidden="true" /> : i + 1}
            </span>
            <div className="min-w-0">
              <p className={`text-[13px] font-bold ${on ? "text-slate-900" : "text-slate-500"}`}>{s.title}</p>
              <p className="text-[11px] leading-snug text-slate-500">{s.note}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ---- 1. Manufacturing ERP ---- */
function MachineBoard() {
  const t = useTranslations("Usp.machines");
  const tick = useStep(2, 1);
  const m1 = 48 + tick;
  const m2 = 31 + tick;
  return (
    <div
      className={`${FLOAT.replace("border-slate-200 bg-surface", "keep-light-palette border-blue-800 bg-brand-solid")} text-white lg:-bottom-6 lg:-left-6 lg:w-64 max-sm:hidden`}
      style={{ animationDelay: "1s" }}
    >
      <div className="flex items-center justify-between font-bold text-white">
        <span>{t("board")}</span>
        <LiveDot dark>{t("live")}</LiveDot>
      </div>
      {[
        { id: "M-01", count: m1, max: 50 },
        { id: "M-02", count: m2, max: 40 },
      ].map((m) => (
        <div key={m.id} className="mt-2 rounded-lg border border-blue-700/70 bg-blue-800/60 px-2.5 py-1.5">
          <div className="flex items-center justify-between text-xs">
            <span>
              {m.id} <span className="text-sky-200">{t("running")}</span>
            </span>
            <b>
              {m.count} / {m.max}
            </b>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-blue-950/70">
            <div className="h-full rounded-full bg-sky-300 transition-[width] duration-500" style={{ width: `${(m.count / m.max) * 100}%` }} />
          </div>
        </div>
      ))}
      <p className="mt-2 flex items-center gap-1.5 rounded-lg border border-orange-300/40 bg-orange-400/15 px-2.5 py-1.5 text-xs text-orange-50">
        <AlertTriangle className="size-3.5 text-orange-300" aria-hidden="true" /> {t("alarm")}
      </p>
    </div>
  );
}

function ErpRow() {
  const t = useTranslations("Usp.erp");
  const tm = useTranslations("Usp.machines");
  return (
    <Row
      visualClass=""
      text={
        <UspText
          tile={
            <Tile>
              <Factory className="size-5" aria-hidden="true" />
            </Tile>
          }
          label={t("label")}
          title={t("title")}
          body={t("body")}
          points={[t("p1"), t("p2"), t("p3"), t("p4")]}
          href={hrefFor("precision")}
          cta={t("cta")}
        />
      }
      visual={
        <>
          <Frame url="synax.senwellgroup.com/machines" tilt="left">
            <div className="relative overflow-hidden rounded-b-2xl leading-[0]">
              <span
                className="synax-usp-scan pointer-events-none absolute inset-x-0 z-10 h-[3px] bg-gradient-to-r from-transparent via-blue-900/40 to-transparent"
                aria-hidden="true"
              />
              <Image
                src="/images/usp-machines-v4.webp"
                alt={tm("alt")}
                width={1748}
                height={1045}
                sizes="(min-width: 1024px) 700px, 100vw"
                className="block h-auto w-full dark:hidden"
              />
              <Image
                src="/images/usp-machines-v4-dark.webp"
                alt={tm("altDark")}
                width={1748}
                height={1045}
                sizes="(min-width: 1024px) 700px, 100vw"
                className="hidden h-auto w-full dark:block"
              />
              <DashboardMotion haze={MACHINES_HAZE} />
              <span
                className="pointer-events-none absolute rounded-[10px] border-[3px] border-orange-400/80 motion-safe:animate-pulse"
                style={MACHINES_ALARM}
                aria-hidden="true"
              />
              <span className="absolute top-2 right-2 rounded bg-surface/90 px-2 py-0.5 text-[10px] leading-none font-semibold text-slate-600 shadow-xs">{tm("illustration")}</span>
            </div>
          </Frame>
          <div className={`${FLOAT} max-sm:hidden lg:top-[12%] lg:-right-4`} style={{ animationDelay: "0.2s" }}>
            <LiveDot>{tm("focas")}</LiveDot>
            <p className="text-xs text-slate-500">{tm("cycles")}</p>
          </div>
          <MachineBoard />
        </>
      }
    />
  );
}

/* ---- 2. HRMS ---- */
type Day = "p" | "l" | "w" | "o" | "-";
/** A sample month, Monday first: present, leave, work from home, overtime, weekend. */
const MONTH: Day[] = "ppppp--ppwpp--pppop--ppplp--pwppp--".split("") as Day[];
const DAY_STYLE: Record<Day, string> = {
  p: "bg-brand-solid",
  l: "bg-amber-300",
  w: "bg-blue-900/40",
  o: "bg-orange-300",
  "-": "bg-slate-200",
};
const LEGEND: Day[] = ["p", "l", "w", "o"];

function HrmsMock() {
  const t = useTranslations("Usp.hrms");
  const locale = useLocale();
  const done = useStep(4);
  // Short weekday names in the visitor's language (5 to 11 January 2026 is Monday to Sunday).
  const weekdays = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
    return [5, 6, 7, 8, 9, 10, 11].map((d) => f.format(new Date(Date.UTC(2026, 0, d))));
  }, [locale]);
  const steps = (["s1", "s2", "s3", "s4"] as const).map((s) => ({ title: t(`steps.${s}.title`), note: t(`steps.${s}.note`) }));

  return (
    <div className={`grid gap-5 sm:grid-cols-[1.25fr_1fr] ${MOCK}`}>
      <div className="rounded-xl border border-slate-200 bg-surface p-4 shadow-[0_12px_28px_-18px_rgba(30,58,138,0.55)]">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <p className="font-bold text-slate-900">{t("month")}</p>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{t("sample")}</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-semibold text-slate-500" aria-hidden="true">
          {weekdays.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-7 gap-1.5" aria-hidden="true">
          {MONTH.map((d, i) => (
            <span key={i} className={`h-5 rounded ${DAY_STYLE[d]}`} />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600">
          {LEGEND.map((l) => (
            <li key={l} className="flex items-center gap-1.5">
              <span className={`size-2.5 rounded-sm ${DAY_STYLE[l]}`} aria-hidden="true" />
              {t(`legend.${l}`)}
            </li>
          ))}
        </ul>
      </div>
      <StepList steps={steps} done={done} aria={t("stepsAria")} />
    </div>
  );
}

function HrmsRow() {
  const t = useTranslations("Usp.hrms");
  return (
    <Row
      reverse
      text={
        <UspText
          tile={
            <Tile>
              <Fingerprint className="size-5" aria-hidden="true" />
            </Tile>
          }
          label={t("label")}
          title={t("title")}
          body={t("body")}
          points={[t("p1"), t("p2"), t("p3"), t("p4")]}
          href={hrefFor("hrms")}
          cta={t("cta")}
        />
      }
      visual={
        <>
          <Frame url={t("visualUrl")} tilt="right">
            <HrmsMock />
          </Frame>
          <div className={`${FLOAT} lg:-top-5 lg:-right-5`} style={{ animationDelay: "0.3s" }}>
            <p className="flex items-center gap-1.5 font-bold text-brand">
              <CircleCheck className="size-4" aria-hidden="true" /> {t("float")}
            </p>
            <p className="text-xs text-slate-500">{t("floatNote")}</p>
          </div>
        </>
      }
    />
  );
}

/* ---- 3. Staffing & Resource Management ---- */
/** The sample candidates (names and stages come from "ProductPage.staffing", also used on the Staffing page). */
const CANDIDATES = [
  { letter: "A", stage: "interview", pct: 40, done: false },
  { letter: "B", stage: "offer", pct: 70, done: false },
  { letter: "C", stage: "deployed", pct: 100, done: true },
] as const;

function StaffingMock() {
  const t = useTranslations("Usp.staffing");
  const tc = useTranslations("ProductPage.staffing");
  const done = useStep(6);
  const steps = (["s1", "s2", "s3", "s4", "s5", "s6"] as const).map((s) => ({ title: t(`steps.${s}.title`), note: t(`steps.${s}.status`) }));

  return (
    <div className={`grid gap-5 sm:grid-cols-[1.1fr_1fr] ${MOCK}`}>
      <div className="rounded-xl border border-slate-200 bg-surface p-4 shadow-[0_12px_28px_-18px_rgba(30,58,138,0.55)]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-brand uppercase">{t("requirement")}</p>
            <p className="text-sm font-extrabold text-slate-900">{t("sampleTitle")}</p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{t("sample")}</span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {CANDIDATES.map((c) => (
            <li key={c.letter}>
              <div className="flex items-center justify-between gap-2 text-xs">
                <p className="font-bold text-slate-900">{tc("candidate", { letter: c.letter })}</p>
                <p className={`font-semibold ${c.done ? "text-slate-600" : "text-brand"}`}>{tc(`stageName.${c.stage}`)}</p>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-slate-200">
                <div className={`h-1.5 rounded-full ${c.done ? "bg-blue-900/40" : "bg-slate-400"}`} style={{ width: `${c.pct}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <StepList steps={steps} done={done} aria={t("stepsAria")} />
    </div>
  );
}

function StaffingRow() {
  const t = useTranslations("Usp.staffing");
  return (
    <Row
      text={
        <UspText
          tile={
            <Tile>
              <UsersRound className="size-5" aria-hidden="true" />
            </Tile>
          }
          label={t("label")}
          title={t("title")}
          body={t("body")}
          points={[t("p1"), t("p2"), t("p3"), t("p4")]}
          href={hrefFor("staffing")}
          cta={t("cta")}
        />
      }
      visual={
        <>
          <Frame url={t("visualUrl")} tilt="left">
            <StaffingMock />
          </Frame>
          <div className={`${FLOAT} lg:-bottom-6 lg:-left-5`} style={{ animationDelay: "0.8s" }}>
            <p className="flex items-center gap-1.5 font-bold text-brand">
              <Activity className="size-4" aria-hidden="true" /> {t("float")}
            </p>
            <p className="text-xs text-slate-500">{t("floatNote")}</p>
          </div>
        </>
      }
    />
  );
}

/* ---- AI band ---- */
const AI_EXAMPLES = ["erp", "hrms", "staffing"] as const;

/** Synax AI works inside all three products and only proposes: the card below is the real approve button, with sample data. */
function AiBand() {
  const t = useTranslations("Usp.aiBand");
  const ta = useTranslations("Usp.ai");
  const tu = useTranslations("Usp");
  const [approved, setApproved] = useState(false);
  return (
    <div data-anim="rise-lg" className="keep-light-palette rounded-3xl bg-brand-solid p-6 text-white shadow-xl sm:p-8 lg:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">
            <Sparkles className="size-4" aria-hidden="true" />
            {t("tag")}
          </p>
          <h3 className="mt-3 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{t("title")}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-blue-100">{t("body")}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={tu("guaranteesAria")}>
            {(["agents", "audit"] as const).map((c) => (
              <li key={c} className="rounded-full border border-surface/35 bg-white/10 px-3 py-1 text-xs font-semibold">
                {tu(`highlights.${c}`)}
              </li>
            ))}
          </ul>
          <Link
            href={hrefFor("ai")}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-300 px-4 py-2 text-sm font-semibold text-orange-950 transition-colors hover:bg-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
          >
            {t("cta")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4">
          <div className="rounded-2xl bg-surface p-4 text-[13px] leading-snug text-slate-900 shadow-[0_22px_40px_-18px_rgba(2,6,23,0.7)]" aria-live="polite">
            {approved ? (
              <>
                <p className="flex items-center gap-1.5 font-bold text-brand">
                  <CircleCheck className="size-4" aria-hidden="true" /> {ta("approvedTitle")}
                </p>
                <p className="mt-1 text-xs text-slate-600">{ta("approvedBody")}</p>
              </>
            ) : (
              <>
                <p className="flex items-center gap-1.5 font-bold text-brand">
                  <Sparkles className="size-4" aria-hidden="true" /> {ta("proposesTitle")}
                </p>
                <p className="mt-1.5 mb-2.5 text-slate-800">{ta("proposesBody")}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setApproved(true)}
                    className="cursor-pointer rounded-lg bg-brand-solid px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                  >
                    {ta("approve")}
                  </button>
                  <span className="text-[11px] text-slate-500">{ta("agentsOnly")}</span>
                </div>
              </>
            )}
          </div>

          {/* Phones skip the examples: the AI section further down shows a whole chat. */}
          <div className="max-sm:hidden">
            <p className="text-[11px] font-bold tracking-wider text-blue-100 uppercase">{t("examplesTitle")}</p>
            <ul className="mt-2 grid gap-2" aria-label={t("examplesAria")}>
              {AI_EXAMPLES.map((p) => (
                <li key={p} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-lg border border-blue-700/70 bg-blue-800/60 px-3 py-2 text-xs">
                  <span className="rounded-full bg-orange-300 px-2 py-0.5 text-[10px] font-bold text-orange-950">{t(`ex.${p}.product`)}</span>
                  <span className="text-white">{t(`ex.${p}.q`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Usp() {
  const t = useTranslations("Usp");
  return (
    <section
      id="usp"
      aria-labelledby="usp-heading"
      className="relative isolate scroll-mt-20 overflow-hidden"
    >
      <HeroBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div data-anim-stagger="rise" className="mx-auto max-w-3xl text-center">
          <SectionTag>{t("tag")}</SectionTag>
          <h2 id="usp-heading" className="mt-3 text-2xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {t.rich("title", { b: (chunks) => <span className="text-brand">{chunks}</span> })}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {t("lead")}
          </p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label={t("highlightsAria")}>
            {(["products", "tally", "india", "audit", "agents"] as const).map((c) => (
              <li key={c} className="rounded-full border border-sky-200 bg-surface px-3 py-1 text-xs font-semibold text-slate-700">
                {t(`highlights.${c}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-8">
          {/* A line down the middle that leads from one product to the next (it passes behind the pictures). */}
          <div className="absolute inset-y-8 left-1/2 hidden border-l-2 border-dashed border-sky-300 lg:block" aria-hidden="true" />
          <ErpRow />
          <HrmsRow />
          <StaffingRow />
        </div>

        <AiBand />
      </div>
    </section>
  );
}
