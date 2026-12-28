import { useTranslations } from "next-intl";
import { Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { industryHref } from "../../../_data/industries";
import { SectionTag } from "../../section-tag";
import { TallyGstBoard } from "./tally-gst-board";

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
        <TallyGstBoard />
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
