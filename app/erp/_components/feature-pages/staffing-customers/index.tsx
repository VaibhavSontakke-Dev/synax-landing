import { Building2, ClipboardCheck, Cpu, FolderTree, History, UserCheck } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { ApprovalDesk } from "./approval-desk";
import { CustomerView } from "./problem-views";

/** Staffing → Customers & approvals (/products/staffing-resource-management/customers-approvals). Words: "FeaturePage.customersApprovals". */
export function CustomersApprovalsPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="customersApprovals"
      product="staffing"
      hero={<ApprovalDesk />}
      views={[0, 1, 2, 3].map((i) => (
        <CustomerView key={i} index={i} />
      ))}
      moduleIcons={[Building2, FolderTree, UserCheck, ClipboardCheck, History, Cpu]}
      nextHrefs={[`${staffing}/requirements`, `${staffing}/offers-onboarding`, `${staffing}/dashboard-reports`]}
    />
  );
}
