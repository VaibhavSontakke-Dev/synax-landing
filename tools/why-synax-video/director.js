/* Why Synax film, "Five Tools, One Order" (Watch overview on /why-synax). An auditor, a customer and a banker arrive together and
   all ask for order 41. A coordinator runs the length of the corridor, desk to desk, and every tool gives a different number.
   Then why it happened: five tools dropped in one by one and tangled around the order. They fly together into Synax, and the
   same corridor runs again with one line through every desk: the order glides along it and each desk adds its part.
   More motion than the other films: people walk and run in, one tracking shot per corridor, falling and merging tools,
   cards that slide in, wipes.
   Scenes: 0 three visitors, 1 three questions, 2 the run, 3 which one is my order, 4 how it happened, 5 the tools become one,
   6 the order on one line, 7 one answer, 8 brand close. Helpers are in lib.js, art in art*.js. */

/* ---------- the clip timeline ---------- */
const GAP = [0, 0.9, 0.45, 0.45, 0.5, 2.3, 1.7, 2.3, 1.7, 1.9, 0.35, 1.4, 1.0, 3.6, 2.2, 0.35, 0.6, 1.2];
const C = [];
CLIPS.forEach((cl, k) => {
  const w = WORDS[k];
  const speech = w[w.length - 1].t + w[w.length - 1].d - w[0].t;
  const s = k === 0 ? 3.4 : C[k - 1].e + GAP[k];
  C.push({ who: cl.who, s, e: s + speech, file: s - w[0].t });
});
const TOTAL = C[C.length - 1].e + 2.6;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function CW(k, word, nth = 0, off = 0) {
  const ws = WORDS[k].filter((x) => norm(x.w) === norm(word));
  if (!ws.length) throw new Error("word not found: " + k + " " + word);
  return C[k].file + ws[Math.min(nth, ws.length - 1)].t + off;
}
const S = [0, C[1].s - 0.35, C[4].e + 0.25, C[9].s - 1.2, C[11].s - 0.8, C[12].s - 0.5, C[13].s - 1.3, C[14].s - 1.3, C[17].s - 0.6, TOTAL];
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
  nums: [CW(9, "Five", 0, -0.1), CW(9, "Four", 0, -0.1), CW(9, "Five", 1, -0.1)], which: CW(9, "Which", 0, -0.1), burst: S[3] + 0.95,
  drops: [CW(11, "sheet", 0, 0), CW(11, "system", 0, 0), CW(11, "app", 0, 0), CW(11, "tool", 0, 0), CW(11, "accounts", 0, 0)], together: CW(11, "Together", 0, -0.1),
  six: CW(12, "sixth", 0, -0.35), sixX: CW(12, "tool", 0, 0), sixOut: CW(12, "You", 1, -0.2), merge: CW(12, "one", 0, -0.2), merged: CW(12, "That", 0, -0.1),
  synax: CW(12, "Synax", 0, -0.3), logo: CW(12, "Synax", 0, -0.1),
  feats: [CW(13, "Your", 0, 0), CW(13, "machine", 0, -0.2), CW(13, "Inspection", 0, -0.1), CW(13, "Attendance", 0, -0.1), CW(13, "GST", 0, -0.2), CW(13, "Synax", 0, -0.2)],
  rows: [CW(14, "material", 0, 0), CW(14, "count", 0, 0), CW(14, "certificate", 0, 0), CW(14, "invoice", 0, 0)],
  free: CW(16, "free", 0, -0.35), yes: CW(13, "approve", 0, 0.05),
};
const D = ART.DESKS;

/* ---------- the runner and the order: where they are at every moment ---------- */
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
const AT = (k) => D[k] - 470;
const RUN = [
  [S[2] - 0.3, C[5].s - 0.1, AT(0)], [C[5].e + 0.1, C[6].s - 0.1, AT(1)], [C[6].e + 0.1, C[7].s - 0.1, AT(3)], [C[7].e + 0.1, C[8].s - 0.1, AT(4)], [C[8].e + 0.05, S[3] + 1.2, AT(4) + 1900],
];
const runAt = path(RUN, -420);
const TOKX = (k) => D[k] - 130;
const RIDE = T.feats.map((tf, k) => [k ? tf - 0.75 : S[6] - 0.2, tf + 0.2, TOKX(k)]);
const tokAt = path(RIDE, -700);

/* ---------- sets and people ---------- */
const SETS = {
  lobby: { p: [0.8, 0.95, 1], L: ["bg", "mid", "fg"] },
  corridor: { p: [0.6, 1, 1, 1.3], L: ["bg", "mid", "desk", "fg"] },
  web: { p: [0.6, 1, 1], L: ["bg", "mid", "fg"] },
};
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("lobby", 1, "vbk", "vbnk", 980, 1010, 1.0, "clipboard");
addPerson("lobby", 1, "vcu", "vcus", 700, 1010, 1.0);
addPerson("lobby", 1, "vau", "aud", 420, 1010, 1.0, "folder");
addPerson("lobby", 1, "vow", "ph", 1500, 1030, 1.05);
addPerson("lobby", 1, "vrl", "runr", 1240, 1020, 1.0);
[0, 1, 2, 3, 4].forEach((k) => addPerson("corridor", 1, "vd" + k, "d" + k, D[k] + 130, 1010, 1.0));
addPerson("corridor", 1, "vd5", "ph", D[5] + 130, 1010, 1.0);
addPerson("corridor", 2, "vrn", "runr", 0, 1050, 1.05);
const PILE = Array.from({ length: 9 }, (_, i) => `<rect class="pl" x="${-74 + ((i * 7) % 11)}" y="${-206 - i * 11}" width="146" height="13" rx="2" fill="${i % 2 ? "#f8fafc" : "#e2e8f0"}" stroke="#94a3b8" stroke-width="1.5"/>`).join("");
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
  ["vrn", "vrl"].forEach((id) => $$(id).insertAdjacentHTML("beforeend", `<g id="${id}Pile">${PILE}</g>`));
}

/* ---------- shared motion ---------- */
// a person who talks with both hands; `go` (0..1) makes them walk or run on the spot they are placed at
function person(id, who, t, x, y, s, look, clean, k, o = {}) {
  const pid = id + "P", sp = who && speaking(who, t), go = o.go || 0, f = o.fast ? 15 : 10;
  const ph = t * f + k;
  setA($$(pid + "_legs"), "transform", `skewX(${(Math.sin(ph) * 17 * go).toFixed(1)})`);
  const gx = (a, b) => lerp(a, b, go);
  if (o.carry) {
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
const pile = (id, n) => document.querySelectorAll("#" + id + "Pile .pl").forEach((e, i) => setA(e, "opacity", i < n ? 1 : 0));
const popScale = (t, t0, d = 0.45) => (t < t0 ? 0 : back(prog(t, t0, t0 + d)));

/* ---------- the lobby ---------- */
function lobby(t, mode) {
  const clean = mode === "clean";
  // the visitors come in one behind the other
  const walkIn = (a, b, x) => { const u = prog(t, a, b); return { x: lerp(-260, x, smoother(u)), go: !clean && u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0 }; };
  const bk = walkIn(0, 2.2, 980), cu = walkIn(0.35, 2.5, 700), au = walkIn(0.7, 2.8, 420);
  // at the end the customer goes over to shake hands
  const sh = clean ? prog(t, C[15].e + 0.1, C[15].e + 1.5) : 0;
  const cx = lerp(cu.x, 1215, smoother(sh));
  person("vbk", "bank", t, bk.x - 150 * smoother(sh), 1010, 1.0, 0.7, clean, 1, { go: Math.max(bk.go, sh > 0 && sh < 1 ? Math.sin(Math.PI * sh) * 0.6 : 0), mood: 0.5 });
  person("vau", "aud", t, au.x, 1010, 1.0, 0.7, clean, 2, { go: au.go, mood: 0.5 });
  person("vow", "own", t, 1500, 1030, 1.05, clean ? -0.6 : t > T.nums[0] && t < S[4] ? Math.sin(t * 5) : -0.7, clean, 4, {
    shock: !clean && t > T.which ? 0.35 : 0, point: clean && speaking("own", t) ? -128 + Math.sin(t * 3) * 8 : sh > 0.75 ? 62 : null });
  // the coordinator: runs in with the news, comes back with the paper, and has nothing to carry at the end
  const late = t > S[3] - 1;
  const ru = late ? prog(t, S[3] - 0.3, S[3] + 0.95) : prog(t, 1.5, 3.2);
  const rx = clean ? 1780 : late ? lerp(330, 1225, smoother(ru)) : lerp(2200, 1235, smoother(ru));
  const rgo = !clean && ru > 0 && ru < 1 ? Math.sin(Math.PI * ru) : 0;
  person("vrl", "run", t, rx, 1020, 1.0, clean ? -0.7 : 0.7, clean, 3, { go: rgo, fast: 1, lean: late ? 7 : -7, carry: late && !clean && t < T.burst, shock: !clean && !late && t < C[0].e ? 0.25 : 0 });
  pile("vrl", late && !clean && t < T.burst ? 9 : 0);
  person("vcu", "cust", t, cx, 1010, 1.0, 0.7, clean, 5, { go: Math.max(cu.go, sh > 0 && sh < 1 ? Math.sin(Math.PI * sh) : 0), mood: 0.5, point: sh >= 0.9 ? -58 + Math.sin(t * 9) * 4 : null });
  // the question over each visitor
  ["aud", "cust", "bank"].forEach((w, i) => {
    const at = C[1 + i].s - 0.1, ok = clean && t >= (i === 0 ? T.rows[0] : i === 1 ? T.rows[1] : T.rows[3]);
    const k = clean ? 1 : popScale(t, at);
    const x = [au.x, cx, bk.x - 150 * smoother(sh)][i];
    const fade = clean ? 1 - smoother(prog(t, C[15].e, C[15].e + 0.4)) : t > S[3] ? 0 : 1;
    const jig = speaking(w, t) ? Math.sin(t * 8) * 2.5 : Math.sin(t * 1.8 + i) * 1.2;
    setA($$("vQ" + i), "transform", `translate(${x.toFixed(1)},${(490 + Math.sin(t * 2 + i) * 5).toFixed(1)}) rotate(${jig.toFixed(2)}) scale(${Math.max(0, k).toFixed(3)})`);
    setA($$("vQ" + i), "opacity", fade.toFixed(2));
    setA($$("vQb" + i), "stroke", ok ? "#16a34a" : "#dc2626");
    setA($$("vQb" + i), "fill", ok ? "#dcfce7" : "#ffffff");
    put($$("vQt" + i), ok ? ["500 pieces", "500 done", "Here it is"][i] : ["Which material?", "How many?", "The invoice?"][i]);
  });
  // the wall screen
  setA($$("vBad"), "opacity", clean ? 0 : 1);
  setA($$("vGood"), "opacity", clean ? 1 : 0);
  if (!clean) for (let i = 0; i < 5; i++) {
    const w = Math.sin(t * 2.4 + i * 1.3);
    setA($$("vBx" + i), "transform", `translate(${1100 + (i % 3) * 232},${240 + Math.floor(i / 3) * 124}) rotate(${(w * 1.3).toFixed(2)} 106 53)`);
    setA($$("vBt" + i), "opacity", (0.55 + 0.45 * Math.abs(w)).toFixed(2));
    put($$("vBt" + i), late ? ["500", "480", "?", "Syncing", "512"][i] : "?");
  }
  else for (let i = 0; i < 4; i++) {
    const u = prog(t, T.rows[i] - 0.15, T.rows[i] + 0.3);
    setA($$("vRw" + i), "opacity", smoother(u).toFixed(2));
    setA($$("vRw" + i), "transform", `translate(${((1 - back(u)) * 90).toFixed(1)},0)`);
  }
  // three answers for one order circle the owner's head
  T.nums.forEach((tn, i) => {
    const on = !clean && t >= tn && t < S[4] + 0.1;
    const spin = smoother(prog(t, T.which - 0.4, T.which + 0.8));
    const a = [Math.PI, -Math.PI / 2, 0][i] + (t - T.which + 0.4) * 2.1 * spin;
    setA($$("vNm" + i), "opacity", on ? 1 : 0);
    if (on) setA($$("vNm" + i), "transform", `translate(${(1500 + Math.cos(a) * 265).toFixed(1)},${(462 + Math.sin(a) * 62).toFixed(1)}) rotate(${(Math.sin(t * 6 + i) * 5).toFixed(1)}) scale(${(Math.max(0, popScale(t, tn)) * (0.9 + 0.12 * Math.sin(a))).toFixed(3)})`);
  });
  // the pile goes everywhere
  const bt = t - T.burst;
  setA($$("vBurst"), "opacity", !clean && late && bt > 0 ? 1 : 0);
  if (bt > 0 && !clean) for (let i = 0; i < 16; i++) {
    const vx = (hash(i, 3) - 0.5) * 900, vy = -520 - hash(i, 7) * 520;
    const u = Math.min(bt, 2.1 + hash(i, 5) * 0.4);
    const y = Math.min(1060 + (i % 4) * 14, 800 + vy * u + 620 * u * u * 0.9);
    setA($$("vP" + i), "transform", `translate(${(1240 + vx * u * 0.8 + Math.sin(u * 5 + i) * 26).toFixed(1)},${y.toFixed(1)}) rotate(${(u * (hash(i, 9) - 0.5) * 420).toFixed(1)}) scale(1,${(0.55 + 0.45 * Math.abs(Math.cos(u * 5 + i))).toFixed(2)})`);
  }
}

/* ---------- the corridor ---------- */
const CRISIS = [["STOCK SHEET", "500"], ["MACHINE SYSTEM", "480"], ["QUALITY FILES", "?"], ["ATTENDANCE APP", "WAIT"], ["BILLING TOOL", "512"], ["", ""]];
const CLEAN = [["MATERIAL", "500"], ["MACHINE", "500"], ["INSPECTION", "PASS"], ["PEOPLE", "OK"], ["GST INVOICE", "500"], ["SYNAX AI", "1 FIX"]];
function corridor(t, mode) {
  const clean = mode === "clean";
  const r = runAt(t), tk = tokAt(t);
  for (let k = 0; k < 6; k++) {
    const there = clean && t >= T.feats[k] + 0.15;
    put($$("vS" + k), (clean ? CLEAN : CRISIS)[k][0]);
    put($$("vN" + k), clean ? (there ? (k === 5 && t >= T.yes ? "DONE" : CLEAN[k][1]) : "· · ·") : CRISIS[k][1]);
    setA($$("vN" + k), "fill", clean ? (there ? "#4ade80" : "#64748b") : "#f87171");
    const near = Math.abs((clean ? tk.x : r.x) - D[k]) < 1500;
    if (!near) continue;
    const who = ["store", "mach", "", "hr", "acct", ""][k];
    person("vd" + k, who, t, D[k] + 130, 1010, 1.0, clean ? clamp((tk.x - D[k] - 130) / 260, -1, 1) : clamp((r.x - D[k]) / 300, -1, 1), clean && (there || k < 5), k + 1, {
      mood: 0.75, point: there && t < T.feats[k] + 1.4 ? -112 + Math.sin(t * 7) * 12 : k === 5 && t > T.yes - 0.5 && t < T.yes + 0.4 ? -70 : null });
  }
  // the runner, with more paper after every desk
  show($$("vrn"), !clean, "inline");
  if (!clean) {
    const n = [C[5].e, C[6].e, C[7].e, C[8].e].filter((x) => t > x - 0.3).length;
    person("vrn", "", t, r.x, 1050, 1.05, 0.9, false, 2, { go: Math.min(1, r.v * 1.4), fast: 1, lean: 9, carry: n > 0, mood: 0.8 });
    pile("vrn", [0, 2, 4, 6, 9][n]);
  }
  // one line through every desk, and the order on it
  setA($$("vLine"), "opacity", clean ? 1 : 0);
  setA($$("vDash"), "stroke-dashoffset", (-(t * 260) % 100).toFixed(1));
  setA($$("vTok"), "opacity", clean ? 1 : 0);
  setA($$("vTok"), "transform", `translate(${tk.x.toFixed(1)},${(854 + Math.sin(t * 3) * 6).toFixed(1)}) rotate(${(tk.v * 5).toFixed(2)}) scale(${(1 + 0.12 * Math.sin(Math.PI * Math.max(...T.feats.map((x) => prog(t, x + 0.15, x + 0.6) % 1)))).toFixed(3)})`);
  setA($$("vTrail"), "opacity", (tk.v * 0.6).toFixed(2));
  document.querySelectorAll("#set_corridor .cut").forEach((e) => setA(e, "opacity", clean ? 0 : 1));
  document.querySelectorAll("#set_corridor .spk").forEach((e, i) => setA(e, "opacity", Math.sin(t * 23 + i * 2.7) > 0.5 ? 1 : 0.1));
  // the pillars stand where they pass on the move and leave the stops clear
  setA($$("vPil"), "transform", `translate(${clean ? 442 : 0},0)`);
  // things on the desks that move
  setA($$("vSpin"), "transform", `rotate(${((t * (clean ? 520 : 150)) % 360).toFixed(1)})`);
  setA($$("vLed"), "fill", clean ? "#22c55e" : Math.sin(t * 8) > 0 ? "#ef4444" : "#7f1d1d");
  put($$("vSync"), clean ? "APPROVED" : "SYNCING" + ".".repeat(1 + (Math.floor(t * 3) % 3)));
  setA($$("vSync"), "fill", clean ? "#4ade80" : "#fbbf24");
  setA($$("vFp"), "opacity", (0.6 + 0.4 * Math.sin(t * 5)).toFixed(2));
  setA($$("vPrn"), "transform", `translate(0,${(-((t * 60) % 70)).toFixed(1)})`);
  setA($$("vAi"), "transform", `rotate(${((t * 50) % 360).toFixed(1)}) scale(${(1 + 0.08 * Math.sin(t * 4)).toFixed(3)})`);
  setA($$("vAiG"), "r", (120 + 22 * Math.sin(t * 3)).toFixed(1));
}

/* ---------- the tools: they drop in, tangle, and become one ---------- */
const TP = [[330, 290], [960, 170], [1590, 290], [430, 815], [1490, 815]];
function web(t) {
  const M = prog(t, T.merge, T.merged), m = M * M * (3 - 2 * M);
  const tense = smoother(prog(t, T.together, T.together + 1.0)) * (1 - m);
  const pos = TP.map(([x, y], i) => {
    const t0 = T.drops[i];
    // fall, land with two bounces, then pull at the cables
    const u = (t - t0 + 0.4) / 0.4;
    let dy = 0;
    if (u < 1) dy = -900 * (1 - Math.max(0, u) ** 2);
    else { const b = t - t0; dy = b < 0.8 ? -70 * Math.abs(Math.sin(b * 7.8)) * Math.exp(-b * 5) : 0; }
    const sx = Math.sin(t * 9 + i * 2) * 9 * tense, sy = Math.cos(t * 11 + i) * 8 * tense;
    // spiral into the middle
    const a = m * (2.6 + i * 0.12), dx = x - 960 + sx, ey = y + dy - 540 + sy, k = 1 - m;
    return [960 + (dx * Math.cos(a) - ey * Math.sin(a)) * k, 540 + (dx * Math.sin(a) + ey * Math.cos(a)) * k, Math.sin(t * 1.6 + i) * 2 + Math.sin(t * 13 + i) * 3 * tense + a * 40, (u > 1 ? 1 + 0.12 * Math.sin(Math.min(1, (t - t0) / 0.3) * Math.PI) : 1) * (1 - m * 0.75)];
  });
  const gone = t >= T.merged;
  pos.forEach(([x, y, r, s], i) => {
    setA($$("vT" + i), "transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(3)})`);
    setA($$("vT" + i), "opacity", gone ? 0 : 1);
  });
  // cables: to the order first, then across each other
  const cab = (id, a, b, t0, k) => {
    const u = smoother(prog(t, t0, t0 + 0.45)) * (1 - prog(t, T.merge + 0.5, T.merge + 1.1));
    const wob = Math.sin(t * (3 + tense * 9) + k * 1.7) * (30 + tense * 60);
    const mx = (a[0] + b[0]) / 2 + wob + ((k % 3) - 1) * 90, my = (a[1] + b[1]) / 2 + Math.cos(t * (2.6 + tense * 8) + k) * (40 + tense * 50);
    setA($$(id), "d", `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`);
    setA($$(id), "opacity", (u * 0.9).toFixed(2));
    setA($$(id), "stroke", tense > 0.4 ? "#ef4444" : k < 5 ? "#94a3b8" : "#64748b");
  };
  const mid = [960, 540];
  pos.forEach((p, i) => {
    cab("vC" + i, p, mid, T.drops[i] + 0.1, i);
    const j = (i + 2) % 5;
    cab("vC" + (5 + i), p, pos[j], Math.max(T.drops[i], T.drops[j]) + 0.35, 5 + i);
  });
  // the order in the middle changes its mind with every new tool
  const n = T.drops.filter((x) => t > x).length;
  const hitAt = n ? T.drops[n - 1] : 0, kick = n ? Math.exp(-(t - hitAt) * 6) : 0;
  put($$("vCt"), n === 0 || t > T.merge ? "41" : tense > 0.2 ? ["500", "480", "?", "512"][Math.floor(t * 7) % 4] : ["41", "500", "480", "?", "512", "?"][n]);
  setA($$("vCt"), "fill", n > 1 && t < T.merge ? "#dc2626" : "#0f2347");
  setA($$("vCard"), "transform", `translate(${(960 + Math.sin(t * 17) * 10 * tense).toFixed(1)},${(540 + kick * 18).toFixed(1)}) rotate(${(Math.sin(t * 14) * 5 * tense + kick * 4).toFixed(2)}) scale(${((1 + kick * 0.1) * (1 - 0.3 * m)).toFixed(3)})`);
  setA($$("vCard"), "opacity", gone ? 0 : 1);
  // a sixth tool is not the answer
  const s6 = popScale(t, T.six) * (1 - smoother(prog(t, T.sixOut, T.sixOut + 0.25)));
  setA($$("vSix"), "transform", `translate(960,850) rotate(${(Math.sin(t * 4) * 3).toFixed(2)}) scale(${Math.max(0, s6).toFixed(3)})`);
  const xk = popScale(t, T.sixX, 0.3);
  setA($$("vX"), "opacity", xk > 0 ? 1 : 0);
  setA($$("vX"), "transform", `scale(${(2 - Math.min(1, xk)).toFixed(3)})`);
  // the core glows as they arrive, and bursts when Synax appears
  const core = m * (1 + 0.1 * Math.sin(t * 12)) * (0.55 + 0.6 * prog(t, T.merged, T.synax));
  setA($$("vCoreC"), "r", (420 * Math.max(0.01, core)).toFixed(1));
  setA($$("vCoreC"), "opacity", clamp(core).toFixed(2));
  const bt = t - T.synax;
  for (let i = 0; i < 3; i++) {
    const u = clamp((bt - i * 0.18) / 1.3);
    setA($$("vR" + i), "r", (60 + eo(u) * 1150).toFixed(1));
    setA($$("vR" + i), "opacity", u > 0 && u < 1 ? (0.85 * (1 - u)).toFixed(2) : 0);
  }
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2 + hash(i, 2), u = clamp(bt / (1.2 + hash(i, 4)));
    const d = eo(u) * (420 + hash(i, 6) * 620);
    setA($$("vSp" + i), "opacity", bt > 0 && u < 1 ? (1 - u).toFixed(2) : 0);
    setA($$("vSp" + i), "cx", (960 + Math.cos(a) * d).toFixed(1));
    setA($$("vSp" + i), "cy", (540 + Math.sin(a) * d * 0.7).toFixed(1));
  }
  setA($$("vOrbit"), "opacity", (smoother(prog(t, T.synax + 0.4, T.synax + 1.1)) * 0.8).toFixed(2));
  setA($$("vOrbit"), "stroke-dashoffset", (-t * 40).toFixed(1));
  for (let i = 0; i < 6; i++) {
    const u = popScale(t, T.synax + 0.35 + i * 0.13, 0.6), a = (i / 6) * Math.PI * 2 + t * 0.35;
    setA($$("vO" + i), "transform", `translate(${(960 + Math.cos(a) * 640 * clamp(u)).toFixed(1)},${(540 + Math.sin(a) * 330 * clamp(u)).toFixed(1)}) scale(${(Math.max(0, u) * (1 + 0.14 * Math.sin(a))).toFixed(3)})`);
    setA($$("vO" + i), "opacity", u > 0 ? 1 : 0);
  }
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: three visitors at once, and the coordinator with the news
shot(0, "lobby", "cool", [key(0, 1.18, 700, 560), key(2.6, 1.0, 960, 540)]);
shot(C[0].s - 0.25, "lobby", "tense", [key(C[0].s - 0.25, 1.7, 1370, 620), key(S[1], 1.9, 1360, 616)], { whip: 1 });
// 1: three questions, one move along the visitors
shot(S[1], "lobby", "cool", [key(S[1], 1.75, 450, 580), key(C[1].e, 1.8, 450, 580), key(C[2].s + 0.15, 1.8, 710, 580), key(C[2].e, 1.8, 710, 580), key(C[3].s + 0.15, 1.8, 970, 580), key(C[4].s - 0.15, 1.9, 970, 580)], { wipe: 1 });
shot(C[4].s - 0.15, "lobby", "cool", [key(C[4].s - 0.15, 1.8, 1480, 640), key(S[2], 2.0, 1480, 630)], { whip: 1 });
// 2: the run, one tracking shot
const runCam = (t) => { const r = runAt(t); return [lerp(1.38, 1.16, Math.min(1, r.v * 1.3)), r.x + 320, 600 - 24 * r.v]; };
shot(S[2], "corridor", "tense", null, { wipe: 1, cam: null, track: runCam });
// 3: which one is my order?
shot(S[3], "lobby", "tense", [key(S[3], 1.25, 1250, 560), key(C[9].s, 1.5, 1440, 590), key(T.which + 0.3, 1.75, 1500, 570), key(C[10].s - 0.15, 1.85, 1500, 566)], { wipe: 1 });
shot(C[10].s - 0.15, "lobby", "tense", [key(C[10].s - 0.15, 1.8, 1230, 620), key(S[4], 2.0, 1230, 612)], { whip: 1 });
// 4: how it happened
shot(S[4], "web", "web", [key(S[4], 1.5, 960, 540), key(T.drops[0] - 0.3, 1.15, 960, 520), key(T.drops[4], 1.0, 960, 540), key(T.together + 1.6, 1.08, 960, 540), key(T.merge, 1.0, 960, 540), key(T.merged, 1.16, 960, 540)], { wipe: 1 });
// 5: they become one
shot(T.synax, "web", "web", [key(T.synax, 1.16, 960, 540), key(T.synax + 0.8, 1.0, 960, 540), key(S[6], 1.05, 960, 540)], { logo: 1 });
// 6: the same corridor, one line
const rideCam = (t) => { const k = tokAt(t); return [lerp(1.3, 1.12, Math.min(1, k.v * 1.2)), k.x + 320, 512 + 10 * k.v]; };
shot(S[6], "corridor", "clean", null, { wipe: 1, cam: null, track: rideCam, cards: 1 });
// 7: three questions, one answer
shot(S[7], "lobby", "clean", [key(S[7], 1.0, 960, 540), key(C[14].s - 0.1, 1.12, 1060, 520), key(C[14].s + 1.2, 1.36, 1420, 480), key(C[15].s - 0.1, 1.42, 1430, 474)], { wipe: 1 });
shot(C[15].s - 0.1, "lobby", "clean", [key(C[15].s - 0.1, 1.5, 720, 570), key(C[15].e + 0.15, 1.6, 720, 566)], { whip: 1 });
shot(C[15].e + 0.15, "lobby", "clean", [key(C[15].e + 0.15, 1.12, 1000, 560), key(S[8], 1.0, 960, 540)], { free: 1 });
// 8: brand close
shot(S[8], "lobby", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
const TAGS = [[C[0].s, "Coordinator"], [C[1].s, "Auditor", C[1].e], [C[2].s, "Customer", C[2].e], [C[3].s, "Banker", C[3].e], [C[4].s, "Managing Director"], [C[5].s, "Stores", C[5].e], [C[6].s, "Machine Shop", C[6].e], [C[7].s, "HR", C[7].e], [C[8].s, "Accounts", C[8].e]];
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
const STEPS = [["Boxes", "Material"], ["Activity", "Count"], ["SearchCheck", "Inspection"], ["Users", "People"], ["Receipt", "Invoice"], ["Sparkles", "AI"]];
const row3 = (name, st, c, id = "") => `<div class="prow"${id ? ` id="${id}"` : ""}><span>${name}</span><i class="st ${c}">${st}</i></div>`;
const rrow = (p, name, val, k) => `<div class="rrow" id="${p}r${k}"><span class="tk" id="${p}t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  const P = [
    ["Boxes", "Customer material", row3("Challan & Material ID", "Linked", "done", "f0a") + row3("Received", "500 pcs", "done", "f0b") + row3("Balance", "To the last piece", "now", "f0c")],
    ["Activity", "Machine count", `<div class="big"><b id="f1n">0</b><span>/ 500 counted</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Operator", "Confirmed", "done", "f1s")}`],
    ["SearchCheck", "Inspection", rrow("f2", "Final inspection", "Pass", 0) + rrow("f2", "Certificate", "Ready", 1) + rrow("f2", "Same order", "41", 2)],
    ["Users", "People", row3("Attendance", "Biometric", "done", "f3a") + row3("Overtime", "Approved", "done", "f3b") + row3("Workspace", "The same one", "now", "f3c")],
    ["Receipt", "Invoice & books", rrow("f4", "GST invoice", "Raised", 0) + rrow("f4", "E-way bill", "Raised", 1) + rrow("f4", "Tally bridge", "Sent", 2)],
    ["Sparkles", "Synax AI", `${row3("Finds", "What is late", "bad", "f5a")}${row3("Proposes", "The fix", "now", "f5b")}<div class="btn" id="f5c">${ic("Check")}<span id="f5t">Approve</span></div>`],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:1330px;top:250px;transform-origin:0 0"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  // the order's progress along the line
  $("#cons").innerHTML = `<div id="prog" style="position:absolute;left:240px;right:240px;top:44px;height:92px;border-radius:46px;background:rgba(10,20,40,.9);border:2px solid rgba(147,197,253,.5);display:flex;align-items:center;padding:0 34px"><div style="position:absolute;left:100px;right:100px;top:34px;height:8px;border-radius:4px;background:#24365c"><i id="pgB" style="display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#3b82f6,#22c55e)"></i></div>${STEPS.map(([i, n], k) => `<div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;color:#cbd5e1;font-size:17px;font-weight:700"><span id="pg${k}" style="width:46px;height:46px;border-radius:50%;background:#24365c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:25px">${ic(i)}</span>${n}</div>`).join("")}</div>
    <div id="free" style="position:absolute;left:110px;top:90px;width:880px;height:230px;border-radius:40px;background:linear-gradient(120deg,#1d4ed8,#0f766e);color:#fff;display:flex;align-items:center;gap:36px;padding:0 48px;box-shadow:0 40px 90px rgba(0,0,0,.45);opacity:0;transform-origin:50% 50%"><b style="font-size:120px;font-weight:800;line-height:1">Free</b><span style="font-size:37px;font-weight:700;line-height:1.3">for companies with<br>fewer than 50 employees</span></div>`;
  $("#logo").style.top = "465px";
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
  // every tool that lands shakes the picture
  if (sh.set === "web") T.drops.forEach((x) => { if (t > x && t < x + 0.5) cy += Math.sin((t - x) * 60) * 13 * Math.exp(-(t - x) * 9); });
  for (const [name, cfg] of Object.entries(SETS)) {
    const on = name === sh.set;
    show(cfg.el, on);
    if (!on) continue;
    cfg.layers.forEach((L, li) => {
      const p = cfg.p[li];
      const sl = 1 + (s - 1) * p, xl = 960 + (cx - 960) * p, yl = 540 + (cy - 540) * p;
      L.style.transform = `translate(${(960 - xl * sl).toFixed(2)}px,${(540 - yl * sl).toFixed(2)}px) scale(${sl.toFixed(4)})`;
      const near = cfg.L[li] === "fg" && name === "corridor"; // the pillars that pass the lens
      const dof = near ? 9 : li === 0 && name !== "web" ? clamp((s - 1.5) * 2, name === "corridor" ? 2.2 : 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode, clean = mode === "clean";
  if (sh.set === "lobby") lobby(t, mode);
  if (sh.set === "corridor") corridor(t, mode);
  if (sh.set === "web") web(t);

  // lighting
  $("#world").style.filter = mode === "cool" ? "saturate(.85) brightness(.97)" : clean ? "brightness(1.08) saturate(1.06)" : "none";
  const redOn = mode === "tense" ? 0.22 + 0.3 * prog(t, T.alert, S[4]) : sh.set === "web" ? 0.5 * smoother(prog(t, T.together, T.together + 0.8)) * (1 - smoother(prog(t, T.merge - 0.6, T.merge))) : 0;
  const pulse = 0.5 + 0.5 * Math.max(0, Math.sin(t * 4.5));
  $("#red").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#redglow").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#vig").style.opacity = clean ? 0.2 : 0.65;
  $("#cool").style.opacity = mode === "cool" ? 0.25 : 0;
  $("#cleanL").style.opacity = clean ? 0.3 : 0;
  $("#dim").style.opacity = 0;
  $("#flash").style.opacity = clamp(1 - Math.abs(t - T.synax) / 0.28).toFixed(3);
  $("#fbLabel").style.opacity = sh.set === "web" ? win(t, S[4] + 0.7, T.drops[0] + 0.6, 0.3) : 0;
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
  const left = Math.max(1, Math.round(lerp(10, 1, prog(t, C[3].e, C[10].s - 0.2))));
  const cd = t > C[3].e && t < S[4];
  $("#timer").style.opacity = cd ? smoother(prog(t, C[3].e, C[3].e + 0.4)) : 0;
  put($("#timer"), `${ic("Clock")}Three visitors waiting · <b>${left} min</b>`);
  $("#timer").style.transform = `scale(${(1 + (left < 4 ? 0.04 : 0.02) * Math.max(0, Math.sin(t * (left < 4 ? 8 : 4.5)))).toFixed(3)})`;

  // Synax
  const lg = prog(t, T.logo, T.logo + 0.6);
  $("#logo").style.opacity = sh.logo ? smoother(lg) : 0;
  $("#logo").style.transform = `translate(-50%,0) scale(${(1.55 * (0.4 + 0.6 * back(lg)) * (1 + 0.02 * Math.sin(t * 3))).toFixed(3)})`;

  // the cards: one per desk, in from the right, out over the top
  show($("#pan"), !!sh.cards);
  show($("#cons"), !!sh.cards || !!sh.free);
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
    $("#pgB").style.width = (clamp((tokAt(t).x - TOKX(0)) / (TOKX(5) - TOKX(0))) * 100).toFixed(1) + "%";
    pulse1("f0a", CW(13, "accounted", 0, -0.1), 0.1);
    pulse1("f0c", CW(13, "last", 0, -0.1), 0.14);
    const c1 = smoother(prog(t, F[1] + 0.2, CW(13, "count", 0, 0.5)));
    put($("#f1n"), String(Math.round(500 * c1)));
    $("#f1b").style.width = (100 * c1).toFixed(1) + "%";
    $("#f1s").style.opacity = smoother(prog(t, CW(13, "confirms", 0, -0.1), CW(13, "confirms", 0, 0.25)));
    ticks("f2", [F[2] + 0.4, CW(13, "certificate", 0, 0), CW(13, "same", 0, 0)]);
    pulse1("f3a", F[3] + 0.35, 0.1);
    pulse1("f3b", CW(13, "overtime", 0, -0.1), 0.12);
    pulse1("f3c", CW(13, "workspace", 0, -0.1), 0.12);
    ticks("f4", [CW(13, "invoice", 0, 0), CW(13, "bill", 0, 0), CW(13, "Tally", 0, 0)]);
    pulse1("f5a", CW(13, "finds", 0, 0), 0.12);
    pulse1("f5b", CW(13, "proposes", 0, 0), 0.12);
    const yes = t >= T.yes;
    $("#f5c").classList.toggle("on", yes);
    put($("#f5t"), yes ? "Approved" : "Approve");
    pulse1("f5c", T.yes, 0.1);
  }
  const fr = sh.free ? prog(t, T.free, T.free + 0.5) : 0;
  $("#free").style.opacity = smoother(fr);
  $("#free").style.transform = `scale(${(0.6 + 0.4 * back(fr)).toFixed(3)}) rotate(${(-2 + Math.sin(t * 2) * 0.8).toFixed(2)}deg)`;
  $("#ripple").style.opacity = 0;

  // end card
  const ec = sh.endcard ? smoother(prog(t, S[8], S[8] + 0.7)) : 0;
  $("#end").style.opacity = ec;
  const e1 = prog(t, CW(17, "Stop", 0, 0.1), CW(17, "Stop", 0, 0.8)), e2 = prog(t, CW(17, "Synax", 0, -0.2), CW(17, "Synax", 0, 0.5));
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
  steps(0.2, 2.6, 0.31, 0.2);
  steps(1.6, 3.2, 0.21, 0.24);
  SHOTS.forEach((x) => x.whip ? sfx(x.t0 - 0.06, "whip", 0.3) : x.wipe ? sfx(x.t0 - 0.3, "whoosh", 0.3) : 0);
  [1, 2, 3].forEach((k) => sfx(C[k].s - 0.1, "pop", 0.3));
  sfx(C[4].s - 0.1, "hit", 0.3);
  RUN.forEach(([a, b]) => steps(Math.max(a + 0.15, S[2]), Math.min(b - 0.1, S[3]), 0.21, 0.3));
  [5, 6, 7, 8].forEach((k) => { sfx(C[k].s - 0.05, "hit", 0.22); sfx(C[k].e - 0.3, "paper", 0.26); });
  sfx(C[7].s + 0.3, "error", 0.16);
  steps(S[3], S[3] + 0.9, 0.2, 0.3);
  sfx(T.burst, "paper", 0.5);
  sfx(T.burst + 0.05, "clank2", 0.2);
  T.nums.forEach((x) => sfx(x, "glitch", 0.24));
  sfx(T.which, "hit", 0.4);
  sfx(C[10].s - 0.2, "clockt", 0.3);
  T.drops.forEach((x) => { sfx(x - 0.35, "whip", 0.16); sfx(x, "clank", 0.34); sfx(x, "hit", 0.28); });
  sfx(T.together, "glitch", 0.3);
  sfx(T.together + 0.6, "error", 0.2);
  sfx(T.six, "pop", 0.3);
  sfx(T.sixX, "error", 0.28);
  sfx(T.merge, "whoosh", 0.4);
  sfx(T.merged - 0.1, "hit", 0.35);
  sfx(T.synax - 1.2, "riser", 0.5);
  sfx(T.synax, "logo", 0.6);
  for (let i = 0; i < 6; i++) sfx(T.synax + 0.4 + i * 0.13, "ping", 0.16);
  T.feats.forEach((x, k) => { if (k) sfx(x - 0.7, "whoosh", 0.2); sfx(x + 0.15, "okbeep", 0.18); sfx(x, "pop", 0.22); });
  sfx(T.yes, "okbeep", 0.3);
  T.rows.forEach((x) => sfx(x, "ping", 0.2));
  steps(C[15].e + 0.2, C[15].e + 1.4, 0.3, 0.16);
  sfx(T.free, "logo", 0.35);
  sfx(S[8], "logo", 0.4);
  sfx(CW(17, "Synax", 0, -0.1), "endchime", 0.4);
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
