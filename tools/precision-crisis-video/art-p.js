/* Precision film ("Every Piece Counts"): a job-work machine shop of its own, so it does not look like the other films.
   vmc: a VMC cell (two vertical machining centres behind, the hero VMC-3 in front with its spindle, fixture and forging,
   the pendant, an andon tower, a chip conveyor, a tool trolley and an overhead crane rail). cmm: a metrology lab with a
   bridge CMM (granite table, moving bridge, ram and ruby probe), a report screen and the red reject bin. inward: the job-work
   inward bay (racks of customer forging bins, a roller shutter, a platform scale). jwoffice: the job-work and accounts desk.
   New cast: job-work coordinator, VMC setter-operator, CMM inspector, inward store keeper. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    jw: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#0e7490", sleeve: "#0e7490", collar: "#155e75", pants: "#1e293b", glasses: 1, badge: 1 },
    setter: { skin: "#b9764a", skinD: "#a3643c", hair: "#111", style: "none", brow: "#111", shirt: "#0f766e", sleeve: "#0f766e", pants: "#0f766e", hat: "#0ea5e9", safety: 1, gloves: "#1e293b", stripes: 1 },
    insp: { skin: "#d9a073", skinD: "#c48a5c", hair: "#231815", style: "bun", brow: "#231815", shirt: "#cbd5e1", sleeve: "#f8fafc", pants: "#334155", coat: "#f8fafc", gloves: "#60a5fa", glasses: 1, badge: 1 },
    keeper: { skin: "#a86f46", skinD: "#925d38", hair: "#111", style: "none", brow: "#111", shirt: "#334155", sleeve: "#334155", pants: "#1e293b", hat: "#facc15", vest: "#16a34a", badge: 1 },
  });

  /* ---------- the VMC cell ---------- */
  const smallVmc = (x, label) => `<g transform="translate(${x},420)"><rect width="330" height="340" rx="14" fill="#cfd8e3"/><rect width="330" height="44" rx="14" fill="#155e75"/><text x="18" y="30" font-size="19" font-weight="800" fill="#e0f2fe" ${F}>${label}</text>
      <rect x="30" y="70" width="190" height="200" rx="8" fill="#0b1220"/><rect x="95" y="80" width="60" height="70" rx="6" fill="#334155"/><rect x="115" y="150" width="20" height="40" fill="#64748b"/><rect x="50" y="225" width="150" height="20" rx="4" fill="#475569"/>
      <rect x="240" y="80" width="70" height="110" rx="8" fill="#1e293b"/><rect x="250" y="92" width="50" height="34" rx="3" fill="#0e7490"/><rect x="0" y="300" width="330" height="40" fill="#94a3b8"/></g>`;
  A.sets.vmc = {
    bg: () => `<defs><linearGradient id="vWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18283a"/><stop offset="1" stop-color="#2c3f54"/></linearGradient>
       <linearGradient id="vFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a5e"/><stop offset="1" stop-color="#1d2838"/></linearGradient>
       <linearGradient id="vWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb3d9"/><stop offset="1" stop-color="#c8dbef"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="980" fill="url(#vWall)"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${-200 + i * 280}" y="60" width="220" height="130" rx="4" fill="url(#vWin)" opacity=".85"/><path d="M${-200 + i * 280 + 110},60 L${-200 + i * 280 + 110},190" stroke="#1e2d45" stroke-width="6"/>`).join("")}
      <rect x="-400" y="238" width="2720" height="22" fill="#eab308"/><rect x="-400" y="258" width="2720" height="6" fill="#a16207"/>
      <g transform="translate(1560,262)"><rect x="-30" y="0" width="60" height="34" rx="4" fill="#475569"/><line x1="0" y1="34" x2="0" y2="120" stroke="#64748b" stroke-width="3"/><path d="M-10,120 Q-12,146 4,146 Q16,146 14,132" fill="none" stroke="#94a3b8" stroke-width="6"/></g>
      ${[0, 1, 2].map((i) => `<rect x="-400" y="${300 + i * 14}" width="2720" height="5" fill="#3b4d66"/>`).join("")}
      <rect x="120" y="330" width="360" height="56" rx="8" fill="#0f766e"/><text x="300" y="368" text-anchor="middle" font-size="26" font-weight="800" fill="#ccfbf1" ${F} letter-spacing="6">VMC CELL 2</text>
      <rect x="-400" y="760" width="2720" height="600" fill="url(#vFloor)"/><rect x="-400" y="900" width="2720" height="10" fill="#eab308" opacity=".55"/>
      ${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${960 + (i - 2) * 110}" y1="762" x2="${960 + (i - 2) * 440}" y2="1350" stroke="rgba(255,255,255,.05)" stroke-width="2"/>`).join("")}`,
    mid: () => `${smallVmc(60, "VMC-1")}${smallVmc(440, "VMC-2")}
      <g transform="translate(830,640)"><rect width="180" height="220" rx="8" fill="#334155"/><rect x="10" y="20" width="160" height="10" fill="#64748b"/><rect x="10" y="100" width="160" height="10" fill="#64748b"/><rect x="10" y="180" width="160" height="10" fill="#64748b"/>
       ${[0, 1].map((r) => [0, 1, 2, 3, 4].map((c) => `<path d="M${22 + c * 31},${92 + r * 80} L${36 + c * 31},${92 + r * 80} L${33 + c * 31},${58 + r * 80} L${25 + c * 31},${58 + r * 80}Z" fill="#94a3b8"/><rect x="${24 + c * 31}" y="${46 + r * 80}" width="10" height="14" fill="#cbd5e1"/>`).join("")).join("")}
       <circle cx="30" cy="232" r="12" fill="#0b1220"/><circle cx="150" cy="232" r="12" fill="#0b1220"/><text x="90" y="16" text-anchor="middle" font-size="13" font-weight="800" fill="#cbd5e1" ${F}>TOOLS</text></g>`,
    fg: () => `<g id="vMach"><rect x="1130" y="250" width="740" height="660" rx="22" fill="#e7ecf2"/><rect x="1130" y="250" width="740" height="56" rx="22" fill="#155e75"/>
      <text x="1160" y="288" font-size="22" font-weight="800" fill="#e0f2fe" ${F} letter-spacing="2">VMC-3 · VERTICAL MACHINING CENTRE</text>
      <rect x="1200" y="330" width="440" height="400" rx="16" fill="#94a3b8"/>
      <clipPath id="vWinC"><rect x="1218" y="348" width="404" height="364" rx="10"/></clipPath>
      <g clip-path="url(#vWinC)"><rect x="1218" y="348" width="404" height="364" fill="#0b1220"/>
       <rect x="1218" y="348" width="404" height="364" fill="#e0f2fe" opacity=".06"/>
       <g id="vHead"><rect x="1360" y="330" width="130" height="120" rx="8" fill="#475569"/><rect x="1385" y="450" width="80" height="40" rx="6" fill="#64748b"/>
        <g id="vSpin"><rect x="1405" y="490" width="40" height="34" fill="#94a3b8"/>${[0, 1, 2, 3].map((k) => `<rect id="vSp${k}" x="${1407 + k * 10}" y="490" width="4" height="34" fill="#475569"/>`).join("")}</g>
        <path d="M1418,524 L1432,524 L1428,580 L1422,580Z" fill="#cbd5e1"/><path d="M1422,580 L1428,580 L1425,592Z" fill="#fde047"/></g>
       <g id="vCool"><path d="M1520,470 Q1490,520 1440,570" stroke="#7dd3fc" stroke-width="6" fill="none" stroke-dasharray="10 8" opacity=".6"/></g>
       <g id="vTable"><rect x="1250" y="620" width="340" height="30" rx="4" fill="#64748b"/><rect x="1250" y="650" width="340" height="62" fill="#334155"/>
        <rect x="1340" y="580" width="160" height="40" rx="4" fill="#1e293b"/><rect id="vPart" x="1370" y="592" width="100" height="30" rx="5" fill="#b45309"/><rect x="1380" y="592" width="80" height="6" fill="#d97706"/></g>
       <g id="vChips">${Array.from({ length: 10 }, (_, i) => `<path id="vCh${i}" d="M0,0 q4,-3 8,0" stroke="#cbd5e1" stroke-width="2" fill="none" opacity="0"/>`).join("")}</g>
       <linearGradient id="vGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93c5fd" stop-opacity=".45"/><stop offset=".5" stop-color="#93c5fd" stop-opacity="0"/></linearGradient>
       <rect x="1218" y="348" width="404" height="364" fill="url(#vGlass)" opacity=".35"/></g>
      <rect x="1418" y="330" width="4" height="400" fill="#64748b"/>
      <g transform="translate(1670,360)"><rect width="170" height="290" rx="14" fill="#1e293b"/><rect x="14" y="14" width="142" height="104" rx="6" fill="#0b1220"/><g id="vScreen"></g>
       ${Array.from({ length: 9 }, (_, i) => `<rect x="${16 + (i % 3) * 48}" y="${134 + Math.floor(i / 3) * 34}" width="40" height="26" rx="4" fill="#475569"/>`).join("")}
       <circle cx="130" cy="258" r="18" fill="#dc2626"/><rect x="20" y="246" width="70" height="22" rx="4" fill="#facc15"/><text x="55" y="262" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b" ${F}>CYCLE</text></g>
      <rect x="1854" y="110" width="12" height="140" fill="#64748b"/>
      <g><rect x="1840" y="40" width="40" height="30" rx="6" fill="#7f1d1d"/><rect id="vTR" x="1840" y="40" width="40" height="30" rx="6" fill="#ef4444" opacity="0"/><rect x="1840" y="72" width="40" height="30" rx="6" fill="#713f12"/><rect id="vTA" x="1840" y="72" width="40" height="30" rx="6" fill="#facc15" opacity="0"/><rect x="1840" y="104" width="40" height="30" rx="6" fill="#14532d"/><rect id="vTG" x="1840" y="104" width="40" height="30" rx="6" fill="#22c55e" opacity="0"/></g>
      <rect x="1130" y="860" width="740" height="50" rx="8" fill="#0f4c5c"/><rect x="1150" y="880" width="700" height="34" rx="6" fill="#334155"/>
      ${Array.from({ length: 18 }, (_, i) => `<path d="M${1170 + i * 38},${890 + (i % 3) * 6} q6,-5 12,0 q6,5 12,0" stroke="#cbd5e1" stroke-width="2.5" fill="none" opacity=".8"/>`).join("")}
      <text x="1500" y="944" text-anchor="middle" font-size="14" font-weight="700" fill="#94a3b8" ${F}>CHIP CONVEYOR</text></g>`,
  };

  /* ---------- the metrology lab ---------- */
  A.sets.cmm = {
    bg: () => `<defs><linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbe7f2"/><stop offset="1" stop-color="#c2d3e5"/></linearGradient><linearGradient id="cSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5f9"/><stop offset=".45" stop-color="#94a3b8"/><stop offset=".55" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="960" fill="url(#cWall)"/><rect x="-400" y="760" width="2720" height="600" fill="#aebdcf"/>
      ${[-300, 300, 900, 1500, 2100].map((x) => `<rect x="${x}" y="-200" width="10" height="960" fill="#94a3b8" opacity=".5"/>`).join("")}
      <rect x="-400" y="96" width="2720" height="8" fill="#94a3b8" opacity=".5"/>
      <rect x="120" y="120" width="500" height="62" rx="8" fill="#1e3a8a"/><text x="370" y="161" text-anchor="middle" font-size="26" font-weight="800" fill="#e0f2fe" ${F} letter-spacing="5">METROLOGY LAB</text>
      <g transform="translate(1520,140)"><rect width="270" height="110" rx="12" fill="#0b1220" stroke="#475569" stroke-width="5"/><text x="135" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="#94a3b8" ${F}>ROOM TEMPERATURE</text><text id="cTemp" x="135" y="88" text-anchor="middle" font-size="44" font-weight="800" fill="#4ade80" ${F}>20.1 °C</text></g>
      <g transform="translate(80,320)"><rect width="320" height="420" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="4"/>${[0, 1, 2].map((r) => `<rect x="14" y="${30 + r * 130}" width="292" height="10" fill="#94a3b8"/>${[0, 1, 2, 3].map((c) => `<rect x="${24 + c * 72}" y="${70 + r * 130}" width="56" height="34" rx="4" fill="${["#1e3a8a", "#0f766e", "#475569", "#b45309"][(r + c) % 4]}" opacity=".8"/>`).join("")}`).join("")}<text x="160" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="#334155" ${F}>GAUGES</text></g>`,
    mid: () => `<rect x="560" y="710" width="40" height="150" fill="#334155"/><rect x="1380" y="710" width="40" height="150" fill="#334155"/><rect x="560" y="820" width="860" height="24" fill="#475569"/>
      <rect x="520" y="636" width="940" height="78" rx="6" fill="#2b2f36"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${540 + ((i * 97) % 900)}" cy="${650 + ((i * 37) % 54)}" r="2" fill="#4b5563"/>`).join("")}
      <rect x="520" y="630" width="940" height="10" rx="4" fill="#3f4652"/>
      <g transform="translate(860,580)"><rect width="200" height="18" rx="3" fill="#64748b"/><rect id="cPart" x="40" y="-36" width="120" height="40" rx="6" fill="url(#cSteel)"/><circle cx="100" cy="-16" r="10" fill="#334155"/></g>
      <g id="cBridge"><rect x="600" y="360" width="50" height="276" rx="6" fill="#e2e8f0"/><rect x="1330" y="360" width="50" height="276" rx="6" fill="#e2e8f0"/><rect x="580" y="320" width="820" height="56" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/><text x="990" y="356" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a" ${F} letter-spacing="6">CMM</text>
       <g id="cCar"><rect x="-50" y="-10" width="100" height="90" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/><g id="cRam"><rect x="-16" y="80" width="32" height="150" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/><rect x="-6" y="230" width="12" height="40" fill="#64748b"/><circle id="cProbe" cx="0" cy="276" r="9" fill="#dc2626"/></g></g></g>`,
    fg: () => `<g transform="translate(1480,640)"><rect width="420" height="36" rx="8" fill="#94a3b8"/><rect x="20" y="36" width="380" height="260" fill="#64748b"/>
       <rect x="60" y="-200" width="300" height="190" rx="10" fill="#0f172a"/><rect x="74" y="-186" width="272" height="150" rx="4" fill="#0b1220"/><g id="cRep"></g><rect x="190" y="-10" width="40" height="12" fill="#334155"/></g>
      <g id="cRed" transform="translate(1100,760)"><path d="M0,0 L180,0 L166,96 L14,96Z" fill="#dc2626"/><rect x="-6" y="-10" width="192" height="16" rx="4" fill="#b91c1c"/><text x="90" y="62" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" ${F}>REJECT</text>
       ${[0, 1, 2, 3].map((i) => `<rect x="${24 + i * 36}" y="-26" width="30" height="20" rx="3" fill="#b45309"/>`).join("")}<g id="cRedTag" opacity="0"><rect x="40" y="-80" width="110" height="40" rx="6" fill="#f8fafc" stroke="#15803d" stroke-width="3"/><text x="95" y="-54" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d" ${F}>NCR · 70</text></g></g>`,
  };

  /* ---------- the job-work inward bay ---------- */
  const bin = (x, y, k) => `<g transform="translate(${x},${y})"><path d="M0,0 L120,0 L112,74 L8,74Z" fill="#ea580c"/><rect x="-4" y="-8" width="128" height="12" rx="4" fill="#c2410c"/>${[0, 1, 2].map((i) => `<rect x="${14 + i * 32}" y="-22" width="28" height="16" rx="3" fill="#78716c"/>`).join("")}<rect x="22" y="22" width="76" height="34" rx="3" fill="#f8fafc"/><text id="iT${k}" x="60" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#334155" ${F}>CUST A</text></g>`;
  A.sets.inward = {
    bg: () => `<defs><linearGradient id="iWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232f3e"/><stop offset="1" stop-color="#36475c"/></linearGradient><linearGradient id="iDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5d9a8"/><stop offset="1" stop-color="#e9b77a"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="960" fill="url(#iWall)"/><rect x="-400" y="760" width="2720" height="600" fill="#2d3a4c"/>
      <rect x="1240" y="220" width="560" height="540" fill="url(#iDay)"/>${Array.from({ length: 10 }, (_, i) => `<rect x="1240" y="${220 + i * 22}" width="560" height="14" fill="#94a3b8" opacity=".85"/>`).join("")}
      <rect x="1226" y="200" width="588" height="26" rx="4" fill="#64748b"/><rect x="1226" y="200" width="14" height="560" fill="#facc15"/><rect x="1800" y="200" width="14" height="560" fill="#facc15"/>
      <rect x="120" y="100" width="780" height="60" rx="8" fill="#c2410c"/><text x="510" y="140" text-anchor="middle" font-size="25" font-weight="800" fill="#fff7ed" ${F} letter-spacing="4">JOB-WORK INWARD · CUSTOMER MATERIAL</text>
      ${[80, 620].map((x, r) => `<g><rect x="${x}" y="220" width="14" height="560" fill="#475569"/><rect x="${x + 500}" y="220" width="14" height="560" fill="#475569"/>${[0, 1, 2].map((s) => `<rect x="${x}" y="${360 + s * 150}" width="514" height="16" fill="#64748b"/>${[0, 1, 2, 3].map((c) => bin(x + 18 + c * 124, 286 + s * 150, r * 12 + s * 4 + c)).join("")}`).join("")}</g>`).join("")}`,
    mid: () => `<g transform="translate(700,800)"><rect width="360" height="26" rx="6" fill="#475569"/><rect x="20" y="-14" width="320" height="16" rx="3" fill="#8a6440"/>${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${30 + c * 60 + r * 8}" y="${-46 - r * 30}" width="52" height="28" rx="4" fill="#78716c" stroke="#57534e" stroke-width="2"/>`).join("")).join("")}
       <rect x="380" y="-160" width="14" height="186" fill="#64748b"/><rect x="340" y="-230" width="160" height="80" rx="8" fill="#0b1220" stroke="#475569" stroke-width="4"/><text id="iScale" x="420" y="-178" text-anchor="middle" font-size="30" font-weight="800" fill="#f87171" ${F}>1,248 kg</text></g>`,
    fg: () => `<g transform="translate(1540,880)"><rect width="200" height="22" rx="6" fill="#f97316"/><rect x="180" y="-120" width="16" height="130" rx="6" fill="#1e293b"/><circle cx="30" cy="34" r="14" fill="#0b1220"/><circle cx="170" cy="34" r="14" fill="#0b1220"/></g>`,
  };

  /* ---------- the job-work and accounts desk ---------- */
  const OFFICE = A.sets.office;
  A.sets.jwoffice = {
    bg: () => `${OFFICE.bg()}<rect x="660" y="300" width="600" height="70" rx="10" fill="#0e7490"/><text x="960" y="347" text-anchor="middle" font-size="30" font-weight="800" fill="#ecfeff" ${F} letter-spacing="4">JOB WORK &amp; ACCOUNTS</text>`,
    mid: OFFICE.mid,
    fg: () => `<rect x="300" y="640" width="1320" height="36" rx="8" fill="#a57c52"/><rect x="320" y="676" width="1280" height="330" fill="#7c5a3a"/><rect x="320" y="676" width="1280" height="16" fill="rgba(0,0,0,.18)"/>
      ${[1130, 1360].map((x, k) => `<g transform="translate(${x},470)"><rect width="210" height="150" rx="10" fill="#0f172a"/><rect x="10" y="10" width="190" height="122" rx="4" fill="#f8fafc"/><g id="jS${k}">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect id="jC${k}_${r}_${c}" x="${16 + c * 46}" y="${16 + r * 22}" width="42" height="18" fill="${r === 0 ? "#94a3b8" : "#e2e8f0"}"/>`).join("")).join("")}</g><rect x="95" y="150" width="20" height="20" fill="#334155"/></g>`).join("")}
      <g transform="translate(420,600) rotate(-3)"><rect width="200" height="44" rx="4" fill="#f8fafc"/><rect x="12" y="10" width="120" height="8" rx="3" fill="#94a3b8"/><rect x="12" y="26" width="160" height="6" rx="3" fill="#cbd5e1"/></g>
      <g transform="translate(660,608) rotate(4)"><rect width="170" height="36" rx="4" fill="#fef3c7"/><text x="85" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e" ${F}>CHALLANS</text></g>`,
  };
})();
