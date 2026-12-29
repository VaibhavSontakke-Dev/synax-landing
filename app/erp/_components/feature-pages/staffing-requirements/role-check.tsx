"use client";

import { useState } from "react";
import { Check, Lock, MousePointerClick } from "lucide-react";
import { useTranslations } from "next-intl";
import { MOVES, ROLES } from "./flow";

/** The visitor picks a role and sees which moves of a requirement it may make. */
export function RoleCheck() {
  const t = useTranslations("FeaturePage.requirements.try");
  const status = useTranslations("FeaturePage.requirements.relay");
  const [role, setRole] = useState<number>(0);

  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl">
      <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <MousePointerClick className="size-4 text-accent-strong" aria-hidden="true" /> {t("title")}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {ROLES.map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${role === r ? "border-brand bg-brand-solid text-white" : "border-slate-300 bg-surface text-slate-700"}`}>
            {t(`role${r + 1}`)}
          </button>
        ))}
      </div>
      <ul className="mt-3 space-y-1.5" aria-live="polite">
        {MOVES.map((m) => {
          const can = (m.roles as readonly number[]).includes(role);
          const Icon = can ? Check : Lock;
          return (
            <li key={m.to} className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm font-semibold ${can ? "border-emerald-200 bg-emerald-50 text-slate-900" : "border-slate-200 bg-slate-50 text-slate-500"}`}>
              <span>{status("move", { status: status(m.to) })}</span>
              <span className="flex items-center gap-1.5 text-xs">
                <Icon className="size-3.5" aria-hidden="true" /> {t(can ? "allowed" : "blocked")}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
