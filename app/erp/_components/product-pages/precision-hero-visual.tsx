"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * Hero picture of the Precision Components page, in the same style and kit as the Manufacturing ERP, HRMS and Staffing ones
 * (erp-hero-visual.tsx): a turned shaft with its tolerance, and the record of that one part around it (customer material by
 * challan, route card, live count, stage buy-off, certificate of conformance, e-way bill). Every figure is sample data.
 * It moves like the old spindle photo did: the shaft turns (bright bands sliding over it), a cutting tool travels along the middle
 * step with a flickering hot spot, and chips fly off in falling arcs (globals.css, "Precision hero picture"; off for reduced motion).
 * Messages: "Industries.precision-cnc-machining.visual".
 */
const CX = HERO_CX;
const CY = 236;

/** Chips thrown off at the cut: how far each flies (dx right, dy down, in picture units) and when it starts. */
const CHIPS = [
  { dx: 26, dy: 34, delay: "0s" },
  { dx: 38, dy: 22, delay: "-.3s" },
  { dx: -20, dy: 38, delay: "-.55s" },
  { dx: 14, dy: 44, delay: "-.15s" },
  { dx: -34, dy: 26, delay: "-.7s" },
  { dx: 46, dy: 40, delay: "-.45s" },
];
/** The bright bands sliding over the shaft, one after the other: the shaft is turning. */
const GLINTS = ["0s", "-.47s", "-.93s"];

export function PrecisionHeroVisual() {
  const t = useTranslations("Industries.precision-cnc-machining.visual");
  // The operation count ticks 96 to 100, then starts again. Reduced motion keeps it at 98.
  const count = 96 + useHeroTick(5, 2);

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="326" rx="108" ry="10" fill="#1e3a8a" opacity=".13" />

      <defs>
        <clipPath id="pc-shaft">
          <rect x="252" y="192" width="46" height="60" rx="4" />
          <rect x="296" y="202" width="78" height="40" rx="3" />
          <rect x="372" y="210" width="54" height="24" rx="4" />
        </clipPath>
        <radialGradient id="pc-hot" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fffbe6" stopOpacity=".98" />
          <stop offset=".3" stopColor="#fdba74" stopOpacity=".8" />
          <stop offset="1" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(340 234) scale(1.28) translate(-339 -249)">
        {/* The shaft: three steps, a keyway on the middle one */}
        <rect x="252" y="192" width="46" height="60" rx="4" fill="url(#erp-face)" stroke="#9db6dc" strokeWidth="1.5" />
        <rect x="296" y="202" width="78" height="40" rx="3" fill="url(#erp-face)" stroke="#9db6dc" strokeWidth="1.5" />
        <rect x="372" y="210" width="54" height="24" rx="4" fill="url(#erp-face)" stroke="#9db6dc" strokeWidth="1.5" />
        <rect x="252" y="236" width="46" height="16" rx="4" fill="#1e3a8a" opacity=".14" />
        <rect x="296" y="230" width="78" height="12" rx="3" fill="#1e3a8a" opacity=".14" />
        <rect x="372" y="226" width="54" height="8" rx="4" fill="#1e3a8a" opacity=".14" />
        <rect x="260" y="197" width="32" height="4" rx="2" fill="#ffffff" opacity=".8" />
        <rect x="304" y="206" width="62" height="3.5" rx="1.75" fill="#ffffff" opacity=".8" />
        <rect x="318" y="214" width="34" height="9" rx="2.5" fill="#9db6dc" />
        <path d="M384 210 V 234 M 392 210 V 234 M 400 210 V 234" stroke="#9db6dc" strokeWidth="1" opacity=".7" />
        {/* The shaft turns: bright bands slide over it */}
        <g clipPath="url(#pc-shaft)">
          {GLINTS.map((d) => (
            <rect key={d} className="synax-lathe-glint" x="250" y="192" width="180" height="3.5" rx="1.75" fill="#ffffff" style={{ animationDelay: d }} />
          ))}
        </g>
        {/* Centre line */}
        <path d="M240 222 H 438" stroke="#f97316" strokeWidth="1.2" strokeDasharray="10 3 2 3" opacity=".8" />
        {/* The cutting tool travels along the middle step; heat and chips go with it */}
        <g className="synax-lathe-pass">
          <rect x="324" y="166" width="22" height="26" rx="3" fill="#14275f" />
          <rect x="324" y="166" width="22" height="5" rx="2.5" fill="#2f4fa8" />
          <path d="M326 192 H 344 L 335 203.5 Z" fill="#f97316" />
          <circle className="synax-lathe-hot" cx="335" cy="202" r="11" fill="url(#pc-hot)" />
          {CHIPS.map((c) => (
            <rect
              key={c.delay}
              className="synax-lathe-chip"
              x="333"
              y="200"
              width="6"
              height="2.2"
              rx="1.1"
              fill="#fde68a"
              stroke="#fb923c"
              strokeWidth=".6"
              style={{ "--dx": c.dx, "--dy": c.dy, animationDelay: c.delay } as React.CSSProperties}
            />
          ))}
        </g>
        {/* The tolerance on the middle step */}
        <path d="M296 246 V 266 M 374 246 V 266" stroke="#1e3a8a" strokeOpacity=".5" strokeWidth="1" />
        <path d="M298 262 H 372" stroke="#1e3a8a" strokeWidth="1.4" />
        <path d="M298 262 l 7 -3.4 v 6.8 z M 372 262 l -7 -3.4 v 6.8 z" fill="#1e3a8a" />
        <text x="335" y="280" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="11" fontWeight="700" fill="#9a4a0a">
          Ø 24 h7
        </text>
        <rect x="285" y="289" width="100" height="18" rx="9" fill="#dcfce7" />
        <circle cx="299" cy="298" r="3" fill="#16a34a" className="synax-erp-pulse" />
        <text x="344" y="301.5" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="700" fill="#166534">
          {t("inTolerance")}
        </text>
      </g>

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("route.tag")} tagW={70} title={t("route.title")} sub={t("route.sub")} delay="0s" />
        <HeroLiveCard tag={t("live.tag")} title={t("live.title", { count })} fill={count / 100} />
        <HeroCard x={8} y={174} tag={t("material.tag")} tagW={112} title={t("material.title")} sub={t("material.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("buyoff.tag")} tagW={56} title={t("buyoff.title")} sub={t("buyoff.sub")} delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("coc.tag")} tagW={34} title={t("coc.title")} sub={t("coc.sub")} accent delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("dispatch.tag")} tagW={62} title={t("dispatch.title")} delay="-5s">
          <rect x="88" y="34" width="62" height="18" rx="9" fill="#dcfce7" />
          <text x="119" y="46.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">
            {t("dispatch.status")}
          </text>
        </HeroCard>
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
