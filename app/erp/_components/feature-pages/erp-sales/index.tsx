import { useTranslations } from "next-intl";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { NextLinks } from "../shared/next-links";
import { SpotlightHero } from "../shared/spotlight-hero";
import { HandOffs } from "./hand-offs";
import { MondayCalls } from "./monday-calls";
import { OrderStory } from "./order-story";
import { PaperDesk } from "./paper-desk";

const SECTIONS = ["calls", "papers", "desks", "next"] as const;

/**
 * Manufacturing ERP → Sales, purchase & stores (/products/manufacturing-erp/sales-purchase-stores). It has its own
 * layout, not the shared feature template: one order to carry through, the calls an owner gets, and who does what.
 * Words: "FeaturePage.sales".
 */
export function SalesPage() {
  const t = useTranslations("FeaturePage.sales");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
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
        <OrderStory />
      </SpotlightHero>
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block id="calls" tag={t("calls.tag")} title={t("calls.title")} lead={t("calls.lead")} tone="white">
        <div className="mx-auto max-w-5xl">
          <MondayCalls />
        </div>
      </Block>

      <Block id="papers" tag={t("papers.tag")} title={t("papers.title")} lead={t("papers.lead")}>
        <div className="mx-auto max-w-5xl">
          <PaperDesk />
        </div>
      </Block>

      <Block id="desks" tag={t("desks.tag")} title={t("desks.title")} lead={t("desks.lead")} tone="white">
        <div className="mx-auto max-w-4xl">
          <HandOffs />
        </div>
      </Block>

      <Block id="next" tag={t("next.tag")} title={t("next.title")} lead={t("next.lead")}>
        <NextLinks items={["route-cards", "customer-material", "gst-tally"].map((sub, i) => ({ href: `${erp}/${sub}`, title: t(`next.n${i + 1}.title`), copy: t(`next.n${i + 1}.copy`) }))} />
      </Block>

      <CtaBand tone="light" product={name} title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
