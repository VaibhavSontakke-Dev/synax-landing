import { BarChart3, CalendarClock, ClipboardList, Percent, Timer, Wallet } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { DueCheck } from "./due-check";
import { InvoiceSheet } from "./invoice-sheet";
import { InvoiceView } from "./problem-views";

/** Staffing → Invoices & payments (/products/staffing-resource-management/invoices-payments). Words: "FeaturePage.invoices". */
export function InvoicesPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="invoices"
      product="staffing"
      hero={<InvoiceSheet />}
      views={[0, 1, 2, 3].map((i) => (
        <InvoiceView key={i} index={i} />
      ))}
      tryIt={<DueCheck />}
      moduleIcons={[ClipboardList, Timer, Percent, CalendarClock, Wallet, BarChart3]}
      nextHrefs={[`${staffing}/timesheets`, `${staffing}/deployments`, `${staffing}#after`]}
    />
  );
}
