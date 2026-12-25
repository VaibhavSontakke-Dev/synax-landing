import { useTranslations } from "next-intl";
import { slug } from "@/i18n/slug";
import { BadgeCheck, ClipboardCheck, FileCheck2, Gauge, Hand, PlugZap, Server, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Block } from "./site-page";

const CONNECT: LucideIcon[] = [PlugZap, Server, Hand];

/** The quality records, by their module names; the lines under them are "SolutionPage.quality.d<n>". */
const QUALITY: { module: string; Icon: LucideIcon }[] = [
  { module: "FAIR register", Icon: ClipboardCheck },
  { module: "Certificate of conformance", Icon: FileCheck2 },
  { module: "NCR / CAPA", Icon: TriangleAlert },
  { module: "Calibration", Icon: Gauge },
  { module: "Stage buy-offs", Icon: BadgeCheck },
];

const CARD = "rounded-2xl border border-t-4 border-slate-200 bg-surface p-5 shadow-sm";

/** How a machine connects (the Shop Floor page's own words, as on the Manufacturing ERP page). */
export function Machines() {
  const t = useTranslations("SolutionPage.machines");
  const tsf = useTranslations("ProductPage.shopfloor");
  return (
    <Block id="machines" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <ul className="grid gap-4 md:grid-cols-3">
        {CONNECT.map((Icon, i) => (
          <li key={i} className={`${CARD} border-t-emerald-600`}>
            <span className="flex size-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{tsf(`connect.c${i + 1}.title`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tsf(`connect.c${i + 1}.copy`)}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}

export function Quality() {
  const t = useTranslations("SolutionPage.quality");
  const tm = useTranslations("Modules");
  return (
    <Block id="quality" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {QUALITY.map(({ module, Icon }, i) => (
          <li key={module} className={`${CARD} border-t-blue-900 last:max-md:col-span-2`}>
            <span className="flex size-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-sm font-bold text-slate-900">{tm(slug(module))}</h3>
            <p className="mt-1 text-xs leading-snug text-slate-600">{t(`d${i + 1}`)}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
