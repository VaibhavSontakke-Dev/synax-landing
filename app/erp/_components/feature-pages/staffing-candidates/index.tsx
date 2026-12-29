import { ClipboardCheck, CalendarClock, KeyRound, ListTree, Target, UserRound } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { CandidateLanes } from "./candidate-lanes";
import { FeedbackForm } from "./feedback-form";
import { CandidateView } from "./problem-views";

/** Staffing → Candidates (/products/staffing-resource-management/candidates). Words: "FeaturePage.candidates". */
export function CandidatesPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="candidates"
      product="staffing"
      hero={<CandidateLanes />}
      views={[0, 1, 2, 3].map((i) => (
        <CandidateView key={i} index={i} />
      ))}
      tryIt={<FeedbackForm />}
      moduleIcons={[UserRound, ListTree, Target, CalendarClock, ClipboardCheck, KeyRound]}
      nextHrefs={[`${staffing}/requirements`, `${staffing}#pipeline`, `${staffing}#after`]}
    />
  );
}
