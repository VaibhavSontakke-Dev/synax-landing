/* Work & Delivery film, "Ninety Percent Done" (Watch overview on /products/work-delivery-management). A hospital's booking system
   goes live at eight tomorrow with 400 patients booked, and the login page does not work, though the report has said ninety
   percent for three weeks. The delivery head walks along the team: a blocker went into the chat, one screen was built twice, a
   ticket sat in an inbox for nine days, and the ninety percent was a feeling. Then the forty notes on the wall fly into the
   Synax Work Tracker and the count becomes real. The hospital doors open and the patients walk in.
   Scenes: 0 the error, 1 the hospital calls, 2 along the team, 3 ninety percent of what, 4 how it happened, 5 the notes become
   a tracker, 6 Synax Work & Delivery, 7 going live, 8 brand close. Helpers are in lib.js, art in art*.js. */

/* ---------- the clip timeline ---------- */
const GAP = [0, 0.4, 1.4, 1.1, 1.5, 1.4, 1.4, 1.4, 1.0, 0.35, 1.3, 1.1, 3.2, 2.0, 0.4, 0.7, 1.3];
const C = [];
CLIPS.forEach((cl, k) => {
  const w = WORDS[k];
  const speech = w[w.length - 1].t + w[w.length - 1].d - w[0].t;
  const s = k === 0 ? 4.7 : C[k - 1].e + GAP[k];
  C.push({ who: cl.who, s, e: s + speech, file: s - w[0].t });
});
const TOTAL = C[C.length - 1].e + 2.6;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function CW(k, word, nth = 0, off = 0) {
  const ws = WORDS[k].filter((x) => norm(x.w) === norm(word));
  if (!ws.length) throw new Error("word not found: " + k + " " + word);
  return C[k].file + ws[Math.min(nth, ws.length - 1)].t + off;
}
const S = [0, C[2].s - 0.5, C[4].s - 1.1, C[8].s - 0.25, C[10].s - 0.7, C[11].s - 0.5, C[12].s - 1.0, C[13].s - 1.2, C[16].s - 0.6, TOTAL];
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
  said: [CW(8, "blocker", 0, 0), CW(8, "screen", 0, 0), CW(8, "ticket", 0, 0), CW(8, "Ninety", 0, 0)], what: CW(8, "Ninety", 0, -0.2),
  blk: CW(10, "A", 0, -0.2), twin: CW(10, "Two", 0, -0.3), pct: CW(10, "And", 0, -0.2), feel: CW(10, "feeling", 0, -0.2),
  synax: CW(11, "Synax", 0, -0.35),
  feats: [CW(12, "Every", 0, 0), CW(12, "Tracker", 0, -0.35), CW(12, "daily", 0, -0.2), CW(12, "Support", 0, -0.1), CW(12, "Timesheets", 0, -0.1), CW(12, "dashboard", 0, -0.2)],
  doors: CW(14, "doors", 0, 0), first: CW(15, "first", 0, 0), works: CW(13, "login", 0, 0),
};

/* ---------- the delivery head walks along the team ---------- */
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
const WALK = [[C[4].e + 0.15, C[5].s - 0.05, 770], [C[5].e + 0.15, C[6].s - 0.05, 1070], [C[6].e + 0.15, C[7].s - 0.05, 1370]];
const dhAt = path(WALK, 400);

/* ---------- sets and people ---------- */
const SETS = {
  hosp: { p: [0.85, 0.95, 1], L: ["bg", "mid", "fg"] },
  room: { p: [0.8, 0.95, 1], L: ["bg", "mid", "fg"] },
  chat: { p: [0.6, 1, 1], L: ["bg", "mid", "fg"] },
};
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
const WALKIN = ["acc", "drv", "it2", "con", "it1"];
WALKIN.forEach((c, i) => addPerson("hosp", 0, "dp" + i, c, 370, 900, 0.8));
addPerson("hosp", 1, "dad", "xad", 1460, 1010, 1.0, "clipboard");
addPerson("hosp", 1, "dhp", "xpc", 1180, 1010, 1.0, "tablet");
addPerson("room", 1, "dpc", "xpc", 180, 1010, 1.0);
addPerson("room", 1, "dd1", "xd1", 620, 1010, 1.0, "laptop");
addPerson("room", 1, "dd2", "xd2", 920, 1010, 1.0, "laptop");
addPerson("room", 1, "dsu", "xsu", 1220, 1010, 1.0);
addPerson("room", 1, "dpm", "xpm", 1520, 1010, 1.0, "report");
addPerson("room", 1, "ddh", "xdh", 400, 1040, 1.05);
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
  $$("ddhP_head").insertAdjacentHTML("beforeend", `<g id="ddhP_hp" opacity="0"><g transform="translate(46,0) rotate(-8)"><rect x="-10" y="-30" width="20" height="56" rx="6" fill="#1e293b"/><rect x="-7" y="-25" width="14" height="44" rx="3" fill="#60a5fa"/></g></g>`);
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

/* ---------- the hospital ---------- */
function hosp(t, mode) {
  const clean = mode === "clean";
  const ok = clean && t >= T.works;
  setA($$("dErr"), "opacity", ok ? 0 : (0.75 + 0.25 * Math.sin(t * 6)).toFixed(2));
  const pk = ok ? popScale(t, T.works) : 0;
  setA($$("dOk"), "opacity", ok ? 1 : 0);
  setA($$("dOk"), "transform", `translate(1120,300) scale(${(0.7 + 0.3 * pk).toFixed(3)}) translate(-1120,-300)`);
  for (let i = 0; i < 5; i++) setA($$("dS" + i), "cy", (-Math.max(0, Math.sin(t * 6 - i * 0.7)) * 14).toFixed(1));
  // the doors slide open, and the patients come in one after the other
  const o = clean ? smoother(prog(t, T.doors, T.doors + 1.1)) * 222 : 0;
  setA($$("dDl"), "transform", `translate(${(-o).toFixed(1)},0)`);
  setA($$("dDr"), "transform", `translate(${o.toFixed(1)},0)`);
  WALKIN.forEach((_, i) => {
    const t0 = T.first - 2.6 + i * 0.5, u = prog(t, t0, t0 + 2.4), id = "dp" + i;
    show($$(id), clean && u > 0, "inline");
    if (!(clean && u > 0)) return;
    const e = u * u * (3 - 2 * u);
    person(id, "", t, lerp(370, [670, 548, 426, 304, 182][i], e), lerp(868, 1000, Math.min(1, e * 1.3)), +lerp(0.78, 0.98, Math.min(1, e * 1.3)).toFixed(3), 0.7, true, i * 1.7, { go: u < 1 ? Math.min(1, Math.sin(Math.PI * u) * 1.6) : 0 });
  });
  person("dad", "cust", t, 1460, 1010, 1.0, -0.6, clean && t > C[13].s, 2);
  show($$("dhp"), clean, "inline");
  if (clean) person("dhp", "pc", t, 1180, 1010, 1.0, 0.6, true, 4);
}

/* ---------- the project room ---------- */
const COLX = [466, 798, 1130];
const slot = (col, k) => [COLX[col] + 35 + (k % 5) * 63, 190 + Math.floor(k / 5) * 40];
const F5 = T.feats[5];
// when each task starts and when it is really done
const DONE_AT = Array.from({ length: 40 }, (_, k) => k < 12 ? -1 : k < 36 ? lerp(S[6] + 0.6, F5 + 2.0, (k - 12) / 23) : F5 + 60);
const FALL = { 6: 0, 13: 0.35, 22: 0.62, 29: 0.18, 37: 0.8 };
function room(t, mode) {
  const clean = mode === "clean";
  const fly = (k) => clean ? smoother(prog(t, T.synax + 0.15 + k * 0.032, T.synax + 1.15 + k * 0.032)) : 0;
  const g = clean ? smoother(prog(t, T.synax, T.synax + 0.7)) : 0;
  setA($$("dWood"), "opacity", (1 - g).toFixed(2));
  setA($$("dTrk"), "opacity", g.toFixed(2));
  let done = 0, doing = 0;
  for (let k = 0; k < 40; k++) {
    let x = 505 + (k % 10) * 101, y = 160 + Math.floor(k / 10) * 96, r = Math.sin(t * 2.2 + k * 1.9) * 4 + ((k * 7) % 9) - 4, op = 1;
    if (!clean && FALL[k] != null) {
      const u = (t * 0.17 + FALL[k]) % 1;
      if (u > 0.55) { const q = (u - 0.55) / 0.45; y += 820 * q * q; x += Math.sin(q * 9) * 46; r += q * 150; op = 1 - smoother(prog(q, 0.85, 1)); }
      else op = smoother(prog(u, 0, 0.08));
    }
    const f = fly(k);
    // in the tracker a card slides from column to column
    const dt = DONE_AT[k], st = dt - 2.4;
    const toDoing = k < 20 ? 1 : smoother(prog(t, st, st + 0.6)), toDone = k < 12 ? 1 : smoother(prog(t, dt, dt + 0.6));
    if (toDone > 0.5) done++; else if (toDoing > 0.5) doing++;
    const a = slot(0, k), b = slot(1, k), c = slot(2, k);
    let tx = lerp(lerp(a[0], b[0], toDoing), c[0], toDone), ty = a[1];
    const hop = Math.sin(Math.PI * toDoing) * (k < 20 ? 0 : 1) + Math.sin(Math.PI * toDone) * (k < 12 ? 0 : 1);
    ty -= hop * 26;
    const arc = Math.sin(Math.PI * f);
    setA($$("dN" + k), "transform", `translate(${(lerp(x, tx, f) + arc * ((k % 7) - 3) * 60).toFixed(1)},${(lerp(y, ty, f) - arc * (90 + (k % 5) * 40)).toFixed(1)}) rotate(${(r * (1 - f) + arc * 200 * (k % 2 ? 1 : -1)).toFixed(1)}) scale(${(lerp(1, 0.62, f) * (1 + hop * 0.35)).toFixed(3)},${(lerp(1, 0.44, f) * (1 + hop * 0.35)).toFixed(3)})`);
    setA($$("dN" + k), "opacity", op.toFixed(2));
  }
  put($$("dCn0"), String(40 - done - doing));
  put($$("dCn1"), String(doing));
  put($$("dCn2"), String(done));
  // the gauge: what was reported, then what is done
  const real = Math.round((done / 40) * 100);
  const pct = clean ? lerp(90, real, smoother(prog(t, T.synax + 0.2, T.synax + 1.3))) : 90 + Math.sin(t * 9) * 0.6;
  put($$("dPct"), clean && t > T.synax + 1.3 ? `${done}/40` : Math.round(pct) + "%");
  put($$("dPctS"), clean ? "REALLY DONE" : "REPORTED");
  put($$("dPctT"), clean ? "from the tracker" : "for 3 weeks");
  setA($$("dPctS"), "fill", clean ? "#4ade80" : "#fbbf24");
  setA($$("dRing"), "stroke", clean ? "#22c55e" : "#f59e0b");
  setA($$("dRing"), "stroke-dasharray", `${(653.5 * pct / 100).toFixed(1)} 654`);
  // the team
  const w = dhAt(t), onPhone = t >= S[1] - 0.2 && t < C[3].s;
  person("dpc", "pc", t, 180, 1010, 1.0, 0.7, clean, 1);
  person("dd1", "dev", t, 620, 1010, 1.0, w.x < 620 ? -0.7 : 0.7, clean, 2, { type: !clean && t > S[2] ? 0 : 1 });
  person("dd2", "dev2", t, 920, 1010, 1.0, w.x < 920 ? -0.7 : 0.7, clean, 3, { type: !speaking("dev2", t) && (clean || t < C[5].s - 0.5) });
  person("dsu", "sup", t, 1220, 1010, 1.0, w.x < 1220 ? -0.7 : 0.7, clean, 4);
  person("dpm", "pm", t, 1520, 1010, 1.0, -0.7, clean, 5);
  holdToHead("ddhP", onPhone);
  const dx = clean ? 400 : w.x;
  person("ddh", "dh", t, dx, 1040, 1.05, t < C[1].e ? -0.6 : 0.7, clean, 6, { go: clean ? 0 : w.v, lean: 4, shock: t > C[0].e - 0.6 && t < C[1].e ? 0.35 : 0 });
  // what each of them says, over their head
  for (let i = 0; i < 4; i++) {
    const at = [CW(4, "stuck", 0, -0.1), CW(5, "Then", 0, 0), CW(6, "nine", 0, -0.1), CW(7, "ninety", 0, -0.1)][i];
    const k = clean ? 0 : popScale(t, at), hit = Math.sin(Math.PI * prog(t, T.said[i] - 0.1, T.said[i] + 0.5));
    setA($$("dB" + i), "transform", `translate(${620 + i * 300},${(488 + Math.sin(t * 2 + i) * 5 - hit * 24).toFixed(1)}) rotate(${(Math.sin(t * 2.3 + i) * 2 + hit * 5).toFixed(2)}) scale(${(Math.max(0, k) * (1 + hit * 0.22)).toFixed(3)})`);
    setA($$("dB" + i), "opacity", mode === "cool" && t > S[4] ? 0 : 1);
  }
}

/* ---------- the flashback ---------- */
function chat(t) {
  // the work lives on notes that never settle
  const sw = 1 - smoother(prog(t, T.blk - 0.1, T.blk + 0.5));
  setA($$("dSw"), "opacity", sw.toFixed(2));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + t * 0.9, R = 560 + 190 * Math.sin(i * 2.4 + t * 0.8);
    setA($$("dW" + i), "transform", `translate(${(960 + Math.cos(a) * R * 1.15).toFixed(1)},${(540 + Math.sin(a) * R * 0.62).toFixed(1)}) rotate(${(Math.sin(t * 2 + i) * 30).toFixed(1)}) scale(${(1 + 0.3 * Math.sin(a)).toFixed(2)})`);
  }
  // the chat scrolls: the blocker comes up from the bottom and is gone
  const ph = smoother(prog(t, S[4], S[4] + 0.5)) * (1 - smoother(prog(t, T.twin - 0.15, T.twin + 0.35)));
  setA($$("dPh"), "opacity", ph.toFixed(2));
  setA($$("dPh"), "transform", `translate(0,${((1 - ph) * 160).toFixed(1)})`);
  const u = prog(t, T.blk - 0.2, T.twin + 0.1);
  setA($$("dMs"), "transform", `translate(0,${(t < T.blk - 0.2 ? 620 - (t - S[4]) * 60 : lerp(620 - (T.blk - 0.2 - S[4]) * 60, -700, u)).toFixed(1)})`);
  // two teams draw the same screen, piece by piece
  const tw = smoother(prog(t, T.twin, T.twin + 0.45)) * (1 - smoother(prog(t, T.pct - 0.1, T.pct + 0.3)));
  [0, 1].forEach((s) => {
    setA($$("dTw" + s), "opacity", tw.toFixed(2));
    setA($$("dTw" + s), "transform", `translate(${(s ? 1390 + (1 - tw) * 500 : 530 - (1 - tw) * 500).toFixed(1)},560) scale(1.18)`);
    for (let i = 0; i < 4; i++) setA($$("dTp" + s + i), "opacity", smoother(prog(t, T.twin + 0.45 + i * 0.3 + s * 0.12, T.twin + 0.75 + i * 0.3 + s * 0.12)).toFixed(2));
    setA($$("dTt" + s), "opacity", smoother(prog(t, T.twin + 1.45, T.twin + 1.75)).toFixed(2));
  });
  const eq = popScale(t, T.twin + 1.7, 0.4) * (1 - smoother(prog(t, T.pct - 0.1, T.pct + 0.2)));
  setA($$("dEq"), "opacity", eq > 0 ? Math.min(1, eq).toFixed(2) : 0);
  // ninety percent, until somebody looks at it
  const k = popScale(t, T.pct + 0.1, 0.5), q = prog(t, T.feel, T.feel + 0.7);
  put($$("dBt"), q > 0.45 ? "?" : "90%");
  setA($$("dBt"), "fill", q > 0.45 ? "#f87171" : "#fbbf24");
  setA($$("dBig"), "opacity", k > 0 ? 1 : 0);
  setA($$("dBig"), "transform", `translate(960,560) rotate(${(Math.sin(t * 7) * (3 + q * 6)).toFixed(2)}) scale(${(Math.max(0, k) * (1 - 0.85 * Math.sin(Math.PI * Math.min(1, q * 1.1)) ** 2) * (1 + 0.04 * Math.sin(t * 9))).toFixed(3)},${(Math.max(0, k)).toFixed(3)})`);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the hospital's screen, and the news
shot(0, "hosp", "tense", [key(0, 1.0, 960, 540), key(2.3, 1.12, 1020, 500)]);
shot(2.3, "hosp", "tense", [key(2.3, 1.9, 1120, 300), key(C[0].s - 0.3, 2.1, 1120, 300)], { whip: 1 });
shot(C[0].s - 0.3, "room", "tense", [key(C[0].s - 0.3, 1.55, 330, 560), key(C[0].e, 1.75, 270, 600), key(C[1].s + 0.1, 1.8, 380, 600), key(S[1], 1.9, 400, 600)], { wipe: 1 });
// 1: the hospital wants an answer
shot(S[1], "hosp", "cool", [key(S[1], 1.5, 1360, 560), key(C[3].s - 0.35, 1.75, 1430, 600)], { wipe: 1 });
shot(C[3].s - 0.35, "room", "cool", [key(C[3].s - 0.35, 1.9, 410, 610), key(S[2], 1.8, 450, 600)], { whip: 1 });
// 2: along the team, one move
shot(S[2], "room", "cool", null, { cam: null, track: (t) => { const w = dhAt(t); return [1.7 - 0.12 * w.v, w.x + lerp(90, 120, prog(w.x, 400, 800)), 590]; } });
// 3: ninety percent of what?
shot(S[3], "room", "tense", [key(S[3], 1.18, 1080, 530), key(T.what - 0.2, 1.24, 1100, 530), key(T.what + 0.5, 1.95, 1380, 610), key(C[9].s - 0.15, 2.1, 1380, 606)]);
shot(C[9].s - 0.15, "room", "tense", [key(C[9].s - 0.15, 1.8, 200, 610), key(S[4], 2.0, 200, 604)], { whip: 1 });
// 4: how it happened
shot(S[4], "chat", "chat", [key(S[4], 1.0, 960, 540), key(T.blk, 1.08, 960, 540), key(T.blk + 0.7, 1.45, 960, 560), key(T.twin - 0.1, 1.5, 960, 480), key(T.twin + 0.5, 1.0, 960, 540), key(T.pct, 1.05, 960, 540), key(S[5], 1.2, 960, 540)], { wipe: 1 });
// 5: the notes become a tracker
shot(S[5], "room", "cool", [key(S[5], 1.1, 960, 500), key(T.synax, 1.22, 960, 420)], { wipe: 1 });
shot(T.synax, "room", "clean", [key(T.synax, 1.22, 960, 420), key(T.synax + 2.2, 1.06, 1010, 470), key(S[6], 1.0, 1140, 470)], { logo: 1 });
// 6: Synax Work & Delivery, the tasks moving behind the cards
shot(S[6], "room", "clean", [key(S[6], 1.0, 1140, 470), key(S[7], 1.0, 1150, 462)], { cards: 1 });
// 7: going live
shot(S[7], "hosp", "clean", [key(S[7], 1.15, 1200, 520), key(C[14].s - 0.1, 1.35, 1290, 520)], { wipe: 1 });
shot(C[14].s - 0.1, "hosp", "clean", [key(C[14].s - 0.1, 1.7, 1440, 600), key(T.doors + 0.1, 1.6, 1400, 600), key(T.doors + 1.5, 1.2, 620, 540), key(C[15].e, 1.12, 640, 540), key(S[8], 1.0, 960, 540)], { whip: 1 });
// 8: brand close
shot(S[8], "hosp", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
const TAGS = [[C[0].s, "Project Coordinator"], [C[1].s, "Head of Delivery", C[1].e], [C[2].s, "Hospital Administrator", C[2].s + 3], [C[4].s, "Developer, Team A", C[4].e], [C[5].s, "Developer, Team B", C[5].e], [C[6].s, "Support", C[6].e], [C[7].s, "Project Manager", C[7].e]];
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
const STEPS = [["FileText", "Project"], ["ListChecks", "Tasks"], ["Users", "Meeting"], ["Headset", "Tickets"], ["Timer", "Time & cost"], ["ChartColumn", "Dashboard"]];
const row3 = (name, st, c, id = "") => `<div class="prow"${id ? ` id="${id}"` : ""}><span>${name}</span><i class="st ${c}">${st}</i></div>`;
const rrow = (p, name, val, k) => `<div class="rrow" id="${p}r${k}"><span class="tk" id="${p}t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  const P = [
    ["FileText", "Project & SOW", row3("Hospital needs", "Listed", "done", "f0a") + row3("SOW", "Attached", "done", "f0b") + row3("Tasks", "40", "now", "f0c")],
    ["ListChecks", "Work Tracker", row3("Login · Team A", "60%", "now", "f1a") + row3("Blocker", "Approval", "bad", "f1b") + row3("Reminders · Team B", "Done", "done", "f1c")],
    ["Users", "Daily meeting", rrow("f2", "Blocker raised", "Today", 0) + rrow("f2", "Owner", "Set", 1) + rrow("f2", "Kept with task", "Yes", 2)],
    ["Headset", "Support ticket", row3("From the hospital", "Open", "bad", "f3a") + row3("Time limit", "4 h left", "now", "f3b") + row3("Workspace", "The same one", "done", "f3c")],
    ["Timer", "Timesheets & costs", `<div class="big"><b id="f4n">0</b><span>hours logged</span></div><div class="mbar"><i id="f4b"></i></div>${row3("Costs", "On the project", "done", "f4s")}`],
    ["ChartColumn", "Dashboard", `<div class="quad">${[["Really done", "36/40"], ["Blocked", "0"], ["Open tickets", "1"], ["Due to bill", "2"]].map(([n, v], k) => `<div class="q" id="f5${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:1330px;top:250px;transform-origin:0 0"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  // the order's progress along the line
  $("#cons").innerHTML = `<div id="prog" style="position:absolute;left:240px;right:240px;top:44px;height:92px;border-radius:46px;background:rgba(10,20,40,.9);border:2px solid rgba(147,197,253,.5);display:flex;align-items:center;padding:0 34px"><div style="position:absolute;left:100px;right:100px;top:34px;height:8px;border-radius:4px;background:#24365c"><i id="pgB" style="display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#3b82f6,#22c55e)"></i></div>${STEPS.map(([i, n], k) => `<div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;color:#cbd5e1;font-size:17px;font-weight:700"><span id="pg${k}" style="width:46px;height:46px;border-radius:50%;background:#24365c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:25px">${ic(i)}</span>${n}</div>`).join("")}</div>`;
  $("#logo").style.top = "868px";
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
      const near = false;
      const dof = near ? 9 : li === 0 && cy > 420 && name !== "chat" ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode, clean = mode === "clean";
  if (sh.set === "hosp") hosp(t, mode);
  if (sh.set === "room") room(t, mode);
  if (sh.set === "chat") chat(t);

  // lighting
  $("#world").style.filter = mode === "cool" ? "saturate(.85) brightness(.97)" : clean ? "brightness(1.08) saturate(1.06)" : "none";
  const redOn = mode === "tense" ? 0.22 + 0.3 * prog(t, T.alert, S[4]) : 0;
  const pulse = 0.5 + 0.5 * Math.max(0, Math.sin(t * 4.5));
  $("#red").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#redglow").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#vig").style.opacity = clean ? 0.2 : 0.65;
  $("#cool").style.opacity = mode === "cool" ? 0.25 : 0;
  $("#cleanL").style.opacity = clean ? 0.3 : 0;
  $("#dim").style.opacity = 0;
  $("#flash").style.opacity = clamp(1 - Math.abs(t - T.synax) / 0.28).toFixed(3);
  $("#fbLabel").style.opacity = sh.set === "chat" ? win(t, S[4] + 0.5, T.twin - 0.2, 0.3) : 0;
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
  const left = Math.max(60, Math.round(lerp(240, 60, prog(t, C[2].e, C[9].s - 0.2)) / 5) * 5);
  const cd = t > C[2].e && t < S[4];
  $("#timer").style.opacity = cd ? smoother(prog(t, C[2].e, C[2].e + 0.4)) : 0;
  put($("#timer"), `${ic("Clock")}Hospital decides at 18:00 · <b>${Math.floor(left / 60)} h ${String(left % 60).padStart(2, "0")} min</b>`);
  $("#timer").style.transform = `scale(${(1 + (left < 100 ? 0.04 : 0.02) * Math.max(0, Math.sin(t * (left < 100 ? 8 : 4.5)))).toFixed(3)})`;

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
    pulse1("f0a", CW(12, "customer", 0, -0.1), 0.12);
    pulse1("f0b", CW(12, "SOW", 0, -0.1), 0.14);
    pulse1("f1a", CW(12, "owner", 0, -0.1), 0.12);
    pulse1("f1c", CW(12, "progress", 0, -0.1), 0.12);
    pulse1("f1b", CW(12, "blockers", 0, -0.1), 0.16);
    ticks("f2", [F[2] + 0.5, CW(12, "kept", 0, 0), CW(12, "work", 1, 0)]);
    pulse1("f3a", CW(12, "tickets", 0, -0.1), 0.12);
    pulse1("f3b", CW(12, "limit", 0, -0.2), 0.14);
    pulse1("f3c", CW(12, "same", 0, -0.1), 0.12);
    const c1 = smoother(prog(t, F[4] + 0.2, CW(12, "recorded", 0, 0.2)));
    put($("#f4n"), String(Math.round(320 * c1)));
    $("#f4b").style.width = (82 * c1).toFixed(1) + "%";
    pulse1("f4s", CW(12, "costs", 0, 0), 0.12);
    for (let k = 0; k < 4; k++) $("#f5" + k).style.opacity = smoother(prog(t, F[5] + 0.25 + k * 0.3, F[5] + 0.6 + k * 0.3));
    pulse1("f50", CW(12, "done", 0, -0.1), 0.1);
    pulse1("f53", CW(12, "billed", 0, -0.2), 0.1);
  }
  $("#ripple").style.opacity = 0;

  // end card
  const ec = sh.endcard ? smoother(prog(t, S[8], S[8] + 0.7)) : 0;
  $("#end").style.opacity = ec;
  const e1 = prog(t, CW(16, "Stop", 0, 0.1), CW(16, "Stop", 0, 0.8)), e2 = prog(t, CW(16, "Synax", 0, -0.2), CW(16, "Synax", 0, 0.5));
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
  sfx(0.3, "error", 0.25);
  sfx(1.5, "error", 0.2);
  SHOTS.forEach((x) => x.whip ? sfx(x.t0 - 0.06, "whip", 0.3) : x.wipe ? sfx(x.t0 - 0.3, "whoosh", 0.3) : 0);
  sfx(2.4, "hit", 0.35);
  sfx(C[1].s - 0.1, "hit", 0.3);
  sfx(S[1] - 0.9, "phone2", 0.16);
  sfx(C[3].s - 0.1, "hit", 0.3);
  WALK.forEach(([a, b]) => steps(a + 0.1, b, 0.3, 0.28));
  [CW(4, "stuck"), CW(5, "Then"), CW(6, "nine"), CW(7, "ninety")].forEach((x) => { sfx(x - 0.1, "pop", 0.3); sfx(x, "error", 0.1); });
  T.said.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.what, "hit", 0.4);
  sfx(C[9].s - 0.2, "clockt", 0.3);
  sfx(S[4] + 0.3, "paper", 0.35);
  for (let x = T.blk - 0.2; x < T.twin - 0.2; x += 0.36) sfx(x, "pop", 0.14);
  sfx(CW(10, "blocker"), "error", 0.22);
  sfx(T.twin, "whoosh", 0.28);
  for (let i = 0; i < 4; i++) sfx(T.twin + 0.45 + i * 0.3, "keys", 0.16);
  sfx(T.twin + 1.7, "hit", 0.32);
  sfx(T.pct + 0.1, "hit", 0.34);
  sfx(T.feel, "glitch", 0.32);
  sfx(S[5] + 0.6, "paper", 0.2);
  sfx(T.synax - 1.2, "riser", 0.45);
  sfx(T.synax, "logo", 0.55);
  sfx(T.synax + 0.1, "paper", 0.45);
  for (let i = 0; i < 10; i++) sfx(T.synax + 1.1 + i * 0.13, "tink", 0.12);
  T.feats.forEach((x, k) => { if (k) sfx(x - 0.6, "whoosh", 0.14); sfx(x, "pop", 0.24); sfx(x + 0.15, "okbeep", 0.14); });
  DONE_AT.forEach((x, k) => { if (k >= 12 && k < 36 && k % 3 === 0) sfx(x + 0.5, "ping", 0.07); });
  sfx(T.works, "okbeep", 0.3);
  sfx(T.doors, "roll", 0.25);
  steps(T.first - 2.4, T.first + 1.6, 0.27, 0.18);
  sfx(S[8], "logo", 0.4);
  sfx(CW(16, "Synax", 0, -0.1), "endchime", 0.4);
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
