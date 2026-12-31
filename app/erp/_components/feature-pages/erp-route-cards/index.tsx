import { useTranslations } from "next-intl";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { CtaBand } from "../../site-page";
import { Section } from "../erp-sales/section";
import { NextLinks } from "../shared/next-links";
import { Flow } from "./flow";
import { JobHero } from "./hero";
import { OperatorScreen } from "./operator-screen";
import { Problems } from "./problems";
import { RouteSheet } from "./route-sheet";
import { RushJob } from "./rush-job";
import { Visibility } from "./visibility";

const SECTIONS = ["problems", "flow", "card", "machine", "rush", "features", "visibility"] as const;
type Group = { name: string; items: { title: string; copy: string }[] };

/**
 * Manufacturing ERP → Route cards (/products/manufacturing-erp/route-cards). Its own layout, not the shared feature
 * template. Every feature shown was seen in the ERP (December 2026). Words: "FeaturePage.routeCards".
 */
export function RouteCardsPage() {
  const t = useTranslations("FeaturePage.routeCards");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
  const next = [`${erp}#shop-floor`, `${erp}#quality`, `${erp}/sales-purchase-stores`];
  const head = (key: "problems" | "flow" | "card" | "features" | "visibility") => ({ id: key, tag: t(`${key}.tag`), title: t(`${key}.title`), lead: t(`${key}.lead`) });

  return (
    <main>
      <JobHero />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Section {...head("problems")}>
        <Problems />
      </Section>
      <Section {...head("flow")} pale>
        <Flow />
      </Section>
      <Section {...head("card")}>
        <RouteSheet />
      </Section>
      <Section id="machine" tag={t("terminal.tag")} title={t("terminal.title")} lead={t("terminal.lead")} pale>
        <OperatorScreen />
      </Section>
      <Section id="rush" tag={t("rush.tag")} title={t("rush.title")} lead={t("rush.lead")}>
        <div className="max-w-3xl">
          <RushJob />
        </div>
      </Section>

      <Section {...head("features")} pale>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {(t.raw("features.groups") as Group[]).map((g) => (
            <div key={g.name} className="border-t-4 border-[#0f1b33] pt-4">
              <h3 className="text-lg font-extrabold text-slate-900">{g.name}</h3>
              <dl className="mt-3 space-y-4">
                {g.items.map((x) => (
                  <div key={x.title}>
                    <dt className="text-sm font-bold text-brand">{x.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600">{x.copy}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section {...head("visibility")}>
        <Visibility />
      </Section>

      <Section id="next" tag={t("next.tag")} title={t("next.title")} lead={t("next.lead")} pale>
        <NextLinks items={next.map((href, i) => ({ href, title: t(`next.n${i + 1}.title`), copy: t(`next.n${i + 1}.copy`) }))} />
      </Section>

      <CtaBand tone="light" product={name} title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
