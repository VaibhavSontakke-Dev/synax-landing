/** The sample job both the hero and the route sheet follow. Names and words are in "FeaturePage.routeCards.job.ops". */
export const QTY = 100;
export const OPS = [
  { code: "10", machine: "Store", time: "—", good: 100, reject: 0, rework: 0, hold: 0, spins: false },
  { code: "20", machine: "Saw S-01", time: "15 + 3 min", good: 100, reject: 0, rework: 0, hold: 0, spins: true },
  { code: "30", machine: "CNC T-02", time: "30 + 6 min", good: 98, reject: 2, rework: 0, hold: 0, spins: true },
  { code: "40", machine: "VMC M-03", time: "45 + 12 min", good: 96, reject: 0, rework: 2, hold: 0, spins: true },
  { code: "50", machine: "Drill D-04", time: "20 + 4 min", good: 96, reject: 0, rework: 0, hold: 0, spins: true },
  { code: "60", machine: "Outsourced", time: "—", good: 96, reject: 0, rework: 0, hold: 0, spins: false },
  { code: "70", machine: "QC bench", time: "0 + 2 min", good: 95, reject: 0, rework: 0, hold: 1, spins: false },
  { code: "80", machine: "Packing", time: "—", good: 95, reject: 0, rework: 0, hold: 0, spins: false },
];
export type OpWords = { name: string; records: string };
