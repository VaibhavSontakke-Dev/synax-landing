import { CalendarClock, FileSpreadsheet, Filter, MessagesSquare, UserPlus, Users } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { LeadFunnel } from "./lead-funnel";
import { LeadView } from "./problem-views";

/** Project Management → Leads & meetings (/products/project-management/leads-meetings). Words: "FeaturePage.projectLeads". */
export function ProjectLeadsPage() {
  const projects = hrefFor("projects");
  return (
    <FeaturePage
      featureKey="projectLeads"
      product="projects"
      hero={<LeadFunnel />}
      views={[0, 1, 2, 3].map((i) => (
        <LeadView key={i} index={i} />
      ))}
      moduleIcons={[UserPlus, Users, CalendarClock, MessagesSquare, Filter, FileSpreadsheet]}
      nextHrefs={[`${projects}/setup`, `${projects}/project-billing`, `${projects}/analytics`]}
    />
  );
}
