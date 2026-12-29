import { ClipboardCheck, FileText, FileUp, ListChecks, Send, ShieldCheck } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { GateCheck } from "./gate-check";
import { OfferDesk } from "./offer-desk";
import { OfferView } from "./problem-views";

/** Staffing → Offers & onboarding (/products/staffing-resource-management/offers-onboarding). Words: "FeaturePage.offers". */
export function OffersPage() {
  const staffing = hrefFor("staffing");
  return (
    <FeaturePage
      featureKey="offers"
      product="staffing"
      hero={<OfferDesk />}
      views={[0, 1, 2, 3].map((i) => (
        <OfferView key={i} index={i} />
      ))}
      tryIt={<GateCheck />}
      moduleIcons={[FileText, FileUp, Send, ShieldCheck, ListChecks, ClipboardCheck]}
      nextHrefs={[`${staffing}/candidates`, `${staffing}/requirements`, `${staffing}#after`]}
    />
  );
}
