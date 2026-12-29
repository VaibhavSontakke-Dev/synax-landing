import { FlaskConical, GitBranch, ListOrdered, Scale, Thermometer, Weight } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { BatchCalculator } from "./batch-calculator";
import { RubberView } from "./problem-views";
import { WeighScreen } from "./weigh-screen";

/** Manufacturing ERP → Rubber compounds (/products/manufacturing-erp/rubber-compounds). Words: "FeaturePage.rubber". */
export function RubberPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="rubber"
      product="precision"
      hero={<WeighScreen />}
      views={[0, 1, 2, 3].map((i) => (
        <RubberView key={i} index={i} />
      ))}
      tryIt={<BatchCalculator />}
      moduleIcons={[FlaskConical, ListOrdered, Scale, Weight, Thermometer, GitBranch]}
      nextHrefs={[`${erp}/quality-audit`, `${erp}/sales-purchase-stores`, `${erp}/rubber-manufacturing`]}
    />
  );
}
