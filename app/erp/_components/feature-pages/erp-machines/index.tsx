import { Activity, Cable, Gauge, MonitorSmartphone, OctagonAlert, Timer } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { OeeCheck } from "./oee-check";
import { MachineView } from "./problem-views";
import { ShiftTimeline } from "./shift-timeline";

/** Manufacturing ERP → Machine monitoring (/products/manufacturing-erp/machine-monitoring). Words: "FeaturePage.machines". */
export function MachinesPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="machines"
      product="precision"
      hero={<ShiftTimeline />}
      views={[0, 1, 2, 3].map((i) => (
        <MachineView key={i} index={i} />
      ))}
      tryIt={<OeeCheck />}
      moduleIcons={[Cable, Activity, OctagonAlert, Timer, Gauge, MonitorSmartphone]}
      nextHrefs={[`${erp}/route-cards`, `${erp}#quality`, `${erp}#more`]}
    />
  );
}
