/* Plant Workforce film, "The Empty Station" (Watch overview on the Plant Workforce & HR solution page). Night shift, 22:30:
   line 3 stops. Two stations are empty, a press ran unattended, four operators went for tea at once, two were on leave that
   nobody planned for, and the gate register says 48 inside when the biometric says 41. The customer's trucks load at six.
   Sets of its own: assembly line 3, the night canteen and the shift office.
   Scenes: 0 the line stops, 1 the customer calls, 2 four records, 3 midnight, 4 the root cause (flashback), 5 the turning
   point, 6 Synax HRMS, 7 the same night, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  recs: [0, 1, 2, 3].map((k) => C[8].s + 0.1 + k * 0.4),
  fb: S[4] + 0.05, gate: CW(10, "gate", 0, -0.5), write1: CW(10, "hand", 0, 0.3), breaks: CW(10, "Breaks", 0, -0.3), leave: CW(10, "Leave", 0, -0.3), roster: CW(10, "roster", 0, -0.4), fbEnd: S[5],
  manual: [CW(11, "people", 0, -0.1), CW(11, "plan", 0, -0.2), CW(11, "not", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Biometric", 0, -0.15), CW(12, "break", 0, -0.4), CW(12, "Leave", 0, -0.15), CW(12, "Overtime", 0, -0.15), CW(12, "department", 0, -0.4), CW(12, "doing", 0, 0.2)],
  go: CW(14, "Tell", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { assembly: { p: [0.7, 0.9, 1] }, canteen: { p: [0.75, 0.95, 1] }, shiftoffice: { p: [0.75, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
const AW = ["w1", "w3", "op", "w4", "w2", "w1"];
AW.forEach((c, k) => addPerson("assembly", 1, "aw" + k, c, 184 + k * 290, 900, 0.8));
addPerson("assembly", 2, "asv", "sv", 1560, 1020, 1.0, "clipboard");
addPerson("assembly", 2, "aph", "ph", 1250, 1040, 1.05, "tablet");
[["w3", 470], ["w4", 650], ["w1", 1110], ["w2", 1290]].forEach(([c, x], k) => addPerson("canteen", 1, "kw" + k, c, x, 880, 0.8));
addPerson("canteen", 2, "ksv", "sv", 1580, 1010, 1.0, "clipboard");
addPerson("shiftoffice", 2, "osv", "sv", 270, 1000, 1.0);
addPerson("shiftoffice", 2, "ohr", "hr", 590, 1000, 1.0, "register");
addPerson("shiftoffice", 2, "oph", "ph", 960, 1060, 1.12);
addPerson("shiftoffice", 2, "oop", "op", 1330, 1000, 1.0);
addPerson("shiftoffice", 2, "ow", "w4", 1650, 1000, 1.0);
const HEADPROP = {
  phone: `<g transform="translate(46,0) rotate(-8)"><rect x="-10" y="-30" width="20" height="56" rx="6" fill="#1e293b"/><rect x="-7" y="-25" width="14" height="44" rx="3" fill="#60a5fa"/></g>`,
  cup: `<g transform="translate(0,138)"><path d="M-12,-10 L12,-10 L9,16 L-9,16Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/></g>`,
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
      // in the shift office people stand in front of the desk; elsewhere behind the furniture of their layer
      const inner = name === "shiftoffice" ? set[ln]() + ppl : ppl + set[ln]();
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["ophP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
  [0, 1, 2, 3].forEach((k) => $$("kw" + k + "P_aR").insertAdjacentHTML("beforeend", HEADPROP.cup));
}

/* ---------- assembly line 3 ---------- */
function assembly(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const empty = (k) => !clean && (k === 1 || k === 3);
  // the belt runs except while the line is stopped
  const run = clean || flash ? t * 70 : 0;
  for (let i = 0; i < 18; i++) setA($$("aP" + i), "transform", `translate(${(((i * 130 + run) % 2340) - 200).toFixed(1)},748)`);
  for (let k = 0; k < 6; k++) setA($$("aSl" + k), "fill", empty(k) ? "#ef4444" : "#22c55e");
  const beacon = !clean ? (Math.sin(t * 9) > 0 ? 1 : 0.2) : 0;
  setA($$("aBeacon"), "opacity", beacon);
  setA($$("aBeaconG"), "opacity", (beacon * 0.35).toFixed(2));
  setA($$("aRam"), "transform", `translate(0,${(Math.max(0, Math.sin(t * (flash ? 3 : 1.6))) * 30).toFixed(1)})`);
  put($$("aAct"), clean ? "1,180" : "540");
  setA($$("aAct"), "fill", clean ? "#4ade80" : "#f87171");
  AW.forEach((_, k) => {
    const id = "aw" + k, pid = id + "P";
    show($$(id), !empty(k), "inline");
    if (empty(k)) return;
    const sp = k === 2 && speaking("op", t);
    arm(pid, 1, sp ? -60 + Math.sin(t * 5) * 18 : clean || flash ? -40 + Math.sin(t * 4 + k) * 14 : -20);
    arm(pid, -1, clean || flash ? 40 - Math.sin(t * 4 + k) * 14 : 20);
    face(pid, t, { talk: k === 2 ? talkOf("op", t) : 0, mood: clean ? 0 : 0.7, smile: clean ? 1 : 0, look: Math.sin(t * 0.7 + k) * 0.6 });
    head(pid, 0, sp ? Math.sin(t * 4) * 3 : 6);
    place(id, 184 + k * 290, 900 + bobY(t, k), 0.8);
  });
  const ss = speaking("sv", t);
  show($$("asv"), !flash, "inline");
  arm("asvP", 1, ss ? -60 + Math.sin(t * 6) * 20 : -25);
  arm("asvP", -1, 24);
  face("asvP", t, { talk: talkOf("sv", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: -0.6, shock: !clean && t > 4.0 && t < 5.4 ? 0.4 : 0 });
  head("asvP", 0, ss ? Math.sin(t * 4) * 3 : 0);
  place("asv", 1560, 1020 + bobY(t, 2), 1.0);
  show($$("aph"), clean, "inline");
  const sp = speaking("ph", t);
  arm("aphP", 1, sp ? lerp(-25, -120, smoother(prog(t, C[14].s, C[14].s + 0.4))) : -25);
  arm("aphP", -1, 25);
  face("aphP", t, { talk: talkOf("ph", t), smile: 1, look: 0.6 });
  head("aphP", 0, sp ? Math.sin(t * 3) * 2 : -2);
  place("aph", 1250, 1040 + bobY(t, 3), 1.05);
}

/* ---------- the night canteen ---------- */
function canteen(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  setA($$("kClockM"), "transform", `rotate(${(180 + t * 6).toFixed(1)})`);
  setA($$("kClockH"), "transform", `rotate(${(330 + t * 0.5).toFixed(1)})`);
  setA($$("kTV"), "opacity", clean ? 1 : 0);
  setA($$("kNoteG"), "opacity", clean ? 0 : 1);
  [0, 1, 2, 3].forEach((k) => {
    const pid = "kw" + k + "P";
    show($$("kw" + k), !clean, "inline");
    arm(pid, 1, -120 + Math.sin(t * 1.5 + k) * 10);
    arm(pid, -1, 20);
    face(pid, t, { smile: 1, look: Math.sin(t * 0.8 + k) * 0.8 });
    head(pid, 0, Math.sin(t * 1.2 + k) * 4);
    place("kw" + k, [470, 650, 1110, 1290][k], 880 + bobY(t, k), 0.8);
  });
  const sp = speaking("sv", t);
  show($$("ksv"), !flash, "inline");
  arm("ksvP", 1, sp ? -95 + Math.sin(t * 6) * 18 : -30);
  arm("ksvP", -1, 24);
  face("ksvP", t, { talk: talkOf("sv", t), mood: 0.8, look: -0.8 });
  head("ksvP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("ksv", 1580, 1010 + bobY(t, 2), 1.0);
}

/* ---------- the shift office ---------- */
function shiftoffice(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const alone = t < S[2] || flash;
  setA($$("oClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  put($$("oLeaveP"), `<text x="115" y="-2" text-anchor="middle" font-size="15" font-weight="800" fill="${clean ? "#15803d" : "#b91c1c"}" font-family="Inter,sans-serif">${clean ? "APPROVED" : "PENDING"}</text>`);
  [["osv", "sv", 270, 0], ["ohr", "hr", 590, 1], ["oop", "op", 1330, 2], ["ow", "", 1650, 3]].forEach(([id, who, x, k]) => {
    const hide = alone && !(id === "ohr" && !flash && t >= S[2] - 1);
    show($$(id), !hide, "inline");
    if (hide) return;
    const pid = id + "P", sp = who && speaking(who, t);
    arm(pid, 1, sp ? -40 + Math.sin(t * 5 + k) * 16 : -22 + Math.sin(t * 1.6 + k) * 5);
    arm(pid, -1, sp ? 38 - Math.sin(t * 5 + k) * 12 : 22);
    face(pid, t, { talk: who ? talkOf(who, t) : 0, mood: 0.8, look: x < 960 ? 0.8 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 0.8 + k) * 2);
    place(id, x, 1000 + bobY(t, k), 1.0);
  });
  show($$("oph"), !flash, "inline");
  const pid = "ophP", sp = speaking("ph", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sp ? -70 + Math.sin(t * 5) * 22 : -15);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("ph", t), mood: 0.9, shock: speaking("cust", t) ? 0.45 : 0, look: Math.sin(t * 0.9) * 0.7 });
  head(pid, Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("oph", 960, 1060 + bobY(t, 6), 1.12);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: line 3 stops
shot(0, "assembly", "tense", [key(0, 1.0, 960, 540), key(2.4, 1.08, 980, 540)]);
shot(2.4, "assembly", "tense", [key(2.4, 2.0, 1540, 290), key(4.0, 2.15, 1540, 290)], { whip: 1 });
shot(4.0, "assembly", "tense", [key(4.0, 1.7, 1080, 590), key(5.4, 1.85, 1080, 590)], { whip: 1 });
shot(5.4, "assembly", "tense", [key(5.4, 1.8, 1540, 620), key(C[1].s - 0.15, 2.0, 1545, 612)], { whip: 1, tag: "Night Shift Supervisor" });
shot(C[1].s - 0.15, "assembly", "tense", [key(C[1].s - 0.15, 1.8, 790, 600), key(S[1], 2.0, 790, 594)], { whip: 1, tag: "Line Operator" });
// 1: the customer calls, the plant head answers
shot(S[1], "shiftoffice", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "shiftoffice", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Plant Head" });
// 2: four records
shot(S[2], "shiftoffice", "cool", [key(S[2], 2.0, 620, 660), key(C[5].s - 0.2, 2.15, 620, 652)], { whip: 1, tag: "HR Executive" });
shot(C[5].s - 0.2, "canteen", "tense", [key(C[5].s - 0.2, 1.45, 1420, 600), key(C[6].s - 0.2, 1.55, 1420, 600)], { whip: 1 });
shot(C[6].s - 0.2, "shiftoffice", "cool", [key(C[6].s - 0.2, 1.4, 860, 600), key(C[7].s - 0.2, 1.5, 860, 600)], { whip: 1 });
shot(C[7].s - 0.2, "shiftoffice", "cool", [key(C[7].s - 0.2, 2.0, 1330, 660), key(C[8].s - 0.15, 2.2, 1330, 650)], { whip: 1 });
shot(C[8].s - 0.15, "shiftoffice", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "shiftoffice", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: midnight
shot(S[3], "assembly", "search", [key(S[3], 1.05, 960, 540), key(C[9].s - 0.1, 1.15, 960, 540)], { whip: 1 });
shot(C[9].s - 0.1, "assembly", "tense", [key(C[9].s - 0.1, 1.8, 1540, 620), key(S[4], 2.0, 1545, 610)], { whip: 1 });
// 4: the root cause (flashback, every night)
shot(S[4], "assembly", "flash", [key(S[4], 1.05, 960, 540), key(T.gate, 1.1, 960, 540)]);
shot(T.gate, "assembly", "flash", [key(T.gate, 1.45, 900, 590)], { insert: 1 });
shot(T.breaks, "canteen", "flash", [key(T.breaks, 1.3, 900, 520), key(T.leave, 1.45, 920, 500)]);
shot(T.leave, "shiftoffice", "flash", [key(T.leave, 1.9, 1155, 560), key(T.roster, 2.1, 1155, 560)]);
shot(T.roster, "shiftoffice", "flash", [key(T.roster, 1.8, 1530, 290), key(S[5], 2.0, 1530, 290)]);
// 5: the turning point
shot(S[5], "assembly", "idle", [key(S[5], 1.05, 960, 540), key(T.synax, 1.12, 960, 540)], { manual: 1 });
shot(T.synax, "assembly", "clean", [key(T.synax, 1.0, 960, 540), key(S[6], 1.06, 960, 530)], { network: 1 });
// 6: Synax HRMS (the plant head in front, the line out of focus)
shot(S[6], "assembly", "clean", [key(S[6], 1.08, 1000, 540), key(S[7], 1.18, 1100, 540)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same night, under control
shot(S[7], "assembly", "clean", [key(S[7], 1.05, 960, 540), key(C[13].s - 0.15, 1.3, 1200, 600)]);
shot(C[13].s - 0.15, "assembly", "clean", [key(C[13].s - 0.15, 1.8, 1540, 620), key(C[14].s - 0.15, 1.95, 1545, 615)]);
shot(C[14].s - 0.15, "assembly", "clean", [key(C[14].s - 0.15, 2.0, 1250, 650), key(C[14].e + 0.2, 2.1, 1250, 645)]);
shot(C[14].e + 0.2, "assembly", "clean", [key(C[14].e + 0.2, 1.1, 1000, 540), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "assembly", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["Fingerprint", "Gate", "48 in"], ["Coffee", "Canteen", "Notebook"], ["CalendarDays", "Leave", "On paper"], ["ClipboardList", "Roster", "Guessed"]];
const NODES = [["Fingerprint", "Biometric attendance"], ["UserCheck", "Missing punch"], ["Coffee", "Break pass"], ["CalendarDays", "Leave approvals"], ["Timer", "Overtime approval"], ["ChartColumn", "Department KPIs"], ["ShieldCheck", "HRMS compliance"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">GATE REGISTER · NIGHT</div><div class="pl">Line 3 · 22:00</div><div class="pk">Inside</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Signed by hand at the gate</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer logistics</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["BookOpen", "Gate register"], ["StickyNote", "Break notebook"], ["FileText", "Paper leave"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[254, 560], [544, 560], [834, 560], [1124, 520], [1414, 560], [1540, 285]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["Fingerprint", "Biometric attendance", row3("Inside now", "41", "done", "f0a") + row3("Missing punch", "3", "bad", "f0b") + row3("Late in", "2", "now", "f0c")],
    ["Coffee", "Break pass", `<div class="big"><b id="f1n">0</b><span>/ 15 on break</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Line 3", "2 at a time", "rel", "f1s")}`],
    ["CalendarDays", "Leave approvals", rrow("f2", "Casual leave", "Approved", 0) + rrow("f2", "Earned leave", "Approved", 1) + rrow("f2", "Before the shift", "21:00", 2)],
    ["Timer", "Overtime for cover", `<div class="big"><b id="f3n">0</b><span>h approved</span></div><div class="mbar"><i id="f3b"></i></div>${row3("Supervisor", "Approved · 21:40", "done", "f3s")}`],
    ["ChartColumn", "Department KPIs", `<div class="quad">${[["Line 1", "98"], ["Line 2", "96"], ["Line 3", "92"], ["Packing", "97"]].map(([n, v], k) => `<div class="q${k === 2 ? " hi" : ""}" id="f4${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["UserCheck", "Line 3 tonight", rrow("f5", "ST-2", "Covered", 0) + rrow("f5", "ST-4", "Covered", 1) + rrow("f5", "Output", "On plan", 2)],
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
  if (sh.set === "assembly") assembly(t, mode);
  if (sh.set === "canteen") canteen(t, mode);
  if (sh.set === "shiftoffice") shiftoffice(t, mode);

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
  const left = Math.max(360, Math.round(lerp(450, 360, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), `${ic("Clock")}Trucks load at 06:00 · <b>${fmtLeft(left)}</b>`);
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
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, sh.t0, T.breaks))).toFixed(4)})`;
    put($("#insHand"), "48 in".slice(0, Math.floor(5.99 * prog(t, sh.t0 + 0.2, T.write1))));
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
    pulse1("f0b", CW(12, "missing", 0, -0.1), 0.12);
    pulse1("f0c", CW(12, "late", 0, -0.1), 0.12);
    const c1 = smoother(prog(t, F[1] + 0.4, F[1] + 1.6));
    put($("#f1n"), String(Math.round(2 * c1)));
    $("#f1b").style.width = (13 * c1).toFixed(1) + "%";
    pulse1("f1s", CW(12, "limit", 0, -0.1), 0.12);
    ticks("f2", [CW(12, "approved", 0, 0), CW(12, "before", 0, 0), CW(12, "policies", 0, 0)]);
    const c3 = smoother(prog(t, F[3] + 0.3, F[3] + 1.5));
    put($("#f3n"), String(Math.round(8 * c3)));
    $("#f3b").style.width = (60 * c3).toFixed(1) + "%";
    $("#f3s").style.opacity = smoother(prog(t, CW(12, "approved", 1, -0.1), CW(12, "approved", 1, 0.3)));
    pulse1("f42", CW(12, "KPIs", 0, -0.1), 0.1);
    ticks("f5", [F[5] + 0.2, F[5] + 0.5, F[5] + 0.8]);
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
  sfx(0.2, "motordown", 0.25);
  sfx(T.alert, "alarm", 0.16);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(C[4].s + 0.4, "paper", 0.2);
  sfx(C[5].s, "crowd", 0.2);
  sfx(C[6].s + 0.4, "paper", 0.2);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.gate + 0.2, "scribble", 0.3);
  sfx(T.breaks + 0.2, "crowd", 0.22);
  sfx(T.leave + 0.3, "paper", 0.25);
  sfx(T.roster + 0.3, "scribble", 0.22);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(CW(12, "approved", 1, 0), "okbeep", 0.22);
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
