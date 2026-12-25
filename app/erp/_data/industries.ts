import type { ModuleSection, ProductKey, RouteTone } from "./products";
import type { SolutionGroup } from "./solutions";
import { LIVE_FLOW } from "./live";

/**
 * Solution pages: /solutions/<slug>. Each has a `group` (an industry we serve, how you manufacture, or a business
 * need), and the header's Solutions menu, the footer and /solutions list them under the same three headings as
 * _data/solutions.ts. (Automotive & Heavy Industrial became Industrial Machinery & Equipment; next.config.ts redirects
 * the old URL.)
 *
 * Every statement comes from the live portal (_data/live.ts), the product data (_data/products.ts) or
 * the earlier site copy that the portal also supports. Nothing about certifications or numbers is
 * added here. `faq` lists questions from LIVE_FAQ by their exact text.
 */

export interface FlowStep {
  title: string;
  copy: string;
  /** Optional chips, e.g. the modules used at this step. */
  chips?: string[];
}

export interface IndustryPage {
  slug: string;
  /** Which of the three lenses the page belongs to. */
  group: SolutionGroup;
  name: string;
  /** One line for menus and cards. */
  menu: string;
  tone: RouteTone;
  /** Which product's icon to use ("layers" is the generic one). */
  icon: ProductKey | "layers" | "energy";
  tag: string;
  title: string;
  /** Set when the page is translated: the headline split where the coloured part starts (see `_data/localize.ts`). */
  titleHead?: string;
  titleTail?: string;
  lead: string;
  whoFor: string;
  seoTitle: string;
  seoDescription: string;
  challenges: { title: string; text: string }[];
  flowTitle: string;
  flowLead: string;
  flow: FlowStep[];
  /** Products that deliver it, first = primary. */
  products: ProductKey[];
  /** Product whose module groups are shown. */
  modulesFrom: ProductKey;
  /** Leave out the "Other industries" cards (the other service pages are not relevant to this page's buyers). */
  hideOthers?: boolean;
  /** Show only these industries under "Other industries" (default: all the others). */
  otherSlugs?: string[];
  /** Leave the count column out of the strip under the hero. */
  hideStats?: boolean;
  /** Add the machine connection and quality sections and the separate-MES question (precision page). */
  machiningExtras?: boolean;
  /** Add the mixing and part-trace sections and the material and ITC-04 questions (rubber page). */
  rubberExtras?: boolean;
  /** Numbers of Manufacturing ERP page questions ("ProductPage.precision.faq") to add after the first one. */
  erpQuestions?: string[];
  /** Leave out the product cards ("Delivered by" under the hero already names them). */
  hideProducts?: boolean;
  /** Numbers of Staffing page questions ("ProductPage.staffing.faq") to add after the listed ones. */
  staffingQuestions?: string[];
  /** Module groups of the page's own (rubber): shown in place of the product's; texts are under ProductModules.<modulesKey>. */
  ownModules?: { key: string; section: ModuleSection };
  /** Group companies shown as proof (names as the portal lists them). */
  proof?: string[];
  faq: string[];
  demoName: string;
  /** Background photo for the "Poster" hero (pages without a hero of their own). */
  heroImage?: { src: string; alt: string };
}

const Q_WHO = "Who is Synax built for?";
const Q_MIX = "Can we mix our own compound and trace each part to its mix lot?";
const Q_TRACE = "Can we trace a delivered part back to its material lot and inspection?";
const Q_LOAD = "Can Synax plan machine load and show live production status?";
const Q_BIO = "Can we connect our biometric devices for attendance?";
const Q_PIPE = "Can we manage candidates, interviews and deployments in one place?";
const Q_BILL = "Can timesheets feed project billing?";
const Q_CERT = "Does Synax make us AS9100D certified?";
const Q_TALLY = "Do we have to move our accounts out of Tally?";
const Q_MACHINES = "Which machines can Synax connect to?";
const Q_GST = "Does Synax generate e-invoices and e-way bills?";
const Q_AI = "Can the AI change our data on its own?";
const Q_FREE = "Is Synax free for small manufacturers?";
const Q_ONBOARD = "How long does onboarding take?";

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "aerospace-defence",
    group: "industry",
    name: "Aerospace & Defence",
    menu: "AS9100D controls, FAIR, revisions & COC",
    tone: "navy",
    icon: "aerospace",
    tag: "Aerospace & Defence",
    title: "ERP for aerospace and defence suppliers",
    lead: "Contract review before the PO is accepted, the current drawing revision on one record, a FAIR register, calibration, NCR and CAPA, and a certificate of conformance released against a complete record behind every part.",
    whoFor: "Aerospace, defence and automotive suppliers who machine customer-supplied material.",
    seoTitle: "ERP for Aerospace & Defence",
    seoDescription:
      "Contract review, part revisions and supersessions, FAIR register, calibration, NCR, CAPA, supplier quality, genealogy, certificates of conformance and dispatch release for aerospace, defence and automotive suppliers.",
    challenges: [
      { title: "Audit evidence rebuilt after the fact", text: "Records are assembled by hand once the part has shipped, so every audit costs weeks of reassembly." },
      { title: "The wrong revision on the floor", text: "A drawing change reaches engineering by email, while the traveler and the program on the shop floor stay on the old revision." },
      { title: "Customer material that is hard to trace", text: "Customer-owned material has to be followed from challan to delivered part, by Material ID." },
      { title: "Checks that depend on memory", text: "When a check can be skipped, the evidence is missing on the day an auditor asks for it." },
    ],
    flowTitle: "Contract to release",
    flowLead: "Each step records its evidence as the work happens, so the part is released against a complete record.",
    // Its own flow from the portal's Manufacturing modules for AS9100D work (read 2 December 2026).
    flow: [
      { title: "Contract & requirements", copy: "Contract review checks the customer's requirements, the drawing revision and special conditions before the PO is accepted.", chips: ["Contract review","Customer PO & amendments"] },
      { title: "Revisions & approvals", copy: "Part revisions and supersessions show which drawing is current, and new parts and materials are approved before they are used.", chips: ["Part revisions & supersessions","Item & part approvals"] },
      { title: "Material & suppliers", copy: "Customer material is tracked by challan and Material ID, receipt tolerance is checked at the gate, and supplier quality is on file.", chips: ["Gate entry, GRN & store inward","Supplier quality"] },
      { title: "Route card & machining", copy: "The route card carries the work, with stage buy-offs, NC programs in the same system and machine-confirmed counts.", chips: ["Route card production order","Stage buy-offs","NC programs"] },
      { title: "Inspection & FAIR", copy: "Quality planning and inspection lots, the FAIR register, gauge calibration, and NCR, reject disposition and CAPA when a check fails.", chips: ["FAIR register","Calibration","NCR / CAPA"] },
      { title: "Release & trace", copy: "Final inspection and the COC, the quality dispatch release, and quality genealogy with the traveler timeline for the audit that comes later.", chips: ["Certificate of conformance","Dispatch release & gate exit","Quality genealogy"] },
    ],
    products: ["precision"],
    modulesFrom: "aerospace",
    faq: [Q_CERT, Q_AI, Q_ONBOARD],
    demoName: "Manufacturing ERP",
    erpQuestions: ["6", "1"],
    otherSlugs: ["oil-gas-energy", "precision-cnc-machining", "rubber-polymer-moulding", "industrial-machinery-equipment"],
    hideStats: true,
  },
  {
    slug: "oil-gas-energy",
    group: "industry",
    name: "Oil, Gas & Energy",
    menu: "Material trace, inspection, NCR/CAPA & COC",
    tone: "emerald",
    icon: "energy",
    tag: "Oil, Gas & Energy",
    title: "ERP for oil, gas and energy suppliers",
    lead: "Every part traced back to its material and its inspection, with NCR and CAPA when a check fails and the certificate of conformance issued from the same record.",
    whoFor: "Suppliers of machined and moulded parts, such as valve bodies, fittings, flanges and seals, to oil, gas, power and energy customers.",
    seoTitle: "ERP for Oil, Gas & Energy Suppliers",
    seoDescription:
      "Material genealogy, receiving and final inspection, stage buy-offs, NCR and CAPA, certificates of conformance, GST dispatch and Tally for suppliers to oil, gas and energy customers.",
    challenges: [
      { title: "Material trace rebuilt after shipping", text: "Proving which material lot went into a delivered part means searching files after it has left." },
      { title: "Inspection kept apart from the job", text: "Receiving, in-process and final inspection results sit in separate sheets, away from the route card." },
      { title: "Failed checks handled by email", text: "When a check fails, the non-conformance and its corrective action are tracked outside the system." },
      { title: "Certificates assembled at the end", text: "The certificate of conformance is compiled by hand once the job is done." },
    ],
    flowTitle: "Material to certificate",
    flowLead: "Each step records its evidence as the work happens, so the certificate is issued from a complete record.",
    flow: [
      { title: "Material receipt", copy: "Gate entry, GRN and store inward, with customer material tracked by challan and Material ID.", chips: ["Gate entry, GRN & store inward"] },
      { title: "Route card", copy: "The job is released on a route card against its part and routing.", chips: ["Route card production order"] },
      { title: "Machine-confirmed operations", copy: "Machines propose the counts and the operator confirms them, with a reason for any variance.", chips: ["Machine monitoring & jobs"] },
      { title: "Inspection & buy-offs", copy: "Receiving, stage and final inspection, with the part held until the check is recorded.", chips: ["Receiving & final inspection", "Stage buy-offs"] },
      { title: "NCR & CAPA", copy: "A failed check raises a non-conformance, with its corrective and preventive action recorded against it.", chips: ["NCR / CAPA"] },
      { title: "Certificate & dispatch", copy: "The certificate of conformance is issued from the record, then packing, the GST invoice and the e-way bill.", chips: ["Certificate of conformance", "E-invoice (IRN) & e-way bill"] },
    ],
    products: ["precision"],
    modulesFrom: "precision",
    ownModules: {
      key: "oilgas",
      section: {
        kicker: "Oil, Gas & Energy",
        subtitle: "From material receipt to the certificate, with every failed check followed through",
        groups: [
          { id: "material-traceability", title: "Material & Traceability", description: "", items: ["", "", "", "", ""] },
          { id: "production-machines", title: "Production & Machines", description: "", items: ["", "", "", "", ""] },
          { id: "inspection-dispatch", title: "Inspection, NCR/CAPA & Dispatch", description: "", items: ["", "", "", "", ""] },
        ],
      },
    },
    faq: [Q_TRACE, Q_AI, Q_ONBOARD],
    demoName: "Manufacturing ERP",
    erpQuestions: ["6", "1"],
    otherSlugs: ["aerospace-defence", "precision-cnc-machining", "rubber-polymer-moulding", "industrial-machinery-equipment"],
    hideStats: true,
    heroImage: { src: "/images/industry-oil-gas-calm.webp", alt: "Illustration of a refinery at dusk, with wind turbines on the horizon and a pipeline valve in front" },
  },
  {
    slug: "precision-cnc-machining",
    group: "process",
    name: "Precision CNC Machining & Job Work",
    menu: "Machine data, route cards & job-work material",
    tone: "emerald",
    icon: "precision",
    tag: "Precision & Job-Work",
    title: "ERP for precision and job-work manufacturers",
    lead: "Your customer's material accounted to the last piece, machines reporting counts straight to the route card, and the GST invoice following from the machine.",
    whoFor: "Precision and job-work manufacturers who machine customer-supplied material.",
    seoTitle: "ERP for Precision CNC Machining & Job-Work",
    seoDescription:
      "Customer material by challan and Material ID, route cards confirmed from the machine, inspection, COC, GST invoice and Tally in one flow.",
    challenges: [
      { title: "Customer material tracked on the side", text: "Customer-supplied material lives in a spreadsheet instead of being tied to the customer who owns it." },
      { title: "Quantities that do not reconcile", text: "Consumption, returns, scrap and invoiced quantities are hard to match against what came in." },
      { title: "Counts keyed in by hand", text: "Production confirmation depends on someone re-typing what the machine already knew." },
      { title: "Dispatch paperwork assembled at the end", text: "Packing, invoice, IRN and e-way bill are compiled separately, after the job is done." },
    ],
    flowTitle: "Machine to invoice",
    flowLead: "Each document carries the one before it, so any part can be traced back to its PO, material lot, machine and operator.",
    flow: LIVE_FLOW,
    products: ["precision"],
    modulesFrom: "precision",
    faq: [Q_MACHINES, Q_TALLY, Q_ONBOARD],
    machiningExtras: true,
    otherSlugs: ["aerospace-defence", "oil-gas-energy", "rubber-polymer-moulding", "industrial-machinery-equipment"],
    hideStats: true,
    demoName: "Manufacturing ERP",
  },
  {
    slug: "rubber-polymer-moulding",
    group: "process",
    name: "Rubber & Polymer Moulding",
    menu: "Compounds, mixing & traceability",
    tone: "emerald",
    icon: "layers",
    tag: "Rubber & Polymer Moulding",
    title: "ERP for rubber and polymer moulders",
    lead: "Compound formulas and mixing on a live scale, moulds and cure recipes, route cards with the moulding and post-cure log, inspection, and traceability from every part to its mix lot, together with customer POs, ITC-04 job-work records and the GST invoice.",
    whoFor: "Rubber and polymer moulders and extruders, including those who mix their own compound.",
    seoTitle: "ERP for Rubber & Polymer Moulding",
    seoDescription:
      "Compound formulas, mixing and weighing on a live scale, moulds and cure recipes, route cards with the moulding and post-cure log, inspection, part-to-mix-lot traceability, ITC-04 job-work records, GST dispatch and Tally for rubber and polymer moulders.",
    challenges: [
      { title: "Material balances rebuilt by hand", text: "Material received on challan, used in production lots and returned as job work is reconciled by hand each period." },
      { title: "Mix weights written by hand", text: "Ingredient weights go on a sheet, so a batch cannot be traced back to its ingredient lots when a part fails." },
      { title: "Rejections not tied to the job", text: "Rejected pieces are counted on a sheet instead of being recorded against the job that produced them." },
      { title: "Job-work returns compiled late", text: "ITC-04 job-work details are put together at the end of the period from separate records." },
    ],
    flowTitle: "Compound to dispatch",
    flowLead: "Each step records its evidence as the work happens, so material and job-work balances follow from the record.",
    // The rubber suite of the portal (switched on for rubber-industry companies, read 2 December 2026).
    flow: [
      { title: "Order & material", copy: "The customer's PO and its amendments, and gate entry, GRN and store inward, with customer-supplied material tracked by challan and Material ID.", chips: ["Customer PO & amendments", "Gate entry, GRN & store inward"] },
      { title: "Compound & mixing", copy: "Ingredients and compound formulas, with versions and approval. Mixing orders come from approved formulas, each ingredient is weighed on the live scale within its tolerance band, and the lab passes or rejects the compound lot.", chips: ["Ingredients & formulas", "Mixing & weighing", "Compound lab release"] },
      { title: "Mould & route card", copy: "Each part is linked to its mould and cure recipe. The route card records every stage, and a faulty mould cavity can be blocked.", chips: ["Moulds & cure recipes", "Route card production order", "Rubber process log"] },
      { title: "Inspection", copy: "Quality plans for compound and incoming material, receiving and final inspection, and rejections recorded against the job that produced them.", chips: ["Quality planning", "Receiving & final inspection"] },
      { title: "Traceability & job work", copy: "Trace every part to its compound mix lot and ingredient lots. Customer material balances, returns and scrap documents feed the ITC-04 data pack.", chips: ["Rubber traceability", "ITC-04 data pack"] },
      { title: "Dispatch & GST", copy: "Delivery challans, then the GST invoice, IRN and e-way bill from the same record.", chips: ["Delivery challans", "E-invoice (IRN) & e-way bill"] },
    ],
    products: ["precision"],
    modulesFrom: "precision",
    ownModules: {
      key: "rubber",
      section: {
        kicker: "Rubber & Polymer Moulding",
        subtitle: "From compound formula to GST dispatch, with every part traced to its mix lot",
        groups: [
          { id: "compound-mixing", title: "Compound & Mixing", description: "", items: ["", "", "", "", ""] },
          { id: "moulds-production", title: "Moulds & Production", description: "", items: ["", "", "", "", ""] },
          { id: "quality-traceability", title: "Quality, Traceability & Dispatch", description: "", items: ["", "", "", "", ""] },
        ],
      },
    },
    faq: [Q_MIX, Q_TALLY, Q_ONBOARD],
    rubberExtras: true,
    demoName: "Manufacturing ERP",
    otherSlugs: ["aerospace-defence", "oil-gas-energy", "precision-cnc-machining", "industrial-machinery-equipment"],
    hideStats: true,
    heroImage: { src: "/images/industry-rubber-open.webp", alt: "Blueprint illustration of an O-ring, a lip seal profile and a two-plate mould" },
  },
  {
    slug: "it-services-staffing",
    group: "industry",
    name: "IT Services & Consulting",
    menu: "Projects, SOWs, candidates & deployments",
    tone: "orange",
    icon: "staffing",
    tag: "IT Services & Consulting",
    title: "ERP for IT services and staffing teams",
    lead: "Run project delivery, SOWs and billing next to candidates, interviews and deployments, in one workspace.",
    whoFor: "IT services teams, staffing agencies and technical consulting networks managing client requirements and deployments.",
    seoTitle: "ERP for IT Services & Consulting",
    seoDescription:
      "Projects, SOWs, timesheets and billing with client requirements, candidates, interviews, onboarding and deployments in one workspace.",
    challenges: [
      { title: "Weeks-long recruiting cycles", text: "Requirements, candidates and interviews live in different places, so each placement takes longer than it should." },
      { title: "Consultants idle on the bench", text: "Unbillable bench time is hard to see until the month is over." },
      { title: "Multi-vendor friction", text: "Communication with several vendors and clients happens outside the system of record." },
      { title: "Disputed timesheets and invoices", text: "Hours, work logs and costs are not tied to the project they belong to." },
    ],
    flowTitle: "From the client's requirement to the invoice",
    flowLead: "One flow from the requirement to project billing, with approvals along the way.",
    flow: [
      { title: "Client requirement", copy: "Capture what the client needs, with SOWs and requirements tracked against the project.", chips: ["Customer requirements", "SOWs"] },
      { title: "Candidates & interviews", copy: "Manage candidates and run interviews against each requirement.", chips: ["Candidate management", "Interviews"] },
      { title: "Offer & onboarding", copy: "Offers, approvals and onboarding in one flow.", chips: ["Offers & approvals", "Onboarding"] },
      { title: "Deployment", copy: "Deploy people to projects, with resource allocation and replacements.", chips: ["Deployments", "Replacements"] },
      { title: "Timesheets & work logs", copy: "Timesheets, work logs and development costs recorded against the project.", chips: ["Timesheets & work logs", "Development costs"] },
      { title: "Billing & profitability", copy: "Project billing and a view of profitability.", chips: ["Project billing tracker", "Budget planner", "Invoices & payments"] },
    ],
    products: ["staffing", "hrms"],
    hideOthers: true,
    modulesFrom: "it",
    ownModules: {
      key: "services",
      section: {
        kicker: "IT Services & Consulting",
        subtitle: "From the client's requirement and the candidate to the deployed person and the invoice",
        groups: [
          { id: "requirements-candidates", title: "Requirements & Candidates", description: "", items: ["", "", "", "", ""] },
          { id: "onboarding-deployment", title: "Onboarding & Deployment", description: "", items: ["", "", "", "", ""] },
          { id: "time-billing", title: "Time & Billing", description: "", items: ["", "", "", "", ""] },
        ],
      },
    },
    faq: [Q_PIPE, Q_BILL, Q_AI, Q_ONBOARD],
    demoName: "Staffing & Resource Management",
    staffingQuestions: ["1"],
    hideStats: true,
    hideProducts: true,
  },
  {
    slug: "industrial-machinery-equipment",
    group: "industry",
    name: "Industrial Machinery & Equipment",
    menu: "BOMs, routings, machine load & GST dispatch",
    tone: "emerald",
    icon: "shopfloor",
    tag: "Industrial Machinery & Equipment",
    title: "ERP for industrial machinery and equipment makers",
    lead: "Part masters, BOMs and routings, machines that report their own counts, and the GST invoice following from the route card, by a group that runs industrial operations itself.",
    whoFor: "Makers of pumps, valves, compressors, gearboxes and other industrial equipment, and the suppliers who machine their parts.",
    seoTitle: "ERP for Industrial Machinery & Equipment Manufacturers",
    seoDescription:
      "Part masters, BOMs, operation routing, route cards, machine scheduling and monitoring, inspection, GST dispatch and Tally for industrial machinery and equipment makers.",
    challenges: [
      { title: "BOMs and routings in spreadsheets", text: "Part masters, bills of material and operation routings are kept apart from the jobs that use them." },
      { title: "Machine load planned on a whiteboard", text: "Which job runs on which machine, and when, is decided outside the system." },
      { title: "Production status that lags the floor", text: "Counts, alarms and downtime reach the office late, or not at all." },
      { title: "Accounts in one tool, operations in another", text: "Purchase, stores, production and dispatch are re-keyed into the books." },
    ],
    flowTitle: "Part master to invoice",
    flowLead: "Part masters, machine load and stock sit on the same record as the jobs, so nothing is re-keyed into the books.",
    // Its own flow, from the Manufacturing ERP modules a machinery maker starts with.
    flow: [
      { title: "Part master & BOM", copy: "Parts, bills of material and operation routings live on one record, with revisions and approvals.", chips: ["Part master & BOM suite", "Operation master & routing", "Part revisions & supersessions"] },
      { title: "Orders & purchasing", copy: "Customer POs and their amendments, and an MRP run that turns demand into vendor purchase orders with a receipt tolerance.", chips: ["Customer PO & amendments", "MRP run", "Vendor PO & receipt tolerance"] },
      { title: "Machine load", copy: "A load chart shows which job runs on which machine and when, and the schedules follow it.", chips: ["Load chart & schedules"] },
      { title: "Route card & machines", copy: "The route card releases the job, and counts, alarms and downtime reach it from the machine as they happen.", chips: ["Route card production order", "Machine monitoring & jobs", "Downtime, alarms & shift OEE"] },
      { title: "Stores & inspection", copy: "Stock is issued to production against the ledger, with receiving and final inspection and a buy-off at each stage.", chips: ["Stock ledger & goods issue", "Receiving & final inspection", "Stage buy-offs"] },
      { title: "Dispatch & invoice", copy: "Packing, delivery challans, then the GST invoice, IRN and e-way bill, with the vouchers sent across to Tally.", chips: ["Packing & customer invoice", "E-invoice (IRN) & e-way bill", "Tally bridge"] },
    ],
    products: ["precision", "hrms"],
    modulesFrom: "precision",
    ownModules: {
      key: "machinery",
      section: {
        kicker: "Industrial Machinery & Equipment",
        subtitle: "From the part master and routing to machine load, shop-floor status and GST dispatch",
        groups: [
          { id: "parts-boms", title: "Parts, BOMs & Routings", description: "", items: ["", "", "", "", ""] },
          { id: "planning-shop-floor", title: "Planning & Shop Floor", description: "", items: ["", "", "", "", ""] },
          { id: "purchase-stores-dispatch", title: "Purchase, Stores & Dispatch", description: "", items: ["", "", "", "", ""] },
        ],
      },
    },
    faq: [Q_LOAD, Q_MACHINES, Q_TALLY, Q_ONBOARD],
    erpQuestions: ["6"],
    otherSlugs: ["aerospace-defence", "oil-gas-energy", "precision-cnc-machining", "rubber-polymer-moulding"],
    hideStats: true,
    hideProducts: true,
    demoName: "Manufacturing ERP",
    heroImage: { src: "/images/industry-machinery.webp", alt: "Blueprint illustration of a centrifugal pump driving a pair of gears" },
  },
  {
    slug: "plant-workforce-hcm",
    group: "need",
    name: "Plant Workforce & HR",
    menu: "Attendance, payroll & shift break passes",
    tone: "navy",
    icon: "hrms",
    tag: "Workforce & HCM",
    title: "HRMS for plant workforces",
    lead: "Employee records, attendance and leave, overtime approval, payroll with approvals and department KPIs, in the same workspace as operations.",
    whoFor: "High-intensity industrial plants, multi-facility manufacturers and shift-based engineering teams.",
    seoTitle: "HRMS for Plant Workforces",
    seoDescription:
      "Employee records, attendance and leave, biometric device sync, overtime approvals, payroll with approvals and department KPIs for plants and shift-based teams.",
    challenges: [
      { title: "Buddy punching", text: "Attendance that depends on a card or a colleague cannot be trusted at payroll time." },
      { title: "Unaccounted break passes", text: "Operators away from active machining lines leave machines unattended." },
      { title: "Multi-day manual payroll", text: "Shift differentials, overtime and deductions are worked out by hand, then checked again." },
      { title: "Approvals on paper", text: "Overtime and attendance exceptions are signed off outside the system." },
    ],
    flowTitle: "From the first day to the payslip",
    flowLead: "One record per person, with attendance and approvals feeding payroll.",
    flow: [
      { title: "Employee record", copy: "One record per person, from recruitment to offboarding." },
      { title: "Attendance & leave", copy: "Attendance comes from biometric devices or the daily log, and leave follows your own policies and holiday calendar." },
      { title: "Overtime approval", copy: "Overtime and attendance exceptions are approved in the workflow." },
      { title: "Payroll with approvals", copy: "Payroll is prepared and approved in the same workspace." },
      { title: "Department KPIs", copy: "See how each department is performing." },
    ],
    products: ["hrms", "staffing"],
    modulesFrom: "hrms",
    faq: [Q_BIO, Q_AI, Q_ONBOARD],
    otherSlugs: ["aerospace-defence", "oil-gas-energy", "precision-cnc-machining", "rubber-polymer-moulding", "industrial-machinery-equipment"],
    hideStats: true,
    hideProducts: true,
    demoName: "HRMS",
  },
];

export function industryBySlug(slug: string): IndustryPage | undefined {
  return INDUSTRY_PAGES.find((i) => i.slug === slug);
}

/**
 * Pages that belong to a product rather than to Solutions: the two kinds of manufacturing Manufacturing ERP is built
 * for. They are served at /products/manufacturing-erp/<sub-slug>; their old /solutions/<slug> addresses redirect there
 * (next.config.ts) and they are left out of the Solutions menu and the footer's solution columns.
 */
export const ERP_SUB_PAGES: Record<string, string> = {
  "precision-cnc-machining": "precision-components",
  "rubber-polymer-moulding": "rubber-manufacturing",
};

export const isProductHosted = (slug: string) => slug in ERP_SUB_PAGES;

export const industryHref = (slug: string) =>
  isProductHosted(slug) ? `/products/manufacturing-erp/${ERP_SUB_PAGES[slug]}` : `/solutions/${slug}`;

export function industryBySubSlug(sub: string): IndustryPage | undefined {
  return INDUSTRY_PAGES.find((i) => ERP_SUB_PAGES[i.slug] === sub);
}

/** The tour's name. Tours are looked up by this English title (`_data/tours.ts`), so it never changes with the language. */
export const tourTitleOf = (slug: string) => `${industryBySlug(slug)?.name ?? ""} Tour`;
