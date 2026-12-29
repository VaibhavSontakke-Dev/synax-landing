"use client";

import { useEffect, useState } from "react";
import { Check, FileText } from "lucide-react";
import { useTranslations } from "next-intl";

const STATUSES = ["draft", "sent", "accepted", "declined"] as const;
type Status = (typeof STATUSES)[number];
/** As in the ERP, the offer's status moves the candidate: sent → offered, accepted → hired, declined → rejected. */
const CANDIDATE = { draft: "interviewed", sent: "offered", accepted: "hired", declined: "rejected" } as const;
/** What plays until the visitor touches it: the offer goes out, is accepted, then the three checks are done. */
const FRAMES: [Status, number][] = [["draft", 0], ["sent", 0], ["accepted", 0], ["accepted", 1], ["accepted", 2], ["accepted", 3]];

/** The hero picture of Offers & onboarding: the offer on the left, the joining checklist on the right. Sample data. */
export function OfferDesk() {
  const t = useTranslations("FeaturePage.offers.desk");
  const [{ status, ticks }, setDesk] = useState<{ status: Status; ticks: boolean[] }>({ status: "sent", ticks: [false, false, false] });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 1;
    const id = window.setInterval(() => {
      n = (n + 1) % FRAMES.length;
      const [s, count] = FRAMES[n];
      setDesk({ status: s, ticks: [0, 1, 2].map((i) => i < count) });
    }, 2000);
    return () => window.clearInterval(id);
  }, [held]);
  const done = ticks.every(Boolean);

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <FileText className="size-4 text-brand" aria-hidden="true" /> {t("offer")}
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-600">{t("facts")}</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={status === s}
                onClick={() => {
                  setHeld(true);
                  setDesk({ status: s, ticks });
                }}
                className={`cursor-pointer rounded-lg border px-2 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${status === s ? (s === "declined" ? "border-red-600 bg-red-600 text-white" : "border-brand bg-brand-solid text-white") : "border-slate-300 bg-surface text-slate-700"}`}
              >
                {t(s)}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-600" aria-live="polite">
            {t("candidate")} <strong className="text-slate-900">{t(CANDIDATE[status])}</strong>
          </p>
        </div>
        <div className={`rounded-2xl border-2 p-3 transition-colors duration-500 ${done ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
          <p className="flex items-center justify-between gap-2 text-sm font-extrabold text-slate-900">
            {t("onboarding")}
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] ${done ? "bg-emerald-600 text-white dark:text-[#0b1220]" : "bg-orange-50 text-accent-strong"}`}>{t(done ? "completed" : "progress")}</span>
          </p>
          <ul className="mt-2 space-y-1.5">
            {ticks.map((on, i) => (
              <li key={i}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setHeld(true);
                    setDesk({ status, ticks: ticks.map((v, k) => (k === i ? !v : v)) });
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-left text-xs font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-orange-500"
                >
                  <span className={`flex size-4 shrink-0 items-center justify-center rounded border ${on ? "border-emerald-600 bg-emerald-600 text-white dark:text-[#0b1220]" : "border-slate-300"}`}>
                    {on ? <Check className="size-3" strokeWidth={4} aria-hidden="true" /> : null}
                  </span>
                  <span className="mr-auto">{t(`k${i + 1}`)}</span>
                  <span className="text-[11px] font-semibold text-slate-500">{t(on ? "done" : "pending")}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
