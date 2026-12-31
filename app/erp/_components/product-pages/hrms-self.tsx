"use client";

import { useState } from "react";
import { CalendarCheck, CalendarDays, CalendarOff, FileSignature, FileText, IdCard, Inbox, Laptop, LogOut } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

/** The ERP's Self Service menu in three groups; item order matches "ProductPage.hrms.self.items". */
const GROUPS: [string, string, number[]][] = [
  ["time", "border-t-orange-500", [0, 1, 2]],
  ["records", "border-t-blue-900", [3, 4, 5, 6]],
  ["requests", "border-t-emerald-500", [7, 8]],
];
const ICONS: LucideIcon[] = [CalendarCheck, CalendarOff, CalendarDays, IdCard, FileText, FileSignature, Laptop, Inbox, LogOut];

/** Self-service: pick a screen and see the question an employee answers there, without asking HR. */
export function HrmsSelf() {
  const t = useTranslations("ProductPage.hrms.self");
  const items = t.raw("items") as { name: string; q: string; rows: [string, string][] }[];
  const [at, setAt] = useState(0);
  const item = items[at];
  const Icon = ICONS[at];

  return (
    <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-3">
        {GROUPS.map(([key, top, ids]) => (
          <section key={key} aria-label={t(`groups.${key}`)} className={`rounded-2xl border border-t-4 border-slate-200 bg-surface p-4 shadow-sm ${top}`}>
            <h3 className="text-sm font-extrabold text-slate-900">
              {t(`groups.${key}`)} <span className="ml-1 text-xs font-medium text-slate-500">{t(`hints.${key}`)}</span>
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {ids.map((i) => {
                const ItemIcon = ICONS[i];
                return (
                  <li key={i}>
                    <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 bg-orange-50 text-slate-900 shadow-sm" : "border-slate-200 bg-slate-50 text-slate-700 hover:border-orange-300"}`}>
                      <ItemIcon className="size-4 text-brand" aria-hidden="true" /> {items[i].name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <figure className="order-first mx-auto flex lg:order-none w-full max-w-sm flex-col rounded-[2rem] border-4 border-slate-200 bg-slate-50 p-4 shadow-xl lg:max-w-none" aria-live="polite">
        <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
          <span className="flex size-9 items-center justify-center rounded-xl bg-brand-solid text-white">
            <Icon className="size-[18px]" aria-hidden="true" />
          </span>
          {item.name}
        </p>
        <p className="mt-3 rounded-2xl rounded-bl-sm bg-orange-50 px-3 py-2 text-base font-bold text-slate-900">“{item.q}”</p>
        <dl className="mt-3 flex-1 space-y-2">
          {item.rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface px-3 py-2.5 text-sm">
              <dt className="text-slate-600">{label}</dt>
              <dd className="text-right font-extrabold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
        <figcaption className="mt-3 text-center text-[11px] text-slate-500">{t("sample")}</figcaption>
      </figure>
    </div>
  );
}
