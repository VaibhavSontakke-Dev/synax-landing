/* Project Management film, "The Contract That Ended on Friday" (Watch overview on /products/project-management). Monday, rain:
   twelve engineers are locked out of a metro depot because their contract ended on Friday, and the first test train runs
   tonight. The contract was in an email, two teams thought the other was renewing it, four timesheets and two invoices are
   missing. The date was never a secret; nobody was warned. With Synax the project is a train on a line of six stations, the
   signal comes thirty days early, and the barrier opens. Scenes: 0 locked out, 1 until noon, 2 who was watching, 3 nobody was
   warned, 4 the date in the folder (flashback), 5 the days line up, 6 the line, 7 renewed, 8 brand close. Helpers are in lib.js,
   art in art*.js. */

/* ---------- the clip timeline ---------- */
const GAP = [0, 0.4, 0.5, 1.2, 0.6, 0.5, 0.5, 0.7, 1.2, 1.5, 1.2, 3.8, 2.0, 0.6, 1.1, 2.6];
const C = [];
CLIPS.forEach((cl, k) => {
  const w = WORDS[k];
  const speech = w[w.length - 1].t + w[w.length - 1].d - w[0].t;
  const s = k === 0 ? 2.6 : C[k - 1].e + GAP[k];
  C.push({ who: cl.who, s, e: s + speech, file: s - w[0].t });
});
const TOTAL = C[C.length - 1].e + 2.6;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function CW(k, word, nth = 0, off = 0) {
  const ws = WORDS[k].filter((x) => norm(x.w) === norm(word));
  if (!ws.length) throw new Error("word not found: " + k + " " + word);
  return C[k].file + ws[Math.min(nth, ws.length - 1)].t + off;
}
const S = [0, C[2].s - 0.3, C[3].s - 0.6, C[7].s - 0.3, C[9].s - 0.8, C[10].s - 0.5, C[11].s - 1.3, C[12].s - 1.2, C[15].s - 0.6, TOTAL];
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
  alert: 0.5,
  bub: [CW(4, "email", 0, -0.1), CW(5, "sales", 0, -0.1), CW(6, "invoices", 0, -0.1)], said: [CW(7, "date"), CW(7, "timesheets"), CW(7, "invoices")], warned: CW(7, "And", 0, -0.2),
  mail: CW(9, "email", 0, -0.45), fold: CW(9, "folder", 0, -0.45), days: CW(9, "days", 0, -0.35), zero: CW(9, "And", 0, -0.1), ended: CW(9, "word", 0, 0),
  synax: CW(10, "Synax", 0, -0.35),
  feats: [CW(11, "Set", 0, 0), CW(11, "dates", 0, -0.25), CW(11, "Your", 0, -0.1), CW(11, "Timesheets", 0, -0.1), CW(11, "see", 0, -0.25), CW(11, "signals", 0, -0.35)],
  sig: CW(12, "ends", 0, -0.3), doc: CW(12, "renewal", 0, -0.2), sign: C[13].s - 0.35, renewed: C[13].s + 0.55,
  gate: C[13].e + 0.5, open: CW(14, "Twelve", 0, -0.7), full: CW(14, "lights", 0, 0.2), night: CW(14, "And", 0, -0.35), train: CW(14, "train", 0, -0.35),
};
const D = ART.DESKS;

/* ---------- where the project is on its line ---------- */
const path = (legs, x0) => (t) => {
  let x = x0, v = 0;
  for (const [a, b, to] of legs) {
    if (t < a) break;
    const u = prog(t, a, b);
    const from = x;
    x = lerp(from, to, smoother(u));
    v = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
  }
  return { x, v };
};
const TOKX = (k) => D[k] - 130;
const RIDE = T.feats.map((tf, k) => [k ? tf - 0.75 : S[6] - 0.2, tf + 0.2, TOKX(k)]);
const lapAt = path(RIDE, -900);

/* ---------- sets and people ---------- */
const SETS = {
  gate: { p: [0.8, 1, 1.1], L: ["bg", "mid", "fg"] },
  pmo: { p: [0.85, 0.95, 1], L: ["bg", "mid", "fg"] },
  cal: { p: [0.6, 1, 1], L: ["bg", "mid", "fg"] },
  line: { p: [0.6, 1, 1, 1.3], L: ["bg", "mid", "desk", "fg"] },
};
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
const CREW = ["w2", "jen", "w1", "op", "w4", "jen"], CREWX = [-250, -90, 70, 230, 390, 590];
addPerson("gate", 1, "jgd", "jgd", 1090, 1010, 1.0);
addPerson("gate", 1, "jcl", "jcl", 1400, 1010, 1.0, "tablet");
CREW.forEach((c, i) => addPerson("gate", 1, "jw" + i, c, CREWX[i], 1010 + (i % 2) * 24, 1.0));
addPerson("pmo", 1, "jpc", "jpc", 480, 1010, 1.0, "clipboard");
addPerson("pmo", 1, "jdr", "jdr", 830, 1030, 1.05);
addPerson("pmo", 1, "jpm", "jpm", 1180, 1010, 1.0);
addPerson("pmo", 1, "jfi", "jfi", 1490, 1010, 1.0, "report");
["jpc", "jdr", "jpm", "jen", "jfi", "jpc"].forEach((c, k) => addPerson("line", 1, "xt" + k, c, D[k] + 130, 800, 0.95));
function buildSets() {
  const host = $("#world");
  for (const [name, cfg] of Object.entries(SETS)) {
    const set = ART.sets[name];
    const g = document.createElement("div");
    g.className = "set";
    g.id = "set_" + name;
    cfg.layers = cfg.L.map((ln, li) => {
      const d = document.createElement("div");
      d.className = "layer";
      const ppl = PEOPLE.filter((p) => p.set === name && p.layer === li)
        .map((p) => `<g id="${p.id}" transform="translate(${p.x},${p.y}) scale(${p.s})">${ART.person(p.id + "P", ART.castO(p.cast, p.front))}</g>`).join("");
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${set[ln]()}${ppl}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
}

/* ---------- shared motion ---------- */
// a person who talks with both hands; `go` (0..1) makes them walk or run on the spot they are placed at
function person(id, who, t, x, y, s, look, clean, k, o = {}) {
  const pid = id + "P", sp = who && speaking(who, t), go = o.go || 0, f = o.fast ? 15 : 10;
  const ph = t * f + k;
  setA($$(pid + "_legs"), "transform", `skewX(${(Math.sin(ph) * 17 * go).toFixed(1)})`);
  const gx = (a, b) => lerp(a, b, go);
  if (o.type && !sp) {
    arm(pid, 1, 28 + Math.sin(t * 19 + k) * 5);
    arm(pid, -1, -28 + Math.sin(t * 23 + k) * 5);
  } else if (o.carry) {
    arm(pid, 1, 34 + Math.sin(ph) * 5 * go);
    arm(pid, -1, -34 + Math.sin(ph) * 5 * go);
  } else {
    arm(pid, 1, o.point != null ? o.point : gx(sp ? -66 + Math.sin(t * 5 + k) * 22 : -24 + Math.sin(t * 1.3 + k) * 4, Math.sin(ph) * 44));
    arm(pid, -1, gx(sp ? 42 - Math.sin(t * 4 + k) * 14 : 23, -Math.sin(ph) * 44));
  }
  face(pid, t, { talk: who ? talkOf(who, t) : 0, mood: clean ? 0 : o.mood == null ? 0.85 : o.mood, smile: clean ? 1 : 0, look, shock: o.shock || 0 });
  head(pid, 0, sp ? Math.sin(t * 4 + k) * 4 : Math.sin(t * 1.1 + k) * 1.6);
  const bob = bobY(t, k) - Math.abs(Math.sin(ph)) * 16 * go;
  setA($$(id), "transform", `translate(${x.toFixed(1)},${(y + bob).toFixed(1)}) rotate(${((o.lean || 0) * go).toFixed(2)}) scale(${s})`);
}
const popScale = (t, t0, d = 0.45) => (t < t0 ? 0 : back(prog(t, t0, t0 + d)));

/* ---------- the depot gate ---------- */
function gate(t, mode) {
  const clean = mode === "clean";
  const nt = clean ? smoother(prog(t, T.night, T.night + 0.7)) : 0;
  setA($$("jDay"), "opacity", clean ? 1 : 0);
  setA($$("jSun"), "opacity", clean ? 1 : 0);
  setA($$("jSun"), "cy", (150 + nt * 500).toFixed(1));
  setA($$("jNight"), "opacity", nt.toFixed(2));
  setA($$("jCld"), "opacity", clean ? 0 : 1);
  setA($$("jCld"), "transform", `translate(${(Math.sin(t * 0.3) * 60).toFixed(1)},0)`);
  setA($$("jRain"), "opacity", clean ? 0 : 0.55);
  setA($$("jRain"), "transform", `translate(${(-((t * 1500) % 1300) * 0.2).toFixed(1)},${((t * 1500) % 1300).toFixed(1)})`);
  const run = clean ? Math.pow(prog(t, T.train, T.train + 2.4), 2) * 3600 : 0;
  setA($$("jTrn"), "transform", `translate(${(900 + run).toFixed(1)},0)`);
  // the barrier, the reader and the board
  const up = clean ? back(prog(t, T.open, T.open + 0.7)) : 0;
  setA($$("jArm"), "transform", `translate(1226,730) rotate(${(up * 82 + (clean ? 0 : Math.sin(t * 12) * 0.5)).toFixed(1)})`);
  const n = clean ? Math.round(12 * prog(t, T.open + 0.4, T.full)) : 0, ok = clean && t > T.open;
  put($$("jBd"), ok ? `${n} / 12` : clean ? "WELCOME" : "NO ENTRY");
  put($$("jBs"), clean ? "Contract renewed" : "Contract ended on Friday");
  setA($$("jBd"), "fill", clean ? "#4ade80" : "#f87171");
  setA($$("jBs"), "fill", clean ? "#bbf7d0" : "#fecaca");
  setA($$("jBd"), "opacity", clean ? 1 : (0.6 + 0.4 * Math.sin(t * 6)).toFixed(2));
  const bl = Math.sin(t * (clean ? 14 : 9)) > 0 ? 1 : 0.3;
  setA($$("jLed"), "fill", clean ? "#22c55e" : "#ef4444");
  setA($$("jLed"), "opacity", bl);
  setA($$("jLedG"), "fill", clean ? "#22c55e" : "#ef4444");
  setA($$("jLedG"), "opacity", (bl * 0.35).toFixed(2));
  // the team: outside in the rain, then through the gate
  CREW.forEach((_, i) => {
    const t0 = T.open + 0.25 + (5 - i) * 0.24, u = clean ? prog(t, t0, t0 + 3.0) : 0, e = u * (0.55 + 0.45 * u);
    const lead = i === 5, x = CREWX[i] + e * 2300;
    person("jw" + i, lead ? "eng" : "", t, x, 1010 + (i % 2) * 24 + (u > 0 ? 34 : 0), 1.0, lead ? 0.7 : 0.6, clean, i * 1.3, { go: u > 0 && u < 1 ? Math.min(1, u * 9) : 0, fast: 1, lean: 5, mood: 0.8,
      point: !clean && !lead && i % 2 ? -140 + Math.sin(t * 3 + i) * 10 : null });
    show($$("jw" + i), u < 1, "inline");
  });
  person("jgd", "grd", t, 1090, 1010, 1.0, -0.8, clean, 2, { point: clean && ok && t < T.night ? -118 + Math.sin(t * 6) * 14 : null, mood: 0.5 });
  person("jcl", "cl", t, 1400, 1010, 1.0, -0.7, clean, 3);
}

/* ---------- the project office ---------- */
function pmo(t, mode) {
  const clean = mode === "clean";
  setA($$("jWn"), "fill", clean ? "#7dd3fc" : "#64748b");
  setA($$("jWr"), "opacity", clean ? 0 : 0.7);
  setA($$("jWr"), "transform", `translate(0,${((t * 700) % 470).toFixed(1)})`);
  const ren = clean && t >= T.renewed, g = clean ? smoother(prog(t, T.renewed, T.renewed + 0.7)) : 0;
  setA($$("jPb2"), "width", (380 + g * 400).toFixed(1));
  setA($$("jPb2"), "fill", ren ? "#4ade80" : clean ? "#f59e0b" : "#7f1d1d");
  const nx = clean ? 810 : 1086;
  setA($$("jNow"), "x", nx);
  const blink = Math.sin(t * 8) > 0 ? 1 : 0.35;
  setA($$("jEnd"), "opacity", clean ? 0 : blink);
  const sk = clean && !ren ? popScale(t, T.sig) : 0;
  setA($$("jSig"), "transform", `translate(${(1175 + Math.sin(t * 26) * 3 * (1 - prog(t, T.sig, T.sig + 1.2))).toFixed(1)},325) scale(${Math.max(0, sk).toFixed(3)}) translate(-1175,-325)`);
  setA($$("jRen"), "opacity", smoother(prog(t, T.renewed + 0.35, T.renewed + 0.7)) * (clean ? 1 : 0));
  // the renewal, signed
  const dk = clean ? popScale(t, T.doc) * (1 - smoother(prog(t, C[13].e - 0.3, C[13].e + 0.2))) : 0;
  setA($$("jDoc"), "transform", `translate(${(645 + prog(t, C[13].e - 0.3, C[13].e + 0.2) * 500).toFixed(1)},765) rotate(${(Math.sin(t * 2) * 2 - 4).toFixed(2)}) scale(${(Math.max(0, dk) * 0.74).toFixed(3)})`);
  setA($$("jSgn"), "stroke-dashoffset", (420 * (1 - prog(t, T.sign, T.sign + 0.8))).toFixed(1));
  person("jpc", "pc", t, 480, 1010, 1.0, 0.6, clean, 1);
  person("jdr", "dir", t, 830, 1030, 1.05, speaking("pc", t) ? -0.7 : 0.6, clean, 2, { shock: !clean && t > S[2] && t < C[3].s + 1 ? 0.4 : 0, point: clean && t > T.sign && t < T.sign + 0.85 ? 62 + Math.sin(t * 26) * 7 : null });
  person("jpm", "pm", t, 1180, 1010, 1.0, -0.6, clean, 3);
  person("jfi", "fin", t, 1490, 1010, 1.0, -0.7, clean, 4);
  [480, 1180, 1490].forEach((x, i) => {
    const k = clean ? 0 : popScale(t, T.bub[i]), hit = Math.sin(Math.PI * prog(t, T.said[i] - 0.1, T.said[i] + 0.5));
    setA($$("jB" + i), "transform", `translate(${x},${(492 + Math.sin(t * 2 + i) * 5 - hit * 22).toFixed(1)}) rotate(${(Math.sin(t * 2.3 + i) * 2).toFixed(2)}) scale(${(Math.max(0, k) * (1 + hit * 0.2)).toFixed(3)})`);
  });
}

/* ---------- the contract in the email in the folder, and the days ---------- */
const PAGE_AT = (i) => lerp(T.days + 0.55, T.zero, (i + 1) / 30);
function cal(t, mode) {
  const clean = mode === "clean";
  const m = smoother(prog(t, T.mail, T.mail + 0.55)), f = smoother(prog(t, T.fold, T.fold + 0.55)), away = smoother(prog(t, T.days, T.days + 0.45));
  const wob = Math.sin(t * 1.8) * 2, hide = away >= 1 ? 0 : 1;
  // each one closes over the last
  const env = (1 - 0.5 * f) * (1 - 0.6 * away), fol = 1.25 * (1 - 0.6 * away), up = -760 * away;
  const cy = 540 + f * 10 + up;
  setA($$("jCn"), "transform", `translate(960,${(cy + m * 20 * env).toFixed(1)}) rotate(${wob.toFixed(2)}) scale(${(Math.max(0, popScale(t, S[4] + 0.25)) * lerp(1.3, 0.74, m) * (1 - 0.5 * f) * (1 - 0.6 * away)).toFixed(3)})`);
  ["jEb", "jEf"].forEach((id) => { setA($$(id), "transform", `translate(960,${(cy + (1 - m) * 700).toFixed(1)}) rotate(${wob.toFixed(2)}) scale(${(1.35 * env).toFixed(3)})`); setA($$(id), "opacity", hide * (m > 0 ? 1 : 0)); });
  ["jFb", "jFf"].forEach((id) => { setA($$(id), "transform", `translate(960,${(cy + (1 - f) * 760).toFixed(1)}) scale(${fol.toFixed(3)})`); setA($$(id), "opacity", hide * (f > 0 ? 1 : 0)); });
  setA($$("jCn"), "opacity", hide);
  // the calendar sheds its pages
  const left = PAGE_AT(-1) > t ? 30 : Math.max(0, 30 - Array.from({ length: 30 }, (_, i) => PAGE_AT(i)).filter((x) => t >= x).length);
  const ck = popScale(t, T.days + 0.1) * (clean ? 1 - smoother(prog(t, T.synax, T.synax + 0.4)) : 1);
  const shiver = left > 0 && left < 30 ? Math.sin(t * 50) * 3 : 0;
  setA($$("jCal"), "transform", `translate(${(960 + shiver).toFixed(1)},540) scale(${Math.max(0, ck).toFixed(3)})`);
  put($$("jDl"), String(left));
  setA($$("jDl"), "fill", left > 10 ? "#0f172a" : "#dc2626");
  for (let i = 0; i < 30; i++) {
    const t0 = PAGE_AT(i), u = eo(prog(t, t0, t0 + 1.3)), on = t >= t0;
    const sx = 960 + (hash(i, 3) < 0.5 ? -1 : 1) * (360 + hash(i, 5) * 640), sy = 90 + hash(i, 7) * 900, sr = (hash(i, 9) - 0.5) * 300;
    const g = clean ? smoother(prog(t, T.synax + 0.1 + i * 0.035, T.synax + 1.0 + i * 0.035)) : 0, arc = Math.sin(Math.PI * g);
    const gx = 960 + ((i % 10) - 4.5) * 164, gy = 250 + Math.floor(i / 10) * 132;
    const px = lerp(960, sx, u) + Math.sin(t * 1.3 + i) * 14, py = lerp(640, sy, u) - Math.sin(Math.PI * u) * 160 + Math.cos(t * 1.1 + i) * 10;
    setA($$("jP" + i), "opacity", on ? lerp(0.75, 1, g).toFixed(2) : 0);
    setA($$("jP" + i), "transform", `translate(${lerp(px, gx, g).toFixed(1)},${(lerp(py, gy, g) - arc * 90).toFixed(1)}) rotate(${(sr * u * (1 - g) + arc * 180).toFixed(1)}) scale(${lerp(0.9, 1, g).toFixed(3)})`);
    setA($$("jPr" + i), "fill", clean && i === 0 && t > T.synax + 2.1 ? "#fde68a" : "#f8fafc");
  }
  const st = clean ? 0 : popScale(t, T.ended, 0.3);
  setA($$("jSt"), "opacity", st > 0 ? 1 : 0);
  setA($$("jSt"), "transform", `translate(960,560) rotate(-12) scale(${(st > 0 ? 1 + 1.4 * (1 - Math.min(1, st)) : 1).toFixed(3)})`);
  const bk = clean ? popScale(t, T.synax + 2.1) : 0;
  setA($$("jBel"), "transform", `translate(222,150) rotate(${(Math.sin(t * 22) * 16 * Math.exp(-Math.max(0, t - T.synax - 2.1) * 0.7)).toFixed(1)}) scale(${Math.max(0, bk).toFixed(3)})`);
}

/* ---------- the line ---------- */
function line(t) {
  const L = lapAt(t);
  for (let k = 0; k < 6; k++) {
    const there = t >= T.feats[k] + 0.15;
    setA($$("jBg" + k), "fill", there ? (k === 5 ? "#d97706" : "#16a34a") : "#0b1220");
    setA($$("jBg" + k), "opacity", there ? 1 : 0.55);
    const hit = Math.sin(Math.PI * prog(t, T.feats[k], T.feats[k] + 0.6));
    setA($$("jIc" + k), "transform", `translate(-150,450) rotate(${(k === 5 && there ? Math.sin(t * 16) * 12 : Math.sin(t * 2 + k) * 4 + hit * 14).toFixed(1)}) scale(${(1 + hit * 0.3).toFixed(3)})`);
    if (Math.abs(L.x - D[k]) > 1700) continue;
    person("xt" + k, "", t, D[k] + 130, 800, 0.95, clamp((L.x - D[k] + 130) / 300, -1, 1), true, k + 1, { point: there && t < T.feats[k] + 1.6 ? -122 + Math.sin(t * 8) * 14 : null });
  }
  setA($$("jTr"), "transform", `translate(${(L.x + 130).toFixed(1)},${(946 + (L.v > 0.02 ? Math.sin(t * 46) * 1.4 : 0)).toFixed(1)})`);
  setA($$("jTs"), "opacity", (L.v * 0.7).toFixed(2));
  setA($$("jRl"), "width", Math.max(0, L.x + 730).toFixed(1));
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: locked out
shot(0, "gate", "tense", [key(0, 1.0, 960, 540), key(2.3, 1.14, 860, 540)]);
shot(C[0].s - 0.2, "gate", "tense", [key(C[0].s - 0.2, 1.75, 620, 620), key(C[0].e, 1.9, 630, 612), key(C[1].s + 0.15, 1.8, 1060, 600), key(S[1], 1.9, 1070, 596)], { whip: 1 });
// 1: until noon
shot(S[1], "gate", "cool", [key(S[1], 1.65, 1340, 600), key(S[2], 2.0, 1385, 608)], { whip: 1 });
// 2: who was watching it?
shot(S[2], "pmo", "tense", [key(S[2], 1.3, 900, 480), key(C[3].s + 0.9, 1.45, 860, 520), key(C[4].s - 0.35, 1.8, 840, 610)], { wipe: 1 });
shot(C[4].s - 0.35, "pmo", "cool", [key(C[4].s - 0.35, 1.65, 540, 570), key(C[4].e + 0.05, 1.7, 540, 570), key(C[5].s + 0.15, 1.7, 1160, 570), key(C[5].e + 0.05, 1.7, 1160, 570), key(C[6].s + 0.15, 1.7, 1440, 570), key(S[3], 1.8, 1440, 570)], { whip: 1 });
// 3: nobody was warned
shot(S[3], "pmo", "tense", [key(S[3], 1.14, 960, 540), key(T.warned - 0.1, 1.2, 950, 540), key(T.warned + 0.5, 1.9, 830, 610), key(C[8].s - 0.7, 2.05, 830, 604)], { whip: 1 });
shot(C[8].s - 0.7, "gate", "tense", [key(C[8].s - 0.7, 1.25, 700, 560), key(C[8].s, 1.75, 610, 616), key(S[4], 1.95, 600, 610)], { wipe: 1 });
// 4: the date in the folder
shot(S[4], "cal", "web", [key(S[4], 1.15, 960, 540), key(T.fold + 0.6, 1.0, 960, 540), key(T.days, 1.0, 960, 540), key(T.zero, 1.12, 960, 540), key(S[5], 1.0, 960, 540)], { wipe: 1 });
// 5: the days line up
shot(S[5], "cal", "web", [key(S[5], 1.0, 960, 540), key(T.synax, 1.1, 960, 540)]);
shot(T.synax, "cal", "clean", [key(T.synax, 1.1, 960, 540), key(T.synax + 1.4, 1.0, 960, 500), key(S[6], 1.04, 960, 496)], { logo: 1 });
// 6: the line
const lapCam = (t) => { const L = lapAt(t); return [lerp(1.24, 1.1, Math.min(1, L.v * 1.2)), L.x + 330, 536 + 8 * L.v]; };
shot(S[6], "line", "clean", null, { wipe: 1, cam: null, track: lapCam, cards: 1 });
// 7: renewed in time, and the gate opens
shot(S[7], "pmo", "clean", [key(S[7], 1.12, 900, 500), key(C[12].s + 0.2, 1.32, 860, 480), key(T.doc, 1.36, 860, 490), key(C[13].s, 1.6, 720, 600), key(T.gate - 0.1, 1.5, 860, 530)], { wipe: 1 });
shot(T.gate - 0.1, "gate", "clean", [key(T.gate - 0.1, 1.1, 800, 540), key(T.open + 0.6, 1.25, 960, 520), key(T.full, 1.15, 1080, 540), key(T.night + 0.4, 1.0, 1000, 540), key(S[8], 1.08, 1000, 520)], { wipe: 1 });
// 8: brand close
shot(S[8], "gate", "clean", [key(S[8], 1.08, 1000, 520)], { endcard: 1 });
const TAGS = [[C[0].s, "Site Team Lead", C[0].e], [C[1].s, "Gate Security", C[1].e], [C[2].s, "Client Project Manager"], [C[3].s, "Director", C[3].e], [C[4].s, "Project Coordinator", C[4].e], [C[5].s, "Project Manager", C[5].e], [C[6].s, "Finance", C[6].e]];
const shotAt = (t) => {
  let s = SHOTS[0];
  for (const x of SHOTS) if (t >= x.t0) s = x;
  return s;
};
const camAt = (sh, t) => {
  if (sh.track) return sh.track(t);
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
const STEPS = [["FolderKanban", "Project"], ["FileText", "Contract"], ["Users", "Team"], ["Timer", "Timesheets"], ["Receipt", "Billing"], ["BellRing", "Signals"]];
const row3 = (name, st, c, id = "") => `<div class="prow"${id ? ` id="${id}"` : ""}><span>${name}</span><i class="st ${c}">${st}</i></div>`;
const rrow = (p, name, val, k) => `<div class="rrow" id="${p}r${k}"><span class="tk" id="${p}t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  const P = [
    ["FolderKanban", "Project 7", row3("Client", "Metro", "done", "f0a") + row3("Location", "Depot 2", "done", "f0b") + row3("Status", "Active", "now", "f0c")],
    ["FileText", "Contract", row3("Signed copy", "Uploaded", "done", "f1a") + row3("Dates and hours", "Set", "done", "f1b") + row3("Invoice cycle", "Monthly", "now", "f1c")],
    ["Users", "Team", rrow("f2", "Project manager", "Named", 0) + rrow("f2", "Coordinator", "Named", 1) + rrow("f2", "Client's manager", "Named", 2)],
    ["Timer", "Earned so far", `<div class="big"><b id="f3n">0</b><span>% of the contract</span></div><div class="mbar"><i id="f3b"></i></div>${row3("Counted from", "Timesheets", "done", "f3s")}`],
    ["Receipt", "Billing", row3("Billed", "6 invoices", "done", "f4a") + row3("Received", "5 paid", "done", "f4b") + row3("Outstanding", "1 to collect", "bad", "f4c")],
    ["BellRing", "Signals", row3("Timesheets", "4 missing", "bad", "f5a") + row3("Earnings", "Behind pace", "bad", "f5b") + row3("Contract", "30 days left", "now", "f5c")],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:1330px;top:250px;transform-origin:0 0"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  // the order's progress along the line
  $("#cons").innerHTML = `<div id="prog" style="position:absolute;left:240px;right:240px;top:44px;height:92px;border-radius:46px;background:rgba(10,20,40,.9);border:2px solid rgba(147,197,253,.5);display:flex;align-items:center;padding:0 34px"><div style="position:absolute;left:100px;right:100px;top:34px;height:8px;border-radius:4px;background:#24365c"><i id="pgB" style="display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#3b82f6,#22c55e)"></i></div>${STEPS.map(([i, n], k) => `<div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;color:#cbd5e1;font-size:17px;font-weight:700"><span id="pg${k}" style="width:46px;height:46px;border-radius:50%;background:#24365c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:25px">${ic(i)}</span>${n}</div>`).join("")}</div>`;
  $("#logo").style.top = "850px";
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
  if (sh.mode === "tense") {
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
      const near = name === "line" && cfg.L[li] === "fg"; // the pillars that pass the lens
      const dof = near ? 9 : li === 0 && cy > 420 ? clamp((s - 1.5) * 2, name === "line" ? 2.2 : 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode, clean = mode === "clean";
  if (sh.set === "gate") gate(t, mode);
  if (sh.set === "pmo") pmo(t, mode);
  if (sh.set === "cal") cal(t, mode);
  if (sh.set === "line") line(t);

  // lighting
  $("#world").style.filter = mode === "flash" ? "sepia(.55) saturate(.7) brightness(.97)" : mode === "cool" ? "saturate(.85) brightness(.97)" : clean ? "brightness(1.08) saturate(1.06)" : "none";
  const redOn = mode === "tense" ? 0.22 + 0.3 * prog(t, T.alert, S[4]) : 0;
  const pulse = 0.5 + 0.5 * Math.max(0, Math.sin(t * 4.5));
  $("#red").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#redglow").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#vig").style.opacity = clean ? 0.2 : 0.65;
  $("#cool").style.opacity = mode === "cool" ? 0.25 : 0;
  $("#cleanL").style.opacity = clean ? 0.3 : 0;
  $("#dim").style.opacity = 0;
  $("#flash").style.opacity = clamp(1 - Math.abs(t - T.synax) / 0.28).toFixed(3);
  $("#fbLabel").style.opacity = sh.set === "cal" ? win(t, S[4] + 0.4, T.days, 0.3) : 0;
  $("#grain").style.opacity = 0;
  // the coloured wipe that joins the scenes
  const nx = SHOTS.find((x) => x.wipe && t >= x.t0 - 0.3 && t < x.t0 + 0.35);
  const wp = nx ? prog(t, nx.t0 - 0.3, nx.t0 + 0.35) : 0;
  $("#wipe").style.opacity = wp > 0 && wp < 1 ? 1 : 0;
  $("#wipe").style.transform = `translateX(${(-150 + wp * 345).toFixed(1)}%) skewX(-18deg)`;

  // role tags and the visitors' patience
  const tag = TAGS.filter((x) => t >= x[0] - 0.1 && t < Math.max(x[2] || 0, x[0] + 2.4)).pop();
  $("#role").style.opacity = tag ? win(t, tag[0] - 0.05, Math.max(tag[2] || 0, tag[0] + 2.4), 0.22) : 0;
  if (tag) put($("#role"), `<b>${tag[1]}</b>`);
  const left = Math.max(60, Math.round(lerp(150, 60, prog(t, C[2].e, C[8].s - 0.2)) / 5) * 5);
  const cd = t > C[2].e && t < S[4];
  $("#timer").style.opacity = cd ? smoother(prog(t, C[2].e, C[2].e + 0.4)) : 0;
  put($("#timer"), `${ic("Clock")}Inside by noon · <b>${Math.floor(left / 60)} h ${String(left % 60).padStart(2, "0")} min</b>`);
  $("#timer").style.transform = `scale(${(1 + (left < 80 ? 0.04 : 0.02) * Math.max(0, Math.sin(t * (left < 80 ? 8 : 4.5)))).toFixed(3)})`;

  // Synax
  const lg = prog(t, T.synax + 0.2, T.synax + 0.8);
  $("#logo").style.opacity = sh.logo ? (smoother(lg) * (1 - smoother(prog(t, S[6] - 0.5, S[6] - 0.1)))).toFixed(3) : 0;
  $("#logo").style.transform = `translate(-50%,0) scale(${(1.22 * (0.4 + 0.6 * back(lg)) * (1 + 0.02 * Math.sin(t * 3))).toFixed(3)})`;

  // the cards: one per desk, in from the right, out over the top
  show($("#pan"), !!sh.cards);
  show($("#cons"), !!sh.cards);
  show($("#prog"), !!sh.cards, "flex");
  if (sh.cards) {
    const F = T.feats;
    F.forEach((tf, k) => {
      const u = prog(t, tf - 0.05, tf + 0.45), o = k < 5 ? prog(t, F[k + 1] - 0.8, F[k + 1] - 0.4) : 0;
      const g = $("#gp" + k);
      g.style.opacity = (smoother(u) * (1 - smoother(o))).toFixed(3);
      g.style.transform = `translate(${((1 - back(u)) * 420).toFixed(1)}px,${(-o * o * 260).toFixed(1)}px) rotate(${((1 - eo(u)) * 7 - o * 5).toFixed(2)}deg) scale(1.2)`;
      g.classList.toggle("hot", true);
      const done = t >= tf + 0.15;
      $("#pg" + k).style.background = done ? "#16a34a" : "#24365c";
      $("#pg" + k).style.transform = `scale(${(1 + 0.35 * Math.sin(Math.PI * prog(t, tf + 0.1, tf + 0.6))).toFixed(3)})`;
    });
    $("#prog").style.transform = `translateY(${((1 - eo(prog(t, S[6] + 0.4, S[6] + 1.0))) * -170).toFixed(1)}px)`;
    $("#pgB").style.width = (F.reduce((a, x, k) => a + (k ? smoother(prog(t, x - 0.5, x + 0.1)) : 0), 0) * 20).toFixed(1) + "%";
    pulse1("f0a", CW(11, "client", 0, -0.1), 0.12);
    pulse1("f0b", CW(11, "location", 0, -0.1), 0.12);
    pulse1("f0c", CW(11, "status", 0, -0.1), 0.14);
    pulse1("f1b", CW(11, "dates", 0, 0.1), 0.12);
    pulse1("f1c", CW(11, "cycle", 0, -0.1), 0.12);
    pulse1("f1a", CW(11, "signed", 0, 0), 0.14);
    ticks("f2", [CW(11, "manager", 0, 0), CW(11, "coordinator", 0, 0), CW(11, "named", 0, 0)]);
    const c1 = smoother(prog(t, F[3] + 0.3, CW(11, "against", 0, 0.2)));
    put($("#f3n"), String(Math.round(68 * c1)));
    $("#f3b").style.width = (68 * c1).toFixed(1) + "%";
    pulse1("f3s", CW(11, "Timesheets", 0, 0.2), 0.12);
    pulse1("f4a", CW(11, "billed", 0, -0.1), 0.12);
    pulse1("f4b", CW(11, "received", 0, -0.1), 0.12);
    pulse1("f4c", CW(11, "outstanding", 0, -0.1), 0.14);
    [["f5a", "Missing"], ["f5b", "earnings"], ["f5c", "contract"]].forEach(([id, w]) => {
      const at = CW(11, w, w === "contract" ? 2 : 0, -0.15);
      $("#" + id).style.opacity = 0.3 + 0.7 * smoother(prog(t, at, at + 0.3));
      pulse1(id, at, 0.12);
    });
  }
  $("#ripple").style.opacity = 0;

  // end card
  const ec = sh.endcard ? smoother(prog(t, S[8], S[8] + 0.7)) : 0;
  $("#end").style.opacity = ec;
  const e1 = prog(t, CW(15, "Stop", 0, 0.1), CW(15, "Stop", 0, 0.8)), e2 = prog(t, CW(15, "Synax", 0, -0.2), CW(15, "Synax", 0, 0.5));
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
  const steps = (a, b, d, g) => { for (let x = a; x < b; x += d) sfx(x, "step", g); };
  const rain = (a, b, g) => { for (let x = a; x < b; x += 2.1) sfx(x, "rain", g); };
  rain(0, S[2] - 0.6, 0.3);
  rain(C[8].s - 0.7, S[4] - 0.8, 0.3);
  [0.5, 1.2, 1.9].forEach((x) => sfx(x, "error", 0.28));
  SHOTS.forEach((x) => x.whip ? sfx(x.t0 - 0.06, "whip", 0.3) : x.wipe ? sfx(x.t0 - 0.3, "whoosh", 0.3) : 0);
  sfx(C[1].s - 0.1, "hit", 0.3);
  sfx(C[2].s - 0.1, "hit", 0.35);
  sfx(S[2] - 0.7, "phone2", 0.14);
  T.bub.forEach((x) => { sfx(x, "pop", 0.3); sfx(x + 0.1, "error", 0.1); });
  T.said.forEach((x) => sfx(x, "glitch", 0.18));
  sfx(T.warned, "hit", 0.42);
  sfx(C[8].s - 0.2, "clockt", 0.3);
  sfx(S[4] + 0.25, "paper", 0.3);
  sfx(T.mail, "whoosh", 0.25); sfx(T.mail + 0.45, "clank2", 0.16);
  sfx(T.fold, "whoosh", 0.25); sfx(T.fold + 0.45, "clank2", 0.2);
  for (let i = 0; i < 30; i += 2) sfx(PAGE_AT(i), "paper", 0.14);
  sfx(T.ended, "hit", 0.6);
  sfx(T.ended + 0.02, "clank", 0.3);
  sfx(T.synax - 1.2, "riser", 0.45);
  sfx(T.synax, "logo", 0.55);
  sfx(T.synax + 0.1, "paper", 0.35);
  for (let i = 0; i < 10; i++) sfx(T.synax + 1.0 + i * 0.1, "tink", 0.14);
  sfx(T.synax + 2.1, "ping", 0.35);
  T.feats.forEach((x, k) => { sfx(x - 0.75, "roll", 0.16); sfx(x + 0.1, k === 5 ? "ping" : "okbeep", 0.2); sfx(x, "pop", 0.22); });
  sfx(T.sig, "ping", 0.35);
  sfx(T.doc, "paper", 0.3);
  sfx(T.sign, "scribble", 0.4);
  sfx(T.renewed + 0.2, "okbeep", 0.3);
  sfx(T.open, "roll", 0.2);
  for (let i = 0; i < 12; i++) sfx(lerp(T.open + 0.4, T.full, (i + 0.5) / 12), "beep", 0.14);
  steps(T.open + 0.3, T.night, 0.17, 0.2);
  sfx(T.train - 0.2, "horn", 0.18);
  sfx(T.train, "truck", 0.34);
  sfx(T.train + 0.9, "whoosh", 0.35);
  sfx(S[8], "logo", 0.4);
  sfx(CW(15, "Synax", 0, -0.1), "endchime", 0.4);
}

async function boot() {
  try {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
    buildSets();
    buildOverlays();
    cues();
    window.__apply = apply;
    window.__total = TOTAL;
    window.__starts = S;
    window.__T = T;
    window.__C = C;
    window.__shots = SHOTS.map((s) => [s.t0, s.set, s.mode, "", false]);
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
