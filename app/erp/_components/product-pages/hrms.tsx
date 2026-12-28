import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { slug } from "@/i18n/slug";
import { BarChart3, Building2, CalendarCheck, CalendarDays, Check, Factory, FileText, Fingerprint, IdCard, LogOut, UserCog, UserPlus, UserRoundCheck, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FEATURE_PAGES, featureHref } from "../../_data/features";
import { industryHref } from "../../_data/industries";
import { hrefFor, routeFor } from "../../_data/products";
import { Block } from "../site-page";
import { DemoButton, TourButton } from "../demo-buttons";
import { SectionTag } from "../section-tag";
import { Reveal } from "../reveal";
import { HrmsHeroVisual } from "./people-hero-visuals";
import { HeroBand, ModChips, ProductTail, faqItems, relatedProduct } from "./shared";

/**
 * HRMS — our own hero picture (an employee badge), a six-stage lifecycle, a monthly cycle and a plant/office split.
 * The words come from messages/*.json ("ProductPage.hrms"); the arrays keep icons, keys and module names.
 */


// The modules are the portal's HRMS menu (checked 28 December 2026).
const LIFECYCLE: { icon: LucideIcon; modules: string[] }[] = [
  {
    icon: UserPlus,
    modules: ["Manpower requests", "Interviews & talent pool", "Employee referrals", "Offer management"],
  },
  {
    icon: UserRoundCheck,
    modules: ["Pre-joining verification", "Joining checklists", "Probation management"],
  },
  {
    icon: IdCard,
    modules: ["Employee records", "Document center", "Change requests", "HR analytics & reports"],
  },
  {
    icon: CalendarCheck,
    modules: ["Attendance & leave", "Biometric device sync", "Attendance & OT approval", "Break pass management"],
  },
  {
    icon: Wallet,
    modules: ["Payroll with approvals", "CTC templates"],
  },
  {
    icon: LogOut,
    modules: ["Performance reviews", "Department KPIs", "Offboarding", "Post-exit access"],
  },
];

/** What an employee does for themselves (the portal's Self Service menu); words are "ProductPage.hrms.self.s<n>". */
const SELF_SERVICE: LucideIcon[] = [CalendarDays, FileText, UserCog, LogOut];

const MONTHLY = ["m1", "m2", "m3", "m4"] as const;

export function HrmsPage() {
  const t = useTranslations("ProductPage.hrms");
  const tm = useTranslations("Modules");
  const tf = useTranslations("ProductPage.hrms.faq");
  const tfp = useTranslations("FeaturePage");
  return (
    <main>
      {/* Hero: centred copy, a panoramic team photo, and a month of attendance overlapping its bottom edge */}
      <HeroBand productKey="hrms" compact>
        <div className="lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        {/* Copy: eyebrow, headline in two lines, a one-line promise, three points and both buttons (same design as the Staffing page) */}
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <SectionTag lines="start">{t("eyebrow")}</SectionTag>
          <h1 id="product-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-3xl lg:text-[2.1rem]">
            {t("hero.titleHead")}
            <span className="block text-accent-strong">{t("hero.titleTail")}</span>
          </h1>
          <p className="mt-2 text-[15px] font-semibold text-slate-700">{t("subtitle")}</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">{t("hero.lead")}</p>
          <ul className="mt-4 space-y-2 text-left">
            {(["p1", "p2", "p3"] as const).map((k) => (
              <li key={k} className="flex items-start gap-3 text-[13.5px] leading-snug font-medium text-slate-800">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-accent-strong">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {t(`hero.${k}`)}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-3 lg:justify-start">
            <DemoButton product="HRMS" />
            <TourButton title={`${routeFor("hrms").name} Tour`} />
          </div>
        </div>
        {/* Our own picture: an employee badge with the people processes around it (people-hero-visuals.tsx) */}
        <div className="mx-auto mt-8 aspect-[680/470] w-full max-w-xl lg:mt-0 lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
          <HrmsHeroVisual />
        </div>
        </div>
      </HeroBand>

      {/* Lifecycle */}
      <Block
        id="lifecycle"
        tag={t("lifecycle.tag")}
        title={t("lifecycle.title")}
        lead={t("lifecycle.lead")}
      >
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIFECYCLE.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={i} as="li" delay={(i % 3) * 70} className="flex">
                <div className="flex w-full flex-col rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-accent-strong uppercase">{t("lifecycle.stage", { n: i + 1 })}</p>
                      <h3 className="text-base font-bold text-slate-900">{t(`lifecycle.s${i + 1}.title`)}</h3>
                    </div>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{t(`lifecycle.s${i + 1}.copy`)}</p>
                  <ModChips items={s.modules.map((m) => tm(slug(m)))} className="mt-4" />
                  {FEATURE_PAGES.filter((f) => f.product === "hrms" && f.stage === i).map((f) => (
                    <Link key={f.key} href={featureHref(f)} className="mt-4 text-sm font-semibold text-brand hover:underline">
                      {tfp(`${f.key}.more`)} →
                    </Link>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Block>

      {/* Employee self-service */}
      <Block id="self-service" tag={t("self.tag")} title={t("self.title")} lead={t("self.lead")} tone="white">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SELF_SERVICE.map((Icon, i) => (
            <li key={i} className="rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{t(`self.s${i + 1}.title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`self.s${i + 1}.copy`)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center">
          <Link href={`${hrefFor("hrms")}/self-service`} className="text-sm font-semibold text-brand hover:underline">
            {tfp("selfService.more")} →
          </Link>
        </p>
      </Block>

      {/* Monthly cycle */}
      <Block
        id="month"
        tag={t("month.tag")}
        title={t("month.title")}
        lead={t("month.lead")}
      >
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MONTHLY.map((m, i) => (
            <li key={m} className={`rounded-2xl border border-t-4 border-slate-200 bg-surface p-4 shadow-sm ${i === 3 ? "border-t-orange-600" : "border-t-blue-900"}`}>
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">{t("month.step", { n: i + 1 })}</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{t(`month.${m}`)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-center">
          <Link href={`${hrefFor("hrms")}/shifts-policies`} className="text-sm font-semibold text-brand hover:underline">
            {tfp("shifts.more")} →
          </Link>
          <Link href={`${hrefFor("hrms")}/hr-reports`} className="ml-6 text-sm font-semibold text-brand hover:underline">
            {tfp("reports.more")} →
          </Link>
        </p>
      </Block>

      {/* Plant and office */}
      <Block
        id="plant-office"
        tag={t("plantOffice.tag")}
        title={t("plantOffice.title")}
        lead={t("plantOffice.lead")}
        tone="white"
      >
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm">
            <span className="flex size-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
              <Factory className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("plantOffice.plantTitle")}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t("plantOffice.plantCopy")}</p>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-brand">
              <Fingerprint className="size-4" aria-hidden="true" />
              {t.rich("plantOffice.plantLink", {
                link: (chunks) => (
                  <Link href={industryHref("plant-workforce-hcm")} className="underline">
                    {chunks}
                  </Link>
                ),
              })}
            </p>
          </div>
          <div className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm">
            <span className="flex size-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
              <Building2 className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t("plantOffice.officeTitle")}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t("plantOffice.officeCopy")}</p>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-accent-strong">
              <BarChart3 className="size-4" aria-hidden="true" />
              {t("plantOffice.officeNote")}
            </p>
          </div>
        </div>
      </Block>

      <ProductTail
        productKey="hrms"
        related={[
          relatedProduct("precision", t("related.precision")),
          relatedProduct("staffing", t("related.staffing")),
        ]}
        faq={faqItems([], [
          { q: tf("q1"), a: tf("a1") },
          { q: tf("q2"), a: tf("a2") },
          { q: tf("q3"), a: tf("a3") },
        ])}
      />
    </main>
  );
}
