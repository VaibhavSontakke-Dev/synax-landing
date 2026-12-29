import { BadgeCheck, CalendarRange, ClipboardList, FileCheck2, Gauge, Route } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { LoadCheck } from "./load-check";
import { RouteView } from "./problem-views";
import { TravelCard } from "./travel-card";

/** Manufacturing ERP → Route cards (/products/manufacturing-erp/route-cards). Words: "FeaturePage.routeCards". */
export function RouteCardsPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="routeCards"
      product="precision"
      hero={<TravelCard />}
      views={[0, 1, 2, 3].map((i) => (
        <RouteView key={i} index={i} />
      ))}
      tryIt={<LoadCheck />}
      moduleIcons={[Route, BadgeCheck, CalendarRange, ClipboardList, Gauge, FileCheck2]}
      nextHrefs={[`${erp}#shop-floor`, `${erp}#quality`, `${erp}/sales-purchase-stores`]}
    />
  );
}
