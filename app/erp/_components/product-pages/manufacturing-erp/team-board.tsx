"use client";

import { useEffect, useState } from "react";
import { BadgeIndianRupee, BellRing, BookCheck, Boxes, Briefcase, FileBarChart, HardHat, ListChecks, MessageSquareWarning, Receipt, ShieldCheck, Sparkles, UserCheck, Warehouse, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

/** Who opens the ERP, and the answers each one looks for. The numbers are the words "more.m<n>". */
const ROLES: { id: string; Icon: LucideIcon; answers: [number, LucideIcon][] }[] = [
  { id: "owner", Icon: Briefcase, answers: [[1, FileBarChart], [3, BadgeIndianRupee], [6, Sparkles]] },
  { id: "production", Icon: HardHat, answers: [[7, ListChecks], [2, Wrench], [10, BellRing]] },
  { id: "quality", Icon: ShieldCheck, answers: [[4, MessageSquareWarning], [8, UserCheck], [9, BookCheck]] },
  { id: "stores", Icon: Warehouse, answers: [[5, BellRing], [11, Boxes], [12, ListChecks]] },
  { id: "accounts", Icon: Receipt, answers: [[13, Receipt], [14, BadgeIndianRupee], [15, BookCheck]] },
];

/**
 * "Who gets their answer": pick a person in the factory and see their questions, and where Synax answers each. It moves
 * on by itself until someone picks.
 */
export function TeamBoard() {
  const t = useTranslations("ProductPage.precision.more");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % ROLES.length), 5000);
    return () => window.clearTimeout(id);
  }, [held, active]);
  const role = ROLES[active];

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {ROLES.map(({ id, Icon }, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setHeld(true);
            }}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border p-3 last:col-span-2 sm:last:col-span-1 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${i === active ? "border-brand-solid bg-brand-solid text-white shadow-lg" : "border-slate-200 bg-surface text-slate-700 hover:border-orange-300"}`}
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {t(`roles.${id}`)}
          </button>
        ))}
      </div>
      <ul className="mt-5 grid gap-4 lg:grid-cols-3">
        {role.answers.map(([n, Icon]) => (
          <li key={n} className="flex flex-col rounded-3xl border border-slate-200 bg-surface p-5 shadow-md lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
            <p className="text-lg leading-snug font-extrabold text-slate-900">{t(`q${n}`)}</p>
            <div className="mt-4 flex flex-1 gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-3">
              <Icon className="mt-0.5 size-5 shrink-0 text-accent-strong" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">{t(`m${n}.title`)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{t(`m${n}.copy`)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
