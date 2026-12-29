"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** The ERP opens "propose new end date" this many days before the contract ends, or when no contract is uploaded. */
const WINDOW = 15;
const FRAMES = [45, 30, 15, 6];

/**
 * The hero picture of Contract & schedule: a project's contract counting down, its signed copy, and the renewal that
 * opens near the end, with the ERP's own rule and message. It counts down until touched. Sample data.
 */
export function ContractWatch() {
  const t = useTranslations("FeaturePage.projectContract.watch");
  const [days, setDays] = useState(FRAMES[1]);
  const [signed, setSigned] = useState(true);
  const [date, setDate] = useState(false);
  const [file, setFile] = useState(false);
  const [sent, setSent] = useState<"" | "bad" | "good">("");
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 1;
    const id = window.setInterval(() => {
      n = (n + 1) % FRAMES.length;
      setDays(FRAMES[n]);
    }, 2200);
    return () => window.clearInterval(id);
  }, [held]);

  const open = days <= WINDOW || !signed;
  const touch = () => {
    setHeld(true);
    setSent("");
  };
  const pick = (on: boolean) =>
    `cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${on ? "border-emerald-600 bg-emerald-600 text-white dark:text-[#0b1220]" : "border-slate-300 bg-surface text-slate-700"}`;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold text-slate-900">{t("title")}</p>
        <button
          type="button"
          aria-pressed={signed}
          onClick={() => {
            touch();
            setSigned(!signed);
          }}
          className={pick(signed)}
        >
          {t(signed ? "signed" : "notSigned")}
        </button>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full transition-all ${days <= WINDOW ? "bg-accent-strong" : "bg-brand-solid"}`} style={{ width: `${100 - (Math.min(days, 90) / 90) * 85}%` }} />
      </div>
      <label className="mt-2 block text-xs font-semibold text-slate-600">
        {t("days", { n: days })}
        <input
          type="range"
          min={0}
          max={90}
          value={days}
          onChange={(e) => {
            touch();
            setDays(Number(e.target.value));
          }}
          className="mt-1 w-full cursor-pointer accent-orange-500"
        />
      </label>
      <div className={`mt-2 rounded-2xl border p-3 ${open ? "border-orange-300 bg-orange-50" : "border-slate-200 bg-slate-50"}`}>
        <p className="text-xs font-extrabold text-slate-900">{t("propose")}</p>
        <p className="text-[11px] font-semibold text-slate-600">{t(open ? "openText" : "closedText")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {(
            [
              ["newDate", date, setDate],
              ["newFile", file, setFile],
            ] as const
          ).map(([key, on, set]) => (
            <button
              key={key}
              type="button"
              disabled={!open}
              aria-pressed={on}
              onClick={() => {
                touch();
                set(!on);
              }}
              className={`${pick(on)} disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {t(key)}
            </button>
          ))}
          <button
            type="button"
            disabled={!open}
            onClick={() => {
              setHeld(true);
              setSent(date && file ? "good" : "bad");
            }}
            className="ml-auto cursor-pointer rounded-lg bg-brand-solid px-3 py-1.5 text-xs font-bold text-white focus-visible:outline-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t("submit")}
          </button>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs" aria-live="polite">
        <span className={`font-bold ${sent === "bad" ? "text-accent-strong" : "text-slate-900"}`}>{sent === "bad" ? t("need") : sent === "good" ? t("done") : t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
