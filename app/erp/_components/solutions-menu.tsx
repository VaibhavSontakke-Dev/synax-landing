"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, MessageSquare, Plus } from "lucide-react";
import { slug } from "@/i18n/slug";
import { Link, usePathname } from "@/i18n/navigation";
import { MENU_SOLUTIONS as SOLUTIONS, MENU_SOLUTION_GROUPS as SOLUTION_GROUPS } from "../_data/solutions";
import { SOLUTION_PATHS } from "../_data/solution-paths";
import { useDemo } from "./demo-provider";
import { SOLUTION_ICON } from "./solution-icons";
import { TONE } from "./route-tone";

/**
 * The Services popup in the header: the services on the left, and for the one you point at, the problem it solves and
 * the modules to switch on first. The words are the ones /solutions already uses ("Solutions", "SolutionPaths",
 * "SolutionsPage.start", "Modules"). The phone menu stays the plain list in site-nav.tsx.
 */

const HEADING = "text-[11px] font-bold tracking-wider text-slate-500 uppercase";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

export function SolutionsMenu({ className }: { className: string }) {
  const t = useTranslations("Nav");
  const ts = useTranslations("Solutions");
  const tg = useTranslations("SolutionGroups");
  const tpath = useTranslations("SolutionPaths");
  const tstart = useTranslations("SolutionsPage.start");
  const tm = useTranslations("Modules");
  const tp = useTranslations("Products");
  const { openDemo } = useDemo();
  const pathname = usePathname();
  const [picked, setPicked] = useState<string | null>(null);
  // Only a service's own /solutions/<slug> page counts as "here" (Staffing's product page belongs to Products).
  const current = SOLUTIONS.find((s) => s.href.startsWith("/solutions/") && pathname === s.href);
  const s = SOLUTIONS.find((x) => x.key === picked) ?? current ?? SOLUTIONS[0];
  const path = SOLUTION_PATHS[s.key];

  return (
    // A click leaves focus inside the panel, which would hold it open after the page changes, so let go of it.
    <div
      className={className}
      onClick={() => (document.activeElement as HTMLElement | null)?.blur()}
      onMouseLeave={() => setPicked(null)}
    >
      <div className="grid grid-cols-[18rem_1fr] gap-5 p-5">
        <div>
          {SOLUTION_GROUPS.map((g, gi) => (
            <div key={g.id} className={gi > 0 ? "mt-3" : ""}>
              <p className={`${HEADING} border-b border-slate-200 pb-2`}>{tg(`${g.id}.label`)}</p>
              <ul className="mt-2 space-y-1">
                {SOLUTIONS.filter((x) => x.group === g.id).map((x) => {
                  const Icon = SOLUTION_ICON[x.key];
                  return (
                    <li key={x.key}>
                      <Link
                        href={x.href}
                        onMouseEnter={() => setPicked(x.key)}
                        onFocus={() => setPicked(x.key)}
                        aria-current={current?.key === x.key ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-xl p-1.5 transition-colors ${x.key === s.key ? "bg-slate-100" : "hover:bg-slate-50"} ${FOCUS}`}
                      >
                        <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${TONE[x.tone].tile}`}>
                          <Icon className="size-[18px]" aria-hidden="true" />
                        </span>
                        <span className="text-[13px] leading-snug font-bold text-slate-900">{ts(`${x.key}.title`)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          <p className="text-lg font-extrabold text-slate-900">{ts(`${s.key}.title`)}</p>
          <p className="text-xs font-medium text-slate-500">{ts(`${s.key}.short`)}</p>

          <p className="mt-4 rounded-lg border border-orange-200 bg-orange-50/70 px-3 py-2.5 text-[13px] leading-snug text-slate-700">
            <span className={`${HEADING} mb-1 block`}>{tstart("whatHurts")}</span>
            {tpath(`${s.key}.pain`)}
          </p>

          <p className={`${HEADING} mt-4`}>{tstart("startWith")}</p>
          <ol className="mt-2 space-y-1.5">
            {path.start.map((m, n) => (
              <li key={m} className="flex items-center gap-2 text-[13px] font-semibold text-slate-800">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-solid text-[11px] text-white">{n + 1}</span>
                {tm(slug(m))}
              </li>
            ))}
          </ol>

          <p className={`${HEADING} mt-4`}>{tstart("thenAdd")}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {path.then.map((m) => (
              <li key={m} className="flex items-center gap-1 rounded-md border border-dashed border-slate-300 px-2 py-1 text-xs font-medium text-slate-700">
                <Plus className="size-3 text-slate-500" aria-hidden="true" />
                {tm(slug(m))}
              </li>
            ))}
          </ul>

          <Link href={s.href} className={`mt-4 flex w-fit items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}>
            {s.href.startsWith("/solutions/") ? tstart("seeIndustry") : tstart("seeProduct", { name: tp(`${s.product}.name`) })}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mx-3 mb-3 flex flex-wrap items-center gap-x-7 gap-y-2 rounded-xl bg-sky-50 px-4 py-2.5">
        <Link href="/solutions" className={`flex items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}>
          {t("seeSolutions")} <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
        <Link href="/contact" className={`flex items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}>
          <MessageSquare className="size-3.5" aria-hidden="true" /> {t("menu.contact")}
        </Link>
        <button
          type="button"
          onClick={() => openDemo()}
          className={`ml-auto cursor-pointer rounded-lg bg-brand-solid px-4 py-2 text-[13px] font-semibold text-white hover:bg-brand-solid-hover ${FOCUS}`}
        >
          {t("scheduleDemo")}
        </button>
      </div>
    </div>
  );
}
