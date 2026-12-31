"use client";

import { BarChart3, CalendarCheck, FileBarChart, IdCard, Laptop, ListTodo, LogIn, LogOut, MessagesSquare, Settings2, Target, UserSearch, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../_data/products";
import { useScrollSteps } from "./use-scroll-steps";

const ROLES = ["employee", "manager", "hr"] as const;
type Role = (typeof ROLES)[number];
/** The views the scroll walks through. */
const VIEWS = [null, ...ROLES] as const;

interface Box {
  /** Word under "ProductPage.hrms.map.modules". */
  key: string;
  icon: LucideIcon;
  /** A page under /products/hrms, or a full address when it starts with "/". No page: not a link. */
  to?: string;
  /** Who works in it. */
  who: Role[];
}

/** The HRMS menu of the ERP in three layers. */
const LAYERS: { id: string; boxes: Box[]; grid: string }[] = [
  {
    id: "journey",
    grid: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-7",
    boxes: [
      { key: "recruit", icon: UserSearch, to: "recruitment", who: ["manager", "hr"] },
      { key: "interview", icon: MessagesSquare, to: "recruitment", who: ["manager", "hr"] },
      { key: "join", icon: LogIn, to: "joining-records", who: ["employee", "hr"] },
      { key: "attend", icon: CalendarCheck, to: "attendance-leave", who: ["employee", "manager", "hr"] },
      { key: "pay", icon: Wallet, to: "payroll", who: ["employee", "hr"] },
      { key: "perform", icon: Target, to: "performance-exit", who: ["employee", "manager", "hr"] },
      { key: "exit", icon: LogOut, to: "performance-exit", who: ["employee", "manager", "hr"] },
    ],
  },
  {
    id: "daily",
    grid: "grid-cols-3",
    boxes: [
      { key: "self", icon: IdCard, to: "self-service", who: ["employee", "manager"] },
      { key: "work", icon: ListTodo, to: "work-management", who: ["employee", "manager"] },
      { key: "assets", icon: Laptop, to: hrefFor("assets"), who: ["employee", "hr"] },
    ],
  },
  {
    id: "base",
    grid: "grid-cols-3",
    boxes: [
      { key: "setup", icon: Settings2, to: "shifts-policies", who: ["hr"] },
      { key: "reports", icon: FileBarChart, to: "hr-reports", who: ["manager", "hr"] },
      { key: "dashboard", icon: BarChart3, to: "hr-reports#dashboard", who: ["manager", "hr"] },
    ],
  },
];

/**
 * The whole of HRMS on one screen: what one person works in stays lit. The card stays in place while the page scrolls
 * through the views, then scrolls on; the buttons pick a view too.
 */
export function HrmsMap() {
  const t = useTranslations("ProductPage.hrms.map");
  const { active, go, track, panel, trackStyle, panelStyle } = useScrollSteps(VIEWS.length);
  const role = VIEWS[active];

  return (
    <div ref={track} style={trackStyle}>
    <div ref={panel} style={panelStyle} className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-surface p-3 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-bold text-slate-500">{t("who")}</span>
        {VIEWS.map((r, i) => (
          <button key={r ?? "all"} type="button" aria-pressed={r === role} onClick={() => go(i)} className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold sm:px-4 sm:py-1.5 sm:text-sm focus-visible:outline-2 focus-visible:outline-orange-500 ${r === role ? "border-brand-line bg-brand-solid text-white" : "border-slate-300 text-slate-700 hover:border-orange-400"}`}>
            {t(`roles.${r ?? "all"}`)}
          </button>
        ))}
      </div>

      {LAYERS.map((layer) => (
        <section key={layer.id} className="mt-2 rounded-2xl bg-slate-50 p-2 sm:mt-3 sm:p-3" aria-label={t(`layers.${layer.id}`)}>
          <h3 className="text-[11px] font-bold tracking-wider text-accent-strong uppercase">{t(`layers.${layer.id}`)}</h3>
          <ul className={`mt-1.5 grid gap-1.5 sm:mt-2 sm:gap-2 ${layer.grid}`}>
            {layer.boxes.map(({ key, icon: Icon, to, who }) => {
              const lit = !role || who.includes(role);
              const box = `flex h-full flex-col items-center justify-center gap-1 rounded-xl border-2 bg-surface px-1 py-1.5 text-center transition sm:flex-row sm:justify-start sm:gap-2 sm:px-2.5 sm:py-2 sm:text-left ${lit ? (role ? "border-orange-500 shadow-sm" : "border-slate-200") : "border-slate-200 opacity-40"}`;
              const body = (
                <>
                  <Icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[11px] leading-tight font-extrabold break-words sm:text-sm text-slate-900">{t(`modules.${key}.name`)}</span>
                    <span className="hidden text-[11px] leading-snug text-slate-500 sm:block">{t(`modules.${key}.line`)}</span>
                  </span>
                </>
              );
              return (
                <li key={key}>
                  {to ? (
                    <Link href={to.startsWith("/") ? to : `${hrefFor("hrms")}/${to}`} className={`${box} hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-orange-500`}>
                      {body}
                    </Link>
                  ) : (
                    <div className={box}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

    </div>
    </div>
  );
}
