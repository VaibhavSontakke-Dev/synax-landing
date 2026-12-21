"use client";

import { useTranslations } from "next-intl";
import { HERO_CX, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * The hero pictures of the HRMS and Staffing pages, in the same style as the Manufacturing ERP one (see erp-hero-visual.tsx for the
 * kit and the rules): a centrepiece with six cards around it, drawn in SVG, every word a message
 * ("ProductPage.hrms.hero" and "ProductPage.staffing.hero"), all figures sample data.
 *   - HrmsHeroVisual     an employee ID badge (avatar, biometric arcs, a month of attendance) with biometric sync, attendance,
 *                        payroll approval, overtime, leave and the audit trail around it.
 *   - StaffingHeroVisual a candidate in a ring of the six hiring stages with the requirement, candidates, interviews, offer,
 *                        deployment and timesheets around it.
 */

const CX = HERO_CX;
const CY = 236;

/** A sample month for the small strip on the attendance card: p present, l leave, o overtime, - weekend. */
const STRIP = "pppp-pppo-ppl-p".split("");
const STRIP_FILL: Record<string, string> = { p: "#1e3a8a", l: "#fcd34d", o: "#fdba74", "-": "#cbd5e1" };

export function HrmsHeroVisual() {
  const t = useTranslations("ProductPage.hrms.hero");
  // Payroll approval steps 1 to 4, then again. Reduced motion keeps it at 3.
  const step = 1 + useHeroTick(4, 2);

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="130" fill="none" stroke="#1e3a8a" strokeOpacity=".18" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="116" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="344" rx="80" ry="10" fill="#1e3a8a" opacity=".12" />

      {/* The employee badge */}
      <rect x={CX - 75} y="138" width="150" height="196" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      <rect x={CX - 75} y="138" width="150" height="46" rx="16" fill="url(#erp-metal)" />
      <rect x={CX - 75} y="162" width="150" height="22" fill="url(#erp-metal)" />
      <rect x={CX - 18} y="147" width="36" height="8" rx="4" fill="#e8f3fc" />
      <text x={CX} y="174" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="8.5" fontWeight="700" fill="#bfdbfe" letterSpacing=".6">
        {t("badge")}
      </text>
      <circle cx={CX} cy="222" r="32" fill="url(#erp-face)" stroke="#9db6dc" strokeWidth="1.5" />
      <circle cx={CX} cy="214" r="11" fill="#1e3a8a" />
      <path d="M318 246 C 320 232, 332 228, 340 228 C 348 228, 360 232, 362 246 C 354 252, 326 252, 318 246 Z" fill="#1e3a8a" />
      <g fill="none" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeOpacity=".8">
        <path d="M300 222 A 40 40 0 0 1 380 222" />
        <path d="M294 222 A 46 46 0 0 1 386 222" strokeOpacity=".45" />
      </g>
      <rect x={CX - 40} y="268" width="80" height="8" rx="4" fill="#0f172a" />
      <rect x={CX - 28} y="283" width="56" height="6" rx="3" fill="#94a3b8" />
      <text x={CX} y="308" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontSize="10" fill="#475569">
        EMP-0317
      </text>
      <g>
        {STRIP.slice(0, 7).map((c, i) => (
          <rect key={i} x={CX - 49 + i * 14} y="318" width="10" height="7" rx="2" fill={STRIP_FILL[c]} />
        ))}
      </g>

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("biometric.tag")} tagW={62} title={t("biometric.title")} sub={t("biometric.sub")} delay="0s" />
        <HeroLiveCard tag={t("payroll.tag")} title={t("payroll.title", { n: step })} fill={step / 4} />
        <HeroCard x={8} y={174} tag={t("attendance.tag")} tagW={70} title={t("attendance.title")} delay="-3s">
          <g>
            {STRIP.map((c, i) => (
              <rect key={i} x={11 + i * 9.2} y="49" width="7.4" height="6" rx="1.6" fill={STRIP_FILL[c]} />
            ))}
          </g>
        </HeroCard>
        <HeroCard x={512} y={174} tag={t("overtime.tag")} tagW={58} title={t("overtime.title")} sub={t("overtime.sub")} accent delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("leave.tag")} tagW={40} title={t("leave.title")} sub={t("leave.sub")} delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("audit.tag")} tagW={76} title={t("audit.title")} sub={t("audit.sub")} delay="-5s" />
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}

/** The six hiring stages on the ring: done, done, done, done, current, to come. */
const STAGES = Array.from({ length: 6 }, (_, i) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return { x: CX + 118 * Math.cos(a), y: CY + 118 * Math.sin(a), state: i < 4 ? "done" : i === 4 ? "now" : "next" };
});

export function StaffingHeroVisual() {
  const t = useTranslations("ProductPage.staffing.hero");
  // Resources on site: 1 of 2, then 2 of 2. Reduced motion keeps it at 2.
  const onSite = 1 + useHeroTick(2, 1);

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="118" fill="none" stroke="#1e3a8a" strokeOpacity=".18" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="102" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      {STAGES.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.state === "now" ? 7 : 5.5}
          fill={s.state === "done" ? "#1e3a8a" : s.state === "now" ? "#f97316" : "#ffffff"}
          stroke={s.state === "next" ? "#94a3b8" : "#ffffff"}
          strokeWidth="2"
        />
      ))}
      <ellipse cx={CX} cy={CY + 100} rx="80" ry="10" fill="#1e3a8a" opacity=".12" />

      {/* The candidate */}
      <circle cx={CX} cy={CY} r="74" fill="url(#erp-metal)" />
      <circle cx={CX} cy={CY} r="62" fill="url(#erp-face)" />
      <clipPath id="st-clip">
        <circle cx={CX} cy={CY} r="62" />
      </clipPath>
      <g clipPath="url(#st-clip)" fill="#1e3a8a">
        <circle cx={CX} cy="222" r="19" />
        <path d="M296 304 L 298 276 C 302 258, 322 250, 340 250 C 358 250, 378 258, 382 276 L 384 304 Z" />
      </g>
      <circle cx="388" cy="288" r="15" fill="#16a34a" stroke="#ffffff" strokeWidth="3" />
      <path d="M381 288 l5 5 l10 -11" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <HeroCard x={24} y={24} tag={t("requirement.tag")} tagW={80} title={t("requirement.title")} sub={t("requirement.sub")} delay="0s" />
        <HeroLiveCard tag={t("deployed.tag")} title={t("deployed.title", { n: onSite })} fill={onSite / 2} />
        <HeroCard x={8} y={174} tag={t("candidates.tag")} tagW={70} title={t("candidates.title")} delay="-3s">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={106 + i * 17} cy="34" r="9" fill="#1e3a8a" stroke="#ffffff" strokeWidth="2" />
              <circle cx={106 + i * 17} cy="31" r="3" fill="#e8f3fc" />
            </g>
          ))}
          <text x="11" y="56" fontSize="9.5" fill="#64748b">
            {t("candidates.sub")}
          </text>
        </HeroCard>
        <HeroCard x={512} y={174} tag={t("offer.tag")} tagW={40} title={t("offer.title")} sub={t("offer.sub")} accent delay="-4.2s" />
        <HeroCard x={44} y={340} tag={t("interviews.tag")} tagW={70} title={t("interviews.title")} sub={t("interviews.sub")} delay="-2.2s" />
        <HeroCard x={476} y={340} tag={t("timesheets.tag")} tagW={76} title={t("timesheets.title")} delay="-5s">
          <rect x="92" y="34" width="58" height="18" rx="9" fill="#dcfce7" />
          <text x="121" y="46.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">
            {t("timesheets.status")}
          </text>
        </HeroCard>
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}
