import { CalendarDays, FileSpreadsheet, Filter, Paperclip, Table, Wallet } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { BillingTimeline } from "./billing-timeline";
import { ContractShare } from "./contract-share";
import { BillingView } from "./problem-views";

/** Project Management → Project billing (/products/project-management/project-billing). Words: "FeaturePage.projectBilling". */
export function ProjectBillingPage() {
  return (
    <FeaturePage
      featureKey="projectBilling"
      product="projects"
      hero={<BillingTimeline />}
      views={[0, 1, 2, 3].map((i) => (
        <BillingView key={i} index={i} />
      ))}
      tryIt={<ContractShare />}
      moduleIcons={[Wallet, Table, CalendarDays, Paperclip, Filter, FileSpreadsheet]}
      nextHrefs={[`${hrefFor("projects")}/cost-margin`, `${hrefFor("projects")}/team-hours`, hrefFor("projects")]}
    />
  );
}
