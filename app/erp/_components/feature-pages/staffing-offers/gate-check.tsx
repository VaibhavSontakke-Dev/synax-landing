"use client";

import { useState } from "react";
import { Check, Lock, MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const FEEDBACK = ["select", "hold", "reject"] as const;
const OFFER = ["draft", "sent", "accepted", "declined"] as const;

/** The ERP's two checks: an offer needs a "Select" interview, a hire needs an accepted offer. */
export function GateCheck() {
  const t = useTranslations("FeaturePage.offers.try");
  const [feedback, setFeedback] = useState<(typeof FEEDBACK)[number]>("hold");
  const [offer, setOffer] = useState<(typeof OFFER)[number]>("sent");
  const gates = [
    { key: "offered", open: feedback === "select" },
    { key: "hired", open: offer === "accepted" },
  ];
  const chip = (on: boolean) =>
    `cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${on ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-600">{t("feedback")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {FEEDBACK.map((v) => (
              <button key={v} type="button" aria-pressed={feedback === v} onClick={() => setFeedback(v)} className={chip(feedback === v)}>
                {t(v)}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-600">{t("offerStatus")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {OFFER.map((v) => (
              <button key={v} type="button" aria-pressed={offer === v} onClick={() => setOffer(v)} className={chip(offer === v)}>
                {t(v)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2" aria-live="polite">
        {gates.map((g) => {
          const Icon = g.open ? Check : Lock;
          return (
            <li key={g.key} className={`flex items-start gap-2 rounded-xl border p-3 text-sm font-bold text-slate-900 ${g.open ? "border-emerald-200 bg-emerald-50" : "border-orange-200 bg-orange-50"}`}>
              <Icon className={`mt-0.5 size-4 shrink-0 ${g.open ? "text-emerald-600" : "text-accent-strong"}`} aria-hidden="true" />
              {t(`${g.key}${g.open ? "Yes" : "No"}`)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
