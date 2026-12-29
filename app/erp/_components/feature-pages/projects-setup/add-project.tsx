"use client";

import { useEffect, useState } from "react";
import { CircleCheck, CircleDashed } from "lucide-react";
import { useTranslations } from "next-intl";

const FIELDS = ["id", "name", "billing", "end", "location", "status", "description", "technologies"] as const;

/**
 * The hero picture of Project setup: the first section of the ERP's "Add Project" form. It fills itself field by
 * field until touched; saving with a required field empty gives the ERP's own message. Sample data.
 */
export function AddProject() {
  const t = useTranslations("FeaturePage.projectSetup.form");
  const [done, setDone] = useState<boolean[]>(() => FIELDS.map((_, i) => i < 5));
  const [saved, setSaved] = useState<"" | "bad" | "good">("");
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setDone((v) => {
        const gap = v.indexOf(false);
        return gap < 0 ? FIELDS.map(() => false) : v.map((d, i) => (i === gap ? true : d));
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [held]);

  const left = done.filter((d) => !d).length;

  return (
    <figure className="rounded-3xl border border-slate-200 bg-surface p-4 text-left shadow-2xl">
      <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold text-slate-900">
        <span>{t("title")}</span>
        <span className="text-xs font-semibold text-slate-600">{t("sections")}</span>
      </p>
      <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {FIELDS.map((f, i) => (
          <button
            key={f}
            type="button"
            aria-pressed={done[i]}
            onClick={() => {
              setHeld(true);
              setSaved("");
              setDone((v) => v.map((d, k) => (k === i ? !d : d)));
            }}
            className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-orange-500 ${done[i] ? "border-slate-200 bg-slate-50" : "border-dashed border-orange-400 bg-orange-50"}`}
          >
            {done[i] ? <CircleCheck className="size-4 shrink-0 text-emerald-600" aria-hidden="true" /> : <CircleDashed className="size-4 shrink-0 text-accent-strong" aria-hidden="true" />}
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold text-slate-600">{t(f)} *</span>
              <span className="block truncate text-xs font-bold text-slate-900">{done[i] ? t(`${f}Value`) : "—"}</span>
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          setHeld(true);
          setSaved(left ? "bad" : "good");
        }}
        className="mt-2 w-full cursor-pointer rounded-xl bg-brand-solid py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
      >
        {t("save")}
      </button>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs" aria-live="polite">
        <span className={`font-bold ${saved === "bad" ? "text-accent-strong" : "text-slate-900"}`}>{saved === "bad" ? t("invalid") : saved === "good" ? t("added") : t("hint")}</span>
        <span className="text-slate-500">{t("sample")}</span>
      </figcaption>
    </figure>
  );
}
