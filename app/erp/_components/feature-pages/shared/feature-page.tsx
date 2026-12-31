import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { hrefFor, type ProductKey } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { ModuleCards } from "./module-cards";
import { NextLinks } from "./next-links";
import { ProblemSwitcher } from "./problem-switcher";
import { SpotlightHero } from "./spotlight-hero";
import { StepStrip } from "./step-strip";

const SECTIONS = ["problems", "flow", "inside", "next"] as const;

/**
 * The layout of every feature page: hero, the owner's questions, how it works, what is inside, what comes next,
 * demo. A feature supplies its words ("FeaturePage.<key>", same keys for all), its OWN hero picture (no two pages
 * share one), its sample screens, something to try and its icons.
 */
export function FeaturePage({
  featureKey,
  product,
  hero,
  overview,
  views,
  tryIt,
  moduleIcons,
  nextHrefs,
}: {
  featureKey: string;
  product: ProductKey;
  /** The picture under the headline, different on every page. */
  hero: React.ReactNode;
  /** An extra section of its own (with its Block), straight after the jump bar. */
  overview?: React.ReactNode;
  views: React.ReactNode[];
  /** Left out when there is no real ERP action to try. */
  tryIt?: React.ReactNode;
  moduleIcons: LucideIcon[];
  nextHrefs: string[];
}) {
  const namespace = `FeaturePage.${featureKey}`;
  const t = useTranslations(namespace);
  const ts = useTranslations("ProductShared");
  const tp = useTranslations("Products");
  const name = tp(`${product}.name`);
  return (
    <main>
      <SpotlightHero
        crumbs={[{ label: ts("breadcrumbProducts"), href: "/products" }, { label: name, href: hrefFor(product) }, { label: t("name") }]}
        eyebrow={t("eyebrow")}
        titleHead={t("titleHead")}
        titleTail={t("titleTail")}
        lead={t("lead")}
        product={name}
      >
        {hero}
      </SpotlightHero>
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      {overview}

      <Block id="problems" tag={t("problems.tag")} title={t("problems.title")} lead={t("problems.lead")} tone="white">
        <ProblemSwitcher namespace={namespace} views={views} />
      </Block>

      <Block id="flow" tag={t("flow.tag")} title={t("flow.title")} lead={t("flow.lead")}>
        <StepStrip label={t("flow.label")} steps={[1, 2, 3, 4, 5, 6].map((n) => ({ title: t(`flow.s${n}.title`), copy: t(`flow.s${n}.copy`) }))} />
        {tryIt && <div className="mx-auto mt-5 max-w-5xl">{tryIt}</div>}
      </Block>

      <Block id="inside" tag={t("inside.tag")} title={t("inside.title")} lead={t("inside.lead")} tone="white">
        <ModuleCards
          items={moduleIcons.map((Icon, i) => ({
            Icon,
            title: t(`inside.m${i + 1}.title`),
            copy: t(`inside.m${i + 1}.copy`),
            fields: [t(`inside.m${i + 1}.c1`), t(`inside.m${i + 1}.c2`), t(`inside.m${i + 1}.c3`)],
          }))}
        />
      </Block>

      <Block id="next" tag={t("next.tag")} title={t("next.title")} lead={t("next.lead")}>
        <NextLinks items={nextHrefs.map((href, i) => ({ href, title: t(`next.n${i + 1}.title`), copy: t(`next.n${i + 1}.copy`) }))} />
      </Block>

      <CtaBand tone="light" product={name} title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
