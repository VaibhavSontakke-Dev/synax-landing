import { useTranslations } from "next-intl";
import { JumpBar } from "../../jump-bar";
import { ErpHero } from "./hero";
import { ErpProblems } from "./problems";
import { CustomerMaterial } from "./customer-material";
import { ShopFloor } from "./shop-floor";
import { TallyGst } from "./tally-gst";
import { ErpQuality } from "./quality";
import { ErpModules } from "./modules";
import { ErpMore } from "./more";
import { ErpIndustries } from "./industries";
import { ErpClosing } from "./closing";
import { ErpClientQuotes } from "./client-quotes";
import { ErpDemoCall } from "./demo-call";

/**
 * Manufacturing ERP (/products/manufacturing-erp), one file per section, in page order. To move or drop a section, change it
 * here and in SECTIONS (the links under the hero). The words come from messages/*.json ("ProductPage.precision").
 */
const SECTIONS = ["problems", "shop-floor", "customer-material", "quality", "modules", "more", "accounts", "industries", "faq"] as const;

export function ManufacturingErpPage() {
  const t = useTranslations("ProductPage.precision");
  return (
    <main>
      <ErpHero />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />
      <ErpProblems />
      <ShopFloor />
      <CustomerMaterial />
      <ErpQuality />
      <ErpModules />
      <ErpMore />
      <ErpDemoCall />
      <TallyGst />
      <ErpIndustries />
      <ErpClientQuotes />
      <ErpClosing />
    </main>
  );
}
