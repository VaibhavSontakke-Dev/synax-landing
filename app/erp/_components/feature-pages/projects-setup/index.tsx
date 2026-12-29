import { Activity, Building2, Contact, FileText, List, Tags } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { AddProject } from "./add-project";
import { SetupView } from "./problem-views";
import { StatusList } from "./status-list";

/** Project Management → Project setup (/products/project-management/setup). Words: "FeaturePage.projectSetup". */
export function ProjectSetupPage() {
  return (
    <FeaturePage
      featureKey="projectSetup"
      product="projects"
      hero={<AddProject />}
      views={[0, 1, 2, 3].map((i) => (
        <SetupView key={i} index={i} />
      ))}
      tryIt={<StatusList />}
      moduleIcons={[FileText, Building2, Tags, Activity, Contact, List]}
      nextHrefs={[`${hrefFor("projects")}/team-hours`, `${hrefFor("projects")}/project-billing`, `${hrefFor("projects")}/signals`]}
    />
  );
}
