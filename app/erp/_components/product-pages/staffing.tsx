import { useTranslations } from "next-intl";
import { ClipboardCheck, LayoutDashboard, RefreshCw, ShieldCheck, Timer, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { industryHref } from "../../_data/industries";
import { Check } from "lucide-react";
import { routeFor } from "../../_data/products";
import { Block } from "../site-page";
import { DemoButton, TourButton } from "../demo-buttons";
import { SectionTag } from "../section-tag";
import { StaffingHeroVisual } from "./people-hero-visuals";
import { BuiltFor, HeroBand, ModuleDirectory, ProductTail, faqItems, relatedProduct } from "./shared";

/**
 * Staffing & Resource Management — copy left, our own hero picture right, a narrowing hiring funnel and two sides.
 * The words come from messages/*.json ("ProductPage.staffing"); the arrays keep icons, widths and keys.
 */

const STAGE_WIDTHS = ["100%", "88%", "76%", "64%", "52%", "40%"];

// The portal's Staffing menu after deployment: Performance & Risk, Replacements, Work Logs, Timesheets, Invoices and
// Payments, and the Dashboard, Reports and Audit Trail (seen 2 December 2026).
const AFTER: { icon: LucideIcon }[] = [{ icon: Users }, { icon: RefreshCw }, { icon: Timer }, { icon: LayoutDashboard }];

export function StaffingPage() {
  const t = useTranslations("ProductPage.staffing");
  const tf = useTranslations("ProductPage.staffing.faq");
  const ts = useTranslations("Solutions");
  return (
    <main>
      {/* Hero: copy on the left, our own picture on the right */}
      <HeroBand productKey="staffing" compact>
        <div className="grid items-center gap-12 lg:items-start lg:grid-cols-2 lg:gap-14">
          {/* Copy: eyebrow, headline in two lines, a one-line promise, three points, both buttons and a note on the AI */}
          <div className="max-w-xl">
            <SectionTag lines="start">{t("eyebrow")}</SectionTag>
            <h1 id="product-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-3xl lg:text-[2.1rem]">
              {t("hero.titleHead")}
              <span className="block text-accent-strong">{t("hero.titleTail")}</span>
            </h1>
            <p className="mt-2 text-[15px] font-semibold text-slate-700">{t("subtitle")}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">{t("hero.lead")}</p>
            <ul className="mt-4 space-y-2">
              {(["p1", "p2", "p3"] as const).map((k) => (
                <li key={k} className="flex items-start gap-3 text-[13.5px] leading-snug font-medium text-slate-800">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-accent-strong">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t(`hero.${k}`)}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
              <DemoButton product="Staffing & Resource Management" />
              <TourButton title={`${routeFor("staffing").name} Tour`} />
            </div>
          </div>
          {/* Our own picture: a candidate in the ring of hiring stages, with the process around it (people-hero-visuals.tsx) */}
          <div className="mx-auto aspect-[680/470] w-full max-w-xl lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
            <StaffingHeroVisual />
          </div>
        </div>
      </HeroBand>

      {/* Funnel */}
      <Block
        id="pipeline"
        tag={t("pipeline.tag")}
        title={t("pipeline.title")}
        lead={t("pipeline.lead")}
      >
        <ol className="mx-auto max-w-4xl space-y-3">
          {STAGE_WIDTHS.map((width, i) => (
            <li key={i} className="grid items-center gap-2 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-5">
              <div
                className="flex items-center gap-3 rounded-xl border border-orange-200 px-4 py-3"
                style={{ width, backgroundColor: `rgba(249, 115, 22, ${0.16 - i * 0.02})` }}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-solid text-[11px] font-semibold text-white">{i + 1}</span>
                <p className="text-sm font-bold text-slate-900">{t(`pipeline.s${i + 1}.title`)}</p>
              </div>
              <p className="text-[13px] leading-relaxed text-slate-600">{t(`pipeline.s${i + 1}.copy`)}</p>
            </li>
          ))}
        </ol>
      </Block>

      {/* After day one */}
      <Block id="after" tag={t("after.tag")} title={t("after.title")} lead={t("after.lead")} tone="white">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {AFTER.map((a, i) => {
            const Icon = a.icon;
            return (
              <li key={i} className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm">
                <span className="flex size-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">{t(`after.a${i + 1}.title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`after.a${i + 1}.copy`)}</p>
              </li>
            );
          })}
        </ul>
      </Block>

      {/* Two sides */}
      <Block
        id="sides"
        tag={t("sides.tag")}
        title={t("sides.title")}
        lead={t("sides.lead")}
      >
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm">
            <span className="flex size-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
              <ClipboardCheck className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("sides.customerTitle")}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t("sides.customerCopy")}</p>
          </div>
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm">
            <span className="flex size-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("sides.candidateTitle")}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t("sides.candidateCopy")}</p>
          </div>
        </div>
      </Block>

      <ModuleDirectory productKey="staffing" />
      <BuiltFor productKey="staffing" slugs={["it-services-staffing"]} />

      <ProductTail
        productKey="staffing"
        related={[
          relatedProduct("hrms", t("related.hrms")),
          relatedProduct("precision", t("related.precision")),
          { label: ts("workforce.title"), note: ts("workforce.short"), href: industryHref("plant-workforce-hcm") },
        ]}
        faq={faqItems(["Is Synax free for small manufacturers?", "How long does onboarding take?"], [
          { q: tf("q1"), a: tf("a1") },
          { q: tf("q2"), a: tf("a2") },
        ])}
      />
    </main>
  );
}
