"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const SHIFTS = ["morning", "afternoon", "evening"] as const;
type Shift = (typeof SHIFTS)[number];
const TEAMS: Record<Shift, { project: "a" | "b" | "c" | "d"; technical: number[]; voice: number[] }[]> = {
  morning: [
    { project: "a", technical: [1, 2], voice: [] },
    { project: "b", technical: [3], voice: [4] },
  ],
  afternoon: [{ project: "c", technical: [5, 6], voice: [7] }],
  evening: [{ project: "d", technical: [8], voice: [] }],
};

/** Who is on which project in each shift, split into technical and voice developers as the ERP's project form does. */
export function ShiftTeams() {
  const t = useTranslations("FeaturePage.teamHours.try");
  const [shift, setShift] = useState<Shift>("morning");
  const names = (list: number[]) => (list.length ? list.map((n) => t("developer", { n })).join(", ") : t("none"));

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SHIFTS.map((s) => (
          <button key={s} type="button" aria-pressed={shift === s} onClick={() => setShift(s)} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${shift === s ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
            {t(s)}
          </button>
        ))}
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2" aria-live="polite">
        {TEAMS[shift].map((row) => (
          <li key={row.project} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <span className="block text-sm font-extrabold text-slate-900">{t(row.project)}</span>
            <span className="mt-1 block">
              <b>{t("technical")}:</b> {names(row.technical)}
            </span>
            <span className="block">
              <b>{t("voice")}:</b> {names(row.voice)}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
