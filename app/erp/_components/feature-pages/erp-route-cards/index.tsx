import { useTranslations } from "next-intl";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { NextLinks } from "../shared/next-links";
import { SpotlightHero } from "../shared/spotlight-hero";
import { PaperOrCard } from "./paper-or-card";
import { RushJob } from "./rush-job";
import { ShopWalk } from "./shop-walk";

const SECTIONS = ["rush", "paper", "next"] as const;

/**
 * Manufacturing ERP → Route cards (/products/manufacturing-erp/route-cards). Its own layout, not the shared feature
 * template: one job walked across the floor, a rush job to place, and paper against the card.
 * Words: "FeaturePage.routeCards".
 */
export function RouteCardsPage() {
  const t = useTranslations("FeaturePage.routeCards");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
  const next = [`${erp}#shop-floor`, `${erp}#quality`, `${erp}/sales-purchase-stores`];
  return (
    <main>
      <SpotlightHero
        crumbs={[{ label: ts("breadcrumbProducts"), href: "/products" }, { label: name, href: erp }, { label: t("name") }]}
        eyebrow={t("eyebrow")}
        titleHead={t("titleHead")}
        titleTail={t("titleTail")}
        lead={t("lead")}
        product={name}
      >
        <ShopWalk />
      </SpotlightHero>
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block id="rush" tag={t("rush.tag")} title={t("rush.title")} lead={t("rush.lead")} tone="white">
        <div className="mx-auto max-w-3xl">
          <RushJob />
        </div>
      </Block>

      <Block id="paper" tag={t("paper.tag")} title={t("paper.title")} lead={t("paper.lead")}>
        <div className="mx-auto max-w-4xl">
          <PaperOrCard />
        </div>
      </Block>

      <Block id="next" tag={t("next.tag")} title={t("next.title")} lead={t("next.lead")} tone="white">
        <NextLinks items={next.map((href, i) => ({ href, title: t(`next.n${i + 1}.title`), copy: t(`next.n${i + 1}.copy`) }))} />
      </Block>

      <CtaBand tone="light" product={name} title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
