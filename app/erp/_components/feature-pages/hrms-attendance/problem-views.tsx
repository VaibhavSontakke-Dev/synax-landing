import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

const ROW = "rounded-xl border border-slate-200 bg-surface p-3";
/** Sample counts for today, in the order of "views.k<n>". */
const TODAY = [
  [42, "text-emerald-600"],
  [3, "text-slate-600"],
  [5, "text-accent-strong"],
  [2, "text-red-700"],
] as const;
/** Sample people on leave today, in the order of "views.lv<n>". */
const ON_LEAVE = ["SP", "AM", "VN"];

/** The four sample screens behind the questions; words are "FeaturePage.attendance.views". */
export function AttendanceView({ index }: { index: number }) {
  const t = useTranslations("FeaturePage.attendance.views");
  return (
    <figure className="min-h-[21rem] rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-5">
      <p className="mb-3 text-sm font-bold text-slate-900">{t(`h${index + 1}`)}</p>

      {index === 0 ? (
        <ul className="grid grid-cols-2 gap-3">
          {TODAY.map(([count, colour], i) => (
            <li key={i} className={`${ROW} py-6 text-center`}>
              <span className={`block text-4xl font-extrabold ${colour}`}>{count}</span>
              <span className="mt-1 block text-xs font-semibold text-slate-600">{t(`k${i + 1}`)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {index === 1 ? (
        <ul className="space-y-2.5">
          {[1, 2, 3].map((n) => (
            <li key={n} className={ROW}>
              <span className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
                {t(`ot${n}`)}
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] text-emerald-700">{t("approved")}</span>
              </span>
              <span className="mt-1 block text-xs text-slate-500">{t(`otd${n}`)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {index === 2 ? (
        <ul className="space-y-2.5">
          {ON_LEAVE.map((who, i) => (
            <li key={who} className={`flex items-center justify-between gap-3 ${ROW}`}>
              <span className="text-sm">
                <span className="block font-bold text-slate-900">{who}</span>
                <span className="block text-xs text-slate-500">{t(`lv${i + 1}`)}</span>
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">{t("approved")}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {index === 3 ? (
        <ol className="space-y-2.5">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className={`flex items-center gap-3 text-sm font-semibold text-slate-900 ${ROW}`}>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white dark:text-[#0b1220]">
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              {t(`ready${n}`)}
            </li>
          ))}
        </ol>
      ) : null}

      <figcaption className="mt-3 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
