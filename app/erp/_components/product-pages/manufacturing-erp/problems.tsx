import { useTranslations } from "next-intl";
import { CircleAlert } from "lucide-react";
import { Block } from "../../site-page";

/** The problems shown here: the words are the ones the Precision and Rubber pages already use ("Industries.<slug>.ch<n>"). */
const PROBLEMS = [
  "precision-cnc-machining.ch1",
  "precision-cnc-machining.ch3",
  "rubber-polymer-moulding.ch2",
  "precision-cnc-machining.ch4",
] as const;

/** What goes wrong today: four problems, before the page shows how it answers them. */
export function ErpProblems() {
  const t = useTranslations("ProductPage.precision.problems");
  const ti = useTranslations("Industries");
  return (
    <Block id="problems" tag={t("tag")} title={t("title")} lead={t("lead")} tone="white">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEMS.map((key) => (
          <li key={key} className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm">
            <span className="flex size-11 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
              <CircleAlert className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{ti(`${key}.title`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{ti(`${key}.text`)}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
