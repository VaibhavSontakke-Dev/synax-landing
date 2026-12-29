import { Activity, CalendarCheck, FileSpreadsheet, ListChecks, Wrench, Drill } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { MaintenanceView } from "./problem-views";
import { ReliabilityCheck } from "./reliability-check";
import { WorkOrder } from "./work-order";

/** Manufacturing ERP → Maintenance & reports (/products/manufacturing-erp/maintenance-reports). Words: "FeaturePage.maintenance". */
export function MaintenancePage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="maintenance"
      product="precision"
      hero={<WorkOrder />}
      views={[0, 1, 2, 3].map((i) => (
        <MaintenanceView key={i} index={i} />
      ))}
      tryIt={<ReliabilityCheck />}
      moduleIcons={[Wrench, CalendarCheck, ListChecks, Drill, Activity, FileSpreadsheet]}
      nextHrefs={[`${erp}/machine-monitoring`, `${erp}/quality-audit`, `${erp}#more`]}
    />
  );
}
