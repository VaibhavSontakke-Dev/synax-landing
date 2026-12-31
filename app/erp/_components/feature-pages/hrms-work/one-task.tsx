import { CalendarClock, ClipboardList, Factory, Paperclip, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS: LucideIcon[] = [ClipboardList, Users, Factory, CalendarClock, Paperclip];

/** One factory task read as five plain answers, each tied to the ERP's field. Words are "FeaturePage.work.one". */
export function OneTask() {
  const t = useTranslations("FeaturePage.work.one");
  const parts = t.raw("parts") as { ask: string; value: string; field: string }[];
  return (
    <div className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl sm:p-5">
      <p className="text-sm font-bold text-slate-900">{t("title")}</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {parts.map((p, i) => {
          const Icon = ICONS[i];
          return (
            <li key={p.ask} className="flex flex-col rounded-2xl border border-t-4 border-slate-200 border-t-orange-500 bg-slate-50 p-3">
              <Icon className="size-5 text-brand" aria-hidden="true" />
              <p className="mt-2 text-xs font-bold text-accent-strong uppercase">{p.ask}</p>
              <p className="mt-1 flex-1 text-sm font-extrabold text-slate-900">{p.value}</p>
              <p className="mt-2 text-[11px] text-slate-500">{p.field}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-right text-[11px] text-slate-500">{t("sample")}</p>
    </div>
  );
}
