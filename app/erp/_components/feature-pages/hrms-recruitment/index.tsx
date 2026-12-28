import { BriefcaseBusiness, ClipboardList, FileText, HelpCircle, Mail, MessagesSquare, PhoneMissed, Send, Sheet, ShieldCheck, StickyNote, Users } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { BeforeAfter } from "./before-after";
import { HiringSimulator } from "./hiring-simulator";
import { ProblemView } from "./problem-views";

/** HRMS → Recruitment (/products/hrms/recruitment). Words: "FeaturePage.recruitment". */
export function RecruitmentPage() {
  return (
    <FeaturePage
      featureKey="recruitment"
      product="hrms"
      hero={<BeforeAfter namespace="FeaturePage.recruitment" icons={[<Mail key="0" className="size-4" />, <PhoneMissed key="1" className="size-4" />, <StickyNote key="2" className="size-4" />, <Sheet key="3" className="size-4" />, <HelpCircle key="4" className="size-4" />, <FileText key="5" className="size-4" />]} />}
      views={[0, 1, 2, 3].map((i) => (
        <ProblemView key={i} index={i} />
      ))}
      tryIt={<HiringSimulator />}
      moduleIcons={[ClipboardList, BriefcaseBusiness, Users, MessagesSquare, Send, ShieldCheck]}
      nextHrefs={[`${hrefFor("hrms")}#lifecycle`, `${hrefFor("hrms")}#self-service`, hrefFor("staffing")]}
    />
  );
}
