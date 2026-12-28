"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, CircleAlert } from "lucide-react";
import { DemoButton } from "../../demo-buttons";
import { ProblemArt } from "./problem-art";

/** The problems shown here: the words are the ones the Precision and Rubber pages already use ("Industries.<slug>.ch<n>"). */
const PROBLEMS = [
  "precision-cnc-machining.ch1",
  "precision-cnc-machining.ch3",
  "rubber-polymer-moulding.ch2",
  "precision-cnc-machining.ch4",
] as const;

/**
 * Four problems on the left, their picture on the right. The picture walks through them by itself; pointing at or
 * ticking a problem lights up its part of the picture. Nothing is stored or sent.
 */
export function ProblemBoard() {
  const t = useTranslations("ProductPage.precision.problems");
  const ti = useTranslations("Industries");
  const [picked, setPicked] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % PROBLEMS.length), 2600);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-12">
      <div onMouseLeave={() => setHeld(false)}>
        <ul className="space-y-3">
          {PROBLEMS.map((key, i) => {
            const on = picked.includes(key);
            const lit = i === active;
            const show = () => {
              setActive(i);
              setHeld(true);
            };
            return (
              <li key={key}>
                <button
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={show}
                  onFocus={show}
                  onClick={() => {
                    show();
                    setPicked((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));
                  }}
                  className={`flex w-full cursor-pointer items-start gap-4 rounded-2xl border border-l-4 p-4 text-left shadow-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${lit ? "border-orange-400 border-l-orange-600 bg-orange-50 lg:translate-x-1.5" : "border-slate-200 border-l-orange-200 bg-surface"}`}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
                    {on ? <Check className="size-5" strokeWidth={3} aria-hidden="true" /> : <CircleAlert className="size-5" aria-hidden="true" />}
                  </span>
                  <span>
                    <span className="block text-base font-bold text-slate-900">{ti(`${key}.title`)}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{ti(`${key}.text`)}</span>
                    <span className="mt-1.5 block text-[13px] font-bold text-accent-strong">{on ? t("picked") : t("pick")}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p aria-live="polite" className="text-sm font-semibold text-slate-800">
            {picked.length ? t("count", { n: picked.length }) : t("countNone")}
          </p>
          {picked.length ? <DemoButton product="Manufacturing ERP" /> : null}
        </div>
      </div>
      <div className="order-first lg:order-none">
        <ProblemArt active={active} />
      </div>
    </div>
  );
}
