/** Sample machines shared by the hero and the machine screen. Names of states, methods and jobs are in "FeaturePage.machines". */
export type State = "RUNNING" | "HOLD" | "IDLE" | "ALARM" | "NO_DATA";
export type Method = "MTCONNECT" | "FOCAS" | "OEM" | "IO";
/** A day so far as [percent, state] slices. */
export type Slices = [number, State][];

export type Machine = {
  name: string;
  method: Method;
  state: State;
  card: string;
  parts: number;
  /** Null where the connection does not report it. */
  cycle: string | null;
  load: number | null;
  rpm: number | null;
  program: string | null;
  tool: string | null;
  day: Slices;
};

export const MACHINES: Machine[] = [
  { name: "CNC T-02", method: "MTCONNECT", state: "RUNNING", card: "R-0012", parts: 42, cycle: "6:05", load: 46, rpm: 1850, program: "O1042", tool: "T03", day: [[34, "RUNNING"], [6, "IDLE"], [38, "RUNNING"], [4, "ALARM"], [18, "RUNNING"]] },
  { name: "VMC M-03", method: "FOCAS", state: "IDLE", card: "R-0014", parts: 18, cycle: "12:10", load: 0, rpm: 0, program: "O2210", tool: "T11", day: [[22, "RUNNING"], [16, "IDLE"], [30, "RUNNING"], [8, "HOLD"], [10, "RUNNING"], [14, "IDLE"]] },
  { name: "VMC M-04", method: "FOCAS", state: "RUNNING", card: "R-0009", parts: 31, cycle: "8:40", load: 62, rpm: 4200, program: "O2214", tool: "T07", day: [[48, "RUNNING"], [6, "IDLE"], [46, "RUNNING"]] },
  { name: "HMC H-01", method: "OEM", state: "ALARM", card: "R-0011", parts: 24, cycle: "9:30", load: 0, rpm: 0, program: "O3301", tool: "T22", day: [[40, "RUNNING"], [10, "IDLE"], [32, "RUNNING"], [18, "ALARM"]] },
  { name: "Lathe L-05", method: "IO", state: "RUNNING", card: "R-0015", parts: 55, cycle: null, load: null, rpm: null, program: null, tool: null, day: [[26, "RUNNING"], [12, "IDLE"], [62, "RUNNING"]] },
  { name: "Saw S-01", method: "IO", state: "HOLD", card: "R-0016", parts: 80, cycle: null, load: null, rpm: null, program: null, tool: null, day: [[52, "RUNNING"], [14, "IDLE"], [20, "RUNNING"], [14, "HOLD"]] },
];

export const TONE: Record<State, { dot: string; text: string; border: string }> = {
  RUNNING: { dot: "bg-emerald-500", text: "text-emerald-300", border: "border-emerald-400/60" },
  HOLD: { dot: "bg-yellow-400", text: "text-yellow-300", border: "border-yellow-300/60" },
  IDLE: { dot: "bg-amber-500", text: "text-amber-300", border: "border-amber-400/60" },
  ALARM: { dot: "bg-red-500", text: "text-red-300", border: "border-red-400/70" },
  NO_DATA: { dot: "bg-slate-400", text: "text-slate-300", border: "border-white/20" },
};
