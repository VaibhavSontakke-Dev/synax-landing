import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { INDUSTRY_PAGES, industryHref } from "../../../_data/industries";
import { Block } from "../../site-page";
import { INDUSTRY_ICON } from "../../industry-icons";

/** The industry pages this product is built for, in this order. */
const INDUSTRIES = ["precision-cnc-machining", "rubber-polymer-moulding", "aerospace-defence", "oil-gas-energy", "industrial-machinery-equipment"];

/** Built for these industries: a card per industry page. */
export function ErpIndustries() {
  const t = useTranslations("ProductPage.precision");
  const ti = useTranslations("Industries");
  return (
    <Block id="industries" tag={t("industries.tag")} title={t("industries.title")} lead={t("industries.lead")}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((id) => {
          const page = INDUSTRY_PAGES.find((p) => p.slug === id);
          if (!page) return null;
          const Icon = INDUSTRY_ICON[page.icon];
          return (
            <li key={id}>
              <Link
                href={industryHref(id)}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-900 via-blue-900/60 to-sky-200" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-brand transition-colors group-hover:border-brand-line group-hover:bg-brand-solid group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-bold text-slate-900">{ti(`${id}.name`)}</span>
                    <span className="block text-xs text-slate-500">{ti(`${id}.menu`)}</span>
                  </span>
                </div>
                <p className="mt-4 flex-1 rounded-xl border border-orange-200 bg-orange-50/70 px-3 py-2 text-[12.5px] leading-snug text-slate-700">
                  {t("industries.fixes", { title: ti(`${id}.ch1.title`) })}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  {t("industries.cta")}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}
