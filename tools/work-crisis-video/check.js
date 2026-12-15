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
    const INST = { room: { pc: "dpc", dh: "ddh", dev: "dd1", dev2: "dd2", sup: "dsu", pm: "dpm" }, hosp: { cust: "dad", pc: "dhp" } };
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
          ["timer", "role"].forEach((o) => { if (vis(el(o)) && ov(R(el(o)), r)) res.push(`SHOT ${i} #${o} covers the speaker's head at ${t.toFixed(1)} ${f(R(el(o)))} x ${f(r)}`); });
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
    need("ERROR", 1.5, ["dErr", "dadP_head"]);
    need("ERROR CLOSE", 3.4, ["dErr"]);
    need("NEWS", C[0].s + 1, ["dpcP_head", "ddhP_head", "role"]);
    need("HOSPITAL", C[2].s + 1, ["dadP_head"]);
    [4, 5, 6, 7].forEach((k) => need("TEAM " + k, C[k].e - 0.1, [["dd1P_head", "dd2P_head", "dsuP_head", "dpmP_head"][k - 4], "dB" + (k - 4), "ddhP_head", "timer"]));
    need("ALL FOUR", T.said[2] + 0.4, ["dB0", "dB1", "dB2", "dB3", "ddhP_head"]);
    need("TWINS", T.twin + 2, ["dTw0", "dTw1", "dEq"]);
    need("NINETY", T.pct + 1, ["dBig"]);
    need("NOTES", __starts[5] + 1, ["dN0", "dPct"]);
    need("TRACKER", T.synax + 2.6, ["dTrk", "logo", "dPct"]);
    T.feats.forEach((x, k) => { const at = k < 5 ? T.feats[k + 1] - 0.95 : x + 3; need("CARD " + k, at, ["gp" + k, "dTrk", "prog", "ddhP_head"]); __apply(at); const g = R(el("gp" + k)); ["dTrk", "prog"].forEach((o) => ov(g, R(el(o))) && res.push("CARD " + k + " covers " + o)); if (ov(R(el("prog")), R(el("dTrk")))) res.push("PROG covers the tracker at " + k); });
    need("WORKS", C[13].e - 0.2, ["dhpP_head", "dadP_head", "dOk"]);
    need("DOORS", T.doors - 0.1, ["dadP_head"]);
    need("PATIENTS", C[15].e, ["dp0P_head", "dp1P_head", "dp2P_head"]);
    const fits = (label, t, sel) => { __apply(t); document.querySelectorAll(sel).forEach((e) => { if (!vis(e) || e.closest("svg")) return; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline") res.push(`${label} text overflow ${e.id || e.className} "${e.textContent.trim().slice(0, 30)}" ${e.scrollWidth}>${e.clientWidth}`); const box = e.closest(".gp,.paper,.call,.node,.mcard,.rec"); if (box && box !== e) { const rb = R(box), r = R(e); if (r.r > rb.r + 1 || r.b > rb.b + 1) res.push(`${label} outside its box ${e.id || e.className} "${e.textContent.trim().slice(0, 24)}" b ${r.b.toFixed(0)}>${rb.b.toFixed(0)} r ${r.r.toFixed(0)}>${rb.r.toFixed(0)}`); } }); };
    T.feats.forEach((x, k) => fits("CARD " + k, k < 5 ? T.feats[k + 1] - 0.95 : x + 3, "#gp" + k + " *"));
    fits("END", __total - 1, "#endT, #endS");
    __apply(T.feats[5] - 0.95);
    if (el("f4n").textContent !== "320") res.push("HOURS " + el("f4n").textContent);
    res.push(`checked ${n} framings; total ${__total.toFixed(1)} s; scenes ${__starts.map((x) => x.toFixed(1)).join(" ")}`);
    res.push("lines " + C.map((c, k) => `${k}:${c.who}@${c.s.toFixed(1)}-${c.e.toFixed(1)}`).join(" "));
    return res;
  });
  console.log(out.join("\n"));
  await b.close();
})();
