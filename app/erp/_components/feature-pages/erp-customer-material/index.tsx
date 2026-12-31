import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { Screen } from "../erp-sales/table";
import { NextLinks } from "../shared/next-links";
import { Capabilities } from "./capabilities";
import { Flow } from "./flow";
import { Follow } from "./follow";
import { MaterialHero } from "./hero";
import { PortalLink } from "./portal";
import { Problems } from "./problems";

const SECTIONS = ["problems", "flow", "follow", "capabilities", "management", "industries"] as const;
type Table = { title: string; cols: string[]; rows: string[][] };
type Pair = { title: string; copy: string };

/**
 * Manufacturing ERP → Customer material (/products/manufacturing-erp/customer-material). Its own layout, not the shared
 * feature template. Features were read from the ERP's screens and code (December 2026). Words: "FeaturePage.customerMaterial".
 */
export function CustomerMaterialPage() {
  const t = useTranslations("FeaturePage.customerMaterial");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
  const next = [`${erp}/sales-purchase-stores`, `${erp}/route-cards`, `${erp}#accounts`];
  const head = (key: (typeof SECTIONS)[number]) => ({ id: key, tag: t(`${key}.tag`), title: t(`${key}.title`), lead: t(`${key}.lead`), align: "start" as const });

  return (
    <main>
      <MaterialHero />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block {...head("problems")} tone="white">
        <Problems />
      </Block>
      <Block {...head("flow")}>
        <Flow />
      </Block>
      <Block {...head("follow")} tone="white">
        <Follow />
      </Block>
      <Block {...head("capabilities")}>
        <Capabilities />
      </Block>

      <Block {...head("management")} tone="white">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]">
          <div className="min-w-0 space-y-5">
            {(t.raw("management.tables") as Table[]).map((x) => (
              <Screen key={x.title} title={x.title} sample={t("sample")} cols={x.cols} rows={x.rows} />
            ))}
          </div>
          <PortalLink />
        </div>
        <p className="mt-4 text-sm text-slate-600">{t("management.itc")}</p>
        <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {(t.raw("management.values") as Pair[]).map((x) => (
            <li key={x.title} className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-base font-extrabold text-slate-900">{x.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{x.copy}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block {...head("industries")}>
        <dl className="divide-y divide-slate-200 border-y border-slate-200">
          {(t.raw("industries.items") as Pair[]).map((x) => (
            <div key={x.title} className="grid gap-1 py-4 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
              <dt className="text-base font-extrabold text-slate-900">{x.title}</dt>
              <dd className="text-sm leading-relaxed text-slate-600">{x.copy}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block id="why" tag={t("why.tag")} title={t("why.title")} lead={t("why.lead")} align="start" tone="white">
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-[#2b3a57] sm:grid-cols-3">
          {(t.raw("why.items") as Pair[]).map((x) => (
            <li key={x.title} className="bg-[#0f1b33] p-6">
              <h3 className="text-base font-extrabold text-white">{x.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{x.copy}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 mb-3 text-xs font-bold text-slate-500 uppercase">{t("next.title")}</p>
        <NextLinks items={next.map((href, i) => ({ href, title: t(`next.n${i + 1}.title`), copy: t(`next.n${i + 1}.copy`) }))} />
      </Block>

      <CtaBand tone="light" product={name} title={t("cta.title")} text={t("cta.text")} />
      <p className="pb-6 text-center">
        <Link href="/contact" className="text-sm font-bold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-orange-500">
          {t("cta.expert")} →
        </Link>
      </p>
    </main>
  );
}
