/* Oil, Gas & Energy film ("The Heat Number"): sets of its own.
   refinery: the customer's refinery at dusk in shutdown (distillation columns, a flare stack, a pipe rack, wind turbines on
   the horizon; our crate of twelve valves tagged HOLD; with Synax, the valve installed with a green tag).
   testbay: our valve test bay (a CNC lathe turning a valve body, the hydrostatic test bench with the valve clamped between
   blind flanges, the pressure gauge and its readout, a rack of finished valves V1-V12, the inspection spreadsheet screen).
   stores: stores and dispatch (forged bar stock with heat-number tags, the GRN desk with the register and the mill
   certificate binder, packing crates for the refinery with the typed certificate of conformance).
   People come from the earlier rigs, plus a quality manager, a test bay operator and the refinery's site inspector. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    qam: { ...A.CAST.qm, skin: "#b9764a", skinD: "#a3643c", hair: "#1c1412", style: "pony", brow: "#1c1412" },
    hyd: { skin: "#c58c5c", skinD: "#ad7548", hair: "#111111", style: "short", brow: "#111111", shirt: "#1d4ed8", sleeve: "#1d4ed8", pants: "#1e3a8a", hat: "#f8fafc", safety: 1, gloves: "#334155", stripes: 1 },
    insp: { skin: "#a86f46", skinD: "#925d38", hair: "#111111", style: "none", brow: "#111111", shirt: "#b91c1c", sleeve: "#b91c1c", pants: "#991b1b", hat: "#f8fafc", safety: 1, gloves: "#facc15", stripes: 1 },
  });
  // a gate valve, front view: two flanges, the body, the bonnet and the handwheel
  const valve = (x, y, s, tag = "") => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-50" width="30" height="100" rx="6" fill="#64748b"/><rect x="90" y="-50" width="30" height="100" rx="6" fill="#64748b"/><rect x="-96" y="-26" width="192" height="52" fill="#475569"/><path d="M-60,-44 Q0,-70 60,-44 L60,44 Q0,70 -60,44Z" fill="#334155"/><rect x="-24" y="-150" width="48" height="110" fill="#475569"/><rect x="-6" y="-200" width="12" height="60" fill="#94a3b8"/><ellipse cx="0" cy="-200" rx="70" ry="14" fill="none" stroke="#b91c1c" stroke-width="10"/>${tag}</g>`;

  /* ---------- the refinery at dusk ---------- */
  const column = (x, w, h) => `<g transform="translate(${x},820)"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="${w / 2}" fill="#2a2f45"/>${Array.from({ length: Math.floor(h / 110) }, (_, i) => `<rect x="${-w / 2 - 16}" y="${-h + 80 + i * 110}" width="${w + 32}" height="8" fill="#3b4262"/><circle cx="${w / 2 + 6}" cy="${-h + 70 + i * 110}" r="4" fill="#fde68a" class="lt"/>`).join("")}</g>`;
  const turbine = (k, x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="0" width="8" height="200" fill="#475569"/><g id="rTb${k}">${[0, 120, 240].map((a) => `<rect x="-4" y="-110" width="8" height="110" rx="4" fill="#64748b" transform="rotate(${a})"/>`).join("")}<circle r="8" fill="#64748b"/></g></g>`;
  A.sets.refinery = {
    bg: () => `<defs><linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1b4b"/><stop offset=".55" stop-color="#7c2d12"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><radialGradient id="rFl"><stop offset="0" stop-color="#fef08a"/><stop offset=".5" stop-color="#f97316"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient><linearGradient id="rGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f3a36"/><stop offset="1" stop-color="#1c1917"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#rSky)"/><circle cx="1500" cy="700" r="90" fill="#fbbf24" opacity=".5"/>
      ${turbine(0, 1400, 560, 0.9)}${turbine(1, 1620, 600, 0.7)}${turbine(2, 1800, 580, 0.8)}
      <rect x="-400" y="700" width="2720" height="120" fill="#2a2438" opacity=".8"/>
      ${column(160, 90, 560)}${column(320, 120, 480)}${column(520, 70, 620)}${column(900, 100, 420)}
      <g transform="translate(1160,820)"><rect x="-14" y="-640" width="28" height="640" fill="#2a2f45"/><rect x="-30" y="-660" width="60" height="20" fill="#3b4262"/><g id="rFlame" transform="translate(0,-700)"><ellipse rx="40" ry="70" fill="url(#rFl)"/><ellipse cy="10" rx="18" ry="36" fill="#fef9c3" opacity=".8"/></g></g>
      <g transform="translate(-200,430)"><rect width="1360" height="16" fill="#334155"/><rect y="70" width="1360" height="16" fill="#334155"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 190}" y="0" width="14" height="390" fill="#1f2937"/>`).join("")}${[20, 44, 92, 116].map((y, i) => `<rect y="${y - 4}" width="1360" height="18" rx="9" fill="${["#94a3b8", "#ca8a04", "#64748b", "#b91c1c"][i]}"/>`).join("")}</g>
      <rect x="-400" y="820" width="2720" height="540" fill="url(#rGround)"/><rect x="-400" y="940" width="2720" height="8" fill="#eab308" opacity=".45"/>
      <g transform="translate(40,140)"><rect width="520" height="60" rx="8" fill="#0f172a" opacity=".85"/><text x="260" y="40" text-anchor="middle" font-size="24" font-weight="800" fill="#fde68a" ${F} letter-spacing="4">UNIT 2 · SHUTDOWN</text></g>`,
    mid: () => `<g id="rCrate"><g transform="translate(520,640)"><rect width="420" height="200" rx="6" fill="#a16207"/>${[0, 1, 2, 3].map((i) => `<rect x="0" y="${i * 50}" width="420" height="6" fill="#854d0e"/>`).join("")}<rect x="0" y="0" width="420" height="200" rx="6" fill="none" stroke="#713f12" stroke-width="6"/><text x="210" y="120" text-anchor="middle" font-size="22" font-weight="800" fill="#fef3c7" ${F}>12 VALVES · GATE 8"</text>
        <g id="rHold" transform="translate(300,-10) rotate(8)"><line x1="10" y1="-40" x2="10" y2="0" stroke="#e2e8f0" stroke-width="3"/><rect x="-30" y="0" width="110" height="64" rx="6" fill="#dc2626"/><text x="25" y="42" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" ${F}>HOLD</text></g></g>
      ${valve(730, 620, 0.55)}</g>
      <g id="rInst"><rect x="1250" y="560" width="520" height="22" rx="11" fill="#94a3b8"/>${valve(1500, 571, 0.42)}<g transform="translate(1550,600)"><rect width="90" height="50" rx="6" fill="#16a34a"/><text x="45" y="33" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" ${F}>OK</text></g></g>`,
    fg: () => "",
  };

  /* ---------- the valve test bay ---------- */
  A.sets.testbay = {
    bg: () => `<defs><linearGradient id="tWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#3b4b5f"/></linearGradient><linearGradient id="tFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#475569"/><stop offset="1" stop-color="#1e293b"/></linearGradient><linearGradient id="tSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#64748b"/><stop offset=".5" stop-color="#cbd5e1"/><stop offset="1" stop-color="#475569"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#tWall)"/>
      <rect x="-400" y="120" width="2720" height="12" fill="#0f172a"/>${[300, 960, 1620].map((x) => `<g transform="translate(${x},132)"><rect x="-80" y="0" width="160" height="10" rx="4" fill="#e2e8f0"/><ellipse cy="26" rx="170" ry="44" fill="#fef9c3" opacity=".07"/></g>`).join("")}
      <rect x="620" y="170" width="560" height="64" rx="8" fill="#0e7490"/><text x="900" y="213" text-anchor="middle" font-size="28" font-weight="800" fill="#ecfeff" ${F} letter-spacing="5">VALVE TEST BAY</text>
      <g transform="translate(80,170)"><rect width="420" height="200" rx="10" fill="#0b1220" stroke="#334155" stroke-width="6"/><text x="20" y="34" font-size="17" font-weight="800" fill="#4ade80" ${F}>INSPECTION_v3_FINAL.xlsx</text><g id="tSheet">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect x="${20 + c * 96}" y="${50 + r * 28}" width="90" height="22" fill="${r === 0 ? "#166534" : (r + c) % 3 === 0 ? "#7f1d1d" : "#1e293b"}"/>`).join("")).join("")}</g></g>
      <g transform="translate(1300,250)"><rect width="580" height="14" fill="#64748b"/><rect y="170" width="580" height="14" fill="#64748b"/><rect x="0" y="0" width="12" height="330" fill="#475569"/><rect x="568" y="0" width="12" height="330" fill="#475569"/>
        ${Array.from({ length: 12 }, (_, k) => { const x = 50 + (k % 6) * 96, y = k < 6 ? -4 : 166; return `${valve(x, y - 40, 0.3)}<g transform="translate(${x - 26},${y - 10})"><rect id="tV${k}" width="52" height="26" rx="4" fill="#f59e0b"/><text x="26" y="19" text-anchor="middle" font-size="15" font-weight="800" fill="#0b1220" ${F}>V${k + 1}</text></g>`; }).join("")}
        <g id="tHold" transform="translate(250,250)"><rect width="110" height="44" rx="6" fill="#dc2626"/><text x="55" y="31" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" ${F}>HOLD</text></g></g>
      <rect x="-400" y="820" width="2720" height="540" fill="url(#tFloor)"/><rect x="-400" y="960" width="2720" height="10" fill="#eab308" opacity=".5"/>`,
    mid: () => `<g transform="translate(40,380)"><rect width="480" height="440" rx="16" fill="#e2e8f0"/><rect x="0" y="380" width="480" height="60" fill="#94a3b8"/><rect x="30" y="40" width="300" height="230" rx="10" fill="#0f172a"/><rect x="40" y="50" width="280" height="210" rx="6" fill="#1e3a5f" opacity=".7"/>
        <g transform="translate(120,155)"><g id="tChuck"><circle r="70" fill="#94a3b8"/>${[0, 120, 240].map((a) => `<rect x="-10" y="-70" width="20" height="34" fill="#334155" transform="rotate(${a})"/>`).join("")}</g><rect x="60" y="-36" width="120" height="72" rx="8" fill="#64748b"/><rect x="170" y="-10" width="50" height="20" fill="#f59e0b"/></g>
        <rect x="350" y="40" width="110" height="160" rx="8" fill="#334155"/><rect x="362" y="56" width="86" height="54" rx="4" fill="#0b1220"/><text id="tCnt" x="405" y="92" text-anchor="middle" font-size="24" font-weight="800" fill="#4ade80" ${F}>7</text><text x="405" y="136" text-anchor="middle" font-size="13" font-weight="800" fill="#cbd5e1" ${F}>PARTS</text>
        <text x="240" y="320" text-anchor="middle" font-size="18" font-weight="800" fill="#334155" ${F}>CNC LATHE · VALVE BODIES</text></g>
      <g transform="translate(1210,60)"><rect x="-10" y="290" width="20" height="290" fill="#64748b"/>
        <circle cx="0" cy="300" r="92" fill="#f8fafc" stroke="#334155" stroke-width="12"/>${Array.from({ length: 11 }, (_, i) => { const a = (-135 + i * 27) * Math.PI / 180; return `<line x1="${Math.sin(a) * 70}" y1="${300 - Math.cos(a) * 70}" x2="${Math.sin(a) * 82}" y2="${300 - Math.cos(a) * 82}" stroke="#334155" stroke-width="4"/>`; }).join("")}
        <path d="M40,${300 - 64} A90,90 0 0 1 82,300" fill="none" stroke="#ef4444" stroke-width="8" transform="rotate(30 0 300)"/>
        <g id="tNeedle" transform="rotate(-135 0 300)"><path d="M-6,300 L0,226 L6,300Z" fill="#b91c1c"/></g><circle cx="0" cy="300" r="10" fill="#334155"/>
        <rect x="-70" y="330" width="140" height="44" rx="6" fill="#0b1220"/><text id="tBar" x="0" y="362" text-anchor="middle" font-size="26" font-weight="800" fill="#fbbf24" ${F}>0 bar</text></g>
      <rect x="560" y="700" width="680" height="30" rx="6" fill="#94a3b8"/><rect x="580" y="730" width="640" height="300" fill="#475569"/>
      <rect x="610" y="560" width="40" height="150" rx="6" fill="#334155"/><rect x="1150" y="560" width="40" height="150" rx="6" fill="#334155"/>
      ${valve(900, 640, 0.95, `<text id="tStamp" x="0" y="12" text-anchor="middle" font-size="26" font-weight="800" fill="#e2e8f0" ${F}>H-4471</text>`)}
      <path d="M650,640 L700,640" stroke="#0ea5e9" stroke-width="10"/><g id="tDrip">${[0, 1, 2].map((i) => `<ellipse cx="${790 + i * 110}" cy="700" rx="5" ry="8" fill="#38bdf8"/>`).join("")}</g>
      <text x="900" y="790" text-anchor="middle" font-size="18" font-weight="800" fill="#e2e8f0" ${F}>HYDROSTATIC TEST</text>`,
    fg: () => "",
  };

  /* ---------- stores and dispatch ---------- */
  const bundle = (x, y, heat, id) => `<g transform="translate(${x},${y})">${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i % 3) * 44 - 44 + (Math.floor(i / 3) % 2) * 22}" cy="${-Math.floor(i / 3) * 40}" r="20" fill="#9ca3af" stroke="#4b5563" stroke-width="4"/>`).join("")}<g transform="translate(-60,-150)"><line x1="40" y1="0" x2="40" y2="30" stroke="#94a3b8" stroke-width="3"/><rect id="${id}" x="0" y="-44" width="130" height="46" rx="5" fill="#f8fafc" stroke="#334155" stroke-width="3"/><text x="65" y="-12" text-anchor="middle" font-size="24" font-weight="800" fill="#0f172a" ${F}>${heat}</text></g></g>`;
  A.sets.stores = {
    bg: () => `<defs><linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3326"/><stop offset="1" stop-color="#5a4f3a"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#sWall)"/><rect x="-400" y="820" width="2720" height="540" fill="#3f3a33"/><rect x="-400" y="960" width="2720" height="10" fill="#eab308" opacity=".45"/>
      <rect x="-400" y="130" width="2720" height="12" fill="#1f1a14"/>${[200, 900, 1600].map((x) => `<g transform="translate(${x},142)"><rect x="-80" y="0" width="160" height="10" rx="4" fill="#e2e8f0"/><ellipse cy="26" rx="170" ry="44" fill="#fef9c3" opacity=".08"/></g>`).join("")}
      <rect x="120" y="190" width="380" height="64" rx="8" fill="#1e3a8a"/><text x="310" y="233" text-anchor="middle" font-size="28" font-weight="800" fill="#e0e7ff" ${F} letter-spacing="6">STORES</text>
      <rect x="1260" y="190" width="420" height="64" rx="8" fill="#15803d"/><text x="1470" y="233" text-anchor="middle" font-size="28" font-weight="800" fill="#dcfce7" ${F} letter-spacing="6">DISPATCH</text>
      <g transform="translate(60,300)"><rect width="760" height="14" fill="#475569"/><rect y="300" width="760" height="14" fill="#475569"/><rect width="14" height="520" fill="#334155"/><rect x="746" width="14" height="520" fill="#334155"/></g>
      ${bundle(250, 600, "H-4471", "sHa")}${bundle(560, 600, "H-4417", "sHb")}
      <g transform="translate(1000,300)"><rect width="180" height="130" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="4"/><text x="90" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a" ${F}>MILL CERT.</text><text x="90" y="76" text-anchor="middle" font-size="26" font-weight="800" fill="#0f172a" ${F}>H-4471</text><text x="90" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b" ${F}>ASTM A105</text></g>`,
    mid: () => `<g transform="translate(1180,620)">${[0, 1].map((c) => `<g transform="translate(${c * 250},0)"><rect width="230" height="200" rx="6" fill="#a16207"/>${[0, 1, 2, 3].map((i) => `<rect x="0" y="${i * 50}" width="230" height="6" fill="#854d0e"/>`).join("")}<text x="115" y="130" text-anchor="middle" font-size="18" font-weight="800" fill="#fef3c7" ${F}>REFINERY · ${c ? "7-12" : "1-6"}</text></g>`).join("")}
        <g id="sCoc" transform="translate(150,-150) rotate(-3)"><rect width="200" height="140" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><text x="100" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a" ${F}>CERT. OF CONFORMANCE</text><text x="20" y="66" font-size="14" font-weight="700" fill="#475569" ${F}>HEAT</text><text id="sCocH" x="180" y="68" text-anchor="end" font-size="24" font-weight="800" fill="#dc2626" ${F}>H-4417</text><path d="M20,92 L180,92 M20,112 L140,112" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/></g></g>`,
    fg: () => `<g transform="translate(380,760)"><rect width="560" height="30" rx="6" fill="#a57c52"/><rect x="20" y="30" width="520" height="300" fill="#7c5a3a"/>
        <g transform="translate(60,-34) rotate(-4)"><rect width="170" height="40" rx="4" fill="#7c2d12"/><rect x="6" y="-6" width="158" height="40" rx="3" fill="#fef9c3"/><text x="85" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e" ${F}>GRN REGISTER</text></g>
        <g transform="translate(330,-70)"><rect width="140" height="70" rx="6" fill="#1e3a8a"/><text x="70" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#e0e7ff" ${F}>MTC FILE</text></g></g>`,
  };
})();
