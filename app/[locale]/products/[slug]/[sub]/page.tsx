import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { localizedAlternates } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { AttendancePage } from "../../../../erp/_components/feature-pages/hrms-attendance";
import { PayrollPage } from "../../../../erp/_components/feature-pages/hrms-payroll";
import { SelfServicePage } from "../../../../erp/_components/feature-pages/hrms-self-service";
import { ExitPage } from "../../../../erp/_components/feature-pages/hrms-exit";
import { ShiftsPage } from "../../../../erp/_components/feature-pages/hrms-shifts";
import { ReportsPage } from "../../../../erp/_components/feature-pages/hrms-reports";
import { SalesPage } from "../../../../erp/_components/feature-pages/erp-sales";
import { RouteCardsPage } from "../../../../erp/_components/feature-pages/erp-route-cards";
import { MachinesPage } from "../../../../erp/_components/feature-pages/erp-machines";
import { CustomerMaterialPage } from "../../../../erp/_components/feature-pages/erp-customer-material";
import { QualityPage } from "../../../../erp/_components/feature-pages/erp-quality";
import { GstTallyPage } from "../../../../erp/_components/feature-pages/erp-gst-tally";
import { RubberPage } from "../../../../erp/_components/feature-pages/erp-rubber";
import { MaintenancePage } from "../../../../erp/_components/feature-pages/erp-maintenance";
import { RequirementsPage } from "../../../../erp/_components/feature-pages/staffing-requirements";
import { CandidatesPage } from "../../../../erp/_components/feature-pages/staffing-candidates";
import { OffersPage } from "../../../../erp/_components/feature-pages/staffing-offers";
import { DeploymentsPage } from "../../../../erp/_components/feature-pages/staffing-deployments";
import { TimesheetsPage } from "../../../../erp/_components/feature-pages/staffing-timesheets";
import { InvoicesPage } from "../../../../erp/_components/feature-pages/staffing-invoices";
import { ReplacementsPage } from "../../../../erp/_components/feature-pages/staffing-replacements";
import { StaffingReportsPage } from "../../../../erp/_components/feature-pages/staffing-reports";
import { CustomersApprovalsPage } from "../../../../erp/_components/feature-pages/staffing-customers";
import { ProjectLeadsPage } from "../../../../erp/_components/feature-pages/project-leads";
import { CostMarginPage } from "../../../../erp/_components/feature-pages/projects-cost-margin";
import { TeamHoursPage } from "../../../../erp/_components/feature-pages/projects-team-hours";
import { ProjectBillingPage } from "../../../../erp/_components/feature-pages/projects-billing";
import { ProjectAnalyticsPage } from "../../../../erp/_components/feature-pages/projects-analytics";
import { ProjectSignalsPage } from "../../../../erp/_components/feature-pages/projects-signals";
import { ProjectSetupPage } from "../../../../erp/_components/feature-pages/projects-setup";
import { ProjectContractPage } from "../../../../erp/_components/feature-pages/projects-contract";
import { ProjectTermsPage } from "../../../../erp/_components/feature-pages/projects-terms";
import { AssetAssignmentPage, AssetDetailsPage, AssetHistoryPage, AssetMaintenancePage, AssetRegisterPage, AssetReturnsPage, AssetWarrantyPage } from "../../../../erp/_components/feature-pages/assets";
import { WorkPage } from "../../../../erp/_components/feature-pages/hrms-work";
import { JoiningPage } from "../../../../erp/_components/feature-pages/hrms-joining";
import { RecruitmentPage } from "../../../../erp/_components/feature-pages/hrms-recruitment";
import { IndustryPagePremium } from "../../../../erp/_components/industry-page-premium";
import { FEATURE_PAGES, featureByPath, featureHref } from "../../../../erp/_data/features";
import { ERP_SUB_PAGES, industryBySubSlug, industryHref } from "../../../../erp/_data/industries";
import { routeFor } from "../../../../erp/_data/products";

/**
 * Every address here is built ahead of time, so a click may wait for the finished page instead of showing a placeholder
 * first. This also switches off Next's development warning about reading the address outside <Suspense>.
 */
export const instant = false;

/**
 * The kinds of manufacturing Manufacturing ERP is built for, under the product: /products/manufacturing-erp/<sub>.
 * Same page as the former /solutions/<slug> one (that address redirects here). The same address shape serves the
 * pages about single features (_data/features.ts).
 */
const ERP_SLUG = routeFor("precision").slug;

const FEATURES = { work: WorkPage, recruitment: RecruitmentPage, attendance: AttendancePage, payroll: PayrollPage, selfService: SelfServicePage, joining: JoiningPage, exit: ExitPage, shifts: ShiftsPage, reports: ReportsPage, sales: SalesPage, routeCards: RouteCardsPage, machines: MachinesPage, customerMaterial: CustomerMaterialPage, quality: QualityPage, gstTally: GstTallyPage, rubber: RubberPage, maintenance: MaintenancePage, requirements: RequirementsPage, candidates: CandidatesPage, offers: OffersPage, deployments: DeploymentsPage, timesheets: TimesheetsPage, invoices: InvoicesPage, replacements: ReplacementsPage, staffingReports: StaffingReportsPage, customersApprovals: CustomersApprovalsPage, projectLeads: ProjectLeadsPage, costMargin: CostMarginPage, teamHours: TeamHoursPage, projectBilling: ProjectBillingPage, projectAnalytics: ProjectAnalyticsPage, projectSignals: ProjectSignalsPage, projectSetup: ProjectSetupPage, projectContract: ProjectContractPage, projectTerms: ProjectTermsPage, assetRegister: AssetRegisterPage, assetDetails: AssetDetailsPage, assetWarranty: AssetWarrantyPage, assetAssign: AssetAssignmentPage, assetMaintenance: AssetMaintenancePage, assetReturns: AssetReturnsPage, assetHistory: AssetHistoryPage };

export function generateStaticParams() {
  return [
    ...Object.values(ERP_SUB_PAGES).map((sub) => ({ slug: ERP_SLUG, sub })),
    ...FEATURE_PAGES.map((f) => ({ slug: routeFor(f.product).slug, sub: f.sub })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; sub: string }> }): Promise<Metadata> {
  const { slug, sub } = await params;
  const feature = featureByPath(slug, sub);
  if (feature) {
    const tf = await getTranslations("FeaturePage");
    const title = tf(`${feature.key}.seoTitle`);
    const description = tf(`${feature.key}.seoDescription`);
    return {
      title: `${title} | Synax by Senwell`,
      description,
      alternates: localizedAlternates(featureHref(feature), (await getLocale()) as Locale),
      openGraph: { title: `${title} | Synax`, description, type: "website" },
    };
  }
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
  const feature = featureByPath(slug, sub);
  if (feature) {
    const Page = FEATURES[feature.key];
    return <Page />;
  }
  const page = slug === ERP_SLUG ? industryBySubSlug(sub) : undefined;
  if (!page) notFound();
  return <IndustryPagePremium page={page} />;
}
