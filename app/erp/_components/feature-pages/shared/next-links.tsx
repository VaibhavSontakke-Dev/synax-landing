import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

/** Where the work goes after this feature. */
export function NextLinks({ items }: { items: { href: string; title: string; copy: string }[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title}>
          <Link
            href={item.href}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            <span className="flex items-center justify-between gap-2 text-base font-bold text-slate-900">
              {item.title}
              <ArrowRight className="size-4 shrink-0 text-accent-strong transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <span className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.copy}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
