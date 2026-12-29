"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { DemoButton } from "../demo-buttons";

export type Moment = { id: string; href: string };

/**
 * The question someone asks, what happens today and what Synax shows, side by side so nothing has to be clicked to
 * compare. Ticking "This happens to us" only counts on the page; nothing is stored or sent. Words are
 * "<namespace>.<id>.who|ask|today|synax|link", with the column names and counts beside them.
 */
export function QuestionRows({ namespace, moments, product }: { namespace: string; moments: Moment[]; product: string }) {
  const t = useTranslations(namespace);
  const [picked, setPicked] = useState<string[]>([]);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-2 hidden grid-cols-[1.05fr_1fr_1fr] gap-3 px-4 text-xs font-bold tracking-wide text-slate-500 uppercase lg:grid">
        <span>{t("col.ask")}</span>
        <span>{t("col.today")}</span>
        <span>{t("col.synax")}</span>
      </div>
      <ol className="space-y-3">
        {moments.map(({ id, href }) => {
          const on = picked.includes(id);
          return (
            <li
              key={id}
              className={`grid gap-3 rounded-2xl border p-3 shadow-sm transition-colors lg:grid-cols-[1.05fr_1fr_1fr] ${on ? "border-orange-400 bg-orange-50/60" : "border-slate-200 bg-surface"}`}
            >
              <div className="p-1">
                <p className="text-xs font-semibold text-slate-500">{t(`${id}.who`)}</p>
                <h3 className="mt-1 text-lg leading-snug font-extrabold text-slate-900">{t(`${id}.ask`)}</h3>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPicked((list) => (on ? list.filter((k) => k !== id) : [...list, id]))}
                  className={`mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${on ? "border-brand-solid bg-brand-solid text-white" : "border-orange-300 text-accent-strong hover:bg-orange-50"}`}
                >
                  {on ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
                  {on ? t("picked") : t("pick")}
                </button>
              </div>
              <div className="rounded-xl border border-dashed border-orange-300 bg-orange-50 p-3">
                <p className="text-[11px] font-bold tracking-wide text-accent-strong uppercase lg:hidden">{t("col.today")}</p>
                <p className="text-sm leading-relaxed text-slate-700">{t(`${id}.today`)}</p>
              </div>
              <div className="flex flex-col rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <p className="text-[11px] font-bold tracking-wide text-emerald-600 uppercase lg:hidden">{t("col.synax")}</p>
                <p className="text-sm leading-relaxed font-medium text-slate-800">{t(`${id}.synax`)}</p>
                <Link href={href} className="group mt-auto inline-flex items-center gap-1 self-start pt-2 text-xs font-bold text-brand hover:underline">
                  {t(`${id}.link`)}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <p aria-live="polite" className="text-sm font-semibold text-slate-800">
          {picked.length ? t("count", { n: picked.length }) : t("countNone")}
        </p>
        {picked.length ? <DemoButton product={product} /> : null}
      </div>
    </div>
  );
}
