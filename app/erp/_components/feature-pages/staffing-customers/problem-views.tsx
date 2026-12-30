import { useTranslations } from "next-intl";

/** The four sample screens behind the questions; words are "FeaturePage.customersApprovals.views". */
export function CustomerView({ index }: { index: number }) {
  const t = useTranslations("FeaturePage.customersApprovals.views");
  return (
    <figure className="min-h-[21rem] rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-5">
      <p className="mb-3 text-sm font-bold text-slate-900">{t(`h${index + 1}`)}</p>
      <ul className="space-y-2.5">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface p-3 text-sm">
            <span className="font-semibold text-slate-700">{t(`v${index + 1}.r${n}`)}</span>
            <span className="text-right font-extrabold text-slate-900">{t(`v${index + 1}.x${n}`)}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
