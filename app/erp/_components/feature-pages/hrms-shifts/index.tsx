import { CalendarDays, CalendarOff, Clock, FileSignature, Hourglass, Timer } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { OvertimeRule } from "./overtime-rule";
import { ShiftsView } from "./problem-views";
import { RuleTester } from "./rule-tester";

/** HRMS → Shifts & policies (/products/hrms/shifts-policies). Words: "FeaturePage.shifts". */
export function ShiftsPage() {
  return (
    <FeaturePage
      featureKey="shifts"
      product="hrms"
      hero={<RuleTester />}
      views={[0, 1, 2, 3].map((i) => (
        <ShiftsView key={i} index={i} />
      ))}
      tryIt={<OvertimeRule />}
      moduleIcons={[Clock, CalendarOff, Timer, Hourglass, CalendarDays, FileSignature]}
      nextHrefs={[`${hrefFor("hrms")}/attendance-leave`, `${hrefFor("hrms")}/joining-records`, `${hrefFor("hrms")}/self-service`]}
    />
  );
}
