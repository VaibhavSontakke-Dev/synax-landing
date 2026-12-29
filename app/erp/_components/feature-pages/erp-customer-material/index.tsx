import { AlarmClock, ClipboardList, Route, Scale, Truck, Undo2 } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { AgeCheck } from "./age-check";
import { MaterialGrid } from "./material-grid";
import { MaterialView } from "./problem-views";

/** Manufacturing ERP → Customer material (/products/manufacturing-erp/customer-material). Words: "FeaturePage.customerMaterial". */
export function CustomerMaterialPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="customerMaterial"
      product="precision"
      hero={<MaterialGrid />}
      views={[0, 1, 2, 3].map((i) => (
        <MaterialView key={i} index={i} />
      ))}
      tryIt={<AgeCheck />}
      moduleIcons={[ClipboardList, Scale, Route, Truck, Undo2, AlarmClock]}
      nextHrefs={[`${erp}/sales-purchase-stores`, `${erp}/route-cards`, `${erp}#accounts`]}
    />
  );
}
