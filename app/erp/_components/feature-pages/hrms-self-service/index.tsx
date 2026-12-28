import { CalendarDays, Fingerprint, FileText, LaptopMinimal, Send, UserRound } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { PhoneDesk } from "./phone-desk";
import { SelfServiceView } from "./problem-views";
import { RequestTracker } from "./request-tracker";

/** HRMS → Self-service (/products/hrms/self-service). Words: "FeaturePage.selfService". */
export function SelfServicePage() {
  return (
    <FeaturePage
      featureKey="selfService"
      product="hrms"
      hero={<PhoneDesk />}
      views={[0, 1, 2, 3].map((i) => (
        <SelfServiceView key={i} index={i} />
      ))}
      tryIt={<RequestTracker />}
      moduleIcons={[UserRound, Fingerprint, CalendarDays, Send, FileText, LaptopMinimal]}
      nextHrefs={[`${hrefFor("hrms")}/attendance-leave`, `${hrefFor("hrms")}/recruitment`, `${hrefFor("hrms")}#lifecycle`]}
    />
  );
}
