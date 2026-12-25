import { useTranslations } from "next-intl";
import { ArrowRight, Boxes, ClipboardList, FlaskConical, Layers, Package, Scale, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Block } from "./site-page";

const MIXING: LucideIcon[] = [ClipboardList, Scale, ShieldCheck];
const TRACE: LucideIcon[] = [Package, Layers, FlaskConical, Boxes];

const CARD = "rounded-2xl border border-t-4 border-slate-200 bg-surface p-5 shadow-sm";

/** Formula, weigh, lab: how a compound lot is made (words: "SolutionPage.mixing"). */
export function Mixing() {
  const t = useTranslations("SolutionPage.mixing");
  return (
    <Block id="mixing" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <ol className="grid gap-4 md:grid-cols-3">
        {MIXING.map((Icon, i) => (
          <li key={i} className={`${CARD} border-t-emerald-600`}>
            <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t(`s${i + 1}`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`d${i + 1}`)}</p>
          </li>
        ))}
      </ol>
    </Block>
  );
}

/** A failed part back to its ingredient lots (words: "SolutionPage.trace"). */
export function Trace() {
  const t = useTranslations("SolutionPage.trace");
  return (
    <Block id="trace" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <ol className="grid gap-6 md:grid-cols-4">
        {TRACE.map((Icon, i) => (
          <li key={i} className={`${CARD} relative border-t-blue-900`}>
            <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t(`s${i + 1}`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`d${i + 1}`)}</p>
            {/* The arrow to the next link: to the right on wide screens, downwards on phones. */}
            {i < TRACE.length - 1 ? (
              <ArrowRight className="absolute max-md:-bottom-5 max-md:left-1/2 max-md:-translate-x-1/2 max-md:rotate-90 md:top-1/2 md:-right-5 md:-translate-y-1/2 size-4 text-orange-500" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
    </Block>
  );
}
