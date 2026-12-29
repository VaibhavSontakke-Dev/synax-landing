"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { CalendarClock, ClipboardCheck, IndianRupee, LayoutDashboard, ReceiptText, RefreshCw, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../_data/products";

const CHAIN: { icon: LucideIcon; sub: string }[] = [
  { icon: CalendarClock, sub: "timesheets" },
  { icon: ClipboardCheck, sub: "timesheets" },
  { icon: ReceiptText, sub: "invoices-payments" },
  { icon: IndianRupee, sub: "invoices-payments" },
];
const WATCH: { key: string; icon: LucideIcon }[] = [
  { key: "a1", icon: Users },
  { key: "a2", icon: RefreshCw },
  { key: "a4", icon: LayoutDashboard },
];

/** Hours becoming money, lit one step after another; it waits while the mouse rests on it. */
export function StaffingAfter() {
  const t = useTranslations("ProductPage.staffing.after");
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  useEffect(() => {
    if (reading) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % CHAIN.length), 2200);
    return () => window.clearTimeout(id);
  }, [active, reading]);

  return (
    <>
      <ol className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4" onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)} onPointerLeave={() => setReading(false)}>
        {CHAIN.map(({ icon: Icon, sub }, i) => {
          const lit = i === active;
          return (
            <li key={i} className={`flex flex-col rounded-2xl border p-4 shadow-sm transition-all duration-500 ${lit ? "border-orange-500 bg-orange-50 lg:-translate-y-1.5" : "border-slate-200 bg-surface"}`}>
              <span className={`h-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-orange-500" : "bg-slate-200"}`} aria-hidden="true" />
              <span className={`mt-3 flex size-10 items-center justify-center rounded-xl transition-colors ${lit ? "bg-brand-solid text-white" : "bg-sky-100 text-brand"}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{t(`c${i + 1}.title`)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{t(`c${i + 1}.copy`)}</p>
              <Link href={`${hrefFor("staffing")}/${sub}`} className="mt-auto pt-2 text-xs font-bold text-brand hover:underline">
                {t(`c${i + 1}.link`)} →
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="mt-8 mb-3 text-center text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">{t("alongside")}</p>
      <ul className="mx-auto grid max-w-5xl gap-3 md:grid-cols-3">
        {WATCH.map(({ key, icon: Icon }) => (
          <li key={key} className="flex gap-3 rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 text-accent-strong">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{t(`${key}.title`)}</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{t(`${key}.copy`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
