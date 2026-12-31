"use client";

import { useState } from "react";
import { Check, FileDown } from "lucide-react";
import { useTranslations } from "next-intl";

/** A demonstration of the customer audit pack: choose a certificate and see what the traced chain puts in it. */
export function AuditPack() {
  const t = useTranslations("FeaturePage.quality.pack");
  const items = t.raw("items") as string[];
  const [built, setBuilt] = useState(false);

  return (
    <figure className="rounded-3xl bg-[#0f1b33] p-5 text-white shadow-xl">
      <p className="flex items-center gap-2 text-base font-extrabold">
        <FileDown className="size-4 text-orange-300" aria-hidden="true" /> {t("title")}
      </p>
      <p className="mt-1 text-sm text-white/70">{t("lead")}</p>
      <ul className="mt-4 space-y-2">
        {items.map((x, i) => (
          <li key={x} className="flex items-center gap-2.5 text-sm font-semibold">
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${built ? "border-emerald-400 bg-emerald-500" : "border-white/25"}`}
              style={{ transitionDelay: `${built ? i * 120 : 0}ms` }}
              aria-hidden="true"
            >
              {built && <Check className="size-3" />}
            </span>
            {x}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setBuilt(!built)}
        className="mt-4 w-full cursor-pointer rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#0f1b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
      >
        {built ? t("reset") : t("build")}
      </button>
      <p className="mt-3 min-h-10 text-sm text-white/80" aria-live="polite">{built ? t("ready") : t("waiting")}</p>
      <figcaption className="text-right text-[11px] text-white/60">{t("demo")}</figcaption>
    </figure>
  );
}
