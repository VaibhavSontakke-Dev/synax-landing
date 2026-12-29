/** Sample projects and the band rule of the ERP's "Project dev cost review", with its standard cost and limits. Money is per month. */
export const PROJECTS = [
  { id: "a", billing: 150000, team: [15000, 12000] },
  { id: "b", billing: 250000, team: [30000, 25000] },
  { id: "c", billing: 200000, team: [40000, 30000] },
  { id: "d", billing: 100000, team: [30000, 22000] },
] as const;

export const STANDARD_COST = 30000;
export type Band = "actNow" | "review" | "monitor" | "healthy";

export function band(cost: number, billing: number, review = 30, act = 40): Band {
  if (billing <= 0) return cost > 0 ? "actNow" : "healthy";
  if (cost * 100 >= act * billing) return "actNow";
  if (cost * 100 >= review * billing) return "review";
  return cost > STANDARD_COST ? "monitor" : "healthy";
}

export const BAND_STYLE: Record<Band, string> = {
  actNow: "bg-accent-strong text-white dark:text-[#0b1220]",
  review: "border border-orange-300 bg-orange-50 text-accent-strong",
  monitor: "border border-slate-300 bg-slate-100 text-slate-700",
  healthy: "bg-emerald-600 text-white dark:text-[#0b1220]",
};

export const rupees = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;
export const percent = (part: number, whole: number) => (whole > 0 ? `${Math.round((part / whole) * 1000) / 10}%` : "—");
