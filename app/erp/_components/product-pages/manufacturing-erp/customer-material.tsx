import { useTranslations } from "next-intl";
import { ArrowRight, BookOpen, Check, Eye, FileText, Scale, Settings2, Trash2, Undo2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Block } from "../../site-page";

const LEDGER: { icon: LucideIcon }[] = [{ icon: BookOpen }, { icon: Settings2 }, { icon: Check }, { icon: Undo2 }, { icon: Trash2 }];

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
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {LEDGER.map((l, i) => {
          const Icon = l.icon;
          return (
            <li key={i} className="relative flex flex-col rounded-2xl border border-t-4 border-slate-200 border-t-emerald-600 bg-surface p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">{t("material.step", { n: i + 1 })}</span>
              </div>
              <h3 className="mt-3 text-[15px] font-bold text-slate-900">{t(`material.l${i + 1}.title`)}</h3>
              <p className="mt-1 text-[13px] leading-snug text-slate-600">{t(`material.l${i + 1}.copy`)}</p>
              {i < LEDGER.length - 1 ? <ArrowRight className="absolute top-1/2 -right-3.5 z-10 hidden size-4 -translate-y-1/2 text-slate-400 lg:block" aria-hidden="true" /> : null}
            </li>
          );
        })}
      </ol>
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
