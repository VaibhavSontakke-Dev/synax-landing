import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { slug } from "@/i18n/slug";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";
import { PRODUCT_DATA, hrefFor, routeFor, type ProductKey } from "../../_data/products";
import { INDUSTRY_PAGES, industryBySlug, industryHref } from "../../_data/industries";
import { localizeModules } from "../../_data/localize";
import { INDUSTRY_ICON } from "../industry-icons";
import { LIVE_FAQ } from "../../_data/live";
import type { SolutionKey } from "../../_data/solutions";
import type { SolutionPath } from "../../_data/solution-paths";
import { Block, Breadcrumb, CtaBand, Faq } from "../site-page";
import { SectionTag } from "../section-tag";
import { DemoButton, TourButton } from "../demo-buttons";
import { HeroBackdrop } from "../home-hero";
import { HeroFit } from "../hero-fit";

/**
 * Pieces shared by the six product pages. Each product page builds its own hero and body (they are meant to
 * look different); only the breadcrumb, hero copy, "start with" path and the closing sections live here.
 */

/**
 * Hero band with the home page's backdrop (dot grid, soft glow, navy and orange base line) and the standard
 * width and spacing. Put the page's own hero layout inside.
 *
 * Same frame on all six product pages: on desktop the band fills exactly the first screen under the header
 * (like the home hero), the breadcrumb is pinned at the top and the hero content starts a fixed gap below it,
 * so the breadcrumb and the first line (eyebrow / title) sit in the same place on every page. Each page sizes its own content from the viewport height
 * so it does not overflow.
 */
export function HeroBand({ productKey, compact = false, children }: { productKey: ProductKey; /** For a hero that is only copy and a picture: the content is centred in the screen under the breadcrumb and scaled up a little (to 1.2x), so the hero fills the first screen without a wide empty band. */ compact?: boolean; children: React.ReactNode }) {
  const t = useTranslations("ProductShared");
  const tpr = useTranslations("Products");
  return (
    <section aria-labelledby="product-heading" className={`relative isolate overflow-hidden lg:flex lg:min-h-[calc(100svh-4.1rem)]`}>
      <HeroFit grow={compact ? 1.2 : 1} />
      <HeroBackdrop />
      <div className={`mx-auto flex w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-5`}>
        <Breadcrumb items={[{ label: t("breadcrumbProducts"), href: "/products" }, { label: tpr(`${productKey}.name`) }]} />
        <div className={compact ? "lg:my-auto lg:py-4" : "lg:mt-[clamp(0.5rem,6vh,4rem)]"}>{children}</div>
      </div>
    </section>
  );
}

/** Eyebrow, H1, subtitle, lead and the "Watch overview" button. `center` for centred heroes. */
export function HeroCopy({
  productKey,
  eyebrow,
  title,
  subtitle,
  lead,
  center = false,
  centerBelowLg = false,
  compact = false,
  secondTourLabel,
  thirdTourLabel,
  soleTour,
  nextTour,
  demoProduct,
}: {
  productKey: ProductKey;
  /** Also show "Schedule a Free Demo", opening the form with this product chosen. */
  demoProduct?: string;
  eyebrow: string;
  /** Defaults to the product name. */
  title?: string;
  subtitle: string;
  lead: string;
  center?: boolean;
  /** Centred on phones and tablets, left-aligned from `lg` (for a two-column hero). */
  centerBelowLg?: boolean;
  /** A smaller headline, for narrow cards and long titles. */
  compact?: boolean;
  /** Label of an optional second tour button; it opens the tour titled "<product> Tour 2" in `TOURS`. */
  secondTourLabel?: string;
  /** The same for a third tour button ("<product> Tour 3"). */
  thirdTourLabel?: string;
  /**
   * Show one tour button only, with the usual "Watch overview" label, opening "<product> Tour <n>" in `TOURS`
   * (the second and third labels are then ignored).
   */
  soleTour?: number;
  /**
   * With `soleTour`: a second button, labelled `secondTourLabel`, opening "<product> Tour <n>" (for example the
   * Manufacturing ERP page: Watch overview = film 3, Watch overview 2 = film 4).
   */
  nextTour?: number;
}) {
  // The tour is looked up by its English title (`_data/tours.ts`); only the visible name is translated.
  const route = routeFor(productKey);
  const tpr = useTranslations("Products");
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : centerBelowLg ? "mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-xl lg:text-left" : "max-w-xl"}>
      <SectionTag lines="start">{eyebrow}</SectionTag>
      <h1
        id="product-heading"
        className={`mt-3 leading-tight font-extrabold tracking-tight text-brand ${compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl lg:text-5xl"}`}
      >
        {title ?? tpr(`${productKey}.name`)}
      </h1>
      <p className="mt-2 text-base font-semibold text-slate-700">{subtitle}</p>
      <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">{lead}</p>
      <div className={`mt-7 flex flex-wrap gap-3 ${center ? "justify-center" : centerBelowLg ? "justify-center lg:justify-start" : ""}`}>
        {demoProduct ? <DemoButton product={demoProduct} /> : null}
        {soleTour ? (
          <>
            <TourButton title={`${route.name} Tour ${soleTour}`} />
            {nextTour && secondTourLabel ? <TourButton title={`${route.name} Tour ${nextTour}`}>{secondTourLabel}</TourButton> : null}
          </>
        ) : (
          <>
            <TourButton title={`${route.name} Tour`} />
            {secondTourLabel ? <TourButton title={`${route.name} Tour 2`}>{secondTourLabel}</TourButton> : null}
            {thirdTourLabel ? <TourButton title={`${route.name} Tour 3`}>{thirdTourLabel}</TourButton> : null}
          </>
        )}
      </div>
    </div>
  );
}

/** Module names as small chips. */
export function ModChips({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((m) => (
        <li key={m} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11.5px] font-medium text-slate-600">
          {m}
        </li>
      ))}
    </ul>
  );
}

/** The portal's "start with what hurts most" path for a product (from `solution-paths.ts`). */
export function StartPath({ path, solution }: { path: SolutionPath; solution: SolutionKey }) {
  const t = useTranslations("ProductShared.startPath");
  const tp = useTranslations("SolutionPaths");
  const tm = useTranslations("Modules");
  return (
    <Block id="start" tag={t("tag")} title={t("title")} lead={t("lead")} tone="white">
      <div className="grid gap-5 md:grid-cols-[1fr_1.2fr]">
        <p className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5 text-sm leading-relaxed text-slate-700">
          <span className="block text-[11px] font-bold tracking-wider text-accent-strong uppercase">{t("whatHurts")}</span>
          <span className="mt-1 block text-base font-semibold text-slate-900">{tp(`${solution}.pain`)}</span>
        </p>
        <div className="rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-brand uppercase">{t("startWith")}</p>
          <ol className="mt-2 space-y-1.5">
            {path.start.map((m, n) => (
              <li key={m} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-solid text-[11px] font-semibold text-white">{n + 1}</span>
                {tm(slug(m))}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[11px] font-bold tracking-wider text-slate-500 uppercase">{t("thenAdd")}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {path.then.map((m) => (
              <li key={m} className="flex items-center gap-1 rounded-md border border-dashed border-sky-300 bg-sky-50 px-2 py-1 text-[11.5px] font-medium text-slate-700">
                <Plus className="size-3 text-sky-700" aria-hidden="true" />
                {tm(slug(m))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Block>
  );
}

export interface Related {
  label: string;
  note: string;
  href: string;
  /** Set for product cards, so the name is read in the visitor's language. */
  key?: ProductKey;
}

/** A product as a "works with" card. */
export function relatedProduct(key: ProductKey, note: string): Related {
  return { label: routeFor(key).name, note, href: hrefFor(key), key };
}

/** Desktop columns and width of the "Works with" grid by card count (full literal class names so Tailwind keeps them). */
/** The module groups of a product (3 groups, from "ProductModules.<key>"), as cards with the module names as chips. */
export function ModuleDirectory({ productKey }: { productKey: ProductKey }) {
  const t = useTranslations("ProductShared.modules");
  const tp = useTranslations("ProductModules");
  const tpr = useTranslations("Products");
  const section = PRODUCT_DATA[productKey].moduleSection;
  if (!section) return null;
  const modules = localizeModules(section, productKey, tp);
  return (
    <Block id="modules" tag={t("tag")} title={t("title", { name: tpr(`${productKey}.name`) })} lead={t("lead")} tone="white">
      <ul className="grid gap-4 md:grid-cols-3">
        {modules.groups.map((g) => (
          <li key={g.id} className="rounded-2xl border border-t-4 border-slate-200 border-t-blue-900 bg-surface p-5 shadow-sm">
            <h3 className="text-[15px] font-bold text-slate-900">{g.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{g.description}</p>
            <ModChips items={g.items} className="mt-3" />
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** Cards that link to the service pages (industry pages) a product is used in; the names come from "Industries.<slug>". */
export function BuiltFor({ productKey, slugs }: { productKey: ProductKey; slugs: string[] }) {
  const t = useTranslations("ProductShared.builtFor");
  const ti = useTranslations("Industries");
  const tpr = useTranslations("Products");
  const pages = slugs.map((id) => INDUSTRY_PAGES.find((p) => p.slug === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <Block id="built-for" tag={t("tag")} title={t("title", { name: tpr(`${productKey}.name`) })} lead={t("lead")}>
      <ul className={`mx-auto grid gap-3 sm:grid-cols-2 ${pages.length === 1 ? "max-w-md sm:grid-cols-1" : ""}`}>
        {pages.map((page) => {
          const Icon = INDUSTRY_ICON[page.icon];
          return (
            <li key={page.slug}>
              <Link
                href={industryHref(page.slug)}
                className="group flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 text-brand transition-colors group-hover:border-brand-line group-hover:bg-brand-solid group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">{ti(`${page.slug}.name`)}</span>
                  <span className="block text-xs text-slate-500">{ti(`${page.slug}.menu`)}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}

/** "Running on Synax": the Senwell Group companies that run on it (the same names and words as the solution pages). */
function ProofStrip() {
  const t = useTranslations("SolutionPage.proof");
  const names = industryBySlug("industrial-machinery-equipment")?.proof ?? [];
  if (names.length === 0) return null;
  return (
    <section id="proof" aria-labelledby="proof-heading" className="scroll-mt-32 border-y border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto mb-6 max-w-2xl space-y-2 text-center">
          <SectionTag>{t("tag")}</SectionTag>
          <h2 id="proof-heading" className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {t("title")}
          </h2>
          <p className="text-sm text-slate-600">{t("lead")}</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {names.map((name) => (
            <li key={name} className="rounded-2xl border border-slate-200 bg-surface p-4 text-center text-sm font-extrabold tracking-tight text-slate-900 shadow-sm">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const WORKS_WITH_COLS: Record<number, string> = {
  1: "max-w-sm sm:grid-cols-1",
  2: "max-w-3xl",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

/** Portal FAQ entries by question, followed by any extra ones written for this product. */
export function faqItems(portalQuestions: string[], extra: { q: string; a: string }[] = []) {
  const portal = portalQuestions.map((q) => LIVE_FAQ.find((f) => f.q === q)).filter((f): f is { q: string; a: string } => Boolean(f));
  return [...extra, ...portal];
}

/**
 * Closing sections shared by every product page: one "works with" section (AI first, then the related products and pages), the FAQ and the call-to-action band.
 * Notes in `related` and the product's own extra FAQ entries are passed in already translated; the portal's FAQ entries (found by their
 * English question) are read from the "Faq" messages here.
 */
export function ProductTail({
  productKey,
  related,
  faq,
  soleTour,
}: {
  productKey: ProductKey;
  related: Related[];
  faq: { q: string; a: string }[];
  /** The tour number the closing band plays ("<product> Tour <n>"), as in HeroCopy. */
  soleTour?: number;
}) {
  const route = routeFor(productKey);
  const t = useTranslations("ProductShared");
  const tpr = useTranslations("Products");
  const tf = useTranslations("Faq");
  const name = tpr(`${productKey}.name`);
  const items = faq.map((f) => (tf.has(`${slug(f.q)}.q`) ? { q: tf(`${slug(f.q)}.q`), a: tf(`${slug(f.q)}.a`) } : f));
  return (
    <>
      {/* One section: Synax AI (a feature of every product, powered by Google Gemini) first, then the products and pages this one works with. */}
      <Block id="works-with" tag={t("worksWith.tag")} title={t("worksWith.title")} lead={t("worksWith.lead")}>
        <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-surface text-accent-strong">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">{t("ai.title", { name })}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{t("ai.lead")}</p>
            </div>
          </div>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {(["p1", "p2", "p3"] as const).map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                <Check className="mt-0.5 size-4 shrink-0 text-orange-500" aria-hidden="true" />
                <span>{t(`ai.${p}`)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <Link href={hrefFor("ai")} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
              {t("ai.cta")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
        {/* As many columns as cards (up to four), centred, so three cards do not leave an empty slot on the right. */}
        <ul className={`mx-auto mt-4 grid gap-3 sm:grid-cols-2 ${WORKS_WITH_COLS[Math.min(related.length, 4)] ?? WORKS_WITH_COLS[4]}`}>
          {related.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <span className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900">
                  {r.key ? tpr(`${r.key}.name`) : r.label}
                  <ArrowRight className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                </span>
                <span className="mt-1 text-xs leading-snug text-slate-600">{r.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      <ProofStrip />

      <Block id="faq" tag={t("faq.tag")} title={t("faq.title", { name })} lead={t("faq.lead")} tone="white">
        <Faq items={items} />
      </Block>

      <CtaBand
        tone="light"
        tourTitle={soleTour ? `${route.name} Tour ${soleTour}` : `${route.name} Tour`}
        product={route.name}
        title={t("cta.title", { name })}
        text={t("cta.text")}
      />
    </>
  );
}
