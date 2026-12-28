import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Check, ChevronRight, Sparkles } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { ERP_SUPPORTS, MAIN_PRODUCT_ROUTES, PRODUCT_DATA, hrefFor } from "../../erp/_data/products";
import { DemoButton, TourButton } from "../../erp/_components/demo-buttons";
import { Breadcrumb } from "../../erp/_components/site-page";
import { ProductsHeroVisual } from "../../erp/_components/product-pages/products-hero-visual";
import { SectionTag } from "../../erp/_components/section-tag";
import { TONE } from "../../erp/_components/route-tone";
import { localizedAlternates } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { HeroFit } from "../../erp/_components/hero-fit";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Meta.products");
  return { title: t("title"), description: t("description"), alternates: localizedAlternates("/products", locale) };
}

const HIGHLIGHTS = ["h1", "h2", "h3"] as const;

/** /products — one card per product, each linking to its own page. The words come from messages/*.json ("ProductsPage", "Products", "ProductData"). */
export default function ProductsIndexPage() {
  const t = useTranslations("ProductsPage");
  const tp = useTranslations("Products");
  const td = useTranslations("ProductData");
  const tn = useTranslations("Nav");
  return (
    <main>
      <section
        className="relative isolate overflow-hidden border-b border-sky-200 bg-gradient-to-b from-sky-100 via-sky-50 to-page lg:flex lg:min-h-[calc(100svh-4.1rem)]"
        aria-labelledby="products-index-heading"
      >
        <HeroFit grow={1.2} />
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="synax-stars absolute inset-0" />
          <div className="absolute inset-0 [background-image:radial-gradient(var(--grid-dot)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,#000,transparent_90%)]" />
          <div className="absolute -top-24 left-[30%] size-96 rounded-full bg-sky-300/40 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-orange-200/30 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-solid" />
          <div className="absolute bottom-0 left-0 h-1 w-32 bg-orange-300" />
        </div>
        <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:py-5">
          <Breadcrumb items={[{ label: tn("products", { count: MAIN_PRODUCT_ROUTES.length }) }]} />
          <div className="grid items-center gap-10 lg:my-auto lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-4">
            <div className="max-w-xl">
              <SectionTag lines="start">{t("tag")}</SectionTag>
              <h1 id="products-index-heading" className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-tight text-brand sm:text-3xl lg:text-[2.4rem]">
                {t("hero.head")}
                <span className="block text-accent-strong">{t("hero.tail")}</span>
              </h1>
              <p className="mt-3 text-[13.5px] leading-relaxed text-slate-700">{t("lead")}</p>
              <ul className="mt-4 space-y-2">
                {(["p1", "p2", "p3"] as const).map((k) => (
                  <li key={k} className="flex items-start gap-3 text-[13.5px] leading-snug font-medium text-slate-800">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-accent-strong">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {t(`hero.${k}`)}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
                <DemoButton />
                <TourButton title="Synax Platform Overview" />
              </div>
            </div>
            <div className="mx-auto aspect-[680/470] w-full max-w-xl lg:aspect-auto lg:h-[clamp(14rem,42vh,27rem)] lg:max-w-none">
              <ProductsHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <section aria-label={t("allAria")} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Six columns, two per card, so the last two of the five sit centred under the first three. */}
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {MAIN_PRODUCT_ROUTES.map((r) => {
            const meta = PRODUCT_DATA[r.key];
            const tone = TONE[r.tone];
            const Icon = meta.icon;
            const name = tp(`${r.key}.name`);
            return (
              <li
                key={r.key}
                className={`flex flex-col rounded-2xl lg:col-span-2 lg:[&:nth-child(4)]:col-start-2 border border-t-4 border-slate-200 bg-surface p-6 shadow-sm transition-shadow hover:shadow-md ${tone.bar}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${tone.tile}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{name}</h2>
                    <p className="text-xs text-slate-500">{t.has(`cards.${r.key}.badge`) ? t(`cards.${r.key}.badge`) : td(`${r.key}.badge`)}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-700">{t(`cards.${r.key}.line`)}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {[...HIGHLIGHTS.map((h) => td(`${r.key}.${h}`)), ...(t.has(`cards.${r.key}.extra`) ? [t(`cards.${r.key}.extra`)] : [])].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className={`mt-0.5 size-4 shrink-0 ${tone.check}`} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {r.key === "precision" ? (
                  <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/50 px-4 py-3">
                    <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">{t("supports")}</p>
                    <ul className="mt-1.5 space-y-1">
                      {ERP_SUPPORTS.map((s) => (
                        <li key={s.key}>
                          <Link href={s.href} className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                            <ChevronRight className="size-3.5" aria-hidden="true" />
                            {tn(s.key)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <Link
                  href={hrefFor(r.key)}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border-2 border-orange-500 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                  {t("explore", { name: t(`shortNames.${r.key}`) })}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* AI is a feature of every product, not a product of its own. */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-orange-200 bg-orange-50/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-surface text-accent-strong">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900">{t("ai.title")}</h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">{t("ai.text")}</p>
            </div>
          </div>
          <Link href={hrefFor("ai")} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:underline">
            {t("ai.cta")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
