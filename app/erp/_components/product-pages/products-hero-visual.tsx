"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * Hero picture of the /products page, in the same style and kit as the other drawn pictures (erp-hero-visual.tsx): a hub
 * ("Synax") with the three products around it, joined to it by lines along which small orange pulses travel (one record
 * shared by all three), and six cards: the three products, the AI (a live count of proposals waiting for approval), the
 * shared record and who it is built for. Motion: the pulses travel, the ring turns, the cards drift (globals.css,
 * "Products hero picture"; off for reduced motion). Every figure is sample data. Messages: "ProductsPage.visual".
 */
const CX = HERO_CX;
const CY = 236;
const R = 92;

/** Where the three product satellites sit on the circle around the hub: top, lower right, lower left. */
const SATS = [
  { id: "erp", angle: -90, fill: "#1e3a8a" },
  { id: "staffing", angle: 30, fill: "#f97316" },
  { id: "hrms", angle: 150, fill: "#0ea5e9" },
] as const;

const at = (angle: number, r: number) => ({ x: CX + r * Math.cos((angle * Math.PI) / 180), y: CY + r * Math.sin((angle * Math.PI) / 180) });

/** A small white icon for each product, drawn around (0, 0). */
function Icon({ id }: { id: (typeof SATS)[number]["id"] }) {
  if (id === "erp") {
    return (
      <g fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round">
        <circle r="6.5" />
        <circle r="2" fill="#ffffff" stroke="none" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M0 -9.5 V -11.5" strokeWidth="4.2" strokeLinecap="butt" transform={`rotate(${i * 45})`} />
        ))}
      </g>
    );
  }
  if (id === "hrms") {
    return (
      <g fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="0" cy="-5" r="4.5" />
        <path d="M-9 10 C -9 2, 9 2, 9 10" />
      </g>
    );
  }
  return (
    <g fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="-5" cy="-5" r="3.6" />
      <path d="M-12 9 C -12 2, -1 2, -1 9" />
      <circle cx="6" cy="-3" r="3.6" />
      <path d="M-1 11 C -1 4, 13 4, 13 11" />
    </g>
  );
}

export function ProductsHeroVisual() {
  const t = useTranslations("ProductsPage.visual");
  // Proposals waiting for approval: 1 to 4, then again. Reduced motion keeps it at 3.
  const waiting = 1 + useHeroTick(4, 2);

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />

      {/* Lines from the hub to each product, with a pulse travelling along each */}
      {SATS.map((s, i) => {
        const p = at(s.angle, R);
        const from = at(s.angle, 44);
        return (
          <g key={s.id}>
            <path d={`M${from.x} ${from.y} L ${p.x} ${p.y}`} stroke="#1e3a8a" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
            <circle
              className="synax-hub-pulse"
              r="3.6"
              fill="#f97316"
              style={{ offsetPath: `path("M${from.x} ${from.y} L ${p.x} ${p.y}")`, animationDelay: `${-i * 0.9}s` }}
            />
          </g>
        );
      })}

      {/* The hub */}
      <circle cx={CX} cy={CY} r="52" fill="#fed7aa" opacity=".5" />
      <circle cx={CX} cy={CY} r="44" fill="url(#erp-metal)" />
      <circle cx={CX} cy={CY} r="44" fill="none" stroke="#ffffff" strokeOpacity=".25" strokeWidth="1.5" />
      <text x={CX} y={CY + 6} textAnchor="middle" fontFamily="system-ui,-apple-system,Segoe UI,sans-serif" fontSize="19" fontWeight="800" fill="#ffffff" letterSpacing="-.3">
        Synax
      </text>

      {/* The three products */}
      {SATS.map((s) => {
        const p = at(s.angle, R);
        return (
          <g key={s.id} transform={`translate(${p.x},${p.y})`}>
            <circle r="26" fill="#ffffff" opacity=".9" />
            <circle r="22" fill={s.fill} />
            <Icon id={s.id} />
          </g>
        );
      })}

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("erp.tag")} tagW={98} title={t("erp.title")} sub={t("erp.sub")} delay="0s" />
        <HeroLiveCard tag={t("ai.tag")} title={t("ai.title", { n: waiting })} fill={waiting / 4} />
        <HeroCard x={8} y={174} tag={t("hrms.tag")} tagW={40} title={t("hrms.title")} sub={t("hrms.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("staffing.tag")} tagW={56} title={t("staffing.title")} sub={t("staffing.sub")} delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("record.tag")} tagW={78} title={t("record.title")} sub={t("record.sub")} accent delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("built.tag")} tagW={58} title={t("built.title")} sub={t("built.sub")} delay="-5s" />
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
