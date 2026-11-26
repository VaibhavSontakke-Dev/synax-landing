/* Film 3, "The Missing Forty" (dialogue version, Watch overview 3). Evening dispatch: the truck leaves in thirty minutes and 40
   of the customer's 500 parts are missing; five departments have five records. Same 2.5D technique as films 1 and 2.
   Scenes: 0 the count, 1 the customer calls, 2 nobody's record agrees, 3 the driver cannot wait, 4 the root cause
   (flashback: a paper rework slip falls off a crate), 5 the turning point, 6 Synax, 7 the same evening, under control,
   8 brand close. Mouths follow the word timings in words.json. Helpers are in lib.js, art in art.js and art3.js. */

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
  empty: 3.0, walkie: C[1].s - 0.4, call: S[1] + 0.15, callEnd: C[2].e + 0.15,
  recs: [0, 1, 2, 3, 4].map((k) => C[8].s + 0.1 + k * 0.32), horn: S[3] + 1.1,
  fb: S[4] + 0.05, write0: CW(10, "forty", 0, -0.2), write1: CW(10, "rework", 0, 0.7), crate: CW(10, "crate", 0, -0.4), fall: CW(10, "slip", 1, -0.1), fbEnd: S[5],
  manual: [CW(11, "parts", 0, -0.1), CW(11, "lost", 0, -0.2), CW(11, "information", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Customer", 0, -0.15), CW(12, "machine", 0, -0.2), CW(12, "Inspection", 0, -0.15), CW(12, "balance", 0, -0.3), CW(12, "Synax", 0, -0.2), CW(12, "Then", 0, -0.15)],
  approve: CW(12, "approve", 0, 0.1), go: C[15].s - 0.2,
};

// where the slip ends up on the floor
const SLIPX = lerp(700, 1480, smoother(prog(T.fall, T.crate, T.crate + 2.6))) + 40;

/* ---------- sets and people ---------- */
const SETS = { dispatch: { p: [0.7, 0.9, 1] }, factory: { p: [0.62, 0.86, 1] }, stores: { p: [0.75, 0.95, 1] }, qc: { p: [0.7, 1, 1] }, plant: { p: [0.85, 1, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("dispatch", 1, "dw1", "w1", 1096, 930, 0.62);
addPerson("dispatch", 1, "ddrv", "drv", 1240, 900, 0.64);
addPerson("dispatch", 2, "ddisp", "disp", 640, 1010, 1.0, "clipboard");
addPerson("dispatch", 2, "dpm", "pm", 930, 1030, 1.02, "tablet");
addPerson("factory", 1, "fw1", "w1", 330, 885, 0.62);
addPerson("factory", 1, "fw2", "w2", 660, 885, 0.62);
addPerson("factory", 2, "fop", "op", 920, 960, 0.95);
addPerson("stores", 2, "ssto", "store", 760, 1000, 1.0, "register");
addPerson("stores", 2, "sw1", "w1", 1180, 1000, 0.95);
addPerson("stores", 2, "sw2", "w2", 300, 1000, 0.95);
addPerson("qc", 2, "qqi", "qi", 900, 880, 1.0);
addPerson("plant", 2, "pop", "op", 270, 1000, 1.0);
addPerson("plant", 2, "pqi", "qi", 590, 1000, 1.0);
addPerson("plant", 2, "ppm", "pm", 960, 1060, 1.12);
addPerson("plant", 2, "psto", "store", 1330, 1000, 1.0, "register");
addPerson("plant", 2, "pacc", "acc", 1650, 1000, 1.0, "invoice");
const HEADPROP = {
  walkie: `<g transform="translate(46,20) rotate(14)"><rect x="-13" y="-36" width="26" height="62" rx="6" fill="#1e293b"/><rect x="-5" y="-60" width="6" height="26" rx="2" fill="#334155"/><rect x="-8" y="-24" width="16" height="12" rx="2" fill="#60a5fa"/><circle cx="0" cy="8" r="6" fill="#475569"/></g>`,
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
      // in the dispatch bay and the stores people stand in front of the pallets and the table, behind the bollards and the crate
      const inner = name === "factory" ? set[ln]() + ppl : name === "dispatch" && li === 1 ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["ddispP", "walkie"], ["ppmP", "phone"], ["dpmP", "walkie"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
  $$("qqiP_aR").insertAdjacentHTML("beforeend", `<g transform="translate(0,138) rotate(-30)"><rect x="-4" y="-34" width="8" height="46" rx="3" fill="#1e3a8a"/><path d="M-4,12 L4,12 L0,22Z" fill="#334155"/></g>`);
}

/* ---------- the dispatch bay ---------- */
function dispatch(t, mode) {
  const clean = mode === "clean";
  for (let i = 0; i < 25; i++) setA($$("dC" + i), "opacity", clean || (i !== 23 && i !== 24) ? 1 : 0);
  const blink = !clean && t >= T.empty ? 0.45 + 0.55 * Math.max(0, Math.sin((t - T.empty) * 6)) : 0;
  [23, 24].forEach((i) => setA($$("dG" + i), "opacity", blink.toFixed(2)));
  put($$("dPacked"), clean ? "500 ✓" : "460");
  setA($$("dPacked"), "fill", clean ? "#15803d" : "#b91c1c");
  const mins = clean ? 40 : 30 + Math.round(20 * prog(t, 0, S[4]));
  const tc = `17:${String(clamp(mins, 30, 54))}`;
  put($$("dClock"), tc);
  setA($$("dClock"), "fill", clean ? "#4ade80" : "#f87171");
  // the truck: idles; at the end it drives away
  const off = clean ? smoother(prog(t, T.go, T.go + 3.6)) : 0;
  const idle = Math.sin(t * 31) * 0.6;
  setA($$("dTruck"), "transform", `translate(${(1445 * 0.62 * off + 60 * off).toFixed(1)},${(603 * 0.62 * off + idle * (1 - off)).toFixed(1)}) scale(${(1 - 0.62 * off).toFixed(4)})`);
  [["dTailL"], ["dTailR"]].forEach(([id]) => setA($$(id), "fill", off > 0 && off < 1 ? "#7f1d1d" : !clean && t > T.horn && t < T.horn + 1.2 ? (Math.sin(t * 20) > 0 ? "#fecaca" : "#ef4444") : "#ef4444"));
  // dispatch in-charge
  {
    const pid = "ddispP";
    const radio = (t >= T.walkie && t < C[1].e + 0.3) || (t >= C[9].s - 0.4 && t < C[9].e + 0.3 && mode !== "clean");
    const sp = speaking("disp", t);
    if (radio) holdToHead(pid, true);
    else {
      holdToHead(pid, false);
      arm(pid, 1, sp ? -50 + Math.sin(t * 6) * 20 : t < 5 ? -95 + Math.sin(t * 5) * 22 : -15);
    }
    arm(pid, -1, 24);
    face(pid, t, { talk: talkOf("disp", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: t < 5 ? Math.sin(t * 2.4) * 0.9 : clean ? 0.8 : 0.4, shock: !clean && t > 4.2 && t < 5.6 ? 0.5 : 0 });
    head(pid, 0, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
    place("ddisp", 640, 1010 + bobY(t, 1), 1.0);
  }
  // the manager is here only once things are under control
  {
    show($$("dpm"), clean, "inline");
    const pid = "dpmP";
    const sp = speaking("pm", t);
    arm(pid, 1, t >= C[14].s && t < C[14].e + 0.8 ? lerp(-25, -120, smoother(prog(t, C[14].s, C[14].s + 0.4))) : -25);
    arm(pid, -1, 25);
    setA($$(pid + "_hp"), "opacity", 0);
    face(pid, t, { talk: talkOf("pm", t), smile: 1, look: t > T.go - 0.4 ? 0.9 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 3) * 2 : -2);
    place("dpm", 930, 1030 + bobY(t, 2), 1.02);
  }
  // a helper and the driver
  {
    const w = Math.sin(t * 0.8) * 40;
    place("dw1", 1096 + (clean ? 0 : w * 0.3), 930 + bobY(t, 3), 0.62);
    arm("dw1P", 1, clean ? -60 + Math.sin(t * 3) * 10 : Math.sin(t * 6) * 24);
    arm("dw1P", -1, clean ? 20 : -Math.sin(t * 6) * 24);
    face("dw1P", t, { mood: clean ? 0 : 0.7, smile: clean ? 1 : 0 });
    show($$("ddrv"), !(clean && t > T.go - 0.3), "inline");
    const wave = !clean && t > T.horn && t < S[4];
    arm("ddrvP", 1, wave ? -140 + Math.sin(t * 9) * 24 : -20);
    arm("ddrvP", -1, 18);
    face("ddrvP", t, { mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: -0.8 });
    place("ddrv", 1270, 910 + bobY(t, 4), 0.64);
  }
}

/* ---------- factory: the machine ran its full count ---------- */
function factory(t) {
  const ang = t * 38;
  [0, 1, 2].forEach((k) => {
    const ph = ang + (k * Math.PI * 2) / 3;
    setA($$("fJ" + k), "y", (520 + Math.sin(ph) * 60).toFixed(1));
    setA($$("fJ" + k), "opacity", (0.35 + 0.65 * Math.max(0, Math.cos(ph))).toFixed(2));
  });
  [0, 1, 2, 3, 4, 5].forEach((k) => setA($$("fSm" + k), "opacity", (0.25 + 0.35 * Math.abs(Math.sin(ang * 1.3 + k))).toFixed(2)));
  put($$("fScreen"), `<text x="1113" y="466" text-anchor="middle" font-size="15" font-weight="700" fill="#93c5fd" font-family="Inter,sans-serif">CYCLES TODAY</text><text x="1113" y="508" text-anchor="middle" font-size="38" font-weight="800" fill="#86efac" font-family="Inter,sans-serif">500</text>`);
  for (let i = 0; i < 12; i++) setA($$("fP" + i), "transform", `translate(${(((t * 90 + i * 100) % 1200) - 80).toFixed(1)},806)`);
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 5), col = i % 5;
    setA($$("fPl" + i), "opacity", i < 9 ? 1 : 0);
    setA($$("fPl" + i), "transform", `translate(${22 + col * 22 + row * 9},${38 - row * 15})`);
  }
  const sp = speaking("op", t);
  arm("fopP", 1, sp ? -100 + Math.sin(t * 5) * 16 : -70);
  arm("fopP", -1, sp ? 45 - Math.sin(t * 5) * 14 : 15);
  face("fopP", t, { talk: talkOf("op", t), mood: 0.6, look: -0.4 });
  head("fopP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("fop", 920, 960 + bobY(t, 1), 0.95);
  [["fw1", 330, 0], ["fw2", 660, 1]].forEach(([id, x, k]) => {
    place(id, x, 885 + bobY(t, k), 0.62);
    arm(id + "P", 1, -55 + Math.sin(t * 2.5 + k) * 10);
    arm(id + "P", -1, 20);
    face(id + "P", t, { mood: 0.4 });
  });
}

/* ---------- stores ---------- */
function stores(t, mode) {
  const flash = mode === "flash";
  const search = mode === "search";
  show($$("ssto"), !flash, "inline");
  const sp = speaking("store", t);
  arm("sstoP", 1, search ? -110 + Math.sin(t * 7) * 24 : -28 + (sp ? Math.sin(t * 5) * 10 : 0));
  arm("sstoP", -1, 28);
  face("sstoP", t, { talk: talkOf("store", t), mood: 0.75, look: search ? Math.sin(t * 5) : 0.3 });
  head("sstoP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("ssto", 760, 1000 + bobY(t, 2), 1.0);
  // helpers: search the racks; in the flashback one of them pushes the crate away
  show($$("sw1"), flash || search, "inline");
  show($$("sw2"), search, "inline");
  const push = flash ? smoother(prog(t, T.crate, T.crate + 2.6)) : 1;
  const crateX = flash ? lerp(700, 1480, push) : 1560;
  if (flash) {
    const moving = push > 0 && push < 1;
    place("sw1", crateX - 260, 1000 - (moving ? Math.abs(Math.sin(t * 9)) * 7 : 0), 0.95);
    arm("sw1P", 1, -72);
    arm("sw1P", -1, -50);
  } else {
    place("sw1", 1180 + Math.sin(t * 1.7) * 60, 1000 + bobY(t, 3), 0.95);
    arm("sw1P", 1, -150 + Math.sin(t * 7) * 18);
    arm("sw1P", -1, 140 - Math.sin(t * 6) * 18);
  }
  face("sw1P", t, { mood: flash ? 0.3 : 0.8, look: 0.8 });
  place("sw2", 300 + Math.sin(t * 1.5) * 50, 1000 + bobY(t, 5), 0.95);
  arm("sw2P", 1, -140 + Math.sin(t * 6 + 1) * 20);
  arm("sw2P", -1, 120 - Math.sin(t * 7) * 20);
  face("sw2P", t, { mood: 0.8, look: -0.8 });
  setA($$("sCrate"), "transform", `translate(${crateX.toFixed(1)},980)`);
  // the slip hangs on the crate, then flutters to the floor and stays behind
  const f = flash ? prog(t, T.fall, T.fall + 1.1) : 1;
  const fallX = lerp(700, 1480, smoother(prog(T.fall, T.crate, T.crate + 2.6)));
  const x = f > 0 ? fallX + 40 + Math.sin(f * 7) * 40 * (1 - f) : crateX + 40;
  const y = f > 0 ? lerp(905, 1040, f * f) : 905;
  setA($$("sSlip"), "transform", `translate(${(flash ? x : 1000).toFixed(1)},${(flash ? y : 1042).toFixed(1)}) rotate(${(f > 0 ? Math.sin(f * 8) * 24 + f * 12 : 0).toFixed(1)}) scale(1,${(f >= 1 ? 0.55 : 1).toFixed(2)})`);
  setA($$("sSlip"), "opacity", flash ? 1 : 0);
}

/* ---------- the inspection bench ---------- */
function qc(t, mode) {
  const flash = mode === "flash";
  const lcd = $$("qLCD");
  if (lcd.textContent !== "25.40") lcd.textContent = "25.40";
  setA($$("qJaw"), "transform", "translate(0,0)");
  const sp = speaking("qi", t);
  arm("qqiP", -1, 34);
  arm("qqiP", 1, flash ? -46 + Math.sin(t * 14) * 6 : sp ? -60 + Math.sin(t * 5) * 16 : -40);
  face("qqiP", t, { talk: talkOf("qi", t), mood: flash ? 0.2 : 0.75, look: flash ? 0.5 : -0.2 });
  head("qqiP", 0, flash ? 5 : sp ? Math.sin(t * 4) * 3 : 0);
  place("qqi", 900, 880 + bobY(t, 3), 1.0);
}

/* ---------- the plant office ---------- */
function plant(t) {
  const alone = t < S[2];
  setA($$("pClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  setA($$("pClockH"), "transform", `rotate(${(t * 5 + 120).toFixed(1)})`);
  [["pop", "op", 270, 0], ["pqi", "qi", 590, 1], ["psto", "store", 1330, 2], ["pacc", "acc", 1650, 3]].forEach(([id, who, x, k]) => {
    show($$(id), !alone, "inline");
    if (alone) return;
    const pid = id + "P", sp = speaking(who, t);
    arm(pid, 1, sp ? -40 + Math.sin(t * 5 + k) * 16 : -22 + Math.sin(t * 1.6 + k) * 5);
    arm(pid, -1, sp ? 38 - Math.sin(t * 5 + k) * 12 : 22);
    face(pid, t, { talk: talkOf(who, t), mood: 0.8, look: x < 960 ? 0.8 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 0.8 + k) * 2);
    place(id, x, 1000 + bobY(t, k), 1.0);
  });
  const pid = "ppmP", sp = speaking("pm", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sp ? -70 + Math.sin(t * 5) * 22 : -15);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("pm", t), mood: 0.9, shock: speaking("cust", t) ? 0.45 : 0, look: Math.sin(t * 0.9) * 0.7 });
  head(pid, Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("ppm", 960, 1060 + bobY(t, 6), 1.12);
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
// 0: the count
shot(0, "dispatch", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 1000, 570)]);
shot(2.4, "dispatch", "tense", [key(2.4, 1.6, 700, 800), key(4.2, 1.95, 890, 830)], { whip: 1 });
shot(4.2, "dispatch", "tense", [key(4.2, 3.4, 260, 245), key(5.4, 3.7, 260, 243)], { whip: 1 });
shot(5.4, "dispatch", "tense", [key(5.4, 2.0, 640, 660), key(C[1].s - 0.15, 2.2, 645, 650)], { whip: 1, tag: "Dispatch In-charge" });
shot(C[1].s - 0.15, "dispatch", "tense", [key(C[1].s - 0.15, 1.35, 800, 680), key(S[1], 1.5, 780, 670)]);
// 1: the customer calls, the manager answers
shot(S[1], "plant", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "plant", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Plant Manager" });
// 2: five departments, five records
shot(S[2], "factory", "tense", [key(S[2], 1.75, 1010, 630), key(C[5].s - 0.2, 1.95, 1000, 620)], { whip: 1, tag: "Machine Operator" });
shot(C[5].s - 0.2, "stores", "cool", [key(C[5].s - 0.2, 1.8, 780, 680), key(C[6].s - 0.2, 2.0, 775, 670)], { whip: 1, tag: "Store Keeper" });
shot(C[6].s - 0.2, "qc", "cool", [key(C[6].s - 0.2, 1.7, 900, 560), key(C[7].s - 0.2, 1.9, 900, 550)], { whip: 1, tag: "Quality Inspector" });
shot(C[7].s - 0.2, "plant", "cool", [key(C[7].s - 0.2, 2.0, 1630, 660), key(C[8].s - 0.15, 2.2, 1630, 650)], { whip: 1, tag: "Accounts Executive" });
shot(C[8].s - 0.15, "plant", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "plant", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: the search, the horn, the driver
shot(S[3], "stores", "search", [key(S[3], 1.15, 800, 620), key(T.horn, 1.3, 860, 620)], { whip: 1 });
shot(T.horn, "dispatch", "tense", [key(T.horn, 1.9, 1400, 560), key(C[9].s - 0.1, 2.05, 1360, 580)], { whip: 1 });
shot(C[9].s - 0.1, "dispatch", "tense", [key(C[9].s - 0.1, 2.1, 640, 655), key(S[4], 2.3, 642, 645)], { whip: 1 });
// 4: the root cause (flashback)
shot(S[4], "qc", "flash", [key(S[4], 1.3, 900, 600), key(T.write0 - 0.1, 1.45, 900, 590)]);
shot(T.write0 - 0.1, "qc", "flash", [key(T.write0 - 0.1, 1.45, 900, 590)], { insert: 1 });
shot(T.crate - 0.3, "stores", "flash", [key(T.crate - 0.3, 1.3, 760, 760), key(T.fall + 0.2, 1.4, SLIPX - 60, 800)]);
shot(T.fall + 1.0, "stores", "flash", [key(T.fall + 1.0, 1.9, SLIPX, 900), key(S[5], 2.8, SLIPX, 985)]);
// 5: the turning point
shot(S[5], "dispatch", "idle", [key(S[5], 1.05, 900, 580), key(T.synax, 1.16, 900, 590)], { manual: 1 });
shot(T.synax, "dispatch", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 560)], { network: 1 });
// 6: Synax (the manager in front, the bay out of focus)
shot(S[6], "dispatch", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same evening, under control
shot(S[7], "dispatch", "clean", [key(S[7], 1.15, 780, 610), key(C[14].s - 0.15, 1.6, 790, 660)]);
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
const RECS = [["Cpu", "Machine", "500"], ["BookOpen", "Stores", "500"], ["StickyNote", "Quality", "On a slip"], ["Receipt", "Accounts", "500"], ["Truck", "Dispatch", "460"]];
const NODES = [["ClipboardList", "Customer challan"], ["ScanLine", "Material ID"], ["Route", "Route card"], ["Cpu", "Machine count"], ["SearchCheck", "Inspection"], ["Truck", "Dispatch"], ["Receipt", "GST invoice"]];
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
const row3 = (icon, name, st, c, id = "") => `<div class="prow"><span>${name}</span><i class="st ${c}"${id ? ` id="${id}"` : ""}>${st}</i></div>`;
function buildOverlays() {
  $("#ins").innerHTML = `<div class="paper slip"><div class="ph">REWORK SLIP</div><div class="pl">Order 4471</div><div class="pk">Quantity</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Kept aside · 09:40</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["StickyNote", "Paper slips"], ["BookOpen", "Separate registers"], ["PhoneCall", "Phone calls"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[230, 840], [410, 840], [590, 840], [770, 840], [950, 840], [1445, 470]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["ClipboardList", "Customer material", row3("", "Challan CH-208", "500 pcs", "now") + row3("", "Material ID", "M-7741", "rel") + row3("", "Order 4471", "Received", "done")],
    ["Cpu", "Machine count", `<div class="big"><b id="f1n">0</b><span>/ 500 pcs</span></div><div class="mbar"><i id="f1b"></i></div>${row3("", "Operator", "Confirmed", "done", "f1s")}`],
    ["SearchCheck", "Inspection", `<div class="split"><div class="ok"><span>Accepted</span><b id="f2a">0</b></div><div class="rw"><span>Rework</span><b id="f2r">0</b></div></div>${row3("", "Order 4471", "Recorded", "done", "f2s")}`],
    ["Scale", "Material balance", `<div class="quad">${[["Received", "500"], ["Finished", "460"], ["In rework", "40"], ["Returned", "0"]].map(([n, v], k) => `<div class="q${k === 2 ? " hi" : ""}" id="f3${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["Sparkles", "Synax AI", `<div class="ai"><p>Order 4471: 40 pcs are in rework. Dispatch is due today.</p><p class="pr">Proposed: finish rework first</p></div><div class="btn" id="f4b">${ic("Check")}<span id="f4t">Approve</span></div>`],
    ["Truck", "Dispatch", ["Packing", "GST invoice", "IRN", "E-way bill"].map((n, k) => `<div class="rrow" id="f5${k}"><span class="tk" id="f5t${k}">${ic("Check")}</span>${n}</div>`).join("")],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:${560 + (k % 3) * 450}px;top:${150 + Math.floor(k / 3) * 400}px"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  $("#pmOver").innerHTML = `<svg viewBox="0 0 520 1080" width="520" height="1080" overflow="visible"><g id="xpm" transform="translate(270,1180) scale(1.55)">${ART.person("xpmP", ART.castO("pm", "tablet"))}</g></svg>`;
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
      const insertBg = sh.set === "dispatch" && cy < 400; // the clock close-up: the wall is the subject
      const dof = sh.blur ? sh.blur : li === 0 && !insertBg ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "dispatch") dispatch(t, mode);
  if (sh.set === "factory") factory(t);
  if (sh.set === "stores") stores(t, mode);
  if (sh.set === "qc") qc(t, mode);
  if (sh.set === "plant") plant(t);

  // lighting
  const flash = mode === "flash";
  $("#world").style.filter = flash ? "sepia(.75) saturate(.55) contrast(1.05) brightness(.95)" : mode === "cool" || mode === "search" ? "saturate(.75) brightness(.94)" : mode === "idle" ? "saturate(.55) brightness(.8)" : mode === "clean" ? "brightness(1.12) saturate(1.05)" : "none";
  const redOn = mode === "tense" ? 0.28 + 0.3 * prog(t, T.empty, S[4]) : mode === "search" ? 0.3 : 0;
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

  // role tags and the countdown
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(4, Math.round(lerp(30, 5, prog(t, C[1].e, C[9].s))));
  const cd = t > C[1].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[1].s + 0.6, C[1].s + 1.1)) : 0;
  put($("#timer"), `${ic("Clock")}Truck leaves in <b>${left} min</b>`);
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
  // five records
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // the slip being written
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, T.write0, T.crate))).toFixed(4)})`;
    put($("#insHand"), "40 pcs".slice(0, Math.floor(6.99 * prog(t, T.write0, T.write1))));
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
    const c1 = smoother(prog(t, F[1] + 0.3, F[1] + 2.2));
    put($("#f1n"), String(Math.round(500 * c1)));
    $("#f1b").style.width = 100 * c1 + "%";
    $("#f1s").style.opacity = smoother(prog(t, CW(12, "confirms", 0, -0.1), CW(12, "confirms", 0, 0.3)));
    const c2 = smoother(prog(t, F[2] + 0.3, F[2] + 1.6));
    put($("#f2a"), String(Math.round(460 * c2)));
    put($("#f2r"), String(Math.round(40 * c2)));
    $("#f2s").style.opacity = smoother(prog(t, CW(12, "job", 0, -0.1), CW(12, "job", 0, 0.3)));
    ["received", "finished", "rework", "returned"].forEach((wd, k) => ($("#f3" + k).style.opacity = (0.25 + 0.75 * smoother(prog(t, CW(12, wd, 0, -0.1), CW(12, wd, 0, 0.25)))).toFixed(3)));
    const ap = t >= T.approve;
    put($("#f4t"), ap ? "Approved" : "Approve");
    $("#f4b").classList.toggle("on", ap);
    $("#f4b").style.transform = `scale(${(1 - 0.06 * Math.sin(Math.PI * prog(t, T.approve - 0.1, T.approve + 0.2))).toFixed(3)})`;
    ["packing", "GST", "IRN", "e-way"].forEach((wd, k) => {
      const u = prog(t, CW(12, wd, 0, 0.05), CW(12, wd, 0, 0.35));
      $("#f5t" + k).style.transform = `scale(${back(u).toFixed(3)})`;
      $("#f5t" + k).style.opacity = u > 0 ? 1 : 0;
    });
    const pu = smoother(prog(t, S[6], S[6] + 0.6));
    $("#pmOver").style.opacity = pu;
    $("#pmOver").style.transform = `translateX(${((1 - pu) * -60).toFixed(1)}px)`;
    arm("xpmP", 1, t >= T.approve - 0.4 && t < T.approve + 0.5 ? -45 : -25);
    arm("xpmP", -1, 25);
    face("xpmP", t, { smile: 1, look: 0.8 });
    head("xpmP", 0, -4);
  }
  // end card
  const ec = sh.endcard ? smoother(prog(t, S[8], S[8] + 0.7)) : 0;
  $("#end").style.opacity = ec;
  const e1 = prog(t, CW(16, "answers", 0, -0.3), CW(16, "answers", 0, 0.4)), e2 = prog(t, CW(16, "machine", 0, -0.4), CW(16, "machine", 0, 0.3));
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
  [0.4, 1.3, 2.2].forEach((x) => sfx(x, "reverse", 0.2));
  sfx(T.empty, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(4.2, "clockt", 0.35);
  sfx(5.4, "hit", 0.35);
  sfx(T.walkie, "squelch", 0.3);
  sfx(C[1].e + 0.05, "squelch", 0.25);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2], "hum", 0.28);
  [C[5].s, C[6].s].forEach((x) => sfx(x + 0.4, "paper", 0.2));
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  [0.2, 0.55, 0.9].forEach((x) => sfx(S[3] + x, "clank2", 0.22));
  sfx(T.horn, "horn", 0.4);
  sfx(C[9].s - 0.35, "squelch", 0.25);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.write0, "scribble", 0.3);
  sfx(T.crate, "roll", 0.3);
  sfx(T.fall, "paper", 0.3);
  sfx(T.fall + 1.1, "hit", 0.35);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.approve, "okbeep", 0.26);
  ["packing", "GST", "IRN", "e-way"].forEach((wd) => sfx(CW(12, wd, 0, 0.1), "ping", 0.18));
  sfx(T.go, "truck", 0.35);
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
