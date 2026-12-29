import { CalendarCheck, CalendarDays, Coins, FileSpreadsheet, NotebookPen, Users } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { MonthSheet } from "./month-sheet";
import { TeamView } from "./problem-views";
import { ShiftTeams } from "./shift-teams";

/** Project Management → Team & hours (/products/project-management/team-hours). Words: "FeaturePage.teamHours". */
export function TeamHoursPage() {
  return (
    <FeaturePage
      featureKey="teamHours"
      product="projects"
      hero={<MonthSheet />}
      views={[0, 1, 2, 3].map((i) => (
        <TeamView key={i} index={i} />
      ))}
      tryIt={<ShiftTeams />}
      moduleIcons={[Users, NotebookPen, CalendarCheck, CalendarDays, Coins, FileSpreadsheet]}
      nextHrefs={[`${hrefFor("projects")}/cost-margin`, hrefFor("projects"), hrefFor("hrms")]}
    />
  );
}
