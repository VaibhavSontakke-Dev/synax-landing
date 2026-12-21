import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Activity, ArrowRight, BookOpen, Boxes, Eye, CalendarRange, Check, FileCheck2, FileText, Hand, Layers, PackageCheck, PlugZap, Receipt, Scale, ScanLine, Server, Settings2, Truck, Undo2, Trash2, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { INDUSTRY_PAGES, industryHref } from "../../_data/industries";
import { slug } from "@/i18n/slug";
import { Block } from "../site-page";
import { SectionTag } from "../section-tag";
import { INDUSTRY_ICON } from "../industry-icons";
import { ErpHeroVisual } from "./erp-hero-visual";
import { HeroBand, HeroCopy, ModChips, ProductTail, faqItems, relatedProduct } from "./shared";

/**
 * Manufacturing ERP — a long vertical document chain, the customer-material ledger and the Tally split.
 * The words come from messages/*.json ("ProductPage.precision"); the arrays below keep the icons and the module names (the chips
 * are looked up in "Modules" by their English name).
 */

const PASSPORT: { icon: LucideIcon }[] = [{ icon: FileText }, { icon: PackageCheck }, { icon: Layers }, { icon: Wrench }, { icon: FileCheck2 }, { icon: Receipt }];

/** Plan, run, watch: the three layers of the shop floor (words from "ProductPage.shopfloor.layers.l<n>", also used on the Shop Floor page). */
const LAYERS: { icon: LucideIcon }[] = [{ icon: CalendarRange }, { icon: ScanLine }, { icon: Activity }];
/** How a machine connects (words from "ProductPage.shopfloor.connect.c<n>"). */
const CONNECT: { icon: LucideIcon }[] = [{ icon: PlugZap }, { icon: Server }, { icon: Hand }];

/** The module directory by area: module names are looked up in "Modules" by their English name; the area names are "ProductPage.precision.modules.g<n>". */
const MODULE_GROUPS: string[][] = [
  ["RFQ & quotations", "Customer PO & amendments", "Contract review", "Monthly sales plan", "Order fulfilment"],
  ["Purchase requisition", "Vendor PO & receipt tolerance", "Gate entry, GRN & store inward", "Stock ledger & goods issue", "Weighing station", "MRP run"],
  ["Part master & BOM suite", "Operation master & routing", "Master price card", "Tool inventory", "Part revisions & supersessions", "Item & part approvals", "Ingredients & formulas", "Moulds & cure recipes"],
  ["Route card production order", "Load chart & schedules", "Machine monitoring & jobs", "Downtime, alarms & shift OEE", "Maintenance & NC programs", "Stage buy-offs", "Mixing & weighing", "Compound lab release", "Moulding & post-cure log"],
  ["Receiving & final inspection", "FAIR register", "Certificate of conformance", "NCR / CAPA", "PPAP", "Calibration", "Quality genealogy", "Supplier quality", "Quality planning", "Rubber traceability"],
  ["Packing & customer invoice", "Delivery challans", "Dispatch release & gate exit", "E-invoice (IRN) & e-way bill", "Customer returns & credit notes", "Vendor payables & debit notes", "ITC-04 data pack", "Tally bridge"],
];

/** The one module whose message id is not the slug of its English name. */
const MODULE_KEY: Record<string, string> = { "Moulding & post-cure log": "rubber-process-log" };

/** The industry pages this product is built for, in this order. */
const INDUSTRIES = ["precision-cnc-machining", "rubber-polymer-moulding", "aerospace-defence", "oil-gas-energy", "industrial-machinery-equipment"];

const MODULE_ICONS: LucideIcon[] = [FileText, Boxes, Settings2, Activity, FileCheck2, Truck];

const LEDGER: { icon: LucideIcon }[] = [{ icon: BookOpen }, { icon: Settings2 }, { icon: Check }, { icon: Undo2 }, { icon: Trash2 }];

export function ManufacturingErpPage() {
  const t = useTranslations("ProductPage.precision");
  const tf = useTranslations("ProductPage.precision.faq");
  const ti = useTranslations("Industries");
  const tm = useTranslations("Modules");
  const tsf = useTranslations("ProductPage.shopfloor");
  return (
    <main>
      {/* Hero: copy left, our own illustrated part record right, the full part passport below */}
      <HeroBand productKey="precision">
        <div className="grid items-center gap-10 lg:items-start lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:gap-y-[clamp(1rem,3vh,2rem)]">
          <HeroCopy
            productKey="precision"
            eyebrow={t("eyebrow")}
            subtitle={t("subtitle")}
            lead={t("lead")}
            // One button, "Watch overview", playing film 4 ("The Customer Audit"). Films 1, 2 and 3 stay in tours.ts and
            // public/videos, without a button.
            soleTour={4}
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
              className="synax-prod-dash-x absolute top-[22px] right-[8.3%] left-[8.3%] hidden h-0.5 text-brand/40 lg:block"
            />
            <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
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

      {/* Customer material */}
      <Block
        id="customer-material"
        tag={t("material.tag")}
        title={t("material.title")}
        lead={t("material.lead")}
        tone="white"
      >
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LEDGER.map((l, i) => {
            const Icon = l.icon;
            return (
              <li key={i} className="relative flex flex-col rounded-2xl border border-t-4 border-slate-200 border-t-emerald-600 bg-surface p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">{t("material.step", { n: i + 1 })}</span>
                </div>
                <h3 className="mt-3 text-[15px] font-bold text-slate-900">{t(`material.l${i + 1}.title`)}</h3>
                <p className="mt-1 text-[13px] leading-snug text-slate-600">{t(`material.l${i + 1}.copy`)}</p>
                {i < LEDGER.length - 1 ? <ArrowRight className="absolute top-1/2 -right-3.5 z-10 hidden size-4 -translate-y-1/2 text-slate-400 lg:block" aria-hidden="true" /> : null}
              </li>
            );
          })}
        </ol>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {(
            [
              { n: "n1", Icon: Scale },
              { n: "n2", Icon: FileText },
              { n: "n3", Icon: Eye },
            ] as const
          ).map(({ n, Icon }) => (
            <div key={n} className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-surface text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-relaxed text-slate-700">
                <span className="block font-bold text-slate-900">{t(`material.${n}.title`)}</span>
                {t(`material.${n}.copy`)}
              </p>
            </div>
          ))}
        </div>
      </Block>

      {/* Shop floor and machines: plan, run, watch, and how a machine connects (the words are the Shop Floor page's own) */}
      <Block id="shop-floor" tag={t("shop.tag")} title={t("shop.title")} lead={t("shop.lead")}>
        <ol className="grid gap-4 md:grid-cols-3">
          {LAYERS.map((l, i) => {
            const Icon = l.icon;
            return (
              <li key={i} className="relative flex flex-col rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="absolute top-4 right-4 flex size-7 items-center justify-center rounded-full bg-brand-solid text-xs font-semibold text-white" aria-hidden="true">{i + 1}</span>
                <p className="sr-only">{i + 1}</p>
                <h3 className="text-base font-bold text-slate-900">{tsf(`layers.l${i + 1}.title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tsf(`layers.l${i + 1}.copy`)}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 mb-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">{t("shop.connectTag")}</p>
        <ul className="grid gap-4 md:grid-cols-3">
          {CONNECT.map((c, i) => {
            const Icon = c.icon;
            return (
              <li key={i} className="rounded-2xl border border-t-4 border-slate-200 border-t-emerald-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">{tsf(`connect.c${i + 1}.title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tsf(`connect.c${i + 1}.copy`)}</p>
              </li>
            );
          })}
        </ul>
      </Block>

      {/* Tally and GST */}
      <section id="accounts" aria-labelledby="accounts-heading" className="scroll-mt-32 border-b border-sky-200 bg-sky-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
            <SectionTag>{t("accounts.tag")}</SectionTag>
            <h2 id="accounts-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t("accounts.title")}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {t("accounts.lead")}
            </p>
          </div>
          <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_1fr]">
            <div className="rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
                <Layers className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{t("accounts.inSynax.title")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("accounts.inSynax.copy")}</p>
            </div>
            <div className="hidden items-center md:flex" aria-hidden="true">
              <span className="synax-prod-dash-x h-0.5 w-10 text-orange-500" />
              <ArrowRight className="-ml-1 size-4 text-orange-500" />
            </div>
            <div className="rounded-2xl border border-t-4 border-slate-200 border-t-orange-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex size-11 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-accent-strong">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{t("accounts.inTally.title")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("accounts.inTally.copy")}</p>
            </div>
            <div className="rounded-2xl border border-t-4 border-slate-200 border-t-emerald-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <Receipt className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{t("accounts.einv.title")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("accounts.einv.copy")}</p>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            <Truck className="mr-1.5 inline size-4 text-accent" aria-hidden="true" />
            {t.rich("accounts.aerospace", {
              link: (chunks) => (
                <Link href={industryHref("aerospace-defence")} className="font-semibold text-brand hover:underline">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>
      </section>

      {/* What is inside: the module directory by area */}
      <Block id="modules" tag={t("modules.tag")} title={t("modules.title")} lead={t("modules.lead")} tone="white">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULE_GROUPS.map((items, i) => {
            const Icon = MODULE_ICONS[i];
            return (
              <li
                key={i}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-900 via-blue-900/60 to-sky-200" aria-hidden="true" />
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand transition-colors group-hover:border-brand-line group-hover:bg-brand-solid group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">{t("modules.count", { n: items.length })}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{t(`modules.g${i + 1}`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`modules.g${i + 1}d`)}</p>
                <ModChips items={items.map((m) => tm(MODULE_KEY[m] ?? slug(m)))} className="mt-4 border-t border-slate-100 pt-4" />
              </li>
            );
          })}
        </ul>
      </Block>

      {/* Built for these industries */}
      <Block id="industries" tag={t("industries.tag")} title={t("industries.title")} lead={t("industries.lead")}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((id) => {
            const page = INDUSTRY_PAGES.find((p) => p.slug === id);
            if (!page) return null;
            const Icon = INDUSTRY_ICON[page.icon];
            return (
              <li key={id}>
                <Link
                  href={industryHref(id)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-900 via-blue-900/60 to-sky-200" aria-hidden="true" />
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-brand transition-colors group-hover:border-brand-line group-hover:bg-brand-solid group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold text-slate-900">{ti(`${id}.name`)}</span>
                      <span className="block text-xs text-slate-500">{ti(`${id}.menu`)}</span>
                    </span>
                  </div>
                  <p className="mt-4 flex-1 rounded-xl border border-orange-200 bg-orange-50/70 px-3 py-2 text-[12.5px] leading-snug text-slate-700">
                    {t("industries.fixes", { title: ti(`${id}.ch1.title`) })}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    {t("industries.cta")}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Block>

      <ProductTail
        productKey="precision"
        soleTour={4}
        // The industry pages (Precision, Rubber, Aerospace...) are the "Made for" cards above; here only the other two products.
        related={[relatedProduct("hrms", t("related.hrms")), relatedProduct("staffing", t("related.staffing"))]}
        faq={faqItems(
          [
            // Only questions the page does not already answer in a section: the Tally and e-invoice ones are the "Books stay in Tally" section,
            // the machines one is the connect cards (the MES question below covers it).
            "How long does onboarding take?",
            "Is Synax free for small manufacturers?",
          ],
          // Written for this product (messages "ProductPage.precision.faq"); they come first. 4 = the certificate of conformance, 6 = no separate MES.
          (["4", "6"] as const).map((n) => ({ q: tf(`q${n}`), a: tf(`a${n}`) })),
        )}
      />
    </main>
  );
}
