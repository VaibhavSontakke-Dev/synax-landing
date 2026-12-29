"use client";

import { useEffect, useState } from "react";
import { MousePointerClick, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

/** Three sample jobs: seats asked for, and each candidate's stage (0 Applied … 4 Joined). */
const ROLES = [
  { seats: 3, people: { RK: 0, SP: 0, AM: 1, VN: 1, NK: 2, MS: 4 } },
  { seats: 1, people: { DJ: 0, PT: 1, AS: 3 } },
  { seats: 2, people: { KM: 0, LR: 0, HB: 2 } },
] as const;
const JOINED = 4;
const STAGES = [0, 1, 2, 3, 4];

type People = Record<string, number>;
const start = (role: number): People => ({ ...ROLES[role].people });

/**
 * The visitor runs the hiring: pick a job, click a candidate to move them one stage on, and watch the seats
 * fill. Until the first click it plays by itself. Sample data.
 */
export function HiringSimulator() {
  const t = useTranslations("FeaturePage.recruitment");
  const [role, setRole] = useState(0);
  const [people, setPeople] = useState<People>(() => start(0));
  const [last, setLast] = useState("NK");
  const [held, setHeld] = useState(false);

  const { seats } = ROLES[role];
  const filled = Object.values(people).filter((s) => s === JOINED).length;
  const canMove = (who: string) => people[who] < JOINED && !(people[who] === JOINED - 1 && filled >= seats);

  const move = (who: string) => {
    if (!canMove(who)) return;
    setPeople((p) => ({ ...p, [who]: p[who] + 1 }));
    setLast(who);
  };
  const pick = (next: number) => {
    setRole(next);
    setPeople(start(next));
    setLast(Object.keys(ROLES[next].people).at(-1) ?? "");
  };

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setPeople((p) => {
        const done = Object.values(p).filter((s) => s === JOINED).length >= ROLES[role].seats;
        // The candidate furthest along goes next; a full job starts again.
        const who = Object.keys(p).filter((k) => p[k] < JOINED).sort((a, b) => p[b] - p[a])[0];
        if (done || !who) return start(role);
        setLast(who);
        return { ...p, [who]: p[who] + 1 };
      });
    }, 1800);
    return () => window.clearInterval(id);
  }, [held, role]);

  const stage = people[last] ?? 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-3 text-slate-900 shadow-2xl sm:p-4" onPointerDown={() => setHeld(true)} onKeyDown={() => setHeld(true)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {ROLES.map((r, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === role}
              onClick={() => pick(i)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${i === role ? "border-brand-line bg-brand-solid text-white" : "border-slate-200 text-slate-600 hover:bg-sky-50"}`}
            >
              {t(`sim.r${i + 1}`)} · {t("sim.seats", { n: r.seats })}
            </button>
          ))}
        </div>
        <p className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold text-accent-strong">
          {filled >= seats ? t("sim.full") : t("board.open", { n: seats - filled })}
        </p>
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-600">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("sim.hint")}
      </p>

      <ol className="mt-2 grid grid-cols-5 gap-1.5 sm:gap-2.5">
        {STAGES.map((i) => (
          <li key={i} className={`min-h-36 rounded-xl border p-1 transition-colors duration-300 sm:p-2 ${i === stage ? "border-brand-line bg-sky-50" : "border-slate-200 bg-slate-50"}`}>
            <p className="truncate text-center text-[9px] font-bold tracking-tight text-slate-600 sm:text-xs sm:tracking-normal">{t(`board.c${i + 1}`)}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {Object.keys(people)
                .filter((who) => people[who] === i)
                .map((who) => (
                  <button
                    key={who}
                    type="button"
                    onClick={() => move(who)}
                    disabled={!canMove(who)}
                    aria-label={i < JOINED ? t("sim.move", { who, stage: t(`board.c${i + 2}`) }) : who}
                    className={`flex size-8 items-center justify-center rounded-full border text-[11px] font-bold transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 enabled:cursor-pointer enabled:hover:scale-110 sm:size-11 ${i === JOINED ? "border-emerald-200 bg-emerald-50 text-emerald-700" : who === last ? "border-transparent bg-accent-strong text-white dark:text-[#0b1220] ring-4 ring-orange-200" : "border-slate-300 bg-surface text-slate-700"}`}
                  >
                    {who}
                  </button>
                ))}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p className="min-w-0 flex-1 basis-56 text-sm" aria-live={held ? "polite" : "off"}>
          <span className="block font-bold text-slate-900">{t("sim.status", { who: last, stage: t(`board.c${stage + 1}`) })}</span>
          <span className="block text-xs text-slate-600">{t(`sim.s${stage + 1}`)}</span>
        </p>
        <div className="flex items-center gap-2">
          {Array.from({ length: seats }, (_, n) => (
            <span key={n} className={`h-3 w-8 rounded-full transition-colors duration-300 ${n < filled ? "bg-emerald-600" : "bg-slate-200"}`} />
          ))}
          <span className="text-xs font-bold text-slate-700">{t("board.filled", { n: filled, total: seats })}</span>
        </div>
        <button type="button" onClick={() => pick(role)} className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand hover:underline">
          <RotateCcw className="size-3.5" aria-hidden="true" /> {t("sim.reset")}
        </button>
      </div>
      <p className="mt-1.5 text-right text-[11px] text-slate-500">{t("board.sample")}</p>
    </div>
  );
}
