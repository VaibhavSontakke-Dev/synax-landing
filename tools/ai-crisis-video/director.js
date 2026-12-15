/* AI & Business Intelligence film, "The Nine O'Clock Question" (Watch overview on the AI & BI page). The customer's director
   is an hour away and wants to know which lots ship this week, or the next order goes to someone else. Six printed reports
   disagree; two challans are past their return date, a packed lot has an open quality check and three payments are late:
   every fact was there and nobody was watching. With Synax AI: ask in plain language, agents that check challans, dispatch
   readiness and receivables and draft the fix, nothing changed until an approver says yes, the decision recorded, and
   dashboards. Sets of its own: the boardroom, the customer's car, the records room.
   Scenes: 0 the question, 1 the customer calls, 2 what nobody saw, 3 twenty minutes, 4 the root cause (flashback), 5 the
   turning point, 6 Synax AI, 7 the same morning, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  recs: [CW(8, "Late", 0, -0.1), CW(8, "blocked", 0, -0.2), CW(8, "late", 1, -0.1), CW(8, "We", 0, -0.1)],
  fb: S[4] + 0.05, passed: CW(10, "passed", 0, 0), inbox: CW(10, "An", 0, -0.4), pay: CW(10, "A", 2, -0.4), old: CW(10, "And", 1, -0.4), fbEnd: S[5],
  manual: [CW(11, "facts", 0, -0.1), CW(11, "Nobody", 0, -0.2), CW(11, "them", 0, -0.2)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "watches", 0, -0.2),
  feats: [CW(12, "Ask", 0, -0.15), CW(12, "Agents", 0, -0.15), CW(12, "They", 0, -0.15), CW(12, "They", 1, -0.15), CW(12, "But", 0, -0.15), CW(12, "dashboards", 0, -0.3)],
  ask: S[7] - 0.2, waits: CW(13, "waits", 0, -0.2), two: CW(13, "two", 0, -0.2), go: CW(14, "Approved", 0, 0.1), guests: CW(14, "show", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { boardroom: { p: [0.75, 0.95, 1] }, car: { p: [0.9, 1, 1.06] }, records: { p: [0.85, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
addPerson("boardroom", 1, "zan", "ana", 380, 1010, 1.0, "report");
addPerson("boardroom", 1, "zmd", "mdr", 700, 1010, 1.0);
addPerson("boardroom", 1, "zst", "stm", 1010, 1010, 1.0);
addPerson("boardroom", 1, "zds", "dsp", 1290, 1010, 1.0);
addPerson("boardroom", 1, "zac", "acm", 1540, 1010, 1.0);
addPerson("car", 1, "zcu", "cdr", 1150, 880, 1.15);
addPerson("records", 2, "zrs", "stm", 640, 1010, 1.0, "clipboard");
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
      const inner = set[ln]() + ppl;
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${inner}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["zmdP", "phone"], ["zcuP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- shared motion ---------- */
function person(id, who, t, x, y, s, look, clean, k, o = {}) {
  const pid = id + "P", sp = speaking(who, t);
  if (!o.right) arm(pid, 1, sp ? -62 + Math.sin(t * 5 + k) * 20 : -24 + Math.sin(t * 1.3 + k) * 4);
  if (!o.left) arm(pid, -1, sp ? 40 - Math.sin(t * 4 + k) * 12 : 23);
  face(pid, t, { talk: talkOf(who, t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look });
  head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 1.1 + k) * 1.5);
  place(id, x, y + bobY(t, k), s);
}

const QUESTION = "Which lots are ready to dispatch?";
const pop = (id, t, t0) => { const u = prog(t, t0, t0 + 0.35); setA($$(id), "opacity", smoother(u).toFixed(2)); };

/* ---------- the boardroom ---------- */
function boardroom(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const min = clean ? 58 : flash ? 5 : lerp(0, 40, prog(t, 0, C[9].s));
  setA($$("bMn"), "transform", `rotate(${(min * 6).toFixed(1)})`);
  setA($$("bHr"), "transform", `rotate(${(240 + min / 2).toFixed(1)})`);
  setA($$("bBad"), "opacity", clean ? 0 : 1);
  setA($$("bGood"), "opacity", clean ? 1 : 0);
  if (!clean) for (let k = 0; k < 6; k++) {
    setA($$("bN" + k), "opacity", (0.65 + 0.35 * Math.sin(t * 3 + k * 1.9)).toFixed(2));
    for (let b = 0; b < 4; b++) {
      const h = 24 + 40 * Math.abs(Math.sin(t * 0.8 + k * 1.7 + b * 2.1));
      setA($$("bB" + k + b), "y", (132 - h).toFixed(1));
      setA($$("bB" + k + b), "height", h.toFixed(1));
    }
  }
  else {
    // the question is typed, the answer comes lot by lot, and the draft waits for a yes
    const n = Math.floor(QUESTION.length * prog(t, T.ask, T.ask + 1.0));
    put($$("bQ"), QUESTION.slice(0, n) + (t < C[13].e && Math.sin(t * 9) > 0 ? "|" : ""));
    for (let k = 0; k < 5; k++) pop("bL" + k, t, C[13].s + 0.05 + k * 0.16);
    pop("bL5", t, T.waits);
    pop("bProp", t, T.two);
    const ok = t >= T.go;
    setA($$("bBtn"), "fill", ok ? "#16a34a" : "#2563eb");
    put($$("bBtnT"), ok ? "Approved" : "Approve");
    put($$("bSt"), ok ? "Recorded in the event history" : "Waiting for your approval");
    setA($$("bOrb"), "transform", `rotate(${((t * 40) % 360).toFixed(1)}) scale(${(1 + 0.08 * Math.sin(t * 4)).toFixed(3)})`);
    const g = smoother(prog(t, T.guests, T.guests + 1.2));
    setA($$("bGuests"), "opacity", g.toFixed(2));
    setA($$("bGuests"), "transform", `translate(${((1 - g) * 60).toFixed(1)},${(Math.abs(Math.sin(t * 7)) * -5 * (g < 1 ? 1 : 0)).toFixed(1)})`);
  }
  setA($$("bPaper"), "opacity", clean ? 0 : 1);
  setA($$("bFly"), "opacity", clean ? 0 : 1);
  setA($$("bTab"), "opacity", clean ? 1 : 0);
  // loose sheets slide off the piles
  for (let i = 0; i < 5; i++) {
    const u = (t * 0.22 + i * 0.2) % 1;
    setA($$("bF" + i), "transform", `translate(${(140 + i * 410 + Math.sin(t * 2.2 + i) * 60).toFixed(1)},${(lerp(-80, 1180, u)).toFixed(1)}) rotate(${(Math.sin(t * 1.9 + i * 2) * 38).toFixed(1)})`);
  }
  person("zan", "an", t, 380, 1010, 1.0, 0.7, clean, 1);
  const onPhone = !flash && t >= T.call + 0.5 && t < C[3].s + 0.1;
  holdToHead("zmdP", onPhone);
  person("zmd", "md", t, 700, 1010, 1.0, clean ? 0.6 : 0.2, clean, 6, { right: onPhone });
  person("zst", "", t, 1010, 1010, 1.0, -0.6, clean, 2);
  person("zds", "disp", t, 1290, 1010, 1.0, -0.6, clean, 3);
  person("zac", "acct", t, 1540, 1010, 1.0, -0.7, clean, 4);
  // the colleagues are called in: until then the two are alone with the reports
  ["zst", "zds", "zac"].forEach((id) => show($$(id), clean || (!flash && t > S[2]), "inline"));
}

/* ---------- the customer's car ---------- */
function car(t) {
  setA($$("cHill"), "transform", `translate(${(-((t * 46) % 1440)).toFixed(1)},0)`);
  setA($$("cTree"), "transform", `translate(${(-((t * 420) % 720) - 100).toFixed(1)},0)`);
  setA($$("cRail"), "transform", `translate(${(-((t * 1150) % 160)).toFixed(1)},0)`);
  setA($$("cSign"), "transform", `translate(${(2100 - ((t * 520) % 3200)).toFixed(1)},430)`);
  const sp = speaking("cust", t);
  holdToHead("zcuP", sp);
  person("zcu", "cust", t, 1150, 880 + Math.sin(t * 13) * 1.4, 1.15, -0.5, false, 2, { right: sp });
}

/* ---------- the records room ---------- */
const FOUND = [[315, 600], [945, 640], [1565, 600]];
function records(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  for (let i = 0; i < 3; i++) {
    const x = [380, 960, 1560][i];
    setA($$("rLm" + i), "transform", `translate(${x},-40) rotate(${(Math.sin(t * 1.4 + i) * (clean ? 1.5 : 4)).toFixed(2)})`);
    setA($$("rLm" + i), "opacity", flash && Math.sin(t * 31 + i * 5) > 0.93 ? 0.4 : 1);
  }
  for (let i = 0; i < 14; i++) {
    setA($$("rD" + i), "cy", (140 + ((i * 97 + t * 26) % 680)).toFixed(1));
    setA($$("rD" + i), "opacity", (0.25 + 0.3 * Math.sin(t + i)).toFixed(2));
  }
  const when = [T.synax + 1.1, T.synax + 1.7, T.synax + 2.3], seen = [S[4], T.inbox, T.pay];
  const bad = ["5 days late", "Still open", "Late"], good = ["Reminder drafted", "Flagged for review", "Follow-up drafted"];
  for (let k = 0; k < 3; k++) {
    const done = clean && t >= when[k];
    const on = clean || mode === "idle" ? 1 : flash ? smoother(prog(t, seen[k] + 0.3, seen[k] + 0.8)) : k === 0 ? 1 : 0;
    setA($$("rBx" + k).parentNode, "opacity", (+on).toFixed(2));
    setA($$("rBx" + k), "stroke", done ? "#16a34a" : "#dc2626");
    setA($$("rBx" + k), "fill", done ? "#dcfce7" : "#fef3c7");
    setA($$("rTx" + k), "fill", done ? "#15803d" : "#dc2626");
    put($$("rTx" + k), done ? good[k] : bad[k]);
  }
  // six agents leave the logo and move along the racks; three of them stop at what they found
  setA($$("rAg"), "opacity", clean ? 1 : 0);
  if (clean) for (let i = 0; i < 6; i++) {
    const u = smoother(prog(t, T.synax + 0.2 + i * 0.08, T.synax + 1.1 + i * 0.2));
    const roam = [960 + Math.sin(t * 0.8 + i * 2.1) * 820, 210 + Math.sin(t * 1.3 + i) * 40];
    const to = i < 3 ? [FOUND[i][0] + Math.sin(t * 2 + i) * 22, FOUND[i][1] - 70 + Math.sin(t * 3 + i) * 6] : roam;
    setA($$("rA" + i), "transform", `translate(${lerp(960, to[0], u).toFixed(1)},${lerp(200, to[1], u).toFixed(1)})`);
  }
  show($$("zrs"), !flash && !clean && mode !== "idle", "inline");
  person("zrs", "store", t, 640, 1010, 1.0, -0.8, clean, 2);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the question nobody can answer
shot(0, "boardroom", "tense", [key(0, 1.0, 960, 540), key(2.4, 1.12, 930, 520)]);
shot(2.4, "boardroom", "tense", [key(2.4, 1.7, 910, 340), key(4.0, 1.85, 910, 340)], { whip: 1 });
shot(4.0, "boardroom", "tense", [key(4.0, 2.4, 1460, 190), key(5.4, 2.7, 1480, 180)], { whip: 1 });
shot(5.4, "boardroom", "tense", [key(5.4, 1.8, 420, 640), key(C[1].s - 0.15, 2.0, 420, 630)], { whip: 1, tag: "Reports Analyst" });
shot(C[1].s - 0.15, "boardroom", "tense", [key(C[1].s - 0.15, 1.35, 720, 470), key(S[1], 1.45, 730, 466)], { whip: 1 });
// 1: the customer calls from the road, the managing director answers
shot(S[1], "boardroom", "cool", [key(S[1], 1.7, 700, 640), key(C[2].s + 0.4, 1.8, 700, 636)], { whip: 1, call: 1 });
shot(C[2].s + 0.4, "car", "cool", [key(C[2].s + 0.4, 1.15, 960, 520), key(C[3].s - 0.15, 1.4, 1070, 490)], { whip: 1, tag: "Customer's Director" });
shot(C[3].s - 0.15, "boardroom", "cool", [key(C[3].s - 0.15, 2.1, 705, 640), key(S[2], 2.35, 705, 628)], { whip: 1, tag: "Managing Director" });
// 2: what nobody saw
shot(S[2], "records", "cool", [key(S[2], 1.5, 480, 600), key(C[5].s - 0.2, 1.65, 480, 620)], { whip: 1, tag: "Stores" });
shot(C[5].s - 0.2, "boardroom", "cool", [key(C[5].s - 0.2, 1.9, 1290, 630), key(C[6].s - 0.2, 2.05, 1290, 624)], { whip: 1, tag: "Dispatch" });
shot(C[6].s - 0.2, "boardroom", "cool", [key(C[6].s - 0.2, 1.9, 1540, 630), key(C[7].s - 0.2, 2.05, 1540, 624)], { whip: 1, tag: "Accounts" });
shot(C[7].s - 0.2, "boardroom", "cool", [key(C[7].s - 0.2, 1.5, 480, 650), key(C[8].s - 0.15, 1.65, 480, 650)], { whip: 1 });
shot(C[8].s - 0.15, "boardroom", "cool", [key(C[8].s - 0.15, 1.0, 960, 540), key(CW(8, "And", 0, -0.1), 1.05, 960, 540)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "boardroom", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 702, 640), key(S[3], 2.4, 702, 625)]);
// 3: twenty minutes
shot(S[3], "car", "search", [key(S[3], 1.0, 960, 540), key(C[9].s - 0.1, 1.15, 980, 500)], { whip: 1 });
shot(C[9].s - 0.1, "boardroom", "tense", [key(C[9].s - 0.1, 1.8, 400, 640), key(S[4], 2.0, 400, 630)], { whip: 1 });
// 4: the root cause (flashback, last week)
shot(S[4], "records", "flash", [key(S[4], 1.15, 700, 540), key(T.inbox, 1.9, 340, 620)]);
shot(T.inbox, "records", "flash", [key(T.inbox, 1.5, 960, 600), key(T.pay, 1.85, 945, 660)]);
shot(T.pay, "records", "flash", [key(T.pay, 1.5, 1540, 580), key(T.old, 1.85, 1560, 620)]);
shot(T.old, "boardroom", "flash", [key(T.old, 1.5, 910, 360), key(S[5], 1.7, 910, 350)]);
// 5: the turning point
shot(S[5], "records", "idle", [key(S[5], 1.05, 960, 540), key(T.synax, 1.12, 960, 540)], { manual: 1 });
shot(T.synax, "records", "clean", [key(T.synax, 1.0, 960, 540), key(S[6], 1.06, 960, 530)], { network: 1 });
// 6: Synax AI (the managing director in front, the boardroom out of focus)
shot(S[6], "boardroom", "clean", [key(S[6], 1.08, 1000, 540), key(S[7], 1.18, 1100, 540)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same morning, with the answer on the screen
shot(S[7], "boardroom", "clean", [key(S[7], 1.1, 900, 480), key(C[13].s - 0.15, 1.2, 860, 450)]);
shot(C[13].s - 0.15, "boardroom", "clean", [key(C[13].s - 0.15, 1.3, 800, 450), key(C[14].s - 0.15, 1.4, 830, 450)]);
shot(C[14].s - 0.15, "boardroom", "clean", [key(C[14].s - 0.15, 1.45, 960, 480), key(C[14].e + 0.5, 1.5, 980, 480)]);
shot(C[14].e + 0.5, "boardroom", "clean", [key(C[14].e + 0.5, 1.25, 1260, 520), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "boardroom", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["ClipboardList", "Challans", "2 late"], ["PackageX", "One lot", "Blocked"], ["Wallet", "Payments", "3 late"], ["Files", "Reports", "6 versions"]];
const NODES = [["Sparkles", "Ask Synax"], ["ClipboardList", "Challan agent"], ["Truck", "Dispatch readiness"], ["Wallet", "Receivables"], ["SearchCheck", "Quality watch"], ["ShieldCheck", "You approve"], ["ChartColumn", "Dashboards"]];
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
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Customer's director</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["BookOpen", "Paper files"], ["StickyNote", "One inbox"], ["FileText", "Old reports"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[315, 600], [945, 640], [1565, 600], [160, 250], [1250, 250], [1780, 250]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["Sparkles", "Ask Synax", `<div class="ai" style="min-height:96px"><span id="f0q"></span></div>${row3("Answer", "From live records", "done", "f0a")}`],
    ["ClipboardList", "Challan agent", row3("CH-1042", "5 days late", "bad", "f1a") + row3("CH-1057", "2 days late", "bad", "f1b") + row3("Reminders", "Drafted", "now", "f1c")],
    ["Truck", "Dispatch readiness", `<div class="big"><b id="f2n">0</b><span>/ 6 lots ready</span></div><div class="mbar"><i id="f2b"></i></div>${row3("Held up by", "Quality check", "bad", "f2s")}`],
    ["Wallet", "Receivables", row3("Customer A", "Late", "bad", "f3a") + row3("Customer B", "Late", "bad", "f3b") + row3("Follow-ups", "Drafted", "now", "f3c")],
    ["ShieldCheck", "You approve", `${row3("AI", "Only proposes", "now", "f4a")}<div class="btn" id="f4b">${ic("Check")}<span id="f4t">Approve</span></div>${row3("Event history", "Recorded", "done", "f4c")}`],
    ["ChartColumn", "Dashboard", `<div class="quad">${[["Ready lots", "5"], ["Late challans", "2"], ["Late payments", "3"], ["Open checks", "1"]].map(([n, v], k) => `<div class="q" id="f5${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:${560 + (k % 3) * 450}px;top:${150 + Math.floor(k / 3) * 400}px"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  $("#pmOver").innerHTML = `<svg viewBox="0 0 520 1080" width="520" height="1080" overflow="visible"><g id="xpm" transform="translate(270,1180) scale(1.55)">${ART.person("xpmP", ART.castO("mdr", "tablet"))}</g></svg>`;
}
let __t = 0;
const pulse1 = (id, tw, k = 0.1) => ($("#" + id).style.transform = `scale(${(1 + k * Math.sin(Math.PI * prog(__t, tw, tw + 0.5))).toFixed(3)})`);
const ticks = (p, times) => times.forEach((tw, k) => {
  const u = prog(__t, tw, tw + 0.3);
  $("#" + p + "t" + k).style.transform = `scale(${back(u).toFixed(3)})`;
  $("#" + p + "t" + k).style.opacity = u > 0 ? 1 : 0;
});
const fmtLeft = (m) => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;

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
  if (sh.set === "boardroom") boardroom(t, mode);
  if (sh.set === "car") car(t);
  if (sh.set === "records") records(t, mode);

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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.inbox - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the trucks
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(20, Math.round(lerp(60, 20, prog(t, T.callEnd, C[9].s - 0.3)) / 5) * 5);
  const cd = t > T.callEnd && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, T.callEnd, T.callEnd + 0.5)) : 0;
  put($("#timer"), `${ic("Clock")}Customer arrives 09:00 · <b>${fmtLeft(left)}</b>`);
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
    const fq = "Which challans are past their return date?";
    put($("#f0q"), fq.slice(0, Math.floor(fq.length * prog(t, F[0] + 0.3, F[0] + 1.9))) || "&nbsp;");
    $("#f0a").style.opacity = smoother(prog(t, CW(12, "answer", 0, -0.1), CW(12, "answer", 0, 0.3)));
    pulse1("f1a", CW(12, "against", 0, -0.1), 0.1);
    pulse1("f1b", CW(12, "back", 0, -0.1), 0.1);
    $("#f1c").style.opacity = smoother(prog(t, CW(12, "draft", 0, -0.1), CW(12, "draft", 0, 0.3)));
    const c1 = smoother(prog(t, F[2] + 0.4, CW(12, "dispatch", 0, 0.2)));
    put($("#f2n"), String(Math.round(5 * c1)));
    $("#f2b").style.width = (83 * c1).toFixed(1) + "%";
    $("#f2s").style.opacity = smoother(prog(t, CW(12, "holding", 0, -0.2), CW(12, "holding", 0, 0.2)));
    pulse1("f3a", CW(12, "late", 1, -0.1), 0.1);
    pulse1("f3b", CW(12, "payments", 0, -0.1), 0.1);
    $("#f3c").style.opacity = smoother(prog(t, CW(12, "drafted", 0, -0.3), CW(12, "drafted", 0, 0.1)));
    pulse1("f4a", CW(12, "cannot", 0, -0.1), 0.12);
    const yes = t >= CW(12, "yes", 0, 0.1);
    $("#f4b").classList.toggle("on", yes);
    put($("#f4t"), yes ? "Approved" : "Approve");
    pulse1("f4b", CW(12, "yes", 0, 0), 0.08);
    $("#f4c").style.opacity = smoother(prog(t, CW(12, "recorded", 0, -0.2), CW(12, "recorded", 0, 0.2)));
    for (let k = 0; k < 4; k++) $("#f5" + k).style.opacity = smoother(prog(t, F[5] + 0.3 + k * 0.25, F[5] + 0.6 + k * 0.25));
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
  const e1 = prog(t, CW(16, "Start", 0, -0.3), CW(16, "Start", 0, 0.4)), e2 = prog(t, CW(16, "Synax", 0, -0.2), CW(16, "Synax", 0, 0.5));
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
  sfx(0.3, "paper", 0.3);
  sfx(1.4, "paper", 0.22);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(2.4, "hit", 0.35);
  sfx(2.7, "glitch", 0.18);
  sfx(4.0, "clockt", 0.35);
  sfx(5.4, "hit", 0.3);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(C[2].s + 0.3, "truck", 0.14);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(C[4].s + 0.3, "paper", 0.22);
  sfx(C[7].s + 0.4, "paper", 0.25);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(S[3], "truck", 0.2);
  sfx(S[3] + 0.5, "horn", 0.06);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(S[4] + 0.6, "paper", 0.25);
  sfx(T.inbox + 0.4, "error", 0.16);
  sfx(T.pay + 0.4, "error", 0.16);
  sfx(T.old + 0.2, "glitch", 0.22);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  [1.1, 1.7, 2.3].forEach((x) => sfx(T.synax + x, "okbeep", 0.12));
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.feats[0] + 0.4, "keys", 0.2);
  sfx(CW(12, "yes", 0, 0.1), "okbeep", 0.26);
  sfx(T.ask, "keys", 0.22);
  for (let k = 0; k < 5; k++) sfx(C[13].s + 0.05 + k * 0.16, "ping", 0.1);
  sfx(T.go, "okbeep", 0.28);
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
