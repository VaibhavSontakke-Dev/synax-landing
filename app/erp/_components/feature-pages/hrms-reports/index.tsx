import { CalendarDays, DoorOpen, Download, Filter, Gauge, UserPlus } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { DashboardNumbers } from "./dashboard-numbers";
import { OwnerDashboard } from "./owner-dashboard";
import { ReportsView } from "./problem-views";
import { ReportBuilder } from "./report-builder";

/** HRMS → HR reports (/products/hrms/hr-reports). Words: "FeaturePage.reports". */
export function ReportsPage() {
  return (
    <FeaturePage
      featureKey="reports"
      product="hrms"
      hero={<OwnerDashboard />}
      overview={<DashboardNumbers />}
      views={[0, 1, 2, 3].map((i) => (
        <ReportsView key={i} index={i} />
      ))}
      tryIt={<ReportBuilder />}
      moduleIcons={[Gauge, UserPlus, CalendarDays, DoorOpen, Filter, Download]}
      nextHrefs={[`${hrefFor("hrms")}/recruitment`, `${hrefFor("hrms")}/attendance-leave`, `${hrefFor("hrms")}/performance-exit`]}
    />
  );
}
