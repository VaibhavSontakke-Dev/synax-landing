/* Rubber film ("The Wrong Batch"): sets of its own.
   mixroom: the compound mixing room (an internal mixer with its ram and batch temperature, a two-roll mill with the rubber
   band turning on the front roll, the weighing bench with its scale and chemical bags, ingredient drums and polymer bales,
   the compound bin with hand-written lot tags, the mixing register on the wall).
   pressroom: the press shop (four hydraulic compression presses that open and close, heated moulds, cure timers and set
   times, steam, a sticky note on press 4, trays of moulded oil seals).
   rubberlab: the rubber lab (a rheometer drawing its cure curve, a Shore A hardness tester with its readout, the spec card,
   a cracked oil seal, the paper result slip, a wall screen for the customer return and, with Synax, the trace).
   People come from the earlier rigs, plus a QA chemist, a mixing operator and a press operator. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    // QA chemist (lab coat, safety glasses)
    chem: { ...A.CAST.qi, skin: "#c58c5c", skinD: "#ad7548", hair: "#1c1412", style: "pony", brow: "#1c1412" },
    // mixing operator (overalls darkened by carbon black)
    mixo: { skin: "#9a6440", skinD: "#845433", hair: "#111111", style: "none", brow: "#111111", shirt: "#3f3f46", sleeve: "#3f3f46", pants: "#27272a", hat: "#f97316", safety: 1, gloves: "#18181b", stripes: 1 },
    // press operator (heat gloves)
    pop: { skin: "#d9a073", skinD: "#c48a5c", hair: "#111111", style: "short", brow: "#111111", shirt: "#1e3a5f", sleeve: "#1e3a5f", pants: "#1e3a5f", hat: "#facc15", safety: 1, gloves: "#b45309", stripes: 1 },
  });
  const seal = (x, y, r, k = "") => `<g transform="translate(${x},${y})"${k}><circle r="${r}" fill="none" stroke="#1c1917" stroke-width="${(r * 0.42).toFixed(1)}"/><circle r="${(r * 0.62).toFixed(1)}" fill="none" stroke="#44403c" stroke-width="${(r * 0.08).toFixed(1)}"/><circle r="${(r * 1.18).toFixed(1)}" fill="none" stroke="#57534e" stroke-width="${(r * 0.06).toFixed(1)}"/></g>`;

  /* ---------- the compound mixing room ---------- */
  const drum = (x, y, c, label) => `<g transform="translate(${x},${y})"><rect x="-62" y="-170" width="124" height="170" rx="10" fill="${c}"/><rect x="-62" y="-130" width="124" height="6" fill="rgba(0,0,0,.25)"/><rect x="-62" y="-50" width="124" height="6" fill="rgba(0,0,0,.25)"/><ellipse cy="-170" rx="62" ry="12" fill="rgba(255,255,255,.18)"/><rect x="-52" y="-112" width="104" height="50" rx="4" fill="#f8fafc"/><text y="-80" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a" ${F}>${label}</text></g>`;
  A.sets.mixroom = {
    bg: () => `<defs><linearGradient id="mWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f2a"/><stop offset="1" stop-color="#454b42"/></linearGradient><linearGradient id="mFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a44"/><stop offset="1" stop-color="#26261f"/></linearGradient><linearGradient id="mSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#334155"/><stop offset=".5" stop-color="#64748b"/><stop offset="1" stop-color="#1e293b"/></linearGradient><linearGradient id="mRollG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbd5e1"/><stop offset=".5" stop-color="#f1f5f9"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#mWall)"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${-300 + i * 300}" y="-200" width="10" height="1020" fill="#1f231f" opacity=".6"/>`).join("")}
      <rect x="-400" y="150" width="2720" height="12" fill="#1f2937"/>${[360, 1000, 1640].map((x) => `<g transform="translate(${x},162)"><rect x="-80" y="0" width="160" height="12" rx="4" fill="#e2e8f0"/><ellipse cy="30" rx="170" ry="46" fill="#fef9c3" opacity=".08"/></g>`).join("")}
      <rect x="640" y="200" width="520" height="66" rx="8" fill="#b45309"/><text x="900" y="244" text-anchor="middle" font-size="28" font-weight="800" fill="#fff7ed" ${F} letter-spacing="5">COMPOUND MIXING</text>
      <g id="mReg" transform="translate(1190,300)"><circle cx="60" cy="-8" r="6" fill="#64748b"/><rect x="0" y="0" width="120" height="160" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="3"/><text x="60" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e" ${F}>MIXING REG.</text>${[0, 1, 2, 3].map((r) => `<path d="M14,${54 + r * 24} L${70 + (r % 2) * 26},${54 + r * 24}" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>`).join("")}</g>
      ${[0, 1, 2].map((r) => `<g transform="translate(${1640 + r * 92},640)">${[0, 1, 2].map((s) => `<rect x="-42" y="${-40 - s * 34}" width="84" height="34" rx="5" fill="${["#78350f", "#92400e", "#7c2d12"][(r + s) % 3]}" stroke="#451a03" stroke-width="2"/>`).join("")}</g>`).join("")}
      <text x="1732" y="476" text-anchor="middle" font-size="16" font-weight="800" fill="#fde68a" ${F}>NBR POLYMER</text>
      ${drum(1600, 820, "#1e3a8a", "CARBON BLACK")}${drum(1750, 820, "#c2410c", "ACCELERATOR")}${drum(1900, 820, "#4d7c0f", "SULPHUR")}${drum(2050, 820, "#64748b", "ZINC OXIDE")}
      <rect x="-400" y="820" width="2720" height="540" fill="url(#mFloor)"/><rect x="-400" y="960" width="2720" height="10" fill="#eab308" opacity=".5"/>`,
    mid: () => `<g transform="translate(120,0)">
        <rect x="140" y="150" width="120" height="120" rx="8" fill="#334155"/><g id="mRam"><rect x="170" y="190" width="60" height="150" fill="url(#mRollG)"/></g>
        <path d="M60,260 L340,260 L300,360 L100,360Z" fill="#475569"/><rect x="40" y="360" width="360" height="300" rx="16" fill="url(#mSteel)"/>
        <rect x="70" y="390" width="160" height="100" rx="8" fill="#0b1220"/><text x="150" y="420" text-anchor="middle" font-size="15" font-weight="800" fill="#93c5fd" ${F}>BATCH TEMP</text><text id="mTemp" x="150" y="470" text-anchor="middle" font-size="36" font-weight="800" fill="#fbbf24" ${F}>118°C</text>
        <rect x="260" y="400" width="110" height="34" rx="6" fill="#1e293b"/><text x="315" y="424" text-anchor="middle" font-size="16" font-weight="800" fill="#e2e8f0" ${F}>MIXER 1</text>
        <circle cx="290" cy="480" r="16" fill="#22c55e"/><circle cx="340" cy="480" r="16" fill="#ef4444"/>
        <rect x="120" y="660" width="200" height="60" fill="#1e293b"/><rect id="mDoor" x="140" y="700" width="160" height="20" rx="4" fill="#64748b"/>
        <rect x="60" y="720" width="320" height="100" rx="8" fill="#334155"/></g>
      <g transform="translate(640,0)">
        <rect x="0" y="500" width="40" height="320" fill="#1e3a5f"/><rect x="480" y="500" width="40" height="320" fill="#1e3a5f"/><rect x="-10" y="480" width="540" height="40" rx="8" fill="#1e40af"/>
        <rect x="30" y="540" width="460" height="64" rx="30" fill="url(#mRollG)"/><rect x="30" y="600" width="460" height="84" rx="38" fill="url(#mRollG)"/>
        <rect x="70" y="604" width="380" height="78" rx="20" fill="#1c1917"/><g id="mBand">${[0, 1, 2, 3, 4].map((i) => `<rect x="80" y="${606 + i * 14}" width="360" height="3" rx="1" fill="#44403c"/>`).join("")}</g>
        <path d="M140,682 Q120,740 150,790 L370,790 Q400,740 380,682Z" fill="#1c1917"/>
        <rect x="40" y="790" width="440" height="30" rx="6" fill="#475569"/><text x="260" y="550" text-anchor="middle" font-size="16" font-weight="800" fill="#bfdbfe" ${F}>TWO-ROLL MILL</text>
        <rect x="490" y="560" width="70" height="90" rx="8" fill="#b91c1c"/><text x="525" y="612" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" ${F}>STOP</text></g>
      <g transform="translate(1600,700)"><rect x="0" y="0" width="230" height="130" rx="8" fill="#475569"/><rect x="0" y="0" width="280" height="16" rx="6" fill="#64748b"/>${[0, 1, 2].map((s) => `<rect x="${20 + s * 6}" y="${-30 + s * 10}" width="180" height="26" rx="4" fill="#18181b" transform="rotate(${(s - 1) * 2} 115 0)"/>`).join("")}<text x="115" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="#e2e8f0" ${F}>COMPOUND BIN</text>
        ${[0, 1, 2].map((k) => `<g transform="translate(${14 + k * 70},-62) rotate(${(k - 1) * 6})"><line x1="20" y1="0" x2="20" y2="30" stroke="#94a3b8" stroke-width="2"/><rect id="mTagB${k}" x="0" y="-34" width="64" height="36" rx="4" fill="#fef9c3" stroke="#a16207" stroke-width="2"/><text id="mTag${k}" x="32" y="-9" text-anchor="middle" font-size="18" font-weight="700" font-style="italic" fill="#1e3a8a" ${F}>L${11 + k}</text></g>`).join("")}</g>`,
    fg: () => `<g transform="translate(1180,730)"><rect x="0" y="0" width="400" height="30" rx="6" fill="#94a3b8"/><rect x="20" y="30" width="360" height="320" fill="#475569"/>
        <rect x="170" y="-20" width="200" height="20" rx="4" fill="#cbd5e1"/><rect x="270" y="-110" width="130" height="80" rx="8" fill="#0b1220" stroke="#334155" stroke-width="4"/><text id="mScale" x="335" y="-58" text-anchor="middle" font-size="30" font-weight="800" fill="#fbbf24" ${F}>1.38</text><text x="335" y="-38" text-anchor="middle" font-size="12" font-weight="700" fill="#94a3b8" ${F}>kg · SCALE 2</text>
        <path d="M10,0 L18,-56 Q50,-68 82,-56 L90,0Z" fill="#e7e5e4" stroke="#a8a29e" stroke-width="2"/><text x="50" y="-22" text-anchor="middle" font-size="13" font-weight="800" fill="#c2410c" ${F}>ACCEL</text>
        <path d="M190,-20 Q210,-46 236,-42 Q262,-46 270,-20Z" fill="#fafaf9" opacity=".9"/></g>`,
  };

  /* ---------- the press shop ---------- */
  const press = (k) => {
    const x = 120 + k * 440;
    return `<g transform="translate(${x},0)">
      <rect x="0" y="180" width="300" height="90" rx="10" fill="#1e3a5f"/><text x="150" y="236" text-anchor="middle" font-size="22" font-weight="800" fill="#e2e8f0" ${F}>PRESS ${k + 1}</text>
      <rect x="20" y="270" width="26" height="560" fill="url(#pCol)"/><rect x="254" y="270" width="26" height="560" fill="url(#pCol)"/>
      <rect x="110" y="270" width="80" height="90" fill="#334155"/>
      <g id="pPl${k}"><rect x="10" y="400" width="280" height="54" rx="6" fill="#475569"/><rect x="30" y="454" width="240" height="30" fill="#78716c"/></g>
      <rect id="pGlow${k}" x="20" y="520" width="260" height="40" rx="6" fill="#f97316" opacity=".5"/>
      <rect x="30" y="520" width="240" height="34" fill="#a8a29e"/>${[0, 1, 2, 3].map((i) => `<circle cx="${66 + i * 56}" cy="537" r="13" fill="#1c1917"/>`).join("")}
      <rect x="10" y="554" width="280" height="54" rx="6" fill="#475569"/><rect x="0" y="608" width="300" height="220" rx="10" fill="#1e3a5f"/>
      <g id="pSt${k}" opacity="0">${[[-40, 0, 70], [40, -20, 80], [120, 10, 64], [200, -10, 70], [280, 6, 56]].map(([dx, dy, r]) => `<circle cx="${dx}" cy="${480 + dy}" r="${r}" fill="url(#pSteam)"/>`).join("")}</g>
      <g transform="translate(296,380)"><rect width="96" height="170" rx="10" fill="#0f172a" stroke="#334155" stroke-width="4"/><text x="48" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#94a3b8" ${F}>CURE</text><text id="pT${k}" x="48" y="66" text-anchor="middle" font-size="28" font-weight="800" fill="#fbbf24" ${F}>4:12</text><text x="48" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#94a3b8" ${F}>SET</text><text id="pR${k}" x="48" y="128" text-anchor="middle" font-size="22" font-weight="800" fill="#e2e8f0" ${F}>5:00</text><text x="48" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b" ${F}>170°C</text></g>
      </g>`;
  };
  A.sets.pressroom = {
    bg: () => `<defs><linearGradient id="pWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2230"/><stop offset="1" stop-color="#36404f"/></linearGradient><linearGradient id="pFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#424852"/><stop offset="1" stop-color="#20242b"/></linearGradient><radialGradient id="pSteam"><stop offset="0" stop-color="#f8fafc" stop-opacity=".55"/><stop offset="1" stop-color="#f8fafc" stop-opacity="0"/></radialGradient><linearGradient id="pCol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#94a3b8"/><stop offset=".5" stop-color="#f1f5f9"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#pWall)"/>
      ${Array.from({ length: 7 }, (_, i) => `<rect x="${-200 + i * 380}" y="20" width="260" height="110" rx="4" fill="#0c1a33"/><rect x="${-200 + i * 380}" y="72" width="260" height="6" fill="#1e293b"/>`).join("")}
      <rect x="-400" y="140" width="2720" height="14" fill="#334155"/><path d="M-400,154 L2320,154" stroke="#64748b" stroke-width="4" stroke-dasharray="40 20"/>
      <rect x="-360" y="200" width="420" height="60" rx="8" fill="#0369a1"/><text x="-150" y="240" text-anchor="middle" font-size="24" font-weight="800" fill="#e0f2fe" ${F} letter-spacing="4">PRESS SHOP</text>
      <rect x="-400" y="820" width="2720" height="540" fill="url(#pFloor)"/><rect x="-400" y="950" width="2720" height="10" fill="#eab308" opacity=".5"/>
      ${[0, 1, 2, 3].map(press).join("")}
      <g id="pNote" transform="translate(1754,600) rotate(5)"><rect width="104" height="92" fill="#fde047"/><rect width="104" height="16" fill="#facc15"/><text x="52" y="64" text-anchor="middle" font-size="34" font-weight="700" font-style="italic" fill="#1e3a8a" ${F}>3:50</text></g>`,
    mid: () => ``,
    fg: () => `<g transform="translate(140,880)"><rect width="520" height="26" rx="6" fill="#64748b"/><rect x="10" y="26" width="14" height="140" fill="#475569"/><rect x="496" y="26" width="14" height="140" fill="#475569"/>
        <rect x="20" y="-40" width="480" height="40" rx="4" fill="#334155"/>${Array.from({ length: 8 }, (_, i) => seal(52 + i * 60, -20, 18)).join("")}<text x="260" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="#e2e8f0" ${F}>OIL SEALS · MOULDED</text></g>
      <g transform="translate(1180,870)"><rect width="300" height="150" rx="8" fill="#1e3a5f"/>${[0, 1, 2].map((s) => `<rect x="${20 + s * 8}" y="${-26 + s * 8}" width="250" height="24" rx="4" fill="#18181b"/>`).join("")}<text x="150" y="90" text-anchor="middle" font-size="18" font-weight="800" fill="#e2e8f0" ${F}>COMPOUND · PRESS 4</text></g>`,
  };

  /* ---------- the rubber lab ---------- */
  A.sets.rubberlab = {
    bg: () => `<defs><linearGradient id="lWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbe4ee"/><stop offset="1" stop-color="#bccada"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#lWall)"/><rect x="-400" y="820" width="2720" height="540" fill="#8496a9"/><rect x="-400" y="560" width="2720" height="10" fill="#a9b8c8"/>
      <rect x="-360" y="110" width="440" height="66" rx="8" fill="#0f766e"/><text x="-140" y="154" text-anchor="middle" font-size="28" font-weight="800" fill="#ecfeff" ${F} letter-spacing="6">RUBBER LAB</text>
      ${[0, 1].map((r) => `<rect x="-380" y="${230 + r * 130}" width="460" height="14" rx="4" fill="#94a3b8"/>${[0, 1, 2, 3, 4, 5].map((b) => `<rect x="${-360 + b * 74}" y="${170 + r * 130}" width="44" height="60" rx="8" fill="${["#bfdbfe", "#fde68a", "#e5e7eb", "#bbf7d0", "#fecaca", "#ddd6fe"][(b + r) % 6]}" stroke="#64748b" stroke-width="2"/>`).join("")}`).join("")}
      <g transform="translate(560,250)"><rect width="270" height="130" rx="10" fill="#f8fafc" stroke="#0f766e" stroke-width="5"/><text x="135" y="36" text-anchor="middle" font-size="17" font-weight="800" fill="#0f766e" ${F}>SPEC · NBR-70 SEAL</text><text x="135" y="84" text-anchor="middle" font-size="34" font-weight="800" fill="#0f2347" ${F}>70 ± 5</text><text x="135" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#475569" ${F}>Shore A</text></g>
      <g id="lSlipG" transform="translate(900,230)"><circle cx="85" cy="-8" r="7" fill="#b91c1c"/><rect id="lSlip" x="0" y="0" width="170" height="210" rx="4" fill="#fef9c3" stroke="#a16207" stroke-width="3" transform="rotate(-3 85 100)"/><text x="85" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#92400e" ${F} transform="rotate(-3 85 100)">LOT RESULT</text><text x="85" y="104" text-anchor="middle" font-size="40" font-weight="700" font-style="italic" fill="#1e3a8a" ${F} transform="rotate(-3 85 100)">OK?</text>${[0, 1].map((r) => `<path d="M24,${140 + r * 26} L${110 + r * 20},${140 + r * 26}" stroke="#a16207" stroke-width="3" stroke-linecap="round" transform="rotate(-3 85 100)"/>`).join("")}</g>
      <g transform="translate(1300,110)"><rect width="540" height="320" rx="14" fill="#0b1220" stroke="#334155" stroke-width="8"/>
        <g id="lScrA"><text x="270" y="60" text-anchor="middle" font-size="22" font-weight="800" fill="#fca5a5" ${F}>CUSTOMER RETURN</text><text x="270" y="150" text-anchor="middle" font-size="64" font-weight="800" fill="#f87171" ${F}>8,000</text><text x="270" y="196" text-anchor="middle" font-size="22" font-weight="700" fill="#fecaca" ${F}>oil seals · cracking at fitment</text><text x="270" y="262" text-anchor="middle" font-size="22" font-weight="800" fill="#fbbf24" ${F}>Which batch? Unknown</text></g>
        <g id="lScrB" opacity="0"><text x="270" y="56" text-anchor="middle" font-size="22" font-weight="800" fill="#93c5fd" ${F}>SYNAX · RUBBER TRACEABILITY</text>
          ${[["Oil seal", "Batch 0412"], ["Mix lot", "12 · rejected"], ["Accelerator lot", "A-207"]].map(([a, b], i) => `<rect x="40" y="${84 + i * 62}" width="460" height="48" rx="10" fill="#132036" stroke="#1e3a8a" stroke-width="2"/><text x="62" y="${116 + i * 62}" font-size="21" font-weight="700" fill="#cbd5e1" ${F}>${a}</text><text x="478" y="${116 + i * 62}" text-anchor="end" font-size="21" font-weight="800" fill="${i === 1 ? "#fca5a5" : "#e2e8f0"}" ${F}>${b}</text>`).join("")}
          <text x="270" y="292" text-anchor="middle" font-size="24" font-weight="800" fill="#4ade80" ${F}>600 seals · located</text></g></g>`,
    mid: () => `<rect x="100" y="700" width="1180" height="30" rx="6" fill="#e2e8f0"/><rect x="120" y="730" width="1140" height="300" fill="#64748b"/><rect x="120" y="730" width="1140" height="14" fill="rgba(0,0,0,.18)"/>
      <g transform="translate(180,470)"><rect width="320" height="230" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="4"/><rect x="20" y="20" width="180" height="120" rx="8" fill="#0b1220"/><path d="M30,124 L190,124 M30,124 L30,34" stroke="#334155" stroke-width="2"/>
        <path id="lCurve" d="M32,122 C60,121 70,118 82,104 C96,82 112,52 140,44 C160,40 176,40 196,40" fill="none" stroke="#22d3ee" stroke-width="4" stroke-dasharray="260" stroke-dashoffset="260"/>
        <text x="110" y="168" text-anchor="middle" font-size="15" font-weight="800" fill="#0f766e" ${F}>RHEOMETER</text><text x="110" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b" ${F}>cure curve · 170°C</text>
        <rect x="220" y="40" width="80" height="140" rx="8" fill="#cbd5e1"/><rect x="232" y="96" width="56" height="20" rx="4" fill="#475569"/><circle cx="260" cy="60" r="10" fill="#22c55e"/></g>
      <g transform="translate(620,380)"><rect x="40" y="0" width="24" height="320" fill="#94a3b8"/><rect x="-10" y="300" width="200" height="20" rx="6" fill="#475569"/>
        <rect x="70" y="282" width="60" height="18" rx="4" fill="#1c1917"/>
        <g id="lFoot"><rect x="4" y="100" width="172" height="124" rx="12" fill="#0f766e"/><text x="90" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#ccfbf1" ${F}>SHORE A</text><rect x="16" y="134" width="148" height="76" rx="6" fill="#0b1220"/><text id="lHard" x="90" y="190" text-anchor="middle" font-size="50" font-weight="800" fill="#f87171" ${F}>78</text><rect x="80" y="224" width="20" height="40" fill="#64748b"/></g></g>
      <g id="lSeal" transform="translate(1000,620)">${seal(0, 0, 58)}<path d="M-8,-82 L4,-60 L-6,-46 L6,-30" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/><path d="M50,30 L66,42 L58,52" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/></g>
      <g transform="translate(1110,690)">${[0, 1, 2].map((i) => seal(i * 46, 0, 16)).join("")}</g>`,
    fg: () => "",
  };
})();
