import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { Capabilities } from "../erp-customer-material/capabilities";
import { Flow } from "../erp-customer-material/flow";
import { Problems } from "../erp-customer-material/problems";
import { NextLinks } from "../shared/next-links";
import { BatchCalculator } from "./batch-calculator";
import { RubberHero } from "./hero";
import { BatchRecord } from "./record";
import { WeighScreen } from "./weigh-screen";

const ROOT = "FeaturePage.rubber";
const SECTIONS = ["problems", "flow", "record", "capabilities", "try", "industries"] as const;
type Pair = { title: string; copy: string };

/**
 * Manufacturing ERP → Rubber compounds (/products/manufacturing-erp/rubber-compounds). Its own layout, not the shared
 * feature template. Features were read from the ERP's screens and code (December 2026). Words: "FeaturePage.rubber".
 */
export function RubberPage() {
  const t = useTranslations("FeaturePage.rubber");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
  const next = [`${erp}/quality-audit`, `${erp}/sales-purchase-stores`, `${erp}/rubber-manufacturing`];
  const head = (key: (typeof SECTIONS)[number]) => ({ id: key, tag: t(`sections.${key}.tag`), title: t(`sections.${key}.title`), lead: t(`sections.${key}.lead`), align: "start" as const });

  return (
    <main>
      <RubberHero />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block {...head("problems")} tone="white">
        <Problems root={ROOT} />
      </Block>
      <Block {...head("flow")}>
        <Flow root={ROOT} />
      </Block>
      <Block {...head("record")} tone="white">
        <BatchRecord />
      </Block>
      <Block {...head("capabilities")}>
        <Capabilities root={ROOT} />
      </Block>
      <Block {...head("try")} tone="white">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <WeighScreen />
          <BatchCalculator />
        </div>
      </Block>

      <Block {...head("industries")}>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {(t.raw("industries.items") as Pair[]).map((x) => (
            <div key={x.title} className="border-t border-slate-300 py-4">
              <dt className="text-base font-extrabold text-slate-900">{x.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">{x.copy}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block id="value" tag={t("value.tag")} title={t("value.title")} lead={t("value.lead")} align="start" tone="white">
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs font-bold text-slate-500 uppercase">
              <tr>
                {(t.raw("value.cols") as string[]).map((c) => (
                  <th key={c} scope="col" className="px-4 py-3">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(t.raw("value.rows") as string[][]).map(([role, question, answer]) => (
                <tr key={role} className="border-t border-slate-200 align-top">
                  <th scope="row" className="px-4 py-3 font-extrabold text-slate-900">{role}</th>
                  <td className="px-4 py-3 text-slate-600">{question}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{answer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block id="why" tag={t("why.tag")} title={t("why.title")} lead={t("why.lead")} align="start">
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-[#2b3a57] sm:grid-cols-3">
          {(t.raw("why.items") as Pair[]).map((x) => (
            <li key={x.title} className="bg-[#111a2b] p-6">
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
