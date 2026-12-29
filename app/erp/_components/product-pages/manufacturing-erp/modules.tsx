import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { Activity, ArrowRight, Boxes, FileCheck2, FileText, Settings2, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { slug } from "@/i18n/slug";
import { Block } from "../../site-page";
import { ModChips } from "../shared";

/** The module directory by area: module names are looked up in "Modules" by their English name; the area names are "ProductPage.precision.modules.g<n>". */
const MODULE_GROUPS: string[][] = [
  ["RFQ & quotations", "Customer PO & amendments", "Contract review", "Monthly sales plan", "Order fulfilment"],
  ["Purchase requisition", "Vendor PO & receipt tolerance", "Gate entry, GRN & store inward", "Stock ledger & goods issue", "Weighing station", "MRP run", "Customer material ledger", "Job-work traceability", "Location inventory", "Visitor gate pass"],
  ["Part master & BOM suite", "Operation master & routing", "Master price card", "Tool inventory", "Part revisions & supersessions", "Item & part approvals", "Ingredients & formulas", "Moulds & cure recipes"],
  ["Route card production order", "Shop-floor production entry", "Load chart & schedules", "Machine monitoring & jobs", "Downtime, alarms & shift OEE", "Maintenance & NC programs", "Stage buy-offs", "Mixing & weighing", "Compound lab release", "Moulding & post-cure log"],
  ["Receiving & final inspection", "FAIR register", "Certificate of conformance", "NCR / CAPA", "PPAP", "Calibration", "Quality genealogy", "Supplier quality", "Quality planning", "Rubber traceability"],
  ["Packing & customer invoice", "Route cards to invoice", "Delivery challans", "Dispatch release & gate exit", "E-invoice (IRN) & e-way bill", "Customer returns & credit notes", "Vendor payables & debit notes", "ITC-04 data pack", "Tally bridge"],
];

/** The feature pages opened from each area's card, each listed once. `n` is its place in the Products popup (Nav.menu.precision.f<n>). */
const MODULE_PAGES: { sub: string; n: number }[][] = [
  [{ sub: "sales-purchase-stores", n: 1 }],
  [{ sub: "customer-material", n: 4 }],
  [{ sub: "rubber-compounds", n: 7 }],
  [{ sub: "route-cards", n: 2 }, { sub: "machine-monitoring", n: 3 }, { sub: "maintenance-reports", n: 8 }],
  [{ sub: "quality-audit", n: 5 }],
  [{ sub: "gst-tally", n: 6 }],
];

/** The one module whose message id is not the slug of its English name. */
const MODULE_KEY: Record<string, string> = { "Moulding & post-cure log": "rubber-process-log" };

const MODULE_ICONS: LucideIcon[] = [FileText, Boxes, Settings2, Activity, FileCheck2, Truck];

/** What is inside: the module directory by area. */
export function ErpModules() {
  const t = useTranslations("ProductPage.precision");
  const tn = useTranslations("Nav.menu.precision");
  const tm = useTranslations("Modules");
  return (
    <Block id="modules" tag={t("modules.tag")} title={t("modules.title")} lead={t("modules.lead")}>
      <ul className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MODULE_GROUPS.map((items, i) => {
          const Icon = MODULE_ICONS[i];
          return (
            <li
              key={i}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-surface p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-900 via-blue-900/60 to-sky-200" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-100 text-brand transition-colors group-hover:border-brand-line group-hover:bg-brand-solid group-hover:text-white">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="flex-1 text-sm leading-snug font-bold text-slate-900">{t(`modules.g${i + 1}`)}</h3>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">{t("modules.count", { n: items.length })}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{t(`modules.g${i + 1}d`)}</p>
              <ModChips items={items.map((m) => tm(MODULE_KEY[m] ?? slug(m)))} className="mt-2.5 !gap-1 border-t border-slate-100 pt-2.5 max-sm:hidden [&>li]:px-1.5 [&>li]:py-0.5 [&>li]:text-[10.5px]" />
              {/* Phones: the list opens on a tap, so six long cards do not fill the screen. */}
              <details className="mt-2 border-t border-slate-100 pt-2 sm:hidden">
                <summary className="cursor-pointer py-1 text-sm font-semibold text-brand">{t("modules.show")}</summary>
                <ModChips items={items.map((m) => tm(MODULE_KEY[m] ?? slug(m)))} className="mt-3" />
              </details>
              {/* Pinned to the bottom, so the links line up across a row */}
              <ul className="mt-auto space-y-1 pt-2.5">
                {MODULE_PAGES[i].map(({ sub, n }) => (
                  <li key={sub}>
                    <Link
                      href={`${hrefFor("precision")}/${sub}`}
                      className="group/link flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-brand transition-colors hover:border-orange-300 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-500"
                    >
                      {tn(`f${n}.title`)}
                      <ArrowRight className="size-3.5 shrink-0 text-accent-strong transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      {/* Attendance and payroll belong to HRMS, so they are a link here and not manufacturing modules */}
      <p className="mt-6 text-center text-sm text-slate-600">
        {t.rich("modules.hrms", {
          link: (chunks) => (
            <Link href={hrefFor("hrms")} className="font-semibold text-brand hover:underline">
              {chunks}
            </Link>
          ),
        })}
      </p>
    </Block>
  );
}
