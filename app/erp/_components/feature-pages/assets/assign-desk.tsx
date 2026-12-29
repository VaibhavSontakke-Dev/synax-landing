"use client";

import { useEffect, useState } from "react";
import { Headphones, Keyboard, Laptop, Monitor, Mouse, Plug, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
const ITEMS = [
  { id: "charger", Icon: Plug },
  { id: "headphone", Icon: Headphones },
  { id: "mobile", Icon: Smartphone },
  { id: "screen", Icon: Monitor },
  { id: "keyboard", Icon: Keyboard },
  { id: "mouse", Icon: Mouse },
];
const STATUSES = ["active", "inactive", "returned"] as const;

/**
 * The hero picture of Assignment: the ERP's "Assign Asset" form as a desk kit. One primary asset, each accessory
 * Provided or Not Provided, and the assignment's status. Accessories switch on by themselves until touched.
 */
export function AssignDesk() {
  const t = useTranslations("FeaturePage.assetAssign.hero");
  const [given, setGiven] = useState([true, false, false, false, false, false]);
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("active");
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setGiven((v) => {
        const gap = v.indexOf(false);
        return gap < 0 ? v.map((_, i) => i === 0) : v.map((g, i) => g || i === gap);
      });
    }, 1300);
    return () => window.clearInterval(id);
  }, [held]);

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
          <Laptop className="mx-auto size-10 text-brand" aria-hidden="true" />
          <p className="mt-1 text-sm font-extrabold text-slate-900">ASTLTPKHD001</p>
          <p className="text-[11px] font-semibold text-slate-600">{t("primary")}</p>
          <p className="mt-2 text-xs font-bold text-slate-900">{t("employee")}</p>
          <p className="text-[11px] text-slate-600">{t("project")}</p>
        </div>
        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {ITEMS.map(({ id, Icon }, i) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={given[i]}
                onClick={() => {
                  setHeld(true);
                  setGiven((v) => v.map((g, k) => (k === i ? !g : g)));
                }}
                className={`w-full cursor-pointer rounded-xl border p-2 text-center focus-visible:outline-2 focus-visible:outline-orange-500 ${given[i] ? "border-emerald-200 bg-emerald-50" : "border-dashed border-slate-300 bg-surface"}`}
              >
                <Icon className={`mx-auto size-5 ${given[i] ? "text-emerald-600" : "text-slate-400"}`} aria-hidden="true" />
                <span className="block text-xs font-bold text-slate-900">{t(id)}</span>
                <span className="block text-[10px] font-semibold text-slate-600">{t(given[i] ? "provided" : "notProvided")}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-600">{t("status")}</span>
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={status === s}
            onClick={() => {
              setHeld(true);
              setStatus(s);
            }}
            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${status === s ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}
          >
            {t(s)}
          </button>
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900">{t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
