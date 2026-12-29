"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, CalendarCheck, Check, IdCard, LogOut, RotateCcw, UserPlus, UserRoundCheck, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { slug } from "@/i18n/slug";
import { FEATURE_PAGES, featureHref } from "../../_data/features";
import { ModChips } from "./shared";

// The modules are the portal's HRMS menu (checked 28 December 2026).
const STAGES: { icon: LucideIcon; modules: string[] }[] = [
  { icon: UserPlus, modules: ["Manpower requests", "Interviews & talent pool", "Employee referrals", "Offer management"] },
  { icon: UserRoundCheck, modules: ["Pre-joining verification", "Joining checklists", "Probation management"] },
  { icon: IdCard, modules: ["Employee records", "Document center", "Change requests", "HR analytics & reports"] },
  { icon: CalendarCheck, modules: ["Attendance & leave", "Biometric device sync", "Attendance & OT approval", "Break pass management"] },
  { icon: Wallet, modules: ["Payroll with approvals", "CTC templates"] },
  { icon: LogOut, modules: ["Performance reviews", "Department KPIs", "Offboarding", "Post-exit access"] },
];

const LINES = ["a", "b", "c"] as const;

/**
 * One sample employee followed through six stages: the story of the stage on the left, the same record filling up on the
 * right. It walks through the stages by itself. Words are "ProductPage.hrms.lifecycle".
 */
export function HrmsLifecycle() {
  const t = useTranslations("ProductPage.hrms.lifecycle");
  const tm = useTranslations("Modules");
  const tfp = useTranslations("FeaturePage");
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  // Moves on every 3.5 s, also after a click; it waits only while the mouse rests on the story, so it can be read.
  useEffect(() => {
    if (reading) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % STAGES.length), 3500);
    return () => window.clearTimeout(id);
  }, [active, reading]);
  const go = setActive;
  const last = active === STAGES.length - 1;

  return (
    <div className="mx-auto max-w-5xl">
      {/* The path: six stops on one line, filled up to the current one */}
      <div className="relative">
        <span className="absolute top-5 right-[8.33%] left-[8.33%] h-1 rounded-full bg-slate-200" aria-hidden="true">
          <span className="block h-full rounded-full bg-orange-500 transition-all duration-500" style={{ width: `${(active / (STAGES.length - 1)) * 100}%` }} />
        </span>
        <ol className="relative grid grid-cols-6">
          {STAGES.map(({ icon: Icon }, i) => (
            <li key={i}>
              <button
                type="button"
                aria-current={i === active ? "step" : undefined}
                aria-label={t(`s${i + 1}.title`)}
                onClick={() => go(i)}
                className="group flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-orange-500"
              >
                <span
                  className={`flex size-11 items-center justify-center rounded-full border-2 transition-all ${i === active ? "scale-110 border-orange-500 bg-brand-solid text-white shadow-lg" : i < active ? "border-orange-500 bg-surface text-accent-strong" : "border-slate-200 bg-surface text-slate-400 group-hover:border-orange-300"}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className={`hidden px-1 text-center text-xs leading-snug font-bold md:block ${i === active ? "text-slate-900" : "text-slate-500"}`}>{t(`s${i + 1}.title`)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        {/* All six stories are in the page, so search engines read them; only the current one shows */}
        <div
          className="rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm sm:p-6"
          onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)}
          onPointerLeave={() => setReading(false)}
        >
          {STAGES.map((s, i) => (
            <div key={i} hidden={i !== active}>
              <p className="text-[11px] font-bold tracking-wider text-accent-strong uppercase">{t("stage", { n: i + 1 })}</p>
              <h3 className="mt-1 text-xl font-extrabold text-slate-900">{t(`s${i + 1}.title`)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{t(`s${i + 1}.copy`)}</p>
              <ModChips items={s.modules.map((m) => tm(slug(m)))} className="mt-4" />
              {FEATURE_PAGES.filter((f) => f.product === "hrms" && f.stage === i).map((f) => (
                <Link key={f.key} href={featureHref(f)} className="mt-4 mr-5 inline-block text-sm font-semibold text-brand hover:underline">
                  {tfp(`${f.key}.more`)} →
                </Link>
              ))}
            </div>
          ))}
          <button
            type="button"
            onClick={() => go(last ? 0 : active + 1)}
            className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl bg-brand-solid px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            {last ? t("record.again") : t("record.next", { stage: t(`s${active + 2}.title`) })}
            {last ? <RotateCcw className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </div>

        {/* One record that fills up, stage by stage */}
        <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-brand-solid text-sm font-bold text-white" aria-hidden="true">
              PS
            </span>
            <div>
              <p className="text-sm font-extrabold text-slate-900">{t("record.title")}</p>
              <p className="text-xs text-slate-500">{t("record.sample")}</p>
            </div>
          </div>
          <ol className="mt-3 space-y-1.5">
            {STAGES.map((_, i) => (
              <li
                key={i}
                className={`rounded-xl border px-3 py-2 transition-colors ${i === active ? "border-orange-400 bg-surface shadow-sm" : i < active ? "border-slate-200 bg-surface" : "border-dashed border-slate-300"}`}
              >
                <p className={`flex items-center justify-between gap-2 text-xs font-bold ${i <= active ? "text-slate-900" : "text-slate-400"}`}>
                  {t(`s${i + 1}.title`)}
                  {i < active && <Check className="size-4 text-emerald-600" strokeWidth={3} aria-hidden="true" />}
                </p>
                {i === active && (
                  <ul className="mt-1.5 space-y-1">
                    {LINES.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                        {t(`record.r${i + 1}${x}`)}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
