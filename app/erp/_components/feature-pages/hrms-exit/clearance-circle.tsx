"use client";

import { useEffect, useState } from "react";
import { Check, LaptopMinimal, Package, UserRound, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";

/** The four desks a sample leaver must clear, with the corner of the circle each one sits in. */
const DESKS = [
  { Icon: LaptopMinimal, at: "left-0 top-0" },
  { Icon: Package, at: "right-0 top-0" },
  { Icon: Wallet, at: "right-0 bottom-0" },
  { Icon: UserRound, at: "left-0 bottom-0" },
];

/**
 * The hero picture of Performance & exit: a leaving employee in the middle of a ring of clearance desks. Each tap
 * clears a desk and closes a quarter of the ring. It plays by itself until touched. Sample data.
 */
export function ClearanceCircle() {
  const t = useTranslations("FeaturePage.exit.ring");
  const [done, setDone] = useState<number[]>([0]);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setDone((d) => (d.length === DESKS.length ? [] : [...d, DESKS.findIndex((_, i) => !d.includes(i))])), 1700);
    return () => window.clearInterval(id);
  }, [held]);

  const clear = done.length === DESKS.length;
  const toggle = (i: number) => {
    setHeld(true);
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  };

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-2xl">
      <div className="relative mx-auto h-[19rem] max-w-2xl">
        <svg viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" strokeWidth="5" className="stroke-slate-200" />
          <circle cx="50" cy="50" r="44" fill="none" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray={`${done.length * 25} 100`} transform="rotate(-90 50 50)" className={`transition-all duration-700 ${clear ? "stroke-emerald-600" : "stroke-orange-500"}`} />
        </svg>

        {/* The leaver */}
        <div className={`absolute top-1/2 left-1/2 flex size-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center transition-colors duration-500 ${clear ? "bg-emerald-600 text-white dark:text-[#0b1220]" : "bg-sky-50 text-slate-900"}`}>
          <p className="text-2xl font-extrabold">{t("who")}</p>
          <p className="text-xs font-semibold opacity-80">{t("day")}</p>
          <p className="mt-1.5 px-4 text-xs font-bold" aria-live="polite">
            {clear ? t("ready") : t("pending", { n: DESKS.length - done.length })}
          </p>
        </div>

        {DESKS.map(({ Icon, at }, i) => {
          const ok = done.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={ok}
              className={`absolute ${at} flex w-32 cursor-pointer flex-col items-center gap-1 rounded-2xl border p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-orange-500 sm:w-44 ${ok ? "border-emerald-200 bg-emerald-50" : "border-orange-200 bg-orange-50"}`}
            >
              <span className={`flex size-9 items-center justify-center rounded-full text-white ${ok ? "bg-emerald-600" : "bg-brand-solid"}`}>
                {ok ? <Check className="size-5" strokeWidth={3} aria-hidden="true" /> : <Icon className="size-4" aria-hidden="true" />}
              </span>
              <span className="text-xs font-bold text-slate-900 sm:text-sm">{t(`d${i + 1}`)}</span>
              <span className="text-[11px] text-slate-600">{ok ? t("cleared") : t(`w${i + 1}`)}</span>
            </button>
          );
        })}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
