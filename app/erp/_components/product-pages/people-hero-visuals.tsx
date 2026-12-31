"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../_data/products";
import { HERO_CX, HERO_LINKS, HeroCard, HeroFrame, HeroLiveCard, HeroSample, useHeroTick } from "./erp-hero-visual";

/**
 * The hero pictures of the HRMS and Staffing pages, in the same style as the Manufacturing ERP one (see erp-hero-visual.tsx for the
 * kit and the rules): a centrepiece with six cards around it, drawn in SVG, every word a message
 * ("ProductPage.hrms.hero" and "ProductPage.staffing.hero"), all figures sample data.
 *   - HrmsHeroVisual     a working biometric attendance terminal (punch screen, fingerprint scan, ID card) with biometric sync, attendance,
 *                        payroll approval, joining, self-service and the audit trail around it.
 *   - StaffingHeroVisual a laptop running a candidate's video interview, the hiring stage moving under it, with the requirement, candidates, interviews, offer,
 *                        deployment and timesheets around it.
 */

const CX = HERO_CX;
const CY = 236;

/** A sample month for the small strip on the attendance card: p present, l leave, o overtime, - weekend. */
const STRIP = "pppp-pppo-ppl-p".split("");
const STRIP_FILL: Record<string, string> = { p: "#1e3a8a", l: "#fcd34d", o: "#fdba74", "-": "#cbd5e1" };

/** Sample punches the terminal steps through. */
const PUNCHES = [
  { id: "EMP-0317", time: "09:01" },
  { id: "EMP-0204", time: "09:02" },
  { id: "EMP-0452", time: "09:04" },
  { id: "EMP-0118", time: "09:05" },
];

/** The feature page each of the six cards opens, in the order of HERO_LINKS (the line that lights up with it). */
const CARD_PAGES = [
  { sub: "attendance-leave", tag: "biometric", at: [24, 24] },
  { sub: "payroll", tag: "payroll", at: [496, 24] },
  { sub: "attendance-leave", tag: "attendance", at: [8, 174] },
  { sub: "joining-records", tag: "joining", at: [512, 174] },
  { sub: "self-service", tag: "self", at: [44, 340] },
  { sub: "joining-records", tag: "audit", at: [476, 340] },
] as const;

/** A card as a link: on hover or keyboard focus its border and its line to the terminal turn orange. */
function CardLink({ i, label, children }: { i: number; label: string; children: React.ReactNode }) {
  const { sub, at } = CARD_PAGES[i];
  return (
    <Link href={`${hrefFor("hrms")}/${sub}`} aria-label={label} className="group cursor-pointer outline-none [&:focus-visible_.hero-box]:stroke-orange-500 [&:focus-visible_.hero-box]:stroke-[3] [&:hover_.hero-box]:stroke-orange-500 [&:hover_.hero-box]:stroke-[3]">
      <path d={HERO_LINKS[i]} fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
      {children}
      <text x={at[0] + 146} y={at[1] + 22} textAnchor="middle" fontSize="14" fontWeight="800" fill="#f97316" aria-hidden="true">
        →
      </text>
    </Link>
  );
}

export function HrmsHeroVisual() {
  const t = useTranslations("ProductPage.hrms.hero");
  // Payroll approval steps 1 to 4, then again. Reduced motion keeps it at 3.
  const step = 1 + useHeroTick(4, 2);
  // The terminal shows one sample punch after another.
  const punch = PUNCHES[useHeroTick(PUNCHES.length)];

  return (
    <HeroFrame label={t("alt")} interactive>
      <circle cx={CX} cy={CY} r="130" fill="none" stroke="#1e3a8a" strokeOpacity=".18" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="116" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="346" rx="96" ry="9" fill="#0f172a" opacity=".16" />

      {/* The machine: a biometric attendance terminal. The screen shows who just punched in, a card taps it and a finger scan runs. */}
      <defs>
        <linearGradient id="hr-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#475569" />
          <stop offset=".4" stopColor="#1e293b" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="hr-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
        <clipPath id="hr-finger">
          <rect x="316" y="268" width="48" height="50" rx="14" />
        </clipPath>
      </defs>
      {/* Wall plate, then the device with its side edge */}
      <rect x="258" y="128" width="164" height="212" rx="18" fill="#cbd5e1" />
      <rect x="266" y="132" width="156" height="204" rx="18" fill="#0f172a" />
      <rect x="262" y="130" width="154" height="202" rx="18" fill="url(#hr-body)" stroke="#64748b" />
      <circle cx="339" cy="141" r="4" fill="#020617" stroke="#64748b" />
      <circle cx="340" cy="140" r="1.2" fill="#7dd3fc" />
      <circle cx="398" cy="141" r="3.5" fill="#22c55e" className="synax-erp-pulse" />
      <g fill="#64748b">
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={276 + i * 7} cy="141" r="1.6" />
        ))}
      </g>

      {/* Screen: the last punch */}
      <rect x="272" y="152" width="134" height="108" rx="7" fill="url(#hr-screen)" />
      <rect x="272" y="152" width="134" height="20" rx="7" fill="url(#erp-metal)" />
      <rect x="272" y="162" width="134" height="10" fill="url(#erp-metal)" />
      <text x="280" y="166" fontSize="8" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#ffffff" letterSpacing=".6">
        {t("terminal.punch")}
      </text>
      <text x="398" y="166" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="ui-monospace,Menlo,monospace" fill="#bfdbfe">
        {punch.time}
      </text>
      <circle cx="300" cy="201" r="20" fill="url(#erp-face)" stroke="#1e3a8a" strokeWidth="1.5" />
      <circle cx="300" cy="196" r="7" fill="#1e3a8a" />
      <path d="M287 214 C 288 205, 294 204, 300 204 C 306 204, 312 205, 313 214 C 308 219, 292 219, 287 214 Z" fill="#1e3a8a" />
      <text x="328" y="197" fontSize="12" fontWeight="700" fontFamily="ui-monospace,Menlo,monospace" fill="#0f172a">
        {punch.id}
      </text>
      <rect x="328" y="203" width="62" height="5" rx="2.5" fill="#94a3b8" />
      <rect x="328" y="212" width="44" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="282" y="232" width="114" height="20" rx="10" fill="#16a34a" />
      <path d="M294 242 l4 4 l7 -8" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="345" y="246" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#ffffff" letterSpacing=".8">
        {t("terminal.present")}
      </text>
      <path d="M278 176 H300 L280 232 H278 Z" fill="#ffffff" opacity=".25" />

      {/* Fingerprint reader with its scan line */}
      <rect x="316" y="268" width="48" height="50" rx="14" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />
      <g fill="none" stroke="#7dd3fc" strokeWidth="1.6" strokeLinecap="round">
        <path d="M327 302 C 325 286, 330 278, 340 278 C 350 278, 355 286, 353 298" />
        <path d="M332 307 C 331 290, 333 284, 340 284 C 347 284, 349 290, 348 305" />
        <path d="M337 310 C 337 296, 336 291, 340 291 C 344 291, 343 298, 343 308" />
      </g>
      <g clipPath="url(#hr-finger)">
        <rect className="synax-hr-scan" x="316" y="272" width="48" height="3" fill="#4ade80" />
      </g>
      {/* The employee's card tapping the reader */}
      <g className="synax-hr-card">
        <rect x="392" y="272" width="62" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" />
        <rect x="392" y="272" width="62" height="10" rx="5" fill="#f97316" />
        <circle cx="404" cy="296" r="7" fill="#1e3a8a" />
        <rect x="416" y="290" width="30" height="4" rx="2" fill="#0f172a" />
        <rect x="416" y="298" width="22" height="4" rx="2" fill="#94a3b8" />
      </g>

      <g fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">
        <CardLink i={0} label={t("biometric.title")}>
          <HeroCard x={24} y={24} tag={t("biometric.tag")} tagW={62} title={t("biometric.title")} sub={t("biometric.sub")} delay="0s" />
        </CardLink>
        <CardLink i={1} label={t("payroll.title", { n: 4 })}>
          <HeroLiveCard tag={t("payroll.tag")} title={t("payroll.title", { n: step })} fill={step / 4} />
        </CardLink>
        <CardLink i={2} label={t("attendance.title")}>
          <HeroCard x={8} y={174} tag={t("attendance.tag")} tagW={70} title={t("attendance.title")} delay="-3s">
            <g>
              {STRIP.map((c, i) => (
                <rect key={i} x={11 + i * 9.2} y="49" width="7.4" height="6" rx="1.6" fill={STRIP_FILL[c]} />
              ))}
            </g>
          </HeroCard>
        </CardLink>
        <CardLink i={3} label={t("joining.title")}>
          <HeroCard x={512} y={174} tag={t("joining.tag")} tagW={58} title={t("joining.title")} sub={t("joining.sub")} accent delay="-4.2s" />
        </CardLink>
        <CardLink i={4} label={t("self.title")}>
          <HeroCard x={44} y={340} tag={t("self.tag")} tagW={82} title={t("self.title")} sub={t("self.sub")} delay="-2.2s" />
        </CardLink>
        <CardLink i={5} label={t("audit.title")}>
          <HeroCard x={476} y={340} tag={t("audit.tag")} tagW={76} title={t("audit.title")} sub={t("audit.sub")} delay="-5s" />
        </CardLink>
      </g>
      <HeroSample text={t("sample")} />
    </HeroFrame>
  );
}

/** The six hiring stages, by the message key of each stage's card. */
const STAGE_KEYS = ["requirement", "candidates", "interviews", "offer", "deployed", "timesheets"] as const;

export function StaffingHeroVisual() {
  const t = useTranslations("ProductPage.staffing.hero");
  // Resources on site: 1 of 2, then 2 of 2. Reduced motion keeps it at 2.
  const onSite = 1 + useHeroTick(2, 1);
  // The stage under the video moves on one step at a time, and the call clock runs.
  const stage = useHeroTick(STAGE_KEYS.length, 2);
  const clock = `04:${String(12 + useHeroTick(48)).padStart(2, "0")}`;

  return (
    <HeroFrame label={t("alt")}>
      <circle cx={CX} cy={CY} r="140" fill="none" stroke="#1e3a8a" strokeOpacity=".16" strokeWidth="1.5" />
      <circle className="synax-erp-spin" cx={CX} cy={CY} r="126" fill="none" stroke="#f97316" strokeOpacity=".6" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <ellipse cx={CX} cy="322" rx="134" ry="9" fill="#0f172a" opacity=".16" />

      {/* The machine: a laptop running a candidate's video interview, with the hiring stage moving on underneath */}
      <defs>
        <linearGradient id="st-room" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dbeafe" />
          <stop offset="1" stopColor="#93b4e0" />
        </linearGradient>
        <linearGradient id="st-alu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f5f9" />
          <stop offset="1" stopColor="#94a3b8" />
        </linearGradient>
        <clipPath id="st-video">
          <rect x="244" y="166" width="192" height="94" rx="5" />
        </clipPath>
      </defs>
      {/* Lid and screen */}
      <rect x="234" y="140" width="212" height="164" rx="12" fill="#1e293b" stroke="#64748b" />
      <circle cx="340" cy="145" r="1.8" fill="#64748b" />
      <rect x="241" y="150" width="198" height="147" rx="6" fill="#0f172a" />
      <circle cx="250" cy="158" r="3.5" fill="#ef4444" className="synax-erp-pulse" />
      <text x="258" y="161" fontSize="8" fontWeight="700" fontFamily="ui-monospace,Menlo,monospace" fill="#fca5a5">
        {clock}
      </text>
      <text x="434" y="161" textAnchor="end" fontSize="8" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#e2e8f0" letterSpacing=".8">
        {t("call")}
      </text>

      {/* The candidate on camera */}
      <rect x="244" y="166" width="192" height="94" rx="5" fill="url(#st-room)" />
      <g clipPath="url(#st-video)">
        <rect x="252" y="178" width="34" height="50" rx="2" fill="#ffffff" opacity=".55" />
        <path d="M252 202 H286 M269 178 V228" stroke="#93b4e0" strokeWidth="2" />
        <path d="M296 262 C 298 232, 316 226, 340 226 C 364 226, 382 232, 384 262 Z" fill="#1e3a8a" />
        <path d="M330 226 L340 240 L350 226 Z" fill="#ffffff" />
        <rect x="333" y="214" width="14" height="14" fill="#c98a5e" />
        <ellipse cx="340" cy="201" rx="18" ry="21" fill="#d99a6c" />
        <path d="M321 200 C 318 172, 362 170, 360 200 C 356 190, 350 186, 340 188 C 330 186, 325 190, 321 200 Z" fill="#1f2937" />
        <g fill="#1f2937">
          <circle cx="333" cy="202" r="2" />
          <circle cx="348" cy="202" r="2" />
        </g>
        <path d="M333 212 Q 340 217 347 212" fill="none" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* The interviewer, and the sound of the answer */}
      <rect x="394" y="170" width="38" height="28" rx="4" fill="#334155" stroke="#ffffff" strokeWidth="1.2" />
      <circle cx="413" cy="181" r="6" fill="#cbd5e1" />
      <path d="M402 198 C 403 189, 423 189, 424 198 Z" fill="#cbd5e1" />
      <g fill="#16a34a">
        {[8, 14, 20, 12, 16].map((h, i) => (
          <rect key={i} className="synax-erp-pulse" x={250 + i * 6} y={254 - h} width="3.5" height={h} rx="1.75" style={{ animationDelay: `${-i * 0.3}s` }} />
        ))}
      </g>
      {stage >= 3 ? (
        <g>
          <rect x="356" y="236" width="76" height="18" rx="9" fill="#16a34a" />
          <text x="394" y="248" textAnchor="middle" fontSize="7.5" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#ffffff">
            {t("offer.title")}
          </text>
        </g>
      ) : null}

      {/* The hiring stage, moving on */}
      {STAGE_KEYS.map((k, i) => (
        <rect key={k} className={i === stage ? "synax-erp-pulse" : undefined} x={246 + i * 32} y="268" width="28" height="6" rx="3" fill={i < stage ? "#38bdf8" : i === stage ? "#f97316" : "#334155"} />
      ))}
      <text x={CX} y="290" textAnchor="middle" fontSize="9" fontWeight="800" fontFamily="system-ui,sans-serif" fill="#ffffff" letterSpacing=".8">
        {t(`${STAGE_KEYS[stage]}.tag`)}
      </text>

      {/* The base of the laptop */}
      <path d="M214 304 H466 L456 316 H224 Z" fill="url(#st-alu)" />
      <rect x="316" y="304" width="48" height="4" rx="2" fill="#64748b" />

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
