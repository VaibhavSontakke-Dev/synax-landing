import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { Activity, Boxes, FileCheck2, FileText, Settings2, Truck } from "lucide-react";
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

/** The one module whose message id is not the slug of its English name. */
const MODULE_KEY: Record<string, string> = { "Moulding & post-cure log": "rubber-process-log" };

const MODULE_ICONS: LucideIcon[] = [FileText, Boxes, Settings2, Activity, FileCheck2, Truck];

/** What is inside: the module directory by area. */
export function ErpModules() {
  const t = useTranslations("ProductPage.precision");
  const tf = useTranslations("FeaturePage");
  const tm = useTranslations("Modules");
  return (
    <Block id="modules" tag={t("modules.tag")} title={t("modules.title")} lead={t("modules.lead")}>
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
              <ModChips items={items.map((m) => tm(MODULE_KEY[m] ?? slug(m)))} className="mt-4 border-t border-slate-100 pt-4 max-sm:hidden" />
              {/* Phones: the list opens on a tap, so six long cards do not fill the screen. */}
              <details className="mt-3 border-t border-slate-100 pt-3 sm:hidden">
                <summary className="cursor-pointer py-1 text-sm font-semibold text-brand">{t("modules.show")}</summary>
                <ModChips items={items.map((m) => tm(MODULE_KEY[m] ?? slug(m)))} className="mt-3" />
              </details>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center">
        <Link href={`${hrefFor("precision")}/sales-purchase-stores`} className="text-sm font-semibold text-brand hover:underline">
          {tf("sales.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/route-cards`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("routeCards.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/machine-monitoring`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("machines.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/customer-material`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("customerMaterial.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/quality-audit`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("quality.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/gst-tally`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("gstTally.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/rubber-compounds`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("rubber.more")} →
        </Link>
        <Link href={`${hrefFor("precision")}/maintenance-reports`} className="ml-6 text-sm font-semibold text-brand hover:underline">
          {tf("maintenance.more")} →
        </Link>
      </p>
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
