"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * Hero picture of the Rubber Manufacturing page, in the same style and kit as the other product pictures
 * (erp-hero-visual.tsx): a rubber compression moulding press (frame, hydraulic cylinder, heated platens, mould, control cabinet), and the record of that one batch around it
 * (compound formula, mixing on the live scale, mould and cavity, cure recipe, trace to the mix lot, ITC-04 data).
 * Motion: the upper platen and mould half press down and lift again, the heater bands glow (globals.css, "Rubber hero picture"; off for reduced
 * motion). Every figure is sample data. Messages: "Industries.rubber-polymer-moulding.visual".
 */
const CX = HERO_CX;
const CY = 236;

/** The weight on the live scale, in kg, stepping up to the target of 25. */
const WEIGHTS = ["23.6", "24.0", "24.4", "24.8", "25.0"];

export function RubberHeroVisual() {
  const t = useTranslations("Industries.rubber-polymer-moulding.visual");
  const step = useHeroTick(WEIGHTS.length, 2);
  const weight = WEIGHTS[step];

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="342" rx="122" ry="10" fill="#1e3a8a" opacity=".13" />

      <g transform="translate(340 240) scale(1.08) translate(-351 -218)">
        {/* Base, bolster and the two columns of the press frame */}
        <rect x="248" y="294" width="184" height="16" rx="4" fill="#0f1f4d" />
        <rect x="256" y="308" width="24" height="5" rx="2" fill="#0b1b45" />
        <rect x="400" y="308" width="24" height="5" rx="2" fill="#0b1b45" />
        <rect x="262" y="166" width="12" height="130" rx="3" fill="#9db6dc" />
        <rect x="406" y="166" width="12" height="130" rx="3" fill="#9db6dc" />
        <rect x="265" y="166" width="3" height="130" fill="#ffffff" opacity=".55" />
        <rect x="409" y="166" width="3" height="130" fill="#ffffff" opacity=".55" />
        <rect x="276" y="276" width="128" height="18" rx="3" fill="url(#erp-metal)" />

        {/* Top head with the hydraulic cylinder, its gauge and the stack light */}
        <rect x="318" y="126" width="44" height="26" rx="4" fill="#2f4fa8" />
        <rect x="318" y="126" width="44" height="5" rx="2.5" fill="#ffffff" opacity=".2" />
        <path d="M318 138 H 362 M 318 146 H 362" stroke="#14275f" strokeOpacity=".5" strokeWidth="1" />
        <rect x="250" y="150" width="180" height="18" rx="4" fill="url(#erp-metal)" />
        <rect x="250" y="150" width="180" height="4" rx="2" fill="#ffffff" opacity=".16" />
        <circle cx="298" cy="159" r="6.4" fill="#eaf2fc" stroke="#14275f" strokeWidth="1.5" />
        <path d="M298 159 L 301.4 154.6" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="256" y="138" width="9" height="14" rx="2" fill="#14275f" />
        <circle cx="260.5" cy="142" r="2.4" fill="#4ade80" className="synax-erp-pulse" />
        <circle cx="260.5" cy="148" r="2.4" fill="#fdba74" />
        <path d="M362 134 C 384 134, 392 124, 408 124 C 424 124, 428 138, 428 150" fill="none" stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />

        {/* Lower half: heated platen, mould half, and the rubber flash at the parting line */}
        <rect x="280" y="264" width="120" height="12" rx="2" fill="url(#erp-face)" stroke="#9db6dc" />
        <rect x="288" y="268" width="104" height="4" rx="2" fill="#f97316" opacity=".9" className="synax-erp-pulse" />
        <rect x="296" y="246" width="88" height="18" rx="2" fill="url(#erp-face)" stroke="#9db6dc" />
        <path d="M304 255 H 376" stroke="#9db6dc" strokeWidth="1" />
        <rect x="302" y="244" width="76" height="4" rx="2" fill="#0f1f4d" />

        {/* The upper half presses down and lifts: rod, heated platen and mould half */}
        <g className="synax-mould-press">
          <rect x="333" y="168" width="14" height="50" rx="2" fill="#dbe7f5" stroke="#9db6dc" />
          <rect x="336" y="168" width="3" height="50" fill="#ffffff" opacity=".8" />
          <rect x="280" y="218" width="120" height="14" rx="2" fill="url(#erp-face)" stroke="#9db6dc" />
          <rect x="288" y="223" width="104" height="4" rx="2" fill="#f97316" opacity=".9" className="synax-erp-pulse" />
          <rect x="296" y="232" width="88" height="14" rx="2" fill="url(#erp-face)" stroke="#9db6dc" />
          <path d="M304 239 H 376" stroke="#9db6dc" strokeWidth="1" />
        </g>

        {/* Control cabinet with the temperature */}
        <rect x="432" y="196" width="26" height="62" rx="5" fill="#14275f" />
        <rect x="436" y="201" width="18" height="16" rx="2.5" fill="#0b1b45" />
        <text x="445" y="213" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="8.5" fontWeight="700" fill="#fdba74">
          170°
        </text>
        <circle cx="440" cy="228" r="3" fill="#f97316" />
        <circle cx="450" cy="228" r="3" fill="#e8f3fc" />
        <circle cx="440" cy="238" r="3" fill="#e8f3fc" />
        <circle cx="450" cy="238" r="3" fill="#e8f3fc" />
        <rect x="436" y="247" width="18" height="6" rx="3" fill="#1e3a8a" />
        <rect x="441" y="258" width="8" height="36" fill="#14275f" />
        <rect x="432" y="290" width="26" height="5" rx="2" fill="#0b1b45" />
      </g>

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("formula.tag")} tagW={62} title={t("formula.title")} sub={t("formula.sub")} delay="0s" />
        <HeroLiveCard tag={t("mix.tag")} title={t("mix.title", { weight })} fill={Number(weight) / 25} />
        <HeroCard x={8} y={174} tag={t("mould.tag")} tagW={46} title={t("mould.title")} sub={t("mould.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("cure.tag")} tagW={38} title={t("cure.title")} sub={t("cure.sub")} delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("trace.tag")} tagW={46} title={t("trace.title")} sub={t("trace.sub")} accent delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("itc.tag")} tagW={48} title={t("itc.title")} delay="-5s">
          <rect x="98" y="34" width="52" height="18" rx="9" fill="#dcfce7" />
          <text x="124" y="46.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">
            {t("itc.status")}
          </text>
        </HeroCard>
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
