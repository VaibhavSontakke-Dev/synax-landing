/**
 * "How Synax compares" rows, shared by the home page's Market Benchmark section and /why-synax.
 * The competitor columns describe typical alternatives (original copy) — have them reviewed before
 * launch and keep them generic (no vendor names).
 */

export type BenchmarkIcon = "cpu" | "filecheck" | "clock" | "sparkles" | "receipt";

export interface BenchmarkRow {
  title: string;
  icon: BenchmarkIcon;
  synax: string;
  legacy: string;
  point: string;
}

export const BENCHMARK: BenchmarkRow[] = [
  {
    title: "Live Machine Monitoring (IoT)",
    icon: "cpu",
    synax: "OEM connection or open FOCAS, no separate MES",
    legacy: "Needs a separate MES or integrator",
    point: "Manual paper whiteboard logging",
  },
  {
    title: "FAIR Register & Certificate of Conformance",
    icon: "filecheck",
    synax: "In the same flow as inspection and dispatch",
    legacy: "Manual paperwork entry & reassembly",
    point: "Vulnerable Excel spreadsheets",
  },
  {
    title: "Biometric Attendance & Shift Break Passes",
    icon: "clock",
    synax: "Attendance comes from biometric devices; overtime is approved in Synax",
    legacy: "Separate HCM module with sync lags",
    point: "Isolated punch cards / buddy punching",
  },
  {
    title: "AI Assistant That Acts",
    icon: "sparkles",
    synax: "Agents propose, an approver decides",
    legacy: "Reports only; nothing proposes the fix",
    point: "Chasing challans and payments by email",
  },
  {
    title: "Tally & GST (e-invoice, e-way bill)",
    icon: "receipt",
    synax: "Tally bridge, IRN and e-way bill in one flow",
    legacy: "Separate GST add-on or manual export",
    point: "Re-keying invoices into Tally",
  },
];
