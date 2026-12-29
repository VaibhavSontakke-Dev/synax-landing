"use client";

import { useEffect, useState } from "react";
import { Check, ChevronsLeftRight } from "lucide-react";
import { useTranslations } from "next-intl";

/** The six scraps of "today": how each one lies on the desk, in the order of "compare.b<n>". */
const LOOKS = [
  "-rotate-3 border-slate-300 bg-surface",
  "rotate-2 border-red-300 bg-red-50",
  "-rotate-1 border-orange-200 bg-orange-100",
  "rotate-3 border-emerald-200 bg-emerald-50",
  "-rotate-2 border-orange-200 bg-orange-50",
  "rotate-1 border-slate-300 bg-surface",
];

/**
 * One picture, two days: drag the handle to wipe the clutter of today away and see the same work in Synax.
 * It sweeps by itself until the visitor takes hold. Sample data.
 */
export function BeforeAfter({ namespace, icons }: { /** "FeaturePage.<key>" */ namespace: string; icons: React.ReactNode[] }) {
  const t = useTranslations(`${namespace}.compare`);
  const [pos, setPos] = useState(55);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const id = window.setInterval(() => setPos(Math.round(52 + 30 * Math.sin(++tick / 22))), 80);
    return () => window.clearInterval(id);
  }, [held]);

  const jump = (to: number) => {
    setHeld(true);
    setPos(to);
  };
  const tab = "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

  return (
    <figure>
      <div className="mb-3 flex items-center justify-center gap-2">
        <button type="button" onClick={() => jump(100)} className={`${tab} ${pos > 50 ? "bg-red-50 text-red-700 ring-1 ring-red-300" : "text-slate-600"}`}>
          {t("today")}
        </button>
        <ChevronsLeftRight className="size-4 text-slate-500" aria-hidden="true" />
        <button type="button" onClick={() => jump(0)} className={`${tab} ${pos <= 50 ? "bg-brand-solid text-white" : "text-slate-600"}`}>
          {t("synax")}
        </button>
      </div>

      <div className="relative h-[21rem] overflow-hidden rounded-3xl border border-slate-200 shadow-2xl sm:h-[17rem]">
        {/* Today: everything in a different place */}
        <ul className="absolute inset-0 grid grid-cols-2 content-center gap-3 bg-slate-100 p-4 sm:grid-cols-3 sm:gap-6 sm:p-8">
          {LOOKS.map((look, i) => (
            <li key={i} className={`flex min-h-20 flex-col gap-1.5 rounded-xl border p-3 text-left shadow-md ${look}`}>
              <span className="text-slate-600" aria-hidden="true">{icons[i]}</span>
              <span className="text-[11px] leading-snug font-semibold text-slate-800 sm:text-sm">{t(`b${i + 1}`)}</span>
            </li>
          ))}
        </ul>

        {/* With Synax: the same work, in order. Shown from the handle to the right edge. */}
        <ul className="absolute inset-0 grid grid-cols-2 content-center gap-3 bg-sky-50 p-4 sm:gap-4 sm:p-8" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="rounded-xl border border-sky-200 bg-surface p-3 text-left shadow-sm sm:p-4">
              <span className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-brand uppercase">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white dark:text-[#0b1220]">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {t(`h${n}`)}
              </span>
              <span className="mt-2 block text-xs font-bold text-slate-900 sm:text-base">{t(`v${n}`)}</span>
              <span className="mt-0.5 block text-[11px] text-slate-600 sm:text-xs">{t(`d${n}`)}</span>
            </li>
          ))}
        </ul>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          aria-label={t("label")}
          onPointerDown={() => setHeld(true)}
          onKeyDown={() => setHeld(true)}
          onChange={(e) => setPos(Number(e.target.value))}
          className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-accent-strong peer-focus-visible:w-2" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-strong text-white dark:text-[#0b1220] shadow-lg ring-4 ring-orange-200">
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>
      </div>
      <figcaption className="mt-2 flex justify-between gap-3 text-[11px] text-slate-500">
        <span>{t("hint")}</span>
        <span>{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
