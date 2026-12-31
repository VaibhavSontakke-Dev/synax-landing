import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { Capabilities } from "../erp-customer-material/capabilities";
import { Flow } from "../erp-customer-material/flow";
import { Problems } from "../erp-customer-material/problems";
import { Screen } from "../erp-sales/table";
import { NextLinks } from "../shared/next-links";
import { GstHero } from "./hero";
import { InvoiceCheck } from "./invoice-check";
import { Vouchers } from "./vouchers";

const ROOT = "FeaturePage.gstTally";
const SECTIONS = ["problems", "flow", "case", "capabilities", "finance", "industries"] as const;
type Table = { title: string; cols: string[]; rows: string[][] };
type Pair = { title: string; copy: string };

/**
 * Manufacturing ERP → GST & Tally (/products/manufacturing-erp/gst-tally). Its own layout, not the shared feature
 * template. Features were read from the ERP's screens and code (December 2026). Words: "FeaturePage.gstTally".
 */
export function GstTallyPage() {
  const t = useTranslations("FeaturePage.gstTally");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
  const next = [`${erp}/sales-purchase-stores`, `${erp}/customer-material`, `${erp}#accounts`];
  const head = (key: (typeof SECTIONS)[number]) => ({ id: key, tag: t(`${key}.tag`), title: t(`${key}.title`), lead: t(`${key}.lead`), align: "start" as const });

  return (
    <main>
      <GstHero />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block {...head("problems")} tone="white">
        <Problems root={ROOT} />
      </Block>
      <Block {...head("flow")}>
        <Flow root={ROOT} />
      </Block>
      <Block {...head("case")} tone="white">
        <Vouchers />
      </Block>
      <Block {...head("capabilities")}>
        <Capabilities root={ROOT} />
        <div className="mt-8 max-w-3xl">
          <InvoiceCheck />
        </div>
      </Block>

      <Block {...head("finance")} tone="white">
        <div className="grid items-start gap-5 lg:grid-cols-2">
          {(t.raw("finance.tables") as Table[]).map((x) => (
            <Screen key={x.title} title={x.title} sample={t("sample")} cols={x.cols} rows={x.rows} />
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {(t.raw("finance.split") as { title: string; items: string[] }[]).map((x) => (
            <div key={x.title} className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-base font-extrabold text-slate-900">{x.title}</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-600">
                {x.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
