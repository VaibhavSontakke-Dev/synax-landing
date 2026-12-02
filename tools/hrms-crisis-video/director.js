/* HRMS film, "The Payday Shift" (dialogue version, Watch overview on the HRMS page). Payday, 06:50 at the plant gate: the
   morning shift will not start Line 2 because last month's overtime is missing from their salary. The supervisor, HR,
   payroll and the gate register each have a different record. Same 2.5D technique as the manufacturing films.
   Scenes: 0 the gate, 1 the customer calls, 2 nobody's record agrees, 3 seven o'clock, 4 the root cause (flashback: paper
   overtime slips pinned to a notice board, a register signed by hand), 5 the turning point, 6 Synax HRMS, 7 the same morning,
   under control, 8 brand close. Mouths follow the word timings in words.json. Helpers are in lib.js, art in art*.js. */

/* ---------- the clip timeline ---------- */
const GAP = [0, 0.35, 1.4, 0.35, 0.8, 0.4, 0.4, 0.4, 0.55, 2.2, 1.4, 1.3, 1.0, 1.4, 0.4, 0.7, 1.1];
const C = [];
CLIPS.forEach((cl, k) => {
  const w = WORDS[k];
  const speech = w[w.length - 1].t + w[w.length - 1].d - w[0].t;
  const s = k === 0 ? 5.6 : C[k - 1].e + GAP[k];
  C.push({ who: cl.who, s, e: s + speech, file: s - w[0].t });
});
const TOTAL = C[C.length - 1].e + 2.6;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function CW(k, word, nth = 0, off = 0) {
  const ws = WORDS[k].filter((x) => norm(x.w) === norm(word));
  if (!ws.length) throw new Error("word not found: " + k + " " + word);
  return C[k].file + ws[Math.min(nth, ws.length - 1)].t + off;
}
const S = [0, C[2].s - 1.0, C[4].s - 0.4, C[9].s - 1.9, C[10].s - 0.9, C[11].s - 0.8, C[12].s - 0.6, C[13].s - 0.9, C[16].s - 0.6, TOTAL];
function talkOf(who, t) {
  for (let k = 0; k < C.length; k++) {
    const c = C[k];
    if (c.who !== who || t < c.s - 0.05 || t > c.e + 0.05) continue;
    for (const w of WORDS[k]) {
      const a = c.file + w.t, b = a + w.d;
      if (t >= a && t <= b + 0.04) return 0.45 + 0.55 * Math.abs(Math.sin((t - a) * 22 + k));
    }
    return 0.05;
  }
  return 0;
}
const speaking = (who, t) => C.some((c) => c.who === who && t >= c.s && t <= c.e);

/* ---------- key moments ---------- */
const T = {
  crowd: 3.0, walkie: C[1].s - 0.4, call: S[1] + 0.15, callEnd: C[2].e + 0.15,
  recs: [0, 1, 2, 3].map((k) => C[8].s + 0.1 + k * 0.4), siren: S[3] + 1.0,
  fb: S[4] + 0.05, write0: CW(10, "paper", 0, -0.2), write1: CW(10, "slips", 0, 0.7), pin: CW(10, "pinned", 0, -0.3), never: CW(10, "never", 0, -0.3), reg: CW(10, "register", 0, -0.4), friend: CW(10, "friend", 0, -0.2), fbEnd: S[5],
  manual: [CW(11, "people", 0, -0.1), CW(11, "problem", 0, -0.2), CW(11, "records", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Attendance", 0, -0.15), CW(12, "Overtime", 0, -0.15), CW(12, "Break", 0, -0.15), CW(12, "Leave", 0, -0.15), CW(12, "Payroll", 0, -0.15), CW(12, "compliance", 0, -0.3)],
  otOk: CW(12, "approved", 0, 0.1), payOk: CW(12, "approved", 2, 0.1), lock: CW(12, "code", 0, -0.1),
  go: CW(14, "Start", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { gate: { p: [0.7, 0.9, 1] }, factory: { p: [0.62, 0.86, 1] }, hroffice: { p: [0.75, 0.95, 1] }, plant: { p: [0.85, 1, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
// the gate: the crowd behind the register table, the speakers in front
addPerson("gate", 1, "gw1", "w1", 300, 905, 0.66);
addPerson("gate", 1, "gw2", "w2", 640, 900, 0.66);
addPerson("gate", 1, "gw3", "w3", 900, 905, 0.66);
addPerson("gate", 1, "gw4", "w4", 1110, 900, 0.66);
addPerson("gate", 2, "gop", "op", 760, 1010, 1.0);
addPerson("gate", 2, "gsv", "sv", 1300, 1010, 1.0, "clipboard");
addPerson("gate", 2, "gph", "ph", 1000, 1040, 1.05, "tablet");
addPerson("gate", 2, "gpay", "pay", 1480, 1010, 1.0, "payslip");
addPerson("factory", 1, "fw1", "w1", 330, 885, 0.62);
addPerson("factory", 1, "fw2", "w2", 660, 885, 0.62);
addPerson("factory", 2, "fsv", "sv", 920, 960, 0.95, "clipboard");
addPerson("hroffice", 2, "hhr", "hr", 960, 930, 1.0, "register");
addPerson("plant", 2, "psv", "sv", 270, 1000, 1.0);
addPerson("plant", 2, "phr", "hr", 590, 1000, 1.0);
addPerson("plant", 2, "pph", "ph", 960, 1060, 1.12);
addPerson("plant", 2, "ppay", "pay", 1330, 1000, 1.0, "binder");
addPerson("plant", 2, "pop", "op", 1650, 1000, 1.0);
const HEADPROP = {
  walkie: `<g transform="translate(46,20) rotate(14)"><rect x="-13" y="-36" width="26" height="62" rx="6" fill="#1e293b"/><rect x="-5" y="-60" width="6" height="26" rx="2" fill="#334155"/><rect x="-8" y="-24" width="16" height="12" rx="2" fill="#60a5fa"/><circle cx="0" cy="8" r="6" fill="#475569"/></g>`,
  phone: `<g transform="translate(46,0) rotate(-8)"><rect x="-10" y="-30" width="20" height="56" rx="6" fill="#1e293b"/><rect x="-7" y="-25" width="14" height="44" rx="3" fill="#60a5fa"/></g>`,
  pen: `<g transform="translate(0,138) rotate(-30)"><rect x="-4" y="-34" width="8" height="46" rx="3" fill="#1e3a8a"/><path d="M-4,12 L4,12 L0,22Z" fill="#334155"/></g>`,
};
function buildSets() {
  const host = $("#world");
  for (const [name, cfg] of Object.entries(SETS)) {
    const set = ART.sets[name];
    const g = document.createElement("div");
    g.className = "set";
    g.id = "set_" + name;
    cfg.layers = ["bg", "mid", "fg"].map((ln, li) => {
      const d = document.createElement("div");
      d.className = "layer";
      const ppl = PEOPLE.filter((p) => p.set === name && p.layer === li)
        .map((p) => `<g id="${p.id}" transform="translate(${p.x},${p.y}) scale(${p.s})">${ART.person(p.id + "P", ART.castO(p.cast, p.front))}</g>`).join("");
      // on the factory floor people stand in front of the machines; elsewhere behind the furniture of their layer
      const inner = name === "factory" ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["gsvP", "walkie"], ["pphP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
  ["gsvP", "gw2P"].forEach((pid) => $$(pid + "_aR").insertAdjacentHTML("beforeend", `<g id="${pid}_pen" opacity="0">${HEADPROP.pen}</g>`));
}

/* ---------- the gate ---------- */
const clockAt = (t, mode) => {
  if (mode === "flash") return "18:10";
  if (mode === "clean" || mode === "idle") return "06:52";
  const m = t < C[9].s ? Math.min(59, 50 + Math.floor(9 * prog(t, 0, C[9].s - 0.2))) : 60 + Math.floor((t - C[9].s) / 20);
  return m >= 60 ? `07:${String(m - 60).padStart(2, "0")}` : `06:${m}`;
};
function gate(t, mode) {
  const clean = mode === "clean", flash = mode === "flash", idle = mode === "idle";
  const tc = clockAt(t, mode);
  put($$("gClock"), tc);
  setA($$("gClock"), "fill", clean ? "#4ade80" : flash ? "#fde68a" : "#f87171");
  // the shift board: waiting (blinking) until the line starts
  const running = clean && t >= T.go;
  put($$("gStatus"), running ? "RUNNING" : clean ? "READY" : "WAITING");
  setA($$("gStatus"), "fill", running ? "#15803d" : clean ? "#1d4ed8" : "#b91c1c");
  setA($$("gStatus"), "opacity", !clean && !flash && t >= T.crowd ? (0.35 + 0.65 * Math.max(0, Math.sin((t - T.crowd) * 6))).toFixed(2) : 1);
  // the overtime slips: pinned one by one in the flashback, still on the board until Synax
  for (let k = 0; k < 4; k++) {
    const u = flash ? prog(t, T.pin + k * 0.45, T.pin + k * 0.45 + 0.3) : clean || idle ? 0 : 1;
    setA($$("gSlip" + k), "opacity", smoother(u).toFixed(3));
  }
  // the hand-signed register (before Synax) and the biometric device (with Synax)
  show($$("gReg"), !clean);
  setA($$("gBio"), "opacity", clean ? 1 : 0);
  setA($$("gTk0"), "opacity", flash ? smoother(prog(t, T.reg + 0.6, T.reg + 0.9)) : 0);
  setA($$("gTk1"), "opacity", flash ? smoother(prog(t, T.friend, T.friend + 0.3)) : 0);
  const punch = clean ? Math.max(0, Math.sin(t * 2.2)) : 0;
  setA($$("gBioG"), "opacity", (punch * 0.9).toFixed(2));
  put($$("gBioT"), punch > 0.6 ? "✓ IN" : "✓");
  // the barrier opens when the line starts
  const up = clean ? smoother(prog(t, T.go + 0.2, T.go + 1.4)) : 0;
  setA($$("gBoom"), "transform", `translate(1210,712) rotate(${(-78 * up).toFixed(1)})`);

  // the crowd: restless before Synax, calm after
  [["gw1", 300, 0], ["gw2", 640, 1], ["gw3", 900, 2], ["gw4", 1110, 3]].forEach(([id, x, k]) => {
    const pid = id + "P";
    const angry = !clean && !flash && !idle;
    show($$(id), !(flash && id !== "gw2"), "inline");
    if (flash && id === "gw2") {
      // last month: a worker signs the register, then signs again for a friend
      const sign = t >= T.reg && t < T.fbEnd;
      setA($$(pid + "_pen"), "opacity", sign ? 1 : 0);
      arm(pid, 1, sign ? -18 + Math.sin(t * 16) * 6 : -20);
      arm(pid, -1, 20);
      face(pid, t, { mood: 0.3, look: 0.6 });
      head(pid, 0, 10);
      place(id, 760, 900, 0.66);
      return;
    }
    if ($$(pid + "_pen")) setA($$(pid + "_pen"), "opacity", 0);
    arm(pid, 1, angry ? -150 + Math.sin(t * 7 + k) * 20 : -40 + Math.sin(t * 2 + k) * 8);
    arm(pid, -1, angry ? 30 + Math.sin(t * 5 + k) * 10 : 20);
    face(pid, t, { mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: Math.sin(t * 0.7 + k) * 0.8 });
    head(pid, 0, angry ? Math.sin(t * 3 + k) * 4 : 0);
    place(id, x + (angry ? Math.sin(t * 1.3 + k) * 10 : 0), (k % 2 ? 900 : 905) + bobY(t, k), 0.66);
  });
  // the operator who speaks for the shift
  {
    const pid = "gopP", sp = speaking("op", t);
    show($$("gop"), !flash, "inline");
    arm(pid, 1, clean ? -35 : sp ? -120 + Math.sin(t * 6) * 22 : -60 + Math.sin(t * 3) * 14);
    arm(pid, -1, clean ? 20 : sp ? 40 + Math.sin(t * 5) * 12 : 25);
    face(pid, t, { talk: talkOf("op", t), mood: clean ? 0 : 0.9, smile: clean ? 1 : 0, look: clean ? 0.6 : 0.8 });
    head(pid, 0, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
    place("gop", 760, 1010 + bobY(t, 5), 1.0);
  }
  // the supervisor: walkie-talkie in the crisis; at the notice board in the flashback
  {
    const pid = "gsvP", sp = speaking("sup", t);
    const radio = !clean && !flash && ((t >= T.walkie && t < C[1].e + 0.3) || (t >= C[9].s - 0.4 && t < C[9].e + 0.3));
    show($$("gsv"), !clean, "inline");
    setA($$(pid + "_pen"), "opacity", 0);
    if (flash) {
      // he walks to the notice board and pins the slips
      const u = smoother(prog(t, T.fb, T.pin - 0.2));
      holdToHead(pid, false);
      arm(pid, 1, t >= T.pin - 0.2 && t < T.pin + 2.0 ? -165 + Math.sin(t * 8) * 6 : -25);
      arm(pid, -1, 20);
      face(pid, t, { mood: 0.2, look: -0.8 });
      head(pid, 0, -4);
      // ... and walks out of the picture before the register
      const v = smoother(prog(t, T.never + 0.6, T.reg - 0.3));
      const moving = (u > 0 && u < 1) || (v > 0 && v < 1);
      place("gsv", lerp(lerp(1300, 430, u), -260, v), 1010 - (moving ? Math.abs(Math.sin(t * 9)) * 7 : 0), 1.0);
    } else {
      if (radio) holdToHead(pid, true);
      else {
        holdToHead(pid, false);
        arm(pid, 1, sp ? -50 + Math.sin(t * 6) * 20 : -20);
      }
      arm(pid, -1, 24);
      face(pid, t, { talk: talkOf("sup", t), mood: 0.85, look: -0.5 });
      head(pid, 0, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
      place("gsv", 1300, 1010 + bobY(t, 1), 1.0);
    }
  }
  // the production head and payroll come to the gate once things are under control
  {
    show($$("gph"), clean, "inline");
    show($$("gpay"), clean, "inline");
    const sp = speaking("ph", t);
    arm("gphP", 1, sp ? lerp(-25, -125, smoother(prog(t, C[14].s, C[14].s + 0.4))) : -25);
    arm("gphP", -1, 25);
    face("gphP", t, { talk: talkOf("ph", t), smile: 1, look: 0.8 });
    head("gphP", 0, sp ? Math.sin(t * 3) * 2 : -2);
    place("gph", 1000, 1040 + bobY(t, 2), 1.05);
    const sq = speaking("pay", t);
    arm("gpayP", 1, sq ? -40 + Math.sin(t * 5) * 14 : -25);
    arm("gpayP", -1, 25);
    face("gpayP", t, { talk: talkOf("pay", t), smile: 1, look: -0.8 });
    head("gpayP", 0, sq ? Math.sin(t * 4) * 3 : 0);
    place("gpay", 1480, 1010 + bobY(t, 3), 1.0);
  }
}

/* ---------- the factory: Line 2 stands still ---------- */
function factory(t) {
  [0, 1, 2].forEach((k) => {
    setA($$("fJ" + k), "y", String(460 + k * 63));
    setA($$("fJ" + k), "opacity", "1");
  });
  put($$("fScreen"), `<text x="1113" y="466" text-anchor="middle" font-size="15" font-weight="700" fill="#93c5fd" font-family="Inter,sans-serif">LINE 2</text><text x="1113" y="506" text-anchor="middle" font-size="26" font-weight="800" fill="#fbbf24" font-family="Inter,sans-serif">WAITING</text>`);
  for (let i = 0; i < 12; i++) setA($$("fP" + i), "transform", `translate(${(i * 100 - 80).toFixed(1)},806)`);
  for (let i = 0; i < 16; i++) setA($$("fPl" + i), "opacity", 0);
  setA($$("fTA"), "opacity", (0.4 + 0.6 * Math.max(0, Math.sin(t * 5))).toFixed(2));
  const sp = speaking("sup", t);
  arm("fsvP", 1, sp ? -95 + Math.sin(t * 5) * 16 : -60);
  arm("fsvP", -1, sp ? 40 - Math.sin(t * 5) * 14 : 15);
  face("fsvP", t, { talk: talkOf("sup", t), mood: 0.6, look: -0.4 });
  head("fsvP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("fsv", 920, 960 + bobY(t, 1), 0.95);
  [["fw1", 330, 0], ["fw2", 660, 1]].forEach(([id, x, k]) => {
    place(id, x, 885 + bobY(t, k), 0.62);
    arm(id + "P", 1, -20 + Math.sin(t * 1.5 + k) * 6);
    arm(id + "P", -1, 20);
    face(id + "P", t, { mood: 0.6, look: 0.6 });
  });
}

/* ---------- the HR desk ---------- */
function hroffice(t) {
  setA($$("oClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  const sp = speaking("hr", t);
  arm("hhrP", 1, sp ? -40 + Math.sin(t * 5) * 14 : -28);
  arm("hhrP", -1, 28);
  face("hhrP", t, { talk: talkOf("hr", t), mood: 0.7, look: 0.3 });
  head("hhrP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("hhr", 960, 930 + bobY(t, 2), 1.0);
}

/* ---------- the plant office ---------- */
function plant(t) {
  const alone = t < S[2];
  setA($$("pClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  setA($$("pClockH"), "transform", `rotate(${(t * 5 + 120).toFixed(1)})`);
  [["psv", "sup", 270, 0], ["phr", "hr", 590, 1], ["ppay", "pay", 1330, 2], ["pop", "op", 1650, 3]].forEach(([id, who, x, k]) => {
    show($$(id), !alone, "inline");
    if (alone) return;
    const pid = id + "P", sp = speaking(who, t);
    arm(pid, 1, sp ? -40 + Math.sin(t * 5 + k) * 16 : -22 + Math.sin(t * 1.6 + k) * 5);
    arm(pid, -1, sp ? 38 - Math.sin(t * 5 + k) * 12 : 22);
    face(pid, t, { talk: talkOf(who, t), mood: 0.8, look: x < 960 ? 0.8 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 0.8 + k) * 2);
    place(id, x, 1000 + bobY(t, k), 1.0);
  });
  const pid = "pphP", sp = speaking("ph", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sp ? -70 + Math.sin(t * 5) * 22 : -15);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("ph", t), mood: 0.9, shock: speaking("cust", t) ? 0.45 : 0, look: Math.sin(t * 0.9) * 0.7 });
  head(pid, Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("pph", 960, 1060 + bobY(t, 6), 1.12);
  for (let i = 0; i < 6; i++) setA($$("pCd" + i), "opacity", 0);
  for (let i = 0; i < 10; i++) {
    setA($$("pPp" + i), "transform", `translate(${(200 + hash(i, 11) * 1500).toFixed(1)},${(1010 + hash(i, 12) * 50).toFixed(1)}) rotate(${((hash(i, 13) - 0.5) * 80).toFixed(1)}) scale(1,.35)`);
    setA($$("pPp" + i), "opacity", 0.6);
  }
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the gate at dawn
shot(0, "gate", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 980, 570)]);
shot(2.4, "gate", "tense", [key(2.4, 1.5, 780, 720), key(4.2, 1.7, 800, 730)], { whip: 1 });
shot(4.2, "gate", "tense", [key(4.2, 3.4, 260, 245), key(5.4, 3.7, 260, 243)], { whip: 1 });
shot(5.4, "gate", "tense", [key(5.4, 2.0, 770, 660), key(C[1].s - 0.15, 2.2, 772, 650)], { whip: 1, tag: "Machine Operator" });
shot(C[1].s - 0.15, "gate", "tense", [key(C[1].s - 0.15, 2.0, 1290, 660), key(S[1], 2.2, 1292, 650)], { whip: 1, tag: "Shift Supervisor" });
// 1: the customer calls, the production head answers
shot(S[1], "plant", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "plant", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Production Head" });
// 2: four records
shot(S[2], "factory", "tense", [key(S[2], 1.75, 1010, 630), key(C[5].s - 0.2, 1.95, 1000, 620)], { whip: 1 });
shot(C[5].s - 0.2, "hroffice", "cool", [key(C[5].s - 0.2, 1.7, 960, 560), key(C[6].s - 0.2, 1.9, 960, 550)], { whip: 1, tag: "HR Executive" });
shot(C[6].s - 0.2, "plant", "cool", [key(C[6].s - 0.2, 2.0, 1320, 660), key(C[7].s - 0.2, 2.2, 1325, 650)], { whip: 1, tag: "Payroll Executive" });
shot(C[7].s - 0.2, "plant", "cool", [key(C[7].s - 0.2, 2.0, 600, 660), key(C[8].s - 0.15, 2.2, 600, 650)], { whip: 1 });
shot(C[8].s - 0.15, "plant", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "plant", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: seven o'clock
shot(S[3], "gate", "search", [key(S[3], 1.15, 820, 620), key(C[9].s - 0.1, 1.3, 860, 620)], { whip: 1 });
shot(C[9].s - 0.1, "gate", "tense", [key(C[9].s - 0.1, 2.0, 1290, 660), key(S[4], 2.25, 1292, 648)], { whip: 1 });
// 4: the root cause (flashback, last month)
shot(S[4], "gate", "flash", [key(S[4], 1.15, 800, 520), key(T.write0 - 0.1, 1.25, 780, 520)]);
shot(T.write0 - 0.1, "gate", "flash", [key(T.write0 - 0.1, 1.45, 900, 590)], { insert: 1 });
shot(T.pin - 0.5, "gate", "flash", [key(T.pin - 0.5, 1.7, 430, 560), key(T.never + 0.8, 2.1, 340, 500)]);
shot(T.never + 0.8, "gate", "flash", [key(T.never + 0.8, 2.6, 320, 490), key(T.reg - 0.2, 2.9, 320, 490)]);
shot(T.reg - 0.2, "gate", "flash", [key(T.reg - 0.2, 1.9, 760, 690), key(S[5], 2.2, 790, 700)]);
// 5: the turning point
shot(S[5], "gate", "idle", [key(S[5], 1.05, 900, 580), key(T.synax, 1.16, 900, 590)], { manual: 1 });
shot(T.synax, "gate", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 560)], { network: 1 });
// 6: Synax HRMS (the production head in front, the gate out of focus)
shot(S[6], "gate", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same morning, under control
shot(S[7], "gate", "clean", [key(S[7], 1.15, 1100, 610), key(C[13].s + 0.2, 1.4, 1250, 650)]);
shot(C[13].s + 0.2, "gate", "clean", [key(C[13].s + 0.2, 2.0, 1440, 660), key(C[14].s - 0.15, 2.15, 1445, 650)], { tag: "Payroll Executive" });
shot(C[14].s - 0.15, "gate", "clean", [key(C[14].s - 0.15, 2.0, 1000, 670), key(C[14].e + 0.2, 2.1, 1000, 665)]);
shot(C[14].e + 0.2, "gate", "clean", [key(C[14].e + 0.2, 1.12, 1060, 570), key(S[8], 1.0, 1000, 560)]);
// 8: brand close
shot(S[8], "gate", "clean", [key(S[8], 1.0, 1000, 560)], { endcard: 1 });
const shotAt = (t) => {
  let s = SHOTS[0];
  for (const x of SHOTS) if (t >= x.t0) s = x;
  return s;
};
const camAt = (sh, t) => {
  const K = sh.cam;
  if (t <= K[0][0] || K.length === 1) return K[0].slice(1);
  for (let i = 1; i < K.length; i++)
    if (t <= K[i][0]) {
      const u = smoother(prog(t, K[i - 1][0], K[i][0]));
      return [1, 2, 3].map((k) => lerp(K[i - 1][k], K[i][k], u));
    }
  return K[K.length - 1].slice(1);
};

/* ---------- overlays ---------- */
const RECS = [["ClipboardList", "Supervisor", "4 h OT"], ["BookOpen", "HR register", "No OT"], ["Sheet", "Payroll sheet", "Not paid"], ["Users", "Gate register", "2 extra"]];
const NODES = [["Fingerprint", "Biometric punch"], ["UserCheck", "Attendance"], ["Timer", "Overtime approval"], ["Coffee", "Break pass"], ["CalendarDays", "Leave & holidays"], ["Wallet", "Payroll"], ["ShieldCheck", "Compliance"]];
const NPOS = [];
function layoutNodes() {
  const host = $("#nodes");
  host.style.display = "block";
  const ws = NODES.map((_, k) => $("#no" + k).offsetWidth);
  host.style.display = "none";
  [[0, 1, 2, 3], [4, 5, 6]].forEach((row, r) => {
    let x = 960 - (row.reduce((a, k) => a + ws[k], 0) + 24 * (row.length - 1)) / 2;
    row.forEach((k) => {
      NPOS[k] = [x, 400 + r * 96];
      x += ws[k] + 24;
    });
  });
}
const row3 = (name, st, c, id = "") => `<div class="prow"><span>${name}</span><i class="st ${c}"${id ? ` id="${id}"` : ""}>${st}</i></div>`;
const rrow = (name, val, k) => `<div class="rrow" id="f3${k}"><span class="tk" id="f3t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  $("#ins").innerHTML = `<div class="paper slip"><div class="ph">OVERTIME SLIP</div><div class="pl">Line 2 · Night shift</div><div class="pk">Hours</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Approved · Supervisor</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["StickyNote", "Paper OT slips"], ["BookOpen", "Hand-signed register"], ["Sheet", "Payroll spreadsheet"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[300, 840], [640, 840], [900, 840], [1110, 840], [1020, 540], [330, 240]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["Fingerprint", "Attendance", row3("On duty", "46", "done", "f0a") + row3("Missing punch", "2", "now", "f0b") + row3("Late in · Early out", "3 · 0", "rel", "f0c")],
    ["Timer", "Overtime approval", `<div class="big"><b id="f1n">0.0</b><span>h approved</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Supervisor", "Approved · 18:40", "done", "f1s")}`],
    ["Coffee", "Break pass", `<div class="big"><b id="f2n">0</b><span>/ 15 on break</span></div><div class="mbar"><i id="f2b"></i></div>${row3("Passes this week", "2 of 3", "rel", "f2s")}`],
    ["CalendarDays", "Leave & holidays", rrow("Casual leave", "8 days", 0) + rrow("Earned leave", "15 days", 1) + rrow("Holiday calendar", "2026", 2) + rrow("Carry forward", "Policy", 3)],
    ["Wallet", "Payroll", row3("Overtime", "Included", "done", "f4a") + row3("Access", "Code required", "now", "f4l") + `<div class="btn" id="f4b">${ic("Check")}<span id="f4t">Approve</span></div>`],
    ["ShieldCheck", "HRMS compliance", `<div class="quad">${[["Leave approvals", "0"], ["Offboarding", "1"], ["FNF pending", "0"], ["Exit interviews", "1"]].map(([n, v], k) => `<div class="q${k % 2 ? " hi" : ""}" id="f5${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:${560 + (k % 3) * 450}px;top:${150 + Math.floor(k / 3) * 400}px"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  $("#pmOver").innerHTML = `<svg viewBox="0 0 520 1080" width="520" height="1080" overflow="visible"><g id="xpm" transform="translate(270,1180) scale(1.55)">${ART.person("xpmP", ART.castO("ph", "tablet"))}</g></svg>`;
}

/* ---------- main apply ---------- */
function apply(t) {
  const sh = shotAt(t);
  let [s, cx, cy] = camAt(sh, t);
  const w = sh.whip ? 1 - smoother(prog(t, sh.t0, sh.t0 + 0.28)) : 0;
  cx += (w * 150) / s;
  s *= 1 + w * 0.05;
  if (sh.mode === "tense" || sh.mode === "search") {
    cx += (noise(t * 0.16, 3) * 5) / s;
    cy += (noise(t * 0.18, 7) * 4) / s;
  }
  for (const [name, cfg] of Object.entries(SETS)) {
    const on = name === sh.set;
    show(cfg.el, on);
    if (!on) continue;
    cfg.layers.forEach((L, li) => {
      const p = cfg.p[li];
      const sl = 1 + (s - 1) * p, xl = 960 + (cx - 960) * p, yl = 540 + (cy - 540) * p;
      L.style.transform = `translate(${(960 - xl * sl).toFixed(2)}px,${(540 - yl * sl).toFixed(2)}px) scale(${sl.toFixed(4)})`;
      const insertBg = sh.set === "gate" && (cy < 400 || (sh.mode === "flash" && cx < 500)); // the clock and the notice board: the wall is the subject
      const dof = sh.blur ? sh.blur : li === 0 && !insertBg ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "gate") gate(t, mode);
  if (sh.set === "factory") factory(t);
  if (sh.set === "hroffice") hroffice(t);
  if (sh.set === "plant") plant(t);

  // lighting
  const flash = mode === "flash";
  $("#world").style.filter = flash ? "sepia(.75) saturate(.55) contrast(1.05) brightness(.95)" : mode === "cool" || mode === "search" ? "saturate(.75) brightness(.94)" : mode === "idle" ? "saturate(.55) brightness(.8)" : mode === "clean" ? "brightness(1.12) saturate(1.05)" : "none";
  const redOn = mode === "tense" ? 0.28 + 0.3 * prog(t, T.crowd, S[4]) : mode === "search" ? 0.3 : 0;
  const pulse = 0.5 + 0.5 * Math.max(0, Math.sin(t * 4.5));
  $("#red").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#redglow").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#vig").style.opacity = mode === "clean" ? 0.25 : 0.75;
  $("#cool").style.opacity = mode === "cool" || mode === "idle" ? 0.45 : 0;
  $("#cleanL").style.opacity = mode === "clean" ? (sh.panels ? 0.2 : 0.5) : 0;
  $("#dim").style.opacity = sh.dim || 0;
  $("#flash").style.opacity = clamp(Math.max(1 - Math.abs(t - T.fb) / 0.25, 1 - Math.abs(t - T.fbEnd) / 0.25, 0)).toFixed(3);
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.write0 - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the shift
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(1, Math.round(lerp(10, 1, prog(t, C[1].e, C[9].s - 0.5))));
  const late = t >= C[9].s - 0.5;
  const cd = t > C[1].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[1].s + 0.6, C[1].s + 1.1)) : 0;
  put($("#timer"), late ? `${ic("Clock")}Line 2 <b>not running</b>` : `${ic("Clock")}Line 2 starts in <b>${left} min</b>`);
  $("#timer").style.transform = `scale(${(1 + 0.02 * Math.max(0, Math.sin(t * 4.5))).toFixed(3)})`;

  // the customer's call
  show($("#calls"), !!sh.call);
  if (sh.call) {
    const u = prog(t, T.call, T.call + 0.4);
    $("#call0").style.opacity = smoother(u) * (1 - smoother(prog(t, T.callEnd, T.callEnd + 0.2)));
    $("#call0").style.transform = `translateX(${((1 - eo(u)) * 60).toFixed(1)}px) rotate(${(Math.sin(t * 30) * (t < T.call + 0.8 ? 1.2 : 0)).toFixed(2)}deg)`;
    const tk = talkOf("cust", t);
    for (let k = 0; k < 7; k++) $("#cb" + k).style.height = (8 + tk * 34 * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 + k * 1.3)))).toFixed(0) + "px";
  }
  // four records
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // the overtime slip being written
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, T.write0, T.pin))).toFixed(4)})`;
    put($("#insHand"), "4 hours".slice(0, Math.floor(7.99 * prog(t, T.write0, T.write1))));
    const pu = prog(t, T.write0, T.write1);
    $("#insPen").style.transform = `translate(${(760 + pu * 400 + (pu > 0 && pu < 1 ? Math.sin(t * 30) * 6 : 0)).toFixed(1)}px,${(420 + (pu > 0 && pu < 1 ? Math.cos(t * 24) * 6 : 0) - (pu >= 1 ? 40 : 0)).toFixed(1)}px) rotate(28deg)`;
  }
  // the turning point
  show($("#manual"), !!sh.manual, "flex");
  if (sh.manual) T.manual.forEach((tm, k) => {
    const u = prog(t, tm, tm + 0.45);
    const out = smoother(prog(t, T.synax - 0.35, T.synax));
    $("#mc" + k).style.opacity = smoother(u) * (1 - out);
    $("#mc" + k).style.transform = `translateY(${((1 - eo(u)) * 30 + out * 40).toFixed(1)}px) rotate(${((k - 1) * 3).toFixed(1)}deg)`;
  });
  const rp = prog(t, T.synax - 0.3, T.synax + 0.6);
  $("#ripple").style.opacity = rp > 0 && rp < 1 ? (1 - rp) * 0.9 : 0;
  $("#ripple").style.transform = `translate(-50%,-50%) scale(${(0.1 + rp * 3.2).toFixed(3)})`;
  const netOn = !!sh.network;
  show($("#net"), netOn);
  show($("#nodes"), netOn);
  const lg = prog(t, T.logo, T.logo + 0.7);
  $("#logo").style.opacity = netOn ? smoother(lg) : 0;
  $("#logo").style.transform = `translate(-50%,0) translateY(${((1 - eo(lg)) * 24).toFixed(1)}px) scale(${(0.92 + 0.08 * eo(lg)).toFixed(3)})`;
  if (netOn) {
    for (let k = 0; k < 6; k++) {
      const d = smoother(prog(t, T.logo + 0.4 + k * 0.15, T.logo + 1.0 + k * 0.15));
      $$("nl" + k).setAttribute("stroke-dashoffset", (1100 * (1 - d)).toFixed(0));
      $$("nd" + k).setAttribute("opacity", d >= 1 ? (0.6 + 0.4 * Math.sin(t * 4 + k)).toFixed(2) : 0);
    }
    NODES.forEach((_, k) => {
      const n = $("#no" + k);
      const u = prog(t, T.nodes + k * 0.16, T.nodes + 0.4 + k * 0.16);
      n.style.left = NPOS[k][0] + "px";
      n.style.top = NPOS[k][1] + "px";
      n.style.opacity = smoother(u);
      n.style.transform = `scale(${(0.7 + 0.3 * back(u)).toFixed(3)})`;
    });
  }
  // the solution panels
  const panOn = !!sh.panels;
  show($("#pan"), panOn);
  show($("#pmOver"), panOn);
  if (panOn) {
    const F = T.feats;
    F.forEach((tf, k) => {
      const u = prog(t, tf, tf + 0.5);
      $("#gp" + k).style.opacity = smoother(u);
      $("#gp" + k).style.transform = `translateY(${((1 - eo(u)) * 40).toFixed(1)}px) scale(${(0.94 + 0.06 * eo(u)).toFixed(3)})`;
      $("#gp" + k).classList.toggle("hot", t >= tf && t < (F[k + 1] || S[7]));
    });
    // attendance: the flagged rows light up on their words
    [["f0b", CW(12, "missing", 0, -0.1)], ["f0c", CW(12, "late", 0, -0.1)]].forEach(([id, tw]) => ($("#" + id).style.transform = `scale(${(1 + 0.12 * Math.sin(Math.PI * prog(t, tw, tw + 0.5))).toFixed(3)})`));
    // overtime: the hours count up, then the approval appears
    const c1 = smoother(prog(t, F[1] + 0.3, F[1] + 1.8));
    put($("#f1n"), (4 * c1).toFixed(1));
    $("#f1b").style.width = 100 * c1 + "%";
    $("#f1s").style.opacity = smoother(prog(t, T.otOk - 0.1, T.otOk + 0.3));
    // break pass: six of fifteen on break
    const c2 = smoother(prog(t, F[2] + 0.3, F[2] + 1.4));
    put($("#f2n"), String(Math.round(6 * c2)));
    $("#f2b").style.width = (40 * c2).toFixed(1) + "%";
    const lim = CW(12, "limit", 0, -0.1);
    $("#f2s").style.transform = `scale(${(1 + 0.1 * Math.sin(Math.PI * prog(t, lim, lim + 0.5))).toFixed(3)})`;
    // leave and holidays: each policy is ticked
    [0, 1, 2, 3].forEach((k) => {
      const u = prog(t, F[3] + 0.4 + k * 0.35, F[3] + 0.7 + k * 0.35);
      $("#f3t" + k).style.transform = `scale(${back(u).toFixed(3)})`;
      $("#f3t" + k).style.opacity = u > 0 ? 1 : 0;
    });
    // payroll: approved, then locked
    const ap = t >= T.payOk;
    put($("#f4t"), ap ? "Approved" : "Approve");
    $("#f4b").classList.toggle("on", ap);
    $("#f4b").style.transform = `scale(${(1 - 0.06 * Math.sin(Math.PI * prog(t, T.payOk - 0.1, T.payOk + 0.2))).toFixed(3)})`;
    $("#f4l").style.transform = `scale(${(1 + 0.12 * Math.sin(Math.PI * prog(t, T.lock, T.lock + 0.5))).toFixed(3)})`;
    // compliance: the pending items pulse on "pending"
    const pe = CW(12, "pending", 0, -0.2);
    [1, 3].forEach((k) => ($("#f5" + k).style.transform = `scale(${(1 + 0.08 * Math.sin(Math.PI * prog(t, pe, pe + 0.6))).toFixed(3)})`));
    const pu = smoother(prog(t, S[6], S[6] + 0.6));
    $("#pmOver").style.opacity = pu;
    $("#pmOver").style.transform = `translateX(${((1 - pu) * -60).toFixed(1)}px)`;
    arm("xpmP", 1, t >= T.payOk - 0.4 && t < T.payOk + 0.5 ? -45 : -25);
    arm("xpmP", -1, 25);
    face("xpmP", t, { smile: 1, look: 0.8 });
    head("xpmP", 0, -4);
  }
  // end card
  const ec = sh.endcard ? smoother(prog(t, S[8], S[8] + 0.7)) : 0;
  $("#end").style.opacity = ec;
  const e1 = prog(t, CW(16, "Start", 0, -0.3), CW(16, "Start", 0, 0.4)), e2 = prog(t, CW(16, "Every", 0, -0.4), CW(16, "Every", 0, 0.3));
  $("#endLogo").style.opacity = smoother(prog(t, S[8] + 0.2, S[8] + 0.9));
  $("#endT").style.opacity = smoother(e1);
  $("#endT").style.transform = `translateY(${((1 - eo(e1)) * 20).toFixed(1)}px)`;
  $("#endS").style.opacity = smoother(e2);
  $("#endS").style.transform = `translateY(${((1 - eo(e2)) * 16).toFixed(1)}px)`;
  $("#fade0").style.opacity = 1 - smoother(prog(t, 0, 0.5));
  $("#fadeEnd").style.opacity = smoother(prog(t, TOTAL - 0.6, TOTAL));
}

/* ---------- sound cues ---------- */
function cues() {
  sfx(0.3, "crowd", 0.3);
  sfx(T.crowd, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(4.2, "clockt", 0.35);
  sfx(5.4, "hit", 0.35);
  sfx(T.walkie, "squelch", 0.3);
  sfx(C[1].e + 0.05, "squelch", 0.25);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2], "hum", 0.2);
  [C[5].s, C[6].s].forEach((x) => sfx(x + 0.4, "paper", 0.2));
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.1, "crowd", 0.32);
  sfx(T.siren, "siren", 0.3);
  sfx(C[9].s - 0.35, "squelch", 0.25);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.write0, "scribble", 0.3);
  [0, 1, 2, 3].forEach((k) => sfx(T.pin + k * 0.45, "tink", 0.22));
  sfx(T.reg + 0.3, "scribble", 0.25);
  sfx(T.friend - 0.2, "scribble", 0.25);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.otOk, "okbeep", 0.22);
  sfx(T.payOk, "okbeep", 0.26);
  sfx(T.lock, "beep", 0.2);
  [0.8, 3.6].forEach((x) => sfx(S[7] + x, "okbeep", 0.14));
  sfx(T.go + 0.2, "motordown", 0.0);
  sfx(T.go + 0.3, "hum", 0.22);
  sfx(S[8], "logo", 0.45);
  sfx(CW(16, "Synax", 0, -0.1), "endchime", 0.4);
}

async function boot() {
  try {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
    buildSets();
    buildOverlays();
    layoutNodes();
    cues();
    window.__apply = apply;
    window.__total = TOTAL;
    window.__starts = S;
    window.__T = T;
    window.__C = C;
    window.__shots = SHOTS.map((s) => [s.t0, s.set, s.mode, s.tag || "", !!s.insert]);
    window.__meta = {
      total: TOTAL, clips: C.map((c) => c.file), sfx: SFX.sort((a, b) => a[0] - b[0]),
      music: { tension: [0, T.synax - 0.4], resolve: [T.synax - 0.4, TOTAL], swell: [S[1], T.synax] }, scenes: S, cuts: SHOTS.map((s) => s.t0),
    };
    window.__ready = true;
    apply(0);
  } catch (e) {
    window.__err = e.stack || String(e);
  }
}
boot();
