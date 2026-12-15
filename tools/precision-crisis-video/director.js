/* Precision film, "Every Piece Counts" (Watch overview on the Precision Components page). Month end at a job-work machine
   shop: the customer puts the payment on hold. They sent 2,000 forgings on challan, the invoices cover 1,700, and their
   ITC-04 closes at six. The other 300 are on the VMC cell (180), in the red reject bin after inspection (70) and back with
   the customer on a paper challan (50), but no two records agree. Its own sets: a VMC cell, a metrology lab with a CMM, the
   job-work inward bay and the job-work desk.
   Scenes: 0 the payment on hold, 1 the customer calls, 2 four counts, 3 one hour left, 4 the root cause (flashback), 5 the
   turning point, 6 Synax ERP, 7 the same evening, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  alert: 2.6, call: S[1] + 0.15, callEnd: C[2].e + 0.15, call2: C[13].s - 0.6, call2End: C[13].e + 0.2,
  recs: [0, 1, 2, 3].map((k) => C[8].s + 0.1 + k * 0.4),
  fb: S[4] + 0.05, bins: CW(10, "issued", 0, -0.3), copy: CW(10, "Counts", 0, -0.4), write1: CW(10, "sheet", 0, 0.4), rej: CW(10, "Rejects", 0, -0.4), ret: CW(10, "returns", 0, -0.5), fbEnd: S[5],
  manual: [CW(11, "material", 0, -0.1), CW(11, "never", 0, -0.2), CW(11, "record", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Customer", 0, -0.15), CW(12, "route", 0, -0.4), CW(12, "Inspection", 0, -0.15), CW(12, "Returns", 0, -0.15), CW(12, "balance", 0, -1.2), CW(12, "GST", 0, -0.6)],
  go: CW(14, "send", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { jwoffice: { p: [0.75, 0.95, 1] }, plant: { p: [0.85, 1, 1] }, inward: { p: [0.72, 0.92, 1] }, vmc: { p: [0.62, 0.86, 1] }, cmm: { p: [0.72, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("jwoffice", 2, "ojw", "jw", 900, 930, 1.0);
addPerson("plant", 2, "pjw", "jw", 270, 1000, 1.0);
addPerson("plant", 2, "pkeeper", "keeper", 590, 1000, 1.0);
addPerson("plant", 2, "pph", "ph", 960, 1060, 1.12);
addPerson("plant", 2, "psetter", "setter", 1330, 1000, 1.0);
addPerson("plant", 2, "pinsp", "insp", 1650, 1000, 1.0);
addPerson("inward", 2, "ikeeper", "keeper", 560, 1010, 1.0, "clipboard");
addPerson("inward", 2, "ijw", "jw", 360, 1010, 1.0, "tablet");
addPerson("inward", 2, "iph", "ph", 960, 1040, 1.05, "tablet");
addPerson("vmc", 1, "vw1", "w2", 640, 900, 0.66);
addPerson("vmc", 2, "vsetter", "setter", 1020, 960, 0.95);
addPerson("cmm", 2, "cinsp", "insp", 400, 960, 1.0);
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
      // in the VMC cell people stand in front of the machines; elsewhere behind the furniture of their layer
      const inner = name === "vmc" ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["pphP", "phone"], ["iphP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- the job-work desk ---------- */
function jwoffice(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  setA($$("oClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  // the spreadsheets: cells that do not match blink red
  for (let k = 0; k < 2; k++)
    for (let r = 1; r < 5; r++)
      for (let c = 0; c < 4; c++) {
        const bad = !clean && !flash && (r + c + k) % 3 === 0;
        setA($$(`jC${k}_${r}_${c}`), "fill", bad ? (Math.sin(t * 6 + r) > 0 ? "#fca5a5" : "#fecaca") : clean ? "#bbf7d0" : "#e2e8f0");
      }
  const sp = speaking("jw", t);
  arm("ojwP", 1, sp ? -50 + Math.sin(t * 5) * 16 : -28);
  arm("ojwP", -1, 28);
  face("ojwP", t, { talk: talkOf("jw", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: 0.5, shock: !clean && t > 3.0 && t < 5.2 ? 0.4 : 0 });
  head("ojwP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("ojw", 900, 930 + bobY(t, 2), 1.0);
}

/* ---------- the VMC cell ---------- */
function vmc(t, mode) {
  const clean = mode === "clean", flash = mode === "flash", idle = mode === "idle";
  // the spindle turns, the table feeds, chips fly
  for (let k = 0; k < 4; k++) setA($$("vSp" + k), "x", (1407 + ((k * 10 + t * 160) % 40)).toFixed(1));
  const feed = Math.sin(t * 0.9) * 30;
  setA($$("vTable"), "transform", `translate(${feed.toFixed(1)},0)`);
  setA($$("vHead"), "transform", `translate(0,${(Math.max(0, Math.sin(t * 1.8)) * 10).toFixed(1)})`);
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.6 + i * 0.1) % 1;
    setA($$("vCh" + i), "transform", `translate(${(1425 + feed + Math.cos(i * 2.1) * 120 * ph).toFixed(1)},${(596 - Math.sin(i * 1.3 + 1) * 80 * ph + 160 * ph * ph).toFixed(1)})`);
    setA($$("vCh" + i), "opacity", (1 - ph).toFixed(2));
  }
  setA($$("vTG"), "opacity", clean || idle ? 1 : 0);
  setA($$("vTA"), "opacity", clean || idle ? 0 : 0.9);
  // the pendant: the machine's own count; with Synax it is proposed and confirmed
  const count = flash ? 600 : 612;
  put($$("vScreen"), clean
    ? `<text x="85" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#93c5fd" ${'font-family="Inter,sans-serif"'}>COUNT · RC-7731</text><text x="85" y="78" text-anchor="middle" font-size="34" font-weight="800" fill="#86efac" font-family="Inter,sans-serif">612 ✓</text><text x="85" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#86efac" font-family="Inter,sans-serif">CONFIRMED</text>`
    : `<text x="85" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#93c5fd" font-family="Inter,sans-serif">CYCLES TODAY</text><text x="85" y="82" text-anchor="middle" font-size="38" font-weight="800" fill="#fbbf24" font-family="Inter,sans-serif">${count}</text>`);
  const sp = speaking("setter", t);
  const writing = flash && t >= T.copy && t < T.rej;
  arm("vsetterP", 1, writing ? -30 + Math.sin(t * 16) * 5 : sp ? -100 + Math.sin(t * 5) * 16 : -60);
  arm("vsetterP", -1, sp ? 40 - Math.sin(t * 5) * 14 : 15);
  face("vsetterP", t, { talk: talkOf("setter", t), mood: clean ? 0 : 0.6, smile: clean ? 1 : 0, look: 0.6 });
  head("vsetterP", 0, writing ? 8 : sp ? Math.sin(t * 4) * 3 : 0);
  place("vsetter", 1020, 960 + bobY(t, 1), 0.95);
  place("vw1", 640, 900 + bobY(t, 2), 0.66);
  arm("vw1P", 1, -50 + Math.sin(t * 2.5) * 10);
  arm("vw1P", -1, 20);
  face("vw1P", t, { mood: clean ? 0 : 0.4, smile: clean ? 1 : 0, look: 0.6 });
}

/* ---------- the metrology lab ---------- */
function cmm(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  // the bridge and the probe travel over the part
  const bx = Math.sin(t * 0.7) * 60, cx = 410 + Math.sin(t * 1.1) * 90, dz = Math.max(0, Math.sin(t * 2.2)) * 40;
  setA($$("cBridge"), "transform", `translate(${bx.toFixed(1)},0)`);
  setA($$("cCar"), "transform", `translate(${(580 + cx).toFixed(1)},300)`);
  setA($$("cRam"), "transform", `translate(0,${dz.toFixed(1)})`);
  setA($$("cProbe"), "fill", dz > 36 ? "#f87171" : "#dc2626");
  put($$("cRep"), `<text x="86" y="-164" font-size="13" font-weight="800" fill="#93c5fd" font-family="Inter,sans-serif">INSPECTION · RC-7731</text>${[0, 1, 2, 3, 4].map((i) => `<rect x="86" y="${-150 + i * 22}" width="${150 + (i % 2) * 40}" height="14" rx="3" fill="${!clean && i === 2 ? "#ef4444" : "#22c55e"}" opacity=".9"/>`).join("")}`);
  setA($$("cRedTag"), "opacity", clean ? 1 : 0);
  const sp = speaking("insp", t);
  show($$("cinsp"), !flash, "inline");
  arm("cinspP", 1, sp ? -60 + Math.sin(t * 5) * 16 : -35);
  arm("cinspP", -1, 25);
  face("cinspP", t, { talk: talkOf("insp", t), mood: clean ? 0 : 0.7, smile: clean ? 1 : 0, look: 0.8 });
  head("cinspP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("cinsp", 400, 960 + bobY(t, 3), 1.0);
}

/* ---------- the job-work inward bay ---------- */
function inward(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  for (let k = 0; k < 24; k++) put($$("iT" + k), clean ? `ID ${4401 + k * 80}` : flash ? "CUST A" : k % 5 === 2 ? "? pcs" : "CUST A");
  put($$("iScale"), "1,248 kg");
  setA($$("iScale"), "fill", clean ? "#4ade80" : "#f87171");
  const sp = speaking("store", t);
  arm("ikeeperP", 1, flash && t < T.copy ? -120 + Math.sin(t * 5) * 20 : sp ? -45 + Math.sin(t * 5) * 14 : -25);
  arm("ikeeperP", -1, 25);
  face("ikeeperP", t, { talk: talkOf("store", t), mood: clean ? 0 : flash ? 0.2 : 0.75, smile: clean ? 1 : 0, look: 0.5 });
  head("ikeeperP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  // last week he took the returned forgings to the shutter with a paper challan
  const atShutter = flash && t >= T.ret;
  if (atShutter) arm("ikeeperP", 1, -70);
  place("ikeeper", clean ? 1420 : atShutter ? 1390 : 560, 1010 + bobY(t, 2), 1.0);
  show($$("ijw"), clean, "inline");
  show($$("iph"), clean, "inline");
  arm("ijwP", 1, -30);
  arm("ijwP", -1, 25);
  face("ijwP", t, { smile: 1, look: 0.8 });
  place("ijw", 360, 1010 + bobY(t, 3), 1.0);
  const pid = "iphP", sph = speaking("ph", t);
  const onPhone = clean && t >= T.call2 && t < C[13].e + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sph ? lerp(-25, -120, smoother(prog(t, C[14].s, C[14].s + 0.4))) : -25);
  }
  arm(pid, -1, 25);
  face(pid, t, { talk: talkOf("ph", t), smile: 1, look: -0.4 });
  head(pid, 0, sph ? Math.sin(t * 3) * 2 : -2);
  place("iph", 960, 1040 + bobY(t, 4), 1.05);
}

/* ---------- the plant office ---------- */
function plant(t) {
  const alone = t < S[2];
  setA($$("pClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  setA($$("pClockH"), "transform", `rotate(${(t * 5 + 150).toFixed(1)})`);
  [["pjw", "jw", 270, 0], ["pkeeper", "store", 590, 1], ["psetter", "setter", 1330, 2], ["pinsp", "insp", 1650, 3]].forEach(([id, who, x, k]) => {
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
// 0: the job-work desk, the payment on hold
shot(0, "jwoffice", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 980, 570)]);
shot(2.4, "jwoffice", "tense", [key(2.4, 2.1, 1350, 540), key(4.2, 2.3, 1360, 540)], { whip: 1 });
shot(4.2, "jwoffice", "tense", [key(4.2, 1.9, 740, 610), key(5.4, 2.1, 745, 612)], { whip: 1 });
shot(5.4, "jwoffice", "tense", [key(5.4, 1.9, 920, 560), key(C[1].s - 0.15, 2.1, 920, 552)], { whip: 1, tag: "Job-Work Coordinator" });
shot(C[1].s - 0.15, "jwoffice", "tense", [key(C[1].s - 0.15, 1.5, 1100, 560), key(S[1], 1.7, 1080, 555)]);
// 1: the customer calls, the plant head answers
shot(S[1], "plant", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "plant", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Plant Head" });
// 2: four counts
shot(S[2], "inward", "tense", [key(S[2], 1.8, 640, 650), key(C[5].s - 0.2, 2.0, 630, 640)], { whip: 1, tag: "Inward Store Keeper" });
shot(C[5].s - 0.2, "vmc", "tense", [key(C[5].s - 0.2, 1.3, 1300, 560), key(C[6].s - 0.2, 1.42, 1300, 560)], { whip: 1, tag: "VMC Setter-Operator" });
shot(C[6].s - 0.2, "cmm", "cool", [key(C[6].s - 0.2, 1.25, 750, 600), key(C[7].s - 0.2, 1.38, 760, 600)], { whip: 1, tag: "CMM Inspector" });
shot(C[7].s - 0.2, "plant", "cool", [key(C[7].s - 0.2, 2.0, 320, 660), key(C[8].s - 0.15, 2.2, 320, 650)], { whip: 1 });
shot(C[8].s - 0.15, "plant", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "plant", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: one hour left
shot(S[3], "vmc", "search", [key(S[3], 1.1, 1100, 560), key(C[9].s - 0.1, 1.2, 1120, 560)], { whip: 1 });
shot(C[9].s - 0.1, "jwoffice", "tense", [key(C[9].s - 0.1, 1.9, 920, 560), key(S[4], 2.15, 920, 548)], { whip: 1 });
// 4: the root cause (flashback, every week)
shot(S[4], "inward", "flash", [key(S[4], 1.1, 760, 560), key(T.copy, 1.25, 700, 580)]);
shot(T.copy, "vmc", "flash", [key(T.copy, 1.3, 1300, 560), key(T.copy + 0.9, 1.35, 1300, 560)]);
shot(T.copy + 0.9, "vmc", "flash", [key(T.copy + 0.9, 1.45, 900, 590)], { insert: 1 });
shot(T.rej, "cmm", "flash", [key(T.rej, 1.9, 1190, 760), key(T.ret, 2.2, 1190, 770)]);
shot(T.ret, "inward", "flash", [key(T.ret, 1.6, 1450, 600), key(S[5], 1.9, 1500, 620)]);
// 5: the turning point
shot(S[5], "vmc", "idle", [key(S[5], 1.05, 960, 560), key(T.synax, 1.14, 980, 570)], { manual: 1 });
shot(T.synax, "vmc", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 560)], { network: 1 });
// 6: Synax ERP (the plant head in front, the cell out of focus)
shot(S[6], "vmc", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same evening, under control
shot(S[7], "inward", "clean", [key(S[7], 1.05, 960, 560), key(C[13].s - 0.6, 1.25, 900, 600)]);
shot(C[13].s - 0.6, "inward", "clean", [key(C[13].s - 0.6, 1.8, 960, 640), key(C[14].s - 0.15, 1.95, 962, 632)], { call2: 1 });
shot(C[14].s - 0.15, "inward", "clean", [key(C[14].s - 0.15, 2.0, 960, 650), key(C[14].e + 0.2, 2.1, 962, 645)]);
shot(C[14].e + 0.2, "inward", "clean", [key(C[14].e + 0.2, 1.12, 1000, 570), key(S[8], 1.0, 960, 560)]);
// 8: brand close
shot(S[8], "inward", "clean", [key(S[8], 1.0, 960, 560)], { endcard: 1 });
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
const RECS = [["Boxes", "Stores", "By the bin"], ["Cpu", "Machine", "612 vs 600"], ["SearchCheck", "Quality", "Red bin"], ["Receipt", "Accounts", "1,700"]];
const NODES = [["ScanLine", "Material ID"], ["Route", "Route card"], ["Cpu", "Machine count"], ["SearchCheck", "Inspection"], ["Truck", "Delivery challan"], ["Scale", "ITC-04 pack"], ["Receipt", "GST invoice"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">SHIFT SHEET · VMC-3</div><div class="pl">Night shift · RC-7731</div><div class="pk">Count</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Copied from the machine</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer materials</b><span id="callSt">Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["Boxes", "Bin issues"], ["Sheet", "Copied counts"], ["FileText", "Paper challans"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[225, 600], [595, 600], [920, 750], [1420, 520], [1755, 480], [1020, 700]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["ClipboardList", "Customer material", rrow("f0", "Challan CH-512", "2,000 pcs", 0) + rrow("f0", "Material ID", "4401–6400", 1) + rrow("f0", "Owner", "Customer A", 2)],
    ["Cpu", "Machine count", `<div class="big"><b id="f1n">0</b><span>cycles · VMC-3</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Operator", "Confirmed", "done", "f1s")}`],
    ["SearchCheck", "Inspection", `<div class="split"><div class="ok"><span>Accepted</span><b id="f2a">0</b></div><div class="rw"><span>Rejected</span><b id="f2r">0</b></div></div>${row3("RC-7731", "Recorded", "done", "f2s")}`],
    ["Truck", "Delivery challan", rrow("f3", "DC-88", "50 pcs", 0) + rrow("f3", "Material ID", "6351–6400", 1) + rrow("f3", "Status", "Returned", 2)],
    ["Scale", "Balance · 2,000 in", `<div class="quad">${[["Invoiced", "1,700"], ["In process", "180"], ["Rejected", "70"], ["Returned", "50"]].map(([n, v], k) => `<div class="q${k === 2 ? " hi" : ""}" id="f4${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["Receipt", "GST & Tally", rrow("f5", "GST invoice", "1,700 pcs", 0) + rrow("f5", "IRN", "Generated", 1) + rrow("f5", "E-way bill", "Ready", 2) + rrow("f5", "Tally voucher", "Sent", 3)],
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
const fmtN = (n) => n.toLocaleString("en-IN");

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
  if (sh.set === "jwoffice") jwoffice(t, mode);
  if (sh.set === "vmc") vmc(t, mode);
  if (sh.set === "cmm") cmm(t, mode);
  if (sh.set === "inward") inward(t, mode);
  if (sh.set === "plant") plant(t);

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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.copy - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to six o'clock
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(60, Math.round(lerp(180, 60, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), `${ic("Clock")}Reconcile by 18:00 · <b>${fmtLeft(left)}</b>`);
  $("#timer").style.transform = `scale(${(1 + 0.02 * Math.max(0, Math.sin(t * 4.5))).toFixed(3)})`;

  // the customer's calls (the hold, then the release)
  const callOn = !!(sh.call || sh.call2);
  show($("#calls"), callOn);
  if (callOn) {
    const a = sh.call ? T.call : T.call2, b = sh.call ? T.callEnd : T.call2End;
    const u = prog(t, a, a + 0.4);
    $("#call0").style.opacity = smoother(u) * (1 - smoother(prog(t, b, b + 0.2)));
    $("#call0").style.transform = `translateX(${((1 - eo(u)) * 60).toFixed(1)}px) rotate(${(Math.sin(t * 30) * (t < a + 0.8 ? 1.2 : 0)).toFixed(2)}deg)`;
    put($("#callSt"), sh.call2 ? "On the line" : "Calling");
    const tk = talkOf("cust", t);
    for (let k = 0; k < 7; k++) $("#cb" + k).style.height = (8 + tk * 34 * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 + k * 1.3)))).toFixed(0) + "px";
  }
  // four counts
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // the count copied by hand onto the shift sheet
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, sh.t0, T.rej))).toFixed(4)})`;
    put($("#insHand"), "600".slice(0, Math.floor(3.99 * prog(t, sh.t0 + 0.2, T.write1))));
    const pu = prog(t, sh.t0 + 0.2, T.write1);
    $("#insPen").style.transform = `translate(${(760 + pu * 240 + (pu > 0 && pu < 1 ? Math.sin(t * 30) * 6 : 0)).toFixed(1)}px,${(430 + (pu > 0 && pu < 1 ? Math.cos(t * 24) * 6 : 0) - (pu >= 1 ? 40 : 0)).toFixed(1)}px) rotate(28deg)`;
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
    ticks("f0", [CW(12, "challan", 0, 0), CW(12, "ID", 0, 0), CW(12, "piece", 0, 0)]);
    const c1 = smoother(prog(t, F[1] + 0.5, F[1] + 2.2));
    put($("#f1n"), String(Math.round(612 * c1)));
    $("#f1b").style.width = 100 * c1 + "%";
    $("#f1s").style.opacity = smoother(prog(t, CW(12, "confirm", 0, -0.1), CW(12, "confirm", 0, 0.3)));
    const c2 = smoother(prog(t, F[2] + 0.3, F[2] + 1.6));
    put($("#f2a"), fmtN(Math.round(1700 * c2)));
    put($("#f2r"), String(Math.round(70 * c2)));
    $("#f2s").style.opacity = smoother(prog(t, CW(12, "job", 0, -0.1), CW(12, "job", 0, 0.3)));
    ticks("f3", [CW(12, "delivery", 0, 0), CW(12, "challans", 1, 0), CW(12, "record", 0, 0)]);
    [0, 1, 2, 3].forEach((k) => pulse1("f4" + k, CW(12, "balance", 0, -0.2) + k * 0.15, 0.08));
    ticks("f5", [CW(12, "GST", 0, 0), CW(12, "IRN", 0, 0), CW(12, "e-way", 0, 0), CW(12, "Tally", 0, 0)]);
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
  sfx(0.2, "keys", 0.22);
  sfx(1.2, "phone2", 0.18);
  sfx(T.alert, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(C[4].s + 0.3, "clank2", 0.22);
  sfx(C[5].s - 0.2, "hum", 0.24);
  sfx(C[6].s, "beep", 0.18);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.2, "hum", 0.24);
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.bins, "clank2", 0.22);
  sfx(T.copy + 1.0, "scribble", 0.3);
  sfx(T.rej + 0.3, "clank", 0.25);
  sfx(T.ret + 0.3, "paper", 0.3);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(CW(12, "confirm", 0, 0), "okbeep", 0.22);
  sfx(T.call2 - 0.4, "phone", 0.14);
  sfx(CW(13, "released", 0, 0), "okbeep", 0.24);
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
