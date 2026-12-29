"use client";

import { useState } from "react";
import { ArrowDown, Calculator, Handshake, ShoppingCart, Warehouse } from "lucide-react";
import { useTranslations } from "next-intl";

const DESKS = [
  { id: "sales", Icon: Handshake },
  { id: "purchase", Icon: ShoppingCart },
  { id: "store", Icon: Warehouse },
  { id: "accounts", Icon: Calculator },
];

/** The four desks of the company: pick one to see what it does in the ERP and what it passes on. */
export function HandOffs() {
  const t = useTranslations("FeaturePage.sales.desks");
  const [at, setAt] = useState(0);
  const desk = DESKS[at].id;

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DESKS.map(({ id, Icon }, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className={`flex cursor-pointer flex-col items-center gap-1 border-b-4 px-2 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 ${at === i ? "border-orange-500 text-slate-900" : "border-slate-200 text-slate-500 hover:text-slate-900"}`}
          >
            <Icon className="size-7" aria-hidden="true" />
            <span className="text-sm font-bold">{t(`${id}.name`)}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.2fr]" aria-live="polite">
        <p className="text-xl leading-snug font-bold text-slate-900 sm:text-2xl">{t(`${desk}.says`)}</p>
        <div>
          <ul className="space-y-2">
            {[1, 2, 3].map((n) => (
              <li key={`${desk}-${n}`} className="flex gap-3 text-sm leading-relaxed text-slate-700 transition-all duration-500 starting:translate-x-4 starting:opacity-0">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                {t(`${desk}.d${n}`)}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-sm font-semibold text-slate-900">
            <ArrowDown className="size-4 shrink-0 text-accent-strong" aria-hidden="true" />
            {t(`${desk}.passes`)}
          </p>
        </div>
      </div>
    </div>
  );
}
