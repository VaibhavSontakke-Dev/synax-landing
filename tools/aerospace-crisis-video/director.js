/* Aerospace & Defence film, "The First Article" (Watch overview on the Aerospace & Defence page). The customer's quality
   representative is at the FAI bench and the first article fails: a bore is to revision C, the drawing is revision D. The
   customer's assembly line needs the brackets tomorrow and the 16:00 shipment cannot go without the sign-off. Engineering,
   production, stores and quality each hold a different record. Same 2.5D technique as the other films.
   Scenes: 0 the FAI bench, 1 the customer calls, 2 nobody can prove anything, 3 two hours left, 4 the root cause (flashback:
   a revision by email, an old traveler printed, a program not updated, a certificate in a box file), 5 the turning point,
   6 Synax ERP, 7 the same day, under control, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  recs: [0, 1, 2, 3].map((k) => C[8].s + 0.1 + k * 0.4), siren: S[3] + 0.9,
  fb: S[4] + 0.05, email: CW(10, "revision", 0, -0.3), write1: CW(10, "email", 0, 0.4), print: CW(10, "old", 0, -0.4), prog: CW(10, "machine", 0, -0.4), cert: CW(10, "material", 0, -0.4), fbEnd: S[5],
  manual: [CW(11, "part", 0, -0.1), CW(11, "right", 0, -0.2), CW(11, "wrong", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Contract", 0, -0.15), CW(12, "Part", 0, -0.15), CW(12, "route", 0, -0.4), CW(12, "FAIR", 0, -0.4), CW(12, "Genealogy", 0, -0.15), CW(12, "Then", 0, -0.15)],
  rel: CW(12, "release", 0, 0.1), go: CW(14, "Load", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { qc: { p: [0.7, 1, 1] }, office: { p: [0.75, 0.95, 1] }, factory: { p: [0.62, 0.86, 1] }, stores: { p: [0.75, 0.95, 1] }, plant: { p: [0.85, 1, 1] }, dispatch: { p: [0.7, 0.9, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("qc", 2, "qrep", "aud", 900, 880, 1.0);
addPerson("qc", 2, "qqm", "qm", 1800, 900, 0.95);
addPerson("office", 2, "oeng", "pl", 960, 930, 1.0);
addPerson("factory", 1, "fw1", "w1", 330, 885, 0.62);
addPerson("factory", 1, "fw2", "w2", 660, 885, 0.62);
addPerson("factory", 2, "fmach", "op", 920, 960, 0.95);
addPerson("stores", 2, "sstore", "store", 760, 1000, 1.0, "register");
addPerson("stores", 2, "sw1", "w1", 1180, 1000, 0.95);
addPerson("plant", 2, "pqm", "qm", 270, 1000, 1.0);
addPerson("plant", 2, "peng", "pl", 590, 1000, 1.0);
addPerson("plant", 2, "pph", "ph", 960, 1060, 1.12);
addPerson("plant", 2, "pmach", "op", 1330, 1000, 1.0);
addPerson("plant", 2, "pstore", "store", 1650, 1000, 1.0, "register");
addPerson("dispatch", 1, "dw1", "w1", 1096, 930, 0.62);
addPerson("dispatch", 1, "ddrv", "drv", 1270, 910, 0.64);
addPerson("dispatch", 2, "drep", "aud", 640, 1010, 1.0, "folder");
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
      const inner = name === "factory" || (name === "dispatch" && li === 1) ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["pphP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
  // the part tag and the traveler tag on the FAI bench, the dispatch board: this film's words
  $$("qTag").innerHTML = `<rect width="260" height="80" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><text x="18" y="30" font-size="18" font-weight="700" fill="#64748b" font-family="Inter,sans-serif">BRACKET BR-220 · REV D</text><text x="18" y="64" font-size="27" font-weight="800" fill="#0f2347" font-family="Inter,sans-serif">Ø 12.00 ± 0.02</text>`;
  $$("qSticker").innerHTML = `<path d="M70,0 L70,-24" stroke="#94a3b8" stroke-width="3"/><rect id="qStickerB" x="0" y="0" width="160" height="70" rx="8" fill="#fde68a" stroke="#d97706" stroke-width="3"/><text x="80" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e" font-family="Inter,sans-serif">TRAVELER</text><text id="qStickerT" x="80" y="54" text-anchor="middle" font-size="19" font-weight="800" fill="#b91c1c" font-family="Inter,sans-serif">REV C</text>`;
  $$("dBoard").innerHTML = `<rect x="430" y="150" width="520" height="280" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="6"/><text x="460" y="200" font-size="28" font-weight="800" fill="#0f2347" font-family="Inter,sans-serif">TODAY'S DISPATCH</text><rect x="460" y="220" width="460" height="4" fill="#cbd5e1"/><text x="460" y="268" font-size="26" font-weight="700" fill="#334155" font-family="Inter,sans-serif">Brackets BR-220</text><text x="920" y="268" text-anchor="end" font-size="26" font-weight="800" fill="#0f2347" font-family="Inter,sans-serif">120 pcs</text><text x="460" y="318" font-size="26" font-weight="700" fill="#334155" font-family="Inter,sans-serif">Truck leaves</text><text x="920" y="318" text-anchor="end" font-size="26" font-weight="800" fill="#b91c1c" font-family="Inter,sans-serif">16:00</text><text x="460" y="368" font-size="26" font-weight="700" fill="#334155" font-family="Inter,sans-serif">Status</text><text id="dPacked" x="920" y="368" text-anchor="end" font-size="30" font-weight="800" fill="#b91c1c" font-family="Inter,sans-serif">HOLD</text>`;
  $$("oCard").innerHTML = `<rect x="-66" y="-42" width="132" height="84" rx="5" fill="#fef9c3" stroke="#d6b98c" stroke-width="2"/><text x="-54" y="-18" font-size="13" font-weight="800" fill="#92400e" font-family="Inter,sans-serif">TRAVELER · BR-220</text><text x="-54" y="22" font-size="26" font-weight="800" fill="#b91c1c" font-family="Inter,sans-serif">REV C</text>`;
  $$("sSlip").innerHTML = `<rect x="-64" y="-36" width="128" height="72" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><text y="-10" text-anchor="middle" font-size="13" font-weight="800" fill="#334155" font-family="Inter,sans-serif">MATERIAL CERT</text><text y="16" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a" font-family="Inter,sans-serif">Heat 5521</text>`;
  EL.dPacked = undefined;
  EL.qStickerT = undefined;
  EL.qStickerB = undefined;
}

/* ---------- the FAI bench ---------- */
function qc(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const lcd = clean ? "12.00" : "12.08";
  if ($$("qLCD").textContent !== lcd) $$("qLCD").textContent = lcd;
  put($$("qStickerT"), clean ? "REV D ✓" : "REV C");
  setA($$("qStickerT"), "fill", clean ? "#15803d" : "#b91c1c");
  setA($$("qStickerB"), "fill", clean ? "#bbf7d0" : "#fde68a");
  show($$("qrep"), !flash, "inline");
  show($$("qqm"), !flash, "inline");
  const sp = speaking("rep", t);
  arm("qrepP", -1, 30);
  arm("qrepP", 1, sp ? -60 + Math.sin(t * 5) * 16 : -40);
  face("qrepP", t, { talk: talkOf("rep", t), mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: 0.3 });
  head("qrepP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("qrep", 900, 880 + bobY(t, 3), 1.0);
  const sq = speaking("qm", t);
  arm("qqmP", 1, sq ? -70 + Math.sin(t * 5) * 18 : mode === "search" ? -110 + Math.sin(t * 7) * 20 : -30);
  arm("qqmP", -1, 25);
  face("qqmP", t, { talk: talkOf("qm", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: -0.8, shock: !clean && t > 4.3 && t < 5.5 ? 0.4 : 0 });
  head("qqmP", 0, sq ? Math.sin(t * 4) * 3 : 0);
  place("qqm", 1800, 900 + bobY(t, 4), 0.95);
}

/* ---------- the engineering office ---------- */
function office(t, mode) {
  const flash = mode === "flash";
  setA($$("oClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  // the old traveler, printed in the flashback, lies on the desk
  setA($$("oCard"), "transform", `translate(820,612) rotate(-4) scale(1.3)`);
  setA($$("oCard"), "opacity", flash && t >= T.print ? 1 : 0);
  const sp = speaking("eng", t);
  arm("oengP", 1, sp ? -40 + Math.sin(t * 5) * 14 : flash ? -20 : -28);
  arm("oengP", -1, 28);
  face("oengP", t, { talk: talkOf("eng", t), mood: flash ? 0.2 : 0.7, look: 0.3 });
  head("oengP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("oeng", 960, 930 + bobY(t, 2), 1.0);
}

/* ---------- the machine: which program ran ---------- */
function factory(t, mode) {
  const clean = mode === "clean" || mode === "idle", flash = mode === "flash";
  const ang = t * 38;
  [0, 1, 2].forEach((k) => {
    const ph = ang + (k * Math.PI * 2) / 3;
    setA($$("fJ" + k), "y", (520 + Math.sin(ph) * 60).toFixed(1));
    setA($$("fJ" + k), "opacity", (0.35 + 0.65 * Math.max(0, Math.cos(ph))).toFixed(2));
  });
  setA($$("fTR"), "opacity", 0);
  setA($$("fTRglow"), "opacity", 0);
  setA($$("fTA"), "opacity", clean ? 0 : 0.9);
  setA($$("fTG"), "opacity", clean ? 1 : 0);
  // the screen shows revision D only once Synax is in (not yet at the turning point)
  const fixed = mode === "clean";
  const rev = fixed ? "REV D ✓" : "REV C";
  put($$("fScreen"), `<text x="1113" y="466" text-anchor="middle" font-size="15" font-weight="700" fill="#93c5fd" font-family="Inter,sans-serif">PROGRAM O-1042</text><text x="1113" y="508" text-anchor="middle" font-size="30" font-weight="800" fill="${fixed ? "#86efac" : "#fbbf24"}" font-family="Inter,sans-serif">${rev}</text>`);
  [0, 1, 2, 3, 4, 5].forEach((k) => setA($$("fSm" + k), "opacity", (0.25 + 0.35 * Math.abs(Math.sin(ang * 1.3 + k))).toFixed(2)));
  for (let i = 0; i < 12; i++) setA($$("fP" + i), "transform", `translate(${(((t * 90 + i * 100) % 1200) - 80).toFixed(1)},806)`);
  for (let i = 0; i < 16; i++) setA($$("fPl" + i), "opacity", 0);
  const sp = speaking("mach", t);
  arm("fmachP", 1, sp ? -95 + Math.sin(t * 5) * 16 : -60);
  arm("fmachP", -1, sp ? 40 - Math.sin(t * 5) * 14 : 15);
  face("fmachP", t, { talk: talkOf("mach", t), mood: clean ? 0 : 0.6, smile: clean ? 1 : 0, look: -0.4 });
  head("fmachP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("fmach", 920, 960 + bobY(t, 1), 0.95);
  [["fw1", 330, 0], ["fw2", 660, 1]].forEach(([id, x, k]) => {
    place(id, x, 885 + bobY(t, k), 0.62);
    arm(id + "P", 1, -55 + Math.sin(t * 2.5 + k) * 10);
    arm(id + "P", -1, 20);
    face(id + "P", t, { mood: clean ? 0 : 0.4, smile: clean ? 1 : 0 });
  });
}

/* ---------- stores: the certificate in a box file ---------- */
function stores(t, mode) {
  const flash = mode === "flash";
  show($$("sstore"), !flash, "inline");
  show($$("sw1"), flash, "inline");
  const sp = speaking("store", t);
  arm("sstoreP", 1, -28 + (sp ? Math.sin(t * 5) * 10 : 0));
  arm("sstoreP", -1, 28);
  face("sstoreP", t, { talk: talkOf("store", t), mood: 0.75, look: 0.3 });
  head("sstoreP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("sstore", 760, 1000 + bobY(t, 2), 1.0);
  // last time: a helper drops the certificate into the box file on the crate
  const drop = flash ? smoother(prog(t, T.cert, T.cert + 1.2)) : 1;
  place("sw1", 1300, 1000 + bobY(t, 3), 0.95);
  arm("sw1P", 1, flash ? lerp(-100, -40, drop) : -40);
  arm("sw1P", -1, 20);
  face("sw1P", t, { mood: 0.2, look: 0.8 });
  setA($$("sCrate"), "transform", "translate(1560,980)");
  setA($$("sSlip"), "transform", `translate(${(1500 + 60 * drop).toFixed(1)},${(760 + 120 * drop).toFixed(1)}) rotate(${(drop * 18).toFixed(1)})`);
  setA($$("sSlip"), "opacity", flash ? 1 - 0.6 * drop : 0);
}

/* ---------- the plant office ---------- */
function plant(t) {
  const alone = t < S[2];
  setA($$("pClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  setA($$("pClockH"), "transform", `rotate(${(t * 5 + 30).toFixed(1)})`);
  [["pqm", "qm", 270, 0], ["peng", "eng", 590, 1], ["pmach", "mach", 1330, 2], ["pstore", "store", 1650, 3]].forEach(([id, who, x, k]) => {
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

/* ---------- the dispatch bay ---------- */
function dispatch(t, mode) {
  const clean = mode === "clean";
  for (let i = 0; i < 25; i++) setA($$("dC" + i), "opacity", 1);
  [23, 24].forEach((i) => setA($$("dG" + i), "opacity", 0));
  const released = clean && t >= T.go;
  put($$("dPacked"), released ? "RELEASED ✓" : clean ? "SIGN-OFF" : "HOLD");
  setA($$("dPacked"), "fill", released ? "#15803d" : clean ? "#1d4ed8" : "#b91c1c");
  put($$("dClock"), clean ? "15:20" : "14:00");
  setA($$("dClock"), "fill", clean ? "#4ade80" : "#f87171");
  const off = clean ? smoother(prog(t, T.go + 0.6, T.go + 4.2)) : 0;
  const idle = Math.sin(t * 31) * 0.6;
  setA($$("dTruck"), "transform", `translate(${(1445 * 0.62 * off + 60 * off).toFixed(1)},${(603 * 0.62 * off + idle * (1 - off)).toFixed(1)}) scale(${(1 - 0.62 * off).toFixed(4)})`);
  ["dTailL", "dTailR"].forEach((id) => setA($$(id), "fill", off > 0 && off < 1 ? "#7f1d1d" : "#ef4444"));
  show($$("drep"), clean, "inline");
  show($$("dph"), clean, "inline");
  show($$("dqm"), clean, "inline");
  {
    const sp = speaking("rep", t);
    arm("drepP", 1, sp ? -45 + Math.sin(t * 5) * 14 : -25);
    arm("drepP", -1, 25);
    face("drepP", t, { talk: talkOf("rep", t), smile: 1, look: 0.8 });
    head("drepP", 0, sp ? Math.sin(t * 4) * 3 : 0);
    place("drep", 640, 1010 + bobY(t, 1), 1.0);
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
  arm("dw1P", 1, clean ? -60 + Math.sin(t * 3) * 10 : Math.sin(t * 6) * 24);
  arm("dw1P", -1, 20);
  face("dw1P", t, { mood: clean ? 0 : 0.7, smile: clean ? 1 : 0 });
  show($$("ddrv"), off <= 0, "inline");
  arm("ddrvP", 1, clean ? -20 : -140 + Math.sin(t * 9) * 24);
  arm("ddrvP", -1, 18);
  face("ddrvP", t, { mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: -0.8 });
  place("ddrv", 1270, 910 + bobY(t, 4), 0.64);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the FAI bench, the first article fails
shot(0, "qc", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 980, 570)]);
shot(2.4, "qc", "tense", [key(2.4, 3.0, 975, 575), key(4.2, 3.3, 975, 572)], { whip: 1 });
shot(4.2, "qc", "tense", [key(4.2, 2.4, 1500, 600), key(5.4, 2.6, 1505, 598)], { whip: 1 });
shot(5.4, "qc", "tense", [key(5.4, 2.0, 900, 540), key(C[1].s - 0.15, 2.2, 902, 530)], { whip: 1, tag: "Customer Quality Rep" });
shot(C[1].s - 0.15, "qc", "tense", [key(C[1].s - 0.15, 2.0, 1740, 560), key(S[1], 2.2, 1745, 550)], { whip: 1, tag: "Quality Manager" });
// 1: the customer's programme calls, the plant head answers
shot(S[1], "plant", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "plant", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Plant Head" });
// 2: two revisions, no proof
shot(S[2], "office", "cool", [key(S[2], 1.7, 960, 560), key(C[5].s - 0.2, 1.9, 960, 550)], { whip: 1, tag: "Engineering Lead" });
shot(C[5].s - 0.2, "factory", "tense", [key(C[5].s - 0.2, 1.75, 1010, 630), key(C[6].s - 0.2, 1.95, 1000, 620)], { whip: 1, tag: "Machinist" });
shot(C[6].s - 0.2, "stores", "cool", [key(C[6].s - 0.2, 1.8, 780, 680), key(C[7].s - 0.2, 2.0, 775, 670)], { whip: 1, tag: "Store Keeper" });
shot(C[7].s - 0.2, "plant", "cool", [key(C[7].s - 0.2, 2.0, 320, 660), key(C[8].s - 0.15, 2.2, 320, 650)], { whip: 1 });
shot(C[8].s - 0.15, "plant", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "plant", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: two hours left
shot(S[3], "dispatch", "search", [key(S[3], 1.15, 800, 560), key(C[9].s - 0.1, 1.3, 760, 540)], { whip: 1 });
shot(C[9].s - 0.1, "qc", "tense", [key(C[9].s - 0.1, 2.0, 1740, 560), key(S[4], 2.25, 1745, 548)], { whip: 1 });
// 4: the root cause (flashback, two weeks ago)
shot(S[4], "office", "flash", [key(S[4], 1.15, 960, 560), key(T.email - 0.1, 1.25, 960, 560)]);
shot(T.email - 0.1, "office", "flash", [key(T.email - 0.1, 1.45, 900, 590)], { insert: 1 });
shot(T.print, "office", "flash", [key(T.print, 1.9, 880, 560), key(T.prog, 2.2, 860, 580)]);
shot(T.prog, "factory", "flash", [key(T.prog, 2.0, 1080, 520), key(T.cert, 2.3, 1100, 500)]);
shot(T.cert, "stores", "flash", [key(T.cert, 1.6, 1350, 720), key(S[5], 1.9, 1450, 800)]);
// 5: the turning point
shot(S[5], "factory", "idle", [key(S[5], 1.05, 900, 580), key(T.synax, 1.16, 900, 590)], { manual: 1 });
shot(T.synax, "factory", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 560)], { network: 1 });
// 6: Synax ERP (the plant head in front, the factory out of focus)
shot(S[6], "factory", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same day, under control
shot(S[7], "dispatch", "clean", [key(S[7], 1.1, 900, 600), key(C[13].s - 0.15, 1.4, 760, 640)]);
shot(C[13].s - 0.15, "dispatch", "clean", [key(C[13].s - 0.15, 2.1, 645, 655), key(C[14].s - 0.15, 2.2, 648, 648)]);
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
const RECS = [["FileText", "Engineering", "Rev D"], ["Cpu", "Production", "Rev C"], ["Boxes", "Stores", "No cert"], ["SearchCheck", "Quality", "On paper"]];
const NODES = [["ClipboardCheck", "Contract review"], ["GitBranch", "Revisions"], ["Route", "Route card"], ["BadgeCheck", "FAIR register"], ["Network", "Genealogy"], ["Ruler", "Calibration"], ["Truck", "Dispatch release"]];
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
  $("#ins").innerHTML = `<div class="paper slip mail"><div class="ph">INBOX · DRAWING CHANGE</div><div class="pl">From: Engineering</div><div class="pk">Released</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Attached · BR-220 drawing</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer programme</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["Mail", "Email revisions"], ["Files", "Shared folders"], ["BookOpen", "Box files"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[330, 840], [660, 840], [920, 840], [1113, 480], [1827, 90], [1450, 470]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["ClipboardCheck", "Contract review", row3("Requirements", "Reviewed", "done", "f0a") + row3("Drawing", "Rev D", "now", "f0b") + row3("PO", "Accepted", "done", "f0c")],
    ["GitBranch", "Part revisions", rrow("f1", "Rev B", "Superseded", 0) + rrow("f1", "Rev C", "Superseded", 1) + rrow("f1", "Rev D", "Current", 2)],
    ["Route", "Route card", rrow("f2", "Op 10 · Turning", "Buy-off", 0) + rrow("f2", "Op 20 · Milling", "Buy-off", 1) + rrow("f2", "NC program", "Rev D", 2)],
    ["BadgeCheck", "FAIR register", `<div class="big"><b id="f3n">0</b><span>/ 46 characteristics</span></div><div class="mbar"><i id="f3b"></i></div>${row3("Revision", "D", "done", "f3s")}`],
    ["Network", "Genealogy", rrow("f4", "Material lot", "L-5521", 0) + rrow("f4", "Supplier", "Approved", 1) + rrow("f4", "Gauge", "Calibrated", 2)],
    ["Truck", "NCR, CAPA & release", row3("NCR", "Closed", "done") + row3("CAPA", "Approved", "done") + `<div class="btn" id="f5b">${ic("Check")}<span id="f5t">Release with COC</span></div>`],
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
      const dof = sh.blur ? sh.blur : li === 0 ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "qc") qc(t, mode);
  if (sh.set === "office") office(t, mode);
  if (sh.set === "factory") factory(t, mode);
  if (sh.set === "stores") stores(t, mode);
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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.email - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the shipment
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(120, Math.round(lerp(360, 120, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), `${ic("Clock")}Shipment in <b>${fmtLeft(left)}</b>`);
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
  // the revision email
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, T.email, T.print))).toFixed(4)})`;
    put($("#insHand"), "Rev D".slice(0, Math.floor(5.99 * prog(t, T.email + 0.2, T.write1))));
    $("#insPen").style.opacity = 0;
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
    pulse1("f0a", CW(12, "requirements", 0, -0.1), 0.1);
    pulse1("f0c", CW(12, "accepted", 0, -0.1), 0.1);
    ticks("f1", [F[1] + 0.5, F[1] + 0.8, CW(12, "current", 0, -0.1)]);
    ticks("f2", [CW(12, "stage", 0, -0.1), CW(12, "buy-offs", 0, 0.1), CW(12, "NC", 0, 0)]);
    const c3 = smoother(prog(t, F[3] + 0.3, F[3] + 2.0));
    put($("#f3n"), String(Math.round(46 * c3)));
    $("#f3b").style.width = 100 * c3 + "%";
    $("#f3s").style.opacity = smoother(prog(t, CW(12, "current", 1, -0.1), CW(12, "current", 1, 0.3)));
    ticks("f4", [CW(12, "lot", 0, 0), CW(12, "supplier", 0, 0), CW(12, "calibration", 0, 0)]);
    const ap = t >= T.rel;
    put($("#f5t"), ap ? "Released with COC" : "Release with COC");
    $("#f5b").classList.toggle("on", ap);
    $("#f5b").style.transform = `scale(${(1 - 0.06 * Math.sin(Math.PI * prog(t, T.rel - 0.1, T.rel + 0.2))).toFixed(3)})`;
    const pu = smoother(prog(t, S[6], S[6] + 0.6));
    $("#pmOver").style.opacity = pu;
    $("#pmOver").style.transform = `translateX(${((1 - pu) * -60).toFixed(1)}px)`;
    arm("xpmP", 1, t >= T.rel - 0.4 && t < T.rel + 0.5 ? -45 : -25);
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
  sfx(0.2, "hum", 0.14);
  sfx(T.alert, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(2.5, "beep", 0.3);
  sfx(2.8, "error", 0.22);
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2] + 0.3, "keys", 0.22);
  sfx(C[5].s, "hum", 0.22);
  sfx(C[6].s + 0.4, "paper", 0.2);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.4, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.email, "ping", 0.25);
  sfx(T.print + 0.2, "keys", 0.25);
  sfx(T.prog + 0.3, "beep", 0.2);
  sfx(T.cert + 0.3, "paper", 0.3);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.rel, "okbeep", 0.26);
  sfx(T.go + 0.6, "truck", 0.35);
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
