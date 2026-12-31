"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { MACHINES, TONE } from "./data";
import { DayBar } from "./day-bar";

/** Sample cycle times of the last parts, as heights in percent. */
const CYCLES = [70, 74, 69, 92, 72, 71, 76, 70, 73, 98, 72, 70];

/** The machine screen: pick any machine, read what it reports, and give a waiting stop its reason. */
export function Floor() {
  const t = useTranslations("FeaturePage.machines");
  const [at, setAt] = useState(1);
  const [reasons, setReasons] = useState<Record<number, string>>({});
  const m = MACHINES[at];
  const stopped = m.state !== "RUNNING";
  const reason = reasons[at];
  const tiles = [
    { label: t("floor.program"), value: m.program },
    { label: t("floor.rpm"), value: m.rpm === null ? null : String(m.rpm) },
    { label: t("hero.load"), value: m.load === null ? null : `${m.load}%` },
    { label: t("floor.tool"), value: m.tool },
    { label: t(m.method === "IO" ? "hero.partsOperator" : "hero.parts"), value: String(m.parts) },
    { label: t("hero.cycle"), value: m.cycle },
  ];

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {MACHINES.map((x, i) => (
          <li key={x.name}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${i === at ? "border-orange-500 bg-orange-50 shadow-md" : "border-slate-200 bg-surface hover:border-orange-300"}`}
            >
              <span className={`size-2.5 shrink-0 rounded-full ${TONE[x.state].dot}`} aria-hidden="true" />
              <span>
                <span className="block text-sm font-extrabold text-slate-900">{x.name}</span>
                <span className="block text-xs text-slate-600">{t(`states.${x.state}`)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <figure className="rounded-3xl bg-[#0b1528] p-4 shadow-2xl sm:p-5" aria-live="polite">
        <p className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
          <span className="text-lg font-extrabold text-white">
            {m.name} · <span className={TONE[m.state].text}>{t(`states.${m.state}`)}</span>
          </span>
          <span className="text-xs text-white/60">
            {t("hero.job")} {m.card} · {t(`methods.${m.method}`)}
          </span>
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {tiles.map((x) => (
            <div key={x.label} className="rounded-xl bg-white/5 p-3">
              <dt className="text-[11px] text-white/60">{x.label}</dt>
              <dd className={`mt-1 font-extrabold tabular-nums ${x.value === null ? "text-xs text-white/40" : "text-2xl text-white"}`}>{x.value ?? t("hero.notReported")}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-3 rounded-xl bg-white/5 p-3">
          <p className="text-[11px] text-white/60">{t("floor.cycles")}</p>
          {m.cycle === null ? (
            <p className="mt-2 text-xs text-white/40">{t("hero.notReported")}</p>
          ) : (
            <div className="mt-2 flex h-16 items-end gap-1" role="img" aria-label={t("floor.cycles")}>
              {CYCLES.map((h, i) => (
                <span key={`${at}-${i}`} className={`flex-1 rounded-t ${h > 85 ? "bg-red-400" : "bg-orange-400"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-3">
          <p className="mb-1.5 text-[11px] text-white/60">{t("hero.day")}</p>
          <DayBar day={m.day} label={t("hero.day")} />
        </div>

        {stopped && (
          <div className="mt-3 rounded-xl border border-amber-300/50 bg-amber-400/10 p-3">
            {reason ? (
              <p className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <Check className="size-4" aria-hidden="true" /> {t("floor.saved", { reason })}
              </p>
            ) : (
              <>
                <p className="text-sm font-bold text-white">{t("floor.why")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(t.raw("floor.reasons") as string[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setReasons({ ...reasons, [at]: r })}
                      className="cursor-pointer rounded-full border border-white/25 px-3 py-1 text-xs font-bold text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-orange-400"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        <figcaption className="mt-3 text-right text-[11px] text-white/55">{t("sample")}</figcaption>
      </figure>
    </div>
  );
}
