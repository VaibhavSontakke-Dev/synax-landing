"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUp, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../_data/products";

/**
 * Sample Synax AI chat beside the lifecycle: for the stage being shown, a question is typed, considered and answered.
 * Give it `key={stage}` so each stage starts again. Words are "ProductPage.hrms.ask".
 */
export function HrmsAsk({ stage }: { stage: number }) {
  const t = useTranslations("ProductPage.hrms.ask");
  const { q, a } = (t.raw("chats") as { q: string; a: string }[])[stage];
  const [{ typed, phase }, setChat] = useState<{ typed: number; phase: "typing" | "thinking" | "answered" }>({ typed: 0, phase: "typing" });

  useEffect(() => {
    if (phase === "answered") return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [wait, next] =
      still ? [0, { typed: q.length, phase: "answered" as const }]
      : phase === "thinking" ? [700, { typed, phase: "answered" as const }]
      : typed < q.length ? [25, { typed: typed + 1, phase }]
      : [250, { typed, phase: "thinking" as const }];
    const id = window.setTimeout(() => setChat(next), wait);
    return () => window.clearTimeout(id);
  }, [typed, phase, q.length]);

  return (
    <div className="flex flex-col rounded-2xl bg-brand-solid p-4 text-white shadow-lg">
      <p className="flex items-center gap-2 text-sm font-extrabold">
        <Sparkles className="size-4 text-orange-300" aria-hidden="true" /> {t("label")}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-white/85">{t("lead")}</p>
      <div className="mt-3 flex flex-1 flex-col rounded-xl bg-surface p-3">
        <p className="sr-only">
          {q} {a}
        </p>
        <div className="flex min-h-[8.5rem] flex-1 flex-col justify-end gap-2" aria-hidden="true">
          {phase !== "typing" && <p className="ml-8 self-end rounded-2xl rounded-br-sm bg-slate-100 px-3 py-2 text-sm text-slate-900">{q}</p>}
          {phase === "thinking" && (
            <p className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm border border-orange-200 bg-orange-50 px-3 py-3">
              {[0, 150, 300].map((delay) => (
                <span key={delay} className="size-1.5 animate-bounce rounded-full bg-orange-500" style={{ animationDelay: `${delay}ms` }} />
              ))}
            </p>
          )}
          {phase === "answered" && <p className="mr-6 rounded-2xl rounded-bl-sm border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-semibold text-slate-900">{a}</p>}
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-300 py-1.5 pr-1.5 pl-3" aria-hidden="true">
          <p className={`min-w-0 flex-1 truncate text-sm ${phase === "typing" && typed ? "text-slate-900" : "text-slate-500"}`}>
            {phase === "typing" && typed ? q.slice(0, typed) : t("placeholder")}
          </p>
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white">
            <ArrowUp className="size-4" />
          </span>
        </div>
        <p className="mt-1 text-right text-[11px] text-slate-500">{t("sample")}</p>
      </div>
      <Link href={hrefFor("ai")} className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-white hover:underline">
        {t("more")} <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}
