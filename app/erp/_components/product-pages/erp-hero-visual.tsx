"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * The hero pictures of the product pages, drawn in code (SVG) so they are sharp on any screen, including a large show-floor
 * display, with every word a message. They share one look and one kit, exported from this file:
 *   - `ErpHeroVisual`   Manufacturing ERP: a CNC machining centre with its live count, and the record of one customer order around it (below).
 *   - the HRMS and Staffing pictures in `people-hero-visuals.tsx` use `HeroFrame`, `HeroDefs`, `HeroCard`, `HERO_LINKS`.
 * They always use their light palette (`keep-light-palette` on the frame), as the other illustrated screens do. Motion: the cards
 * drift gently (`synax-erp-bob`), the orange ring turns slowly (`synax-erp-spin`), a LIVE dot pulses; all of it stops for
 * prefers-reduced-motion (globals.css, "Manufacturing ERP hero picture"). Every figure is sample data and the picture says so.
 */

export const HERO_CX = 340;
export const HERO_CY = 236;

/** The dashed links from each of the six cards to the middle of the picture. */
export const HERO_LINKS = [
  "M184 72 C 230 92, 262 132, 280 168",
  "M496 72 C 450 92, 418 132, 400 168",
  "M168 205 C 200 207, 226 217, 240 228",
  "M512 205 C 480 207, 454 217, 440 228",
  "M204 360 C 240 342, 266 318, 282 298",
  "M476 360 C 440 342, 414 318, 398 298",
];

/** Frame and SVG shell (680 x 470) shared by the pictures. */
export function HeroFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="keep-light-palette relative size-full overflow-hidden rounded-3xl border border-slate-200 bg-[#e8f3fc]">
      <svg viewBox="0 0 680 470" role="img" aria-label={label} className="block size-full" preserveAspectRatio="xMidYMid meet">
        <HeroDefs />
        <rect width="680" height="470" fill="#e8f3fc" />
        <rect width="680" height="470" fill="url(#erp-dots)" opacity=".7" />
        <circle cx={HERO_CX} cy={HERO_CY} r="160" fill="url(#erp-glow)" />
        <g fill="none" stroke="#1e3a8a" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="5 6">
          {HERO_LINKS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {children}
      </svg>
    </div>
  );
}

export function HeroDefs() {
  return (
    <defs>
      <pattern id="erp-dots" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#b7d6ee" />
      </pattern>
      <radialGradient id="erp-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#fed7aa" stopOpacity=".75" />
        <stop offset="1" stopColor="#fed7aa" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="erp-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2f4fa8" />
        <stop offset=".55" stopColor="#1e3a8a" />
        <stop offset="1" stopColor="#14275f" />
      </linearGradient>
      <linearGradient id="erp-face" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f2f7fd" />
        <stop offset="1" stopColor="#c4d6ee" />
      </linearGradient>
    </defs>
  );
}

interface CardProps {
  x: number;
  y: number;
  tag: string;
  tagW: number;
  title: string;
  sub?: string;
  accent?: boolean;
  delay: string;
  children?: React.ReactNode;
}

/** A white card (160 x 62) that drifts gently; `children` are drawn inside it (for example a chip or a small strip). */
export function HeroCard({ x, y, tag, tagW, title, sub, accent = false, delay, children }: CardProps) {
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="synax-erp-bob" style={{ animationDelay: delay }}>
        <rect width="160" height="62" rx="12" fill="#ffffff" stroke={accent ? "#fdba74" : "#cbd5e1"} strokeWidth={accent ? 1.5 : 1} />
        <rect x="11" y="10" width={tagW} height="15" rx="7.5" fill={accent ? "#ffedd5" : "#e0f2fe"} />
        <text x={11 + tagW / 2} y="21" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={accent ? "#9a4a0a" : "#1e3a8a"} letterSpacing=".4">
          {tag}
        </text>
        <text x="11" y="44" fontSize="12.5" fontWeight="700" fill="#0f172a">
          {title}
        </text>
        {sub ? (
          <text x="11" y="56" fontSize="9.5" fill="#64748b">
            {sub}
          </text>
        ) : null}
        {children}
      </g>
    </g>
  );
}

/** The dark "live" card (top right): a count that ticks, with a progress bar. `title` is already filled in. */
export function HeroLiveCard({ tag, title, fill, delay = "-1.6s" }: { tag: string; title: string; fill: number; delay?: string }) {
  return (
    <g transform="translate(496,24)">
      <g className="synax-erp-bob" style={{ animationDelay: delay }}>
        <rect width="160" height="62" rx="12" fill="#14275f" />
        <rect x="11" y="10" width="72" height="15" rx="7.5" fill="#1e3a8a" />
        <circle cx="22" cy="17.5" r="3" fill="#7dd3fc" className="synax-erp-pulse" />
        <text x="57" y="21" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#bfdbfe" letterSpacing=".4">
          {tag}
        </text>
        <text x="11" y="46" fontSize="12.5" fontWeight="700" fill="#ffffff">
          {title}
        </text>
        <rect x="11" y="51" width="138" height="5" rx="2.5" fill="#1e3a8a" />
        <rect x="11" y="51" width={138 * fill} height="5" rx="2.5" fill="#7dd3fc" style={{ transition: "width .6s ease" }} />
      </g>
    </g>
  );
}

/** "Sample data" chip, bottom left. */
export function HeroSample({ text }: { text: string }) {
  return (
    <g transform="translate(24,436)">
      <rect width="100" height="20" rx="10" fill="#ffffff" stroke="#cbd5e1" />
      <text x="50" y="14" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="10" fill="#64748b">
        {text}
      </text>
    </g>
  );
}

/** A number that steps `from`..`from + steps - 1` every 1.3 s (fixed for reduced motion). */
export function useHeroTick(steps: number, rest = 0) {
  const [tick, setTick] = useState(rest);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((n) => (n + 1) % steps), 1300);
    return () => clearInterval(id);
  }, [steps]);
  return tick;
}

const CX = HERO_CX;
const CY = HERO_CY;

export function ErpHeroVisual() {
  const t = useTranslations("ProductPage.precision.hero");
  // The machine count ticks 46 to 50, then starts again. Reduced motion keeps it at 48.
  const count = 46 + useHeroTick(5, 2);

  return (
    <HeroFrame label={t("alt")}>
      {/* The machine */}
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="326" rx="104" ry="11" fill="#1e3a8a" opacity=".14" />
      {/* Stack light */}
      <rect x="270" y="146" width="12" height="18" rx="2" fill="#14275f" />
      <circle cx="276" cy="151" r="3" fill="#4ade80" className="synax-erp-pulse" />
      <circle cx="276" cy="158" r="3" fill="#fdba74" />
      {/* Body */}
      <rect x="258" y="162" width="164" height="156" rx="14" fill="url(#erp-metal)" />
      <rect x="258" y="162" width="164" height="10" rx="5" fill="#ffffff" opacity=".12" />
      {/* Window with the cutting space */}
      <rect x="272" y="178" width="102" height="90" rx="8" fill="url(#erp-face)" />
      <rect x="278" y="184" width="90" height="78" rx="5" fill="#14275f" />
      <rect x="314" y="184" width="18" height="26" fill="#2f4fa8" />
      <rect x="319" y="210" width="8" height="22" rx="2" fill="#9db6dc" />
      <path d="M323 232 L 323 240" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="323" cy="242" r="3.4" fill="#fdba74" className="synax-erp-pulse" />
      <rect x="298" y="244" width="50" height="10" rx="2" fill="url(#erp-face)" />
      <rect x="284" y="254" width="78" height="8" rx="2" fill="#2f4fa8" />
      <path d="M283 190 L 296 190 M 283 190 L 283 203" stroke="#7dd3fc" strokeWidth="1.2" fill="none" opacity=".6" />
      {/* Control panel with the live count */}
      <rect x="382" y="178" width="30" height="90" rx="6" fill="#14275f" />
      <rect x="386" y="183" width="22" height="26" rx="3" fill="#0b1b45" />
      <text x="397" y="201" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="13" fontWeight="700" fill="#7dd3fc">
        {count}
      </text>
      <circle cx="391" cy="222" r="3.4" fill="#f97316" />
      <circle cx="403" cy="222" r="3.4" fill="#e8f3fc" />
      <circle cx="391" cy="236" r="3.4" fill="#e8f3fc" />
      <circle cx="403" cy="236" r="3.4" fill="#e8f3fc" />
      <rect x="386" y="250" width="22" height="8" rx="4" fill="#1e3a8a" />
      {/* Lower doors and feet */}
      <rect x="272" y="278" width="140" height="30" rx="6" fill="#14275f" opacity=".55" />
      <path d="M338 284 V 302" stroke="#9db6dc" strokeWidth="2" strokeLinecap="round" />
      <path d="M282 288 H 322 M 282 294 H 322 M 358 288 H 402 M 358 294 H 402" stroke="#9db6dc" strokeOpacity=".5" strokeWidth="1" />
      <rect x="270" y="316" width="22" height="6" rx="2" fill="#14275f" />
      <rect x="388" y="316" width="22" height="6" rx="2" fill="#14275f" />

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("po.tag")} tagW={70} title={t("po.title")} sub={t("po.sub")} delay="0s" />
        <HeroLiveCard tag={t("machine.tag")} title={t("machine.title", { count })} fill={count / 50} />
        <HeroCard x={8} y={174} tag={t("material.tag")} tagW={62} title={t("material.title")} sub={t("material.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("fair.tag")} tagW={34} title={t("fair.title")} sub={t("fair.sub")} delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("coc.tag")} tagW={138} title={t("coc.title")} sub={t("coc.sub")} accent delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("invoice.tag")} tagW={70} title={t("invoice.title")} delay="-5s">
          <rect x="92" y="34" width="58" height="18" rx="9" fill="#dcfce7" />
          <text x="121" y="46.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">
            {t("invoice.status")}
          </text>
        </HeroCard>
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
