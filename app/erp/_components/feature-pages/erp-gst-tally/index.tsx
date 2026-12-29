import { BookOpenCheck, FileMinus2, ListChecks, QrCode, ReceiptText, Truck } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { InvoiceJourney } from "./invoice-journey";
import { InvoiceCheck } from "./invoice-check";
import { GstView } from "./problem-views";

/** Manufacturing ERP → GST & Tally (/products/manufacturing-erp/gst-tally). Words: "FeaturePage.gstTally". */
export function GstTallyPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="gstTally"
      product="precision"
      hero={<InvoiceJourney />}
      views={[0, 1, 2, 3].map((i) => (
        <GstView key={i} index={i} />
      ))}
      tryIt={<InvoiceCheck />}
      moduleIcons={[ReceiptText, QrCode, Truck, FileMinus2, BookOpenCheck, ListChecks]}
      nextHrefs={[`${erp}/sales-purchase-stores`, `${erp}/customer-material`, `${erp}#accounts`]}
    />
  );
}
