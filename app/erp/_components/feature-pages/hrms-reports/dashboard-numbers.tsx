import { CalendarCheck, DoorOpen, UserPlus, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { Block } from "../../site-page";

/** The four groups of the ERP's HRMS Analytics Dashboard and how many numbers each one lists. */
const GROUPS = [
  { id: "workforce", icon: Users, count: 5 },
  { id: "recruitment", icon: UserPlus, count: 6 },
  { id: "attendance", icon: CalendarCheck, count: 5 },
  { id: "offboarding", icon: DoorOpen, count: 5 },
] as const;

/** What the analytics dashboard counts, by group; names only, no figures. Words are "FeaturePage.reports.numbers". */
export function DashboardNumbers() {
  const t = useTranslations("FeaturePage.reports.numbers");
  return (
    <Block id="dashboard" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <ul className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map(({ id, icon: Icon, count }) => (
          <li key={id} className="rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-solid text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              {t(`${id}.title`)}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {Array.from({ length: count }, (_, i) => (
                <li key={i} className="flex items-start gap-2 text-sm leading-snug text-slate-700">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                  {t(`${id}.n${i + 1}`)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Block>
  );
}
