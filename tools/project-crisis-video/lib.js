/* Shared helpers, taken unchanged from film 2 (tools/mfg-crisis2-video/director.js): easing, DOM cache, faces, arms, walking. */
const $ = (s, r = document) => r.querySelector(s);
const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24">${ICONS[n] || ""}</svg>`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, u) => a + (b - a) * u;
const smoother = (u) => u * u * u * (u * (u * 6 - 15) + 10);
const eo = (u) => 1 - Math.pow(1 - u, 3);
const back = (u) => 1 + 2.70158 * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2);
const prog = (t, a, b) => clamp((t - a) / (b - a));
const win = (t, a, b, f = 0.3) => Math.min(smoother(prog(t, a, a + f)), 1 - smoother(prog(t, b - f, b)));
const hash = (k, seed = 1) => {
  const x = Math.sin(k * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const noise = (t, k) => Math.sin(t * 13.1 + k) * 0.5 + Math.sin(t * 29.7 + k * 2.3) * 0.3 + Math.sin(t * 51.3 + k * 4.1) * 0.2;
const cache = new Map();
const setA = (e, k, v) => {
  let m = cache.get(e);
  if (!m) cache.set(e, (m = {}));
  if (m[k] !== v) {
    e.setAttribute(k, v);
    m[k] = v;
  }
};
const put = (el, html) => {
  if (cache.get(el) !== html) {
    el.innerHTML = html;
    cache.set(el, html);
  }
};
const EL = {};
const $$ = (id) => EL[id] || (EL[id] = document.getElementById(id));
const show = (el, on, d = "block") => (el.style.display = on ? d : "none");
const SFX = [];
const sfx = (t, n, g = 0.3) => SFX.push([+t.toFixed(3), n, g]);
/* ---------- characters per frame ---------- */
function face(pid, c, o) {
  const { talk = 0, mood = 0, look = 0, shock = 0, smile = 0 } = o;
  const open = Math.max(talk * 9, shock * 9);
  setA($$(pid + "_talk"), "opacity", open > 0.8 ? 1 : 0);
  setA($$(pid + "_talk"), "ry", Math.max(2, open).toFixed(1));
  setA($$(pid + "_talk"), "rx", (10 - shock * 2).toFixed(1));
  setA($$(pid + "_smile"), "opacity", open <= 0.8 && (smile > 0.5 || mood < 0.3) ? 1 : 0);
  setA($$(pid + "_frown"), "opacity", open <= 0.8 && smile <= 0.5 && mood >= 0.6 ? 1 : 0);
  setA($$(pid + "_flat"), "opacity", open <= 0.8 && smile <= 0.5 && mood >= 0.3 && mood < 0.6 ? 1 : 0);
  const up = shock * 7 + mood * 3;
  setA($$(pid + "_bl"), "transform", `rotate(${(mood * -9 + shock * 4).toFixed(1)} -18 -19) translate(0 ${(-up).toFixed(1)})`);
  setA($$(pid + "_br"), "transform", `rotate(${(mood * 9 - shock * 4).toFixed(1)} 18 -19) translate(0 ${(-up).toFixed(1)})`);
  const blink = (c + pid.length * 0.7) % 3.4 < 0.13 && shock < 0.5 ? 0.92 : 0;
  setA($$(pid + "_eyes"), "transform", `translate(0 -3) scale(${(1 + shock * 0.12).toFixed(3)} ${((1 - blink) * (1 + shock * 0.18)).toFixed(3)}) translate(0 3)`);
  setA($$(pid + "_pl"), "cx", (-17 + look * 3.2).toFixed(1));
  setA($$(pid + "_pr"), "cx", (17 + look * 3.2).toFixed(1));
  setA($$(pid + "_pl"), "r", (4.8 - shock * 1.3).toFixed(2));
  setA($$(pid + "_pr"), "r", (4.8 - shock * 1.3).toFixed(2));
}
// len < 1 bends the arm (used to hold a phone or walkie-talkie to the head)
const arm = (pid, side, a, len = 1) => setA($$(pid + "_a" + (side < 0 ? "L" : "R")), "transform", `translate(${side * 72},-298) rotate(${a.toFixed(1)}) scale(1,${len.toFixed(3)})`);
const head = (pid, dx, rot) => setA($$(pid + "_head"), "transform", `translate(${dx.toFixed(1)},-376) rotate(${rot.toFixed(1)} 0 46)`);
const place = (id, x, y, s) => setA($$(id), "transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})`);
const bobY = (t, k) => Math.sin(t * 2.1 + k) * 2;
const holdToHead = (pid, on) => {
  setA($$(pid + "_hp"), "opacity", on ? 1 : 0);
  if (on) arm(pid, 1, 160, 0.48);
};
const walk = (t, a, b) => { const u = smoother(prog(t, a, b)); return { u, moving: u > 0 && u < 1 }; };
