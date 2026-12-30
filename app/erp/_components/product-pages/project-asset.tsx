import Link from "next/link";
import { useTranslations } from "next-intl";
import { BarChart3, Check, FileText, History, IndianRupee, ListChecks, Search, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DemoButton, TourButton } from "../demo-buttons";
import { SectionTag } from "../section-tag";
import { Block } from "../site-page";
import { JumpBar } from "../jump-bar";
import { QuestionRows } from "./question-rows";
import { ProjectFlow } from "./project-flow";
import { AssetHeroVisual, ProjectHeroVisual } from "./project-asset-visuals";
import { HeroBand, ProductTail, faqItems, relatedProduct } from "./shared";
import { hrefFor, routeFor, type ProductKey } from "../../_data/products";

/**
 * Project Management and Asset Management: copy left and our own drawing right, the flow in four steps, what you see,
 * then the shared closing sections. Both say only what the portal's Projects and Assets screens show (seen 25 December
 * 2026). Both have an overview film. No AI block until AI in these two is confirmed. Words: "ProductPage.<key>".
 */

const PAGES: Record<"projects" | "assets", { demo: string; Visual: () => React.ReactElement; icons: LucideIcon[]; related: ProductKey[]; faqs: number }> = {
  projects: { demo: "Project Management", Visual: ProjectHeroVisual, icons: [BarChart3, IndianRupee, TriangleAlert, FileText], related: ["hrms", "staffing", "assets"], faqs: 4 },
  assets: { demo: "Asset Management", Visual: AssetHeroVisual, icons: [BarChart3, ListChecks, History, Search], related: ["projects", "hrms", "precision"], faqs: 6 },
};

/**
 * Per product: `steps` is the feature page behind each of the four steps, `asks` the one that answers each buyer question,
 * `pages` every feature page (its "FeaturePage" key and path), shown as buttons under the steps.
 */
const EXTRA: Record<"projects" | "assets", { steps: string[]; asks: string[]; pages: [string, string][] }> = {
  projects: {
    steps: ["setup", "billing-terms", "team-hours", "project-billing"],
    asks: ["analytics", "project-billing", "signals", "contract-schedule"],
    pages: [["costMargin", "cost-margin"], ["teamHours", "team-hours"], ["projectBilling", "project-billing"], ["projectAnalytics", "analytics"], ["projectSignals", "signals"], ["projectSetup", "setup"], ["projectContract", "contract-schedule"], ["projectTerms", "billing-terms"], ["projectLeads", "leads-meetings"]],
  },
  assets: {
    steps: ["register", "warranty", "assignment", "returns"],
    asks: ["register", "assignment", "warranty", "history"],
    pages: [["assetRegister", "register"], ["assetDetails", "asset-details"], ["assetWarranty", "warranty"], ["assetAssign", "assignment"], ["assetReturns", "returns"], ["assetHistory", "history"], ["assetMaintenance", "maintenance"]],
  },
};
const SECTIONS = ["problems", "flow", "see"] as const;

function ProjectOrAssetPage({ productKey }: { productKey: "projects" | "assets" }) {
  const t = useTranslations(`ProductPage.${productKey}`);
  const tf = useTranslations("FeaturePage");
  const { demo, Visual, icons, related, faqs } = PAGES[productKey];
  const { steps, asks, pages } = EXTRA[productKey];
  const moments = asks.map((sub, i) => ({ id: `m${i + 1}`, href: `${hrefFor(productKey)}/${sub}` }));
  return (
    <main>
      <HeroBand productKey={productKey} compact>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-xl">
            <SectionTag lines="start">{t("hero.eyebrow")}</SectionTag>
            <h1 id="product-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-3xl lg:text-[2.1rem]">
              {t("hero.titleHead")}
              <span className="block text-accent-strong">{t("hero.titleTail")}</span>
            </h1>
            <p className="mt-2 text-[15px] font-semibold text-slate-700">{t("hero.subtitle")}</p>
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
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
              <DemoButton product={demo} />
              <TourButton title={`${routeFor(productKey).name} Tour`} />
            </div>
          </div>
          <div className="mx-auto aspect-[680/470] w-full max-w-xl lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
            <Visual />
          </div>
        </div>
      </HeroBand>

      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block id="problems" tag={t("problems.tag")} title={t("problems.title")} lead={t("problems.lead")} tone="white">
        <QuestionRows namespace={`ProductPage.${productKey}.problems`} moments={moments} product={demo} />
      </Block>

      <Block id="flow" tag={t("flow.tag")} title={t("flow.title")} lead={t("flow.lead")}>
        <ProjectFlow productKey={productKey} steps={steps} />
        <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          {pages.map(([key, sub]) => (
            <li key={sub}>
              <Link href={`${hrefFor(productKey)}/${sub}`} className="inline-block rounded-full border border-slate-200 bg-surface px-3.5 py-1.5 text-xs font-semibold text-brand shadow-sm transition-colors hover:border-orange-300 hover:bg-orange-50">
                {tf(`${key}.more`)} →
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="see" tag={t("see.tag")} title={t("see.title")} lead={t("see.lead")} tone="white">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {icons.map((Icon, i) => (
            <li key={i} className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{t(`see.a${i + 1}.title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`see.a${i + 1}.copy`)}</p>
            </li>
          ))}
        </ul>
      </Block>

      <ProductTail
        productKey={productKey}
        bare
        related={related.map((k) => relatedProduct(k, t(`related.${k}`)))}
        faq={faqItems([], Array.from({ length: faqs }, (_, i) => ({ q: t(`faq.q${i + 1}`), a: t(`faq.a${i + 1}`) })))}
      />
    </main>
  );
}

export function ProjectManagementPage() {
  return <ProjectOrAssetPage productKey="projects" />;
}

export function AssetManagementPage() {
  return <ProjectOrAssetPage productKey="assets" />;
}
