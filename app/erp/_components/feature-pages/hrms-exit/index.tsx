import { Banknote, ClipboardCheck, DoorOpen, KeyRound, MessagesSquare, Star } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { ClearanceCircle } from "./clearance-circle";
import { ExitView } from "./problem-views";
import { ReviewCard } from "./review-card";

/** HRMS → Performance & exit (/products/hrms/performance-exit). Words: "FeaturePage.exit". */
export function ExitPage() {
  return (
    <FeaturePage
      featureKey="exit"
      product="hrms"
      hero={<ClearanceCircle />}
      views={[0, 1, 2, 3].map((i) => (
        <ExitView key={i} index={i} />
      ))}
      tryIt={<ReviewCard />}
      moduleIcons={[Star, DoorOpen, ClipboardCheck, MessagesSquare, Banknote, KeyRound]}
      nextHrefs={[`${hrefFor("hrms")}/joining-records`, `${hrefFor("hrms")}/self-service`, `${hrefFor("hrms")}/recruitment`]}
    />
  );
}
