import { CalendarDays, CircleCheck, FileSpreadsheet, NotebookPen, ReceiptText, Timer } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { DailyLog } from "./daily-log";
import { TimesheetView } from "./problem-views";
import { WeekEntry } from "./week-entry";

/** Staffing → Timesheets (/products/staffing-resource-management/timesheets). Words: "FeaturePage.timesheets". */
export function TimesheetsPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="timesheets"
      product="staffing"
      hero={<WeekEntry />}
      views={[0, 1, 2, 3].map((i) => (
        <TimesheetView key={i} index={i} />
      ))}
      tryIt={<DailyLog />}
      moduleIcons={[NotebookPen, Timer, FileSpreadsheet, CalendarDays, CircleCheck, ReceiptText]}
      nextHrefs={[`${staffing}/deployments`, `${staffing}/offers-onboarding`, `${staffing}#after`]}
    />
  );
}
