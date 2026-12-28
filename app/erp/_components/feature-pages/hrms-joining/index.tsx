import { ArrowLeftRight, CalendarClock, FileCheck2, FolderOpen, ListChecks, UserRound } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { JoiningFile } from "./joining-file";
import { ProbationClock } from "./probation-clock";
import { JoiningView } from "./problem-views";

/** HRMS → Joining & records (/products/hrms/joining-records). Words: "FeaturePage.joining". */
export function JoiningPage() {
  return (
    <FeaturePage
      featureKey="joining"
      product="hrms"
      hero={<JoiningFile />}
      views={[0, 1, 2, 3].map((i) => (
        <JoiningView key={i} index={i} />
      ))}
      tryIt={<ProbationClock />}
      moduleIcons={[ListChecks, FileCheck2, UserRound, CalendarClock, ArrowLeftRight, FolderOpen]}
      nextHrefs={[`${hrefFor("hrms")}/recruitment`, `${hrefFor("hrms")}/attendance-leave`, `${hrefFor("hrms")}/self-service`]}
    />
  );
}
