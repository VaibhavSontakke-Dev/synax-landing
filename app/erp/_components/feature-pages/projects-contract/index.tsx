import { CalendarRange, Clock, Umbrella, FileSignature, CalendarPlus, History } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { ContractWatch } from "./contract-watch";
import { ContractView } from "./problem-views";
import { ShiftDay } from "./shift-day";

/** Project Management → Contract & schedule (/products/project-management/contract-schedule). Words: "FeaturePage.projectContract". */
export function ProjectContractPage() {
  return (
    <FeaturePage
      featureKey="projectContract"
      product="projects"
      hero={<ContractWatch />}
      views={[0, 1, 2, 3].map((i) => (
        <ContractView key={i} index={i} />
      ))}
      tryIt={<ShiftDay />}
      moduleIcons={[CalendarRange, Clock, Umbrella, FileSignature, CalendarPlus, History]}
      nextHrefs={[`${hrefFor("projects")}/billing-terms`, `${hrefFor("projects")}/team-hours`, `${hrefFor("projects")}/signals`]}
    />
  );
}
