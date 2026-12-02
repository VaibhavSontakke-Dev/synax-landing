// Checks without screenshots, measured in the page: every shot frames whoever speaks in it (their head on screen and big
// enough), every speaker is seen during their line, the subjects of the silent shots are in frame, overlays stay on screen
// and clear of each other and of the speaker's head, and no text overflows its box.
const { chromium } = require("playwright");
const path = require("path");
const url = "file:///" + path.resolve("demo.html").split(path.sep).join("/");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on("pageerror", (e) => console.log("PAGEERR", e.message));
  await p.goto(url);
  await p.waitForFunction(() => window.__ready || window.__err, null, { timeout: 30000 });
  const out = await p.evaluate(() => {
    if (window.__err) return ["BOOT " + window.__err];
    const res = [];
    const el = (id) => document.getElementById(id);
    const R = (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, r: r.right, b: r.bottom }; };
    const f = (r) => `[${r.x.toFixed(0)},${r.y.toFixed(0)} ${r.w.toFixed(0)}x${r.h.toFixed(0)}]`;
    const inS = (r, m = 0) => r.x >= -m && r.y >= -m && r.r <= 1920 + m && r.b <= 1080 + m;
    const ov = (a, c, pad = 0) => a.x < c.r + pad && c.x < a.r + pad && a.y < c.b + pad && c.y < a.b + pad;
    const vis = (e) => { for (let n = e; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); if (c.display === "none" || +c.opacity < 0.05) return false; } return true; };
    const shots = __shots, cuts = __meta.cuts, C = __C, T = __T;
    const INST = { gate: { op: "gop", sup: "gsv", ph: "gph", pay: "gpay" }, factory: { sup: "fsv" }, hroffice: { hr: "hhr" }, plant: { ph: "pph", sup: "psv", hr: "phr", pay: "ppay", op: "pop" } };
    let n = 0;
    shots.forEach(([t0, set], i) => {
      const t1 = i + 1 < cuts.length ? cuts[i + 1] : __total;
      [t0 + 0.4, (t0 + t1) / 2, t1 - 0.08].forEach((t) => {
        if (t >= t1) return;
        __apply(t);
        C.forEach((c) => {
          const id = INST[set] && INST[set][c.who];
          if (!id || t < c.s || t > c.e) return;
          n++;
          const r = R(el(id + "P_head"));
          if (getComputedStyle(el(id)).display === "none") res.push(`SHOT ${i} (${set}) ${id} hidden while speaking at ${t.toFixed(1)}`);
          if (!inS(r, 2)) res.push(`SHOT ${i} (${set}) ${id} head out of frame at ${t.toFixed(1)} ${f(r)}`);
          if (r.w < 90) res.push(`SHOT ${i} (${set}) ${id} head small (${r.w.toFixed(0)}) at ${t.toFixed(1)}`);
          ["timer", "role", "call0", "rc0", "rc1", "rc2", "rc3"].forEach((o) => { if (vis(el(o)) && ov(R(el(o)), r)) res.push(`SHOT ${i} #${o} covers the speaker's head at ${t.toFixed(1)} ${f(R(el(o)))} x ${f(r)}`); });
        });
      });
    });
    C.forEach((c, k) => {
      if (c.who === "nar" || c.who === "cust") return;
      let seen = 0, all = 0;
      for (let t = c.s; t < c.e; t += 0.2) { all++; __apply(t); const sh = shots.filter((x) => x[0] <= t).pop(); const id = INST[sh[1]] && INST[sh[1]][c.who]; if (id && getComputedStyle(el(id)).display !== "none" && inS(R(el(id + "P_head")), 2)) seen++; }
      if (seen / all < 0.85) res.push(`LINE ${k} (${c.who}) speaker on screen ${((100 * seen) / all).toFixed(0)}%`);
    });
    const need = (label, t, ids) => { __apply(t); ids.forEach((id) => { const r = R(el(id)); if (!vis(el(id))) res.push(`${label} ${id} not visible`); else if (!inS(r, 0)) res.push(`${label} ${id} out of frame ${f(r)}`); }); };
    need("CROWD", 1.5, ["gw1P_head", "gw2P_head", "gw3P_head", "gw4P_head", "gopP_head", "gStatus"]);
    need("CLOCK", 5.0, ["gClock"]);
    need("CALL", T.call + 1.5, ["call0", "pphP_head"]);
    need("RECORDS", T.recs[3] + 0.6, ["rc0", "rc1", "rc2", "rc3", "pphP_head", "psvP_head", "phrP_head", "ppayP_head", "popP_head"]);
    need("PINNING", T.pin + 1.0, ["gsvP_head", "gSlip0", "gSlip1"]);
    need("SLIPS ON THE BOARD", T.never + 1.5, ["gSlip0", "gSlip1", "gSlip2", "gSlip3"]);
    need("REGISTER", T.friend + 0.4, ["gReg", "gTk0", "gTk1", "gw2P_head"]);
    need("TIMER", C[5].s + 1, ["timer"]);
    need("AFTER", C[13].s + 0.5, ["gpayP_head", "gBio"]);
    need("LINE RUNS", C[14].e + 0.5, ["gStatus", "gphP_head", "gopP_head"]);
    const group = (label, t, sel, pad = 6) => { __apply(t); const es = [...document.querySelectorAll(sel)].filter(vis); if (!es.length) res.push(label + " nothing visible"); es.forEach((e, i) => { const r = R(e); if (!inS(r, -10)) res.push(`${label} off screen ${e.id} ${f(r)}`); es.forEach((g, j) => i < j && ov(r, R(g), pad) && res.push(`${label} overlap ${e.id} x ${g.id}`)); }); };
    group("RECS", T.recs[3] + 0.8, ".rec");
    group("MANUAL", T.manual[2] + 0.6, ".mcard");
    group("NODES", T.nodes + 1.8, ".node, #logo");
    const tp = __starts[7] - 0.3;
    group("PANELS", tp, ".gp");
    __apply(tp);
    const xh = R(el("xpmP_head"));
    if (!inS(xh)) res.push("PANELS production head off screen " + f(xh));
    document.querySelectorAll(".gp").forEach((g) => ov(R(g), xh) && res.push(`PANELS ${g.id} covers the production head`));
    const fits = (label, t, sel) => { __apply(t); document.querySelectorAll(sel).forEach((e) => { if (!vis(e) || e.closest("svg")) return; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline") res.push(`${label} text overflow ${e.id || e.className} "${e.textContent.trim().slice(0, 30)}" ${e.scrollWidth}>${e.clientWidth}`); const box = e.closest(".gp,.paper,.call,.node,.mcard,.rec"); if (box && box !== e) { const rb = R(box), r = R(e); if (r.r > rb.r + 1 || r.b > rb.b + 1) res.push(`${label} outside its box ${e.id || e.className} "${e.textContent.trim().slice(0, 24)}" b ${r.b.toFixed(0)}>${rb.b.toFixed(0)} r ${r.r.toFixed(0)}>${rb.r.toFixed(0)}`); } }); };
    fits("PANELS", tp, ".gp *");
    fits("RECS", T.recs[3] + 0.8, ".rec *");
    fits("CALL", T.call + 1.2, ".call *");
    fits("SLIP", T.write1 + 0.2, "#ins .paper *");
    fits("NODES", T.nodes + 1.8, ".node");
    fits("END", __total - 1, "#endT, #endS");
    shots.forEach(([t0, , , tag], i) => { if (!tag) return; __apply(t0 + 1); const r = R(el("role")); if (!inS(r)) res.push("ROLE off screen " + i); });
    __apply(tp);
    if (el("f1n").textContent !== "4.0" || el("f2n").textContent !== "6" || el("f4t").textContent !== "Approved") res.push("PANELS values " + el("f1n").textContent + " " + el("f2n").textContent + " " + el("f4t").textContent);
    __apply(C[14].e + 0.5);
    if (el("gStatus").textContent !== "RUNNING") res.push("STATUS not running at the end: " + el("gStatus").textContent);
    res.push(`checked ${n} framings; total ${__total.toFixed(1)} s; scenes ${__starts.map((x) => x.toFixed(1)).join(" ")}`);
    res.push("lines " + C.map((c, k) => `${k}:${c.who}@${c.s.toFixed(1)}-${c.e.toFixed(1)}`).join(" "));
    return res;
  });
  console.log(out.join("\n"));
  await b.close();
})();
