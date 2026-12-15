/* Industrial Machinery film ("Four Versions of One Pump"): sets of its own.
   pumphouse: the town's pumping station (arched windows, big blue water mains, two pump sets, one failed and leaking under a
   red lamp, the reservoir level on the wall; with Synax, the new pump running).
   assembly: our pump assembly bay (an overhead crane lowering the impeller onto an upright shaft, where it jams; the baseplate
   waiting for the pump; the roller door with the truck outside).
   shop: the heavy machine shop (a horizontal boring mill with its stack light, the machine plan whiteboard, and the two
   spreadsheets that disagree).
   People come from the earlier rigs, plus an assembly lead, a station engineer, a design engineer, a planner and a machinist. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    asm: { skin: "#a86f46", skinD: "#925d38", hair: "#111111", style: "none", brow: "#111111", shirt: "#047857", sleeve: "#047857", pants: "#064e3b", hat: "#facc15", safety: 1, gloves: "#334155", stripes: 1 },
    stn: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#0369a1", sleeve: "#0369a1", collar: "#075985", pants: "#1e293b", vest: "#eab308", badge: 1 },
    dsg: { skin: "#d39a6a", skinD: "#bd8455", hair: "#231815", style: "bun", brow: "#231815", shirt: "#7c3aed", sleeve: "#7c3aed", collar: "#6d28d9", pants: "#1e293b", glasses: 1, badge: 1 },
    pln: { skin: "#b97f52", skinD: "#a16b41", hair: "#16110f", style: "short", brow: "#16110f", shirt: "#f1f5f9", sleeve: "#f1f5f9", collar: "#ffffff", pants: "#334155", badge: 1 },
    mcn: { skin: "#9a6440", skinD: "#845433", hair: "#111111", style: "none", brow: "#111111", shirt: "#475569", sleeve: "#475569", pants: "#334155", hat: "#2563eb", safety: 1, gloves: "#1f2937", stripes: 1 },
    act: { skin: "#d9a073", skinD: "#c48a5c", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#be123c", sleeve: "#be123c", collar: "#9f1239", pants: "#1e293b", badge: 1 },
  });

  // a motor and centrifugal pump on one baseplate, side on; the coupling between them turns
  const pumpset = (id, col, dark) => `<rect x="-240" y="-24" width="480" height="24" rx="4" fill="#334155"/>
    <rect x="-210" y="-150" width="200" height="112" rx="16" fill="${col}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${-192 + i * 28}" y="-142" width="8" height="96" rx="3" fill="${dark}"/>`).join("")}<rect x="-140" y="-176" width="60" height="28" rx="5" fill="${dark}"/><rect x="-190" y="-40" width="36" height="18" fill="${dark}"/><rect x="-70" y="-40" width="36" height="18" fill="${dark}"/>
    <rect x="-12" y="-104" width="56" height="18" fill="#cbd5e1"/><g id="${id}" transform="translate(16,-95)"><rect x="-12" y="-28" width="24" height="56" rx="4" fill="#f59e0b"/><rect x="-12" y="-4" width="24" height="8" fill="#78350f"/></g>
    <rect x="106" y="-250" width="56" height="110" fill="${col}"/><rect x="92" y="-264" width="84" height="18" rx="4" fill="${dark}"/><circle cx="126" cy="-96" r="76" fill="${col}"/><circle cx="126" cy="-96" r="52" fill="${dark}"/><circle cx="126" cy="-96" r="22" fill="#94a3b8"/>${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${(126 + Math.cos((a * Math.PI) / 180) * 64).toFixed(1)}" cy="${(-96 + Math.sin((a * Math.PI) / 180) * 64).toFixed(1)}" r="5" fill="#e2e8f0"/>`).join("")}
    <rect x="90" y="-36" width="72" height="14" fill="${dark}"/>`;

  /* ---------- the town's pumping station ---------- */
  A.sets.pumphouse = {
    bg: () => `<defs><linearGradient id="hWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2f27"/><stop offset="1" stop-color="#7a4b3a"/></linearGradient><linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#f97316"/></linearGradient><linearGradient id="hPipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset=".4" stop-color="#0284c7"/><stop offset="1" stop-color="#075985"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#hWall)"/>${Array.from({ length: 12 }, (_, r) => `<path d="M-400,${-160 + r * 80} L2320,${-160 + r * 80}" stroke="#3b241e" stroke-width="3" opacity=".5"/>`).join("")}
      ${[-200, 160, 520, 1660, 2020].map((x) => `<path d="M${x},440 L${x},200 Q${x + 110},70 ${x + 220},200 L${x + 220},440Z" fill="url(#hSky)" stroke="#2b1a15" stroke-width="12"/><path d="M${x + 110},120 L${x + 110},440 M${x},290 L${x + 220},290" stroke="#2b1a15" stroke-width="7"/>`).join("")}
      <g transform="translate(880,90)"><rect width="640" height="290" rx="14" fill="#0b1220" stroke="#334155" stroke-width="8"/><text x="36" y="56" font-size="26" font-weight="800" fill="#93c5fd" ${F}>TOWN RESERVOIR</text><text id="hLvl" x="36" y="172" font-size="104" font-weight="800" fill="#f87171" ${F}>31%</text><text id="hLvlS" x="36" y="232" font-size="26" font-weight="700" fill="#fecaca" ${F}>Falling</text>
        <rect x="420" y="40" width="170" height="210" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="5"/><rect id="hWater" x="426" y="180" width="158" height="64" fill="#0ea5e9"/></g>
      <rect x="-400" y="450" width="2720" height="62" fill="url(#hPipe)"/>${[100, 700, 1300, 1900].map((x) => `<rect x="${x - 14}" y="440" width="28" height="82" rx="4" fill="#0c4a6e"/>`).join("")}
      <rect x="-400" y="820" width="2720" height="540" fill="#3d4650"/><rect x="-400" y="940" width="2720" height="10" fill="#eab308" opacity=".5"/>`,
    mid: () => `<rect x="386" y="500" width="50" height="60" fill="#0284c7"/><rect x="1476" y="500" width="50" height="60" fill="#0284c7"/>
      <g id="hP1" transform="translate(285,822)">${pumpset("hC1", "#0891b2", "#155e75")}</g><rect x="180" y="846" width="210" height="44" rx="6" fill="#0f172a"/><text x="285" y="876" text-anchor="middle" font-size="22" font-weight="800" fill="#4ade80" ${F}>PUMP 1</text>
      <g transform="translate(1375,822)"><g id="hOld">${pumpset("hC2", "#78716c", "#44403c")}</g><g id="hNew">${pumpset("hC3", "#16a34a", "#166534")}</g></g><rect x="1250" y="846" width="250" height="44" rx="6" fill="#0f172a"/><text id="hP2T" x="1375" y="876" text-anchor="middle" font-size="22" font-weight="800" fill="#f87171" ${F}>PUMP 2 · FAILED</text>
      <g id="hLeak"><ellipse cx="1510" cy="832" rx="150" ry="16" fill="#38bdf8" opacity=".6"/>${[0, 1, 2, 3].map((i) => `<ellipse id="hD${i}" cx="${1462 + i * 24}" cy="760" rx="5" ry="10" fill="#7dd3fc"/>`).join("")}</g>
      <rect x="1262" y="590" width="10" height="60" fill="#475569"/><circle id="hLampG" cx="1267" cy="578" r="64" fill="#ef4444" opacity="0"/><circle id="hLamp" cx="1267" cy="578" r="18" fill="#ef4444"/>`,
    fg: () => "",
  };

  /* ---------- the pump assembly bay ---------- */
  // the impeller from the side: hub, two shrouds and the curved vanes between them
  const impeller = `<rect x="-150" y="-6" width="300" height="50" fill="#451a03"/>${[-128, -92, -56, 56, 92, 128].map((x) => `<path d="M${x - 9},44 L${x + 5},-6 L${x + 17},-6 L${x + 3},44Z" fill="#fbbf24"/>`).join("")}<rect x="-34" y="-74" width="68" height="148" rx="6" fill="#92400e"/><rect x="-78" y="-50" width="156" height="32" rx="5" fill="#b45309"/><rect x="-160" y="-24" width="320" height="20" rx="6" fill="#d97706"/><rect x="-160" y="42" width="320" height="20" rx="6" fill="#d97706"/><rect x="-160" y="-24" width="320" height="6" rx="3" fill="#fcd34d"/><rect x="-160" y="42" width="320" height="6" rx="3" fill="#fcd34d"/>`;
  A.sets.assembly = {
    bg: () => `<defs><linearGradient id="yWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#294044"/><stop offset="1" stop-color="#4b676a"/></linearGradient><linearGradient id="ySteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#94a3b8"/><stop offset=".5" stop-color="#f8fafc"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#yWall)"/>${[-200, 340, 1320, 1920].map((x) => `<rect x="${x}" y="-200" width="44" height="1020" fill="#1f3135"/>`).join("")}
      <rect x="60" y="200" width="250" height="180" rx="6" fill="#0f2a44" stroke="#64748b" stroke-width="5"/><circle cx="150" cy="300" r="46" fill="none" stroke="#93c5fd" stroke-width="3"/><circle cx="150" cy="300" r="18" fill="none" stroke="#93c5fd" stroke-width="3"/><path d="M196,300 L280,300 M196,270 L280,270 M150,254 L150,222 L190,222" stroke="#93c5fd" stroke-width="3" fill="none"/><text x="75" y="366" font-size="15" font-weight="800" fill="#bfdbfe" ${F}>PUMP ASSEMBLY</text>
      <g transform="translate(1440,270)"><rect x="-20" y="-60" width="460" height="56" rx="8" fill="#0f766e"/><text x="210" y="-22" text-anchor="middle" font-size="27" font-weight="800" fill="#ccfbf1" ${F} letter-spacing="5">DISPATCH</text><rect width="420" height="550" fill="#111c33"/><rect width="420" height="40" fill="#94a3b8"/>${[0, 1, 2].map((i) => `<rect y="${6 + i * 12}" width="420" height="4" fill="#64748b"/>`).join("")}
        <g id="yTruck"><rect x="60" y="130" width="300" height="300" rx="8" fill="#e2e8f0"/><rect x="76" y="146" width="268" height="250" fill="#334155"/><rect x="60" y="430" width="300" height="34" fill="#475569"/><circle cx="110" cy="486" r="40" fill="#0f172a"/><circle cx="310" cy="486" r="40" fill="#0f172a"/><rect x="70" y="440" width="34" height="14" fill="#ef4444"/><rect x="316" y="440" width="34" height="14" fill="#ef4444"/></g></g>
      <rect x="-400" y="820" width="2720" height="540" fill="#55625f"/><rect x="-400" y="950" width="2720" height="10" fill="#eab308" opacity=".6"/>`,
    mid: () => `<rect x="-400" y="96" width="2720" height="52" fill="#eab308"/><rect x="-400" y="138" width="2720" height="10" fill="#a16207"/><text x="560" y="132" font-size="26" font-weight="800" fill="#422006" ${F} letter-spacing="4">CRANE 1 · 5 T</text>
      <rect x="800" y="140" width="120" height="50" rx="8" fill="#334155"/>
      <g id="yRope"><rect id="yRopeL" x="856" y="190" width="8" height="120" fill="#1e293b"/></g>
      <g transform="translate(300,822)"><rect x="-240" y="-24" width="480" height="24" rx="4" fill="#334155"/><g id="yEmpty"><rect x="-210" y="-150" width="200" height="112" rx="16" fill="#16a34a"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${-192 + i * 28}" y="-142" width="8" height="96" rx="3" fill="#166534"/>`).join("")}<rect x="30" y="-120" width="190" height="90" rx="8" fill="none" stroke="#fca5a5" stroke-width="5" stroke-dasharray="14 10"/><text x="125" y="-66" text-anchor="middle" font-size="22" font-weight="800" fill="#fecaca" ${F}>PUMP?</text></g><g id="yPump">${pumpset("yC", "#16a34a", "#166534")}</g></g>
      <rect x="150" y="846" width="300" height="44" rx="6" fill="#0f172a"/><text id="ySkid" x="300" y="876" text-anchor="middle" font-size="22" font-weight="800" fill="#fde68a" ${F}>TOWN WATER · 22:00</text>
      <rect x="842" y="440" width="36" height="260" fill="url(#ySteel)"/>
      <g id="yImp" transform="translate(860,400)">${impeller}<path d="M-120,-30 L0,-120 L120,-30" stroke="#1e293b" stroke-width="5" fill="none"/><path d="M0,-120 q18,-4 14,-22 q-6,-16 -22,-8" stroke="#0f172a" stroke-width="9" fill="none" stroke-linecap="round"/></g>
      <path id="yJam" d="M812,462 l-34,14 M812,444 l-40,2 M908,462 l34,14 M908,444 l40,2" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
      <path d="M700,700 L1020,700 L1060,822 L660,822Z" fill="#1d4ed8"/><rect x="690" y="684" width="340" height="24" rx="6" fill="#1e40af"/><text x="860" y="772" text-anchor="middle" font-size="22" font-weight="800" fill="#dbeafe" ${F}>ASSEMBLY STAND 2</text>
      <g transform="translate(1030,330)"><rect width="200" height="62" rx="10" fill="#0b1220" stroke="#f59e0b" stroke-width="4"/><text id="yDimI" x="100" y="41" text-anchor="middle" font-size="26" font-weight="800" fill="#fbbf24" ${F}>BORE Ø48</text></g>
      <g transform="translate(1030,410)"><rect width="200" height="62" rx="10" fill="#0b1220" stroke="#cbd5e1" stroke-width="4"/><text x="100" y="41" text-anchor="middle" font-size="26" font-weight="800" fill="#f8fafc" ${F}>SHAFT Ø50</text></g>`,
    fg: () => "",
  };

  /* ---------- the heavy machine shop ---------- */
  const sheet = (x, name, val, id) => `<g transform="translate(${x},200)"><rect width="250" height="230" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="8"/><rect x="4" y="4" width="242" height="42" fill="#15803d"/><text x="16" y="33" font-size="18" font-weight="800" fill="#fff" ${F}>${name}</text>${[0, 1, 2, 3].map((r) => `<rect x="14" y="${58 + r * 40}" width="106" height="32" fill="#e2e8f0"/><rect x="128" y="${58 + r * 40}" width="106" height="32" fill="${r === 1 ? "#fef08a" : "#e2e8f0"}"/>`).join("")}<text x="22" y="121" font-size="18" font-weight="800" fill="#334155" ${F}>SHAFT</text><text id="${id}" x="181" y="122" text-anchor="middle" font-size="24" font-weight="800" fill="#b91c1c" ${F}>${val}</text></g>`;
  A.sets.shop = {
    bg: () => `<defs><linearGradient id="qWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262b3d"/><stop offset="1" stop-color="#474f69"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#qWall)"/><rect x="-400" y="110" width="2720" height="12" fill="#151929"/>${[300, 960, 1620].map((x) => `<g transform="translate(${x},122)"><rect x="-80" width="160" height="10" rx="4" fill="#e2e8f0"/><ellipse cy="26" rx="170" ry="44" fill="#fef9c3" opacity=".08"/></g>`).join("")}
      ${sheet(60, "BOM_design", "Ø50", "qS0")}${sheet(330, "BOM_shop_old", "Ø48", "qS1")}
      <g transform="translate(690,180)"><rect width="500" height="300" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="10"/><text x="28" y="48" font-size="25" font-weight="800" fill="#1e293b" ${F}>MACHINE PLAN · TONIGHT</text>${["Lathe", "Boring mill", "Drill"].map((n, r) => `<text x="28" y="${112 + r * 72}" font-size="23" font-weight="800" fill="#475569" ${F}>${n}</text><path d="M24,${134 + r * 72} L476,${134 + r * 72}" stroke="#cbd5e1" stroke-width="3"/>`).join("")}
        <rect x="190" y="84" width="160" height="38" rx="6" fill="#93c5fd"/><rect x="280" y="228" width="150" height="38" rx="6" fill="#86efac"/>
        <g id="qClash"><rect x="200" y="152" width="170" height="30" rx="6" fill="#fca5a5"/><rect x="240" y="168" width="190" height="32" rx="6" fill="#fdba74"/><text x="212" y="174" font-size="17" font-weight="800" fill="#7f1d1d" ${F}>Job 18</text><text x="330" y="191" font-size="17" font-weight="800" fill="#7c2d12" ${F}>Job 22</text><ellipse cx="315" cy="176" rx="140" ry="38" fill="none" stroke="#dc2626" stroke-width="6"/></g>
        <g id="qPlan"><rect x="190" y="156" width="130" height="38" rx="6" fill="#fca5a5"/><rect x="326" y="156" width="130" height="38" rx="6" fill="#fdba74"/><text x="255" y="182" text-anchor="middle" font-size="17" font-weight="800" fill="#7f1d1d" ${F}>Job 18</text><text x="391" y="182" text-anchor="middle" font-size="17" font-weight="800" fill="#7c2d12" ${F}>Job 22</text></g></g>
      <rect x="-400" y="820" width="2720" height="540" fill="#3b4252"/><rect x="-400" y="950" width="2720" height="10" fill="#eab308" opacity=".5"/>`,
    mid: () => `<g transform="translate(1280,0)"><rect x="380" y="210" width="190" height="610" rx="10" fill="#0f766e"/><rect x="400" y="230" width="26" height="560" fill="#cbd5e1"/><rect x="520" y="230" width="26" height="560" fill="#cbd5e1"/>
        <g id="qHead"><rect x="330" y="430" width="250" height="150" rx="14" fill="#115e59"/><rect x="270" y="478" width="70" height="54" fill="#94a3b8"/><g id="qSpin"><rect x="196" y="492" width="80" height="26" fill="#e2e8f0"/><rect x="200" y="486" width="12" height="38" fill="#f59e0b"/></g><text x="455" y="516" text-anchor="middle" font-size="21" font-weight="800" fill="#ccfbf1" ${F}>BORING MILL</text></g>
        <rect x="-10" y="700" width="400" height="34" rx="6" fill="#64748b"/><rect x="20" y="734" width="340" height="86" fill="#334155"/>
        <path d="M40,700 L40,440 Q40,410 70,410 L170,410 Q200,410 200,440 L200,700Z" fill="#b45309"/><circle cx="120" cy="505" r="50" fill="#1c1917"/><circle cx="120" cy="505" r="66" fill="none" stroke="#f59e0b" stroke-width="8"/><text x="120" y="640" text-anchor="middle" font-size="20" font-weight="800" fill="#ffedd5" ${F}>IMPELLER</text><text x="120" y="666" text-anchor="middle" font-size="20" font-weight="800" fill="#ffedd5" ${F}>FIXTURE</text>
        <rect x="462" y="120" width="26" height="92" fill="#1e293b"/><rect id="qR" x="456" y="112" width="38" height="32" rx="5" fill="#ef4444"/><rect x="456" y="146" width="38" height="28" rx="5" fill="#78350f"/><rect id="qG" x="456" y="176" width="38" height="28" rx="5" fill="#14532d"/><circle id="qRG" cx="475" cy="128" r="70" fill="#ef4444" opacity="0"/>
        <g transform="translate(200,250)"><rect width="170" height="110" rx="10" fill="#0b1220" stroke="#334155" stroke-width="5"/><text id="qSt" x="85" y="46" text-anchor="middle" font-size="24" font-weight="800" fill="#f87171" ${F}>STOPPED</text><text id="qStS" x="85" y="84" text-anchor="middle" font-size="20" font-weight="700" fill="#cbd5e1" ${F}>since 16:00</text></g>
        <g id="qChips">${[0, 1, 2, 3, 4].map((i) => `<rect id="qC${i}" x="196" y="520" width="12" height="5" rx="2" fill="#fde68a"/>`).join("")}</g></g>`,
    fg: () => "",
  };
})();
