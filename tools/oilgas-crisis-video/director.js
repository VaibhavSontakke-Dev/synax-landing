/* Oil, Gas & Energy film, "The Heat Number" (Watch overview on the Oil, Gas & Energy solution page). Dusk: the refinery's
   unit 2 is in shutdown and its inspector stops the install of our twelve valves, because the heat number stamped on the
   valve body (H-4471) does not match our certificate (H-4417). The unit restarts at six; prove the material and the tests by
   ten tonight. Stores copied the heat by hand, a failed pressure test was settled by email, inspection sat in spreadsheets
   and the certificate was typed after packing. With Synax: material receipt with gate entry, GRN and Material ID, the route
   card with machine-proposed counts, receiving, stage and final inspection with a hold, NCR and CAPA, and the certificate
   of conformance issued from the record before the GST invoice and the e-way bill.
   Sets of its own: the refinery at dusk, the valve test bay, stores and dispatch.
   Scenes: 0 the hold, 1 the inspector calls, 2 four records, 3 eight o'clock, 4 the root cause (flashback), 5 the turning
   point, 6 Synax, 7 the same night, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  alert: 2.4, call: S[1] + 0.15, callEnd: C[2].e + 0.15,
  recs: [CW(8, "Stores", 0, -0.1), CW(8, "test", 0, -0.1), CW(8, "quality", 0, -0.1), CW(8, "dispatch", 0, -0.1)],
  fb: S[4] + 0.05, gate: CW(10, "heat", 0, -0.4), write1: CW(10, "certificate", 0, 0.3), test: CW(10, "failed", 0, -0.4), insp: CW(10, "inspection", 0, -0.4), coc: CW(10, "certificate", 1, -0.7), fbEnd: S[5],
  manual: [CW(11, "good", 0, -0.1), CW(11, "record", 0, -0.1), CW(11, "prove", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Material", 0, -0.15), CW(12, "job", 0, -0.3), CW(12, "Receiving", 0, -0.15), CW(12, "failed", 0, -0.2), CW(12, "certificate", 0, -0.4), CW(12, "GST", 0, -0.4)],
  go: CW(14, "Send", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { refinery: { p: [0.75, 0.95, 1] }, testbay: { p: [0.75, 0.95, 1] }, stores: { p: [0.75, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("refinery", 1, "rins", "insp", 1050, 990, 0.95);
addPerson("testbay", 2, "thyd", "hyd", 520, 1010, 1.0);
addPerson("testbay", 2, "tqa", "qam", 1240, 1010, 1.0, "clipboard");
addPerson("testbay", 2, "tph", "ph", 1620, 1040, 1.05);
addPerson("stores", 1, "sst", "store", 660, 990, 0.95);
addPerson("stores", 1, "sdp", "disp", 1790, 990, 0.95, "clipboard");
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
      // in the test bay people stand in front of the bench; elsewhere behind the furniture of their layer
      const inner = name === "testbay" ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["tphP", "phone"], ["rinsP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- the refinery ---------- */
function refinery(t, mode) {
  const clean = mode === "clean";
  for (let k = 0; k < 3; k++) setA($$("rTb" + k), "transform", `rotate(${((t * (34 + k * 7) + k * 40) % 360).toFixed(1)})`);
  setA($$("rFlame"), "transform", `translate(0,-700) scale(${(1 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23)).toFixed(3)},${(1 + 0.18 * Math.sin(t * 7)).toFixed(3)})`);
  setA($$("rHold"), "opacity", clean ? 0 : 1);
  setA($$("rCrate"), "opacity", clean ? 0 : 1);
  setA($$("rInst"), "opacity", clean ? 1 : 0);
  const sp = speaking("cust", t);
  holdToHead("rinsP", sp);
  if (!sp) arm("rinsP", 1, -22);
  arm("rinsP", -1, sp ? 40 + Math.sin(t * 4) * 16 : 22);
  face("rinsP", t, { talk: talkOf("cust", t), mood: clean ? 0 : 0.9, smile: clean ? 1 : 0, look: -0.6 });
  head("rinsP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("rins", 1050, 990 + bobY(t, 2), 0.95);
}

/* ---------- the valve test bay ---------- */
function testbay(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  setA($$("tChuck"), "transform", `rotate(${((t * 620) % 360).toFixed(1)})`);
  put($$("tCnt"), clean ? "12" : "7");
  let p = Math.round(255 * smoother(clamp((t % 8) / 5)));
  const fail = flash && t > T.test + 0.3;
  if (fail) p = Math.round(lerp(250, 170, prog(t, T.test + 0.3, T.test + 1.3)));
  setA($$("tNeedle"), "transform", `rotate(${(-135 + (270 * p) / 300).toFixed(1)} 0 300)`);
  put($$("tBar"), fail ? `FAIL ${p}` : `${p} bar`);
  setA($$("tBar"), "fill", fail ? "#f87171" : clean ? "#4ade80" : "#fbbf24");
  setA($$("tDrip"), "transform", `translate(0,${((t * 120) % 60).toFixed(1)})`);
  setA($$("tDrip"), "opacity", fail ? 1 : 0.35);
  for (let k = 0; k < 12; k++) setA($$("tV" + k), "fill", clean ? "#22c55e" : k === 6 ? "#dc2626" : "#f59e0b");
  setA($$("tHold"), "opacity", clean ? 0 : 1);
  const st = speaking("test", t);
  arm("thydP", 1, st ? -70 + Math.sin(t * 5) * 20 : -45 + Math.sin(t * 1.7) * 10);
  arm("thydP", -1, st ? 40 : 26);
  face("thydP", t, { talk: talkOf("test", t), mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: 0.7 });
  head("thydP", 0, st ? Math.sin(t * 4) * 3 : 2);
  place("thyd", 520, 1010 + bobY(t, 1), 1.0);
  const sq = speaking("qa", t);
  arm("tqaP", 1, sq ? -70 + Math.sin(t * 5) * 22 : -25);
  arm("tqaP", -1, sq ? 40 - Math.sin(t * 4) * 10 : 22);
  face("tqaP", t, { talk: talkOf("qa", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: 0.6, shock: !clean && t > 4.0 && t < 5.4 ? 0.4 : 0 });
  head("tqaP", 0, sq ? Math.sin(t * 4) * 3 : 0);
  place("tqa", 1240, 1010 + bobY(t, 3), 1.0);
  show($$("tph"), !flash, "inline");
  const pid = "tphP", sp = speaking("ph", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sp ? lerp(-25, -110, smoother(prog(t, C[3].s, C[3].s + 0.4))) + Math.sin(t * 5) * 10 : -18);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("ph", t), mood: clean ? 0 : 0.9, smile: clean ? 1 : 0, shock: speaking("cust", t) ? 0.45 : 0, look: -0.7 });
  head(pid, 0, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("tph", 1620, 1040 + bobY(t, 6), 1.05);
}

/* ---------- stores and dispatch ---------- */
function stores(t, mode) {
  const clean = mode === "clean";
  put($$("sCocH"), clean ? "H-4471" : "H-4417");
  setA($$("sCocH"), "fill", clean ? "#15803d" : "#dc2626");
  [["sst", "store", 660, 0.8, 1], ["sdp", "disp", 1790, -0.8, 2]].forEach(([id, who, x, look, k]) => {
    const pid = id + "P", sp = speaking(who, t);
    arm(pid, 1, sp ? -60 + Math.sin(t * 6 + k) * 18 : -24);
    arm(pid, -1, sp ? 36 : 24);
    face(pid, t, { talk: talkOf(who, t), mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look });
    head(pid, 0, sp ? Math.sin(t * 4) * 3 : 0);
    place(id, x, 990 + bobY(t, k), 0.95);
  });
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the hold
shot(0, "refinery", "tense", [key(0, 1.0, 960, 540), key(2.4, 1.08, 960, 540)]);
shot(2.4, "refinery", "tense", [key(2.4, 2.0, 760, 640), key(4.0, 2.2, 770, 636)], { whip: 1 });
shot(4.0, "testbay", "tense", [key(4.0, 1.7, 900, 480), key(5.4, 1.85, 900, 470)], { whip: 1 });
shot(5.4, "testbay", "tense", [key(5.4, 1.8, 1240, 640), key(C[1].s - 0.15, 2.0, 1242, 630)], { whip: 1, tag: "Quality Manager" });
shot(C[1].s - 0.15, "testbay", "tense", [key(C[1].s - 0.15, 1.4, 1060, 580), key(S[1], 1.5, 1070, 576)], { whip: 1 });
// 1: the refinery's inspector calls, the plant head answers
shot(S[1], "testbay", "cool", [key(S[1], 1.7, 1560, 640), key(C[2].s + 0.4, 1.8, 1570, 636)], { whip: 1, call: 1 });
shot(C[2].s + 0.4, "refinery", "cool", [key(C[2].s + 0.4, 1.7, 1050, 620), key(C[3].s - 0.15, 1.85, 1050, 612)], { whip: 1, tag: "Refinery Inspector" });
shot(C[3].s - 0.15, "testbay", "cool", [key(C[3].s - 0.15, 2.1, 1625, 640), key(S[2], 2.35, 1625, 628)], { whip: 1, tag: "Plant Head" });
// 2: four records
shot(S[2], "stores", "cool", [key(S[2], 1.9, 560, 600), key(C[5].s - 0.2, 2.05, 570, 594)], { whip: 1, tag: "Stores" });
shot(C[5].s - 0.2, "testbay", "cool", [key(C[5].s - 0.2, 1.5, 860, 520), key(C[6].s - 0.2, 1.6, 866, 516)], { whip: 1, tag: "Test Bay Operator" });
shot(C[6].s - 0.2, "testbay", "cool", [key(C[6].s - 0.2, 1.5, 1400, 520), key(C[7].s - 0.2, 1.6, 1404, 516)], { whip: 1 });
shot(C[7].s - 0.2, "stores", "cool", [key(C[7].s - 0.2, 1.8, 1600, 600), key(C[8].s - 0.15, 1.95, 1606, 594)], { whip: 1, tag: "Dispatch" });
shot(C[8].s - 0.15, "testbay", "cool", [key(C[8].s - 0.15, 1.0, 960, 540), key(CW(8, "And", 0, -0.1), 1.05, 960, 540)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "testbay", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 1622, 640), key(S[3], 2.4, 1622, 625)]);
// 3: eight o'clock
shot(S[3], "refinery", "search", [key(S[3], 1.05, 960, 540), key(C[9].s - 0.1, 1.15, 960, 540)], { whip: 1 });
shot(C[9].s - 0.1, "testbay", "tense", [key(C[9].s - 0.1, 1.8, 1240, 640), key(S[4], 2.0, 1242, 630)], { whip: 1 });
// 4: the root cause (flashback, last month)
shot(S[4], "stores", "flash", [key(S[4], 1.05, 960, 540), key(T.gate, 1.15, 760, 540)]);
shot(T.gate, "stores", "flash", [key(T.gate, 1.45, 900, 590)], { insert: 1 });
shot(T.test, "testbay", "flash", [key(T.test, 2.0, 1060, 460), key(T.insp, 2.2, 1066, 456)]);
shot(T.insp, "testbay", "flash", [key(T.insp, 2.0, 360, 300), key(T.coc, 2.2, 360, 296)]);
shot(T.coc, "stores", "flash", [key(T.coc, 2.0, 1430, 560), key(S[5], 2.2, 1430, 556)]);
// 5: the turning point
shot(S[5], "testbay", "idle", [key(S[5], 1.05, 960, 540), key(T.synax, 1.12, 960, 540)], { manual: 1 });
shot(T.synax, "testbay", "clean", [key(T.synax, 1.0, 960, 540), key(S[6], 1.06, 960, 530)], { network: 1 });
// 6: Synax (the plant head in front, the test bay out of focus)
shot(S[6], "testbay", "clean", [key(S[6], 1.08, 1000, 540), key(S[7], 1.18, 1100, 540)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same night, under control
shot(S[7], "testbay", "clean", [key(S[7], 1.05, 960, 540), key(C[13].s - 0.15, 1.15, 1100, 540)]);
shot(C[13].s - 0.15, "testbay", "clean", [key(C[13].s - 0.15, 1.5, 1400, 520), key(C[14].s - 0.15, 1.6, 1404, 516)]);
shot(C[14].s - 0.15, "testbay", "clean", [key(C[14].s - 0.15, 2.0, 1622, 650), key(C[14].e + 0.2, 2.1, 1622, 645)]);
shot(C[14].e + 0.2, "refinery", "clean", [key(C[14].e + 0.2, 1.1, 1100, 540), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "refinery", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["Boxes", "Stores", "By hand"], ["Gauge", "Test bay", "Email"], ["Sheet", "Quality", "Sheets"], ["FileText", "Dispatch", "Typed late"]];
const NODES = [["PackageCheck", "Material receipt"], ["Tag", "Material ID"], ["ClipboardList", "Route card"], ["Cpu", "Machine counts"], ["SearchCheck", "Inspection & hold"], ["TriangleAlert", "NCR & CAPA"], ["BadgeCheck", "Certificate of conformance"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">GRN REGISTER · BAR STOCK</div><div class="pl">Mill certificate: heat H-4471</div><div class="pk">Heat written</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Copied by hand</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Refinery inspector</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["BookOpen", "Heat copied by hand"], ["Mail", "Test in an email"], ["FileText", "Typed certificate"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[280, 560], [1210, 360], [900, 640], [1590, 330], [1590, 500], [290, 270]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["PackageCheck", "Material receipt", row3("Gate entry", "Logged", "done", "f0a") + row3("GRN", "GRN-0318", "done", "f0b") + row3("Material ID", "H-4471 bar", "now", "f0c")],
    ["ClipboardList", "Route card", `<div class="big"><b id="f1n">0</b><span>/ 12 confirmed</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Count from", "Machine", "done", "f1s")}`],
    ["SearchCheck", "Inspection & buy-offs", rrow("f2", "Receiving", "Pass", 0) + rrow("f2", "Stage", "Pass", 1) + rrow("f2", "Final", "Pass", 2)],
    ["TriangleAlert", "NCR & CAPA", row3("Valve 7", "Pressure test", "bad", "f3a") + row3("Correction", "Reworked", "rel", "f3b") + row3("CAPA", "Closed", "done", "f3c")],
    ["BadgeCheck", "Certificate of conformance", row3("Heat", "H-4471", "done", "f4a") + row3("Valves", "12 · all tests", "done", "f4b") + row3("Issued", "From the record", "now", "f4c")],
    ["Receipt", "Dispatch", rrow("f5", "GST invoice", "Raised", 0) + rrow("f5", "E-way bill", "Raised", 1) + rrow("f5", "Refinery", "Notified", 2)],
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
  if (sh.set === "refinery") refinery(t, mode);
  if (sh.set === "testbay") testbay(t, mode);
  if (sh.set === "stores") stores(t, mode);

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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.gate - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the trucks
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(120, Math.round(lerp(170, 120, prog(t, T.callEnd, C[9].s - 0.3)) / 5) * 5);
  const cd = t > T.callEnd && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, T.callEnd, T.callEnd + 0.5)) : 0;
  put($("#timer"), `${ic("Clock")}Refinery deadline 22:00 · <b>${fmtLeft(left)}</b>`);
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
  // the gate register, signed by hand
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, sh.t0, T.test))).toFixed(4)})`;
    put($("#insHand"), "H-4417".slice(0, Math.floor(6.99 * prog(t, sh.t0 + 0.2, T.write1))));
    const pu = prog(t, sh.t0 + 0.2, T.write1);
    $("#insPen").style.transform = `translate(${(760 + pu * 320 + (pu > 0 && pu < 1 ? Math.sin(t * 30) * 6 : 0)).toFixed(1)}px,${(430 + (pu > 0 && pu < 1 ? Math.cos(t * 24) * 6 : 0) - (pu >= 1 ? 40 : 0)).toFixed(1)}px) rotate(28deg)`;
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
    pulse1("f0a", CW(12, "gate", 0, -0.1), 0.12);
    pulse1("f0b", CW(12, "GRN", 0, -0.1), 0.12);
    pulse1("f0c", CW(12, "ID", 0, -0.2), 0.12);
    const c1 = smoother(prog(t, F[1] + 0.4, CW(12, "confirm", 0, 0.2)));
    put($("#f1n"), String(Math.round(12 * c1)));
    $("#f1b").style.width = (100 * c1).toFixed(1) + "%";
    pulse1("f1s", CW(12, "machines", 0, -0.1), 0.12);
    ticks("f2", [CW(12, "Receiving", 0, 0.2), CW(12, "stage", 0, 0), CW(12, "final", 0, 0)]);
    pulse1("f3a", CW(12, "NCR", 0, -0.1), 0.14);
    pulse1("f3b", CW(12, "corrective", 0, -0.1), 0.12);
    pulse1("f3c", CW(12, "preventive", 0, -0.1), 0.12);
    pulse1("f4a", CW(12, "conformance", 0, -0.1), 0.12);
    pulse1("f4c", CW(12, "issued", 0, -0.1), 0.12);
    ticks("f5", [CW(12, "GST", 0, 0), CW(12, "e-way", 0, 0), CW(12, "bill", 0, 0.4)]);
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
  const e1 = prog(t, CW(16, "Start", 0, -0.3), CW(16, "Start", 0, 0.4)), e2 = prog(t, CW(16, "From", 0, -0.4), CW(16, "From", 0, 0.3));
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
  sfx(0.3, "roll", 0.18);
  sfx(T.alert, "siren", 0.14);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(2.4, "hit", 0.3);
  sfx(4.1, "beep", 0.25);
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(C[4].s + 0.4, "paper", 0.2);
  sfx(C[5].s + 0.3, "steam", 0.2);
  sfx(C[6].s + 0.4, "keys", 0.2);
  sfx(C[7].s + 0.4, "paper", 0.2);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.gate + 0.2, "scribble", 0.3);
  sfx(T.test + 0.9, "error", 0.22);
  sfx(T.insp + 0.2, "keys", 0.22);
  sfx(T.coc + 0.3, "paper", 0.25);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(CW(12, "NCR", 0, 0), "error", 0.16);
  sfx(CW(12, "issued", 0, 0), "okbeep", 0.22);
  sfx(T.go, "okbeep", 0.24);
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
