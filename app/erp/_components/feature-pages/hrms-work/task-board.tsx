"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

const COLUMNS = ["todo", "doing", "verify", "done"] as const;
const LAST = COLUMNS.length - 1;
const TOP = ["border-t-orange-400", "border-t-sky-500", "border-t-violet-500", "border-t-emerald-500"];
/** Where each sample task starts, and when it is due: before today, today or later. */
const START = [0, 0, 0, 1, 2, 3];
const DUE = ["today", "later", "overdue", "today", "later", "done"] as const;

/**
 * The ERP's task board with everyday sample tasks. It plays by itself, one task a step, and waits while the mouse is
 * on it. The visitor can also move a task along To Do, In Progress, Verification and Done, by
 * dragging or with the arrows, and the counters above follow. Words are "FeaturePage.work.board".
 */
export function TaskBoard() {
  const t = useTranslations("FeaturePage.work.board");
  const tasks = t.raw("tasks") as { title: string; who: string }[];
  const [at, setAt] = useState<number[]>(START);
  /** The task that moved last, to point it out. */
  const [moved, setMoved] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const open = (i: number) => at[i] < LAST;
  /** The column a dragged task is over. */
  const [over, setOver] = useState<number | null>(null);
  const counts = {
    visible: tasks.length,
    today: DUE.filter((d, i) => d === "today" && open(i)).length,
    overdue: DUE.filter((d, i) => d === "overdue" && open(i)).length,
    done: at.filter((c) => c === LAST).length,
  };
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finished = at.every((c) => c === LAST);
    const id = window.setTimeout(
      () => {
        if (finished) {
          setMoved(null);
          setAt(START);
          return;
        }
        // The task closest to done goes one column further.
        const next = at.reduce((best, c, i) => (c < LAST && (best < 0 || c > at[best]) ? i : best), -1);
        setMoved(next);
        setAt(at.map((c, i) => (i === next ? c + 1 : c)));
      },
      finished ? 2600 : 1600,
    );
    return () => window.clearTimeout(id);
  }, [at, hold]);

  const place = (i: number, to: number) => (setMoved(i), setAt((now) => now.map((c, n) => (n === i ? Math.min(Math.max(to, 0), LAST) : c))));
  const move = (i: number, by: number) => place(i, at[i] + by);
  const arrow = "flex size-6 cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-surface text-slate-700 hover:border-orange-400 focus-visible:outline-2 focus-visible:outline-orange-500";

  return (
    <figure
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-surface p-3 text-left shadow-xl sm:p-4">
      <dl className="grid grid-cols-4 gap-2">
        {(["visible", "today", "overdue", "done"] as const).map((k) => (
          <div key={k} className={`rounded-xl border px-2 py-1 sm:flex sm:items-center sm:justify-between sm:px-3 ${k === "overdue" && counts.overdue ? "border-red-300" : "border-slate-200"}`}>
            <dt className="text-[10px] font-bold text-slate-500 uppercase">{t(k)}</dt>
            <dd className={`text-lg font-extrabold tabular-nums ${k === "overdue" && counts.overdue ? "text-red-600" : "text-slate-900"}`}>{counts[k]}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map((col, c) => (
          <section
            key={col}
            aria-label={t(col)}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(c);
            }}
            onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOver(null)}
            onDrop={(e) => {
              e.preventDefault();
              const i = e.dataTransfer.getData("text/plain");
              if (i !== "") place(Number(i), c);
              setOver(null);
            }}
            className={`rounded-2xl border border-t-4 p-2 transition-colors sm:min-h-[11rem] ${over === c ? "border-orange-400 bg-orange-50" : "border-slate-200 bg-slate-50"} ${TOP[c]}`}
          >
            <h2 className="flex items-center justify-between text-xs font-extrabold text-slate-900">
              {t(col)} <span className="rounded-full bg-surface px-2 text-slate-600">{at.filter((x) => x === c).length}</span>
            </h2>
            <ul className="mt-1.5 space-y-1.5">
              {tasks
                .map((task, i) => ({ task, i }))
                .filter(({ i }) => at[i] === c)
                // Done keeps three in view, the one just finished first, so the board never grows.
                .sort((x, y) => Number(y.i === moved) - Number(x.i === moved))
                .slice(0, c === LAST ? 3 : tasks.length)
                .map(({ task, i }) => (
                  <li
                    key={task.title}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", String(i));
                      e.dataTransfer.effectAllowed = "move";
                    }}
                    onDragEnd={() => setOver(null)}
                    className={`flex cursor-grab items-center gap-1.5 rounded-lg border bg-surface px-2 py-1 shadow-sm transition-colors hover:border-orange-300 active:cursor-grabbing ${i === moved ? "border-orange-500 ring-2 ring-orange-200" : "border-slate-200"}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs leading-snug font-bold text-slate-900">{task.title}</span>
                      <span className={`block truncate text-[10px] ${DUE[i] === "overdue" && c < LAST ? "font-bold text-red-600" : "text-slate-500"}`}>
                        {task.who} · {t(`due.${c === LAST ? "done" : DUE[i]}`)}
                      </span>
                    </span>
                    {c > 0 && (
                      <button type="button" aria-label={t("back", { task: task.title })} onClick={() => move(i, -1)} className={arrow} draggable={false}>
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                      </button>
                    )}
                    {c < LAST && (
                      <button type="button" aria-label={t("forward", { task: task.title })} onClick={() => move(i, 1)} className={arrow} draggable={false}>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                ))}
              {c === LAST && at.filter((x) => x === LAST).length > 3 && (
                <li className="text-center text-[11px] font-bold text-slate-500">{t("more", { n: at.filter((x) => x === LAST).length - 3 })}</li>
              )}
            </ul>
          </section>
        ))}
      </div>
      <figcaption className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>{t("hint")}</span>
        <span className="flex items-center gap-3">
          <button type="button" onClick={() => {
              setMoved(null);
              setAt(START);
            }} className="flex cursor-pointer items-center gap-1 font-bold text-brand hover:underline">
            <RotateCcw className="size-3" aria-hidden="true" /> {t("reset")}
          </button>
          {t("sample")}
        </span>
      </figcaption>
    </figure>
  );
}
