import { Check, KeyRound, LockKeyhole, Timer, UserCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const ROW = "rounded-xl border border-slate-200 bg-surface p-3";
const SAFE = [KeyRound, Timer, UserCheck, LockKeyhole];

/** The four sample screens behind the questions; words are "FeaturePage.payroll.views". */
export function PayrollView({ index }: { index: number }) {
  const t = useTranslations("FeaturePage.payroll.views");
  return (
    <figure className="min-h-[21rem] rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-5">
      <p className="mb-3 text-sm font-bold text-slate-900">{t(`h${index + 1}`)}</p>

      {index === 0 ? (
        <dl className="space-y-2.5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`flex items-center justify-between gap-3 text-sm ${ROW}`}>
              <dt className="font-semibold text-slate-700">{t(`rec${n}`)}</dt>
              <dd className="font-extrabold text-slate-900">{t(`val${n}`)}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {index === 1 ? (
        <ol className="space-y-2.5">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className={`flex items-center gap-3 ${ROW}`}>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white dark:text-[#0b1220]">
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="text-sm">
                <span className="block font-bold text-slate-900">{t(`by${n}`)}</span>
                <span className="block text-xs text-slate-500">{t(`at${n}`)}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : null}

      {index === 2 ? (
        <ul className="space-y-2.5">
          {SAFE.map((Icon, i) => (
            <li key={i} className={`flex items-center gap-3 text-sm font-semibold text-slate-900 ${ROW}`}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-brand">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {t(`safe${i + 1}`)}
            </li>
          ))}
        </ul>
      ) : null}

      {index === 3 ? (
        <ul className="space-y-2.5">
          {[1, 2, 3].map((n) => (
            <li key={n} className={ROW}>
              <span className="block text-sm font-bold text-slate-900">{t(`tpl${n}`)}</span>
              <span className="block text-xs text-slate-500">{t(`tpld${n}`)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <figcaption className="mt-3 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
