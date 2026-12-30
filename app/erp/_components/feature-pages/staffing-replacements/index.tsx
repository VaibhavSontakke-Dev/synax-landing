import { Activity, CalendarClock, Flag, Gauge, RefreshCw, TrendingUp } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { HealthBoard } from "./health-board";
import { ReplacementView } from "./problem-views";

/** Staffing → Performance & replacements (/products/staffing-resource-management/performance-replacements). Words: "FeaturePage.replacements". */
export function ReplacementsPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="replacements"
      product="staffing"
      hero={<HealthBoard />}
      views={[0, 1, 2, 3].map((i) => (
        <ReplacementView key={i} index={i} />
      ))}
      moduleIcons={[TrendingUp, Gauge, Flag, RefreshCw, CalendarClock, Activity]}
      nextHrefs={[`${staffing}/deployments`, `${staffing}/candidates`, `${staffing}/dashboard-reports`]}
    />
  );
}
