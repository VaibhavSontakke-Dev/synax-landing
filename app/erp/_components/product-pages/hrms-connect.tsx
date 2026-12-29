"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, Factory, IdCard, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../_data/products";

/**
 * The three ways to run HRMS. What each connection does was read in the portal: the shop floor's attendance check (by
 * employee code) and employee project assignment with the bench. Words are "ProductPage.hrms.connect".
 */
const MODES: { id: "alone" | "mfg" | "staff"; icon: LucideIcon; href?: string }[] = [
  { id: "alone", icon: IdCard },
  { id: "mfg", icon: Factory, href: hrefFor("precision") },
  { id: "staff", icon: UsersRound, href: hrefFor("staffing") },
];
const POINTS = ["p1", "p2", "p3"] as const;
/** The diagram's order, left to right: HRMS sits in the middle. */
const NODES = [1, 0, 2];

export function HrmsConnect() {
  const t = useTranslations("ProductPage.hrms.connect");
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  // Moves on every 4 s, also after a click; it waits only while the mouse rests on the text.
  useEffect(() => {
    if (reading) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % MODES.length), 4000);
    return () => window.clearTimeout(id);
  }, [active, reading]);

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-surface p-4 shadow-sm sm:p-6">
      {/* HRMS is always lit; a neighbour and its line light up when it is chosen */}
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center">
        {NODES.map((n, pos) => {
          const { id, icon: Icon } = MODES[n];
          const chosen = n === active;
          const lit = chosen || id === "alone";
          const line = pos < 2 && active === NODES[pos === 0 ? 0 : 2];
          return (
            <div key={id} className="contents">
              <button
                type="button"
                aria-pressed={chosen}
                onClick={() => setActive(n)}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 px-2 py-3 text-center transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${chosen ? "border-orange-500 bg-orange-50 shadow-md" : "border-slate-200 bg-surface hover:border-orange-300"}`}
              >
                <span className={`flex size-11 items-center justify-center rounded-xl transition-colors ${lit ? "bg-brand-solid text-white" : "bg-slate-100 text-slate-500"}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs leading-snug font-bold text-slate-900 sm:text-sm">{t(`${id}.tab`)}</span>
              </button>
              {pos < 2 && <span className={`h-1 w-4 rounded-full transition-colors sm:w-12 ${line ? "bg-orange-500" : "bg-slate-200"}`} aria-hidden="true" />}
            </div>
          );
        })}
      </div>

      <div className="mt-5 min-h-44" onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)} onPointerLeave={() => setReading(false)}>
        {MODES.map(({ id, href }, i) => (
          <div key={id} hidden={i !== active} className="text-center">
            <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">{t(`${id}.title`)}</h3>
            <ul className="mx-auto mt-3 max-w-xl space-y-2 text-left">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                  {t(`${id}.${p}`)}
                </li>
              ))}
            </ul>
            {href && (
              <Link href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                {t(`${id}.link`)}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
