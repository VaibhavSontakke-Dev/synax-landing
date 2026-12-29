"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Check, FileText, Fingerprint, LaptopMinimal } from "lucide-react";
import { useTranslations } from "next-intl";

/** What the employee can tap, in the order of the questions at the HR desk. */
const APPS = [CalendarDays, Fingerprint, FileText, LaptopMinimal];

/**
 * The hero picture of Self-service: an employee's phone beside the HR desk. Each tap on the phone answers one of
 * the questions waiting at the desk. It plays by itself until touched. Sample data.
 */
export function PhoneDesk() {
  const t = useTranslations("FeaturePage.selfService.desk");
  const [done, setDone] = useState<number[]>([0]);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setDone((d) => (d.length === APPS.length ? [] : [...d, d.length])), 1800);
    return () => window.clearInterval(id);
  }, [held]);

  const last = done.at(-1);
  const waiting = APPS.length - done.length;
  const tap = (i: number) => {
    setHeld(true);
    setDone((d) => [...d.filter((x) => x !== i), i]);
  };

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="grid gap-4 sm:grid-cols-[1fr_15rem]">
        {/* The employee's phone: dark frame, side button, camera island and home bar */}
        <div className="relative mx-auto flex w-full max-w-60 flex-col rounded-[2.5rem] sm:order-last border-[6px] border-slate-800 bg-slate-50 px-3 pt-2 pb-2 shadow-xl">
          <span className="absolute top-20 -right-[9px] h-12 w-[3px] rounded-r bg-slate-800" aria-hidden="true" />
          <span className="mx-auto block h-4 w-20 rounded-full bg-slate-800" aria-hidden="true" />
          <p className="my-2 text-center text-sm font-extrabold text-slate-900">{t("phone")}</p>
          <div className="flex flex-1 flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            {APPS.map((Icon, i) => (
              <button
                key={i}
                type="button"
                onClick={() => tap(i)}
                aria-pressed={done.includes(i)}
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border p-2 text-center text-[11px] leading-tight font-bold transition-all focus-visible:outline-2 focus-visible:outline-orange-500 ${last === i ? "scale-105 border-orange-500 bg-orange-50 text-slate-900" : "border-slate-200 bg-surface text-slate-700 hover:bg-sky-50"}`}
              >
                <Icon className="size-6 text-brand" aria-hidden="true" />
                {t(`app${i + 1}`)}
              </button>
            ))}
          </div>
          <p className="mt-auto flex min-h-16 items-center justify-center rounded-2xl bg-brand-solid px-2 text-center text-xs font-semibold text-white" aria-live="polite">
            {last === undefined ? t("tap") : t(`r${last + 1}`)}
          </p>
          </div>
          <span className="mx-auto mt-2 block h-1 w-16 rounded-full bg-slate-400" aria-hidden="true" />
        </div>

        {/* The HR desk */}
        <div className="flex flex-col">
          <p className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
            {t("desk")}
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${waiting ? "bg-orange-50 text-accent-strong" : "bg-emerald-600 text-white dark:text-[#0b1220]"}`}>
              {waiting ? t("waiting", { n: waiting }) : t("clear")}
            </span>
          </p>
          <ul className="mt-2 flex flex-1 flex-col justify-center gap-2">
            {APPS.map((_, i) => {
              const answered = done.includes(i);
              return (
                <li key={i} className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors duration-500 ${answered ? "border-emerald-200 bg-emerald-50 text-slate-500" : "border-orange-200 bg-orange-50 text-slate-900"}`}>
                  <span className={answered ? "line-through" : ""}>{t(`q${i + 1}`)}</span>
                  {answered ? (
                    <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> {t("self")}
                    </span>
                  ) : null}
                </li>
              );
            })}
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
