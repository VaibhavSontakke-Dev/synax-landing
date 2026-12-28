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
    const INST = { gate: { eng: "jw5", grd: "jgd", cl: "jcl" }, pmo: { dir: "jdr", pc: "jpc", pm: "jpm", fin: "jfi" } };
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
    need("GATE", 1.8, ["jBd", "jw5P_head", "jgdP_head"]);
    need("ENDED", C[1].s + 1.5, ["jgdP_head", "role"]);
    need("NOON", C[2].s + 2, ["jclP_head"]);
    need("WHO", C[3].s + 1, ["jdrP_head", "jEnd"]);
    [[4, "jpc", 0], [5, "jpm", 1], [6, "jfi", 2]].forEach(([k, p, b]) => need("TEAM " + k, C[k].e - 0.05, [p + "P_head", "jB" + b, "timer"]));
    need("WIDE", T.warned - 0.3, ["jB0", "jB1", "jB2", "jdrP_head", "jEnd"]);
    need("CONTRACT", T.mail - 0.1, ["jCn"]);
    need("EMAIL", T.fold - 0.05, ["jEf"]);
    need("FOLDER", T.days - 0.05, ["jFf"]);
    need("COUNT", T.zero - 0.5, ["jCal", "jDl"]);
    need("STAMP", T.ended + 0.5, ["jSt"]);
    need("DAYS", T.synax + 2.8, ["jP0", "jP9", "jP29", "jBel", "logo"]);
    { __apply(T.synax + 2.8); ["jP20", "jP29"].forEach((o) => ov(R(el("logo")), R(el(o))) && res.push("LOGO covers " + o)); }
    T.feats.forEach((x, k) => { const at = k < 5 ? T.feats[k + 1] - 0.95 : C[11].e; need("STOP " + k, at, ["gp" + k, "xt" + k + "P_head", "jSg" + k, "jIc" + k, "prog"]); __apply(at); const g = R(el("gp" + k)); ["xt" + k + "P_head", "prog", "jSg" + k].forEach((o) => ov(g, R(el(o))) && res.push("STOP " + k + " card covers " + o)); if (ov(R(el("prog")), R(el("jSg" + k)))) res.push("PROG covers the sign at " + k); });
    need("SIGNAL", C[12].s + 2.3, ["jpcP_head", "jSig"]);
    need("SIGN", T.sign + 0.8, ["jdrP_head", "jDoc"]);
    need("OPEN", T.full, ["jBd", "jgdP_head", "jclP_head"]);
    const fits = (label, t, sel) => { __apply(t); document.querySelectorAll(sel).forEach((e) => { if (!vis(e) || e.closest("svg")) return; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline") res.push(`${label} text overflow ${e.id || e.className} "${e.textContent.trim().slice(0, 30)}" ${e.scrollWidth}>${e.clientWidth}`); const box = e.closest(".gp,.paper,.call,.node,.mcard,.rec"); if (box && box !== e) { const rb = R(box), r = R(e); if (r.r > rb.r + 1 || r.b > rb.b + 1) res.push(`${label} outside its box ${e.id || e.className} "${e.textContent.trim().slice(0, 24)}" b ${r.b.toFixed(0)}>${rb.b.toFixed(0)} r ${r.r.toFixed(0)}>${rb.r.toFixed(0)}`); } }); };
    T.feats.forEach((x, k) => fits("CARD " + k, k < 5 ? T.feats[k + 1] - 0.95 : C[11].e, "#gp" + k + " *"));
    fits("END", __total - 1, "#endT, #endS");
    res.push(`checked ${n} framings; total ${__total.toFixed(1)} s; scenes ${__starts.map((x) => x.toFixed(1)).join(" ")}`);
    res.push("lines " + C.map((c, k) => `${k}:${c.who}@${c.s.toFixed(1)}-${c.e.toFixed(1)}`).join(" "));
    return res;
  });
  console.log(out.join("\n"));
  await b.close();
})();
