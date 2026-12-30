"use client";

import { useEffect, useState } from "react";
import { History } from "lucide-react";
import { useTranslations } from "next-intl";

const REQUESTS = [1, 2, 3];
type Decision = { id: number; ok: boolean };

/**
 * The hero picture: the approvals queue above and the audit trail it writes below. Approve or reject a request and the
 * entry appears. It plays by itself until touched. Sample data.
 */
export function ApprovalDesk() {
  const t = useTranslations("FeaturePage.customersApprovals.desk");
  const [done, setDone] = useState<Decision[]>([]);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held) return;
    const id = window.setTimeout(
      () =>
        setDone((d) => {
          const next = REQUESTS.find((n) => !d.some((x) => x.id === n));
          return next ? [{ id: next, ok: next !== 2 }, ...d] : [];
        }),
      2000,
    );
    return () => window.clearTimeout(id);
  }, [held, done]);
  const decide = (id: number, ok: boolean) => {
    setHeld(true);
    setDone((d) => [{ id, ok }, ...d]);
  };

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="text-sm font-extrabold text-slate-900">{t("queue")}</p>
      <ul className="mt-2 space-y-1.5">
        {REQUESTS.map((n) => {
          const decision = done.find((x) => x.id === n);
          return (
            <li key={n} className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
              <span className="min-w-0">
                <span className="block text-sm font-bold text-slate-900">{t(`r${n}`)}</span>
                <span className="block text-[11px] font-semibold text-slate-600">{t(`by${n}`)}</span>
              </span>
              {decision ? (
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${decision.ok ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-accent-strong"}`}>{t(decision.ok ? "approved" : "rejected")}</span>
              ) : (
                <span className="flex shrink-0 gap-1.5">
                  <button type="button" onClick={() => decide(n, true)} className="cursor-pointer rounded-lg bg-brand-solid px-2.5 py-1 text-xs font-bold text-white">
                    {t("approve")}
                  </button>
                  <button type="button" onClick={() => decide(n, false)} className="cursor-pointer rounded-lg border border-orange-300 px-2.5 py-1 text-xs font-bold text-accent-strong">
                    {t("reject")}
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-3 rounded-2xl border border-slate-200 p-3" aria-live="polite">
        <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
          <History className="size-4 text-brand" aria-hidden="true" /> {t("trail")}
        </p>
        <ul className="mt-1.5 min-h-16 space-y-1 text-xs font-semibold text-slate-600">
          {done.length === 0 && <li>{t("empty")}</li>}
          {done.map((x) => (
            <li key={x.id} className="flex justify-between gap-3">
              <span>{t(`r${x.id}`)}</span>
              <span className="text-right text-slate-900">{t(x.ok ? "logApproved" : "logRejected")}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-2 flex justify-between gap-3 text-[11px] text-slate-500">
        {held && done.length > 0 ? (
          <button type="button" onClick={() => setDone([])} className="cursor-pointer font-bold underline">
            {t("again")}
          </button>
        ) : (
          <span />
        )}
        {t("sample")}
      </figcaption>
    </figure>
  );
}
