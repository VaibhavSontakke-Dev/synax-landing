"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * Hero picture of the Rubber Manufacturing page, in the same style and kit as the other product pictures
 * (erp-hero-visual.tsx): a rubber compression moulding press (hydraulic cylinder, columns, light curtain, heated platens, mould with finished seals, control panel with a cure timer), and the record of that one batch around it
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
  // Cure time left in seconds, from 4:00 down in steps of 30. Reduced motion keeps it at 2:00.
  const left = 240 - useHeroTick(8, 4) * 30;
  const timer = `0${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="328" rx="130" ry="10" fill="#0f172a" opacity=".18" />

      {/* The machine: a compression moulding press with light curtain, heated platens, mould, control panel and stack light */}
      <defs>
        <linearGradient id="rb-enamel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#e2e8f0" />
          <stop offset="1" stopColor="#b6c2d4" />
        </linearGradient>
        <linearGradient id="rb-rod" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#64748b" />
          <stop offset=".35" stopColor="#f8fafc" />
          <stop offset=".65" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="rb-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f5f9" />
          <stop offset=".45" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Open space behind the platens */}
      <rect x="244" y="180" width="140" height="108" fill="#1c2942" />
      {/* Ram, then the two columns */}
      <g className="synax-mould-press">
        <rect x="301" y="160" width="26" height="54" fill="url(#rb-rod)" />
      </g>
      <rect x="248" y="178" width="14" height="110" fill="url(#rb-rod)" />
      <rect x="366" y="178" width="14" height="110" fill="url(#rb-rod)" />

      {/* Lower half: bolster, heated platen, mould and the finished seals in it */}
      <rect x="260" y="270" width="108" height="18" rx="2" fill="#334155" />
      <rect x="264" y="256" width="100" height="14" rx="2" fill="url(#rb-plate)" />
      <rect x="272" y="261" width="84" height="4" rx="2" fill="#f97316" className="synax-erp-pulse" />
      <rect x="274" y="238" width="80" height="18" rx="2" fill="url(#rb-plate)" />
      <g fill="none" stroke="#0f172a" strokeWidth="2.2">
        <ellipse cx="292" cy="237" rx="8" ry="2.4" />
        <ellipse cx="314" cy="237" rx="8" ry="2.4" />
        <ellipse cx="336" cy="237" rx="8" ry="2.4" />
      </g>

      {/* The upper platen and mould half press down and lift */}
      <g className="synax-mould-press">
        <rect x="264" y="212" width="100" height="14" rx="2" fill="url(#rb-plate)" />
        <rect x="272" y="217" width="84" height="4" rx="2" fill="#f97316" className="synax-erp-pulse" />
        <rect x="274" y="226" width="80" height="12" rx="2" fill="url(#rb-plate)" />
      </g>

      {/* Heat rises while the mould is open */}
      <g className="synax-mould-heat" fill="none" stroke="#fdba74" strokeWidth="2" strokeLinecap="round">
        <path d="M268 244 q -5 -7 0 -13 t 0 -13" />
        <path d="M360 244 q 5 -7 0 -13 t 0 -13" />
      </g>

      {/* Top head with the cylinder, gauge and label */}
      <rect x="292" y="132" width="44" height="28" rx="3" fill="url(#rb-rod)" />
      <rect x="288" y="140" width="52" height="4" fill="#1e3a8a" />
      <path d="M336 138 C 356 138, 352 160, 366 160" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
      <rect x="236" y="158" width="156" height="28" rx="5" fill="url(#rb-enamel)" stroke="#94a3b8" />
      <rect x="236" y="158" width="156" height="12" rx="5" fill="url(#erp-metal)" />
      <text x="248" y="181" fontSize="9" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#1e3a8a" letterSpacing="1">
        PRESS 250 T
      </text>
      <circle cx="372" cy="176" r="7.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
      <path d="M372 176 L 376 171" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" />

      {/* Stack light: green on */}
      <rect x="251" y="150" width="3" height="8" fill="#334155" />
      <rect x="246" y="129" width="13" height="7" rx="2" fill="#7f1d1d" />
      <rect x="246" y="136" width="13" height="7" fill="#92650f" />
      <rect x="246" y="143" width="13" height="7" rx="2" fill="#22c55e" />
      <circle cx="252.5" cy="146.5" r="10" fill="#4ade80" opacity=".3" className="synax-erp-pulse" />

      {/* Light curtain guard */}
      <rect x="237" y="190" width="7" height="96" rx="2" fill="#facc15" />
      <rect x="384" y="190" width="7" height="96" rx="2" fill="#facc15" />
      <path d="M244 276 H 384 M 244 200 H 384" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 5" opacity=".8" />

      {/* Base cabinet and feet */}
      <rect x="232" y="286" width="164" height="36" rx="6" fill="url(#rb-enamel)" stroke="#94a3b8" />
      <rect x="232" y="286" width="164" height="7" rx="3" fill="url(#erp-metal)" />
      <path d="M246 301 H 300 M 246 307 H 300 M 246 313 H 300" stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="314" y="299" width="68" height="17" rx="3" fill="#1e293b" />
      <g fill="none" stroke="#cbd5e1" strokeWidth="2">
        <circle cx="328" cy="307.5" r="4.5" />
        <circle cx="344" cy="307.5" r="4.5" />
        <circle cx="360" cy="307.5" r="4.5" />
      </g>
      <rect x="240" y="322" width="24" height="6" rx="2" fill="#1e293b" />
      <rect x="364" y="322" width="24" height="6" rx="2" fill="#1e293b" />

      {/* Control panel on its post: temperature and the cure timer counting down */}
      <rect x="420" y="282" width="8" height="40" fill="#475569" />
      <rect x="408" y="320" width="32" height="7" rx="2" fill="#1e293b" />
      <rect x="396" y="182" width="56" height="102" rx="7" fill="#1e293b" stroke="#475569" />
      <rect x="401" y="187" width="46" height="44" rx="3" fill="#06121f" />
      <g fontFamily="ui-monospace,Menlo,monospace" fontWeight="700">
        <text x="405" y="199" fontSize="9" fill="#fdba74">
          170 °C
        </text>
        <text x="405" y="209" fontSize="7" fill="#7dd3fc">
          CURE
        </text>
        <text x="405" y="224" fontSize="12" fill="#4ade80">
          {timer}
        </text>
      </g>
      <rect x="401" y="234" width="46" height="3" rx="1.5" fill="#334155" />
      <rect x="401" y="234" width={46 * (1 - left / 240)} height="3" rx="1.5" fill="#4ade80" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <rect key={r * 4 + k} x={402 + k * 11.5} y={242 + r * 8} width="8.5" height="5" rx="1.2" fill="#94a3b8" />))}
      <circle cx="409" cy="273" r="6" fill="#dc2626" stroke="#facc15" strokeWidth="2.5" />
      <circle cx="437" cy="273" r="5" fill="#22c55e" />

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
