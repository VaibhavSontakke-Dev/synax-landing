import { Check, FileQuestion, Route, X } from "lucide-react";
import { useTranslations } from "next-intl";

/** The same four moments on the floor, on paper and on a route card, side by side so the difference is read at once. */
export function PaperOrCard() {
  const t = useTranslations("FeaturePage.routeCards.paper");

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-md">
      <div className="hidden grid-cols-[13rem_1fr_1fr] md:grid" aria-hidden="true">
        <span />
        <p className="flex items-center gap-2 bg-red-50 px-4 py-3 text-sm font-extrabold text-red-700">
          <FileQuestion className="size-4" /> {t("paper")}
        </p>
        <p className="flex items-center gap-2 bg-emerald-50 px-4 py-3 text-sm font-extrabold text-emerald-600">
          <Route className="size-4" /> {t("card")}
        </p>
      </div>
      <dl>
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="grid border-t border-slate-200 first:border-t-0 md:grid-cols-[13rem_1fr_1fr] md:first:border-t">
            <dt className="px-4 pt-4 pb-2 text-base font-extrabold text-slate-900 md:py-4">{t(`q${n}`)}</dt>
            <dd className="flex gap-2 px-4 py-2 text-sm leading-relaxed text-slate-600 md:bg-red-50/50 md:py-4">
              <X className="mt-0.5 size-4 shrink-0 text-red-600" strokeWidth={3} aria-hidden="true" />
              <span>
                <span className="sr-only">{t("paper")}: </span>
                {t(`p${n}`)}
              </span>
            </dd>
            <dd className="flex gap-2 px-4 pt-2 pb-4 text-sm leading-relaxed font-semibold text-slate-900 md:bg-emerald-50 md:py-4">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
              <span>
                <span className="sr-only">{t("card")}: </span>
                {t(`a${n}`)}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
