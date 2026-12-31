import { routeFor } from "./products";

/**
 * Pages about one feature of a product: /products/<product>/<feature>. Add a feature here when its page exists.
 * `slot` is its place in the Products popup (Nav.menu.<product>.f<slot + 1>), `stage` the lifecycle card on the
 * product page that links to it (-1: linked elsewhere on that page).
 */
export const FEATURE_PAGES = [
  { product: "precision", sub: "maintenance-reports", key: "maintenance", slot: 7, stage: -1 },
  { product: "precision", sub: "rubber-compounds", key: "rubber", slot: 6, stage: -1 },
  { product: "precision", sub: "gst-tally", key: "gstTally", slot: 5, stage: -1 },
  { product: "precision", sub: "quality-audit", key: "quality", slot: 4, stage: -1 },
  { product: "precision", sub: "customer-material", key: "customerMaterial", slot: 3, stage: -1 },
  { product: "precision", sub: "machine-monitoring", key: "machines", slot: 2, stage: -1 },
  { product: "precision", sub: "route-cards", key: "routeCards", slot: 1, stage: -1 },
  { product: "precision", sub: "sales-purchase-stores", key: "sales", slot: 0, stage: -1 },
  { product: "staffing", sub: "requirements", key: "requirements", slot: 0, stage: -1 },
  { product: "staffing", sub: "candidates", key: "candidates", slot: 1, stage: -1 },
  { product: "staffing", sub: "offers-onboarding", key: "offers", slot: 2, stage: -1 },
  { product: "staffing", sub: "deployments", key: "deployments", slot: 3, stage: -1 },
  { product: "staffing", sub: "timesheets", key: "timesheets", slot: 4, stage: -1 },
  { product: "staffing", sub: "invoices-payments", key: "invoices", slot: 5, stage: -1 },
  { product: "staffing", sub: "performance-replacements", key: "replacements", slot: 6, stage: -1 },
  { product: "staffing", sub: "dashboard-reports", key: "staffingReports", slot: 7, stage: -1 },
  { product: "staffing", sub: "customers-approvals", key: "customersApprovals", slot: 8, stage: -1 },
  { product: "projects", sub: "cost-margin", key: "costMargin", slot: 6, stage: -1 },
  { product: "projects", sub: "team-hours", key: "teamHours", slot: 7, stage: -1 },
  { product: "projects", sub: "project-billing", key: "projectBilling", slot: 3, stage: -1 },
  { product: "projects", sub: "analytics", key: "projectAnalytics", slot: 4, stage: -1 },
  { product: "projects", sub: "signals", key: "projectSignals", slot: 5, stage: -1 },
  { product: "projects", sub: "setup", key: "projectSetup", slot: 0, stage: -1 },
  { product: "projects", sub: "contract-schedule", key: "projectContract", slot: 1, stage: -1 },
  { product: "projects", sub: "billing-terms", key: "projectTerms", slot: 2, stage: -1 },
  { product: "projects", sub: "leads-meetings", key: "projectLeads", slot: 8, stage: -1 },
  { product: "assets", sub: "register", key: "assetRegister", slot: 0, stage: -1 },
  { product: "assets", sub: "asset-details", key: "assetDetails", slot: 1, stage: -1 },
  { product: "assets", sub: "warranty", key: "assetWarranty", slot: 2, stage: -1 },
  { product: "assets", sub: "assignment", key: "assetAssign", slot: 3, stage: -1 },
  { product: "assets", sub: "maintenance", key: "assetMaintenance", slot: 6, stage: -1 },
  { product: "assets", sub: "returns", key: "assetReturns", slot: 4, stage: -1 },
  { product: "assets", sub: "history", key: "assetHistory", slot: 5, stage: -1 },
  { product: "hrms", sub: "work-management", key: "work", slot: 8, stage: -1 },
  { product: "hrms", sub: "recruitment", key: "recruitment", slot: 0, stage: 0 },
  { product: "hrms", sub: "joining-records", key: "joining", slot: 1, stage: 2 },
  { product: "hrms", sub: "attendance-leave", key: "attendance", slot: 2, stage: 4 },
  { product: "hrms", sub: "payroll", key: "payroll", slot: 4, stage: 5 },
  { product: "hrms", sub: "performance-exit", key: "exit", slot: 5, stage: 6 },
  { product: "hrms", sub: "shifts-policies", key: "shifts", slot: 6, stage: -1 },
  { product: "hrms", sub: "hr-reports", key: "reports", slot: 7, stage: -1 },
  { product: "hrms", sub: "self-service", key: "selfService", slot: 3, stage: -1 },
] as const;

export const featureHref = (f: (typeof FEATURE_PAGES)[number]) => `/products/${routeFor(f.product).slug}/${f.sub}`;

export const featureByPath = (slug: string, sub: string) => FEATURE_PAGES.find((f) => routeFor(f.product).slug === slug && f.sub === sub);
