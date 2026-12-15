/* HRMS film ("The Payday Shift"): the cast and two sets, added to the rig and sets of films 2 and 3 (art.js, art3.js).
   gate: the plant gate and time office at dawn, with a digital clock, the shift board, a notice board where the paper
   overtime slips are pinned, the hand-signed gate register and (with Synax) a biometric punch device.
   hroffice: the HR desk, built from the film 2 office. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    // Production Head (the lead)
    ph: { ...A.CAST.pm },
    // Shift Supervisor (art.js "sup", with a different shirt so he reads as a supervisor at the gate)
    sv: { skin: "#b9764a", skinD: "#a3643c", hair: "#16110f", style: "none", brow: "#16110f", shirt: "#f1f5f9", sleeve: "#f1f5f9", collar: "#ffffff", pants: "#334155", hat: "#facc15", vest: "#475569", badge: 1 },
    // HR Executive
    hr: { skin: "#d39a6a", skinD: "#bd8455", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#be185d", sleeve: "#be185d", collar: "#9d174d", pants: "#1e293b", badge: 1 },
    // Payroll Executive
    pay: { skin: "#b97f52", skinD: "#a16b41", hair: "#231815", style: "bun", brow: "#231815", shirt: "#f8fafc", sleeve: "#334155", collar: "#ffffff", pants: "#1e293b", coat: "#334155", glasses: 1, badge: 1 },
    // more operators for the crowd
    w3: { skin: "#a86f46", skinD: "#925d38", hair: "#111", style: "none", shirt: "#1e3a5f", sleeve: "#1e3a5f", pants: "#1e3a5f", hat: "#2563eb", safety: 1, gloves: "#334155", stripes: 1 },
    w4: { skin: "#d9a073", skinD: "#c48a5c", hair: "#111", style: "none", shirt: "#475569", sleeve: "#475569", pants: "#475569", hat: "#f97316", safety: 1, gloves: "#334155", stripes: 1 },
  });
  A.FRONT.payslip = `<g transform="translate(0,-222) rotate(4)"><rect x="-56" y="-72" width="112" height="146" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><text x="-44" y="-48" font-size="16" font-weight="800" fill="#1e3a8a" ${F}>PAYSLIP</text><path d="M-44,-30 L44,-30 M-44,-14 L30,-14 M-44,2 L40,2" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><text x="-44" y="44" font-size="22" font-weight="800" fill="#15803d" ${F}>OT ✓</text></g>`;

  /* ---------- the plant gate and time office ---------- */
  A.sets.gate = {
    bg: () => `<defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4a7e"/><stop offset=".55" stop-color="#e59a7a"/><stop offset="1" stop-color="#fcd9a0"/></linearGradient>
      <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2c46"/><stop offset="1" stop-color="#324766"/></linearGradient>
      <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5a72"/><stop offset="1" stop-color="#232f43"/></linearGradient>
      <radialGradient id="gLamp"><stop offset="0" stop-color="#fef9c3" stop-opacity=".35"/><stop offset="1" stop-color="#fef9c3" stop-opacity="0"/></radialGradient>
      <radialGradient id="gSun"><stop offset="0" stop-color="#fff7d6" stop-opacity=".95"/><stop offset=".4" stop-color="#fde68a" stop-opacity=".5"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>
      <clipPath id="gOpen"><rect x="1180" y="170" width="620" height="620"/></clipPath></defs>
      <rect x="-400" y="-200" width="2720" height="1000" fill="url(#gWall)"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${-260 + i * 330}" y="-200" width="24" height="1000" fill="#3a4d6d"/>`).join("")}
      <rect x="-400" y="90" width="2720" height="26" fill="#3a4d6d"/>
      <g clip-path="url(#gOpen)"><rect x="1180" y="170" width="620" height="620" fill="url(#gSky)"/>
        <circle cx="1640" cy="560" r="200" fill="url(#gSun)"/>
        <path d="M1180,600 L1260,600 L1260,470 L1420,470 L1420,420 L1450,420 L1450,330 L1480,330 L1480,470 L1600,470 L1600,520 L1800,520 L1800,640 L1180,640Z" fill="#3b3557"/>
        ${[0, 1, 2, 3, 4].map((i) => `<rect x="${1280 + i * 58}" y="500" width="34" height="22" rx="3" fill="#fde68a" opacity=".55"/>`).join("")}
        <rect x="1180" y="630" width="620" height="170" fill="#3d4654"/><path d="M1180,710 L1800,710" stroke="#f8fafc" stroke-width="5" stroke-dasharray="40 30" opacity=".5"/></g>
      <rect x="1164" y="150" width="16" height="650" fill="#facc15"/><rect x="1800" y="150" width="16" height="650" fill="#facc15"/><rect x="1164" y="140" width="652" height="32" rx="4" fill="#64748b"/><text x="1490" y="164" text-anchor="middle" font-size="22" font-weight="800" fill="#f8fafc" ${F} letter-spacing="6">PLANT GATE 1</text>
      <g id="gBarrier"><rect x="1190" y="700" width="40" height="100" rx="6" fill="#475569"/><g id="gBoom" transform="translate(1210,712)"><rect x="0" y="-9" width="580" height="18" rx="9" fill="#f8fafc"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${30 + i * 80}" y="-9" width="40" height="18" fill="#dc2626"/>`).join("")}</g></g>
      <rect x="120" y="96" width="420" height="56" rx="8" fill="#1e3a8a"/><text x="330" y="134" text-anchor="middle" font-size="28" font-weight="800" fill="#e2e8f0" ${F} letter-spacing="6">TIME OFFICE</text>
      <g transform="translate(150,190)"><rect width="220" height="104" rx="12" fill="#0b1220" stroke="#475569" stroke-width="5"/><text id="gClock" x="110" y="74" text-anchor="middle" font-size="62" font-weight="800" fill="#f87171" ${F}>06:50</text></g>
      <g id="gBoard"><rect x="560" y="170" width="520" height="250" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="6"/><text x="590" y="218" font-size="28" font-weight="800" fill="#0f2347" ${F}>MORNING SHIFT</text>
        <rect x="590" y="238" width="460" height="4" fill="#cbd5e1"/><text x="590" y="286" font-size="26" font-weight="700" fill="#334155" ${F}>Line 2 starts</text><text x="1050" y="286" text-anchor="end" font-size="26" font-weight="800" fill="#0f2347" ${F}>07:00</text>
        <text x="590" y="340" font-size="26" font-weight="700" fill="#334155" ${F}>Operators</text><text x="1050" y="340" text-anchor="end" font-size="26" font-weight="800" fill="#0f2347" ${F}>48</text>
        <text x="590" y="392" font-size="26" font-weight="700" fill="#334155" ${F}>Status</text><text id="gStatus" x="1050" y="392" text-anchor="end" font-size="28" font-weight="800" fill="#b91c1c" ${F}>WAITING</text></g>
      <g id="gNotice"><rect x="120" y="340" width="400" height="300" rx="8" fill="#b08455" stroke="#7c5a3a" stroke-width="8"/><text x="320" y="378" text-anchor="middle" font-size="20" font-weight="800" fill="#3f2a17" ${F} letter-spacing="4">NOTICES</text>
        <rect x="146" y="396" width="110" height="140" rx="3" fill="#f8fafc" transform="rotate(-4 200 466)"/><rect x="380" y="404" width="112" height="120" rx="3" fill="#f1f5f9" transform="rotate(3 436 464)"/><rect x="270" y="520" width="120" height="96" rx="3" fill="#e2e8f0" transform="rotate(-2 330 568)"/>
        ${[[230, 430, -8], [300, 470, 6], [196, 556, 4], [420, 548, -6]].map(([x, y, r], k) => `<g id="gSlip${k}" transform="translate(${x},${y}) rotate(${r})"><rect x="-46" y="-30" width="92" height="60" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text y="-6" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e" ${F}>OT SLIP</text><text y="18" text-anchor="middle" font-size="19" font-weight="800" fill="#1e3a8a" ${F} font-style="italic">4 h</text><circle cy="-30" r="6" fill="#dc2626"/></g>`).join("")}</g>
      <g id="gBio" opacity="0"><rect x="960" y="450" width="120" height="170" rx="16" fill="#0f172a" stroke="#334155" stroke-width="5"/><rect x="976" y="468" width="88" height="62" rx="6" fill="#0b3b2e"/><text id="gBioT" x="1020" y="508" text-anchor="middle" font-size="22" font-weight="800" fill="#4ade80" ${F}>✓</text>
        <circle cx="1020" cy="576" r="26" fill="#1e293b" stroke="#22c55e" stroke-width="4"/><path d="M1008,572 Q1020,556 1032,572 M1003,582 Q1020,560 1037,582 M1012,588 Q1020,574 1028,588" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
        <circle id="gBioG" cx="1020" cy="535" r="150" fill="url(#gLamp)" opacity="0"/></g>
      ${[860, 1490].map((x) => `<g transform="translate(${x},90)"><path d="M-40,34 Q-34,0 0,0 Q34,0 40,34Z" fill="#334155"/><ellipse cy="34" rx="34" ry="7" fill="#fef9c3"/><ellipse cy="60" rx="150" ry="60" fill="url(#gLamp)"/></g>`).join("")}
      <rect x="-400" y="790" width="2720" height="560" fill="url(#gFloor)"/><path d="M-400,800 L2320,800" stroke="#facc15" stroke-width="10" opacity=".45"/>
      ${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${960 + (i - 2) * 120}" y1="792" x2="${960 + (i - 2) * 460}" y2="1350" stroke="rgba(255,255,255,.05)" stroke-width="2"/>`).join("")}`,
    // the register table; the crowd stands behind it
    mid: () => `<g id="gTable"><rect x="520" y="790" width="520" height="26" rx="6" fill="#a57c52"/><rect x="540" y="816" width="480" height="150" fill="#7c5a3a"/><rect x="540" y="816" width="480" height="12" fill="rgba(0,0,0,.2)"/>
      <g id="gReg"><rect x="640" y="770" width="240" height="26" rx="4" fill="#7c2d12"/><rect x="646" y="762" width="112" height="24" rx="2" fill="#fef9c3"/><rect x="762" y="762" width="112" height="24" rx="2" fill="#fef9c3"/>
       <path d="M656,770 L740,770 M656,778 L720,778 M772,770 L860,770" stroke="#a16207" stroke-width="2.5" stroke-linecap="round"/>
       <path id="gTk0" d="M790,782 L798,788 L812,772" fill="none" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round" opacity="0"/><path id="gTk1" d="M820,782 L828,788 L842,772" fill="none" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round" opacity="0"/></g>
      <text x="935" y="900" text-anchor="middle" font-size="20" font-weight="800" fill="#e7c79b" ${F} letter-spacing="3" opacity=".8">REGISTER</text></g>`,
    fg: () => `<g transform="translate(1860,820)"><rect width="34" height="190" rx="12" fill="#facc15"/><rect y="46" width="34" height="26" fill="#1e293b"/><rect y="110" width="34" height="26" fill="#1e293b"/></g>`,
  };

  /* ---------- the HR desk ---------- */
  const OFFICE = A.sets.office;
  A.sets.hroffice = {
    bg: () => `${OFFICE.bg()}<rect x="700" y="300" width="520" height="70" rx="10" fill="#1e3a8a"/><text x="960" y="347" text-anchor="middle" font-size="32" font-weight="800" fill="#e2e8f0" ${F} letter-spacing="6">HUMAN RESOURCES</text>`,
    mid: OFFICE.mid,
    fg: () => `<rect x="300" y="640" width="1320" height="36" rx="8" fill="#a57c52"/><rect x="320" y="676" width="1280" height="330" fill="#7c5a3a"/><rect x="320" y="676" width="1280" height="16" fill="rgba(0,0,0,.18)"/>
      <g transform="translate(420,600)"><rect width="190" height="44" rx="4" fill="#7c2d12"/><rect x="8" y="6" width="84" height="32" rx="2" fill="#fef9c3"/><rect x="98" y="6" width="84" height="32" rx="2" fill="#fef9c3"/><path d="M16,16 L84,16 M16,26 L70,26 M106,16 L172,16 M106,26 L150,26" stroke="#a16207" stroke-width="3" stroke-linecap="round"/></g>
      <g transform="translate(1200,604) rotate(4)"><rect width="190" height="40" rx="4" fill="#f8fafc"/><rect x="10" y="10" width="120" height="8" rx="3" fill="#94a3b8"/><rect x="10" y="24" width="150" height="6" rx="3" fill="#cbd5e1"/></g>
      <g transform="translate(1420,560)"><rect width="150" height="84" rx="8" fill="#1e293b"/><rect x="8" y="8" width="134" height="60" rx="4" fill="#334155"/><rect x="18" y="20" width="70" height="8" rx="3" fill="#94a3b8"/><rect x="18" y="36" width="100" height="6" rx="3" fill="#64748b"/></g>`,
  };
})();
