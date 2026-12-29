import { useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ErpHeroVisual } from "../erp-hero-visual";
import { SectionTag } from "../../section-tag";
import { DemoButton, TourButton } from "../../demo-buttons";
import { ERP_SUPPORTS, routeFor } from "../../../_data/products";
import { HeroBand } from "../shared";
import { ErpPassport } from "./passport";

/** Hero: copy left, our own picture right, the seven-step part passport below. */
export function ErpHero() {
  const t = useTranslations("ProductPage.precision");
  const tn = useTranslations("Nav");
  return (
    <HeroBand productKey="precision">
      <div className="grid items-center gap-10 lg:items-start lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:gap-y-[clamp(1rem,3vh,2rem)]">
        {/* Copy: eyebrow, headline in two lines, a one-line promise, three points and both buttons (same design as the HRMS page) */}
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <SectionTag lines="start">{t("eyebrow")}</SectionTag>
          <h1 id="product-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-4xl lg:text-[3rem]">
            {t("hero.titleHead")}
            <span className="block text-accent-strong">
              <span className="relative inline-block">
                {t("hero.titleTail")}
                {/* The same hand-drawn underline as the home page headline */}
                <svg className="absolute -bottom-1.5 left-0 h-2.5 w-full text-orange-400" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 7 C40 1 80 9 120 4 S180 3 198 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
            </span>
          </h1>
          <p className="mt-3 text-[15px] font-semibold text-slate-700 lg:text-[17px]">{t("subtitle")}</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700 lg:text-[15px]">{t("hero.lead")}</p>
          <ul className="mt-3 space-y-1.5 text-left">
            {(["p1", "p2", "p3"] as const).map((k) => (
              <li key={k} className="flex items-start gap-3 text-[13.5px] leading-snug font-medium text-slate-800 lg:text-[14.5px]">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-accent-strong">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {t(`hero.${k}`)}
              </li>
            ))}
          </ul>
          {/* The industry pages, from ERP_SUPPORTS in _data/products.ts (the Products popup uses the same list) */}
          <nav aria-label={tn("erpSupports")} className="mt-3 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {ERP_SUPPORTS.map((x) => (
              <Link
                key={x.key}
                href={x.href}
                className="inline-flex items-center gap-1 rounded-full bg-[#047857] px-3.5 py-1.5 text-xs lg:text-[13px] font-semibold text-white transition-colors hover:bg-[#065f46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                {tn(x.key)}
                <ArrowRight className="size-3" aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-3 lg:justify-start">
            <DemoButton product="Manufacturing ERP" />
            {/* Film 4 ("The Customer Audit"). Films 1, 2 and 3 stay in tours.ts and public/videos, without a button. */}
            <TourButton title={`${routeFor("precision").name} Tour 4`} />
          </div>
        </div>
        {/* Our own picture: a CNC machining centre with the record of one customer order around it (erp-hero-visual.tsx) */}
        <div className="mx-auto aspect-[680/412] w-full max-w-xl lg:max-w-none">
          <ErpHeroVisual />
        </div>
      </div>
      <ErpPassport />
    </HeroBand>
  );
}
