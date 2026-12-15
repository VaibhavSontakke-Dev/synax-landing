/* Shop Floor film, "The Hidden Hours" (Watch overview on the Shop Floor & Machine Monitoring page). The customer wants
   2,000 flanges by Friday and the order must be confirmed by five; the load chart is full and the shift report says every
   machine ran. But the hours went somewhere: a machine waited for material, a coolant alarm stopped another again and again,
   a setup took the morning. Sets of its own: a production bay with five CNC machines and a wall board, and the planning room
   with a magnetic load chart.
   Scenes: 0 the load chart is full, 1 the customer calls, 2 four answers, 3 one hour left, 4 the root cause (flashback), 5 the
   turning point, 6 Synax Shop Floor, 7 the same afternoon, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  alert: 2.6, call: S[1] + 0.15, callEnd: C[2].e + 0.15,
  recs: [0, 1, 2, 3].map((k) => C[8].s + 0.1 + k * 0.4),
  fb: S[4] + 0.05, sheets: CW(10, "sheets", 0, -0.5), write1: CW(10, "running", 0, 0.5), mat: CW(10, "machine", 0, -0.3), alarm: CW(10, "coolant", 0, -0.3), setup: CW(10, "setup", 0, -0.3), nobody: CW(10, "nobody", 0, -0.3), fbEnd: S[5],
  manual: [CW(11, "capacity", 0, -0.1), CW(11, "missing", 0, -0.2), CW(11, "hidden", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Live", 0, -0.15), CW(12, "Every", 0, -0.15), CW(12, "OEE", 0, -0.6), CW(12, "Operators", 0, -0.15), CW(12, "load", 0, -0.4), CW(12, "maintenance", 0, -0.5)],
  go: CW(14, "Confirm", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { planning: { p: [0.85, 1, 1] }, line: { p: [0.7, 0.9, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("planning", 2, "gsv", "sv", 270, 1000, 1.0, "clipboard");
addPerson("planning", 2, "gop", "op", 590, 1000, 1.0);
addPerson("planning", 2, "gph", "ph", 960, 1060, 1.12);
addPerson("planning", 2, "gme", "me", 1330, 1000, 1.0);
addPerson("planning", 2, "gpl", "pl", 1650, 1000, 1.0, "tablet");
addPerson("line", 2, "lop", "op", 620, 1010, 1.0);
addPerson("line", 2, "lsv", "sv", 1000, 1020, 1.0, "clipboard");
addPerson("line", 2, "lme", "me", 1560, 1010, 1.0);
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
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${ppl + set[ln]()}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["gphP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- the machine row ---------- */
const STATE = { RUN: ["#22c55e", "RUN", "#86efac"], WAIT: ["#facc15", "WAIT", "#fde047"], SETUP: ["#3b82f6", "SETUP", "#93c5fd"], ALARM: ["#ef4444", "ALARM", "#fca5a5"] };
function line(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const states = clean ? ["RUN", "RUN", "RUN", "RUN", "RUN"] : flash ? ["RUN", "WAIT", "SETUP", "RUN", "ALARM"] : ["RUN", "WAIT", "RUN", "RUN", "RUN"];
  states.forEach((st, k) => {
    const [c, label, tc] = STATE[st];
    const blink = st === "ALARM" ? (Math.sin(t * 9) > 0 ? 1 : 0.25) : 1;
    setA($$("mL" + k), "fill", c);
    setA($$("mL" + k), "opacity", blink);
    setA($$("mG" + k), "fill", c);
    setA($$("mG" + k), "opacity", (0.18 * blink).toFixed(2));
    put($$("mS" + k), `<text x="245" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#94a3b8" font-family="Inter,sans-serif">STATUS</text><text x="245" y="134" text-anchor="middle" font-size="17" font-weight="800" fill="${tc}" font-family="Inter,sans-serif">${label}</text>`);
  });
  show($$("mWait"), !clean, "inline");
  setA($$("lWB"), "opacity", clean ? 0 : 1);
  const tv = clean ? smoother(prog(t, T.synax, T.synax + 0.8)) : 0;
  setA($$("lTV"), "opacity", clean && t < T.synax ? 1 : tv.toFixed(3));
  [84, 81, 79, 86, 77].forEach((o, k) => put($$("lTo" + k), `OEE ${o}%`));
  // the operator at M-2, the supervisor in the aisle, maintenance at M-5
  const so = speaking("op", t);
  arm("lopP", 1, so ? -70 + Math.sin(t * 5) * 18 : flash && t >= T.mat && t < T.alarm ? -150 : -30);
  arm("lopP", -1, 25);
  face("lopP", t, { talk: talkOf("op", t), mood: clean ? 0 : flash ? 0.4 : 0.75, smile: clean ? 1 : 0, look: -0.4 });
  head("lopP", 0, so ? Math.sin(t * 4) * 3 : 0);
  place("lop", 620, 1010 + bobY(t, 1), 1.0);
  const ss = speaking("sv", t);
  arm("lsvP", 1, ss ? -50 + Math.sin(t * 6) * 18 : -25);
  arm("lsvP", -1, 24);
  face("lsvP", t, { talk: talkOf("sv", t), mood: clean ? 0 : 0.7, smile: clean ? 1 : 0, look: 0.3 });
  head("lsvP", 0, ss ? Math.sin(t * 4) * 3 : 0);
  place("lsv", 1000, 1020 + bobY(t, 2), 1.0);
  const sm = speaking("me", t);
  arm("lmeP", 1, sm ? -95 + Math.sin(t * 5) * 16 : flash && t >= T.alarm && t < T.setup ? -140 + Math.sin(t * 8) * 10 : -55);
  arm("lmeP", -1, 20);
  face("lmeP", t, { talk: talkOf("me", t), mood: clean ? 0 : 0.7, smile: clean ? 1 : 0, look: 0.6 });
  head("lmeP", 0, sm ? Math.sin(t * 4) * 3 : 0);
  place("lme", 1560, 1010 + bobY(t, 3), 1.0);
}

/* ---------- the planning room ---------- */
const FREE = ["1_2", "2_1", "4_3", "1_4", "3_2", "0_3"];
function planning(t, mode) {
  const clean = mode === "clean";
  const alone = t < S[2] || clean;
  setA($$("gClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  // the load chart: full before Synax; with the machines' real hours, free slots appear
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 6; c++) {
      const free = clean && FREE.includes(`${r}_${c}`);
      setA($$(`pm${r}_${c}`), "fill", free ? "#dcfce7" : ["#2563eb", "#0f766e", "#b45309", "#7c3aed", "#475569"][(r + c) % 5]);
      setA($$(`pt${r}_${c}`), "fill", free ? "#15803d" : "#fff");
      put($$(`pt${r}_${c}`), free ? "FREE" : `JOB ${410 + r * 6 + c}`);
    }
  put($$("pFull"), clean ? "14 h FREE" : "FULL");
  setA($$("pFull"), "fill", clean ? "#15803d" : "#b91c1c");
  [["gsv", "sv", 270, 0], ["gop", "op", 590, 1], ["gme", "me", 1330, 2]].forEach(([id, who, x, k]) => {
    show($$(id), !alone, "inline");
    if (alone) return;
    const pid = id + "P", sp = speaking(who, t);
    arm(pid, 1, sp ? -40 + Math.sin(t * 5 + k) * 16 : -22 + Math.sin(t * 1.6 + k) * 5);
    arm(pid, -1, sp ? 38 - Math.sin(t * 5 + k) * 12 : 22);
    face(pid, t, { talk: talkOf(who, t), mood: 0.8, look: x < 960 ? 0.8 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 0.8 + k) * 2);
    place(id, x, 1000 + bobY(t, k), 1.0);
  });
  {
    const sp = speaking("plnr", t);
    arm("gplP", 1, sp ? -45 + Math.sin(t * 5) * 16 : -25);
    arm("gplP", -1, 25);
    face("gplP", t, { talk: talkOf("plnr", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: -0.8, shock: !clean && t > 4.2 && t < 5.4 ? 0.4 : 0 });
    head("gplP", 0, sp ? Math.sin(t * 4) * 3 : 0);
    place("gpl", 1650, 1000 + bobY(t, 4), 1.0);
  }
  const pid = "gphP", sp = speaking("ph", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, clean && sp ? lerp(-25, -120, smoother(prog(t, C[14].s, C[14].s + 0.4))) : sp ? -70 + Math.sin(t * 5) * 22 : -15);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("ph", t), mood: clean ? 0 : 0.9, smile: clean ? 1 : 0, shock: speaking("cust", t) ? 0.45 : 0, look: Math.sin(t * 0.9) * 0.7 });
  head(pid, Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("gph", 960, 1060 + bobY(t, 6), 1.12);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the planning room, the load chart is full
shot(0, "planning", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 980, 560)]);
shot(2.4, "planning", "tense", [key(2.4, 1.7, 1060, 330), key(4.2, 1.85, 1080, 330)], { whip: 1 });
shot(4.2, "planning", "tense", [key(4.2, 2.6, 1420, 300), key(5.4, 2.8, 1430, 300)], { whip: 1 });
shot(5.4, "planning", "tense", [key(5.4, 2.0, 1640, 640), key(C[1].s - 0.15, 2.2, 1640, 632)], { whip: 1, tag: "Production Planner" });
shot(C[1].s - 0.15, "line", "tense", [key(C[1].s - 0.15, 1.5, 1000, 520), key(S[1], 1.6, 1000, 520)], { whip: 1, tag: "Shift Supervisor" });
// 1: the customer calls, the plant head answers
shot(S[1], "planning", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "planning", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Plant Head" });
// 2: four answers, none from the machine
shot(S[2], "line", "tense", [key(S[2], 1.6, 580, 600), key(C[5].s - 0.2, 1.75, 590, 600)], { whip: 1, tag: "Machine Operator" });
shot(C[5].s - 0.2, "line", "tense", [key(C[5].s - 0.2, 1.6, 1560, 560), key(C[6].s - 0.2, 1.75, 1560, 560)], { whip: 1, tag: "Maintenance Engineer" });
shot(C[6].s - 0.2, "line", "tense", [key(C[6].s - 0.2, 1.7, 1000, 580), key(C[7].s - 0.2, 1.85, 1000, 580)], { whip: 1 });
shot(C[7].s - 0.2, "planning", "cool", [key(C[7].s - 0.2, 2.0, 1640, 640), key(C[8].s - 0.15, 2.2, 1640, 632)], { whip: 1 });
shot(C[8].s - 0.15, "planning", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "planning", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: one hour left
shot(S[3], "line", "search", [key(S[3], 1.05, 960, 560), key(C[9].s - 0.1, 1.15, 960, 560)], { whip: 1 });
shot(C[9].s - 0.1, "planning", "tense", [key(C[9].s - 0.1, 2.0, 1640, 640), key(S[4], 2.2, 1640, 630)], { whip: 1 });
// 4: the root cause (flashback, every shift)
shot(S[4], "line", "flash", [key(S[4], 1.05, 960, 560), key(T.sheets, 1.1, 960, 560)]);
shot(T.sheets, "line", "flash", [key(T.sheets, 1.45, 900, 590)], { insert: 1 });
shot(T.mat, "line", "flash", [key(T.mat, 1.7, 600, 620), key(T.alarm, 1.85, 600, 620)]);
shot(T.alarm, "line", "flash", [key(T.alarm, 1.6, 1620, 500), key(T.setup, 1.75, 1620, 500)]);
shot(T.setup, "line", "flash", [key(T.setup, 1.8, 980, 560), key(T.nobody, 1.9, 980, 560)]);
shot(T.nobody, "line", "flash", [key(T.nobody, 1.3, 960, 380), key(S[5], 1.2, 960, 420)]);
// 5: the turning point
shot(S[5], "line", "idle", [key(S[5], 1.05, 960, 560), key(T.synax, 1.12, 960, 560)], { manual: 1 });
shot(T.synax, "line", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 540)], { network: 1 });
// 6: Synax Shop Floor (the plant head in front, the bay out of focus)
shot(S[6], "line", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same afternoon, under control
shot(S[7], "planning", "clean", [key(S[7], 1.0, 960, 540), key(C[13].s - 0.15, 1.3, 1000, 420)]);
shot(C[13].s - 0.15, "planning", "clean", [key(C[13].s - 0.15, 1.5, 1450, 560), key(C[14].s - 0.15, 1.6, 1460, 560)]);
shot(C[14].s - 0.15, "planning", "clean", [key(C[14].s - 0.15, 2.0, 962, 630), key(C[14].e + 0.2, 2.1, 962, 625)]);
shot(C[14].e + 0.2, "planning", "clean", [key(C[14].e + 0.2, 1.1, 1000, 540), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "planning", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["ClipboardList", "Shift report", "Running"], ["Cpu", "Operator", "Running"], ["Wrench", "Maintenance", "Not logged"], ["CalendarDays", "Load chart", "Full"]];
const NODES = [["Activity", "Live monitoring"], ["TriangleAlert", "Downtime & alarms"], ["Gauge", "Shift OEE"], ["UserCheck", "Operator login"], ["ClipboardList", "Job cards"], ["CalendarDays", "Load chart"], ["Wrench", "Maintenance"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">SHIFT SHEET · B</div><div class="pl">M-2 · Flanges FL-80</div><div class="pk">Status</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Written at the end of the shift</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer purchase</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["StickyNote", "Shift sheets"], ["ClipboardList", "Magnet boards"], ["BookOpen", "Log books"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[355, 300], [725, 300], [1095, 300], [1465, 300], [1835, 300], [960, 240]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["Activity", "Live monitoring", row3("M-1", "Running", "done") + row3("M-3", "Setup", "now", "f0b") + row3("M-5", "Alarm", "bad", "f0c")],
    ["TriangleAlert", "Downtime & alarms", `<div class="big"><b id="f1n">0.0</b><span>h stopped · shift B</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Waiting for material", "2.0 h", "bad", "f1a")}`],
    ["Gauge", "Shift OEE", `<div class="big"><b id="f2n">0</b><span>% OEE · shift B</span></div><div class="mbar"><i id="f2b"></i></div>${row3("Availability", "72%", "rel", "f2a")}`],
    ["UserCheck", "Operator & job card", rrow("f3", "Operator login", "Shift B", 0) + rrow("f3", "Job card", "JC-310", 1) + rrow("f3", "Count", "From machine", 2)],
    ["CalendarDays", "Load chart", `<div class="quad">${[["Booked", "86 h"], ["Free", "14 h"], ["Machines", "5"], ["2,000 flanges", "Fits"]].map(([n, v], k) => `<div class="q${k === 1 || k === 3 ? " hi" : ""}" id="f4${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["Wrench", "Maintenance & NC", row3("M-5 coolant", "Order raised", "now", "f5a") + row3("NC program", "O-2210", "rel", "f5b") + row3("Last service", "Logged", "done", "f5c")],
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
      const boardShot = cy < 450; // the board or the load chart close-up: the wall is the subject
      const dof = sh.blur ? sh.blur : li === 0 && !boardShot ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "planning") planning(t, mode);
  if (sh.set === "line") line(t, mode);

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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.sheets - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to five o'clock
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(60, Math.round(lerp(180, 60, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), `${ic("Clock")}Confirm by 17:00 · <b>${fmtLeft(left)}</b>`);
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
  // four answers
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // "running" written on the shift sheet
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, sh.t0, T.mat))).toFixed(4)})`;
    put($("#insHand"), "Running ✓".slice(0, Math.floor(9.99 * prog(t, sh.t0 + 0.2, T.write1))));
    const pu = prog(t, sh.t0 + 0.2, T.write1);
    $("#insPen").style.transform = `translate(${(700 + pu * 500 + (pu > 0 && pu < 1 ? Math.sin(t * 30) * 6 : 0)).toFixed(1)}px,${(430 + (pu > 0 && pu < 1 ? Math.cos(t * 24) * 6 : 0) - (pu >= 1 ? 40 : 0)).toFixed(1)}px) rotate(28deg)`;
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
    pulse1("f0b", CW(12, "idle", 0, -0.1), 0.1);
    pulse1("f0c", CW(12, "alarm", 0, -0.1), 0.12);
    const c1 = smoother(prog(t, F[1] + 0.3, F[1] + 1.8));
    put($("#f1n"), (5.5 * c1).toFixed(1));
    $("#f1b").style.width = (55 * c1).toFixed(1) + "%";
    pulse1("f1a", CW(12, "logged", 0, -0.1), 0.12);
    const c2 = smoother(prog(t, F[2] + 0.4, F[2] + 1.8));
    put($("#f2n"), String(Math.round(61 * c2)));
    $("#f2b").style.width = (61 * c2).toFixed(1) + "%";
    pulse1("f2a", CW(12, "hours", 0, -0.1), 0.1);
    ticks("f3", [CW(12, "log", 0, 0), CW(12, "card", 0, 0), CW(12, "count", 0, 0)]);
    [1, 3].forEach((k) => pulse1("f4" + k, CW(12, "really", 0, -0.2), 0.1));
    pulse1("f5a", CW(12, "maintenance", 0, 0), 0.1);
    pulse1("f5b", CW(12, "NC", 0, 0), 0.1);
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
  sfx(0.2, "hum", 0.12);
  sfx(T.alert, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(5.4, "hit", 0.35);
  sfx(C[1].s - 0.3, "hum", 0.26);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2], "hum", 0.24);
  sfx(C[5].s + 0.4, "error", 0.18);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.2, "hum", 0.24);
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.sheets + 0.2, "scribble", 0.3);
  sfx(T.mat, "motordown", 0.25);
  sfx(T.alarm, "alarm", 0.2);
  sfx(T.setup + 0.2, "clank2", 0.22);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.go, "okbeep", 0.26);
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
