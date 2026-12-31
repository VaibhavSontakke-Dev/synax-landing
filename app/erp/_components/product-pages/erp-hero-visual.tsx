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
 * prefers-reduced-motion (globals.css, "Manufacturing ERP hero picture"). Every figure is made up and the picture says "Illustration".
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
export function HeroFrame({ label, viewBox = "0 0 680 470", interactive = false, children }: { /** The picture holds links, so it must not be read as one image. */ interactive?: boolean; label: string; /** A tighter box crops the empty edges; give the frame the same aspect ratio. */ viewBox?: string; children: React.ReactNode }) {
  return (
    <div className="keep-light-palette relative size-full overflow-hidden rounded-3xl border border-slate-200 bg-[#e8f3fc]">
      <svg viewBox={viewBox} role={interactive ? "group" : "img"} aria-label={label} className="block size-full" preserveAspectRatio="xMidYMid meet">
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
        <rect className="hero-box" width="160" height="62" rx="12" fill="#ffffff" stroke={accent ? "#fdba74" : "#cbd5e1"} strokeWidth={accent ? 1.5 : 1} />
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
        <rect className="hero-box" width="160" height="62" rx="12" fill="#14275f" />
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

/** A small "Illustration" note, bottom left: the pictures are drawings with made-up figures. */
export function HeroSample({ text, y = 456 }: { text: string; y?: number }) {
  return (
    <text x="24" y={y} fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8">
      {text}
    </text>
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
    <HeroFrame label={t("alt")} viewBox="0 10 680 412">
      {/* The machine: a vertical machining centre with its door window, spindle, vise, control pendant and stack light */}
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <defs>
        <linearGradient id="vmc-enamel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#e2e8f0" />
          <stop offset="1" stopColor="#b6c2d4" />
        </linearGradient>
        <linearGradient id="vmc-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#47597c" />
          <stop offset=".45" stopColor="#1c2942" />
          <stop offset="1" stopColor="#0b1220" />
        </linearGradient>
        <linearGradient id="vmc-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#64748b" />
          <stop offset=".35" stopColor="#f1f5f9" />
          <stop offset=".65" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <radialGradient id="vmc-spark">
          <stop offset="0" stopColor="#fffbeb" />
          <stop offset=".35" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <clipPath id="vmc-window">
          <rect x="244" y="182" width="138" height="96" rx="6" />
        </clipPath>
      </defs>
      <ellipse cx={CX} cy="328" rx="126" ry="10" fill="#0f172a" opacity=".18" />

      {/* Cabinet with its side and roof, so it has depth */}
      <path d="M426 160 L444 150 V308 L426 320 Z" fill="#8c9bb3" />
      <path d="M234 160 L252 150 H444 L426 160 Z" fill="#cbd5e1" />
      <rect x="232" y="158" width="196" height="162" rx="8" fill="url(#vmc-enamel)" stroke="#94a3b8" />
      <rect x="232" y="158" width="196" height="18" rx="8" fill="url(#erp-metal)" />
      <rect x="232" y="168" width="196" height="8" fill="url(#erp-metal)" />
      <text x="246" y="171" fontSize="9" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#ffffff" letterSpacing="1">
        VMC 850
      </text>
      <rect x="352" y="165" width="66" height="3" rx="1.5" fill="#f97316" />

      {/* Stack light: green on */}
      <rect x="410" y="148" width="3" height="8" fill="#334155" />
      <rect x="405" y="127" width="13" height="7" rx="2" fill="#7f1d1d" />
      <rect x="405" y="134" width="13" height="7" fill="#92650f" />
      <rect x="405" y="141" width="13" height="7" rx="2" fill="#22c55e" />
      <circle cx="411.5" cy="144.5" r="10" fill="#4ade80" opacity=".3" className="synax-erp-pulse" />

      {/* Inside the door window */}
      <rect x="244" y="182" width="138" height="96" rx="6" fill="url(#vmc-inside)" />
      <g clipPath="url(#vmc-window)">
        <path d="M250 200 H376 M250 208 H376 M250 216 H376" stroke="#ffffff" strokeOpacity=".07" strokeWidth="3" />
        {/* Table with T-slots, vise and the part */}
        <rect x="252" y="256" width="122" height="12" rx="2" fill="url(#vmc-steel)" />
        <path d="M254 260 H372 M254 264 H372" stroke="#334155" strokeWidth="1" />
        <rect x="262" y="268" width="102" height="10" fill="#334155" />
        <rect x="278" y="243" width="14" height="14" rx="1.5" fill="#334155" />
        <rect x="340" y="243" width="14" height="14" rx="1.5" fill="#334155" />
        <rect x="292" y="240" width="48" height="16" rx="1.5" fill="url(#vmc-steel)" />
        <path className="synax-vmc-cut" d="M296 242 H336" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="40" fill="none" />

        {/* The spindle head moves along the cut, with its coolant and chips */}
        <g className="synax-vmc-head">
          <rect x="300" y="178" width="32" height="30" rx="3" fill="url(#vmc-steel)" />
          <rect x="304" y="186" width="24" height="3" fill="#1e3a8a" />
          <rect x="306" y="208" width="20" height="9" rx="2" fill="#64748b" />
          <path d="M309 217 H323 L320 227 H312 Z" fill="url(#vmc-steel)" />
          <rect x="313" y="227" width="6" height="14" fill="#e2e8f0" />
          <path className="synax-vmc-spin" d="M313 229 L319 232 M313 233 L319 236 M313 237 L319 240" stroke="#475569" strokeWidth="1.3" strokeDasharray="3 2" />
          <path className="synax-vmc-coolant" d="M296 214 L312 238 M336 214 L320 238" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" fill="none" />
          <circle className="synax-lathe-hot" cx="316" cy="241" r="9" fill="url(#vmc-spark)" />
          {[
            { dx: 24, dy: 22, d: "0s" },
            { dx: -22, dy: 26, d: "-.3s" },
            { dx: 34, dy: 12, d: "-.55s" },
            { dx: -30, dy: 14, d: "-.75s" },
          ].map((c) => (
            <rect key={c.d} className="synax-lathe-chip" x="314" y="239" width="5" height="2" rx="1" fill="#fde68a" style={{ "--dx": c.dx, "--dy": c.dy, animationDelay: c.d } as React.CSSProperties} />
          ))}
        </g>
      </g>
      {/* Door glass, frame and handle */}
      <path d="M252 184 H286 L246 252 V194 Z" fill="#ffffff" opacity=".09" />
      <path d="M296 184 H308 L262 262 H250 Z" fill="#ffffff" opacity=".05" />
      <rect x="244" y="182" width="138" height="96" rx="6" fill="none" stroke="#64748b" strokeWidth="3" />
      <rect x="374" y="212" width="4" height="34" rx="2" fill="#e2e8f0" />

      {/* Lower cabinet: chip tray, vents and feet */}
      <rect x="244" y="286" width="138" height="26" rx="4" fill="#dbe3ee" stroke="#94a3b8" />
      <rect x="252" y="292" width="62" height="14" rx="3" fill="#1e293b" />
      <path d="M256 304 l5 -5 l4 4 l6 -6 l5 6 l7 -4 l5 5 l8 -7 l5 6 l5 -3 l4 4 Z" fill="#cbd5e1" />
      <path d="M326 293 H372 M326 298 H372 M326 303 H372" stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="240" y="320" width="24" height="7" rx="2" fill="#1e293b" />
      <rect x="396" y="320" width="24" height="7" rx="2" fill="#1e293b" />

      {/* Control pendant with the live read-out */}
      <rect x="388" y="182" width="58" height="102" rx="7" fill="#1e293b" stroke="#475569" />
      <rect x="393" y="187" width="48" height="44" rx="3" fill="#06121f" />
      <g fontFamily="ui-monospace,Menlo,monospace" fontWeight="700">
        <text x="397" y="198" fontSize="8" fill="#7dd3fc">
          X {(118.2 + count * 0.85).toFixed(2)}
        </text>
        <text x="397" y="208" fontSize="8" fill="#7dd3fc">
          S 8000
        </text>
        <text x="397" y="224" fontSize="12" fill="#4ade80">
          {count}/50
        </text>
      </g>
      <rect x="393" y="234" width="48" height="3" rx="1.5" fill="#334155" />
      <rect x="393" y="234" width={(48 * count) / 50} height="3" rx="1.5" fill="#4ade80" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={r * 4 + c} x={394 + c * 12} y={242 + r * 8} width="9" height="5" rx="1.2" fill="#94a3b8" />))}
      <circle cx="401" cy="273" r="6" fill="#dc2626" stroke="#facc15" strokeWidth="2.5" />
      <circle cx="430" cy="273" r="5" fill="#22c55e" />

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
      <HeroSample text={t("sample")} y={416} />
    </HeroFrame>
  );
}
