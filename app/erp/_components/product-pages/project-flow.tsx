"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../_data/products";

/** Four steps (the feature page behind each is in `steps`), lit one step after another; it waits while the mouse rests on it. */
export function ProjectFlow({ productKey, steps }: { productKey: "projects" | "assets"; steps: string[] }) {
  const t = useTranslations(`ProductPage.${productKey}.flow`);
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  useEffect(() => {
    if (reading) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % steps.length), 2400);
    return () => window.clearTimeout(id);
  }, [active, reading]);

  return (
    <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)} onPointerLeave={() => setReading(false)}>
      {steps.map((sub, i) => {
        const lit = i === active;
        return (
          <li key={sub} className={`flex flex-col rounded-2xl border p-5 shadow-sm transition-all duration-500 ${lit ? "border-orange-500 bg-orange-50 lg:-translate-y-1.5" : "border-slate-200 bg-surface"}`}>
            <span className={`h-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-orange-500" : "bg-slate-200"}`} aria-hidden="true" />
            <span className={`mt-3 flex size-9 items-center justify-center rounded-full text-sm font-bold text-white transition-transform ${lit ? "scale-110 bg-orange-600" : "bg-brand-solid"}`}>{i + 1}</span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t(`s${i + 1}.title`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`s${i + 1}.copy`)}</p>
            <Link href={`${hrefFor(productKey)}/${sub}`} className="mt-auto pt-3 text-xs font-bold text-brand hover:underline">
              {t(`s${i + 1}.link`)} →
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
