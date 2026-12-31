import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { Block, CtaBand } from "../../site-page";
import { Screen } from "../erp-sales/table";
import { NextLinks } from "../shared/next-links";
import { Connect } from "./connect";
import { Floor } from "./floor";
import { Flow } from "./flow";
import { ControlRoom } from "./hero";
import { OeeCheck } from "./oee-check";
import { Problems } from "./problems";

const SECTIONS = ["problems", "flow", "connect", "floor", "losses", "capabilities", "industries"] as const;
type Table = { title: string; cols: string[]; rows: string[][] };
type Capability = { name: string; does: string; problem: string; manager: string; owner: string };
type Pair = { title: string; copy: string };

/**
 * Manufacturing ERP → Machine monitoring (/products/manufacturing-erp/machine-monitoring). Its own layout, not the shared
 * feature template. Features were read from the ERP's screens and code (December 2026). Words: "FeaturePage.machines".
 */
export function MachinesPage() {
  const t = useTranslations("FeaturePage.machines");
  const name = useTranslations("Products")("precision.name");
  const erp = hrefFor("precision");
  const next = [`${erp}/route-cards`, `${erp}#quality`, `${erp}#more`];
  const head = (key: (typeof SECTIONS)[number]) => ({ id: key, tag: t(`${key}.tag`), title: t(`${key}.title`), lead: t(`${key}.lead`), align: "start" as const });

  return (
    <main>
      <ControlRoom />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Block {...head("problems")} tone="white">
        <Problems />
      </Block>
      <Block {...head("flow")}>
        <Flow />
      </Block>
      <Block {...head("connect")} tone="white">
        <Connect />
      </Block>
      <Block {...head("floor")}>
        <Floor />
      </Block>

      <Block {...head("losses")} tone="white">
        <div className="grid items-start gap-5 lg:grid-cols-2">
          {(t.raw("losses.tables") as Table[]).map((x) => (
            <Screen key={x.title} title={x.title} sample={t("sample")} cols={x.cols} rows={x.rows} />
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">{t("losses.note")}</p>
        <div className="mt-6 max-w-3xl">
          <OeeCheck />
        </div>
      </Block>

      <Block {...head("capabilities")}>
        <div className="border-t border-slate-200">
          {(t.raw("capabilities.groups") as Capability[]).map((g) => (
            <div key={g.name} className="grid gap-4 border-b border-slate-200 py-6 lg:grid-cols-[9rem_minmax(0,1fr)]">
              <h3 className="text-2xl font-extrabold text-accent-strong">{g.name}</h3>
              <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(["does", "problem", "manager", "owner"] as const).map((k) => (
                  <div key={k}>
                    <dt className="text-xs font-bold text-slate-500 uppercase">{t(`capabilities.parts.${k}`)}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-slate-700">{g[k]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Block>

      <Block {...head("industries")} tone="white">
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {(t.raw("industries.items") as { name: string; situation: string; look: string }[]).map((x) => (
            <li key={x.name} className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-lg font-extrabold text-slate-900">{x.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{x.situation}</p>
              <p className="mt-2 text-sm leading-relaxed font-semibold text-slate-900">{x.look}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="why" tag={t("why.tag")} title={t("why.title")} lead={t("why.lead")} align="start">
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-[#2b3a57] sm:grid-cols-2 lg:grid-cols-3">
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
