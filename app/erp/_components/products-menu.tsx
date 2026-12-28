"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  ArrowRight, Banknote, BarChart3, FolderKanban, History, Laptop, ListChecks, TriangleAlert, Undo2, Boxes, Briefcase, CalendarCheck, ClipboardList, Clock, Factory, Fingerprint, FlaskConical,
  Gauge, IdCard, MessageSquare, Play, Receipt, Route, ShieldCheck, Sparkles, Target, UserCheck, UserPlus, UserSearch, Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { ERP_SUPPORTS, MAIN_PRODUCT_ROUTES, routeFor, type ProductRoute } from "../_data/products";
import { useDemo } from "./demo-provider";

/**
 * The Products popup in the header: the three products on the left, the key features of the one you point at in
 * the middle, the overview video on the right, and the next steps along the bottom. Words: "Products" and
 * "Nav.menu" in messages/*.json. The phone menu stays the plain list in site-nav.tsx.
 */

type MainKey = "precision" | "hrms" | "staffing" | "projects" | "assets";

/** One picture per product: a frame of its film, or a drawn panel where there is no film yet (no play button then). */
const THUMB: Partial<Record<MainKey, string>> = {
  precision: "/videos/manufacturing-crisis-4-thumb.webp",
  hrms: "/videos/hrms-payday-shift-thumb.webp",
  staffing: "/videos/staffing-monday-golive-thumb.webp",
  projects: "/videos/project-ended-friday-thumb.webp",
  assets: "/videos/asset-who-has-it-thumb.webp",
};

/** The films that play inside the card. A product without one shows its picture only. */
const FILM: Partial<Record<MainKey, string>> = {
  precision: "/videos/manufacturing-crisis-4.mp4",
  hrms: "/videos/hrms-payday-shift.mp4",
  staffing: "/videos/staffing-monday-golive.mp4",
  projects: "/videos/project-ended-friday.mp4",
  assets: "/videos/asset-who-has-it.mp4",
};

/** Icons of the six features of each product, in the order of Nav.menu.<product>.f1–f6. */
const FEATURE_ICONS: Record<MainKey, LucideIcon[]> = {
  precision: [Route, Gauge, Boxes, ShieldCheck, Receipt, FlaskConical],
  hrms: [IdCard, Fingerprint, CalendarCheck, Clock, Banknote, Target],
  staffing: [ClipboardList, UserSearch, UserPlus, UserCheck, Clock, Receipt],
  projects: [ClipboardList, CalendarCheck, Receipt, Banknote, BarChart3, TriangleAlert],
  assets: [Laptop, IdCard, ShieldCheck, UserCheck, Undo2, History],
};

const STYLE: Record<MainKey, { Icon: LucideIcon; tile: string; banner: string }> = {
  precision: { Icon: Factory, tile: "bg-[#059669]", banner: "from-emerald-600 to-sky-700" },
  hrms: { Icon: Users, tile: "bg-blue-600", banner: "from-blue-600 to-indigo-800" },
  staffing: { Icon: Briefcase, tile: "bg-orange-600", banner: "from-orange-500 to-rose-700" },
  projects: { Icon: FolderKanban, tile: "bg-[#7c3aed]", banner: "from-violet-600 to-indigo-800" },
  assets: { Icon: Laptop, tile: "bg-teal-600", banner: "from-teal-600 to-cyan-800" },
};

const href = (r: ProductRoute) => `${r.base}/${r.slug}`;
const HEADING = "border-b border-slate-200 pb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";

export function ProductsMenu({ className }: { className: string }) {
  const t = useTranslations("Nav");
  const tm = useTranslations("Nav.menu");
  const tp = useTranslations("Products");
  const { openDemo, openTour } = useDemo();
  const pathname = usePathname();
  const current = MAIN_PRODUCT_ROUTES.find((r) => pathname.startsWith(href(r)));
  const [picked, setPicked] = useState<MainKey | null>(null);
  const key = picked ?? (current?.key as MainKey | undefined) ?? "precision";
  const { banner } = STYLE[key];
  const film = FILM[key];
  // The same film as the Watch overview button on that product page.
  const tourTitle = `${routeFor(key).name} Tour${key === "precision" ? " 4" : ""}`;

  // The panel stays in the page while closed, so a film is only added once someone points at it. It plays muted
  // (browsers block sound on hover); a click opens the full player.
  const [playing, setPlaying] = useState(false);
  const stop = () => setPlaying(false);
  const preview = (k: MainKey) => {
    setPicked(k);
    // The card is only shown on wide screens; no autoplay for people who ask for less motion.
    setPlaying(window.matchMedia("(min-width: 80rem) and (prefers-reduced-motion: no-preference)").matches);
  };

  return (
    // A click leaves focus inside the panel, which would hold it open after the page changes, so let go of it.
    <div
      className={className}
      onClick={() => {
        stop();
        (document.activeElement as HTMLElement | null)?.blur();
      }}
      onMouseLeave={() => {
        setPicked(null);
        stop();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.matches(":hover")) stop();
      }}
    >
      <div className="grid grid-cols-[15rem_1fr] gap-5 p-5 xl:grid-cols-[15rem_1fr_15rem]">
        <div>
          <p className={HEADING}>{tm("products")}</p>
          <ul className="mt-3 space-y-2">
            {MAIN_PRODUCT_ROUTES.map((r) => {
              const k = r.key as MainKey;
              const s = STYLE[k];
              const on = k === key;
              return (
                <li key={k}>
                  <Link
                    href={href(r)}
                    onMouseEnter={() => preview(k)}
                    onFocus={() => preview(k)}
                    aria-current={pathname === href(r) ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl p-2 transition-colors ${on ? "bg-slate-100" : "hover:bg-slate-50"} ${FOCUS}`}
                  >
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg text-white ${s.tile}`}>
                      <s.Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-[13px] leading-snug font-bold text-slate-900">{tp(`${k}.name`)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 flex gap-2 rounded-xl border border-orange-100 bg-orange-50/60 p-2.5 text-[11px] leading-snug text-slate-600">
            <Sparkles className="size-4 shrink-0 text-orange-600" aria-hidden="true" />
            <span>
              <span className="block font-bold text-slate-900">{t("aiFeatureTitle")}</span>
              {tm("ai")}
            </span>
          </p>
        </div>

        <div>
          <p className={HEADING}>{tm("features")}</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4">
            {FEATURE_ICONS[key].map((F, i) => (
              <li key={`${key}-${i}`} className="flex gap-2.5">
                <F className="mt-0.5 size-[18px] shrink-0 text-brand" aria-hidden="true" />
                <span>
                  <span className="block text-[13px] font-bold text-slate-900">{tm(`${key}.f${i + 1}.title`)}</span>
                  <span className="mt-0.5 block text-xs leading-snug font-medium text-slate-500">{tm(`${key}.f${i + 1}.text`)}</span>
                </span>
              </li>
            ))}
          </ul>
          {key === "precision" ? (
            <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              {t("erpSupports")}:
              {ERP_SUPPORTS.map((s) => (
                <Link
                  key={s.key}
                  href={s.href}
                  className={`rounded-full border border-emerald-200 px-3 py-1 font-semibold text-slate-700 hover:bg-emerald-50 ${FOCUS}`}
                >
                  {t(s.key)}
                </Link>
              ))}
            </p>
          ) : null}
        </div>

        <div className="hidden rounded-2xl border border-slate-200 p-3 xl:block">
          {!film ? (
            <>
              <Link href={href(routeFor(key))} tabIndex={-1} aria-hidden="true" className={`group/thumb relative block aspect-video overflow-hidden rounded-xl bg-linear-to-br ${banner}`}>
                {THUMB[key] && <Image src={THUMB[key]} alt="" fill sizes="320px" className="object-cover transition-transform duration-300 group-hover/thumb:scale-105" />}
              </Link>
              <p className="mt-3 text-xs leading-relaxed font-medium text-slate-600">{tm(`${key}.video`)}</p>
              <Link href={href(routeFor(key))} className={`mt-2 flex items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}>
                {tm("explore")} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <button
                type="button"
                onMouseEnter={() => preview(key)}
                onClick={() => openTour(tourTitle)}
                aria-label={tm("watch")}
                className={`relative block aspect-video w-full cursor-pointer overflow-hidden rounded-xl bg-linear-to-br ${banner} ${FOCUS}`}
              >
                {playing ? (
                  <video
                    key={film}
                    src={film}
                    poster={THUMB[key]}
                    autoPlay
                    muted
                    playsInline
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : THUMB[key] ? (
                  <Image src={THUMB[key]} alt="" fill sizes="320px" className="object-cover" />
                ) : null}
                {!playing ? (
                  <span className="absolute right-2 bottom-2 flex size-9 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg">
                    <Play className="size-4 fill-current" aria-hidden="true" />
                  </span>
                ) : (
                  <span className="absolute right-2 bottom-2 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white">
                    {tm("sound")}
                  </span>
                )}
              </button>
              <p className="mt-3 text-xs leading-relaxed font-medium text-slate-600">{tm(`${key}.video`)}</p>
              <button
                type="button"
                onClick={() => openTour(tourTitle)}
                className={`mt-2 flex cursor-pointer items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}
              >
                {tm("watch")} <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mx-3 mb-3 flex flex-wrap items-center gap-x-7 gap-y-2 rounded-xl bg-sky-50 px-4 py-2.5">
        {(
          [
            ["/products", t("compareProducts")],
            ["/solutions", t("seeSolutions")],
          ] as const
        ).map(([to, label]) => (
          <Link key={to} href={to} className={`flex items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}>
            {label} <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        ))}
        <Link href="/contact" className={`flex items-center gap-1.5 text-[13px] font-bold text-brand hover:underline ${FOCUS}`}>
          <MessageSquare className="size-3.5" aria-hidden="true" /> {tm("contact")}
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
