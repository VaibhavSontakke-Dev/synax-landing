"use client";

import { useEffect, useState } from "react";
import { Briefcase, ShieldCheck, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";

const STATUSES = ["draft", "submitted", "review", "approved", "closed"] as const;
/** Who makes the next move from each status: sales, approver, approver, delivery manager. */
const HOLDER = [0, 1, 1, 2, 2];
const ICONS = [UserRound, ShieldCheck, Briefcase];

/**
 * The hero picture of Requirements: one customer requirement passed from sales to the approver to delivery, moved
 * with the same actions as the ERP. It plays until touched. Sample data.
 */
export function RequirementRelay() {
  const t = useTranslations("FeaturePage.requirements.relay");
  const [{ step, rejected }, setState] = useState({ step: 0, rejected: false });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setState((s) => ({ step: (s.step + 1) % STATUSES.length, rejected: false })), 2200);
    return () => window.clearInterval(id);
  }, [held]);
  const go = (next: number, no = false) => {
    setHeld(true);
    setState({ step: next, rejected: no });
  };
  const status = rejected ? "rejected" : STATUSES[step];
  const done = step === STATUSES.length - 1;
  const button = "cursor-pointer rounded-xl px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";
  const primary = `${button} bg-brand-solid text-white hover:bg-brand-solid-hover`;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <ol className="grid grid-cols-3 gap-2">
        {ICONS.map((Icon, i) => {
          const on = !done && !rejected && HOLDER[step] === i;
          return (
            <li key={i} aria-current={on ? "step" : undefined} className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-2 text-center transition-all duration-500 ${on ? "-translate-y-1 border-orange-500 bg-orange-50 shadow-md" : "border-slate-200 bg-slate-50"}`}>
              <Icon className={`size-6 ${on ? "text-accent-strong" : "text-slate-500"}`} aria-hidden="true" />
              <span className="text-[11px] font-bold text-slate-900 sm:text-xs">{t(`who${i + 1}`)}</span>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
        <p className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-extrabold text-slate-900">{t("title")}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${rejected ? "bg-red-600 text-white" : step >= 3 ? "bg-emerald-600 text-white dark:text-[#0b1220]" : "bg-orange-50 text-accent-strong"}`} aria-live="polite">
            {t(status)}
          </span>
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-600">{t("facts")}</p>
        <ol className="mt-2 grid grid-cols-5 gap-1" aria-hidden="true">
          {STATUSES.map((s, i) => (
            <li key={s} className={`h-1.5 rounded-full ${i <= step ? (rejected ? "bg-red-600" : "bg-emerald-600") : "bg-slate-200"}`} />
          ))}
        </ol>
        <div className="mt-3 flex flex-wrap gap-2">
          {rejected || done ? (
            <button type="button" onClick={() => go(0)} className={`${button} border border-slate-300 bg-surface text-slate-900`}>
              {t("again")}
            </button>
          ) : step === 2 ? (
            <>
              <button type="button" onClick={() => go(3)} className={primary}>
                {t("approve")}
              </button>
              <button type="button" onClick={() => go(2, true)} className={`${button} border border-slate-300 bg-surface text-slate-900`}>
                {t("reject")}
              </button>
            </>
          ) : (
            <button type="button" onClick={() => go(step + 1)} className={primary}>
              {t("move", { status: t(STATUSES[step + 1]) })}
            </button>
          )}
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
