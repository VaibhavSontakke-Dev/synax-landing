import { ChartColumn, FlaskConical, Gauge, SlidersHorizontal, UserSearch, Users } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { CostBoard } from "./cost-board";
import { CostView } from "./problem-views";
import { Thresholds } from "./thresholds";

/** Project Management → Cost & margin (/products/project-management/cost-margin). Words: "FeaturePage.costMargin". */
export function CostMarginPage() {
  return (
    <FeaturePage
      featureKey="costMargin"
      product="projects"
      hero={<CostBoard />}
      views={[0, 1, 2, 3].map((i) => (
        <CostView key={i} index={i} />
      ))}
      tryIt={<Thresholds />}
      moduleIcons={[Gauge, ChartColumn, Users, FlaskConical, SlidersHorizontal, UserSearch]}
      nextHrefs={[hrefFor("projects"), hrefFor("hrms"), `${hrefFor("staffing")}/deployments`]}
    />
  );
}
