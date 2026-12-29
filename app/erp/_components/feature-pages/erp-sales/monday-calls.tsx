"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";

/** Which row of each register answers its call. */
const ANSWER = [4, 4, 3, 3];

/**
 * The calls an owner gets, each answered from a register: pick a caller and the line that answers them lights up.
 * The registers and their sample rows are "FeaturePage.sales.views".
 */
export function MondayCalls() {
  const t = useTranslations("FeaturePage.sales.calls");
  const tv = useTranslations("FeaturePage.sales.views");
  const [at, setAt] = useState(0);
  const n = at + 1;

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
      <ul className="space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <li key={i}>
            <button
              type="button"
              aria-pressed={at === i}
              onClick={() => setAt(i)}
              className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl rounded-bl-sm border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${at === i ? "border-orange-500 bg-orange-50 shadow-md lg:translate-x-2" : "border-slate-200 bg-surface hover:border-orange-300"}`}
            >
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${at === i ? "bg-brand-solid text-white" : "bg-slate-100 text-slate-600"}`}>
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-bold text-accent-strong">{t(`c${i + 1}.who`)}</span>
                <span className="block text-base font-semibold text-slate-900">“{t(`c${i + 1}.ask`)}”</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-5" aria-live="polite">
        <p className="text-xs font-semibold text-slate-600">{t("open")}</p>
        <p className="text-lg font-extrabold text-slate-900">{tv(`h${n}`)}</p>
        <ul className="mt-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-surface">
          {[1, 2, 3, 4].map((r) => (
            <li key={`${n}-${r}`} className={`flex items-center justify-between gap-3 px-3 py-3 text-sm transition-colors ${r === ANSWER[at] ? "bg-emerald-50 shadow-[inset_4px_0_0_#059669]" : ""}`}>
              <span className="text-slate-700">{tv(`v${n}.r${r}`)}</span>
              <span className="font-extrabold text-slate-900">{tv(`v${n}.x${r}`)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm font-bold text-slate-900">{t("say")}</p>
        <p className="mt-1 text-base leading-relaxed text-slate-700">{t(`c${n}.reply`)}</p>
        <p className="mt-3 text-right text-[11px] text-slate-500">{tv("sample")}</p>
      </div>
    </div>
  );
}
