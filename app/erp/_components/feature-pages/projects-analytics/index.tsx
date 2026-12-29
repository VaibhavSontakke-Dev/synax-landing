import { CalendarRange, Gauge, IndianRupee, ListTree, TrendingUp, Users } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { EarningPace } from "./earning-pace";
import { Outlook } from "./outlook";
import { AnalyticsView } from "./problem-views";

/** Project Management → Analytics (/products/project-management/analytics). Words: "FeaturePage.projectAnalytics". */
export function ProjectAnalyticsPage() {
  return (
    <FeaturePage
      featureKey="projectAnalytics"
      product="projects"
      hero={<EarningPace />}
      views={[0, 1, 2, 3].map((i) => (
        <AnalyticsView key={i} index={i} />
      ))}
      tryIt={<Outlook />}
      moduleIcons={[Gauge, CalendarRange, ListTree, Users, IndianRupee, TrendingUp]}
      nextHrefs={[`${hrefFor("projects")}/project-billing`, `${hrefFor("projects")}/cost-margin`, `${hrefFor("projects")}/team-hours`]}
    />
  );
}
