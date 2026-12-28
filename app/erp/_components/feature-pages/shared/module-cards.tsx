import type { LucideIcon } from "lucide-react";
import { ModChips } from "../../product-pages/shared";

/** What a feature holds, one card per part: an icon, a sentence and the details it records. */
export function ModuleCards({ items }: { items: { Icon: LucideIcon; title: string; copy: string; fields: string[] }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ Icon, title, copy, fields }) => (
        <li key={title} className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
          <span className="absolute inset-x-0 top-0 h-1 bg-brand-solid" aria-hidden="true" />
          <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{copy}</p>
          <ModChips items={fields} className="mt-3 border-t border-slate-100 pt-3" />
        </li>
      ))}
    </ul>
  );
}
