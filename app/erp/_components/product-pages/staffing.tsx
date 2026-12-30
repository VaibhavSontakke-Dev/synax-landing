import Link from "next/link";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { industryHref } from "../../_data/industries";
import { hrefFor, routeFor } from "../../_data/products";
import { Block } from "../site-page";
import { JumpBar } from "../jump-bar";
import { QuestionRows } from "./question-rows";
import { StaffingAfter } from "./staffing-after";
import { DemoButton, TourButton } from "../demo-buttons";
import { SectionTag } from "../section-tag";
import { StaffingHeroVisual } from "./people-hero-visuals";
import { StaffingPipeline } from "./staffing-pipeline";
import { HeroBand, ProductTail, faqItems, relatedProduct } from "./shared";

/**
 * Staffing & Resource Management — copy left, our own hero picture right, a narrowing hiring funnel and what happens after day one.
 * The words come from messages/*.json ("ProductPage.staffing"); the arrays keep icons and keys.
 */

/** The pages behind the pipeline and the placement, as buttons under the funnel. */
const PAGES = [
  ["requirements", "requirements"],
  ["candidates", "candidates"],
  ["offers", "offers-onboarding"],
  ["deployments", "deployments"],
  ["timesheets", "timesheets"],
  ["invoices", "invoices-payments"],
  ["replacements", "performance-replacements"],
  ["staffingReports", "dashboard-reports"],
  ["customersApprovals", "customers-approvals"],
] as const;

/** One hard question each; `sub` is the feature page that answers it. */
const MOMENTS = ["candidates", "offers-onboarding", "deployments", "invoices-payments"].map((sub, i) => ({ id: `m${i + 1}`, href: `${hrefFor("staffing")}/${sub}` }));
const SECTIONS = ["problems", "pipeline", "after"] as const;

export function StaffingPage() {
  const t = useTranslations("ProductPage.staffing");
  const tf = useTranslations("ProductPage.staffing.faq");
  const ts = useTranslations("Solutions");
  const tp = useTranslations("FeaturePage");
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

      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block id="problems" tag={t("problems.tag")} title={t("problems.title")} lead={t("problems.lead")} tone="white">
        <QuestionRows namespace="ProductPage.staffing.problems" moments={MOMENTS} product="Staffing & Resource Management" />
      </Block>

      {/* Funnel */}
      <Block
        id="pipeline"
        tag={t("pipeline.tag")}
        title={t("pipeline.title")}
        lead={t("pipeline.lead")}
      >
        <StaffingPipeline />
        <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          {PAGES.map(([key, sub]) => (
            <li key={sub}>
              <Link href={`${hrefFor("staffing")}/${sub}`} className="inline-block rounded-full border border-slate-200 bg-surface px-3.5 py-1.5 text-xs font-semibold text-brand shadow-sm transition-colors hover:border-orange-300 hover:bg-orange-50">
                {tp(`${key}.more`)} →
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      {/* After day one */}
      <Block id="after" tag={t("after.tag")} title={t("after.title")} lead={t("after.lead")} tone="white">
        <StaffingAfter />
      </Block>

      <ProductTail
        productKey="staffing"
        related={[
          relatedProduct("hrms", t("related.hrms")),
          relatedProduct("precision", t("related.precision")),
          { label: ts("workforce.title"), note: ts("workforce.short"), href: industryHref("plant-workforce-hcm") },
        ]}
        faq={faqItems(["How long does onboarding take?"], [
          { q: tf("q1"), a: tf("a1") },
          { q: tf("q2"), a: tf("a2") },
        ])}
      />
    </main>
  );
}
