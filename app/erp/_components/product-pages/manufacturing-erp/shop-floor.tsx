import { useTranslations } from "next-intl";
import { Block } from "../../site-page";
import { ShopFloorBoard } from "./shop-floor-board";

/** How a machine connects, as in the ERP's machine monitoring setup (words from "ProductPage.precision.shop.connect.<id>"). */
const CONNECT = ["fanuc", "mtconnect", "older", "none"] as const;

/** Shop floor and machines: plan, run, watch, and one short row on how a machine connects. */
export function ShopFloor() {
  const t = useTranslations("ProductPage.precision.shop");
  return (
    <Block id="shop-floor" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <ShopFloorBoard />
      <div className="mt-6 rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm">
        <p className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">{t("connectTag")}</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CONNECT.map((id) => (
            <li key={id} className="border-l-4 border-emerald-600 pl-3">
              <h3 className="text-sm font-bold text-slate-900">{t(`connect.${id}.title`)}</h3>
              <p className="text-xs leading-relaxed text-slate-600">{t(`connect.${id}.copy`)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500">{t("gateway")}</p>
      </div>
    </Block>
  );
}
