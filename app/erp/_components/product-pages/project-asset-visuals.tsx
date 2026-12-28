"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * The hero pictures of the Project Management and Asset Management pages, built with the same kit as the other product
 * heroes (erp-hero-visual.tsx): a centrepiece with six cards around it, every word a message
 * ("ProductPage.projects.hero" and "ProductPage.assets.hero"), all figures sample data.
 */

const CX = HERO_CX;
const CY = 236;
const FONT = "system-ui,-apple-system,Segoe UI,sans-serif";

function Rings() {
  return (
    <>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="326" rx="132" ry="9" fill="#0f172a" opacity=".16" />
    </>
  );
}

/** A laptop: lid, a dark screen for `children`, and the base. */
function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect x="234" y="142" width="212" height="166" rx="12" fill="#1e293b" stroke="#64748b" />
      <rect x="241" y="150" width="198" height="150" rx="6" fill="#f8fafc" />
      {children}
      <path d="M212 308 H468 L456 322 H224 Z" fill="#cbd5e1" stroke="#94a3b8" />
      <rect x="312" y="308" width="56" height="5" rx="2.5" fill="#94a3b8" />
    </>
  );
}

/** The project's months: where each phase starts and how long it runs. */
const BARS = [
  { x: 0, w: 62, fill: "#1e3a8a" },
  { x: 26, w: 84, fill: "#2563eb" },
  { x: 70, w: 70, fill: "#0ea5e9" },
  { x: 104, w: 62, fill: "#f97316" },
];

export function ProjectHeroVisual() {
  const t = useTranslations("ProductPage.projects.hero");
  // Invoices raised this year, stepping 1 to 4. Reduced motion keeps it at 3.
  const step = 1 + useHeroTick(4, 2);

  return (
    <HeroFrame label={t("alt")}>
      <Rings />
      <Laptop>
        <rect x="241" y="150" width="198" height="24" rx="6" fill="url(#erp-metal)" />
        <text x="251" y="166" fontSize="9" fontWeight="800" fontFamily={FONT} fill="#ffffff" letterSpacing=".6">
          {t("screen")}
        </text>
        <circle cx="426" cy="162" r="4" fill="#4ade80" className="synax-erp-pulse" />
        <g stroke="#e2e8f0">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${254 + i * 43} 184 V288`} />
          ))}
        </g>
        {BARS.map((b, i) => (
          <g key={i}>
            <rect x={254 + b.x} y={192 + i * 24} width={b.w} height="14" rx="7" fill={b.fill} opacity=".22" />
            <rect x={254 + b.x} y={192 + i * 24} width={(b.w * Math.min(step + 1 - i * 0.6, 4)) / 4} height="14" rx="7" fill={b.fill} style={{ transition: "width .6s ease" }} />
          </g>
        ))}
        <path d="M354 182 V290" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 4" />
      </Laptop>
      <g fontFamily={FONT}>
        <HeroCard x={24} y={24} tag={t("contract.tag")} tagW={64} title={t("contract.title")} sub={t("contract.sub")} delay="0s" />
        <HeroLiveCard tag={t("billing.tag")} title={t("billing.title", { n: step })} fill={step / 4} />
        <HeroCard x={8} y={174} tag={t("team.tag")} tagW={40} title={t("team.title")} sub={t("team.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("signal.tag")} tagW={52} title={t("signal.title")} sub={t("signal.sub")} accent delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("hours.tag")} tagW={70} title={t("hours.title")} sub={t("hours.sub")} delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("received.tag")} tagW={64} title={t("received.title")} sub={t("received.sub")} delay="-5s" />
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}

const TAGS = ["AST-001", "AST-002", "AST-003", "AST-004"];

export function AssetHeroVisual() {
  const t = useTranslations("ProductPage.assets.hero");
  // The register steps through sample asset numbers, one highlighted row at a time.
  const row = useHeroTick(TAGS.length, 1);

  return (
    <HeroFrame label={t("alt")}>
      <Rings />
      <Laptop>
        <rect x="241" y="150" width="198" height="24" rx="6" fill="url(#erp-metal)" />
        <text x="251" y="166" fontSize="9" fontWeight="800" fontFamily={FONT} fill="#ffffff" letterSpacing=".6">
          {t("screen")}
        </text>
        {TAGS.map((tag, i) => (
          <g key={tag}>
            <rect x="249" y={182 + i * 27} width="182" height="22" rx="6" fill={i === row ? "#ffedd5" : "#ffffff"} stroke={i === row ? "#fdba74" : "#e2e8f0"} />
            <rect x="256" y={187 + i * 27} width="14" height="11" rx="2" fill="#1e3a8a" />
            <text x="278" y={197 + i * 27} fontSize="9" fontWeight="700" fontFamily="ui-monospace,Menlo,monospace" fill="#0f172a">
              {tag}
            </text>
            <rect x="338" y={190 + i * 27} width="48" height="5" rx="2.5" fill="#cbd5e1" />
            <circle cx="418" cy={193 + i * 27} r="4" fill={i === 2 ? "#94a3b8" : "#16a34a"} />
          </g>
        ))}
      </Laptop>
      {/* A phone and a headset beside the laptop */}
      <rect x="436" y="250" width="34" height="62" rx="7" fill="#0f172a" />
      <rect x="440" y="256" width="26" height="48" rx="3" fill="#bfdbfe" />
      <path d="M214 292 V276 a22 22 0 0 1 44 0 V292" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <rect x="208" y="284" width="13" height="22" rx="6" fill="#f97316" />
      <rect x="251" y="284" width="13" height="22" rx="6" fill="#f97316" />
      <g fontFamily={FONT}>
        <HeroCard x={24} y={24} tag={t("register.tag")} tagW={62} title={t("register.title")} sub={t("register.sub")} delay="0s" />
        <HeroLiveCard tag={t("assigned.tag")} title={t("assigned.title", { n: 9 + row })} fill={(9 + row) / 12} />
        <HeroCard x={8} y={174} tag={t("person.tag")} tagW={56} title={t("person.title")} sub={t("person.sub")} delay="-3s" />
        <HeroCard x={512} y={174} tag={t("warranty.tag")} tagW={62} title={t("warranty.title")} sub={t("warranty.sub")} accent delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("extras.tag")} tagW={56} title={t("extras.title")} sub={t("extras.sub")} delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("purchase.tag")} tagW={64} title={t("purchase.title")} sub={t("purchase.sub")} delay="-5s" />
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
