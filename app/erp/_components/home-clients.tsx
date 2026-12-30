"use client";

import { useTranslations } from "next-intl";
import { SectionTag } from "./section-tag";

/** "Our trusted clients", on the home page and Manufacturing ERP. `animate` needs the home page's reveal script. Words: "Home.clients". */
export function Clients({ animate = true }: { animate?: boolean }) {
  const t = useTranslations("Home");
  return (
    <section className="py-10 sm:py-12 bg-surface border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-anim-stagger={animate ? "rise" : undefined} className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <SectionTag>{t("clients.tag")}</SectionTag>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t("clients.title")}</h2>
          <p className="text-sm text-slate-600">{t("clients.lead")}</p>
        </div>

        {/* The four logos are made for light backgrounds (dark lettering), so in dark mode each sits on a white plate. */}
        <div data-anim-stagger={animate ? "scale" : undefined} className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          {/* Client 1: Senwell Exports */}
          <a
            href="https://senwellexports.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl border border-slate-200/90 hover:border-emerald-300 bg-surface hover:bg-slate-50/60 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[140px]"
          >
            <span className="inline-flex items-center justify-center rounded-xl dark:bg-white dark:px-4 dark:py-2.5 dark:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.7)]">
              <img
                src="https://senwellexports.com/static/media/SenwellLogo.524bb520c09926753630.png" referrerPolicy="no-referrer"
                alt="Senwell Exports"
                className="h-10 sm:h-12 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </span>
            <span className="text-[11px] font-semibold text-slate-500 group-hover:text-emerald-700 transition-colors">
              senwellexports.com
            </span>
          </a>

          {/* Client 2: Exxon Info */}
          <a
            href="https://exxoninfo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl border border-slate-200/90 hover:border-slate-300 bg-surface hover:bg-slate-50/60 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[140px]"
          >
            <div className="flex items-center gap-2 transition-transform duration-300 group-hover:scale-105 rounded-xl dark:bg-white dark:px-4 dark:py-2.5 dark:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.7)]">
              <img
                src="https://exxoninfo.com/favicon.ico" referrerPolicy="no-referrer"
                alt="Exxon Info"
                className="w-7 h-7 object-contain"
                loading="lazy"
              />
              <span className="font-extrabold text-[#0a1128] tracking-tight text-lg sm:text-xl">
                EXXON <span className="text-[#0b6cff]">INFO</span>
              </span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 group-hover:text-brand transition-colors">
              exxoninfo.com
            </span>
          </a>

          {/* Client 3: Stacwell */}
          <a
            href="https://stacwell.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl border border-slate-200/90 hover:border-slate-300 bg-surface hover:bg-slate-50/60 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[140px]"
          >
            <span className="inline-flex items-center justify-center rounded-xl dark:bg-white dark:px-4 dark:py-2.5 dark:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.7)]">
              <img
                src="https://stacwell.com/_next/image?url=%2FstacwellLogo.webp&w=256&q=75" referrerPolicy="no-referrer"
                alt="Stacwell"
                className="h-9 sm:h-11 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </span>
            <span className="text-[11px] font-semibold text-slate-500 group-hover:text-brand transition-colors">
              stacwell.com
            </span>
          </a>

          {/* Client 4: Stacem */}
          <a
            href="https://www.stacem.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl border border-slate-200/90 hover:border-slate-300 bg-surface hover:bg-slate-50/60 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[140px]"
          >
            <span className="inline-flex items-center justify-center rounded-xl dark:bg-white dark:px-4 dark:py-2.5 dark:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.7)]">
              <img
                src="https://www.stacem.com/wp-content/themes/themeb17/img/logo-stacem.svg" referrerPolicy="no-referrer"
                alt="Stacem"
                className="h-8 sm:h-10 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </span>
            <span className="text-[11px] font-semibold text-slate-500 group-hover:text-brand transition-colors">
              stacem.com
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
