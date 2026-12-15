/* IT Services film, "The Billing Day" (Watch overview on the IT Services & Consulting page). Month end at an IT services
   firm: the client rejects the invoice (1,240 hours billed, 1,080 approved) and joins a review at four, threatening to hold
   the payment and the renewal. Delivery, resourcing and finance each have a different number. This film has richer motion
   than the others: people walk with a stride, developers type, code scrolls, kanban cards move, the client talks on the
   war-room screen, the camera tracks a walking person, and coloured wipes join the scenes.
   Scenes: 0 the invoice is rejected, 1 the client's call, 2 four numbers, 3 thirty minutes, 4 the root cause (flashback),
   5 the turning point, 6 Synax Work & Delivery, 7 the same afternoon, 8 brand close. Helpers are in lib.js, art in art*.js. */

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
  fb: S[4] + 0.05, logs: CW(10, "Work", 0, -0.4), write1: CW(10, "chat", 0, 0.4), mem: CW(10, "Timesheets", 0, -0.3), est: CW(10, "finance", 0, -0.4), fbEnd: S[5],
  manual: [CW(11, "team", 0, -0.1), CW(11, "delivered", 0, -0.2), CW(11, "record", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Work", 0, -0.4), CW(12, "Timesheets", 0, -0.15), CW(12, "billing", 0, -0.6), CW(12, "Resource", 0, -0.15), CW(12, "PM", 0, -0.5), CW(12, "asks", 0, 0.2)],
  go: CW(14, "move", 0, 0),
};

/* ---------- motion helpers (this film only) ---------- */
// A walking stride: the legs scissor, the arms swing opposite, the body bobs. Returns the bob to add to y.
function walkPose(pid, t, moving, speed = 9) {
  const ph = t * speed;
  setA($$(pid + "_legs"), "transform", moving ? `skewX(${(Math.sin(ph) * 14).toFixed(1)})` : "skewX(0)");
  if (moving) {
    arm(pid, 1, Math.sin(ph) * 26);
    arm(pid, -1, -Math.sin(ph) * 26);
  }
  return moving ? -Math.abs(Math.sin(ph)) * 7 : 0;
}
// a walk from a to b between t0 and t1 (eased), with the stride while moving
function walkTo(id, t, t0, t1, a, b, y, s) {
  const u = smoother(prog(t, t0, t1));
  const moving = u > 0 && u < 1;
  const bob = walkPose(id + "P", t, moving);
  place(id, lerp(a, b, u), y + bob, s);
  return { moving, x: lerp(a, b, u) };
}
const typing = (pid, t, k) => {
  arm(pid, 1, 34 + Math.sin(t * 24 + k) * 6);
  arm(pid, -1, -34 - Math.sin(t * 21 + k * 2) * 6);
  head(pid, 0, 8 + Math.sin(t * 1.4 + k) * 2);
};

/* ---------- sets and people ---------- */
const SETS = { devfloor: { p: [0.72, 0.92, 1] }, warroom: { p: [0.85, 1, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
const DEVS = [["it1", 300], ["con", 720], ["it2", 1140], ["it3", 1560]];
DEVS.forEach(([c, x], k) => addPerson("devfloor", 1, "d" + k, c, x, 905, 0.85));
addPerson("devfloor", 2, "fpm", "pmf", 1500, 1010, 1.0, "tablet");
addPerson("devfloor", 2, "ffin", "acc2", 420, 1010, 1.0, "binder");
addPerson("devfloor", 2, "frm", "rec", -200, 1010, 1.0, "laptop");
addPerson("warroom", 2, "wpm", "pmf", 270, 1000, 1.0);
addPerson("warroom", 2, "wfin", "acc2", 590, 1000, 1.0, "binder");
addPerson("warroom", 2, "wdh", "dm", 960, 1060, 1.12);
addPerson("warroom", 2, "wrm", "rec", 1330, 1000, 1.0, "laptop");
addPerson("warroom", 2, "wdev", "con", 1650, 1000, 1.0);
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
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${ppl + set[ln]()}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
}

/* ---------- the delivery floor ---------- */
const kanbanXY = (col, row) => [12 + col * 150, 52 + row * 76];
function devfloor(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  // code scrolls on every laptop while the developers type
  for (let k = 0; k < 4; k++) setA($$("lCode" + k), "transform", `translate(0,${(-((t * 16 + k * 9) % 56)).toFixed(1)})`);
  DEVS.forEach((_, k) => {
    const pid = "d" + k + "P", sp = k === 1 && speaking("dev", t);
    if (sp) {
      arm(pid, 1, -55 + Math.sin(t * 5) * 16);
      arm(pid, -1, -30);
      head(pid, 0, Math.sin(t * 4) * 3);
    } else typing(pid, t, k);
    face(pid, t, { talk: k === 1 ? talkOf("dev", t) : 0, mood: clean ? 0 : k === 1 ? 0.6 : 0.3, smile: clean ? 1 : 0, look: sp ? 0.2 : 0 });
    place("d" + k, DEVS[k][1], 905 + Math.sin(t * 1.3 + k) * 1.5, 0.85);
  });
  // the kanban: with Synax two cards move on
  A_KANBAN.forEach(([col, row], k) => {
    let [x, y] = kanbanXY(col, row);
    if (clean && (k === 3 || k === 4)) {
      const u = smoother(prog(t, T.synax + 0.6 + (k - 3) * 0.7, T.synax + 1.6 + (k - 3) * 0.7));
      const [x2, y2] = kanbanXY(col + 1, row + 1);
      x = lerp(x, x2, u);
      y = lerp(y, y2, u) - Math.sin(Math.PI * u) * 30;
    }
    setA($$("kc" + k), "transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
  });
  // the burn-down: above the ideal line (red) before Synax, on it after
  const n = 11, pts = [];
  for (let i = 0; i < n; i++) {
    const x = 50 + i * 51, ideal = 90 + (185 * i) / 10;
    const y = clean ? ideal + Math.sin(i * 1.7) * 8 : ideal - 10 - i * 7 + Math.sin(i * 1.3) * 6;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  setA($$("dBurn"), "d", "M" + pts.join(" L"));
  setA($$("dBurn"), "stroke", clean ? "#4ade80" : "#f87171");
  put($$("dBurnT"), clean ? "ON TRACK" : "OVER BUDGET?");
  setA($$("dBurnT"), "fill", clean ? "#4ade80" : "#f87171");
  // the resource manager walks across at the start, and back again at half past three
  show($$("frm"), !flash && !clean, "inline");
  walkTo("frm", t, 0.2, 5.2, -200, 2100, 1010, 1.0);
  if (t > S[3] - 0.5) walkTo("frm", t, S[3], S[3] + 3.5, 2100, -200, 1010, 1.0);
  face("frmP", t, { mood: 0.6, look: 0.8 });
  // the project manager walks in and stops; later she stands at the kanban
  {
    const sp = speaking("pm", t);
    const atBoard = t >= S[2] - 0.5 && t < S[3] - 0.2;
    // she goes to the war room after her line at the kanban, and is back on the floor at half past three
    show($$("fpm"), !flash && !(t > C[4].e + 0.4 && t < S[3]), "inline");
    let x = 1500;
    if (atBoard) x = walkTo("fpm", t, S[2] - 0.4, S[2] + 1.2, 1500, 820, 1010, 1.0).x;
    else if (t < 5.6) x = walkTo("fpm", t, 2.6, 5.3, 2150, 1500, 1010, 1.0).x;
    else place("fpm", 1500, 1010 + bobY(t, 3), 1.0);
    if (!(t > 2.6 && t < 5.3) && !(atBoard && t < S[2] + 1.2)) {
      arm("fpmP", 1, sp ? -55 + Math.sin(t * 6) * 18 : -25);
      arm("fpmP", -1, atBoard ? -150 + Math.sin(t * 3) * 6 : 25);
    }
    face("fpmP", t, { talk: talkOf("pm", t), mood: clean ? 0 : 0.85, smile: clean ? 1 : 0, look: atBoard ? -0.8 : -0.3, shock: !clean && t > 5.4 && t < 6.0 ? 0.4 : 0 });
    head("fpmP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  }
  // finance walks in with the binder
  {
    const sp = speaking("fin", t);
    show($$("ffin"), !flash && !clean && t < C[1].e + 0.8, "inline");
    if (t < C[1].s) walkTo("ffin", t, C[0].e - 0.6, C[1].s - 0.2, -200, 420, 1010, 1.0);
    else {
      place("ffin", 420, 1010 + bobY(t, 1), 1.0);
      arm("ffinP", 1, sp ? -45 + Math.sin(t * 5) * 16 : -25);
      arm("ffinP", -1, 25);
    }
    face("ffinP", t, { talk: talkOf("fin", t), mood: 0.8, look: 0.6 });
    head("ffinP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  }
}

/* ---------- the war room ---------- */
function warroom(t, mode) {
  const clean = mode === "clean", flash = mode === "flash";
  const alone = t < S[2] || flash;
  // the client on the screen: the same rig, so the mouth follows the words
  const ct = talkOf("cust", t);
  face("vcP", t, { talk: ct, mood: clean ? 0 : 0.8, smile: clean ? 1 : 0, look: Math.sin(t * 0.6) * 0.4 });
  head("vcP", 0, ct ? Math.sin(t * 3.5) * 3 : Math.sin(t * 0.8) * 1.5);
  for (let i = 0; i < 7; i++) setA($$("wb" + i), "height", (6 + ct * 26 * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 + i * 1.3)))).toFixed(0)), setA($$("wb" + i), "y", (480 - ct * 26 * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 + i * 1.3)))).toFixed(0));
  put($$("wBilled"), clean ? "1,080 h" : flash ? "1,240 h" : "1,240 h");
  setA($$("wBilled"), "fill", clean ? "#4ade80" : "#f87171");
  put($$("wTagT"), clean ? "MATCHED" : flash ? "FROM ESTIMATE" : "DISPUTED");
  setA($$("wTag"), "fill", clean ? "#14532d" : "#7f1d1d");
  setA($$("wTagT"), "fill", clean ? "#bbf7d0" : "#fecaca");
  [["wpm", "pm", 270, 0], ["wfin", "fin", 590, 1], ["wrm", "rm", 1330, 2], ["wdev", "dev", 1650, 3]].forEach(([id, who, x, k]) => {
    const hide = alone || clean;
    show($$(id), !hide, "inline");
    if (hide) return;
    const pid = id + "P", sp = speaking(who, t);
    arm(pid, 1, sp ? -40 + Math.sin(t * 5 + k) * 16 : -22 + Math.sin(t * 1.6 + k) * 5);
    arm(pid, -1, sp ? 38 - Math.sin(t * 5 + k) * 12 : 22);
    face(pid, t, { talk: talkOf(who, t), mood: 0.8, look: x < 960 ? 0.8 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 0.8 + k) * 2);
    place(id, x, 1000 + bobY(t, k), 1.0);
  });
  show($$("wdh"), !flash, "inline");
  const sp = speaking("dh", t);
  arm("wdhP", 1, clean && sp ? lerp(-25, -120, smoother(prog(t, C[14].s, C[14].s + 0.4))) : sp ? -70 + Math.sin(t * 5) * 22 : -15);
  arm("wdhP", -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face("wdhP", t, { talk: talkOf("dh", t), mood: clean ? 0 : 0.9, smile: clean ? 1 : 0, shock: !clean && speaking("cust", t) ? 0.45 : 0, look: speaking("cust", t) ? 0 : Math.sin(t * 0.9) * 0.7 });
  head("wdhP", Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("wdh", 960, 1060 + bobY(t, 6), 1.12);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the delivery floor, the invoice is rejected
shot(0, "devfloor", "tense", [key(0, 1.0, 960, 540), key(2.6, 1.08, 1000, 545)]);
shot(2.6, "devfloor", "tense", [key(2.6, 1.9, 1490, 290), key(4.0, 2.05, 1495, 290)], { whip: 1 });
shot(4.0, "devfloor", "tense", [key(4.0, 1.5, 1900, 600), key(5.4, 1.7, 1560, 610)], { track: 1 });
shot(5.4, "devfloor", "tense", [key(5.4, 1.9, 1500, 600), key(C[1].s - 0.15, 2.05, 1500, 592)], { tag: "Project Manager" });
shot(C[1].s - 0.15, "devfloor", "tense", [key(C[1].s - 0.15, 1.9, 440, 600), key(S[1], 2.05, 440, 592)], { whip: 1, tag: "Finance Executive" });
// 1: the client's call in the war room
shot(S[1], "warroom", "cool", [key(S[1], 1.55, 960, 320), key(C[3].s - 0.15, 1.7, 960, 318)], { wipe: 1 });
shot(C[3].s - 0.15, "warroom", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Delivery Head" });
// 2: four numbers
shot(S[2], "devfloor", "tense", [key(S[2], 1.35, 660, 460), key(C[5].s - 0.2, 1.45, 640, 460)], { wipe: 1 });
shot(C[5].s - 0.2, "devfloor", "tense", [key(C[5].s - 0.2, 2.0, 720, 590), key(C[6].s - 0.2, 2.15, 720, 584)], { whip: 1, tag: "Developer" });
shot(C[6].s - 0.2, "warroom", "cool", [key(C[6].s - 0.2, 2.0, 1330, 660), key(C[7].s - 0.2, 2.2, 1330, 650)], { whip: 1, tag: "Resource Manager" });
shot(C[7].s - 0.2, "warroom", "cool", [key(C[7].s - 0.2, 2.0, 590, 660), key(C[8].s - 0.15, 2.2, 590, 650)], { whip: 1 });
shot(C[8].s - 0.15, "warroom", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "warroom", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: thirty minutes
shot(S[3], "devfloor", "search", [key(S[3], 1.1, 900, 560), key(C[9].s - 0.1, 1.2, 1000, 560)], { wipe: 1 });
shot(C[9].s - 0.1, "devfloor", "tense", [key(C[9].s - 0.1, 1.9, 1500, 600), key(S[4], 2.1, 1500, 592)], { whip: 1 });
// 4: the root cause (flashback, all month)
shot(S[4], "devfloor", "flash", [key(S[4], 1.05, 960, 540), key(T.logs, 1.12, 960, 540)]);
shot(T.logs, "devfloor", "flash", [key(T.logs, 1.45, 900, 590)], { insert: 1 });
shot(T.mem, "devfloor", "flash", [key(T.mem, 2.1, 720, 610), key(T.est, 2.3, 720, 600)]);
shot(T.est, "warroom", "flash", [key(T.est, 1.9, 1200, 320), key(S[5], 2.1, 1220, 320)]);
// 5: the turning point
shot(S[5], "devfloor", "idle", [key(S[5], 1.05, 960, 540), key(T.synax, 1.12, 960, 540)], { manual: 1 });
shot(T.synax, "devfloor", "clean", [key(T.synax, 1.0, 960, 540), key(S[6], 1.06, 960, 530)], { network: 1 });
// 6: Synax Work & Delivery (the delivery head in front, the floor out of focus)
shot(S[6], "devfloor", "clean", [key(S[6], 1.08, 1000, 540), key(S[7], 1.18, 1100, 540)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same afternoon, the review
shot(S[7], "warroom", "clean", [key(S[7], 1.0, 960, 540), key(C[13].s + 0.3, 1.5, 960, 330)], { wipe: 1 });
shot(C[13].s + 0.3, "warroom", "clean", [key(C[13].s + 0.3, 1.5, 960, 330), key(C[14].s - 0.15, 1.6, 960, 325)]);
shot(C[14].s - 0.15, "warroom", "clean", [key(C[14].s - 0.15, 2.0, 962, 630), key(C[14].e + 0.2, 2.1, 962, 625)]);
shot(C[14].e + 0.2, "warroom", "clean", [key(C[14].e + 0.2, 1.1, 1000, 540), key(S[8], 1.0, 960, 540)]);
// 8: brand close
shot(S[8], "warroom", "clean", [key(S[8], 1.0, 960, 540)], { endcard: 1 });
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
const RECS = [["ClipboardList", "Delivery", "On budget"], ["Users", "Resourcing", "3 on bench"], ["Receipt", "Finance", "1,240 h"], ["Building2", "Client", "1,080 h"]];
const NODES = [["LayoutDashboard", "Work Tracker"], ["Clock", "Timesheets"], ["FileText", "Work logs"], ["Receipt", "Project billing"], ["Wallet", "Budget planner"], ["Users", "Resource allocation"], ["ChartColumn", "PM dashboards"]];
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
  $("#ins").innerHTML = `<div class="paper slip note"><div class="ph">TEAM CHAT · #ATLAS</div><div class="pl">Developer · 18:40</div><div class="pk">Update</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">Never reached the timesheet</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = "";
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["MessageSquare", "Logs in chat"], ["Sheet", "Hours in sheets"], ["FileText", "Billing by estimate"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  const pts = [[300, 600], [720, 600], [1140, 600], [1560, 600], [405, 330], [1490, 290]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["LayoutDashboard", "Work Tracker", rrow("f0", "Daily meeting", "10:00", 0) + rrow("f0", "Tasks today", "14", 1) + rrow("f0", "Project", "Atlas", 2)],
    ["Clock", "Timesheets & work logs", `<div class="big"><b id="f1n">0</b><span>h approved</span></div><div class="mbar"><i id="f1b"></i></div>${row3("Development costs", "Recorded", "done", "f1s")}`],
    ["Receipt", "Billing & budget", row3("Billed", "1,080 h", "done", "f2a") + row3("Budget", "On plan", "done", "f2b") + row3("Variance", "0 h", "rel", "f2c")],
    ["Users", "Resource allocation", `<div class="quad">${[["Deployed", "22"], ["On bench", "3"], ["To new project", "3"], ["Team", "25"]].map(([n, v], k) => `<div class="q${k === 1 ? " hi" : ""}" id="f3${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["ChartColumn", "PM dashboard", `<div class="big"><b id="f4n">0</b><span>% margin · Atlas</span></div><div class="mbar"><i id="f4b"></i></div>${row3("Project health", "Healthy", "done", "f4s")}`],
    ["Building2", "Client review", rrow("f5", "Hours", "Matched", 0) + rrow("f5", "Invoice", "Accepted", 1) + rrow("f5", "Renewal", "On track", 2)],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:${560 + (k % 3) * 450}px;top:${150 + Math.floor(k / 3) * 400}px"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  $("#pmOver").innerHTML = `<svg viewBox="0 0 520 1080" width="520" height="1080" overflow="visible"><g id="xpm" transform="translate(270,1180) scale(1.55)">${ART.person("xpmP", ART.castO("dm", "tablet"))}</g></svg>`;
}
let __t = 0;
const pulse1 = (id, tw, k = 0.1) => ($("#" + id).style.transform = `scale(${(1 + k * Math.sin(Math.PI * prog(__t, tw, tw + 0.5))).toFixed(3)})`);
const ticks = (p, times) => times.forEach((tw, k) => {
  const u = prog(__t, tw, tw + 0.3);
  $("#" + p + "t" + k).style.transform = `scale(${back(u).toFixed(3)})`;
  $("#" + p + "t" + k).style.opacity = u > 0 ? 1 : 0;
});
const fmtN = (n) => n.toLocaleString("en-IN");
let A_KANBAN = [];

/* ---------- main apply ---------- */
function apply(t) {
  __t = t;
  const sh = shotAt(t);
  let [s, cx, cy] = camAt(sh, t);
  // the tracking shot follows the project manager as she walks in
  if (sh.track) {
    const u = smoother(prog(t, 2.6, 5.3));
    cx = lerp(2150, 1500, u) + 20;
  }
  const w = sh.whip ? 1 - smoother(prog(t, sh.t0, sh.t0 + 0.28)) : 0;
  cx += (w * 150) / s;
  s *= 1 + w * 0.05;
  if (sh.mode === "tense" || sh.mode === "search") {
    cx += (noise(t * 0.16, 3) * 4) / s;
    cy += (noise(t * 0.18, 7) * 3) / s;
  }
  for (const [name, cfg] of Object.entries(SETS)) {
    const on = name === sh.set;
    show(cfg.el, on);
    if (!on) continue;
    cfg.layers.forEach((L, li) => {
      const p = cfg.p[li];
      const sl = 1 + (s - 1) * p, xl = 960 + (cx - 960) * p, yl = 540 + (cy - 540) * p;
      L.style.transform = `translate(${(960 - xl * sl).toFixed(2)}px,${(540 - yl * sl).toFixed(2)}px) scale(${sl.toFixed(4)})`;
      const wallShot = cy < 470;
      const dof = sh.blur ? sh.blur : li === 0 && !wallShot ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "devfloor") devfloor(t, mode);
  if (sh.set === "warroom") warroom(t, mode);

  // lighting
  const flash = mode === "flash";
  $("#world").style.filter = flash ? "sepia(.75) saturate(.55) contrast(1.05) brightness(.95)" : mode === "cool" || mode === "search" ? "saturate(.8) brightness(.95)" : mode === "idle" ? "saturate(.55) brightness(.8)" : mode === "clean" ? "brightness(1.08) saturate(1.05)" : "none";
  const redOn = mode === "tense" ? 0.22 + 0.25 * prog(t, T.alert, S[4]) : mode === "search" ? 0.25 : 0;
  const pulse = 0.5 + 0.5 * Math.max(0, Math.sin(t * 4.5));
  $("#red").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#redglow").style.opacity = (redOn * pulse * 0.5).toFixed(3);
  $("#vig").style.opacity = mode === "clean" ? 0.2 : 0.6;
  $("#cool").style.opacity = mode === "cool" || mode === "idle" ? 0.4 : 0;
  $("#cleanL").style.opacity = mode === "clean" ? (sh.panels ? 0.2 : 0.45) : 0;
  $("#dim").style.opacity = sh.dim || 0;
  $("#flash").style.opacity = clamp(Math.max(1 - Math.abs(t - T.fb) / 0.25, 1 - Math.abs(t - T.fbEnd) / 0.25, 0)).toFixed(3);
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.logs - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;
  // the coloured wipe that joins the scenes (this film only)
  const wp = sh.wipe ? prog(t, sh.t0 - 0.05, sh.t0 + 0.55) : 0;
  $("#wipe").style.opacity = wp > 0 && wp < 1 ? 1 : 0;
  $("#wipe").style.transform = `translateX(${(-130 + wp * 260).toFixed(1)}%) skewX(-18deg)`;

  // role tags and the countdown to the review
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(30, Math.round(lerp(150, 30, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), `${ic("Clock")}Client review at 16:00 · <b>${Math.floor(left / 60)} h ${String(left % 60).padStart(2, "0")} min</b>`);
  $("#timer").style.transform = `scale(${(1 + 0.02 * Math.max(0, Math.sin(t * 4.5))).toFixed(3)})`;
  show($("#calls"), false);

  // four numbers
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // the work log typed into the chat
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, sh.t0, T.mem))).toFixed(4)})`;
    put($("#insHand"), "done, 6h".slice(0, Math.floor(8.99 * prog(t, sh.t0 + 0.2, T.write1))));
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
    ticks("f0", [CW(12, "meetings", 0, 0), CW(12, "work", 0, 0), CW(12, "project", 0, 0)]);
    const c1 = smoother(prog(t, F[1] + 0.3, F[1] + 1.8));
    put($("#f1n"), fmtN(Math.round(1080 * c1)));
    $("#f1b").style.width = 100 * c1 + "%";
    $("#f1s").style.opacity = smoother(prog(t, CW(12, "costs", 0, -0.1), CW(12, "costs", 0, 0.3)));
    pulse1("f2a", CW(12, "billed", 0, -0.1), 0.1);
    pulse1("f2b", CW(12, "budget", 0, -0.1), 0.1);
    pulse1("f2c", CW(12, "money", 0, -0.1), 0.1);
    pulse1("f30", CW(12, "deployed", 0, -0.1), 0.08);
    pulse1("f31", CW(12, "bench", 0, -0.1), 0.12);
    const c4 = smoother(prog(t, F[4] + 0.4, F[4] + 1.8));
    put($("#f4n"), String(Math.round(31 * c4)));
    $("#f4b").style.width = (62 * c4).toFixed(1) + "%";
    pulse1("f4s", CW(12, "profitability", 0, -0.1), 0.1);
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
  sfx(1.5, "keys", 0.18);
  sfx(T.alert, "error", 0.25);
  SHOTS.filter((x) => x.whip || x.wipe).forEach((x) => sfx(x.t0 - 0.06, x.wipe ? "whoosh" : "whip", x.wipe ? 0.25 : 0.3));
  [2.7, 3.1, 3.5, 3.9, 4.3, 4.7, 5.1].forEach((x) => sfx(x, "step", 0.25));
  sfx(5.4, "hit", 0.3);
  sfx(S[1] + 0.1, "phone2", 0.16);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2] + 0.3, "keys", 0.2);
  sfx(C[5].s - 0.2, "keys", 0.22);
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  [0.3, 0.7, 1.1, 1.5, 1.9, 2.3].forEach((x) => sfx(S[3] + x, "step", 0.22));
  sfx(S[3] + 0.6, "clockt", 0.3);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.logs + 0.3, "keys", 0.3);
  sfx(T.write1, "ping", 0.2);
  sfx(T.est + 0.3, "error", 0.2);
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  [T.synax + 0.8, T.synax + 1.5].forEach((x) => sfx(x, "pop", 0.18));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(CW(13, "release", 0, 0), "okbeep", 0.24);
  sfx(T.go, "okbeep", 0.2);
  sfx(S[8], "logo", 0.45);
  sfx(CW(16, "Synax", 0, -0.1), "endchime", 0.4);
}

async function boot() {
  try {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
    A_KANBAN = ART.KANBAN;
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
