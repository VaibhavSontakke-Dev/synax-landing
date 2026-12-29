import { Award, ClipboardCheck, FileCheck2, GitBranch, Ruler, TriangleAlert } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { GaugeCheck } from "./gauge-check";
import { QualityView } from "./problem-views";
import { TraceChain } from "./trace-chain";

/** Manufacturing ERP → Quality & audit (/products/manufacturing-erp/quality-audit). Words: "FeaturePage.quality". */
export function QualityPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="quality"
      product="precision"
      hero={<TraceChain />}
      views={[0, 1, 2, 3].map((i) => (
        <QualityView key={i} index={i} />
      ))}
      tryIt={<GaugeCheck />}
      moduleIcons={[ClipboardCheck, FileCheck2, Award, TriangleAlert, Ruler, GitBranch]}
      nextHrefs={[`${erp}/route-cards`, `${erp}/customer-material`, `${erp}#quality`]}
    />
  );
}
