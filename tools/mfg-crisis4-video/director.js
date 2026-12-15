/* Film 4, "The Customer Audit" (dialogue version, Watch overview 2 on the Manufacturing ERP page). A customer's line rejected
   a batch overnight (forty pieces oversize) and their auditor arrives at eleven: which lot, which machine, was the gauge
   calibrated, was maintenance done, what is the corrective action? Maintenance, quality and the shop floor each hold part of
   the answer on paper. Same 2.5D technique as the earlier films.
   Scenes: 0 the QC bench, 1 the auditor calls, 2 nobody's record answers, 3 the auditor is at the gate, 4 the root cause
   (flashback: a spindle alarm in a notebook, a gauge past its date, the batch shipped), 5 the turning point, 6 Synax ERP,
   7 the same audit, under control, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  alert: 3.0, call: S[1] + 0.15, callEnd: C[2].e + 0.15,
  recs: [0, 1, 2, 3, 4].map((k) => C[8].s + 0.1 + k * 0.32), siren: S[3] + 0.9,
  fb: S[4] + 0.05, alarm: CW(10, "alarm", 0, -0.4), note: CW(10, "notebook", 0, -0.5), write1: CW(10, "running", 0, 0.3), gauge: CW(10, "gauge", 0, -0.4), ship: CW(10, "batch", 0, -0.6), fbEnd: S[5],
  manual: [CW(11, "problem", 0, -0.1), CW(11, "evidence", 0, -0.2), CW(11, "lost", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Quality", 0, -0.15), CW(12, "Live", 0, -0.15), CW(12, "Maintenance", 0, -0.15), CW(12, "Calibration", 0, -0.15), CW(12, "NCR", 0, -0.2), CW(12, "dispatch", 0, -0.7)],
  capa: CW(12, "CAPA", 0, 0.2), go: CW(14, "Send", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { qc: { p: [0.7, 1, 1] }, factory: { p: [0.62, 0.86, 1] }, plant: { p: [0.85, 1, 1] }, dispatch: { p: [0.7, 0.9, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("qc", 2, "qqm", "qm", 900, 880, 1.0);
addPerson("qc", 2, "qop", "op", 1800, 900, 0.95);
addPerson("factory", 1, "fw1", "w1", 330, 885, 0.62);
addPerson("factory", 1, "fw2", "w2", 660, 885, 0.62);
addPerson("factory", 2, "fme", "me", 920, 960, 0.95, "clipboard");
addPerson("factory", 2, "fop", "op", 930, 960, 0.95, "notebook");
addPerson("plant", 2, "pqm", "qm", 270, 1000, 1.0);
addPerson("plant", 2, "pme", "me", 590, 1000, 1.0);
addPerson("plant", 2, "pph", "ph", 960, 1060, 1.12);
addPerson("plant", 2, "pop", "op", 1330, 1000, 1.0, "notebook");
addPerson("dispatch", 1, "dw1", "w1", 1096, 930, 0.62);
addPerson("dispatch", 1, "ddrv", "drv", 1270, 910, 0.64);
addPerson("dispatch", 2, "daud", "aud", 640, 1010, 1.0, "folder");
addPerson("dispatch", 2, "dph", "ph", 930, 1030, 1.02, "tablet");
addPerson("dispatch", 2, "dqm", "qm", 1460, 1010, 1.0);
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
      // on the factory floor people stand in front of the machines; in the dispatch bay in front of the pallets
      const inner = name === "factory" || (name === "dispatch" && li === 1) ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["pphP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- the QC bench ---------- */
function qc(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const lcd = clean ? "25.40" : "25.46";
  if ($$("qLCD").textContent !== lcd) $$("qLCD").textContent = lcd;
  put($$("qStickerT"), clean ? "OK · 20 MAR" : "DUE 14 NOV");
  setA($$("qStickerT"), "fill", clean ? "#15803d" : "#b91c1c");
  setA($$("qStickerB"), "fill", clean ? "#bbf7d0" : "#fde68a");
  show($$("qqm"), !flash, "inline");
  show($$("qop"), !flash, "inline");
  const sp = speaking("qm", t);
  arm("qqmP", -1, 30);
  arm("qqmP", 1, sp ? -60 + Math.sin(t * 5) * 16 : mode === "search" ? -110 + Math.sin(t * 7) * 20 : -40);
  face("qqmP", t, { talk: talkOf("qm", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: 0.4, shock: !clean && t > 4.3 && t < 5.5 ? 0.4 : 0 });
  head("qqmP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("qqm", 900, 880 + bobY(t, 3), 1.0);
  const so = speaking("op", t);
  arm("qopP", 1, so ? -70 + Math.sin(t * 5) * 18 : -30);
  arm("qopP", -1, 25);
  face("qopP", t, { talk: talkOf("op", t), mood: 0.75, look: -0.8 });
  head("qopP", 0, so ? Math.sin(t * 4) * 3 : 0);
  place("qop", 1800, 900 + bobY(t, 4), 0.95);
}

/* ---------- the factory: machine two ---------- */
function factory(t, mode) {
  const clean = mode === "clean" || mode === "idle", flash = mode === "flash";
  const ang = t * 38;
  [0, 1, 2].forEach((k) => {
    const ph = ang + (k * Math.PI * 2) / 3;
    setA($$("fJ" + k), "y", (520 + Math.sin(ph) * 60).toFixed(1));
    setA($$("fJ" + k), "opacity", (0.35 + 0.65 * Math.max(0, Math.cos(ph))).toFixed(2));
  });
  const alarm = flash && t >= T.alarm;
  const blink = Math.max(0, Math.sin(t * 9)) > 0.3 ? 1 : 0.15;
  setA($$("fTR"), "opacity", alarm ? blink : 0);
  setA($$("fTRglow"), "opacity", alarm ? blink * 0.8 : 0);
  setA($$("fTA"), "opacity", !clean && !flash ? 0.9 : 0);
  setA($$("fTG"), "opacity", clean ? 1 : 0);
  put($$("fScreen"), alarm
    ? `<text x="1113" y="466" text-anchor="middle" font-size="15" font-weight="700" fill="#fca5a5" font-family="Inter,sans-serif">M02 · 02:40</text><text x="1113" y="506" text-anchor="middle" font-size="20" font-weight="800" fill="#f87171" font-family="Inter,sans-serif">SPINDLE ALARM</text>`
    : clean
      ? `<text x="1113" y="466" text-anchor="middle" font-size="15" font-weight="700" fill="#93c5fd" font-family="Inter,sans-serif">SHIFT OEE</text><text x="1113" y="508" text-anchor="middle" font-size="36" font-weight="800" fill="#86efac" font-family="Inter,sans-serif">87%</text>`
      : `<text x="1113" y="466" text-anchor="middle" font-size="15" font-weight="700" fill="#93c5fd" font-family="Inter,sans-serif">M02</text><text x="1113" y="506" text-anchor="middle" font-size="24" font-weight="800" fill="#fbbf24" font-family="Inter,sans-serif">RUNNING</text>`);
  [0, 1, 2, 3, 4, 5].forEach((k) => setA($$("fSm" + k), "opacity", (0.25 + 0.35 * Math.abs(Math.sin(ang * 1.3 + k))).toFixed(2)));
  for (let i = 0; i < 12; i++) setA($$("fP" + i), "transform", `translate(${(((t * 90 + i * 100) % 1200) - 80).toFixed(1)},806)`);
  for (let i = 0; i < 16; i++) setA($$("fPl" + i), "opacity", 0);
  // the maintenance engineer (present day) and the operator at the panel (the night shift)
  show($$("fme"), !flash, "inline");
  show($$("fop"), flash, "inline");
  const sp = speaking("me", t);
  arm("fmeP", 1, sp ? -95 + Math.sin(t * 5) * 16 : -55);
  arm("fmeP", -1, sp ? 40 - Math.sin(t * 5) * 14 : 15);
  face("fmeP", t, { talk: talkOf("me", t), mood: clean ? 0 : 0.6, smile: clean ? 1 : 0, look: -0.4 });
  head("fmeP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("fme", 920, 960 + bobY(t, 1), 0.95);
  const writing = flash && t >= T.note && t < T.gauge;
  arm("fopP", 1, writing ? -30 + Math.sin(t * 16) * 5 : alarm ? -120 : -40);
  arm("fopP", -1, 20);
  face("fopP", t, { mood: 0.4, look: alarm ? 0.9 : 0.3, shock: alarm && t < T.alarm + 1 ? 0.4 : 0 });
  head("fopP", 0, writing ? 8 : 0);
  place("fop", 930, 960 + bobY(t, 2), 0.95);
  [["fw1", 330, 0], ["fw2", 660, 1]].forEach(([id, x, k]) => {
    show($$(id), !flash, "inline");
    place(id, x, 885 + bobY(t, k), 0.62);
    arm(id + "P", 1, -55 + Math.sin(t * 2.5 + k) * 10);
    arm(id + "P", -1, 20);
    face(id + "P", t, { mood: clean ? 0 : 0.4, smile: clean ? 1 : 0 });
  });
}

/* ---------- the plant office ---------- */
function plant(t) {
  const alone = t < S[2];
  setA($$("pClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  setA($$("pClockH"), "transform", `rotate(${(t * 5 + 270).toFixed(1)})`);
  [["pqm", "qm", 270, 0], ["pme", "me", 590, 1], ["pop", "op", 1330, 2]].forEach(([id, who, x, k]) => {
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
  face(pid, t, { talk: talkOf("ph", t), mood: 0.9, shock: speaking("aud", t) ? 0.45 : 0, look: Math.sin(t * 0.9) * 0.7 });
  head(pid, Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("pph", 960, 1060 + bobY(t, 6), 1.12);
  for (let i = 0; i < 6; i++) setA($$("pCd" + i), "opacity", 0);
  for (let i = 0; i < 10; i++) {
    setA($$("pPp" + i), "transform", `translate(${(200 + hash(i, 11) * 1500).toFixed(1)},${(1010 + hash(i, 12) * 50).toFixed(1)}) rotate(${((hash(i, 13) - 0.5) * 80).toFixed(1)}) scale(1,.35)`);
    setA($$("pPp" + i), "opacity", 0.6);
  }
}

/* ---------- the dispatch bay ---------- */
function dispatch(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  for (let i = 0; i < 25; i++) setA($$("dC" + i), "opacity", 1);
  [23, 24].forEach((i) => setA($$("dG" + i), "opacity", 0));
  put($$("dPacked"), "500 ✓");
  setA($$("dPacked"), "fill", flash ? "#334155" : "#15803d");
  put($$("dClock"), flash ? "06:10" : "12:30");
  setA($$("dClock"), "fill", flash ? "#fde68a" : "#4ade80");
  // the truck leaves: last Thursday with the faulty batch, today with the replacement
  const off = flash ? smoother(prog(t, T.ship, T.ship + 3.0)) : clean ? smoother(prog(t, T.go + 0.4, T.go + 4.0)) : 0;
  const idle = Math.sin(t * 31) * 0.6;
  setA($$("dTruck"), "transform", `translate(${(1445 * 0.62 * off + 60 * off).toFixed(1)},${(603 * 0.62 * off + idle * (1 - off)).toFixed(1)}) scale(${(1 - 0.62 * off).toFixed(4)})`);
  ["dTailL", "dTailR"].forEach((id) => setA($$(id), "fill", off > 0 && off < 1 ? "#7f1d1d" : "#ef4444"));
  show($$("daud"), clean, "inline");
  show($$("dph"), clean, "inline");
  show($$("dqm"), clean, "inline");
  {
    const sp = speaking("aud2", t);
    arm("daudP", 1, sp ? -45 + Math.sin(t * 5) * 14 : -25);
    arm("daudP", -1, 25);
    face("daudP", t, { talk: talkOf("aud2", t), smile: 1, look: 0.8 });
    head("daudP", 0, sp ? Math.sin(t * 4) * 3 : 0);
    place("daud", 640, 1010 + bobY(t, 1), 1.0);
  }
  {
    const sp = speaking("ph", t);
    arm("dphP", 1, sp ? lerp(-25, -120, smoother(prog(t, C[14].s, C[14].s + 0.4))) : -25);
    arm("dphP", -1, 25);
    face("dphP", t, { talk: talkOf("ph", t), smile: 1, look: -0.8 });
    head("dphP", 0, sp ? Math.sin(t * 3) * 2 : -2);
    place("dph", 930, 1030 + bobY(t, 2), 1.02);
  }
  arm("dqmP", 1, -30);
  arm("dqmP", -1, 25);
  face("dqmP", t, { smile: 1, look: -0.8 });
  place("dqm", 1460, 1010 + bobY(t, 3), 1.0);
  place("dw1", 1096, 930 + bobY(t, 3), 0.62);
  arm("dw1P", 1, -60 + Math.sin(t * 3) * 10);
  arm("dw1P", -1, 20);
  face("dw1P", t, { mood: flash ? 0.3 : 0, smile: flash ? 0 : 1 });
  show($$("ddrv"), off <= 0, "inline");
  arm("ddrvP", 1, -20);
  arm("ddrvP", -1, 18);
  face("ddrvP", t, { smile: 1, look: -0.8 });
  place("ddrv", 1270, 910 + bobY(t, 4), 0.64);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the QC bench, the rejected batch
shot(0, "qc", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 980, 570)]);
shot(2.4, "qc", "tense", [key(2.4, 1.8, 1250, 600), key(4.2, 2.0, 1240, 600)], { whip: 1 });
shot(4.2, "qc", "tense", [key(4.2, 3.0, 975, 575), key(5.4, 3.3, 975, 572)], { whip: 1 });
shot(5.4, "qc", "tense", [key(5.4, 2.0, 900, 540), key(C[1].s - 0.15, 2.2, 902, 530)], { whip: 1, tag: "Quality Manager" });
shot(C[1].s - 0.15, "qc", "tense", [key(C[1].s - 0.15, 2.0, 1740, 560), key(S[1], 2.2, 1745, 550)], { whip: 1, tag: "Machine Operator" });
// 1: the auditor calls, the plant head answers
shot(S[1], "plant", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "plant", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Plant Head" });
// 2: five questions, no one record
shot(S[2], "factory", "tense", [key(S[2], 1.75, 1010, 630), key(C[5].s - 0.2, 1.95, 1000, 620)], { whip: 1, tag: "Maintenance Engineer" });
shot(C[5].s - 0.2, "qc", "cool", [key(C[5].s - 0.2, 1.6, 1060, 540), key(C[6].s - 0.2, 1.75, 1070, 530)], { whip: 1 });
shot(C[6].s - 0.2, "plant", "cool", [key(C[6].s - 0.2, 2.0, 1320, 660), key(C[7].s - 0.2, 2.2, 1325, 650)], { whip: 1 });
shot(C[7].s - 0.2, "plant", "cool", [key(C[7].s - 0.2, 2.0, 320, 660), key(C[8].s - 0.15, 2.2, 320, 650)], { whip: 1 });
shot(C[8].s - 0.15, "plant", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "plant", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: the auditor is at the gate
shot(S[3], "qc", "search", [key(S[3], 1.15, 1000, 600), key(C[9].s - 0.1, 1.3, 980, 590)], { whip: 1 });
shot(C[9].s - 0.1, "qc", "tense", [key(C[9].s - 0.1, 2.0, 900, 540), key(S[4], 2.25, 902, 530)], { whip: 1 });
// 4: the root cause (flashback, last Thursday)
shot(S[4], "factory", "flash", [key(S[4], 1.1, 1100, 560), key(T.alarm, 1.2, 1100, 560)]);
shot(T.alarm, "factory", "flash", [key(T.alarm, 1.25, 1350, 420), key(T.note - 0.1, 1.35, 1340, 430)]);
shot(T.note - 0.1, "factory", "flash", [key(T.note - 0.1, 1.45, 900, 590)], { insert: 1 });
shot(T.gauge, "qc", "flash", [key(T.gauge, 2.3, 1185, 500), key(T.ship, 2.7, 1185, 495)]);
shot(T.ship, "dispatch", "flash", [key(T.ship, 1.0, 960, 560), key(S[5], 1.08, 1000, 560)]);
// 5: the turning point
shot(S[5], "factory", "idle", [key(S[5], 1.05, 900, 580), key(T.synax, 1.16, 900, 590)], { manual: 1 });
shot(T.synax, "factory", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 560)], { network: 1 });
// 6: Synax ERP (the plant head in front, the factory out of focus)
shot(S[6], "factory", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same audit, under control
shot(S[7], "dispatch", "clean", [key(S[7], 1.1, 900, 600), key(C[13].s - 0.15, 1.4, 760, 640)]);
shot(C[13].s - 0.15, "dispatch", "clean", [key(C[13].s - 0.15, 2.1, 645, 655), key(C[14].s - 0.15, 2.2, 648, 648)], { tag: "Customer Auditor" });
shot(C[14].s - 0.15, "dispatch", "clean", [key(C[14].s - 0.15, 2.0, 930, 650), key(C[14].e + 0.2, 2.1, 935, 645)]);
shot(C[14].e + 0.2, "dispatch", "clean", [key(C[14].e + 0.2, 1.12, 1060, 570), key(S[8], 1.0, 1000, 560)]);
// 8: brand close
shot(S[8], "dispatch", "clean", [key(S[8], 1.0, 1000, 560)], { endcard: 1 });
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
const RECS = [["Cpu", "Machine", "On paper"], ["Wrench", "Maintenance", "Not logged"], ["Ruler", "Gauge", "Overdue"], ["SearchCheck", "Quality", "No trace"], ["ClipboardList", "CAPA", "None"]];
const NODES = [["Route", "Genealogy"], ["Cpu", "Live monitoring"], ["Wrench", "Maintenance"], ["Ruler", "Calibration"], ["SearchCheck", "NCR & CAPA"], ["BadgeCheck", "PPAP & FAIR"], ["Truck", "Dispatch release"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">NIGHT SHIFT NOTES</div><div class="pl">Machine 2</div><div class="pk">02:40</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Kept running · end of shift</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer auditor</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["StickyNote", "Notebook alarms"], ["BookOpen", "Log books"], ["Tag", "Paper stickers"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[330, 840], [660, 840], [920, 840], [1113, 480], [1827, 90], [1450, 470]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["Route", "Quality genealogy", rrow("f0", "Route card", "RC-2291", 0) + rrow("f0", "Machine", "M02", 1) + rrow("f0", "Operator", "Shift B", 2) + rrow("f0", "Material lot", "L-7741", 3)],
    ["Cpu", "Live monitoring", `<div class="big"><b id="f1n">0</b><span>% shift OEE</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Spindle alarm", "02:40 · logged", "now", "f1a")}`],
    ["Wrench", "Maintenance", row3("Machine M02", "Order raised", "now", "f2a") + row3("Last service", "Logged", "done", "f2b") + row3("History", "12 entries", "rel", "f2c")],
    ["Ruler", "Calibration", `<div class="quad">${[["Gauges", "48"], ["Due this week", "3"], ["Overdue", "1"], ["Calibrated", "44"]].map(([n, v], k) => `<div class="q${k === 2 ? " hi" : ""}" id="f3${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["SearchCheck", "NCR & CAPA", row3("Complaint", "Received", "rel") + row3("NCR", "Raised", "now") + `<div class="btn" id="f4b">${ic("Check")}<span id="f4t">Approve CAPA</span></div>`],
    ["Truck", "Dispatch release", rrow("f5", "Final inspection", "Passed", 0) + rrow("f5", "Quality release", "Signed", 1) + rrow("f5", "Gate exit", "Logged", 2)],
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
      const dof = sh.blur ? sh.blur : li === 0 ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "qc") qc(t, mode);
  if (sh.set === "factory") factory(t, mode);
  if (sh.set === "plant") plant(t);
  if (sh.set === "dispatch") dispatch(t, mode);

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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.alarm - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the audit
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(10, Math.round(lerp(120, 10, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const here = t >= C[9].s - 0.5;
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), here ? `${ic("Clock")}Auditor <b>at the gate</b>` : `${ic("Clock")}Audit in <b>${left} min</b>`);
  $("#timer").style.transform = `scale(${(1 + 0.02 * Math.max(0, Math.sin(t * 4.5))).toFixed(3)})`;

  // the auditor's call
  show($("#calls"), !!sh.call);
  if (sh.call) {
    const u = prog(t, T.call, T.call + 0.4);
    $("#call0").style.opacity = smoother(u) * (1 - smoother(prog(t, T.callEnd, T.callEnd + 0.2)));
    $("#call0").style.transform = `translateX(${((1 - eo(u)) * 60).toFixed(1)}px) rotate(${(Math.sin(t * 30) * (t < T.call + 0.8 ? 1.2 : 0)).toFixed(2)}deg)`;
    const tk = talkOf("aud", t);
    for (let k = 0; k < 7; k++) $("#cb" + k).style.height = (8 + tk * 34 * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 + k * 1.3)))).toFixed(0) + "px";
  }
  // five records
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // the alarm written in the notebook
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, T.note, T.gauge))).toFixed(4)})`;
    put($("#insHand"), "spindle alarm".slice(0, Math.floor(13.99 * prog(t, T.note + 0.2, T.write1))));
    const pu = prog(t, T.note + 0.2, T.write1);
    $("#insPen").style.transform = `translate(${(700 + pu * 520 + (pu > 0 && pu < 1 ? Math.sin(t * 30) * 6 : 0)).toFixed(1)}px,${(430 + (pu > 0 && pu < 1 ? Math.cos(t * 24) * 6 : 0) - (pu >= 1 ? 40 : 0)).toFixed(1)}px) rotate(28deg)`;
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
    ticks("f0", [CW(12, "route", 0), CW(12, "machine", 0), CW(12, "operator", 0), CW(12, "lot", 0)]);
    const c1 = smoother(prog(t, F[1] + 0.3, F[1] + 1.8));
    put($("#f1n"), String(Math.round(87 * c1)));
    $("#f1b").style.width = (87 * c1).toFixed(1) + "%";
    pulse1("f1a", CW(12, "alarm", 0, -0.1), 0.12);
    pulse1("f2a", CW(12, "raised", 0, -0.1), 0.12);
    pulse1("f2c", CW(12, "history", 0, -0.1), 0.12);
    pulse1("f32", CW(12, "due", 0, -0.1), 0.1);
    const ap = t >= T.capa;
    put($("#f4t"), ap ? "CAPA approved" : "Approve CAPA");
    $("#f4b").classList.toggle("on", ap);
    $("#f4b").style.transform = `scale(${(1 - 0.06 * Math.sin(Math.PI * prog(t, T.capa - 0.1, T.capa + 0.2))).toFixed(3)})`;
    ticks("f5", [CW(12, "quality", 1, -0.1), CW(12, "release", 0, 0), CW(12, "gate", 0, 0)]);
    const pu = smoother(prog(t, S[6], S[6] + 0.6));
    $("#pmOver").style.opacity = pu;
    $("#pmOver").style.transform = `translateX(${((1 - pu) * -60).toFixed(1)}px)`;
    arm("xpmP", 1, t >= T.capa - 0.4 && t < T.capa + 0.5 ? -45 : -25);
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
  sfx(0.2, "hum", 0.16);
  sfx(T.alert, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(4.2, "beep", 0.3);
  sfx(4.5, "beep", 0.3);
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2], "hum", 0.26);
  [C[5].s, C[6].s].forEach((x) => sfx(x + 0.4, "paper", 0.2));
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(T.siren, "siren", 0.25);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.alarm, "alarm", 0.22);
  sfx(T.note + 0.2, "scribble", 0.3);
  sfx(T.gauge + 0.3, "tink", 0.25);
  sfx(T.ship, "truck", 0.3);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.capa, "okbeep", 0.26);
  sfx(T.go + 0.4, "truck", 0.35);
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
