import { BadgeCheck, CalendarCheck, Clock, FileSpreadsheet, LockKeyhole, ScrollText } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { PayrollVault } from "./payroll-vault";
import { PayrollView } from "./problem-views";
import { RunChecklist } from "./run-checklist";

/** HRMS → Payroll (/products/hrms/payroll). Words: "FeaturePage.payroll". */
export function PayrollPage() {
  return (
    <FeaturePage
      featureKey="payroll"
      product="hrms"
      hero={<PayrollVault />}
      views={[0, 1, 2, 3].map((i) => (
        <PayrollView key={i} index={i} />
      ))}
      tryIt={<RunChecklist />}
      moduleIcons={[ScrollText, CalendarCheck, Clock, BadgeCheck, LockKeyhole, FileSpreadsheet]}
      nextHrefs={[`${hrefFor("hrms")}/attendance-leave`, `${hrefFor("hrms")}#self-service`, `${hrefFor("hrms")}#lifecycle`]}
    />
  );
}
