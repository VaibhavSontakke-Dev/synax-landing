/* Asset Management film, "Who Has the Laptop?" (Watch overview on /products/asset-management). A salesperson flies to a client at
   noon and their laptop dies. The company bought sixty and nobody can find one: the storeroom is full of empty boxes, the
   sheet is old, one laptop left with an employee in March, and the dead one's warranty ended last week. A laptop passes from
   desk to desk and everyone will write it down later. With Synax Asset Management every item gets a code, and each stop adds
   to its record. Scenes: 0 the laptop dies, 1 one hour, 2 the search, 3 sixty laptops, 4 from hand to hand (flashback), 5 the
   storeroom puts itself right, 6 the same journey on record, 7 the flight, 8 brand close. Helpers are in lib.js, art in art*.js. */

/* ---------- the clip timeline ---------- */
const GAP = [0, 0.4, 0.5, 2.9, 1.3, 0.5, 0.5, 0.8, 1.7, 1.4, 1.2, 3.6, 2.0, 0.4, 0.8, 1.6];
const C = [];
CLIPS.forEach((cl, k) => {
  const w = WORDS[k];
  const speech = w[w.length - 1].t + w[w.length - 1].d - w[0].t;
  const s = k === 0 ? 2.3 : C[k - 1].e + GAP[k];
  C.push({ who: cl.who, s, e: s + speech, file: s - w[0].t });
});
const TOTAL = C[C.length - 1].e + 2.6;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function CW(k, word, nth = 0, off = 0) {
  const ws = WORDS[k].filter((x) => norm(x.w) === norm(word));
  if (!ws.length) throw new Error("word not found: " + k + " " + word);
  return C[k].file + ws[Math.min(nth, ws.length - 1)].t + off;
}
const S = [0, C[2].s - 0.3, C[3].s - 2.5, C[7].s - 0.3, C[9].s - 0.7, C[10].s - 0.5, C[11].s - 1.3, C[12].s - 1.3, C[15].s - 0.6, TOTAL];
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
  alert: 0.5, dead: 1.15, open: S[2] + 0.55, boxes: [0, 1, 2, 3].map((i) => CW(3, "Four", 0, -0.1) + i * 0.32),
  bub: [CW(4, "six", 0, -0.1), CW(5, "March", 0, -0.2), CW(6, "ended", 0, -0.1)], sixty: CW(7, "Sixty", 0, -0.2), taxi: C[8].s - 1.5,
  synax: CW(10, "Synax", 0, -0.35),
  feats: [CW(11, "Register", 0, 0), CW(11, "purchase", 0, -0.25), CW(11, "Assign", 0, -0.1), CW(11, "returns", 0, -0.35), CW(11, "handover", 0, -0.4), CW(11, "search", 0, -0.4)],
  tiles: C[12].s, yours: CW(12, "This", 0, 0), go: C[13].e + 0.2, leave: CW(14, "taxi", 0, 0.2),
};
const D = ART.DESKS;

/* ---------- where the laptop is ---------- */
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
// first from hand to hand, then the same way on record
const PASS = [[S[4] - 0.2, CW(9, "changes", 0, 0.4), TOKX(0)], [CW(9, "store", 0, 0.25), CW(9, "desk", 0, 0.25), TOKX(1)], [CW(9, "one", 0, 0), CW(9, "another", 0, 0.2), TOKX(2)], [CW(9, "Every", 0, -0.1), CW(9, "said", 0, 0), TOKX(3)], [CW(9, "later", 0, 0.35), CW(9, "later", 1, 0), TOKX(4)]];
const passAt = path(PASS, -500);
const RIDE = T.feats.map((tf, k) => [k ? tf - 0.75 : S[6] - 0.2, tf + 0.2, TOKX(k)]);
const rideAt = path(RIDE, -700);
const lapAt = (t) => (t < S[5] ? passAt(t) : rideAt(t));

/* ---------- sets and people ---------- */
const SETS = {
  office2: { p: [0.85, 0.95, 1], L: ["bg", "mid", "fg"] },
  store2: { p: [0.85, 0.95, 1], L: ["bg", "mid", "fg"] },
  trail: { p: [0.6, 1, 1, 1.3], L: ["bg", "mid", "desk", "fg"] },
};
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("office2", 1, "xad", "ead", 620, 1010, 1.0);
addPerson("office2", 1, "xhd", "ehd", 940, 1030, 1.05);
addPerson("office2", 1, "xhr", "ehr", 1240, 1010, 1.0, "clipboard");
addPerson("office2", 1, "xac", "eac", 1540, 1010, 1.0, "report");
addPerson("office2", 1, "xsa", "esa", 300, 1020, 1.0, "laptop");
addPerson("store2", 2, "xit", "eit", 960, 1030, 1.0);
const ALONG = ["eit", "eac", "esa", "ehd", "ehr", "ead"];
ALONG.forEach((c, k) => addPerson("trail", 1, "xt" + k, c, D[k] + 130, 1010, 1.0));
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
  // the dead screen over the salesperson's laptop
  $$("xsa").insertAdjacentHTML("beforeend", `<g id="eDead" transform="translate(0,-214) rotate(-3)"><rect x="-70" y="-42" width="140" height="80" rx="4" fill="#0b1220"/><path d="M-20,-22 L20,18 M20,-22 L-20,18" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/></g>`);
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

/* ---------- the sales office ---------- */
function office2(t, mode) {
  const clean = mode === "clean";
  const min = clean ? 5 : lerp(0, 55, prog(t, 0, C[8].s));
  setA($$("eMn"), "transform", `rotate(${(min * 6).toFixed(1)} 150 80)`);
  setA($$("eHr"), "transform", `rotate(${(300 + min / 2).toFixed(1)} 150 80)`);
  setA($$("eBad"), "opacity", clean ? 0 : 1);
  setA($$("eGood"), "opacity", clean ? 1 : 0);
  if (!clean) for (let i = 0; i < 5; i++) setA($$("eR" + i), "opacity", (0.7 + 0.3 * Math.sin(t * 2.6 + i * 1.4)).toFixed(2));
  else {
    const q = "laptop, available", n = Math.floor(q.length * prog(t, S[7] + 0.1, S[7] + 1.0));
    put($$("eQ"), q.slice(0, n) + (t < T.yours && Math.sin(t * 9) > 0 ? "|" : ""));
    for (let i = 0; i < 4; i++) {
      const k = popScale(t, T.tiles - 0.1 + i * 0.13), hit = i === 0 ? Math.sin(Math.PI * prog(t, CW(12, "available"), CW(12, "available") + 0.5)) : 0;
      const x = 565 + i * 203;
      setA($$("eT" + i), "transform", `translate(${x},262) scale(${(Math.max(0, k) * (1 + 0.12 * hit)).toFixed(3)}) translate(${-x},-262)`);
    }
    const r = prog(t, T.yours - 0.2, T.yours + 0.35);
    setA($$("eRes"), "opacity", smoother(r).toFixed(2));
    setA($$("eRes"), "transform", `translate(0,${((1 - back(r)) * 60).toFixed(1)})`);
    const got = t >= CW(12, "assigned", 0, 0.1);
    put($$("eBtT"), got ? "Assigned to you" : "Available");
    setA($$("eBt"), "fill", got ? "#2563eb" : "#16a34a");
  }
  // the taxi comes for the passenger, and in the end takes them
  const tx = clean ? lerp(1700, 2420, Math.pow(prog(t, T.leave, T.leave + 1.7), 2)) : lerp(2420, 1700, eo(prog(t, T.taxi, T.taxi + 1.2)));
  setA($$("eTaxi"), "transform", `translate(${tx.toFixed(1)},${(576 + Math.sin(t * 34) * 1.2).toFixed(1)}) scale(-0.95,0.95)`);
  // the dead laptop
  const zu = prog(t, T.dead, T.dead + 0.5);
  setA($$("eZap"), "opacity", !clean && zu > 0 && zu < 1 ? 1 : 0);
  setA($$("eZap"), "transform", `translate(300,810) scale(${(0.7 + 0.9 * Math.sin(Math.PI * zu)).toFixed(2)}) rotate(${(Math.sin(t * 40) * 12).toFixed(1)})`);
  setA($$("eDead"), "opacity", !clean && t > T.dead + 0.1 ? 1 : 0);
  for (let i = 0; i < 5; i++) {
    const u = (t * 0.55 + i * 0.2) % 1, on = !clean && t > T.dead + 0.2;
    setA($$("eS" + i), "opacity", on ? (0.55 * Math.sin(Math.PI * u)).toFixed(2) : 0);
    setA($$("eS" + i), "transform", `translate(${(360 + Math.sin(u * 5 + i) * 34 + u * 40).toFixed(1)},${(756 - u * 250).toFixed(1)}) scale(${(0.6 + u * 1.5).toFixed(2)})`);
  }
  const bye = clean ? prog(t, T.go, T.go + 2.7) : 0, be = bye * bye * (3 - 2 * bye);
  const jump = !clean ? Math.abs(Math.sin(Math.PI * 2 * prog(t, T.dead, T.dead + 0.6))) * 20 : 0;
  person("xad", "adm", t, 620, 1010, 1.0, clean && t < T.yours ? 0.5 : -0.6, clean, 1, { point: clean && t > T.yours - 0.1 && t < C[12].e ? -128 + Math.sin(t * 5) * 8 : null });
  person("xhd", "hd", t, 940, 1030, 1.05, -0.4, clean, 2);
  person("xhr", "hr", t, 1240, 1010, 1.0, -0.6, clean, 3);
  person("xac", "acc", t, 1540, 1010, 1.0, -0.7, clean, 4);
  person("xsa", "sal", t, lerp(300, 2250, be), 1020 + 40 * Math.min(1, bye * 5) - jump, 1.0, 0.6, clean, 5, { type: !clean && t < T.dead, go: bye > 0 && bye < 1 ? Math.min(1, Math.sin(Math.PI * bye) * 1.8) : 0, fast: 1, lean: 6, shock: !clean && t > T.dead && t < C[0].e ? 0.6 : 0 });
  [620, 1240, 1540].forEach((x, i) => {
    const k = clean ? 0 : popScale(t, T.bub[i]), at = [CW(7, "sheet"), 0, CW(7, "warranty")][i], hit = at ? Math.sin(Math.PI * prog(t, at - 0.1, at + 0.5)) : 0;
    setA($$("eB" + i), "transform", `translate(${x},${(490 + Math.sin(t * 2 + i) * 5 - hit * 22).toFixed(1)}) rotate(${(Math.sin(t * 2.3 + i) * 2).toFixed(2)}) scale(${(Math.max(0, k) * (1 + hit * 0.2)).toFixed(3)})`);
  });
}

/* ---------- the storeroom ---------- */
function store2(t, mode) {
  const clean = mode === "clean";
  setA($$("eLamp"), "opacity", (0.75 + 0.25 * Math.sin(t * 2) * (clean ? 0.2 : 1)).toFixed(2));
  for (let i = 0; i < 18; i++) {
    const sx = 345 + (i % 6) * 246, sy = [310, 510, 710][Math.floor(i / 6)];
    const fx = 130 + hash(i, 3) * 1660, fy = 905 + hash(i, 5) * 130, fr = (hash(i, 9) - 0.5) * 150;
    // out they come, with a bounce, and each goes back to its own place
    const t0 = T.open + hash(i, 7) * 0.75, u = prog(t, t0, t0 + 0.7), b = t - t0 - 0.7;
    const k = clean ? smoother(prog(t, T.synax + 0.1 + i * 0.055, T.synax + 1.0 + i * 0.055)) : 0;
    let x = lerp(sx, fx, u), y = sy + (fy - sy) * u * u - Math.sin(Math.PI * u) * 60, r = fr * u * (1 + 0.6 * Math.sin(Math.PI * u));
    if (b > 0 && b < 0.7) y -= Math.abs(Math.sin(b * 8)) * 46 * Math.exp(-b * 5);
    const shake = !clean && t < t0 && t > T.open - 0.5 ? Math.sin(t * 60 + i) * 5 : 0;
    const arc = Math.sin(Math.PI * k);
    x = lerp(x, sx, k) + shake;
    y = lerp(y, sy, k) - arc * 130;
    r = lerp(r, 0, k) + arc * 340 * (i % 2 ? 1 : -1) * (1 - k);
    setA($$("eI" + i), "transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(1 + arc * 0.16).toFixed(3)})`);
    const c = clean ? popScale(t, T.synax + 1.05 + i * 0.055, 0.4) : 0;
    setA($$("eC" + i), "transform", `translate(${sx},${sy + 12}) scale(${Math.max(0, c).toFixed(3)})`);
  }
  [300, 610, 1310, 1620].forEach((x, i) => {
    const k = clean ? 1 - smoother(prog(t, T.synax, T.synax + 0.4)) : popScale(t, T.boxes[i]);
    setA($$("eE" + i), "transform", `translate(${x},${(1000 - Math.abs(Math.sin(Math.PI * prog(t, CW(3, "empty"), CW(3, "empty") + 0.4))) * 24).toFixed(1)}) scale(${Math.max(0, k).toFixed(3)})`);
  });
  const dodge = !clean && t > T.open && t < T.open + 1.5;
  person("xit", "it", t, 960, 1030, 1.0, dodge ? Math.sin(t * 8) : -0.2, clean, 2, { shock: dodge ? 0.8 : 0 });
  if (dodge) { arm("xitP", 1, -150 + Math.sin(t * 16) * 12); arm("xitP", -1, 150 + Math.sin(t * 18) * 12); }
}

/* ---------- the hall ---------- */
const CLEANS = ["REGISTER", "WARRANTY", "ASSIGN", "RETURN", "HISTORY", "SEARCH"], WAS = ["STORE", "SALES", "TEAM TWO", "REPAIR", "WHO?", ""];
function trail(t, mode) {
  const clean = mode === "clean", L = lapAt(t);
  for (let k = 0; k < 6; k++) {
    const there = clean && t >= T.feats[k] + 0.15;
    put($$("eSg" + k), (clean ? CLEANS : WAS)[k]);
    setA($$("eBd" + k), "fill", there ? "#16a34a" : "#0b1220");
    setA($$("eBd" + k), "opacity", there ? 1 : 0.55);
    const hit = clean ? Math.sin(Math.PI * prog(t, T.feats[k], T.feats[k] + 0.6)) : 0;
    setA($$("eIc" + k), "transform", `translate(-150,470) rotate(${(Math.sin(t * 2 + k) * 4 + hit * 14).toFixed(1)}) scale(${(1 + hit * 0.3).toFixed(3)})`);
    // everyone who lets it go will write it down later
    const at = !clean && k < 4 ? PASS[k + 1][0] : 1e9, b = popScale(t, at) * (1 - smoother(prog(t, at + 1.5, at + 1.9)));
    setA($$("eL" + k), "transform", `translate(${D[k] + 130},${(478 + Math.sin(t * 3) * 5).toFixed(1)}) rotate(${(Math.sin(t * 4) * 4).toFixed(1)}) scale(${Math.max(0, b).toFixed(3)})`);
    if (Math.abs(L.x - D[k]) > 1700) continue;
    person("xt" + k, "", t, D[k] + 130, 1010, 1.0, clamp((L.x - D[k] - 130) / 260, -1, 1), clean, k + 1, { mood: 0.4, point: Math.abs(L.x - TOKX(k)) < 260 && L.v > 0.05 ? 84 : there && t < T.feats[k] + 1.4 ? -112 + Math.sin(t * 7) * 12 : null });
  }
  const lost = clean ? 0 : smoother(prog(t, CW(9, "never", 0, -0.1), CW(9, "came", 0, 0.3)));
  const hop = Math.abs(L.v) * 70;
  setA($$("eLap"), "transform", `translate(${L.x.toFixed(1)},${(784 - hop).toFixed(1)}) rotate(${(L.v * 9 + Math.sin(t * 20) * 4 * lost).toFixed(2)}) scale(${(1 + L.v * 0.08).toFixed(3)})`);
  setA($$("eLap"), "opacity", (1 - 0.82 * lost).toFixed(2));
  setA($$("eLapG"), "opacity", clean ? (0.7 + 0.3 * Math.sin(t * 4)).toFixed(2) : 0);
  setA($$("eTr"), "opacity", clean ? (L.v * 0.6).toFixed(2) : 0);
  setA($$("eLs"), "fill", clean ? "#1d4ed8" : "#64748b");
  put($$("eLx"), clean ? "AST-0057" : lost > 0.3 ? "?" : "");
  // the line behind it: the record, only as far as it has gone
  setA($$("eLine"), "opacity", clean ? 1 : 0);
  setA($$("eLn"), "width", Math.max(0, L.x + 600).toFixed(1));
  setA($$("eDash"), "d", `M-600,825 L${L.x.toFixed(1)},825`);
  setA($$("eDash"), "stroke-dashoffset", (-(t * 260) % 100).toFixed(1));
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the laptop dies
shot(0, "office2", "tense", [key(0, 1.45, 420, 620), key(1.0, 1.9, 320, 680), key(C[0].e, 2.0, 320, 640), key(C[1].s + 0.2, 1.75, 520, 610), key(S[1], 1.85, 560, 604)]);
// 1: one hour
shot(S[1], "office2", "cool", [key(S[1], 1.7, 920, 610), key(S[2], 2.05, 930, 600)], { whip: 1 });
// 2: the storeroom, then the team
shot(S[2], "store2", "tense", [key(S[2], 1.0, 960, 540), key(C[3].s - 0.3, 1.08, 960, 560), key(C[3].s + 0.2, 1.22, 960, 620), key(C[4].s - 0.6, 1.28, 960, 624)], { wipe: 1 });
shot(C[4].s - 0.6, "office2", "cool", [key(C[4].s - 0.6, 1.6, 680, 570), key(C[4].e + 0.05, 1.7, 670, 570), key(C[5].s + 0.15, 1.7, 1220, 570), key(C[5].e + 0.05, 1.7, 1220, 570), key(C[6].s + 0.15, 1.7, 1500, 570), key(S[3], 1.8, 1500, 570)], { wipe: 1 });
// 3: sixty laptops
shot(S[3], "office2", "tense", [key(S[3], 1.12, 960, 540), key(T.sixty - 0.2, 1.2, 950, 540), key(T.sixty + 0.4, 1.9, 940, 610), key(T.taxi - 0.1, 2.1, 940, 604)], { whip: 1 });
shot(T.taxi - 0.1, "office2", "tense", [key(T.taxi - 0.1, 1.9, 1760, 390), key(C[8].s - 0.12, 2.1, 1750, 400)], { whip: 1 });
shot(C[8].s - 0.12, "office2", "tense", [key(C[8].s - 0.12, 1.8, 330, 620), key(S[4], 2.0, 330, 612)], { whip: 1 });
// 4: from hand to hand
const lapCam = (t) => { const L = lapAt(t); return [lerp(1.3, 1.12, Math.min(1, L.v * 1.2)), L.x + 320, 512 + 10 * L.v]; };
shot(S[4], "trail", "flash", null, { wipe: 1, cam: null, track: lapCam });
// 5: the storeroom puts itself right
shot(S[5], "store2", "cool", [key(S[5], 1.2, 960, 580), key(T.synax, 1.05, 960, 560)], { wipe: 1 });
shot(T.synax, "store2", "clean", [key(T.synax, 1.05, 960, 560), key(T.synax + 2, 1.0, 960, 520), key(S[6], 1.06, 960, 520)], { logo: 1 });
// 6: the same journey, on record
shot(S[6], "trail", "clean", null, { wipe: 1, cam: null, track: lapCam, cards: 1 });
// 7: the flight
shot(S[7], "office2", "clean", [key(S[7], 1.1, 860, 500), key(C[12].s, 1.35, 830, 470), key(C[13].s - 0.15, 1.42, 820, 474)], { wipe: 1 });
shot(C[13].s - 0.15, "office2", "clean", [key(C[13].s - 0.15, 1.8, 340, 620), key(T.go + 0.1, 1.7, 380, 610), key(T.go + 2.2, 1.15, 1250, 520), key(T.leave + 1.6, 1.2, 1330, 500)], { whip: 1 });
shot(T.leave + 1.6, "office2", "clean", [key(T.leave + 1.6, 1.2, 1330, 500), key(S[8], 1.0, 1000, 540)]);
// 8: brand close
shot(S[8], "office2", "clean", [key(S[8], 1.0, 1000, 540)], { endcard: 1 });
const TAGS = [[C[0].s, "Sales Engineer", C[0].e], [C[1].s, "Office Admin", C[1].e], [C[2].s, "Head of Sales"], [C[3].s, "IT Support", C[3].e], [C[5].s, "HR", C[5].e], [C[6].s, "Accounts", C[6].e]];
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
const STEPS = [["ClipboardList", "Register"], ["ShieldCheck", "Warranty"], ["UserCheck", "Assign"], ["PackageCheck", "Return"], ["BookOpen", "History"], ["Search", "Search"]];
const row3 = (name, st, c, id = "") => `<div class="prow"${id ? ` id="${id}"` : ""}><span>${name}</span><i class="st ${c}">${st}</i></div>`;
const rrow = (p, name, val, k) => `<div class="rrow" id="${p}r${k}"><span class="tk" id="${p}t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  const P = [
    ["ClipboardList", "Asset register", row3("Make and model", "Recorded", "done", "f0a") + row3("Serial number", "Recorded", "done", "f0b") + row3("Asset code", "AST-0057", "now", "f0c")],
    ["ShieldCheck", "Purchase & warranty", row3("Purchase date", "On record", "done", "f1a") + row3("Warranty expiry", "On record", "done", "f1b") + row3("Kept with", "The asset", "now", "f1c")],
    ["UserCheck", "Assignment", rrow("f2", "Employee", "Sales", 0) + rrow("f2", "Issued", "Today", 1) + rrow("f2", "Due back", "30 June", 2)],
    ["PackageCheck", "Return", row3("Returned", "Today", "done", "f3a") + row3("Condition", "Good", "done", "f3b") + row3("Status", "Available", "now", "f3c")],
    ["BookOpen", "Asset history", rrow("f4", "Registered", "by IT", 0) + rrow("f4", "Assigned", "by Admin", 1) + rrow("f4", "Returned", "to IT", 2)],
    ["Search", "Sixty laptops", `<div class="quad">${[["Available", "3"], ["Assigned", "54"], ["Lost", "1"], ["Retired", "2"]].map(([n, v], k) => `<div class="q" id="f5${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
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
      const near = name === "trail" && cfg.L[li] === "fg"; // the pillars that pass the lens
      const dof = near ? 9 : li === 0 && cy > 420 ? clamp((s - 1.5) * 2, name === "trail" ? 2.2 : 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode, clean = mode === "clean";
  if (sh.set === "office2") office2(t, mode);
  if (sh.set === "store2") store2(t, mode);
  if (sh.set === "trail") trail(t, mode);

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
  $("#fbLabel").style.opacity = mode === "flash" ? win(t, S[4] + 0.4, S[4] + 3.4, 0.3) : 0;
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
  const left = Math.max(5, Math.round(lerp(60, 5, prog(t, C[2].e, C[8].s - 0.2)) / 5) * 5);
  const cd = t > C[2].e && t < S[4];
  $("#timer").style.opacity = cd ? smoother(prog(t, C[2].e, C[2].e + 0.4)) : 0;
  put($("#timer"), `${ic("Clock")}Taxi to the airport · <b>${left} min</b>`);
  $("#timer").style.transform = `scale(${(1 + (left < 25 ? 0.04 : 0.02) * Math.max(0, Math.sin(t * (left < 25 ? 8 : 4.5)))).toFixed(3)})`;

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
    pulse1("f0a", CW(11, "model", 0, -0.1), 0.12);
    pulse1("f0b", CW(11, "serial", 0, -0.1), 0.12);
    pulse1("f0c", CW(11, "code", 0, -0.1), 0.16);
    pulse1("f1a", CW(11, "purchase", 0, 0.1), 0.12);
    pulse1("f1b", CW(11, "expiry", 0, -0.1), 0.12);
    pulse1("f1c", CW(11, "stay", 0, 0), 0.12);
    ticks("f2", [CW(11, "employee", 0, 0), CW(11, "issue", 0, 0), CW(11, "come", 0, 0)]);
    pulse1("f3a", CW(11, "returns", 0, 0.1), 0.12);
    pulse1("f3b", CW(11, "condition", 0, 0), 0.14);
    ticks("f4", [CW(11, "handover", 0, 0.2), CW(11, "history", 0, 0), CW(11, "did", 0, 0)]);
    ["available", "assigned", "lost", "retired"].forEach((w, k) => {
      $("#f5" + k).style.opacity = smoother(prog(t, F[5] + 0.3 + k * 0.15, F[5] + 0.6 + k * 0.15));
      pulse1("f5" + k, CW(11, w, 0, 0), 0.14);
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
  sfx(0.2, "keys", 0.25);
  sfx(T.dead, "glitch", 0.4);
  sfx(T.dead + 0.05, "spindown", 0.4);
  SHOTS.forEach((x) => x.whip ? sfx(x.t0 - 0.06, "whip", 0.3) : x.wipe ? sfx(x.t0 - 0.3, "whoosh", 0.3) : 0);
  sfx(C[2].s - 0.1, "hit", 0.35);
  sfx(T.open - 0.4, "roll", 0.3);
  for (let i = 0; i < 9; i++) sfx(T.open + 0.65 + i * 0.09, i % 3 ? "clank2" : "clank", 0.2);
  sfx(T.open + 0.8, "hit", 0.5);
  T.boxes.forEach((x) => sfx(x, "pop", 0.26));
  sfx(CW(3, "empty"), "error", 0.24);
  T.bub.forEach((x) => { sfx(x, "pop", 0.3); sfx(x + 0.1, "error", 0.1); });
  sfx(T.sixty, "hit", 0.42);
  sfx(T.taxi, "truck", 0.22);
  sfx(T.taxi + 1.0, "horn", 0.16);
  PASS.forEach(([a], k) => { if (k) { sfx(a, "whip", 0.2); sfx(a + 0.05, "pop", 0.22); } });
  sfx(CW(9, "never"), "glitch", 0.35);
  sfx(T.synax - 1.2, "riser", 0.45);
  sfx(T.synax, "logo", 0.55);
  sfx(T.synax + 0.1, "whoosh", 0.35);
  for (let i = 0; i < 18; i += 2) sfx(T.synax + 1.05 + i * 0.055, "tink", 0.2);
  T.feats.forEach((x, k) => { if (k) sfx(x - 0.7, "whoosh", 0.18); sfx(x, "pop", 0.24); sfx(x + 0.15, "okbeep", 0.16); });
  sfx(S[7] + 0.1, "keys", 0.2);
  for (let i = 0; i < 4; i++) sfx(T.tiles - 0.1 + i * 0.13, "ping", 0.14);
  sfx(CW(12, "assigned", 0, 0.1), "okbeep", 0.3);
  steps(T.go + 0.1, T.go + 2.5, 0.21, 0.26);
  sfx(T.leave, "truck", 0.28);
  sfx(T.leave - 0.3, "horn", 0.1);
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
    window.__T = { ...T, pass: PASS };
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
