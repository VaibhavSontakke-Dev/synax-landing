"use client";

import { useState } from "react";
import { MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";

const SHIFTS = ["morning", "afternoon", "evening"] as const;
const START = { morning: 9, afternoon: 14, evening: 19 };

/** The schedule section in small: shift, working hours and monthly paid leave (0 to 10, as in the ERP). */
export function ShiftDay() {
  const t = useTranslations("FeaturePage.projectContract.try");
  const [shift, setShift] = useState<(typeof SHIFTS)[number]>("morning");
  const [hours, setHours] = useState(9);
  const [leave, setLeave] = useState(1);
  const clock = (h: number) => `${String(h % 24).padStart(2, "0")}:00`;
  const box = "rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600";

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
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={box}>
          {t("hours", { n: hours })}
          <input type="range" min={4} max={12} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
        <label className={box}>
          {t("leave", { n: leave })}
          <input type="range" min={0} max={10} value={leave} onChange={(e) => setLeave(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-orange-500" />
        </label>
      </div>
      <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-bold text-slate-900" aria-live="polite">
        {t("result", { shift: t(shift), from: clock(START[shift]), to: clock(START[shift] + hours), leave })}
      </p>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
