import { useTranslations } from "next-intl";
import { FileCheck2, FileText, Layers, PackageCheck, Receipt, ScanLine, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ErpHeroVisual } from "../erp-hero-visual";
import { HeroBand, HeroCopy } from "../shared";

const PASSPORT: { icon: LucideIcon }[] = [{ icon: FileText }, { icon: PackageCheck }, { icon: Layers }, { icon: Wrench }, { icon: ScanLine }, { icon: FileCheck2 }, { icon: Receipt }];

/** Hero: copy left, our own picture right, the seven-step part passport below. */
export function ErpHero() {
  const t = useTranslations("ProductPage.precision");
  return (
    <HeroBand productKey="precision">
      <div className="grid items-center gap-10 lg:items-start lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:gap-y-[clamp(1rem,3vh,2rem)]">
        <HeroCopy
          productKey="precision"
          eyebrow={t("eyebrow")}
          subtitle={t("subtitle")}
          lead={t("lead")}
          // "Schedule a Free Demo", and "Watch overview" playing film 4 ("The Customer Audit"). Films 1, 2 and 3 stay in tours.ts and
          // public/videos, without a button.
          soleTour={4}
          demoProduct="Manufacturing ERP"
        />
        {/* Our own picture: a CNC machining centre with the record of one customer order around it (erp-hero-visual.tsx) */}
        <div className="mx-auto aspect-[680/470] w-full max-w-xl lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
          <ErpHeroVisual />
        </div>
      </div>
      <div className="mt-12 rounded-3xl border border-slate-200 bg-surface p-4 shadow-sm sm:p-6 lg:mt-[clamp(1.25rem,4vh,3rem)] lg:py-[clamp(0.75rem,2.2vh,1.5rem)]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <p className="font-bold text-slate-900">{t("passportHead")}</p>
          <p>{t("passportTrace")}</p>
        </div>
        <div className="relative">
          <span
            aria-hidden="true"
            className="synax-prod-dash-x absolute top-[22px] right-[7.14%] left-[7.14%] hidden h-0.5 text-brand/40 lg:block"
          />
          <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {PASSPORT.map((p, i) => {
              const Icon = p.icon;
              const last = i === PASSPORT.length - 1;
              return (
                <li key={i} className="text-center">
                  <span
                    className={`relative mx-auto flex size-11 items-center justify-center rounded-full border-2 bg-surface ${last ? "border-orange-300 text-brand" : "border-brand-line text-brand"}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className={`absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full text-[11px] font-semibold ${last ? "bg-orange-300 text-orange-950" : "bg-brand-solid text-white"}`}>
                      {i + 1}
                    </span>
                  </span>
                  <p className="mt-2.5 text-[13px] font-bold text-slate-900">{t(`passport.p${i + 1}.title`)}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{t(`passport.p${i + 1}.note`)}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </HeroBand>
  );
}
