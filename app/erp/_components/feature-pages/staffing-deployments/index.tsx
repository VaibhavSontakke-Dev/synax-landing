import { ChartPie, CircleDollarSign, Link2, MapPin, RefreshCw, UserCheck } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { MarginCheck } from "./margin-check";
import { DeploymentView } from "./problem-views";
import { SiteBoard } from "./site-board";

/** Staffing → Deployments (/products/staffing-resource-management/deployments). Words: "FeaturePage.deployments". */
export function DeploymentsPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="deployments"
      product="staffing"
      hero={<SiteBoard />}
      views={[0, 1, 2, 3].map((i) => (
        <DeploymentView key={i} index={i} />
      ))}
      tryIt={<MarginCheck />}
      moduleIcons={[MapPin, UserCheck, ChartPie, Link2, RefreshCw, CircleDollarSign]}
      nextHrefs={[`${staffing}/offers-onboarding`, `${staffing}/candidates`, `${staffing}#after`]}
    />
  );
}
