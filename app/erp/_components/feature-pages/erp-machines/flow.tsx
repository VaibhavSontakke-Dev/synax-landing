"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Step = { name: string; kind: "auto" | "person" | "setup"; what: string; gets: string };
const KIND = { auto: "border-orange-300 bg-orange-50 text-accent-strong", person: "border-amber-300 bg-amber-50 text-slate-900", setup: "border-slate-300 bg-slate-100 text-slate-700" };

/** From spindle to decision: seven stages on one line, each marked as automatic, set up once or done by a person. */
export function Flow() {
  const t = useTranslations("FeaturePage.machines.flow");
  const steps = t.raw("steps") as Step[];
  const [at, setAt] = useState(0);
  const s = steps[at];

  return (
    <div>
      <ol className="grid gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {steps.map((x, i) => (
          <li key={x.name} className="relative">
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`h-full w-full cursor-pointer rounded-xl border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "-translate-y-1 border-orange-500 bg-surface shadow-lg" : "border-slate-200 bg-surface hover:border-orange-300"}`}
            >
              <span className={`block h-1 rounded-full ${i <= at ? "bg-orange-500" : "bg-slate-200"}`} aria-hidden="true" />
              <span className="mt-2 block text-sm font-extrabold text-slate-900">{x.name}</span>
              <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${KIND[x.kind]}`}>{t(`kinds.${x.kind}`)}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-4 rounded-2xl bg-[#0f1b33] p-5 md:grid-cols-2" aria-live="polite">
        <p className="text-base leading-relaxed text-white">
          <b className="block text-xs text-orange-300 uppercase">{s.name}</b>
          {s.what}
        </p>
        <p className="text-base leading-relaxed text-white">
          <b className="block text-xs text-orange-300 uppercase">{t("gets")}</b>
          {s.gets}
        </p>
      </div>
    </div>
  );
}
