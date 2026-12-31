"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, CalendarCheck, Check, IdCard, LogOut, MessagesSquare, RotateCcw, UserPlus, UserRoundCheck, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FEATURE_PAGES, featureHref } from "../../_data/features";
import { hrefFor } from "../../_data/products";
import { HrmsAsk } from "./hrms-ask";
import { useScrollSteps } from "./use-scroll-steps";

/** One icon per stage. */
const STAGES: LucideIcon[] = [UserPlus, MessagesSquare, UserRoundCheck, IdCard, CalendarCheck, Wallet, LogOut];
/** HRMS pages that are not a stage of one employee's journey. */
const ALSO = ["work", "shifts", "selfService", "reports"];

const LINES = ["a", "b", "c"] as const;

/**
 * One sample employee followed through seven stages: the story of the stage on the left, Synax AI answering a question
 * about it on the right. The block stays in place while the page scrolls through the stages, then scrolls on. On phones the
 * chat and the links sit below it; in a short window the block is scaled down, and where even that does not fit it walks
 * through the stages by itself. Words are "ProductPage.hrms.lifecycle".
 */
export function HrmsLifecycle() {
  const t = useTranslations("ProductPage.hrms.lifecycle");
  const tfp = useTranslations("FeaturePage");
  const { active, setActive, go, pinned, track, panel, trackStyle, panelStyle } = useScrollSteps(STAGES.length);
  const [reading, setReading] = useState(false);

  // Not pinned: moves on every 3.5 s, also after a click; it waits only while the mouse rests on the story.
  useEffect(() => {
    if (pinned || reading) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % STAGES.length), 3500);
    return () => window.clearTimeout(id);
  }, [active, reading, pinned, setActive]);

  const last = active === STAGES.length - 1;

  const extras = (
    <>
      <ul className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
        <li className="text-slate-500">{t("also")}</li>
        {FEATURE_PAGES.filter((f) => ALSO.includes(f.key)).map((f) => (
          <li key={f.key}>
            <Link href={featureHref(f)} className="block rounded-full border border-slate-300 bg-surface px-3 py-1 text-brand hover:border-orange-400">
              {tfp(`${f.key}.name`)}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-sm text-slate-600">
        {t.rich("staffingNote", {
          link: (chunks) => (
            <Link href={hrefFor("staffing")} className="font-semibold text-brand underline">
              {chunks}
            </Link>
          ),
        })}
      </p>
    </>
  );

  return (
    <>
    <div ref={track} style={trackStyle}>
    <div ref={panel} style={panelStyle} className="mx-auto max-w-5xl">
      {/* The path: six stops on one line, filled up to the current one */}
      <div className="relative">
        <span className="absolute top-4 right-[7.14%] left-[7.14%] h-1 sm:top-5 rounded-full bg-slate-200" aria-hidden="true">
          <span className="block h-full rounded-full bg-orange-500 transition-all duration-500" style={{ width: `${(active / (STAGES.length - 1)) * 100}%` }} />
        </span>
        <ol className="relative grid grid-cols-7">
          {STAGES.map((Icon, i) => (
            <li key={i}>
              <button
                type="button"
                aria-current={i === active ? "step" : undefined}
                aria-label={t(`s${i + 1}.title`)}
                onClick={() => go(i)}
                className="group flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-orange-500"
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-full border-2 transition-all sm:size-11 ${i === active ? "scale-110 border-orange-500 bg-brand-solid text-white shadow-lg" : i < active ? "border-orange-500 bg-surface text-accent-strong" : "border-slate-200 bg-surface text-slate-400 group-hover:border-orange-300"}`}
                >
                  <Icon className="size-4 sm:size-5" aria-hidden="true" />
                </span>
                <span className={`hidden px-1 text-center text-xs leading-snug font-bold md:block ${i === active ? "text-slate-900" : "text-slate-500"}`}>{t(`s${i + 1}.title`)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        {/* All seven stories are in the page, so search engines read them; only the current one shows */}
        <div
          className="flex flex-col rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm lg:p-6"
          onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)}
          onPointerLeave={() => setReading(false)}
        >
          <div className="grid">
          {STAGES.map((_, i) => (
            <div key={i} className={`[grid-area:1/1] ${i === active ? "" : "invisible"}`}>
              <p className="text-[11px] font-bold tracking-wider text-accent-strong uppercase">{t("stage", { n: i + 1 })}</p>
              <h3 className="mt-1 text-xl font-extrabold text-slate-900">{t(`s${i + 1}.title`)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{t(`s${i + 1}.copy`)}</p>
              <ul className="mt-3 space-y-1.5">
                {LINES.map((x) => (
                  <li key={x} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                    {t(`record.r${i + 1}${x}`)}
                  </li>
                ))}
              </ul>
              {FEATURE_PAGES.filter((f) => f.product === "hrms" && f.stage === i).map((f) => (
                <Link key={f.key} href={featureHref(f)} className="mt-4 mr-5 inline-block text-sm font-semibold text-brand hover:underline">
                  {tfp(`${f.key}.more`)} →
                </Link>
              ))}
            </div>
          ))}
          </div>
          <button
            type="button"
            onClick={() => go(last ? 0 : active + 1)}
            className="mt-4 flex cursor-pointer items-center gap-2 self-start rounded-xl bg-brand-solid px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            {last ? t("record.again") : t("record.next", { stage: t(`s${active + 2}.title`) })}
            {last ? <RotateCcw className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </div>

        <div className="hidden md:grid">
          <HrmsAsk key={active} stage={active} />
        </div>
      </div>
      <div className="hidden md:block">
        {extras}
      </div>
    </div>
    </div>
    {/* Phones: the chat and the links follow the pinned block, which has no room for them. */}
    <div className="mt-4 md:hidden">
      <HrmsAsk key={active} stage={active} />
      {extras}
    </div>
    </>
  );
}
