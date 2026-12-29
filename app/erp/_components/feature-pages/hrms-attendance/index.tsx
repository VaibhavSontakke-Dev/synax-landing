import { CalendarCheck, CalendarDays, Coffee, Fingerprint, ScrollText, Timer } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { OvertimeApprover } from "./overtime-approver";
import { AttendanceView } from "./problem-views";
import { WorkingDay } from "./working-day";

/** HRMS → Attendance & leave (/products/hrms/attendance-leave). Words: "FeaturePage.attendance". */
export function AttendancePage() {
  return (
    <FeaturePage
      featureKey="attendance"
      product="hrms"
      hero={<WorkingDay />}
      views={[0, 1, 2, 3].map((i) => (
        <AttendanceView key={i} index={i} />
      ))}
      tryIt={<OvertimeApprover />}
      moduleIcons={[Fingerprint, Timer, ScrollText, CalendarDays, CalendarCheck, Coffee]}
      nextHrefs={[`${hrefFor("hrms")}/payroll`, `${hrefFor("hrms")}#self-service`, hrefFor("precision")]}
    />
  );
}
