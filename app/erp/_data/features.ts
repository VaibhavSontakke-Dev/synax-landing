import { routeFor } from "./products";

/**
 * Pages about one feature of a product: /products/<product>/<feature>. Add a feature here when its page exists.
 * `slot` is its place in the Products popup (Nav.menu.<product>.f<slot + 1>), `stage` the lifecycle card on the
 * product page that links to it (-1: linked elsewhere on that page).
 */
export const FEATURE_PAGES = [
  { product: "hrms", sub: "recruitment", key: "recruitment", slot: 0, stage: 0 },
  { product: "hrms", sub: "joining-records", key: "joining", slot: 1, stage: 1 },
  { product: "hrms", sub: "attendance-leave", key: "attendance", slot: 2, stage: 3 },
  { product: "hrms", sub: "payroll", key: "payroll", slot: 4, stage: 4 },
  { product: "hrms", sub: "performance-exit", key: "exit", slot: 5, stage: 5 },
  { product: "hrms", sub: "shifts-policies", key: "shifts", slot: 6, stage: -1 },
  { product: "hrms", sub: "hr-reports", key: "reports", slot: 7, stage: -1 },
  { product: "hrms", sub: "self-service", key: "selfService", slot: 3, stage: -1 },
] as const;

export const featureHref = (f: (typeof FEATURE_PAGES)[number]) => `/products/${routeFor(f.product).slug}/${f.sub}`;

export const featureByPath = (slug: string, sub: string) => FEATURE_PAGES.find((f) => routeFor(f.product).slug === slug && f.sub === sub);
