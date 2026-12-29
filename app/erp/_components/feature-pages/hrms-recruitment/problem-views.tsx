import { Check, Search } from "lucide-react";
import { useTranslations } from "next-intl";

const done = (
  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white dark:text-[#0b1220]">
    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
  </span>
);
const ROW = "rounded-xl border border-slate-200 bg-surface p-3";

/** Seats asked for and already joined, per manpower request (sample). */
const REQUESTS = [
  [3, 1],
  [1, 1],
  [2, 0],
];

/** The four sample screens behind the questions; words are "FeaturePage.recruitment.views". */
export function ProblemView({ index }: { index: number }) {
  const t = useTranslations("FeaturePage.recruitment.views");
  return (
    <figure className="min-h-[21rem] rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-5">
      <p className="mb-3 text-sm font-bold text-slate-900">{t(`h${index + 1}`)}</p>

      {index === 0 ? (
        <ul className="space-y-2.5">
          {REQUESTS.map(([asked, joined], i) => (
            <li key={i} className={ROW}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-bold text-slate-900">{t(`role${i + 1}`)}</span>
                <span className="text-xs font-bold text-slate-600">{t("joined", { n: joined, total: asked })}</span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {Array.from({ length: asked }, (_, n) => (
                  <span key={n} className={`h-2.5 flex-1 rounded-full ${n < joined ? "bg-emerald-600" : "bg-orange-200"}`} />
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">{t(`by${i + 1}`)}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {index === 1 ? (
        <div className="space-y-2.5">
          <p className="flex items-center gap-2 rounded-xl border border-brand-line bg-surface px-3 py-2.5 text-sm font-semibold text-slate-700">
            <Search className="size-4 text-brand" aria-hidden="true" /> {t("search")}
          </p>
          <ul className="space-y-2.5">
            {["RK", "SP", "AM"].map((who, i) => (
              <li key={who} className={`flex items-center gap-3 ${ROW}`}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-brand">{who}</span>
                <span className="text-sm">
                  <span className="block font-bold text-slate-900">{t(`cv${i + 1}`)}</span>
                  <span className="block text-xs text-slate-500">{t(`cvd${i + 1}`)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {index === 2 ? (
        <ol className="space-y-2.5">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className={`flex items-center gap-3 ${ROW}`}>
              {done}
              <span className="text-sm">
                <span className="block font-bold text-slate-900">{t(`round${n}`)}</span>
                <span className="block text-xs text-slate-500">{t(`note${n}`)}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : null}

      {index === 3 ? (
        <ol className="space-y-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <li key={n} className={`flex items-center gap-3 rounded-xl border p-2.5 text-sm font-semibold ${n < 4 ? "border-slate-200 bg-surface text-slate-900" : n === 4 ? "border-orange-200 bg-orange-50 text-slate-900" : "border-slate-200 bg-surface text-slate-500"}`}>
              {n < 4 ? done : <span className={`size-6 shrink-0 rounded-full border-2 ${n === 4 ? "border-accent-strong motion-safe:animate-pulse" : "border-slate-300"}`} />}
              {t(`offer${n}`)}
            </li>
          ))}
        </ol>
      ) : null}

      <figcaption className="mt-3 text-right text-[11px] text-slate-500">{t("sample")}</figcaption>
    </figure>
  );
}
