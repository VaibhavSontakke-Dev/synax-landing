import { useTranslations } from "next-intl";
import { BadgeIndianRupee, BellRing, BookCheck, FileBarChart, ListChecks, ShieldCheck, Sparkles, UserCheck, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Block } from "../../site-page";

/** Also in the ERP: nine things seen in the portal (December 2026) that the sections above do not cover. */
const ITEMS: LucideIcon[] = [FileBarChart, Wrench, BadgeIndianRupee, ListChecks, BellRing, Sparkles, ShieldCheck, UserCheck, BookCheck];

export function ErpMore() {
  const t = useTranslations("ProductPage.precision.more");
  return (
    <Block id="more" tag={t("tag")} title={t("title")} lead={t("lead")} tone="white">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((Icon, i) => (
          <li key={i} className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <span className="flex size-11 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t(`m${i + 1}.title`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`m${i + 1}.copy`)}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
