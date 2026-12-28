"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { BookOpen, Layers, Receipt } from "lucide-react";
import { TallyGstArt } from "./tally-gst-art";

const PARTS = [
  { key: "inSynax", Icon: Layers, lit: "border-brand-line border-l-blue-900 bg-surface", box: "border-sky-200 bg-sky-100 text-brand" },
  { key: "inTally", Icon: BookOpen, lit: "border-orange-300 border-l-orange-600 bg-orange-50", box: "border-orange-200 bg-orange-50 text-accent-strong" },
  { key: "einv", Icon: Receipt, lit: "border-emerald-200 border-l-emerald-600 bg-emerald-50", box: "border-emerald-200 bg-emerald-50 text-emerald-600" },
] as const;

/** The picture on the left, the three parts on the right. It walks through them by itself; pointing at one holds it. */
export function TallyGstBoard() {
  const t = useTranslations("ProductPage.precision.accounts");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % PARTS.length), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-12">
      <TallyGstArt active={active} />
      <ul className="space-y-3" onMouseLeave={() => setHeld(false)}>
        {PARTS.map(({ key, Icon, lit, box }, i) => {
          const show = () => {
            setActive(i);
            setHeld(true);
          };
          return (
            <li
              key={key}
              onMouseEnter={show}
              onClick={show}
              className={`flex items-start gap-4 rounded-2xl border border-l-4 p-5 shadow-sm transition-all duration-300 ${i === active ? `${lit} lg:-translate-x-1.5 shadow-md` : "border-slate-200 bg-surface"}`}
            >
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${box}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">{t(`${key}.title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`${key}.copy`)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
