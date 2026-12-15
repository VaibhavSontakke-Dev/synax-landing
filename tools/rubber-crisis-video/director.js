/* Rubber film, "The Wrong Batch" (Watch overview on the Rubber & Polymer Moulding page). 18:00: the customer's line rejects
   our oil seals, cracking at fitment; hardness reads 78 Shore A against 70 ± 5. 8,000 seals are on their line and they want
   to know which ones are bad by 20:00. Mixing weighed by hand, press 4's cure time was changed on a sticky note, the lab
   result is on a paper slip and three mix lots went into one bin. With Synax: approved compound formulas, mixing on the live
   scale, lab pass or reject per compound lot, versioned moulds and cure recipes, the route card, and rubber traceability.
   Sets of its own: the compound mixing room, the press shop and the rubber lab.
   Scenes: 0 the rejection, 1 the customer calls, 2 four records, 3 seven o'clock, 4 the root cause (flashback), 5 the
   turning point, 6 Synax, 7 the same evening, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  recs: [CW(8, "Mixing", 0, -0.1), CW(8, "press", 0, -0.1), CW(8, "lab", 0, -0.1), CW(8, "store", 0, -0.05)],
  fb: S[4] + 0.05, gate: CW(10, "accelerator", 0, -0.4), write1: CW(10, "memory", 0, 0.2), cure: CW(10, "cure", 0, -0.4), lab: CW(10, "lab", 0, -0.5), bin: CW(10, "three", 0, -0.4), fbEnd: S[5],
  manual: [CW(11, "batch", 0, -0.1), CW(11, "record", 0, -0.1), CW(11, "which", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Compound", 0, -0.15), CW(12, "Mixing", 0, -0.15), CW(12, "lab", 0, -0.3), CW(12, "Moulds", 0, -0.15), CW(12, "every", 0, -0.2), CW(12, "rubber", 0, -0.3)],
  go: CW(14, "Tell", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { pressroom: { p: [0.75, 0.95, 1] }, mixroom: { p: [0.75, 0.95, 1] }, rubberlab: { p: [0.75, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("pressroom", 1, "pw0", "w1", 490, 990, 0.9);
addPerson("pressroom", 1, "pw1", "w2", 930, 990, 0.9);
addPerson("pressroom", 1, "ppop", "pop", 1380, 1000, 0.95);
addPerson("mixroom", 1, "mw", "w4", 600, 960, 0.85);
addPerson("mixroom", 1, "mmix", "mixo", 1290, 980, 0.95);
addPerson("mixroom", 1, "mst", "store", 1920, 990, 0.95, "clipboard");
addPerson("rubberlab", 2, "lqa", "chem", 1180, 1010, 1.0, "clipboard");
addPerson("rubberlab", 2, "lph", "ph", 1560, 1040, 1.05);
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
      // in the lab people stand in front of the bench; elsewhere behind the machines and furniture of their layer
      const inner = name === "rubberlab" ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["lphP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}
const mmss = (s) => { const n = Math.max(0, Math.round(s)); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`; };

/* ---------- the press shop ---------- */
function pressroom(t, mode) {
  const clean = mode === "clean";
  for (let k = 0; k < 4; k++) {
    const ph = ((t + k * 1.7) % 7) / 7;
    const open = ph < 0.2 ? Math.sin((Math.PI * ph) / 0.2) : 0;
    setA($$("pPl" + k), "transform", `translate(0,${lerp(36, -40, open).toFixed(1)})`);
    setA($$("pGlow" + k), "opacity", open > 0.05 ? 0.15 : (0.45 + 0.15 * Math.sin(t * 3 + k)).toFixed(2));
    setA($$("pSt" + k), "opacity", ph < 0.32 ? (0.5 * Math.sin(Math.PI * (ph / 0.32))).toFixed(2) : 0);
    const short = k === 3 && !clean;
    const set = short ? 230 : 300;
    put($$("pT" + k), mmss(set * (1 - ph)));
    put($$("pR" + k), short ? "3:50" : "5:00");
    setA($$("pR" + k), "fill", short ? "#f87171" : clean ? "#4ade80" : "#e2e8f0");
  }
  setA($$("pNote"), "opacity", clean ? 0 : 1);
  [["pw0", 490, 0], ["pw1", 930, 1]].forEach(([id, x, k]) => {
    const pid = id + "P";
    arm(pid, 1, -50 + Math.sin(t * 2.4 + k) * 22);
    arm(pid, -1, 46 - Math.sin(t * 2.4 + k) * 18);
    face(pid, t, { mood: clean ? 0 : 0.5, smile: clean ? 1 : 0, look: -0.5 + k });
    head(pid, 0, Math.sin(t * 1.3 + k) * 3);
    place(id, x, 990 + bobY(t, k), 0.9);
  });
  const sp = speaking("press", t);
  arm("ppopP", 1, sp ? -70 + Math.sin(t * 5) * 20 : -30 + Math.sin(t * 1.8) * 10);
  arm("ppopP", -1, sp ? 50 - Math.sin(t * 4) * 14 : 26);
  face("ppopP", t, { talk: talkOf("press", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: 0.7 });
  head("ppopP", 0, sp ? Math.sin(t * 4) * 3 : 2);
  place("ppop", 1380, 1000 + bobY(t, 3), 0.95);
}

/* ---------- the compound mixing room ---------- */
function mixroom(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  setA($$("mRam"), "transform", `translate(0,${(Math.max(0, Math.sin(t * 1.3)) * 60).toFixed(1)})`);
  setA($$("mBand"), "transform", `translate(0,${((t * 40) % 14).toFixed(1)})`);
  put($$("mTemp"), `${116 + Math.round(2 * Math.sin(t * 0.7))}°C`);
  put($$("mScale"), clean ? "1.20" : flash ? "1.38" : (1.3 + 0.08 * Math.abs(Math.sin(t * 3.1))).toFixed(2));
  setA($$("mScale"), "fill", clean ? "#4ade80" : "#fbbf24");
  const sm = speaking("mix", t);
  const writing = flash && t < T.cure;
  arm("mmixP", 1, sm ? -65 + Math.sin(t * 5) * 18 : writing ? -95 + Math.sin(t * 14) * 6 : -40 + Math.sin(t * 2) * 12);
  arm("mmixP", -1, sm ? 40 : 30 + Math.sin(t * 2) * 10);
  face("mmixP", t, { talk: talkOf("mix", t), mood: clean ? 0 : 0.75, smile: clean ? 1 : 0, look: writing ? -0.9 : -0.4 });
  head("mmixP", 0, sm ? Math.sin(t * 4) * 3 : writing ? -6 : 2);
  place("mmix", 1290, 980 + bobY(t, 1), 0.95);
  const ss = speaking("store", t);
  arm("mstP", 1, ss ? -60 + Math.sin(t * 6) * 18 : -24);
  arm("mstP", -1, 24);
  face("mstP", t, { talk: talkOf("store", t), mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: -0.8 });
  head("mstP", 0, ss ? Math.sin(t * 4) * 3 : 0);
  place("mst", 1920, 990 + bobY(t, 2), 0.95);
  arm("mwP", 1, -70 + Math.sin(t * 2.2) * 20);
  arm("mwP", -1, 60 - Math.sin(t * 2.2) * 16);
  face("mwP", t, { mood: 0.3, look: 0.6 });
  head("mwP", 0, 3);
  place("mw", 600, 960 + bobY(t, 4), 0.85);
}

/* ---------- the rubber lab ---------- */
function rubberlab(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  $$("lCurve").setAttribute("stroke-dashoffset", (260 * (1 - clamp((t % 6) / 4))).toFixed(0));
  setA($$("lFoot"), "transform", `translate(0,${(Math.max(0, Math.sin(t * 1.5)) * 10).toFixed(1)})`);
  put($$("lHard"), clean ? "71" : "78");
  setA($$("lHard"), "fill", clean ? "#4ade80" : "#f87171");
  setA($$("lScrA"), "opacity", clean ? 0 : 1);
  setA($$("lScrB"), "opacity", clean ? 1 : 0);
  setA($$("lSlipG"), "opacity", clean ? 0 : 1);
  const sq = speaking("qa", t);
  arm("lqaP", 1, sq ? -70 + Math.sin(t * 5) * 22 : -25);
  arm("lqaP", -1, sq ? 40 - Math.sin(t * 4) * 10 : 22);
  face("lqaP", t, { talk: talkOf("qa", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: 0.7, shock: !clean && t > 2.4 && t < 4.0 ? 0.4 : 0 });
  head("lqaP", 0, sq ? Math.sin(t * 4) * 3 : 0);
  place("lqa", 1180, 1010 + bobY(t, 1), 1.0);
  show($$("lph"), !flash, "inline");
  const pid = "lphP", sp = speaking("ph", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sp ? lerp(-25, -110, smoother(prog(t, C[3].s, C[3].s + 0.4))) + Math.sin(t * 5) * 10 : -18);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("ph", t), mood: clean ? 0 : 0.9, smile: clean ? 1 : 0, shock: speaking("cust", t) ? 0.45 : 0, look: -0.7 });
  head(pid, 0, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("lph", 1560, 1040 + bobY(t, 6), 1.05);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the rejection
shot(0, "pressroom", "tense", [key(0, 1.0, 960, 540), key(2.4, 1.08, 980, 540)]);
shot(2.4, "rubberlab", "tense", [key(2.4, 2.3, 1000, 610), key(4.0, 2.5, 1000, 605)], { whip: 1 });
shot(4.0, "rubberlab", "tense", [key(4.0, 1.7, 720, 470), key(5.4, 1.85, 720, 462)], { whip: 1 });
shot(5.4, "rubberlab", "tense", [key(5.4, 1.8, 1180, 640), key(C[1].s - 0.15, 2.0, 1182, 630)], { whip: 1, tag: "QA Chemist" });
shot(C[1].s - 0.15, "rubberlab", "tense", [key(C[1].s - 0.15, 1.45, 930, 560), key(S[1], 1.55, 940, 556)], { whip: 1 });
// 1: the customer calls, the plant head answers
shot(S[1], "rubberlab", "cool", [key(S[1], 1.5, 1420, 650), key(C[3].s - 0.15, 1.7, 1450, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "rubberlab", "cool", [key(C[3].s - 0.15, 2.1, 1565, 640), key(S[2], 2.35, 1565, 628)], { tag: "Plant Head" });
// 2: four records
shot(S[2], "mixroom", "cool", [key(S[2], 1.9, 1340, 600), key(C[5].s - 0.2, 2.05, 1340, 594)], { whip: 1, tag: "Mixing Operator" });
shot(C[5].s - 0.2, "pressroom", "cool", [key(C[5].s - 0.2, 1.7, 1560, 560), key(C[6].s - 0.2, 1.8, 1566, 556)], { whip: 1, tag: "Press Operator" });
shot(C[6].s - 0.2, "rubberlab", "cool", [key(C[6].s - 0.2, 1.55, 1060, 520), key(C[7].s - 0.2, 1.65, 1060, 516)], { whip: 1 });
shot(C[7].s - 0.2, "mixroom", "cool", [key(C[7].s - 0.2, 1.9, 1790, 620), key(C[8].s - 0.15, 2.05, 1796, 612)], { whip: 1, tag: "Compound Store" });
shot(C[8].s - 0.15, "rubberlab", "cool", [key(C[8].s - 0.15, 1.0, 960, 540), key(CW(8, "And", 0, -0.1), 1.05, 960, 540)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "rubberlab", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 1562, 640), key(S[3], 2.4, 1562, 625)]);
// 3: seven o'clock
shot(S[3], "pressroom", "search", [key(S[3], 1.05, 960, 540), key(C[9].s - 0.1, 1.15, 960, 540)], { whip: 1 });
shot(C[9].s - 0.1, "rubberlab", "tense", [key(C[9].s - 0.1, 1.8, 1180, 640), key(S[4], 2.0, 1182, 630)], { whip: 1 });
// 4: the root cause (flashback, last week)
shot(S[4], "mixroom", "flash", [key(S[4], 1.05, 960, 540), key(T.gate, 1.15, 1100, 540)]);
shot(T.gate, "mixroom", "flash", [key(T.gate, 1.45, 900, 590)], { insert: 1 });
shot(T.cure, "pressroom", "flash", [key(T.cure, 2.0, 1740, 560), key(T.lab, 2.2, 1750, 560)]);
shot(T.lab, "rubberlab", "flash", [key(T.lab, 2.0, 1000, 380), key(T.bin, 2.2, 1000, 372)]);
shot(T.bin, "mixroom", "flash", [key(T.bin, 1.9, 1780, 640), key(S[5], 2.1, 1780, 630)]);
// 5: the turning point
shot(S[5], "pressroom", "idle", [key(S[5], 1.05, 960, 540), key(T.synax, 1.12, 960, 540)], { manual: 1 });
shot(T.synax, "pressroom", "clean", [key(T.synax, 1.0, 960, 540), key(S[6], 1.06, 960, 530)], { network: 1 });
// 6: Synax (the plant head in front, the press shop out of focus)
shot(S[6], "pressroom", "clean", [key(S[6], 1.08, 1000, 540), key(S[7], 1.18, 1100, 540)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same evening, under control
shot(S[7], "rubberlab", "clean", [key(S[7], 1.05, 960, 540), key(C[13].s - 0.15, 1.15, 1100, 540)]);
shot(C[13].s - 0.15, "rubberlab", "clean", [key(C[13].s - 0.15, 1.4, 1450, 500), key(C[14].s - 0.15, 1.5, 1460, 500)]);
shot(C[14].s - 0.15, "rubberlab", "clean", [key(C[14].s - 0.15, 2.0, 1562, 650), key(C[14].e + 0.2, 2.1, 1562, 645)]);
shot(C[14].e + 0.2, "pressroom", "clean", [key(C[14].e + 0.2, 1.1, 1000, 540), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "pressroom", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["Scale", "Mixing", "By hand"], ["Timer", "Press 4", "Sticky note"], ["FlaskConical", "Lab", "Paper slip"], ["Package", "Store", "3 lots, 1 bin"]];
const NODES = [["FlaskConical", "Compound formulas"], ["Scale", "Live scale mixing"], ["BadgeCheck", "Lab pass / reject"], ["CircleDot", "Mould versions"], ["Thermometer", "Cure recipes"], ["ClipboardList", "Route card"], ["Route", "Rubber traceability"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">MIXING REGISTER · LOT 12</div><div class="pl">Accelerator · target 1.20 kg</div><div class="pk">Weighed</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Written down from memory</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer quality</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["BookOpen", "Mixing register"], ["StickyNote", "Sticky note"], ["FileText", "Paper lab slip"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[270, 470], [710, 470], [1150, 470], [1590, 470], [1784, 450], [400, 860]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["FlaskConical", "Compound formulas", row3("NBR-70 · v3", "Approved", "done", "f0a") + row3("Ingredients", "9", "rel", "f0b") + row3("Accelerator", "1.20 kg", "now", "f0c")],
    ["Scale", "Mixing on the live scale", `<div class="big"><b id="f1n">0.00</b><span>kg · target 1.20</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Weight from", "Scale 2", "done", "f1s")}`],
    ["BadgeCheck", "Lab by compound lot", row3("Lot 11", "Pass", "done", "f2a") + row3("Lot 12", "Reject", "bad", "f2b") + row3("Lot 13", "Pass", "done", "f2c")],
    ["CircleDot", "Moulds & cure recipes", row3("Mould M-14", "v2", "rel", "f3a") + row3("Cure", "170°C · 5:00", "done", "f3b") + row3("Press 4", "Recipe locked", "done", "f3c")],
    ["ClipboardList", "Route card", rrow("f4", "Moulding", "Done", 0) + rrow("f4", "Post-cure", "4 h", 1) + rrow("f4", "Confirmed", "18:05", 2)],
    ["Route", "Rubber traceability", rrow("f5", "Seal batch", "0412", 0) + rrow("f5", "Mix lot", "12", 1) + rrow("f5", "Accelerator lot", "A-207", 2)],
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
  if (sh.set === "pressroom") pressroom(t, mode);
  if (sh.set === "mixroom") mixroom(t, mode);
  if (sh.set === "rubberlab") rubberlab(t, mode);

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
  const left = Math.max(60, Math.round(lerp(110, 60, prog(t, T.callEnd, C[9].s - 0.3)) / 5) * 5);
  const cd = t > T.callEnd && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, T.callEnd, T.callEnd + 0.5)) : 0;
  put($("#timer"), `${ic("Clock")}Customer answer due 20:00 · <b>${fmtLeft(left)}</b>`);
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
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, sh.t0, T.cure))).toFixed(4)})`;
    put($("#insHand"), "1.2 kg".slice(0, Math.floor(6.99 * prog(t, sh.t0 + 0.2, T.write1))));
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
    pulse1("f0a", CW(12, "approved", 0, -0.1), 0.12);
    pulse1("f0c", CW(12, "ingredient", 0, -0.1), 0.12);
    const c1 = smoother(prog(t, F[1] + 0.4, CW(12, "tolerance", 0, 0)));
    put($("#f1n"), (1.2 * c1).toFixed(2));
    $("#f1b").style.width = (92 * c1).toFixed(1) + "%";
    pulse1("f1s", CW(12, "itself", 0, -0.2), 0.12);
    pulse1("f2b", CW(12, "rejects", 0, -0.1), 0.14);
    pulse1("f3a", CW(12, "versioned", 1, -0.1), 0.12);
    pulse1("f3b", CW(12, "recipes", 0, -0.1), 0.12);
    ticks("f4", [CW(12, "moulding", 0, 0), CW(12, "post-cure", 0, 0), CW(12, "confirmed", 0, 0)]);
    ticks("f5", [CW(12, "seal", 0, 0), CW(12, "mix", 0, 0), CW(12, "ingredient", 2, 0)]);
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
  sfx(0.5, "steam", 0.22);
  sfx(2.2, "steam", 0.18);
  sfx(T.alert, "alarm", 0.14);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(2.4, "hit", 0.3);
  sfx(4.1, "beep", 0.25);
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(C[4].s + 0.4, "paper", 0.2);
  sfx(C[5].s, "steam", 0.22);
  sfx(C[6].s + 0.4, "paper", 0.2);
  sfx(C[7].s + 0.5, "clank", 0.25);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.gate + 0.2, "scribble", 0.3);
  sfx(T.cure + 0.2, "steam", 0.25);
  sfx(T.lab + 0.3, "paper", 0.25);
  sfx(T.bin + 0.3, "clank", 0.25);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(CW(12, "rejects", 0, 0), "error", 0.18);
  sfx(CW(12, "confirmed", 0, 0), "okbeep", 0.22);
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
