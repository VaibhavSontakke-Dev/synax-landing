import { useTranslations } from "next-intl";
import { ArrowRight, BookOpen, Layers, Receipt, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { industryHref } from "../../../_data/industries";
import { SectionTag } from "../../section-tag";

/** Accounts and GST: what stays in Synax, what goes to Tally, and the e-invoice. */
export function TallyGst() {
  const t = useTranslations("ProductPage.precision");
  return (
    <section id="accounts" aria-labelledby="accounts-heading" className="scroll-mt-32 border-b border-sky-200 bg-sky-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
          <SectionTag>{t("accounts.tag")}</SectionTag>
          <h2 id="accounts-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t("accounts.title")}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {t("accounts.lead")}
          </p>
        </div>
        <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_1fr]">
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
              <Layers className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("accounts.inSynax.title")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("accounts.inSynax.copy")}</p>
          </div>
          <div className="hidden items-center md:flex" aria-hidden="true">
            <span className="synax-prod-dash-x h-0.5 w-10 text-orange-500" />
            <ArrowRight className="-ml-1 size-4 text-orange-500" />
          </div>
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            <span className="flex size-11 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
              <BookOpen className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("accounts.inTally.title")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("accounts.inTally.copy")}</p>
          </div>
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-emerald-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
              <Receipt className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("accounts.einv.title")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("accounts.einv.copy")}</p>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-slate-600">
          <Truck className="mr-1.5 inline size-4 text-accent" aria-hidden="true" />
          {t.rich("accounts.aerospace", {
            link: (chunks) => (
              <Link href={industryHref("aerospace-defence")} className="font-semibold text-brand hover:underline">
                {chunks}
              </Link>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
