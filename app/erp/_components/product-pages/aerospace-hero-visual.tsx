"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * Hero picture of the Aerospace & Defence page, in the same style and kit as the other product pictures
 * (erp-hero-visual.tsx): a flight-structure lug fitting (base plate, ribbed body, a bored ear) with its tolerance and datum,
 * and the AS9100D record of that one part around it (contract review, drawing revision, the first article inspection counting
 * its characteristics, gauge calibration, certificate of conformance, genealogy). Motion: an inspection beam scans down the
 * part and back (globals.css, "Aerospace hero picture"; off for reduced motion). Every figure is sample data.
 * Messages: "Industries.aerospace-defence.visual".
 */
const CX = HERO_CX;
const CY = 236;

export function AerospaceHeroVisual() {
  const t = useTranslations("Industries.aerospace-defence.visual");
  // Characteristics measured: 8 to 12 of 12, then again. Reduced motion keeps it at 10.
  const done = 8 + useHeroTick(5, 2);

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="318" rx="104" ry="10" fill="#1e3a8a" opacity=".13" />

      <defs>
        <linearGradient id="ae-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f97316" stopOpacity="0" />
          <stop offset=".5" stopColor="#fdba74" stopOpacity=".85" />
          <stop offset="1" stopColor="#f97316" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ae-part">
          <path d="M292 262 C 300 232, 306 214, 312 200 A 30 30 0 0 1 368 200 C 374 214, 380 232, 388 262 Z" />
          <rect x="268" y="262" width="144" height="30" rx="5" />
        </clipPath>
      </defs>

      <g transform="translate(340 236) scale(1.15) translate(-340 -230)">
        {/* Base plate with its two bolt holes */}
        <rect x="268" y="262" width="144" height="30" rx="5" fill="url(#erp-metal)" />
        <rect x="268" y="262" width="144" height="5" rx="2.5" fill="#ffffff" opacity=".16" />
        <circle cx="286" cy="277" r="5.5" fill="#eaf2fc" stroke="#14275f" strokeWidth="1.5" />
        <circle cx="394" cy="277" r="5.5" fill="#eaf2fc" stroke="#14275f" strokeWidth="1.5" />
        {/* The lug: a body that rises from the plate to a round ear */}
        <path d="M292 262 C 300 232, 306 214, 312 200 A 30 30 0 0 1 368 200 C 374 214, 380 232, 388 262 Z" fill="url(#erp-metal)" />
        <path d="M296 258 C 303 232, 309 214, 315 202" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
        <rect x="321" y="226" width="38" height="30" rx="8" fill="#0b1b45" opacity=".4" />
        <rect x="321" y="226" width="38" height="30" rx="8" fill="none" stroke="#9db6dc" strokeOpacity=".7" strokeWidth="1" />
        {/* The bored ear */}
        <circle cx="340" cy="196" r="16" fill="#eaf2fc" stroke="#14275f" strokeWidth="3" />
        <circle cx="340" cy="196" r="22" fill="none" stroke="#9db6dc" strokeWidth="1" />
        <path d="M331 196 H 349 M 340 187 V 205" stroke="#f97316" strokeWidth="1.2" />
        {/* Tolerance and datum */}
        <path d="M340 172 V 163" fill="none" stroke="#9a4a0a" strokeWidth="1" />
        <text x="340" y="158" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="9.5" fontWeight="700" fill="#9a4a0a">
          Ø 28 H7
        </text>
        <path d="M334 300 h12 l-6 -9 z" fill="#14275f" />
        <text x="340" y="312" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="9" fontWeight="700" fill="#14275f">
          A
        </text>
        {/* The inspection beam scans the part, clipped to its outline */}
        <g clipPath="url(#ae-part)">
          <rect className="synax-scan" x="262" y="160" width="156" height="14" fill="url(#ae-beam)" />
        </g>
      </g>

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("contract.tag")} tagW={58} title={t("contract.title")} sub={t("contract.sub")} delay="0s" />
        <HeroLiveCard tag={t("fair.tag")} title={t("fair.title", { done })} fill={done / 12} />
        <HeroCard x={8} y={174} tag={t("revision.tag")} tagW={56} title={t("revision.title")} sub={t("revision.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("calibration.tag")} tagW={76} title={t("calibration.title")} sub={t("calibration.sub")} delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("coc.tag")} tagW={34} title={t("coc.title")} sub={t("coc.sub")} accent delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("genealogy.tag")} tagW={58} title={t("genealogy.title")} delay="-5s">
          <rect x="92" y="34" width="58" height="18" rx="9" fill="#dcfce7" />
          <text x="121" y="46.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">
            {t("genealogy.status")}
          </text>
        </HeroCard>
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
