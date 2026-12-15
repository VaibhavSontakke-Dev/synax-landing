/* IT Services film ("The Billing Day"): sets of its own, built for richer motion. devfloor: a bright delivery floor (a
   kanban wall whose cards move, a sprint burn-down on a wall TV, four desks with laptops whose code scrolls, potted plants).
   warroom: a glass war room with a big video-call screen (the client's CFO, drawn with the same rig so the mouth moves) and
   a burn-down whiteboard. New cast: project manager. Others come from the earlier rigs (delivery manager, developer,
   finance, resource manager). */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    pmf: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "bun", brow: "#1c1412", shirt: "#f8fafc", sleeve: "#6d28d9", collar: "#ffffff", pants: "#1e293b", coat: "#6d28d9", badge: 1 },
  });
  const COL = ["#fde68a", "#bfdbfe", "#bbf7d0", "#fbcfe8", "#fed7aa"];
  A.KANBAN = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [3, 2], [1, 2]];
  const laptop = (k, dx) => `<g transform="translate(${dx},0)"><clipPath id="lc${k}"><rect x="-46" y="696" width="92" height="52" rx="3"/></clipPath>
      <path d="M-56,690 L56,690 L52,756 L-52,756Z" fill="#1e293b"/><rect x="-46" y="696" width="92" height="52" rx="3" fill="#0b1220"/>
      <g clip-path="url(#lc${k})"><g id="lCode${k}">${Array.from({ length: 16 }, (_, i) => `<rect x="${-40 + (i % 3) * 8}" y="${700 + i * 7}" width="${24 + ((i * 37 + k * 11) % 46)}" height="3" rx="1.5" fill="${["#60a5fa", "#a78bfa", "#34d399", "#f472b6"][(i + k) % 4]}"/>`).join("")}</g></g>
      <rect x="-66" y="756" width="132" height="8" rx="3" fill="#94a3b8"/></g>`;
  A.sets.devfloor = {
    bg: () => `<defs><linearGradient id="dWall2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef5"/><stop offset="1" stop-color="#d3dbe7"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="980" fill="url(#dWall2)"/><rect x="-400" y="780" width="2720" height="560" fill="#aab6c6"/><rect x="-400" y="770" width="2720" height="12" fill="#94a3b8"/>
      ${[300, 900, 1500].map((x) => `<g transform="translate(${x},60)"><rect x="-120" y="0" width="240" height="14" rx="6" fill="#f8fafc"/><ellipse cy="30" rx="220" ry="50" fill="#ffffff" opacity=".35"/></g>`).join("")}
      <g transform="translate(100,140)"><rect width="610" height="380" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="5"/>
       ${["TO DO", "IN PROGRESS", "REVIEW", "DONE"].map((h, c) => `<text x="${80 + c * 150}" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#475569" ${F}>${h}</text>${c ? `<line x1="${c * 150 + 5}" y1="16" x2="${c * 150 + 5}" y2="360" stroke="#e2e8f0" stroke-width="3"/>` : ""}`).join("")}
       ${A.KANBAN.map((_, k) => `<g id="kc${k}"><rect width="128" height="56" rx="6" fill="${COL[k % 5]}"/><rect x="10" y="12" width="80" height="7" rx="3" fill="#64748b" opacity=".6"/><rect x="10" y="28" width="104" height="6" rx="3" fill="#64748b" opacity=".4"/><circle cx="112" cy="44" r="7" fill="#475569" opacity=".5"/></g>`).join("")}</g>
      <rect x="760" y="150" width="380" height="64" rx="10" fill="#1e293b"/><text x="950" y="192" text-anchor="middle" font-size="24" font-weight="800" fill="#fb923c" ${F} letter-spacing="3">PROJECT ATLAS</text>
      <g transform="translate(1190,130)"><rect width="600" height="320" rx="14" fill="#0b1220" stroke="#334155" stroke-width="8"/><text x="30" y="46" font-size="20" font-weight="800" fill="#93c5fd" ${F}>SPRINT 14 · BURN-DOWN</text><text id="dBurnT" x="570" y="46" text-anchor="end" font-size="18" font-weight="800" fill="#f87171" ${F}>OVER BUDGET?</text>
       <line x1="50" y1="280" x2="560" y2="280" stroke="#334155" stroke-width="3"/><line x1="50" y1="80" x2="50" y2="280" stroke="#334155" stroke-width="3"/><path d="M50,90 L560,275" stroke="#64748b" stroke-width="3" stroke-dasharray="10 8"/><path id="dBurn" d="M50,90" stroke="#f87171" stroke-width="5" fill="none"/></g>`,
    mid: () => `${[300, 720, 1140, 1560].map((dx, k) => `<g transform="translate(${dx},0)"><rect x="-170" y="756" width="340" height="22" rx="6" fill="#f8fafc"/><rect x="-170" y="778" width="340" height="8" fill="#cbd5e1"/><rect x="-160" y="786" width="14" height="150" fill="#94a3b8"/><rect x="146" y="786" width="14" height="150" fill="#94a3b8"/><rect x="90" y="728" width="26" height="30" rx="5" fill="${COL[k]}"/></g>${laptop(k, dx)}`).join("")}`,
    fg: () => `${[[60, 0], [1870, 1]].map(([x, f]) => `<g transform="translate(${x},860)"><path d="M-40,140 L40,140 L32,70 L-32,70Z" fill="#b45309"/>${[[-40, -60], [0, -100], [40, -50], [-20, -20], [25, -10]].map(([lx, ly], i) => `<ellipse cx="${lx * (f ? -1 : 1)}" cy="${ly + 40}" rx="22" ry="60" fill="${i % 2 ? "#15803d" : "#16a34a"}" transform="rotate(${lx / 2} ${lx} ${ly + 40})"/>`).join("")}</g>`).join("")}`,
  };

  /* ---------- the war room ---------- */
  A.sets.warroom = {
    bg: () => `<defs><linearGradient id="wWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2640"/><stop offset="1" stop-color="#28395b"/></linearGradient><clipPath id="wScr"><rect x="540" y="130" width="840" height="370" rx="6"/></clipPath></defs>
      <rect x="-400" y="-200" width="2720" height="900" fill="url(#wWall)"/><rect x="-400" y="700" width="2720" height="600" fill="#24324a"/>
      ${[-260, 120, 1560, 1940].map((x) => `<rect x="${x}" y="-200" width="10" height="900" fill="#93c5fd" opacity=".22"/><polygon points="${x + 30},-200 ${x + 90},-200 ${x + 160},700 ${x + 100},700" fill="#93c5fd" opacity=".05"/>`).join("")}
      <g transform="translate(80,150)"><rect width="380" height="320" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="6"/><text x="24" y="42" font-size="20" font-weight="800" fill="#0f2347" ${F}>BURN-DOWN</text><path d="M30,80 L350,290" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 6"/><path d="M30,80 Q120,110 170,120 T260,170 T350,200" stroke="#dc2626" stroke-width="5" fill="none"/><text x="350" y="186" text-anchor="end" font-size="22" font-weight="800" fill="#dc2626" ${F}>?</text></g>
      <rect x="520" y="110" width="880" height="410" rx="16" fill="#0b1220" stroke="#334155" stroke-width="10"/>
      <g clip-path="url(#wScr)"><rect x="540" y="130" width="840" height="370" fill="#1e3a5f"/>
       <g id="wCall"><rect x="540" y="130" width="560" height="370" fill="#203a63"/><rect x="560" y="300" width="520" height="200" fill="#2a4a78" opacity=".6"/>
        <g id="wAv" transform="translate(820,800) scale(1.3)">${A.person("vcP", A.castO("aud"))}</g>
        <rect x="560" y="146" width="200" height="34" rx="8" fill="rgba(0,0,0,.45)"/><text x="580" y="169" font-size="16" font-weight="800" fill="#e2e8f0" ${F}>Client · CFO</text>
        <g id="wSide"><rect x="1100" y="130" width="280" height="370" fill="#0f172a"/><text x="1120" y="176" font-size="15" font-weight="800" fill="#94a3b8" ${F}>INVOICE INV-0312</text><text id="wBilled" x="1120" y="232" font-size="30" font-weight="800" fill="#f87171" ${F}>1,240 h</text><text x="1120" y="258" font-size="14" font-weight="700" fill="#94a3b8" ${F}>billed</text><text id="wAppr" x="1120" y="318" font-size="30" font-weight="800" fill="#e2e8f0" ${F}>1,080 h</text><text x="1120" y="344" font-size="14" font-weight="700" fill="#94a3b8" ${F}>approved by client</text><rect id="wTag" x="1120" y="380" width="200" height="40" rx="8" fill="#7f1d1d"/><text id="wTagT" x="1220" y="407" text-anchor="middle" font-size="16" font-weight="800" fill="#fecaca" ${F}>DISPUTED</text></g></g>
       <g id="wBars">${Array.from({ length: 7 }, (_, i) => `<rect id="wb${i}" x="${600 + (i % 7) * 18}" y="470" width="10" height="10" rx="3" fill="#22c55e"/>`).join("")}</g></g>`,
    mid: () => "",
    fg: () => `<rect x="120" y="980" width="1680" height="40" rx="12" fill="#cbd5e1"/><rect x="160" y="1020" width="1600" height="120" fill="#94a3b8"/>
      ${[[340, 956], [900, 960], [1480, 956]].map(([x, y]) => `<rect x="${x}" y="${y}" width="120" height="26" rx="4" fill="#1e293b"/>`).join("")}`,
  };
})();
