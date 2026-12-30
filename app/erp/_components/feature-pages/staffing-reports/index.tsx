import { BadgeIndianRupee, BellRing, Gauge, Hourglass, ListChecks, TrendingUp } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { ReportView } from "./problem-views";
import { ReportDesk } from "./report-desk";

/** Staffing → Dashboard & reports (/products/staffing-resource-management/dashboard-reports). Words: "FeaturePage.staffingReports". */
export function StaffingReportsPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="staffingReports"
      product="staffing"
      hero={<ReportDesk />}
      views={[0, 1, 2, 3].map((i) => (
        <ReportView key={i} index={i} />
      ))}
      moduleIcons={[Gauge, BellRing, ListChecks, TrendingUp, BadgeIndianRupee, Hourglass]}
      nextHrefs={[`${staffing}/invoices-payments`, `${staffing}/deployments`, `${staffing}/performance-replacements`]}
    />
  );
}
