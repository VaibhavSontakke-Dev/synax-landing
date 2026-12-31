import { ArrowRight, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { JumpBar } from "../../jump-bar";
import { CtaBand } from "../../site-page";
import { Desks } from "./desks";
import { Flow } from "./flow";
import { SalesHero } from "./hero";
import { Problems } from "./problems";
import { Reports } from "./reports";
import { Section } from "./section";

const SECTIONS = ["problems", "flow", "desks", "reports", "faq"] as const;
const NEXT = ["route-cards", "customer-material", "gst-tally"];

/**
 * Manufacturing ERP → Sales, purchase & stores (/products/manufacturing-erp/sales-purchase-stores). Its own layout, not
 * the shared feature template. Every feature shown was seen in the ERP (December 2026). Words: "FeaturePage.sales".
 */
export function SalesPage() {
  const t = useTranslations("FeaturePage.sales");
  const name = useTranslations("Products")("precision.name");

  return (
    <main>
      <SalesHero />
      <JumpBar items={SECTIONS.map((id) => ({ id, label: t(`jump.${id}`) }))} />

      <Section id="problems" tag={t("problems.tag")} title={t("problems.title")} lead={t("problems.lead")}>
        <Problems />
      </Section>
      <Section id="flow" tag={t("flow.tag")} title={t("flow.title")} lead={t("flow.lead")} pale>
        <Flow />
      </Section>
      <Section id="desks" tag={t("desks.tag")} title={t("desks.title")} lead={t("desks.lead")}>
        <Desks />
      </Section>
      <Section id="reports" tag={t("reports.tag")} title={t("reports.title")} lead={t("reports.lead")} pale>
        <Reports />
      </Section>

      <Section id="faq" tag={t("faq.tag")} title={t("faq.title")} pale>
        <div className="max-w-3xl space-y-2">
          {(t.raw("faq.items") as { q: string; a: string }[]).map((x) => (
            <details key={x.q} className="group rounded-xl border border-slate-200 bg-surface p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-bold text-slate-900">
                {x.q}
                <Plus className="size-4 shrink-0 text-brand transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{x.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-xs font-bold text-slate-500 uppercase">{t("next.title")}</p>
        <ul className="mt-3 flex flex-wrap gap-3">
          {NEXT.map((sub, i) => (
            <li key={sub}>
              <Link href={`${hrefFor("precision")}/${sub}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface px-4 py-2 text-sm font-bold text-brand hover:border-orange-300">
                {(t.raw("next.items") as string[])[i]} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand tone="light" product={name} title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
