import { Building2, CalendarClock, ClockAlert, IndianRupee, ListFilter, Siren } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { FlagCheck } from "./flag-check";
import { SignalsView } from "./problem-views";
import { SignalBoard } from "./signal-board";

/** Project Management → Signals (/products/project-management/signals). Words: "FeaturePage.projectSignals". */
export function ProjectSignalsPage() {
  return (
    <FeaturePage
      featureKey="projectSignals"
      product="projects"
      hero={<SignalBoard />}
      views={[0, 1, 2, 3].map((i) => (
        <SignalsView key={i} index={i} />
      ))}
      tryIt={<FlagCheck />}
      moduleIcons={[IndianRupee, ClockAlert, CalendarClock, Building2, Siren, ListFilter]}
      nextHrefs={[`${hrefFor("projects")}/analytics`, `${hrefFor("projects")}/team-hours`, `${hrefFor("projects")}/project-billing`]}
    />
  );
}
