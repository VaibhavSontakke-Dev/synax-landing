import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Check } from "lucide-react";
import { hrefFor, routeFor } from "../../_data/products";
import { Block } from "../site-page";
import { JumpBar } from "../jump-bar";
import { QuestionRows } from "./question-rows";
import { DemoButton, TourButton } from "../demo-buttons";
import { SectionTag } from "../section-tag";
import { HrmsHeroVisual } from "./people-hero-visuals";
import { HrmsLifecycle } from "./hrms-lifecycle";
import { HrmsMap } from "./hrms-map";
import { HrmsSelf } from "./hrms-self";
import { HeroBand, ProductTail, faqItems, relatedProduct } from "./shared";

/**
 * HRMS — our own hero picture (an employee badge), a six-stage lifecycle, a monthly cycle and a plant/office split.
 * The words come from messages/*.json ("ProductPage.hrms"); the arrays keep icons, keys and module names.
 */


/** One hard question each; `sub` is the feature page that answers it. */
const MOMENTS = ["attendance-leave", "self-service", "payroll", "performance-exit"].map((sub, i) => ({ id: `m${i + 1}`, href: `${hrefFor("hrms")}/${sub}` }));
const SECTIONS = ["lifecycle", "map", "problems", "self-service"] as const;

export function HrmsPage() {
  const t = useTranslations("ProductPage.hrms");
  const tf = useTranslations("ProductPage.hrms.faq");
  const tfp = useTranslations("FeaturePage");
  return (
    <main>
      {/* Hero: centred copy, a panoramic team photo, and a month of attendance overlapping its bottom edge */}
      <HeroBand productKey="hrms" compact>
        <div className="lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        {/* Copy: eyebrow, headline in two lines, a one-line promise, three points and both buttons (same design as the Staffing page) */}
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <SectionTag lines="start">{t("eyebrow")}</SectionTag>
          <h1 id="product-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-3xl lg:text-[2.1rem]">
            {t("hero.titleHead")}
            <span className="block text-accent-strong">{t("hero.titleTail")}</span>
          </h1>
          <p className="mt-2 text-[15px] font-semibold text-slate-700">{t("subtitle")}</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">{t("hero.lead")}</p>
          <ul className="mt-4 space-y-2 text-left">
            {(["p1", "p2", "p3"] as const).map((k) => (
              <li key={k} className="flex items-start gap-3 text-[13.5px] leading-snug font-medium text-slate-800">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-accent-strong">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {t(`hero.${k}`)}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-3 lg:justify-start">
            <DemoButton product="HRMS" />
            <TourButton title={`${routeFor("hrms").name} Tour`} />
          </div>
        </div>
        {/* Our own picture: an employee badge with the people processes around it (people-hero-visuals.tsx) */}
        <div className="mx-auto mt-8 aspect-[680/470] w-full max-w-xl lg:mt-0 lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
          <HrmsHeroVisual />
        </div>
        </div>
      </HeroBand>

      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      {/* Lifecycle */}
      <Block
        id="lifecycle"
        tag={t("lifecycle.tag")}
        title={t("lifecycle.title")}
        lead={t("lifecycle.lead")}
        tone="white"
      >
        <HrmsLifecycle />
      </Block>

      <Block id="map" tag={t("map.tag")} title={t("map.title")} lead={t("map.lead")}>
        <HrmsMap />
      </Block>

      <Block id="problems" tag={t("problems.tag")} title={t("problems.title")} lead={t("problems.lead")} tone="white">
        <QuestionRows namespace="ProductPage.hrms.problems" moments={MOMENTS} product="HRMS" />
      </Block>

      {/* Employee self-service */}
      <Block id="self-service" tag={t("self.tag")} title={t("self.title")} lead={t("self.lead")}>
        <HrmsSelf />
        <p className="mt-5 text-center">
          <Link href={`${hrefFor("hrms")}/self-service`} className="text-sm font-semibold text-brand hover:underline">
            {tfp("selfService.more")} →
          </Link>
        </p>
      </Block>

      <ProductTail
        productKey="hrms"
        related={[
          relatedProduct("precision", t("related.precision")),
          relatedProduct("staffing", t("related.staffing")),
        ]}
        faq={faqItems([], [
          { q: tf("q1"), a: tf("a1") },
          { q: tf("q2"), a: tf("a2") },
          { q: tf("q3"), a: tf("a3") },
        ])}
      />
    </main>
  );
}
