"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * Hero picture of the Precision Components page, in the same style and kit as the Manufacturing ERP, HRMS and Staffing ones
 * (erp-hero-visual.tsx): a CNC turning centre working on a shaft, with its size and tolerance, and the record of that one part around it (customer material by
 * challan, route card, live count, stage buy-off, certificate of conformance, e-way bill). Every figure is sample data.
 * It moves: the chuck and shaft turn (bright bands sliding over them), the tool travels along the middle
 * step with coolant and with a flickering hot spot, and chips fly off in falling arcs (globals.css, "Precision hero picture"; off for reduced motion).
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
      {/* The machine: a CNC turning centre with its door window, chuck, shaft, tailstock, tool turret and control panel */}
      <defs>
        <linearGradient id="lt-enamel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#e2e8f0" />
          <stop offset="1" stopColor="#b6c2d4" />
        </linearGradient>
        <linearGradient id="lt-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#47597c" />
          <stop offset=".45" stopColor="#1c2942" />
          <stop offset="1" stopColor="#0b1220" />
        </linearGradient>
        {/* A turned surface: light falls across the round bar from above */}
        <linearGradient id="lt-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#64748b" />
          <stop offset=".3" stopColor="#f8fafc" />
          <stop offset=".65" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#334155" />
        </linearGradient>
        <radialGradient id="lt-spark">
          <stop offset="0" stopColor="#fffbeb" />
          <stop offset=".35" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <clipPath id="lt-window">
          <rect x="232" y="180" width="166" height="100" rx="6" />
        </clipPath>
        <clipPath id="lt-turning">
          <rect x="244" y="202" width="18" height="56" />
          <rect x="262" y="208" width="30" height="44" />
          <rect x="292" y="214" width="54" height="32" />
          <rect x="346" y="220" width="26" height="20" />
        </clipPath>
      </defs>
      <ellipse cx={CX} cy="328" rx="128" ry="10" fill="#0f172a" opacity=".18" />

      <path d="M448 162 L464 152 V308 L448 320 Z" fill="#8c9bb3" />
      <path d="M222 162 L238 152 H464 L448 162 Z" fill="#cbd5e1" />
      <rect x="220" y="160" width="230" height="160" rx="8" fill="url(#lt-enamel)" stroke="#94a3b8" />
      <rect x="220" y="160" width="230" height="16" rx="8" fill="url(#erp-metal)" />
      <rect x="220" y="168" width="230" height="8" fill="url(#erp-metal)" />
      <text x="234" y="172" fontSize="9" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#ffffff" letterSpacing="1">
        TURN 250
      </text>
      <rect x="370" y="166" width="66" height="3" rx="1.5" fill="#f97316" />

      {/* Stack light: green on */}
      <rect x="432" y="150" width="3" height="8" fill="#334155" />
      <rect x="427" y="129" width="13" height="7" rx="2" fill="#7f1d1d" />
      <rect x="427" y="136" width="13" height="7" fill="#92650f" />
      <rect x="427" y="143" width="13" height="7" rx="2" fill="#22c55e" />
      <circle cx="433.5" cy="146.5" r="10" fill="#4ade80" opacity=".3" className="synax-erp-pulse" />

      {/* Inside the door window */}
      <rect x="232" y="180" width="166" height="100" rx="6" fill="url(#lt-inside)" />
      <g clipPath="url(#lt-window)">
        {/* Bed rails */}
        <path d="M236 266 H396 M236 273 H396" stroke="#94a3b8" strokeWidth="2.5" />
        {/* Headstock and chuck with its jaws */}
        <rect x="232" y="196" width="14" height="68" fill="#334155" />
        <rect x="244" y="202" width="18" height="56" rx="3" fill="url(#lt-bar)" />
        <rect x="258" y="202" width="9" height="11" rx="1" fill="#475569" />
        <rect x="258" y="247" width="9" height="11" rx="1" fill="#475569" />
        {/* The shaft being turned, held at the far end by the tailstock */}
        <rect x="262" y="208" width="30" height="44" rx="2" fill="url(#lt-bar)" />
        <rect x="292" y="214" width="54" height="32" rx="2" fill="url(#lt-bar)" />
        <rect x="346" y="220" width="26" height="20" rx="2" fill="url(#lt-bar)" />
        <path d="M372 230 L382 223 V237 Z" fill="#cbd5e1" />
        <rect x="381" y="216" width="18" height="28" rx="2" fill="#475569" />
        <rect x="384" y="244" width="14" height="22" fill="#334155" />
        <g clipPath="url(#lt-turning)">
          {GLINTS.map((d) => (
            <rect key={d} className="synax-lathe-glint" x="240" y="202" width="136" height="3" fill="#ffffff" style={{ animationDelay: d }} />
          ))}
        </g>
        {/* The turret's tool travels along the middle step, with coolant, heat and chips */}
        <g className="synax-lathe-pass">
          <rect x="308" y="174" width="22" height="30" rx="3" fill="#475569" />
          <rect x="308" y="190" width="22" height="3" fill="#f97316" />
          <path d="M311 204 H327 L319 214 Z" fill="#fbbf24" />
          <path className="synax-vmc-coolant" d="M298 184 L316 212" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" fill="none" />
          <circle className="synax-lathe-hot" cx="319" cy="214" r="9" fill="url(#lt-spark)" />
          {CHIPS.map((chip) => (
            <rect
              key={chip.delay}
              className="synax-lathe-chip"
              x="317"
              y="212"
              width="5"
              height="2"
              rx="1"
              fill="#fde68a"
              style={{ "--dx": chip.dx, "--dy": chip.dy, animationDelay: chip.delay } as React.CSSProperties}
            />
          ))}
        </g>
      </g>
      {/* Door glass, frame and handle */}
      <path d="M240 182 H272 L236 246 V190 Z" fill="#ffffff" opacity=".09" />
      <rect x="232" y="180" width="166" height="100" rx="6" fill="none" stroke="#64748b" strokeWidth="3" />
      <rect x="390" y="190" width="4" height="22" rx="2" fill="#e2e8f0" />

      {/* The measured size, under the window */}
      <rect x="232" y="286" width="166" height="28" rx="5" fill="#ffffff" stroke="#94a3b8" />
      <text x="242" y="304" fontFamily="ui-monospace,Menlo,monospace" fontSize="11" fontWeight="700" fill="#9a4a0a">
        Ø 24 h7
      </text>
      <rect x="302" y="291" width="90" height="18" rx="9" fill="#dcfce7" />
      <circle cx="313" cy="300" r="3" fill="#16a34a" className="synax-erp-pulse" />
      <text x="352" y="303.5" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="700" fill="#166534">
        {t("inTolerance")}
      </text>
      <rect x="228" y="320" width="24" height="7" rx="2" fill="#1e293b" />
      <rect x="418" y="320" width="24" height="7" rx="2" fill="#1e293b" />

      {/* Control panel with the live read-out */}
      <rect x="406" y="182" width="56" height="102" rx="7" fill="#1e293b" stroke="#475569" />
      <rect x="411" y="187" width="46" height="44" rx="3" fill="#06121f" />
      <g fontFamily="ui-monospace,Menlo,monospace" fontWeight="700">
        <text x="415" y="198" fontSize="8" fill="#7dd3fc">
          Z -{(30 + (count - 96) * 2.5).toFixed(2)}
        </text>
        <text x="415" y="208" fontSize="8" fill="#7dd3fc">
          S 2400
        </text>
        <text x="415" y="224" fontSize="11" fill="#4ade80">
          {count}/100
        </text>
      </g>
      <rect x="411" y="234" width="46" height="3" rx="1.5" fill="#334155" />
      <rect x="411" y="234" width={(46 * count) / 100} height="3" rx="1.5" fill="#4ade80" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <rect key={r * 4 + k} x={412 + k * 11.5} y={242 + r * 8} width="8.5" height="5" rx="1.2" fill="#94a3b8" />))}
      <circle cx="419" cy="273" r="6" fill="#dc2626" stroke="#facc15" strokeWidth="2.5" />
      <circle cx="447" cy="273" r="5" fill="#22c55e" />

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
