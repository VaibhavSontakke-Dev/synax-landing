import { ClipboardCheck, FileText, PackageCheck, ShoppingCart, Warehouse, Wallet } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { OrderLanes } from "./order-lanes";
import { SalesView } from "./problem-views";
import { ReceiptCheck } from "./receipt-check";

/** Manufacturing ERP → Sales, purchase & stores (/products/manufacturing-erp/sales-purchase-stores). Words: "FeaturePage.sales". */
export function SalesPage() {
  const erp = hrefFor("precision");
  return (
    <FeaturePage
      featureKey="sales"
      product="precision"
      hero={<OrderLanes />}
      views={[0, 1, 2, 3].map((i) => (
        <SalesView key={i} index={i} />
      ))}
      tryIt={<ReceiptCheck />}
      moduleIcons={[FileText, ClipboardCheck, ShoppingCart, PackageCheck, Warehouse, Wallet]}
      nextHrefs={[`${erp}#shop-floor`, `${erp}#customer-material`, `${erp}#accounts`]}
    />
  );
}
