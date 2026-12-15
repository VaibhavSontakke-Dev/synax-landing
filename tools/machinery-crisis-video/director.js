/* Industrial Machinery film, "Four Versions of One Pump" (Watch overview on the Industrial Machinery & Equipment page). A
   town's pumping station has lost a pump and its reservoir is falling; our new pump must be on the truck by ten tonight,
   but the impeller (bored to 48) jams on the shaft (50). The shaft changed in one spreadsheet only, two jobs are written on
   the boring mill, the mill has been down since four and nobody told the office, and accounts is typing the parts again.
   With Synax: the part master with its BOM and routing, the route card released against that BOM, machine scheduling, live
   counts, alarms and downtime, inspection, and the GST invoice with the Tally bridge.
   Sets of its own: the pumping station, the pump assembly bay, the heavy machine shop.
   Scenes: 0 the jam, 1 the station calls, 2 four versions, 3 seven o'clock, 4 the root cause (flashback), 5 the turning
   point, 6 Synax, 7 the same evening, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  alert: 2.4, jam: 1.7, call: S[1] + 0.15, callEnd: C[2].e + 0.15,
  recs: [CW(8, "Design", 0, -0.1), CW(8, "planning", 0, -0.1), CW(8, "machine", 0, -0.1), CW(8, "accounts", 0, -0.1)],
  fb: S[4] + 0.05, changed: CW(10, "changed", 0, 0), jobs: CW(10, "Two", 0, -0.4), stop: CW(10, "machine", 1, -0.4), typed: CW(10, "And", 1, -0.4), fbEnd: S[5],
  manual: [CW(11, "work", 0, -0.2), CW(11, "looking", 0, -0.1), CW(11, "pump", 0, -0.2)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "part", 0, -0.2),
  feats: [CW(12, "Every", 0, -0.15), CW(12, "route", 0, -0.3), CW(12, "Jobs", 0, -0.15), CW(12, "Machines", 0, -0.15), CW(12, "Inspection", 0, -0.15), CW(12, "GST", 0, -0.4)],
  go: CW(14, "Let", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { pumphouse: { p: [0.75, 0.95, 1] }, assembly: { p: [0.8, 0.95, 1] }, shop: { p: [0.8, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("pumphouse", 2, "hstn", "stn", 860, 1010, 1.0, "clipboard");
addPerson("assembly", 2, "yw", "w1", 610, 1000, 0.95);
addPerson("assembly", 2, "yasm", "asm", 1150, 1010, 1.0);
addPerson("assembly", 2, "yph", "ph", 1480, 1040, 1.05);
addPerson("assembly", 2, "yact", "act", 1790, 1010, 1.0, "laptop");
addPerson("shop", 2, "qdsg", "dsg", 400, 1010, 1.0, "tablet");
addPerson("shop", 2, "qpln", "pln", 930, 1010, 1.0);
addPerson("shop", 2, "qmcn", "mcn", 1220, 1010, 1.0);
const HEADPROP = {
  phone: `<g transform="translate(46,0) rotate(-8)"><rect x="-10" y="-30" width="20" height="56" rx="6" fill="#1e293b"/><rect x="-7" y="-25" width="14" height="44" rx="3" fill="#60a5fa"/></g>`,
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
      const inner = set[ln]() + ppl;
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["yphP", "phone"], ["hstnP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- shared motion ---------- */
const couple = (id, t, on) => setA($$(id).lastElementChild, "y", (on ? ((t * 260) % 48) - 28 : -4).toFixed(1));
function person(id, who, t, x, y, s, look, clean, k, o = {}) {
  const pid = id + "P", sp = speaking(who, t);
  if (!o.right) arm(pid, 1, sp ? -62 + Math.sin(t * 5 + k) * 20 : -24 + Math.sin(t * 1.3 + k) * 4);
  if (!o.left) arm(pid, -1, sp ? 40 - Math.sin(t * 4 + k) * 12 : 23);
  face(pid, t, { talk: talkOf(who, t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look });
  head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 1.1 + k) * 1.5);
  place(id, x, y + bobY(t, k), s);
}

/* ---------- the town's pumping station ---------- */
function pumphouse(t, mode) {
  const clean = mode === "clean";
  const lvl = clean ? lerp(26, 64, prog(t, C[14].e, S[8])) : lerp(31, 24, prog(t, 0, C[9].s));
  put($$("hLvl"), Math.round(lvl) + "%");
  put($$("hLvlS"), clean ? "Rising" : "Falling");
  setA($$("hLvl"), "fill", clean ? "#4ade80" : "#f87171");
  setA($$("hLvlS"), "fill", clean ? "#bbf7d0" : "#fecaca");
  const hgt = lvl * 1.98 + Math.sin(t * 3) * 2;
  setA($$("hWater"), "y", (246 - hgt).toFixed(1));
  setA($$("hWater"), "height", hgt.toFixed(1));
  setA($$("hP1"), "transform", `translate(${(285 + Math.sin(t * 50) * 0.8).toFixed(2)},822)`);
  couple("hC1", t, true);
  couple("hC3", t, true);
  setA($$("hOld"), "opacity", clean ? 0 : 1);
  setA($$("hNew"), "opacity", clean ? 1 : 0);
  setA($$("hLeak"), "opacity", clean ? 0 : 1);
  for (let i = 0; i < 4; i++) setA($$("hD" + i), "cy", (740 + ((t * 170 + i * 37) % 90)).toFixed(1));
  put($$("hP2T"), clean ? "PUMP 2 · RUNNING" : "PUMP 2 · FAILED");
  setA($$("hP2T"), "fill", clean ? "#4ade80" : "#f87171");
  const on = Math.sin(t * 7) > 0 ? 1 : 0.25;
  setA($$("hLamp"), "fill", clean ? "#22c55e" : "#ef4444");
  setA($$("hLamp"), "opacity", clean ? 1 : on);
  setA($$("hLampG"), "opacity", clean ? 0 : (on * 0.3).toFixed(2));
  const sp = speaking("cust", t);
  holdToHead("hstnP", sp);
  person("hstn", "cust", t, 860, 1010, 1.0, 0.6, clean, 2, { right: sp });
}

/* ---------- the pump assembly bay ---------- */
function assembly(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  // the crane lowers the impeller: it stops on the end of the shaft, and with Synax it goes down to its seat
  const JAM = 372, SEAT = 604;
  let y = JAM;
  if (clean) y = lerp(JAM, SEAT, smoother(prog(t, T.synax + 0.4, T.synax + 2.6)));
  else {
    const u = (t - 4.0) / 0.45; // it hits the shaft as the close-up opens
    y = u < 0 ? JAM - 60 : u < 1 ? lerp(JAM - 60, JAM, u * u) : JAM - 10 * Math.abs(Math.sin((u - 1) * 4)) * Math.exp(-(u - 1) * 0.9);
  }
  const sway = clean && y > SEAT - 2 ? 0 : Math.sin(t * 1.6) * (clean ? 0.6 : 1.6);
  setA($$("yImp"), "transform", `translate(860,${y.toFixed(1)}) rotate(${sway.toFixed(2)} 0 -140)`);
  setA($$("yRopeL"), "height", Math.max(4, y - 138 - 190).toFixed(1));
  setA($$("yJam"), "opacity", clean || (t < 4.4) ? 0 : (0.55 + 0.45 * Math.sin(t * 8)).toFixed(2));
  put($$("yDimI"), clean ? "BORE Ø50" : "BORE Ø48");
  setA($$("yDimI"), "fill", clean ? "#4ade80" : "#fca5a5");
  setA($$("yEmpty"), "opacity", clean ? 0 : 1);
  setA($$("yPump"), "opacity", clean ? 1 : 0);
  couple("yC", t, clean);
  put($$("ySkid"), clean ? "READY · 22:00" : "TOWN WATER · 22:00");
  // the truck pulls away on the plant head's word
  const go = clean ? smoother(prog(t, T.go + 0.3, T.go + 2.6)) : 0;
  const k = 1 - 0.45 * go;
  setA($$("yTruck"), "transform", `translate(${(210 * (1 - k)).toFixed(1)},${(526 * (1 - k) - go * 40 + (go > 0 ? 0 : Math.sin(t * 40) * 0.7)).toFixed(1)}) scale(${k.toFixed(3)})`);
  arm("ywP", 1, -128 + Math.sin(t * 2.1) * 8);
  arm("ywP", -1, 22);
  face("ywP", t, { mood: clean ? 0 : 0.7, smile: clean ? 1 : 0, look: 0.9 });
  head("ywP", 0, -6);
  place("yw", 610, 1000 + bobY(t, 5), 0.95);
  person("yasm", "asm", t, 1150, 1010, 1.0, 0.6, clean, 1);
  show($$("yph"), !flash, "inline");
  const onPhone = t >= T.call + 0.5 && t < C[3].s + 0.1;
  holdToHead("yphP", onPhone);
  person("yph", "ph", t, 1480, 1040, 1.05, -0.5, clean, 6, { right: onPhone });
  if (clean && t > T.go - 0.2 && t < T.go + 2.4) arm("yphP", 1, -118 + Math.sin(t * 6) * 10); // waves the truck out
  const sa = speaking("acct", t), typing = flash || sa;
  person("yact", "acct", t, 1790, 1010, 1.0, -0.6, clean, 3, { right: typing, left: typing });
  if (typing) {
    arm("yactP", 1, 28 + Math.sin(t * 19) * 5);
    arm("yactP", -1, -28 + Math.sin(t * 23) * 5);
  }
}

/* ---------- the heavy machine shop ---------- */
function shop(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const was = flash && t < T.changed;
  put($$("qS0"), was ? "Ø48" : "Ø50");
  put($$("qS1"), clean ? "Ø50" : "Ø48");
  setA($$("qS0"), "fill", clean || flash ? "#15803d" : "#b91c1c");
  setA($$("qS1"), "fill", clean ? "#15803d" : "#b91c1c");
  setA($$("qClash"), "opacity", clean ? 0 : flash ? smoother(prog(t, T.jobs + 0.6, T.jobs + 1.2)).toFixed(2) : 1);
  setA($$("qPlan"), "opacity", clean ? 1 : 0);
  // the boring mill runs, then stops in the flashback; in the crisis it has been down since four
  const run = clean || (flash && t < T.stop + 0.9);
  setA($$("qHead"), "transform", `translate(${(run ? -18 + Math.sin(t * 0.9) * 22 : 12).toFixed(1)},0)`);
  setA($$("qSpin").lastElementChild, "y", (run ? 486 + Math.sin(t * 34) * 8 : 486).toFixed(1));
  for (let i = 0; i < 5; i++) {
    const u = (t * 1.6 + i * 0.2) % 1;
    setA($$("qC" + i), "opacity", run ? (1 - u).toFixed(2) : 0);
    setA($$("qC" + i), "transform", `translate(${(-u * (30 + i * 9)).toFixed(1)},${(u * u * 150 - u * 30).toFixed(1)})`);
  }
  const blink = Math.sin(t * 8) > 0 ? 1 : 0.3;
  setA($$("qR"), "fill", run ? "#7f1d1d" : "#ef4444");
  setA($$("qR"), "opacity", run ? 1 : blink);
  setA($$("qRG"), "opacity", run ? 0 : (blink * 0.3).toFixed(2));
  setA($$("qG"), "fill", run ? "#22c55e" : "#14532d");
  put($$("qSt"), run ? "RUNNING" : "STOPPED");
  setA($$("qSt"), "fill", run ? "#4ade80" : "#f87171");
  put($$("qStS"), run ? "Job 18" : flash ? "16:00" : "since 16:00");
  person("qdsg", "des", t, 400, 1010, 1.0, 0.5, clean, 1);
  person("qpln", "plan", t, 930, 1010, 1.0, -0.4, clean, 2);
  person("qmcn", "mach", t, 1220, 1010, 1.0, 0.5, clean, 4);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the station without its pump, and the jam
shot(0, "pumphouse", "tense", [key(0, 1.0, 960, 540), key(2.4, 1.1, 1020, 540)]);
shot(2.4, "pumphouse", "tense", [key(2.4, 1.8, 1360, 700), key(4.0, 1.95, 1370, 696)], { whip: 1 });
shot(4.0, "assembly", "tense", [key(4.0, 1.8, 930, 440), key(5.4, 1.95, 930, 436)], { whip: 1 });
shot(5.4, "assembly", "tense", [key(5.4, 1.8, 1150, 640), key(C[1].s - 0.15, 2.0, 1152, 630)], { whip: 1, tag: "Assembly Lead" });
shot(C[1].s - 0.15, "assembly", "tense", [key(C[1].s - 0.15, 1.5, 1010, 530), key(S[1], 1.6, 1014, 526)], { whip: 1 });
// 1: the station engineer calls, the plant head answers
shot(S[1], "assembly", "cool", [key(S[1], 1.7, 1440, 640), key(C[2].s + 0.4, 1.8, 1446, 636)], { whip: 1, call: 1 });
shot(C[2].s + 0.4, "pumphouse", "cool", [key(C[2].s + 0.4, 1.45, 960, 570), key(C[3].s - 0.15, 1.6, 950, 566)], { whip: 1, tag: "Station Engineer" });
shot(C[3].s - 0.15, "assembly", "cool", [key(C[3].s - 0.15, 2.1, 1485, 640), key(S[2], 2.35, 1485, 628)], { whip: 1, tag: "Plant Head" });
// 2: four versions
shot(S[2], "shop", "cool", [key(S[2], 1.5, 200, 510), key(C[5].s - 0.2, 1.56, 200, 506)], { whip: 1, tag: "Design Engineer" });
shot(C[5].s - 0.2, "shop", "cool", [key(C[5].s - 0.2, 1.6, 940, 520), key(C[6].s - 0.2, 1.7, 940, 516)], { whip: 1, tag: "Production Planner" });
shot(C[6].s - 0.2, "shop", "cool", [key(C[6].s - 0.2, 1.32, 1440, 470), key(C[7].s - 0.2, 1.38, 1440, 470)], { whip: 1, tag: "Machinist" });
shot(C[7].s - 0.2, "assembly", "cool", [key(C[7].s - 0.2, 1.7, 1720, 620), key(C[8].s - 0.15, 1.85, 1724, 616)], { whip: 1, tag: "Accounts" });
shot(C[8].s - 0.15, "assembly", "cool", [key(C[8].s - 0.15, 1.0, 960, 540), key(CW(8, "And", 0, -0.1), 1.05, 960, 540)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "assembly", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 1482, 640), key(S[3], 2.4, 1482, 625)]);
// 3: seven o'clock
shot(S[3], "pumphouse", "search", [key(S[3], 1.25, 1080, 450), key(C[9].s - 0.1, 1.45, 1120, 420)], { whip: 1 });
shot(C[9].s - 0.1, "assembly", "tense", [key(C[9].s - 0.1, 1.8, 1150, 640), key(S[4], 2.0, 1152, 630)], { whip: 1 });
// 4: the root cause (flashback, last month)
shot(S[4], "shop", "flash", [key(S[4], 1.5, 400, 440), key(T.jobs, 1.75, 380, 400)]);
shot(T.jobs, "shop", "flash", [key(T.jobs, 1.6, 950, 420), key(T.stop, 1.8, 950, 400)]);
shot(T.stop, "shop", "flash", [key(T.stop, 1.5, 1540, 460), key(T.typed, 1.7, 1550, 440)]);
shot(T.typed, "assembly", "flash", [key(T.typed, 1.7, 1740, 660), key(S[5], 1.9, 1760, 680)]);
// 5: the turning point
shot(S[5], "assembly", "idle", [key(S[5], 1.05, 960, 540), key(T.synax, 1.12, 960, 540)], { manual: 1 });
shot(T.synax, "assembly", "clean", [key(T.synax, 1.0, 960, 540), key(S[6], 1.06, 960, 530)], { network: 1 });
// 6: Synax (the plant head in front, the machine shop out of focus)
shot(S[6], "shop", "clean", [key(S[6], 1.08, 1000, 540), key(S[7], 1.18, 1100, 540)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same evening, under control
shot(S[7], "shop", "clean", [key(S[7], 1.25, 1400, 540), key(C[13].s - 0.15, 1.35, 1440, 540)]);
shot(C[13].s - 0.15, "assembly", "clean", [key(C[13].s - 0.15, 1.35, 900, 560), key(C[14].s - 0.15, 1.5, 970, 560)]);
shot(C[14].s - 0.15, "assembly", "clean", [key(C[14].s - 0.15, 1.5, 1560, 600), key(C[14].e + 0.5, 1.6, 1580, 600)]);
shot(C[14].e + 0.5, "pumphouse", "clean", [key(C[14].e + 0.5, 1.2, 1160, 540), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "pumphouse", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["Ruler", "Design", "Ø50"], ["CalendarDays", "Planning", "Two jobs"], ["Cog", "Machine shop", "Stopped"], ["Receipt", "Accounts", "Retyping"]];
const NODES = [["Boxes", "Part master"], ["Route", "BOM & routing"], ["ClipboardList", "Route card"], ["CalendarDays", "Machine schedule"], ["Activity", "Counts & downtime"], ["SearchCheck", "Inspection"], ["Receipt", "GST invoice & Tally"]];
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
const row3 = (name, st, c, id = "") => `<div class="prow"${id ? ` id="${id}"` : ""}><span>${name}</span><i class="st ${c}">${st}</i></div>`;
const rrow = (p, name, val, k) => `<div class="rrow" id="${p}r${k}"><span class="tk" id="${p}t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Station engineer</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["Sheet", "Two spreadsheets"], ["CalendarX", "Whiteboard plan"], ["FileText", "Retyped invoice"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[860, 600], [300, 740], [1130, 440], [1650, 520], [185, 290], [1480, 640]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  // the machine schedule: one row per machine, each job in its own slot
  const gantt = [["Lathe", [[0, 46, "#60a5fa"]]], ["Boring", [[0, 46, "#f87171"], [50, 46, "#fb923c"]]], ["Drill", [[34, 48, "#4ade80"]]]];
  const load = gantt.map(([n, bars], r) => `<div style="display:flex;align-items:center;gap:16px;margin-top:24px;font-size:22px;font-weight:700;color:#334155"><span style="width:84px">${n}</span><div style="position:relative;flex:1;height:44px;border-radius:10px;background:#e8eef7;overflow:hidden">${bars.map(([x, , c], b) => `<i id="g${r}${b}" style="position:absolute;left:${x}%;top:6px;height:32px;width:0;border-radius:7px;background:${c}"></i>`).join("")}</div></div>`).join("");
  const P = [
    ["Boxes", "Part master & BOM", row3("Shaft", "Ø50", "done", "f0a") + row3("Impeller bore", "Ø50", "done", "f0b") + row3("Routing", "6 operations", "now", "f0c")],
    ["ClipboardList", "Route card", rrow("f1", "Released on BOM", "Yes", 0) + rrow("f1", "Design", "Same part", 1) + rrow("f1", "Shop", "Same part", 2)],
    ["CalendarDays", "Machine schedule", load],
    ["Activity", "Live machines", `<div class="big"><b id="f3n">0</b><span>/ 12 confirmed</span></div><div class="mbar"><i id="f3b"></i></div>${row3("Boring mill", "Running", "done", "f3s")}`],
    ["SearchCheck", "Inspection", rrow("f4", "Bore Ø50", "Pass", 0) + rrow("f4", "Fit on shaft", "Pass", 1) + rrow("f4", "Ready to pack", "Yes", 2)],
    ["Receipt", "Invoice & accounts", rrow("f5", "GST invoice", "Raised", 0) + rrow("f5", "Route card", "Linked", 1) + rrow("f5", "Tally bridge", "Sent", 2)],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:${560 + (k % 3) * 450}px;top:${150 + Math.floor(k / 3) * 400}px"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  $("#pmOver").innerHTML = `<svg viewBox="0 0 520 1080" width="520" height="1080" overflow="visible"><g id="xpm" transform="translate(270,1180) scale(1.55)">${ART.person("xpmP", ART.castO("ph", "tablet"))}</g></svg>`;
}
let __t = 0;
const pulse1 = (id, tw, k = 0.1) => ($("#" + id).style.transform = `scale(${(1 + k * Math.sin(Math.PI * prog(__t, tw, tw + 0.5))).toFixed(3)})`);
const ticks = (p, times) => times.forEach((tw, k) => {
  const u = prog(__t, tw, tw + 0.3);
  $("#" + p + "t" + k).style.transform = `scale(${back(u).toFixed(3)})`;
  $("#" + p + "t" + k).style.opacity = u > 0 ? 1 : 0;
});
const fmtLeft = (m) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;

/* ---------- main apply ---------- */
function apply(t) {
  __t = t;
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
      const wallShot = cy < 420; // a board close-up: the wall is the subject
      const dof = sh.blur ? sh.blur : li === 0 && !wallShot ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "pumphouse") pumphouse(t, mode);
  if (sh.set === "assembly") assembly(t, mode);
  if (sh.set === "shop") shop(t, mode);

  // lighting
  const flash = mode === "flash";
  $("#world").style.filter = flash ? "sepia(.75) saturate(.55) contrast(1.05) brightness(.95)" : mode === "cool" || mode === "search" ? "saturate(.75) brightness(.94)" : mode === "idle" ? "saturate(.55) brightness(.8)" : mode === "clean" ? "brightness(1.12) saturate(1.05)" : "none";
  const redOn = mode === "tense" ? 0.28 + 0.3 * prog(t, T.alert, S[4]) : mode === "search" ? 0.3 : 0;
  const pulse = 0.5 + 0.5 * Math.max(0, Math.sin(t * 4.5));
  $("#red").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#redglow").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#vig").style.opacity = mode === "clean" ? 0.25 : 0.75;
  $("#cool").style.opacity = mode === "cool" || mode === "idle" ? 0.45 : 0;
  $("#cleanL").style.opacity = mode === "clean" ? (sh.panels ? 0.2 : 0.5) : 0;
  $("#dim").style.opacity = sh.dim || 0;
  $("#flash").style.opacity = clamp(Math.max(1 - Math.abs(t - T.fb) / 0.25, 1 - Math.abs(t - T.fbEnd) / 0.25, 0)).toFixed(3);
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.jobs - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the trucks
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(180, Math.round(lerp(270, 180, prog(t, T.callEnd, C[9].s - 0.3)) / 5) * 5);
  const cd = t > T.callEnd && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, T.callEnd, T.callEnd + 0.5)) : 0;
  put($("#timer"), `${ic("Clock")}Truck leaves 22:00 · <b>${fmtLeft(left)}</b>`);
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
    pulse1("f0a", CW(12, "master", 0, -0.1), 0.12);
    pulse1("f0b", CW(12, "BOM", 0, -0.1), 0.12);
    pulse1("f0c", CW(12, "routing", 0, -0.1), 0.12);
    ticks("f1", [CW(12, "released", 0, 0), CW(12, "design", 0, 0), CW(12, "shop", 0, 0)]);
    {
      const w = [[46], [46, 46], [48]], g0 = CW(12, "scheduled", 0, 0);
      w.forEach((row, r) => row.forEach((v, b) => ($("#g" + r + b).style.width = (v * eo(prog(t, g0 + r * 0.5 + b * 0.5, g0 + 0.7 + r * 0.5 + b * 0.5))).toFixed(1) + "%")));
    }
    const c1 = smoother(prog(t, F[3] + 0.4, CW(12, "confirms", 0, 0.3)));
    put($("#f3n"), String(Math.round(12 * c1)));
    $("#f3b").style.width = (100 * c1).toFixed(1) + "%";
    pulse1("f3s", CW(12, "downtime", 0, -0.1), 0.12);
    ticks("f4", [CW(12, "Inspection", 0, 0.3), CW(12, "recorded", 0, 0), CW(12, "packed", 0, 0)]);
    ticks("f5", [CW(12, "GST", 0, 0.1), CW(12, "route", 1, 0), CW(12, "Tally", 0, 0)]);
    const pu = smoother(prog(t, S[6], S[6] + 0.6));
    $("#pmOver").style.opacity = pu;
    $("#pmOver").style.transform = `translateX(${((1 - pu) * -60).toFixed(1)}px)`;
    arm("xpmP", 1, -25);
    arm("xpmP", -1, 25);
    face("xpmP", t, { smile: 1, look: 0.8 });
    head("xpmP", 0, -4);
  }
  // end card
  const ec = sh.endcard ? smoother(prog(t, S[8], S[8] + 0.7)) : 0;
  $("#end").style.opacity = ec;
  const e1 = prog(t, CW(16, "Start", 0, -0.3), CW(16, "Start", 0, 0.4)), e2 = prog(t, CW(16, "From", 2, -0.4), CW(16, "From", 2, 0.3));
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
  sfx(0.2, "motordown", 0.25);
  sfx(T.alert, "alarm", 0.12);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(2.4, "hit", 0.3);
  sfx(4.42, "clank", 0.5);
  sfx(4.85, "clank2", 0.25);
  sfx(5.4, "hit", 0.3);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(C[4].s + 0.3, "keys", 0.18);
  sfx(C[5].s + 0.4, "scribble", 0.18);
  sfx(C[6].s, "error", 0.18);
  sfx(C[7].s + 2.6, "keys", 0.2);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.changed, "keys", 0.2);
  sfx(T.jobs + 0.6, "scribble", 0.3);
  sfx(T.stop + 0.9, "spindown", 0.35);
  sfx(T.stop + 1.0, "error", 0.2);
  sfx(T.typed + 0.3, "keys", 0.24);
  sfx(T.typed + 1.1, "keys", 0.24);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  sfx(T.synax + 2.4, "clank2", 0.22);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(CW(12, "packed", 0, 0), "okbeep", 0.2);
  sfx(CW(12, "Tally", 0, 0), "okbeep", 0.22);
  sfx(T.go + 0.2, "truck", 0.3);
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
