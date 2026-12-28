import {
  AlertCircle,
  BarChart3,
  BadgeCheck,
  Boxes,
  BookOpen,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  CircleCheck,
  ClipboardList,
  Coffee,
  Cpu,
  FileBarChart,
  FileText,
  Fingerprint,
  Hand,
  Headset,
  Layers,
  LayoutDashboard,
  LineChart,
  Lock,
  MessagesSquare,
  Package,
  PackageCheck,
  Phone,
  PlugZap,
  RefreshCw,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  Timer,
  Trash2,
  Truck,
  Undo2,
  UserCheck,
  Users,
  UsersRound,
  Video,
  Wallet,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PRODUCT_DATA, routeFor, type ProductKey } from "./products";
import { INDUSTRY_PAGES, type IndustryPage } from "./industries";
import { BENCHMARK } from "./benchmark";
import { LIVE_PILLARS, LIVE_POSITIONING, LIVE_SECURITY } from "./live";
import LINES from "./tour-lines.json";
import DURATIONS from "./tour-durations.json";

/**
 * The narrated explainer videos played by the Watch overview button (see tour-player.tsx), keyed by the tour
 * title the button passes ("Synax Platform Overview", "<product name> Tour"). Captions (= the spoken words) live in
 * tour-lines.json, the audio in /public/audio, and the measured audio length of each scene in tour-durations.json;
 * only the pictures are described here. A title without an entry keeps the "tour is being prepared" message.
 */

export type TourScene =
  | { kind: "intro"; pre?: string[]; head: string; accent: string; sub?: string }
  | { kind: "tiles"; head: string; accent: string; items: { Icon: LucideIcon; label: string; note?: string }[]; cols?: 3 | 4 }
  | { kind: "steps"; head: string; accent: string; items: { t: string; n: string }[]; cols?: 3 | 4; approve?: boolean }
  | { kind: "bars"; head: string; accent: string; items: { t: string; n: string; pct: number; alarm?: boolean }[]; note?: string }
  | { kind: "flow"; head: string; accent: string; items: { Icon: LucideIcon; label: string }[] }
  | { kind: "feature"; Icon: LucideIcon; kicker: string; title: string; points: string[] }
  | { kind: "compare"; head: string; accent: string; left: string; right: string; rows: { t: string; a: string; b: string }[] }
  | { kind: "stats"; head: string; accent: string; items: { value: string; label: string }[] }
  | { kind: "cta" };

export interface Tour {
  slug: string;
  /** Folder of scene-1.mp3 … scene-N.mp3. */
  audioDir: string;
  scenes: TourScene[];
  captions: string[];
  /** Seconds per scene (the audio length), used as the fallback timer. */
  durations: number[];
  /** Small label shown top right of the video. */
  tag?: string;
  /** A finished video file (instead of the animated scenes): played by VideoTour. */
  video?: { src: string; poster?: string; captions?: string };
}

const LINE_MAP = LINES as Record<string, string[]>;
const DUR_MAP = DURATIONS as Record<string, number[]>;

function tour(slug: string, audioDir: string, scenes: TourScene[], tag?: string): Tour {
  const captions = LINE_MAP[slug] ?? [];
  if (captions.length !== scenes.length) throw new Error(`tour ${slug}: ${captions.length} captions for ${scenes.length} scenes`);
  return { slug, audioDir, scenes, captions, durations: DUR_MAP[slug] ?? scenes.map(() => 10), tag };
}

const GATE = [
  { t: "1 Ask", n: "Which challans are overdue?" },
  { t: "2 Agent finds", n: "2 are past their return date" },
  { t: "3 Agent proposes", n: "Draft reminders" },
  { t: "4 You approve", n: "Only then does anything change" },
];

const MACHINES = [
  { t: "Machine 01", n: "Running", pct: 82 },
  { t: "Machine 03", n: "Idle: waiting for material", pct: 30 },
  { t: "Machine 05", n: "Alarm: needs a person", pct: 12, alarm: true },
];

const CTA: TourScene = { kind: "cta" };

const PRODUCT_KEYS: ProductKey[] = ["precision", "it", "hrms", "staffing", "shopfloor", "ai"];

const overview = tour("overview", "/audio/overview", [
  { kind: "intro", pre: ["Spreadsheets", "Paper registers", "Five separate tools"], head: "Meet ", accent: "Synax", sub: "by Senwell Group" },
  { kind: "tiles", head: "Six products, ", accent: "one platform", items: PRODUCT_KEYS.map((k) => ({ Icon: PRODUCT_DATA[k].icon, label: routeFor(k).name })) },
  {
    kind: "steps",
    head: "Machine to invoice, ",
    accent: "one record",
    items: [
      { t: "RFQ and customer PO", n: "Quotes and revisions" },
      { t: "Gate entry and GRN", n: "Inward and inspection" },
      { t: "Route card", n: "Released against the BOM" },
      { t: "Machine-confirmed", n: "Counts and buy-offs" },
      { t: "Inspection and COC", n: "FAIR and certificate" },
      { t: "Invoice and dispatch", n: "IRN and e-way bill" },
    ],
  },
  { kind: "bars", head: "The machine ", accent: "reports the count", items: MACHINES, note: "Illustration" },
  {
    kind: "flow",
    head: "Your accounts ",
    accent: "stay in Tally",
    items: [
      { Icon: BookOpen, label: "Accounting vouchers" },
      { Icon: FileText, label: "GST invoice" },
      { Icon: Truck, label: "IRN and e-way bill" },
    ],
  },
  { kind: "steps", head: "AI that proposes. ", accent: "You approve.", items: GATE, approve: true, cols: 4 },
  CTA,
]);

const manufacturing = tour("manufacturing-erp", "/audio/tours/manufacturing-erp", [
  { kind: "intro", head: "Manufacturing ERP", accent: " from machine to GST invoice", sub: "Precision and job-work machine shops" },
  {
    kind: "steps",
    head: "One part, ",
    accent: "one passport",
    items: [
      { t: "Customer PO line", n: "Quote and revision" },
      { t: "Material lot", n: "Material ID range" },
      { t: "Route card", n: "Released against the BOM" },
      { t: "Machine and operator", n: "Cycle count, buy-off" },
      { t: "COC", n: "Carries the machining record" },
      { t: "Invoice", n: "IRN and e-way bill" },
    ],
  },
  {
    kind: "tiles",
    head: "Customer material, ",
    accent: "accounted for",
    items: [
      { Icon: BookOpen, label: "Inward challan", note: "Material ID ranges" },
      { Icon: Settings2, label: "Issued to production", note: "Against the route card" },
      { Icon: Check, label: "Consumed 1:1", note: "Against every invoiced part" },
      { Icon: Undo2, label: "Returned", note: "With their documents" },
      { Icon: Trash2, label: "Scrap", note: "Tied to the customer" },
    ],
  },
  {
    kind: "steps",
    head: "Machine-confirmed ",
    accent: "production",
    cols: 4,
    items: [
      { t: "Start the job", n: "Route card number or barcode scan" },
      { t: "Counts proposed", n: "From the machine's cycle count" },
      { t: "Operator confirms", n: "With a variance reason" },
      { t: "Buy-offs", n: "Recorded at each stage" },
    ],
  },
  {
    kind: "flow",
    head: "One flow, ",
    accent: "your books stay in Tally",
    items: [
      { Icon: Package, label: "Packing" },
      { Icon: FileText, label: "GST invoice and IRN" },
      { Icon: Truck, label: "E-way bill" },
      { Icon: BookOpen, label: "Tally vouchers" },
    ],
  },
  CTA,
]);

const workDelivery = tour("work-delivery", "/audio/tours/work-delivery", [
  { kind: "intro", head: "Work and Delivery", accent: " Management", sub: "Plan the work, track the hours, bill what you deliver" },
  {
    kind: "steps",
    head: "One path from ",
    accent: "a task to a bill",
    items: [
      { t: "The day's work", n: "Tasks, owners, progress, blockers" },
      { t: "Projects", n: "Requirements and the SOW behind them" },
      { t: "Hours to billing", n: "Timesheets, costs, profitability" },
    ],
  },
  {
    kind: "tiles",
    head: "Each role sees ",
    accent: "what it needs",
    cols: 4,
    items: [
      { Icon: BriefcaseBusiness, label: "Project manager", note: "PM dashboard" },
      { Icon: UserCheck, label: "Project coordinator", note: "PC dashboard" },
      { Icon: ClipboardList, label: "Team member", note: "Work tracker, timesheet" },
      { Icon: Wallet, label: "Finance", note: "Billing tracker, budget planner" },
    ],
  },
  {
    kind: "tiles",
    head: "Around ",
    accent: "the work",
    items: [
      { Icon: MessagesSquare, label: "Team chat" },
      { Icon: Phone, label: "Audio and video calls" },
      { Icon: Video, label: "Public and private meetings" },
      { Icon: Headset, label: "Support tickets" },
      { Icon: UsersRound, label: "Visitor management" },
      { Icon: LayoutDashboard, label: "Department performance" },
    ],
  },
  CTA,
]);

const hrms = tour("hrms", "/audio/tours/hrms", [
  { kind: "intro", head: "HRMS", accent: " from hire to payslip", sub: "Records, attendance, leave and payroll with approvals" },
  {
    kind: "steps",
    head: "The employee ",
    accent: "lifecycle",
    items: [
      { t: "Hire", n: "Interviews, talent pool, referrals" },
      { t: "Record", n: "One employee list" },
      { t: "Attend", n: "Biometric attendance, leave" },
      { t: "Approve", n: "Attendance and overtime" },
      { t: "Pay", n: "Payroll with approvals" },
      { t: "Grow and exit", n: "Reviews, KPIs, offboarding" },
    ],
  },
  {
    kind: "tiles",
    head: "Attendance you ",
    accent: "can trust",
    cols: 4,
    items: [
      { Icon: Fingerprint, label: "Biometric attendance", note: "Missing punch, late in" },
      { Icon: CalendarCheck, label: "Attendance & leave", note: "Your own policies" },
      { Icon: Coffee, label: "Break passes", note: "A limit for the floor" },
      { Icon: CircleCheck, label: "Overtime approval", note: "Before payroll" },
    ],
  },
  {
    kind: "flow",
    head: "From approved data, ",
    accent: "to payroll",
    items: [
      { Icon: CircleCheck, label: "Approved attendance" },
      { Icon: Wallet, label: "Payroll with approvals" },
      { Icon: BarChart3, label: "Department KPIs" },
    ],
  },
  CTA,
]);

const staffing = tour("staffing", "/audio/tours/staffing", [
  { kind: "intro", head: "Staffing and", accent: " Resource Management", sub: "Source, deploy and manage customer requirements" },
  {
    kind: "steps",
    head: "From requirement ",
    accent: "to deployment",
    items: [
      { t: "Customer requirement", n: "Role, skills, headcount" },
      { t: "Candidates", n: "Linked to the requirement" },
      { t: "Interviews", n: "Rounds and feedback" },
      { t: "Offer", n: "Approval before it goes out" },
      { t: "Onboarding", n: "Accepted offer to day one" },
      { t: "Deployment", n: "See who is where" },
    ],
  },
  {
    kind: "bars",
    head: "Every candidate, ",
    accent: "tracked",
    items: [
      { t: "Candidate A", n: "Interview", pct: 40 },
      { t: "Candidate B", n: "Offer", pct: 70 },
      { t: "Candidate C", n: "Deployed", pct: 100 },
    ],
    note: "Illustration: sample candidates",
  },
  {
    kind: "tiles",
    head: "After ",
    accent: "the placement",
    items: [
      { Icon: Users, label: "Resource performance", note: "Against what the customer expected" },
      { Icon: RefreshCw, label: "Replacements", note: "History of the requirement kept" },
      { Icon: Timer, label: "Timesheets and billing", note: "Bill the hours delivered" },
    ],
  },
  CTA,
]);

const shopFloor = tour("shop-floor", "/audio/tours/shop-floor", [
  { kind: "intro", head: "Shop Floor &", accent: " Machine Monitoring", sub: "The machine reports the count" },
  {
    kind: "steps",
    head: "Plan, run, ",
    accent: "watch",
    items: [
      { t: "Plan", n: "Load machines, release jobs against the BOM" },
      { t: "Run", n: "Operator job cards, counts confirmed" },
      { t: "Watch", n: "Live board, alarms and downtime" },
    ],
  },
  {
    kind: "tiles",
    head: "Three ways to ",
    accent: "connect a machine",
    items: [
      { Icon: PlugZap, label: "OEM connection", note: "The manufacturer's own" },
      { Icon: Server, label: "Open FOCAS", note: "Counts, alarms, downtime" },
      { Icon: Hand, label: "No connection", note: "Operators confirm counts" },
    ],
  },
  { kind: "bars", head: "The live ", accent: "machine board", items: MACHINES, note: "Illustration" },
  CTA,
]);

const aiBi = tour("ai-bi", "/audio/tours/ai-bi", [
  { kind: "intro", head: "AI & Business", accent: " Intelligence", sub: "Finds the exception, proposes the fix. You approve." },
  { kind: "steps", head: "AI that proposes. ", accent: "You approve.", items: GATE, approve: true, cols: 4 },
  {
    kind: "tiles",
    head: "Agents that ",
    accent: "watch for you",
    items: [
      { Icon: ClipboardList, label: "Challan reconciliation" },
      { Icon: Sparkles, label: "Overdue chasers" },
      { Icon: Truck, label: "Dispatch readiness" },
      { Icon: Wallet, label: "Receivables follow-up" },
      { Icon: ShieldCheck, label: "Quality compliance" },
      { Icon: Wrench, label: "Shop-floor watch" },
    ],
  },
  {
    kind: "tiles",
    head: "Dashboards on ",
    accent: "current data",
    cols: 4,
    items: [
      { Icon: LayoutDashboard, label: "Business dashboards" },
      { Icon: LineChart, label: "Operational analytics" },
      { Icon: FileBarChart, label: "Reports across workflows" },
      { Icon: BarChart3, label: "Performance insights" },
    ],
  },
  CTA,
]);


/* -------------------------------------------------------------------------- */
/* Industry tours: scenes are derived from the industry page's own data        */
/* -------------------------------------------------------------------------- */

const GROUP_ICONS: LucideIcon[] = [ClipboardList, Boxes, ShieldCheck];

/** A short note for a flow step: its first module chip, or the first sentence of its copy, trimmed. */
function shortNote(copy: string, chip?: string) {
  if (chip) return chip;
  const first = copy.split(/(?<=.)s/)[0].replace(/.$/, "");
  return first.length > 56 ? first.slice(0, first.lastIndexOf(" ", 56)) + "…" : first;
}

/**
 * Industry tours whose narration was recorded again: a new folder name, because /audio is cached for a long time and the
 * old files would otherwise keep playing under the new captions. Plant Workforce: re-voiced on 2 December 2026 in the house
 * voice (lewis-indian, tools/voice-kit), without "work from home".
 */
const AUDIO_DIR: Record<string, string> = {
  "plant-workforce-hcm": "/audio/tours/plant-workforce-hcm-v2",
  // re-voiced on 2 December 2026 for the rubber suite (compound, mixing, moulds and cure recipes, traceability)
  "rubber-polymer-moulding": "/audio/tours/rubber-polymer-moulding-v2",
};

function industryTour(page: IndustryPage): Tour {
  const groups = PRODUCT_DATA[page.modulesFrom].moduleSection?.groups ?? [];
  const flowCols = page.flow.length === 4 ? 4 : 3;
  return tour(page.slug, AUDIO_DIR[page.slug] ?? `/audio/tours/${page.slug}`, [
    { kind: "intro", head: "", accent: page.name, sub: page.title },
    { kind: "tiles", head: "What gets in the way ", accent: "today", cols: 4, items: page.challenges.map((c) => ({ Icon: AlertCircle, label: c.title })) },
    {
      kind: "steps",
      head: "How Synax ",
      accent: "answers it",
      cols: flowCols,
      items: page.flow.map((f) => ({ t: f.title, n: shortNote(f.copy, f.chips?.[0]) })),
    },
    {
      kind: "tiles",
      head: "The modules ",
      accent: "behind it",
      items: groups.map((g, i) => ({ Icon: GROUP_ICONS[i % GROUP_ICONS.length], label: g.title, note: `${g.items.length} modules` })),
    },
    {
      kind: "tiles",
      head: "Delivered by ",
      accent: "these products",
      items: page.products.map((k, i) => ({ Icon: PRODUCT_DATA[k].icon, label: routeFor(k).name, note: i === 0 ? "Start here" : "Add when you are ready" })),
    },
    CTA,
  ]);
}


const PILLAR_ICONS: LucideIcon[] = [PackageCheck, Cpu, Sparkles];
const SECURITY_ICONS: LucideIcon[] = [Layers, ShieldCheck, BadgeCheck, Lock];
const SECURITY_NOTES = ["Every company in its own tenant", "Validated on the server", "Who changed what, and when", "Roles and two-step sign-in"];

const whySynax = tour(
  "why-synax",
  "/audio/tours/why-synax",
  [
    { kind: "intro", pre: ["A separate MES", "Evidence rebuilt by hand", "Re-keying into Tally"], head: "Why ", accent: "Synax", sub: LIVE_POSITIONING.headline },
    ...LIVE_PILLARS.map((p, i): TourScene => ({ kind: "feature", Icon: PILLAR_ICONS[i], kicker: p.kicker, title: p.title, points: [...p.points] })),
    {
      kind: "compare",
      head: "How Synax ",
      accent: "compares",
      left: "Typical alternatives",
      right: "Synax",
      rows: BENCHMARK.map((r) => ({ t: r.title, a: r.legacy, b: r.synax })),
    },
    {
      kind: "stats",
      head: "Built in India, ",
      accent: "for Indian shop floors",
      items: [
        { value: "Free", label: "for SMEs under 50 employees" },
        { value: "Tally", label: "vouchers bridge across" },
        { value: "GST", label: "e-invoice and e-way bill" },
        { value: "AS9100D", label: "QMS controls at checkpoints" },
      ],
    },
    {
      kind: "tiles",
      head: "Audit-ready ",
      accent: "by design, not by report",
      cols: 4,
      items: LIVE_SECURITY.map((s, i) => ({ Icon: SECURITY_ICONS[i], label: s.title, note: SECURITY_NOTES[i] })),
    },
    CTA,
  ],
  "Why Synax",
);

/**
 * The Assets module explainer: an animated MP4 (cartoon opening, Synax reveal, then illustrated add / list / assign
 * scenes; no portal screens), AI voice and sound design, no subtitles. Not animated scenes.
 */
const assetsTour: Tour = {
  slug: "assets",
  audioDir: "",
  scenes: [],
  captions: [],
  durations: [],
  video: { src: "/videos/assets-tour-v5.mp4", poster: "/videos/assets-tour-v5-poster.webp" },
};

/**
 * The HRMS page's Watch overview: "The Payday Shift", a cinematic 2.5D dialogue film like the manufacturing films. Payday at
 * the plant gate: the morning shift will not start Line 2 because last month's overtime is missing from their salary;
 * supervisor, HR, payroll and the gate register disagree (paper overtime slips, a hand-signed register). Synax HRMS then
 * shows biometric attendance, overtime approval, break pass, leave policies, payroll with approval and a code lock, and the
 * compliance dashboard (all from the portal's HRMS module). Indian voices made with tools/voice-kit (Kokoro), narrator
 * lewis-indian, no subtitles. Source: tools/hrms-crisis-video/. The earlier explainer (hrms-explainer.mp4, an Edge voice)
 * stays in public/videos, unused. The animated `hrms` scenes stay defined above.
 */
const hrmsVideoTour: Tour = {
  ...hrms,
  video: { src: "/videos/hrms-payday-shift.mp4", poster: "/videos/hrms-payday-shift-poster.webp" },
};

/**
 * The Staffing & Resource Management page's Watch overview: "The Monday Go-Live", a cinematic 2.5D dialogue film at an IT
 * services firm. A client goes live at eleven, two consultants have not joined, a contract ended unnoticed and the invoice
 * bills unapproved hours; recruitment, onboarding, accounts and the client disagree (an email requirement, a chat promise,
 * reply-all timesheets). Synax Staffing then shows requirements and SOW, the candidate pipeline, onboarding and
 * deployments, timesheets, invoices and payments, and performance, risk, replacements and approvals (the portal's Staffing
 * menu). Indian voices made with tools/voice-kit (Kokoro), narrator lewis-indian, no subtitles. Source:
 * tools/staffing-crisis-video/. The animated `staffing` scenes and their audio stay defined above, unused.
 */
const staffingVideoTour: Tour = {
  ...staffing,
  video: { src: "/videos/staffing-monday-golive.mp4", poster: "/videos/staffing-monday-golive-poster.webp" },
};

/**
 * The platform overview: "Running Out of Hands", a 3-minute cinematic 2.5D crisis film. A founder's bad morning (every
 * department calls with a problem), the real cause (nothing is connected), then Synax ERP solving each problem: Projects,
 * Staffing, HRMS, Manufacturing, Quality, Finance & Assets, and Synax AI (source: tools/overview-crisis-video/). AI voices,
 * sound design and score, no subtitles. The earlier Pip & Sage bird video (synax-overview.mp4) stays in public/videos,
 * unused. The animated `overview` scenes stay defined above; the `video` field makes the modal play the MP4 instead.
 */
const overviewVideoTour: Tour = {
  ...overview,
  video: { src: "/videos/synax-overview-crisis-v2.mp4", poster: "/videos/synax-overview-crisis-v2-poster.webp" },
};

/**
 * The Manufacturing ERP page's Watch overview: "One Small Mistake. An Entire Production Line at Risk.", a cinematic
 * 2.5D crisis film (a hand-copied dimension on a paper job card stops the line; Synax ERP connects the plant), AI voice,
 * sound design and score, no subtitles. Source: tools/mfg-crisis-video/. The earlier 3-minute video
 * (manufacturing-erp-tour.mp4, tools/video-kit/videos/manufacturing-erp/) stays in public/videos, unused here.
 * The animated `manufacturing` scenes stay defined above.
 */
const manufacturingVideoTour: Tour = {
  ...manufacturing,
  video: { src: "/videos/manufacturing-crisis.mp4", poster: "/videos/manufacturing-crisis-poster.webp" },
};

/**
 * The Manufacturing ERP page's "Watch overview 2": film 2 of the crisis, the dialogue version (operator, supervisor,
 * inspector, inventory, planner and manager talk their way through an emergency nobody can explain; Synax ERP connects
 * the plant). Source: tools/mfg-crisis2-video/.
 */
const manufacturingVideoTour2: Tour = {
  ...manufacturing,
  video: { src: "/videos/manufacturing-crisis-2-full.mp4", poster: "/videos/manufacturing-crisis-2-full-poster.webp" },
};

/**
 * The Manufacturing ERP page's "Watch overview 3": film 3, "The Missing Forty", another dialogue film with Indian voices
 * (the truck is about to leave and 40 of the customer's 500 parts are missing; five departments have five records; Synax
 * keeps one, from the challan to the GST invoice). Source: tools/mfg-crisis3-video/ (voices: tools/voice-kit/).
 */
const manufacturingVideoTour3: Tour = {
  ...manufacturing,
  video: { src: "/videos/manufacturing-crisis-3.mp4", poster: "/videos/manufacturing-crisis-3-poster.webp" },
};

/**
 * The Manufacturing ERP page's Watch overview 2: film 4, "The Customer Audit". A customer rejects a batch and their auditor
 * arrives at eleven; a spindle alarm was written in a notebook, the gauge was past its calibration date, and the batch
 * shipped. Synax then shows quality genealogy, live monitoring with alarms and shift OEE, maintenance, calibration, NCR,
 * CAPA and complaints with PPAP and FAIR, and the dispatch release and gate exit (all in the portal's Manufacturing menu).
 * Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source: tools/mfg-crisis4-video/.
 */
/**
 * The Aerospace & Defence page's Watch overview: "The First Article", a cinematic 2.5D dialogue film. The customer's quality
 * representative is at the FAI bench and the first article fails (machined to revision C, the drawing is revision D); the
 * 16:00 shipment cannot go without the sign-off. Engineering, production, stores and quality hold different records (a
 * revision by email, an old traveler, an unchanged program, a certificate in a box file). Synax then shows contract review,
 * part revisions and supersessions, the route card with buy-offs and NC programs, the FAIR register, genealogy with
 * calibration and supplier quality, and NCR, CAPA and the dispatch release with the COC (all in the portal's Manufacturing
 * menu). Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source: tools/aerospace-crisis-video/.
 * The animated industry tour and its audio stay defined, unused for this page.
 */
const aerospaceVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/aerospace-first-article.mp4", poster: "/videos/aerospace-first-article-poster.webp" },
});

/**
 * The Precision Components page's Watch overview (/products/manufacturing-erp/precision-components): "Every Piece Counts",
 * a 2.5D dialogue film with sets of its own (a VMC cell, a metrology lab with a CMM, the job-work inward bay, the job-work
 * desk). The customer holds the payment: 2,000 forgings sent on challan, 1,700 invoiced, ITC-04 closing at six. Synax then
 * shows Material IDs per piece, machine-proposed counts confirmed by the operator, inspection and rejections against the job,
 * returns on delivery challans, the customer material balance and ITC-04 pack, and the GST invoice, IRN, e-way bill and
 * Tally. Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source: tools/precision-crisis-video/.
 */
const precisionVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/precision-every-piece.mp4", poster: "/videos/precision-every-piece-poster.webp" },
});

/**
 * The Shop Floor & Machine Monitoring page's Watch overview: "The Hidden Hours", a 2.5D dialogue film with sets of its own
 * (a production bay with five CNC machines, andon lights and a wall board; the planning room with a magnetic load chart).
 * The customer wants 2,000 flanges by Friday, the load chart is full and the shift report says every machine ran; the
 * hours were lost to waiting for material, a coolant alarm and a long setup. Synax then shows live monitoring, downtime and
 * alarms, the shift OEE report, operator login and job cards with the machine's own count, the load chart and schedules,
 * and maintenance and NC programs. Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source:
 * tools/shopfloor-crisis-video/. The animated `shopFloor` scenes and their audio stay defined above, unused.
 */
const shopFloorVideoTour: Tour = {
  ...shopFloor,
  video: { src: "/videos/shopfloor-hidden-hours.mp4", poster: "/videos/shopfloor-hidden-hours-poster.webp" },
};

/**
 * The Plant Workforce & HR page's Watch overview (/solutions/plant-workforce-hcm): "The Empty Station", a 2.5D dialogue film
 * with sets of its own (assembly line 3 at night, the night canteen, the shift office). Line 3 stops: two stations empty, a
 * press unattended, four operators on tea break at once, two on unplanned leave, 48 on the gate register but 41 on the
 * biometric. Synax HRMS then shows biometric attendance with missing punches and late arrivals, the break pass with a limit,
 * leave approved before the shift, overtime approved for cover and department KPIs. Kokoro voices (tools/voice-kit),
 * narrator lewis-indian, no subtitles. Source: tools/workforce-crisis-video/. The re-voiced animated industry tour
 * (audio in plant-workforce-hcm-v2) stays defined, unused for this page.
 */
const workforceVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/workforce-empty-station.mp4", poster: "/videos/workforce-empty-station-poster.webp" },
});

/**
 * The IT Services & Consulting page's Watch overview (/solutions/it-services-staffing): "The Billing Day", a 2.5D dialogue
 * film with richer motion than the others (walking strides, typing, scrolling code, moving kanban cards, the client
 * talking on the war-room screen, a tracking shot, wipes between scenes). The client rejects the invoice (1,240 hours
 * billed, 1,080 approved) before a review at four; Synax Work & Delivery then shows the Work Tracker, timesheets and work
 * logs with development costs, the project billing tracker and budget planner, resource allocation and the bench, and PM
 * dashboards with profitability. Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source:
 * tools/itservices-crisis-video/.
 */
const itServicesVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/itservices-billing-day.mp4", poster: "/videos/itservices-billing-day-poster.webp" },
});

/**
 * The Rubber Manufacturing page's Watch overview (/products/manufacturing-erp/rubber-manufacturing): "The Wrong Batch", a
 * 2.5D dialogue film with sets of its own (the compound mixing room with an internal mixer, two-roll mill and weighing
 * bench; the press shop with four compression presses and cure timers; the rubber lab with a rheometer and Shore A tester).
 * The customer's line rejects our oil seals, cracking at fitment (78 Shore A against 70 ± 5): 8,000 seals, an answer due at
 * 20:00. Mixing weighed by hand, press 4's cure time changed on a sticky note, the lab result on a paper slip, three mix
 * lots in one bin. Synax then shows approved compound formulas, mixing on the live scale, lab pass or reject per compound
 * lot, versioned moulds and cure recipes, the route card, and rubber traceability: one lot of 600 seals, not 8,000. Kokoro
 * voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source: tools/rubber-crisis-video/. The re-voiced animated
 * industry tour (audio in rubber-polymer-moulding-v2) stays defined, unused for this page.
 */
const rubberVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/rubber-wrong-batch.mp4", poster: "/videos/rubber-wrong-batch-poster.webp" },
});

/**
 * The Oil, Gas & Energy page's Watch overview (/solutions/oil-gas-energy): "The Heat Number", a 2.5D dialogue film with
 * sets of its own (the customer's refinery at dusk in shutdown; our valve test bay with a CNC lathe, the hydrostatic test
 * bench and its gauge, and the rack of finished valves; stores and dispatch with heat-tagged bar stock and packing crates).
 * The refinery's inspector stops the install of our twelve valves: the heat stamped on the body (H-4471) does not match
 * the certificate (H-4417), and the unit restarts at six. Synax then shows material receipt with gate entry, GRN and
 * Material ID, the route card with machine-proposed counts, receiving, stage and final inspection with a hold, NCR and
 * CAPA, and the certificate of conformance issued from the record before the GST invoice and the e-way bill. Kokoro voices
 * (tools/voice-kit), narrator lewis-indian, no subtitles. Source: tools/oilgas-crisis-video/.
 */
const oilGasVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/oilgas-heat-number.mp4", poster: "/videos/oilgas-heat-number-poster.webp" },
});

/**
 * The Industrial Machinery & Equipment page's Watch overview (/solutions/industrial-machinery-equipment): "Four Versions of
 * One Pump", a 2.5D dialogue film with sets of its own (a town's pumping station, our pump assembly bay with its crane, the
 * heavy machine shop with a boring mill). The town's pump has failed and the new one must leave by ten, but the impeller
 * jams on the shaft: the size changed in one spreadsheet only, two jobs sit on one machine, the machine is down and the
 * office was not told, and accounts retypes the parts. Synax then shows the part master with its BOM and routing, the route
 * card, machine scheduling, live counts and downtime, inspection, and the GST invoice with the Tally bridge. Kokoro voices
 * (tools/voice-kit), narrator lewis-indian, no subtitles. Source: tools/machinery-crisis-video/.
 */
const machineryVideoTour = (page: IndustryPage): Tour => ({
  ...industryTour(page),
  video: { src: "/videos/machinery-four-versions.mp4", poster: "/videos/machinery-four-versions-poster.webp" },
});

/**
 * The AI & Business Intelligence page's Watch overview (/products/ai-business-intelligence): "The Nine O'Clock Question", a
 * 2.5D dialogue film with sets of its own (a glass boardroom, the customer's car, the records room). The customer's director
 * is an hour away and asks which lots ship this week; six reports disagree, and late challans, an open quality check and
 * late payments went unseen. Synax AI then answers from live records, its agents draft the fixes, and nothing changes until
 * the managing director approves. Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source:
 * tools/ai-crisis-video/. The animated tour (aiBi) stays defined as its fallback.
 */
const aiVideoTour: Tour = {
  ...aiBi,
  video: { src: "/videos/ai-nine-oclock.mp4", poster: "/videos/ai-nine-oclock-poster.webp" },
};

/**
 * The Why Synax page's Watch overview (/why-synax): "Five Tools, One Order", a 2.5D dialogue film about the whole product, with
 * more motion than the others (a tracking shot down a long corridor, five tools that drop in, tangle and merge into Synax).
 * An auditor, a customer and a banker all ask for order 41, and every desk gives a different number. With Synax the same
 * order glides through every desk on one line. Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles.
 * Source: tools/why-synax-video/. The animated tour (whySynax) stays defined as its fallback.
 */
const whyVideoTour: Tour = {
  ...whySynax,
  video: { src: "/videos/why-synax-one-order.mp4", poster: "/videos/why-synax-one-order-poster.webp" },
};

/**
 * The Work & Delivery Management page's Watch overview (/products/work-delivery-management): "Ninety Percent Done", a 2.5D
 * dialogue film with sets of its own (a hospital lobby, the project room with its wall of notes). A booking system goes live
 * tomorrow and the login does not work, though the report has said ninety percent for three weeks. The notes fly into the
 * Work Tracker, the count becomes real, and the hospital opens its doors. Kokoro voices (tools/voice-kit), narrator
 * lewis-indian, no subtitles. Source: tools/work-crisis-video/. The animated tour (workDelivery) stays as its fallback.
 */
const workVideoTour: Tour = {
  ...workDelivery,
  video: { src: "/videos/work-ninety-percent.mp4", poster: "/videos/work-ninety-percent-poster.webp" },
};

/**
 * The Asset Management page's Watch overview (/products/asset-management): "Who Has the Laptop?", a 2.5D dialogue film with sets
 * of its own (a sales office, the storeroom, a long hall). A laptop dies an hour before a flight, the company owns sixty and
 * nobody can find one. The storeroom puts itself right with an asset code on each item, and one laptop passes from desk to
 * desk with its record growing. Kokoro voices (tools/voice-kit), narrator lewis-indian, no subtitles. Source:
 * tools/asset-crisis-video/. The older cartoon (assetsTour) stays on the Work & Delivery page.
 */
const assetFilmTour: Tour = {
  ...assetsTour,
  slug: "asset-management",
  video: { src: "/videos/asset-who-has-it.mp4", poster: "/videos/asset-who-has-it-poster.webp" },
};

/**
 * The Project Management page's Watch overview (/products/project-management): "The Contract That Ended on Friday", a 2.5D
 * dialogue film with sets of its own (a metro depot gate in the rain, a project office, a calendar, a line of six stations).
 * A team is locked out because its contract ended and nobody was warned. With Synax the project is a train that stops at
 * each part of its record, and the signal comes thirty days early. Kokoro voices (tools/voice-kit), narrator lewis-indian,
 * no subtitles. Source: tools/project-crisis-video/.
 */
const projectFilmTour: Tour = {
  slug: "project-management",
  audioDir: "",
  scenes: [],
  captions: [],
  durations: [],
  video: { src: "/videos/project-ended-friday.mp4", poster: "/videos/project-ended-friday-poster.webp" },
};

const manufacturingVideoTour4: Tour = {
  ...manufacturing,
  video: { src: "/videos/manufacturing-crisis-4.mp4", poster: "/videos/manufacturing-crisis-4-poster.webp" },
};

/** Tour title (as passed to the Watch overview button) -> its video. */
export const TOURS: Record<string, Tour> = {
  "Synax Platform Overview": overviewVideoTour,
  "Why Synax": whyVideoTour,
  "Assets Module Tour": assetsTour,
  [`${routeFor("precision").name} Tour`]: manufacturingVideoTour,
  [`${routeFor("precision").name} Tour 2`]: manufacturingVideoTour2,
  [`${routeFor("precision").name} Tour 3`]: manufacturingVideoTour3,
  [`${routeFor("precision").name} Tour 4`]: manufacturingVideoTour4,
  [`${routeFor("it").name} Tour`]: workVideoTour,
  [`${routeFor("hrms").name} Tour`]: hrmsVideoTour,
  [`${routeFor("staffing").name} Tour`]: staffingVideoTour,
  [`${routeFor("shopfloor").name} Tour`]: shopFloorVideoTour,
  [`${routeFor("ai").name} Tour`]: aiVideoTour,
  [`${routeFor("projects").name} Tour`]: projectFilmTour,
  [`${routeFor("assets").name} Tour`]: assetFilmTour,
  ...Object.fromEntries(INDUSTRY_PAGES.map((p) => [`${p.name} Tour`, industryTour(p)])),
  // after the industry tours, so the film replaces the Aerospace & Defence page's animated tour
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "aerospace-defence").map((p) => [`${p.name} Tour`, aerospaceVideoTour(p)])),
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "precision-cnc-machining").map((p) => [`${p.name} Tour`, precisionVideoTour(p)])),
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "plant-workforce-hcm").map((p) => [`${p.name} Tour`, workforceVideoTour(p)])),
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "it-services-staffing").map((p) => [`${p.name} Tour`, itServicesVideoTour(p)])),
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "rubber-polymer-moulding").map((p) => [`${p.name} Tour`, rubberVideoTour(p)])),
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "oil-gas-energy").map((p) => [`${p.name} Tour`, oilGasVideoTour(p)])),
  ...Object.fromEntries(INDUSTRY_PAGES.filter((p) => p.slug === "industrial-machinery-equipment").map((p) => [`${p.name} Tour`, machineryVideoTour(p)])),
};
