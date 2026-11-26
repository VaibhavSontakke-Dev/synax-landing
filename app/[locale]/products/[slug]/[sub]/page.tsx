import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { localizedAlternates } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { IndustryPagePremium } from "../../../../erp/_components/industry-page-premium";
import { ERP_SUB_PAGES, industryBySubSlug, industryHref } from "../../../../erp/_data/industries";
import { routeFor } from "../../../../erp/_data/products";

/**
 * The kinds of manufacturing Manufacturing ERP is built for, under the product: /products/manufacturing-erp/<sub>.
 * Same page as the former /solutions/<slug> one (that address redirects here). Only Manufacturing ERP has sub-pages.
 */
const ERP_SLUG = routeFor("precision").slug;

export function generateStaticParams() {
  return Object.values(ERP_SUB_PAGES).map((sub) => ({ slug: ERP_SLUG, sub }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; sub: string }> }): Promise<Metadata> {
  const { slug, sub } = await params;
  const page = slug === ERP_SLUG ? industryBySubSlug(sub) : undefined;
  if (!page) return {};
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Industries");
  const seoTitle = t(`${page.slug}.seoTitle`);
  const seoDescription = t(`${page.slug}.seoDescription`);
  return {
    title: `${seoTitle} | Synax by Senwell`,
    description: seoDescription,
    alternates: localizedAlternates(industryHref(page.slug), locale),
    openGraph: { title: `${seoTitle} | Synax`, description: seoDescription, type: "website" },
  };
}

export default async function ErpSubPage({ params }: { params: Promise<{ slug: string; sub: string }> }) {
  const { slug, sub } = await params;
  const page = slug === ERP_SLUG ? industryBySubSlug(sub) : undefined;
  if (!page) notFound();
  return <IndustryPagePremium page={page} />;
}
