import { useTranslations } from "next-intl";
import { Activity, CalendarRange, Hand, PlugZap, ScanLine, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Block } from "../../site-page";

/** Plan, run, watch: the three layers of the shop floor (words from "ProductPage.shopfloor.layers.l<n>", also used on the Shop Floor page). */
const LAYERS: { icon: LucideIcon }[] = [{ icon: CalendarRange }, { icon: ScanLine }, { icon: Activity }];
/** How a machine connects (words from "ProductPage.shopfloor.connect.c<n>"). */
const CONNECT: { icon: LucideIcon }[] = [{ icon: PlugZap }, { icon: Server }, { icon: Hand }];

/** Shop floor and machines: plan, run, watch, and how a machine connects (the words are the Shop Floor page's own). */
export function ShopFloor() {
  const t = useTranslations("ProductPage.precision");
  const tsf = useTranslations("ProductPage.shopfloor");
  return (
    <Block id="shop-floor" tag={t("shop.tag")} title={t("shop.title")} lead={t("shop.lead")}>
      <ol className="grid gap-4 md:grid-cols-3">
        {LAYERS.map((l, i) => {
          const Icon = l.icon;
          return (
            <li key={i} className="relative flex flex-col rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="absolute top-4 right-4 flex size-7 items-center justify-center rounded-full bg-brand-solid text-xs font-semibold text-white" aria-hidden="true">{i + 1}</span>
              <p className="sr-only">{i + 1}</p>
              <h3 className="text-base font-bold text-slate-900">{tsf(`layers.l${i + 1}.title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tsf(`layers.l${i + 1}.copy`)}</p>
            </li>
          );
        })}
      </ol>
      <p className="mt-8 mb-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">{t("shop.connectTag")}</p>
      <ul className="grid gap-4 md:grid-cols-3">
        {CONNECT.map((c, i) => {
          const Icon = c.icon;
          return (
            <li key={i} className="rounded-2xl border border-t-4 border-slate-200 border-t-emerald-600 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{tsf(`connect.c${i + 1}.title`)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tsf(`connect.c${i + 1}.copy`)}</p>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}
