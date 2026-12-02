/* Staffing film, "The Monday Go-Live" (dialogue version, Watch overview on the Staffing & Resource Management page).
   Monday 09:30 at an IT services firm: a client goes live at eleven, two consultants have not joined, one contract ended on
   Friday, and the invoice bills hours the client never approved. Recruitment, onboarding, accounts and the client each have
   a different record. Same 2.5D technique as the manufacturing and HRMS films.
   Scenes: 0 the delivery floor, 1 the client calls, 2 nobody's record agrees, 3 ten thirty, 4 the root cause (flashback: an
   email requirement, a chat promise, reply-all timesheets), 5 the turning point, 6 Synax Staffing, 7 the same Monday, under
   control, 8 brand close. Mouths follow the word timings in words.json. Helpers are in lib.js, art in art*.js. */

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
  recs: [0, 1, 2, 3].map((k) => C[8].s + 0.1 + k * 0.4), ring: S[3] + 0.6,
  fb: S[4] + 0.05, write0: CW(10, "email", 0, -0.3), write1: CW(10, "folder", 0, 0.4), chat: CW(10, "replacement", 0, -0.4), promised: CW(10, "promised", 0, 0), ts: CW(10, "timesheets", 0, -0.3), fbEnd: S[5],
  manual: [CW(11, "people", 0, -0.1), CW(11, "ready", 0, -0.2), CW(11, "process", 0, -0.1)], synax: CW(11, "Synax", 0, -0.4), logo: CW(11, "Synax", 0, -0.05), nodes: CW(11, "every", 0, -0.2),
  feats: [CW(12, "Customers", 0, -0.15), CW(12, "Candidates", 0, -0.15), CW(12, "Onboarding", 0, -0.15), CW(12, "Work", 0, -0.15), CW(12, "Invoices", 0, -0.15), CW(12, "performance", 0, -0.3)],
  sow: CW(12, "SOW", 0, 0), pipe: CW(12, "pipeline", 0, -0.1), tsOk: CW(12, "approved", 0, 0.1), pays: CW(12, "payments", 0, 0), risk: CW(12, "risk", 0, -0.1), repl: CW(12, "replacements", 0, -0.1), apprv: CW(12, "approvals", 0, 0.1), audit: CW(12, "audit", 0, -0.1),
  go: CW(14, "go", 0, 0),
};

/* ---------- sets and people ---------- */
const SETS = { floor: { p: [0.7, 0.9, 1] }, meet: { p: [0.85, 1, 1] }, onboard: { p: [0.75, 0.95, 1] } };
const PEOPLE = [];
const addPerson = (set, layer, id, cast, x, y, s, front) => PEOPLE.push({ set, layer, id, cast, x, y, s, front });
// the delivery floor: colleagues behind the desk (between the monitors), the speakers in front
addPerson("floor", 1, "sw1", "it1", 772, 905, 0.66);
addPerson("floor", 1, "sw2", "it2", 1147, 900, 0.66);
addPerson("floor", 1, "sw3", "it3", 1600, 905, 0.66);
addPerson("floor", 2, "srec", "rec", 700, 1010, 1.0, "tablet");
addPerson("floor", 2, "scon", "con", 1300, 1010, 1.0, "laptop");
addPerson("floor", 2, "sdm", "dm", 1000, 1040, 1.05, "tablet");
addPerson("meet", 2, "mrec", "rec", 270, 1000, 1.0);
addPerson("meet", 2, "mhrx", "hrx", 590, 1000, 1.0);
addPerson("meet", 2, "mdm", "dm", 960, 1060, 1.12);
addPerson("meet", 2, "macc", "acc2", 1330, 1000, 1.0, "binder");
addPerson("meet", 2, "mcon", "con", 1650, 1000, 1.0, "laptop");
addPerson("onboard", 2, "ohrx", "hrx", 960, 930, 1.0, "register");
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
      d.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080" overflow="visible">${ppl + set[ln]()}</svg>`;
      g.appendChild(d);
      return d;
    });
    host.appendChild(g);
    cfg.el = g;
  }
  [["mdmP", "phone"], ["srecP", "phone"]].forEach(([pid, k]) => $$(pid + "_head").insertAdjacentHTML("beforeend", `<g id="${pid}_hp" opacity="0">${HEADPROP[k]}</g>`));
}

/* ---------- the delivery floor ---------- */
const clockAt = (t, mode) => {
  if (mode === "flash") return "16:40";
  if (mode === "clean" || mode === "idle") return "09:32";
  // 09:30 at the start, 10:29 just before "it is ten thirty", then 10:30 on
  const m = t < C[9].s ? 570 + Math.floor(59 * prog(t, 0, C[9].s - 0.2)) : 630 + Math.floor((t - C[9].s) / 20);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const monRows = (rows, c) => rows.map((r, i) => `<rect x="20" y="${22 + i * 22}" width="${r}" height="12" rx="4" fill="${c}"/>`).join("");
function floor(t, mode) {
  const clean = mode === "clean", flash = mode === "flash", idle = mode === "idle";
  put($$("sClock"), clockAt(t, mode));
  setA($$("sClock"), "fill", clean ? "#4ade80" : flash ? "#fde68a" : "#f87171");
  const live = clean && t >= T.go;
  put($$("sCons"), clean ? "3 of 3" : "1 of 3");
  setA($$("sCons"), "fill", clean ? "#4ade80" : "#f87171");
  put($$("sStatus"), live ? "LIVE" : clean ? "READY" : "AT RISK");
  setA($$("sStatus"), "fill", clean ? "#4ade80" : "#f87171");
  setA($$("sStatus"), "opacity", !clean && !flash && t >= T.alert ? (0.35 + 0.65 * Math.max(0, Math.sin((t - T.alert) * 6))).toFixed(2) : 1);
  // the three monitors: mail, threads and a spreadsheet before Synax; the dashboard with Synax
  if (clean) {
    put($$("sMon0"), `<text x="20" y="40" font-size="16" font-weight="800" fill="#bfdbfe" font-family="Inter,sans-serif">SYNAX</text>${[0, 1, 2, 3].map((i) => `<rect x="${24 + i * 46}" y="${110 - (30 + i * 14)}" width="30" height="${30 + i * 14}" rx="4" fill="#22c55e"/>`).join("")}`);
    put($$("sMon1"), `<text x="20" y="40" font-size="16" font-weight="800" fill="#bfdbfe" font-family="Inter,sans-serif">Deployments</text>${[0, 1, 2].map((i) => `<rect x="20" y="${54 + i * 22}" width="140" height="12" rx="4" fill="#93c5fd"/><circle cx="184" cy="${60 + i * 22}" r="7" fill="#22c55e"/>`).join("")}`);
    put($$("sMon2"), `<text x="20" y="40" font-size="16" font-weight="800" fill="#bfdbfe" font-family="Inter,sans-serif">Timesheets</text><text x="20" y="96" font-size="34" font-weight="800" fill="#4ade80" font-family="Inter,sans-serif">✓ Approved</text>`);
  } else {
    put($$("sMon0"), `<text x="20" y="40" font-size="16" font-weight="800" fill="#fca5a5" font-family="Inter,sans-serif">INBOX 48</text>${monRows([160, 120, 170, 100], "#64748b")}`.replace(/y="22"/, 'y="56"'));
    const n = flash ? Math.floor(clamp((t - T.ts) / 0.35, 0, 5)) : 5;
    put($$("sMon1"), Array.from({ length: n }, (_, i) => `<text x="18" y="${32 + i * 22}" font-size="15" font-weight="700" fill="#e2e8f0" font-family="Inter,sans-serif">${"Re: ".repeat(Math.min(i + 1, 3))}Timesheet</text>`).join(""));
    put($$("sMon2"), Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect x="${18 + c * 50}" y="${20 + r * 26}" width="44" height="20" fill="${r === 0 ? "#475569" : "#e2e8f0"}" opacity=".85"/>`).join("")).join(""));
  }
  // the requirements board: sticky notes (gone with Synax)
  for (let k = 0; k < 6; k++) setA($$("sN" + k), "opacity", clean || idle ? (k < 3 ? 1 : 0) : 1);

  // colleagues behind the desk
  [["sw1", 772, 0], ["sw2", 1147, 1], ["sw3", 1600, 2]].forEach(([id, x, k]) => {
    const pid = id + "P";
    const worried = !clean && !flash && !idle;
    arm(pid, 1, worried ? -60 + Math.sin(t * 3 + k) * 12 : -30 + Math.sin(t * 1.5 + k) * 6);
    arm(pid, -1, 20);
    face(pid, t, { mood: clean ? 0 : worried ? 0.75 : 0.3, smile: clean ? 1 : 0, look: Math.sin(t * 0.6 + k) * 0.8 });
    head(pid, 0, worried ? Math.sin(t * 2 + k) * 3 : 0);
    place(id, x, (k % 2 ? 900 : 905) + bobY(t, k), 0.66);
  });
  // the recruiter: on the phone in the flashback (the chat promise)
  {
    const pid = "srecP", sp = speaking("rec", t);
    const onPhone = flash && t >= T.chat - 0.2 && t < T.ts;
    if (onPhone) holdToHead(pid, true);
    else {
      holdToHead(pid, false);
      arm(pid, 1, sp ? -60 + Math.sin(t * 6) * 20 : -25);
    }
    arm(pid, -1, 25);
    face(pid, t, { talk: talkOf("rec", t), mood: clean ? 0 : flash ? 0.2 : 0.85, smile: clean || onPhone ? 1 : 0, look: clean ? 0.6 : 0.5 });
    head(pid, 0, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
    place("srec", 700, 1010 + bobY(t, 5), 1.0);
  }
  // the consultant
  {
    const pid = "sconP", sp = speaking("con", t);
    show($$("scon"), !flash, "inline");
    arm(pid, 1, sp ? -45 + Math.sin(t * 5) * 16 : -25);
    arm(pid, -1, 25);
    face(pid, t, { talk: talkOf("con", t), mood: clean ? 0 : 0.7, smile: clean ? 1 : 0, look: -0.6 });
    head(pid, 0, sp ? Math.sin(t * 4) * 3 : 0);
    place("scon", 1300, 1010 + bobY(t, 1), 1.0);
  }
  // the delivery manager comes to the floor once things are under control
  {
    show($$("sdm"), clean, "inline");
    const sp = speaking("dm", t);
    arm("sdmP", 1, sp ? lerp(-25, -125, smoother(prog(t, C[14].s, C[14].s + 0.4))) : -25);
    arm("sdmP", -1, 25);
    face("sdmP", t, { talk: talkOf("dm", t), smile: 1, look: -0.8 });
    head("sdmP", 0, sp ? Math.sin(t * 3) * 2 : -2);
    place("sdm", 1000, 1040 + bobY(t, 2), 1.05);
  }
}

/* ---------- the onboarding desk ---------- */
function onboard(t) {
  setA($$("oClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  const sp = speaking("hrx", t);
  arm("ohrxP", 1, sp ? -40 + Math.sin(t * 5) * 14 : -28);
  arm("ohrxP", -1, 28);
  face("ohrxP", t, { talk: talkOf("hrx", t), mood: 0.7, look: 0.3 });
  head("ohrxP", 0, sp ? Math.sin(t * 4) * 3 : 0);
  place("ohrx", 960, 930 + bobY(t, 2), 1.0);
}

/* ---------- the meeting room ---------- */
function meet(t) {
  const alone = t < S[2];
  setA($$("mClockM"), "transform", `rotate(${(t * 60).toFixed(1)})`);
  setA($$("mClockH"), "transform", `rotate(${(t * 5 + 300).toFixed(1)})`);
  [["mrec", "rec", 270, 0], ["mhrx", "hrx", 590, 1], ["macc", "acc", 1330, 2], ["mcon", "con", 1650, 3]].forEach(([id, who, x, k]) => {
    show($$(id), !alone, "inline");
    if (alone) return;
    const pid = id + "P", sp = speaking(who, t);
    arm(pid, 1, sp ? -40 + Math.sin(t * 5 + k) * 16 : -22 + Math.sin(t * 1.6 + k) * 5);
    arm(pid, -1, sp ? 38 - Math.sin(t * 5 + k) * 12 : 22);
    face(pid, t, { talk: talkOf(who, t), mood: 0.8, look: x < 960 ? 0.8 : -0.8 });
    head(pid, 0, sp ? Math.sin(t * 4 + k) * 3 : Math.sin(t * 0.8 + k) * 2);
    place(id, x, 1000 + bobY(t, k), 1.0);
  });
  const pid = "mdmP", sp = speaking("dm", t);
  const onPhone = t >= T.call + 0.7 && t < C[3].s + 0.1;
  if (onPhone) holdToHead(pid, true);
  else {
    holdToHead(pid, false);
    arm(pid, 1, sp ? -70 + Math.sin(t * 5) * 22 : -15);
  }
  arm(pid, -1, sp ? 50 + Math.sin(t * 4) * 15 : 20);
  face(pid, t, { talk: talkOf("dm", t), mood: 0.9, shock: speaking("cli", t) ? 0.45 : 0, look: Math.sin(t * 0.9) * 0.7 });
  head(pid, Math.sin(t * 0.9) * 4, sp ? Math.sin(t * 4) * 3 : Math.sin(t * 1.1) * 2);
  place("mdm", 960, 1060 + bobY(t, 6), 1.12);
}

/* ---------- shots ---------- */
const SHOTS = [];
const shot = (t0, set, mode, cam, extra = {}) => SHOTS.push({ t0, set, mode, cam, ...extra });
const key = (t, s, x, y) => [t, s, x, y];
// 0: the delivery floor, Monday morning
shot(0, "floor", "tense", [key(0, 1.0, 960, 560), key(2.4, 1.08, 980, 570)]);
shot(2.4, "floor", "tense", [key(2.4, 1.5, 830, 520), key(4.2, 1.7, 840, 500)], { whip: 1 });
shot(4.2, "floor", "tense", [key(4.2, 3.4, 260, 245), key(5.4, 3.7, 260, 243)], { whip: 1 });
shot(5.4, "floor", "tense", [key(5.4, 2.0, 710, 660), key(C[1].s - 0.15, 2.2, 712, 650)], { whip: 1, tag: "Recruiter" });
shot(C[1].s - 0.15, "floor", "tense", [key(C[1].s - 0.15, 2.0, 1290, 660), key(S[1], 2.2, 1292, 650)], { whip: 1, tag: "Consultant" });
// 1: the client calls, the delivery manager answers
shot(S[1], "meet", "cool", [key(S[1], 1.5, 1060, 650), key(C[3].s - 0.15, 1.75, 1060, 640)], { whip: 1, call: 1 });
shot(C[3].s - 0.15, "meet", "cool", [key(C[3].s - 0.15, 2.1, 965, 630), key(S[2], 2.35, 965, 618)], { tag: "Delivery Manager" });
// 2: four teams, four records
shot(S[2], "floor", "tense", [key(S[2], 1.8, 760, 640), key(C[5].s - 0.2, 2.0, 740, 640)], { whip: 1 });
shot(C[5].s - 0.2, "onboard", "cool", [key(C[5].s - 0.2, 1.7, 960, 560), key(C[6].s - 0.2, 1.9, 960, 550)], { whip: 1, tag: "Onboarding Executive" });
shot(C[6].s - 0.2, "meet", "cool", [key(C[6].s - 0.2, 2.0, 1320, 660), key(C[7].s - 0.2, 2.2, 1325, 650)], { whip: 1, tag: "Accounts Executive" });
shot(C[7].s - 0.2, "meet", "cool", [key(C[7].s - 0.2, 2.0, 600, 660), key(C[8].s - 0.15, 2.2, 600, 650)], { whip: 1 });
shot(C[8].s - 0.15, "meet", "cool", [key(C[8].s - 0.15, 1.0, 960, 600), key(CW(8, "And", 0, -0.1), 1.05, 960, 600)], { recs: 1 });
shot(CW(8, "And", 0, -0.1), "meet", "cool", [key(CW(8, "And", 0, -0.1), 2.0, 962, 630), key(S[3], 2.4, 962, 615)]);
// 3: ten thirty, the client again
shot(S[3], "floor", "search", [key(S[3], 1.15, 900, 600), key(C[9].s - 0.1, 1.3, 860, 610)], { whip: 1 });
shot(C[9].s - 0.1, "floor", "tense", [key(C[9].s - 0.1, 2.0, 710, 660), key(S[4], 2.25, 712, 648)], { whip: 1 });
// 4: the root cause (flashback, three weeks ago)
shot(S[4], "floor", "flash", [key(S[4], 1.15, 900, 540), key(T.write0 - 0.1, 1.25, 880, 540)]);
shot(T.write0 - 0.1, "floor", "flash", [key(T.write0 - 0.1, 1.45, 900, 590)], { insert: 1 });
shot(T.chat - 0.4, "floor", "flash", [key(T.chat - 0.4, 1.9, 720, 640), key(T.ts - 0.3, 2.1, 730, 630)], { bubble: 1 });
shot(T.ts - 0.3, "floor", "flash", [key(T.ts - 0.3, 2.4, 960, 690), key(S[5], 2.9, 960, 690)]);
// 5: the turning point
shot(S[5], "floor", "idle", [key(S[5], 1.05, 900, 580), key(T.synax, 1.16, 900, 590)], { manual: 1 });
shot(T.synax, "floor", "clean", [key(T.synax, 1.0, 960, 560), key(S[6], 1.06, 960, 560)], { network: 1 });
// 6: Synax Staffing (the delivery manager in front, the floor out of focus)
shot(S[6], "floor", "clean", [key(S[6], 1.08, 1000, 560), key(S[7], 1.18, 1100, 560)], { blur: 7, dim: 0.35, panels: 1 });
// 7: the same Monday, under control
shot(S[7], "floor", "clean", [key(S[7], 1.15, 900, 600), key(C[13].s + 0.2, 1.4, 800, 640)]);
shot(C[13].s + 0.2, "floor", "clean", [key(C[13].s + 0.2, 2.0, 710, 660), key(C[14].s - 0.15, 2.15, 712, 650)]);
shot(C[14].s - 0.15, "floor", "clean", [key(C[14].s - 0.15, 2.0, 1000, 670), key(C[14].e + 0.2, 2.1, 1000, 665)]);
shot(C[14].e + 0.2, "floor", "clean", [key(C[14].e + 0.2, 1.12, 1060, 570), key(S[8], 1.0, 1000, 560)]);
// 8: brand close
shot(S[8], "floor", "clean", [key(S[8], 1.0, 1000, 560)], { endcard: 1 });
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
const RECS = [["Users", "Recruiter", "Joined"], ["UserCheck", "Onboarding", "Not done"], ["Mail", "Timesheets", "In email"], ["Receipt", "Invoice", "Unapproved"]];
const NODES = [["Building2", "Customers"], ["ClipboardList", "Requirements & SOW"], ["Users", "Candidates"], ["CalendarCheck", "Interviews & offers"], ["Rocket", "Deployments"], ["Clock", "Timesheets"], ["Receipt", "Invoices & payments"]];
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
const rrow = (name, val, k) => `<div class="rrow" id="f2r${k}"><span class="tk" id="f2t${k}">${ic("Check")}</span>${name}<b class="rv">${val}</b></div>`;
function buildOverlays() {
  $("#ins").innerHTML = `<div class="paper slip mail"><div class="ph">INBOX · NEW REQUIREMENT</div><div class="pl">From: Client</div><div class="pk">Need</div><div class="hand"><span id="insHand"></span></div><div class="pl dim">SOW attached · saved to a folder</div></div><div class="pen" id="insPen"></div>`;
  $("#calls").innerHTML = `<div class="call" id="call0"><span class="ci">${ic("Phone")}</span><div><b>Client</b><span>Calling</span></div><div class="bars">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i id="cb${k}"></i>`).join("")}</div></div>`;
  $("#recs").innerHTML = RECS.map(([i, n, v], k) => `<div class="rec" id="rc${k}">${ic(i)}<div><span>${n}</span><b>${v}</b></div></div>`).join("");
  $("#manual").innerHTML = [["Mail", "Email requirements"], ["MessageSquare", "Chat promises"], ["Sheet", "Spreadsheet invoices"]].map(([i, n], k) => `<div class="mcard" id="mc${k}">${ic(i)}<b>${n}</b><span class="x">${ic("Unlink")}</span></div>`).join("");
  $("#bubble").innerHTML = `Replacement by Monday ✓`;
  const pts = [[700, 840], [1000, 840], [1300, 840], [772, 700], [1147, 700], [330, 240]];
  $("#net").innerHTML = `<svg width="1920" height="1080" overflow="visible">${pts.map(([x, y], k) => `<path id="nl${k}" d="M960,330 Q${(960 + x) / 2},${Math.min(y, 330) - 60} ${x},${y}" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="1100" stroke-dashoffset="1100"/><circle id="nd${k}" cx="${x}" cy="${y}" r="10" fill="#93c5fd" opacity="0"/>`).join("")}</svg>`;
  $("#nodes").innerHTML = NODES.map(([i, n], k) => `<div class="node" id="no${k}">${ic(i)}${n}</div>`).join("");
  const P = [
    ["ClipboardList", "Requirement & SOW", row3("Customer", "Client A", "rel") + row3("Requirement", "3 Java developers", "now") + row3("SOW", "Linked", "done", "f0s")],
    ["Users", "Candidate pipeline", `<div class="quad">${[["Candidates", "12"], ["Interviews", "6"], ["Offers", "3"], ["Joined", "2"]].map(([n, v], k) => `<div class="q${k === 3 ? " hi" : ""}" id="f1${k}"><span>${n}</span><b>${v}</b></div>`).join("")}</div>`],
    ["Rocket", "Onboarding & deployment", rrow("Offer accepted", "Done", 0) + rrow("Laptop & access", "Ready", 1) + rrow("Client onboarding", "Done", 2) + rrow("Deployed", "Mon 09:00", 3)],
    ["Clock", "Timesheets", `<div class="big"><b id="f3n">0</b><span>h logged</span></div><div class="mbar"><i id="f3b"></i></div>${row3("Client", "Approved", "done", "f3s")}`],
    ["Receipt", "Invoices & payments", `<div class="big"><b id="f4n">0</b><span>h billed</span></div><div class="mbar"><i id="f4bar"></i></div>${row3("Payment", "Tracked", "rel", "f4p")}`],
    ["ShieldCheck", "Performance & risk", row3("Risk", "Contract ends Fri", "now", "f5k") + row3("Replacement", "Ready", "rel", "f5r") + `<div class="btn" id="f5b">${ic("Check")}<span id="f5t">Approve</span></div>`],
  ];
  $("#pan").innerHTML = P.map(([i, h, body], k) => `<div class="gp" id="gp${k}" style="left:${560 + (k % 3) * 450}px;top:${150 + Math.floor(k / 3) * 400}px"><div class="gh">${ic(i)}${h}</div>${body}</div>`).join("");
  $("#pmOver").innerHTML = `<svg viewBox="0 0 520 1080" width="520" height="1080" overflow="visible"><g id="xpm" transform="translate(270,1180) scale(1.55)">${ART.person("xpmP", ART.castO("dm", "tablet"))}</g></svg>`;
}
const pulse1 = (id, tw, k = 0.1) => ($("#" + id).style.transform = `scale(${(1 + k * Math.sin(Math.PI * prog(__t, tw, tw + 0.5))).toFixed(3)})`);
let __t = 0;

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
      const insertBg = sh.set === "floor" && cy < 400; // the clock close-up: the wall is the subject
      const monitorShot = sh.set === "floor" && sh.mode === "flash" && s > 2.3; // the monitor close-up: keep the desk sharp
      const dof = sh.blur ? sh.blur : li === 0 && !insertBg && !monitorShot ? clamp((s - 1.5) * 2, 0, 3.4) : 0;
      const bl = dof + w * 5;
      L.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : "none";
    });
  }
  const mode = sh.mode;
  if (sh.set === "floor") floor(t, mode);
  if (sh.set === "onboard") onboard(t);
  if (sh.set === "meet") meet(t);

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
  $("#fbLabel").style.opacity = flash ? win(t, S[4] + 0.3, T.write0 - 0.1, 0.3) : 0;
  $("#grain").style.opacity = flash ? 0.5 + 0.1 * Math.sin(t * 40) : 0;

  // role tags and the countdown to the go-live
  const tagOn = sh.tag && t < sh.t0 + 3.2;
  $("#role").style.opacity = tagOn ? win(t, sh.t0 + 0.25, sh.t0 + 3.2, 0.3) : 0;
  if (sh.tag) put($("#role"), `<b>${sh.tag}</b>`);
  const left = Math.max(30, Math.round(lerp(90, 30, prog(t, C[0].e, C[9].s - 0.5)) / 5) * 5);
  const again = t >= C[9].s - 0.5;
  const cd = t > C[0].s + 0.6 && t < S[4] && !sh.recs;
  $("#timer").style.opacity = cd ? smoother(prog(t, C[0].s + 0.6, C[0].s + 1.1)) : 0;
  put($("#timer"), again ? `${ic("Phone")}Client <b>on the line</b>` : `${ic("Clock")}Go-live in <b>${left} min</b>`);
  $("#timer").style.transform = `scale(${(1 + 0.02 * Math.max(0, Math.sin(t * 4.5))).toFixed(3)})`;

  // the client's call
  show($("#calls"), !!sh.call);
  if (sh.call) {
    const u = prog(t, T.call, T.call + 0.4);
    $("#call0").style.opacity = smoother(u) * (1 - smoother(prog(t, T.callEnd, T.callEnd + 0.2)));
    $("#call0").style.transform = `translateX(${((1 - eo(u)) * 60).toFixed(1)}px) rotate(${(Math.sin(t * 30) * (t < T.call + 0.8 ? 1.2 : 0)).toFixed(2)}deg)`;
    const tk = talkOf("cli", t);
    for (let k = 0; k < 7; k++) $("#cb" + k).style.height = (8 + tk * 34 * (0.4 + 0.6 * Math.abs(Math.sin(t * 9 + k * 1.3)))).toFixed(0) + "px";
  }
  // four records
  show($("#recs"), !!sh.recs, "flex");
  if (sh.recs) RECS.forEach((_, k) => {
    const u = prog(t, T.recs[k], T.recs[k] + 0.4);
    $("#rc" + k).style.opacity = smoother(u);
    $("#rc" + k).style.transform = `translateY(${((1 - back(u)) * 26).toFixed(1)}px)`;
  });
  // the requirement email being typed
  show($("#ins"), !!sh.insert);
  if (sh.insert) {
    const u = smoother(prog(t, sh.t0, sh.t0 + 0.35));
    $("#ins").style.opacity = u;
    $("#ins").style.transform = `scale(${(1.04 - 0.04 * u + 0.06 * smoother(prog(t, T.write0, T.chat))).toFixed(4)})`;
    put($("#insHand"), "3 developers".slice(0, Math.floor(12.99 * prog(t, T.write0, T.write1))));
    $("#insPen").style.opacity = 0;
  }
  // the chat promise
  const bu = sh.bubble ? prog(t, T.promised - 0.2, T.promised + 0.3) : 0;
  $("#bubble").style.opacity = sh.bubble ? smoother(bu) : 0;
  $("#bubble").style.transform = `translate(980px,330px) scale(${(0.6 + 0.4 * back(bu)).toFixed(3)})`;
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
    pulse1("f0s", T.sow, 0.12);
    [0, 1, 2, 3].forEach((k) => pulse1("f1" + k, T.pipe + k * 0.12, 0.08));
    [0, 1, 2, 3].forEach((k) => {
      const u = prog(t, F[2] + 0.4 + k * 0.4, F[2] + 0.7 + k * 0.4);
      $("#f2t" + k).style.transform = `scale(${back(u).toFixed(3)})`;
      $("#f2t" + k).style.opacity = u > 0 ? 1 : 0;
    });
    const c3 = smoother(prog(t, F[3] + 0.3, F[3] + 1.6));
    put($("#f3n"), String(Math.round(160 * c3)));
    $("#f3b").style.width = 100 * c3 + "%";
    $("#f3s").style.opacity = smoother(prog(t, T.tsOk - 0.1, T.tsOk + 0.3));
    const c4 = smoother(prog(t, F[4] + 0.3, F[4] + 1.6));
    put($("#f4n"), String(Math.round(160 * c4)));
    $("#f4bar").style.width = 100 * c4 + "%";
    pulse1("f4p", T.pays, 0.12);
    pulse1("f5k", T.risk, 0.12);
    pulse1("f5r", T.repl, 0.12);
    const ap = t >= T.apprv;
    put($("#f5t"), ap ? "Approved" : "Approve");
    $("#f5b").classList.toggle("on", ap);
    $("#f5b").style.transform = `scale(${(1 - 0.06 * Math.sin(Math.PI * prog(t, T.apprv - 0.1, T.apprv + 0.2))).toFixed(3)})`;
    const pu = smoother(prog(t, S[6], S[6] + 0.6));
    $("#pmOver").style.opacity = pu;
    $("#pmOver").style.transform = `translateX(${((1 - pu) * -60).toFixed(1)}px)`;
    arm("xpmP", 1, t >= T.apprv - 0.4 && t < T.apprv + 0.5 ? -45 : -25);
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
  sfx(0.3, "keys", 0.25);
  sfx(1.4, "keys", 0.2);
  sfx(T.alert, "error", 0.25);
  SHOTS.filter((x) => x.whip).forEach((x) => sfx(x.t0 - 0.06, "whip", 0.3));
  sfx(4.2, "clockt", 0.35);
  sfx(5.4, "hit", 0.35);
  sfx(S[1] - 0.3, "phone", 0.16);
  sfx(T.callEnd, "okbeep", 0.15);
  sfx(C[3].s - 0.1, "hit", 0.35);
  sfx(S[2] + 0.2, "keys", 0.22);
  [C[5].s, C[6].s].forEach((x) => sfx(x + 0.4, "paper", 0.2));
  T.recs.forEach((x) => sfx(x, "glitch", 0.16));
  sfx(CW(8, "And", 0, -0.1), "hit", 0.4);
  sfx(T.ring, "phone2", 0.22);
  sfx(T.fb - 0.6, "riser", 0.35);
  sfx(T.fb, "whoosh", 0.35);
  sfx(T.write0, "keys", 0.3);
  sfx(T.promised, "ping", 0.25);
  [0, 1, 2, 3, 4].forEach((k) => sfx(T.ts + k * 0.35, "pop", 0.14));
  sfx(T.fbEnd - 0.4, "whoosh", 0.35);
  T.manual.forEach((x) => sfx(x, "glitch", 0.2));
  sfx(T.synax - 1.2, "riser", 0.4);
  sfx(T.synax, "logo", 0.5);
  NODES.forEach((_, k) => sfx(T.nodes + 0.1 + k * 0.16, "ping", 0.16));
  T.feats.forEach((x) => sfx(x, "pop", 0.24));
  sfx(T.tsOk, "okbeep", 0.22);
  sfx(T.apprv, "okbeep", 0.26);
  sfx(T.go, "ping", 0.25);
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
