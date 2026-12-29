import { BadgeCheck, FileSignature, FolderOpen, KeyRound, NotebookPen, Users } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { RequirementRelay } from "./requirement-relay";
import { RequirementView } from "./problem-views";
import { RoleCheck } from "./role-check";

/** Staffing → Requirements (/products/staffing-resource-management/requirements). Words: "FeaturePage.requirements". */
export function RequirementsPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="requirements"
      product="staffing"
      hero={<RequirementRelay />}
      views={[0, 1, 2, 3].map((i) => (
        <RequirementView key={i} index={i} />
      ))}
      tryIt={<RoleCheck />}
      moduleIcons={[NotebookPen, BadgeCheck, KeyRound, Users, FolderOpen, FileSignature]}
      nextHrefs={[`${staffing}#pipeline`, `${staffing}#after`, hrefFor("hrms")]}
    />
  );
}
