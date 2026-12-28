import { useTranslations } from "next-intl";
import { Eye, FileText, Scale } from "lucide-react";
import { Block } from "../../site-page";
import { CustomerMaterialBoard } from "./customer-material-board";

/** Customer-supplied material: the five-step ledger and the three notes under it. */
export function CustomerMaterial() {
  const t = useTranslations("ProductPage.precision");
  return (
    <Block
      id="customer-material"
      tag={t("material.tag")}
      title={t("material.title")}
      lead={t("material.lead")}
      tone="white"
    >
      <CustomerMaterialBoard />
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {(
          [
            { n: "n1", Icon: Scale },
            { n: "n2", Icon: FileText },
            { n: "n3", Icon: Eye },
          ] as const
        ).map(({ n, Icon }) => (
          <div key={n} className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-surface text-brand">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-slate-700">
              <span className="block font-bold text-slate-900">{t(`material.${n}.title`)}</span>
              {t(`material.${n}.copy`)}
            </p>
          </div>
        ))}
      </div>
    </Block>
  );
}
