"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

/** The visitor changes an invoice and the bridge, and sees whether it gets an e-invoice and whether it reaches Tally. */
export function InvoiceCheck() {
  const t = useTranslations("FeaturePage.gstTally.try");
  const [on, setOn] = useState({ gstin: true, inr: true, bridge: true });
  const scope = on.gstin && on.inr;
  const results = [
    { key: "irn", ok: scope, text: scope ? t("inScope") : t("outScope") },
    { key: "tally", ok: on.bridge, text: on.bridge ? t("posts") : t("queued") },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {(["gstin", "inr", "bridge"] as const).map((k) => (
          <label key={k} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-700">
            <input type="checkbox" checked={on[k]} onChange={(e) => setOn({ ...on, [k]: e.target.checked })} className="size-4 shrink-0 cursor-pointer accent-orange-500" />
            {t(k)}
          </label>
        ))}
      </div>
      <ul className="mt-3 space-y-2" aria-live="polite">
        {results.map((r) => (
          <li key={r.key} className={`rounded-xl border p-3 text-sm font-bold ${r.ok ? "border-emerald-600 bg-emerald-50 text-slate-900" : "border-orange-200 bg-orange-50 text-slate-900"}`}>
            {r.text}
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
