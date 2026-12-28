import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { DemoButton } from "../../demo-buttons";
import { FitScreen } from "./fit-screen";

/**
 * The hero of a feature page. It looks unlike a product page's on purpose: centred words and, below them, a wide
 * picture the visitor can work with. Every text arrives already translated.
 */
export function SpotlightHero({
  crumbs,
  eyebrow,
  titleHead,
  titleTail,
  lead,
  product,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  titleHead: string;
  titleTail: string;
  lead: string;
  /** Preselected in the demo form. */
  product: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby="feature-heading" className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-b from-orange-50 via-surface to-sky-50">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(#64748b33_1px,transparent_1px)] bg-size-[22px_22px]" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 sm:py-3">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 ? <ChevronRight className="size-3" aria-hidden="true" /> : null}
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-slate-900">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mx-auto mt-4 max-w-3xl text-center sm:mt-1">
          <p className="text-[11px] font-bold tracking-[0.2em] text-accent-strong uppercase">{eyebrow}</p>
          <h1 id="feature-heading" className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-brand sm:mt-1 sm:text-3xl">
            {titleHead} <span className="text-accent-strong">{titleTail}</span>
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm sm:mt-1 leading-relaxed text-slate-700">{lead}</p>
          <DemoButton product={product} className="mt-3 sm:mt-2 sm:!py-2" />
        </div>
        <div className="mt-5 sm:mt-3">
          <FitScreen>{children}</FitScreen>
        </div>
      </div>
    </section>
  );
}
