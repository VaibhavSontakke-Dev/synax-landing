import { Calculator, Coins, Percent, CalendarDays, FileClock, Landmark } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { TermsBuilder } from "./terms-builder";
import { TermsView } from "./problem-views";

/** Project Management → Billing terms (/products/project-management/billing-terms). Words: "FeaturePage.projectTerms". */
export function ProjectTermsPage() {
  return (
    <FeaturePage
      featureKey="projectTerms"
      product="projects"
      hero={<TermsBuilder />}
      views={[0, 1, 2, 3].map((i) => (
        <TermsView key={i} index={i} />
      ))}
      moduleIcons={[Calculator, Coins, Percent, CalendarDays, FileClock, Landmark]}
      nextHrefs={[`${hrefFor("projects")}/project-billing`, `${hrefFor("projects")}/contract-schedule`, `${hrefFor("projects")}/analytics`]}
    />
  );
}
