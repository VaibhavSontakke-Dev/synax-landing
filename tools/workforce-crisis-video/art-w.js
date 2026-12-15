/* Plant Workforce film ("The Empty Station"): sets of its own. assembly: assembly line 3 at night (a moving conveyor, six
   workstations with hanging tools and status plates, a press on station 4 with a beacon, a target-versus-actual board).
   canteen: the night canteen (tea counter and urn, a clock, the break notebook on its nail, tables; with Synax a break-pass
   screen). shiftoffice: the night shift office (a roster board for line 3, the leave approvals tray). People come from the
   earlier rigs. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;

  /* ---------- assembly line 3 ---------- */
  const station = (k) => {
    const x = 150 + k * 290;
    return `<g transform="translate(${x},0)"><rect x="96" y="380" width="14" height="330" fill="#475569"/><rect x="40" y="370" width="130" height="16" rx="4" fill="#64748b"/>
      <line x1="104" y1="386" x2="104" y2="560" stroke="#94a3b8" stroke-width="3"/><rect x="92" y="560" width="24" height="60" rx="6" fill="#f97316"/><rect x="100" y="620" width="8" height="30" fill="#334155"/>
      <rect x="20" y="700" width="200" height="24" rx="4" fill="#94a3b8"/><rect x="60" y="680" width="70" height="24" rx="3" fill="#1e293b"/>
      <g transform="translate(150,404)"><rect id="aSl${k}" width="64" height="34" rx="6" fill="#22c55e"/><text x="32" y="23" text-anchor="middle" font-size="16" font-weight="800" fill="#0b1220" ${F}>ST-${k + 1}</text></g></g>`;
  };
  A.sets.assembly = {
    bg: () => `<defs><linearGradient id="aWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16262c"/><stop offset="1" stop-color="#2c4248"/></linearGradient><linearGradient id="aFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4d55"/><stop offset="1" stop-color="#1c282e"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#aWall)"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${-200 + i * 300}" y="40" width="220" height="110" rx="4" fill="#0c1a33"/>${[0, 1, 2].map((s) => `<circle cx="${-170 + i * 300 + s * 70}" cy="${70 + (s % 2) * 30}" r="2" fill="#e2e8f0" opacity=".7"/>`).join("")}`).join("")}
      <rect x="-400" y="170" width="2720" height="14" fill="#334155"/>${[260, 760, 1260, 1760].map((x) => `<g transform="translate(${x},184)"><rect x="-70" y="0" width="140" height="10" rx="4" fill="#e2e8f0"/><ellipse cy="24" rx="150" ry="40" fill="#fef9c3" opacity=".08"/></g>`).join("")}
      <rect x="120" y="220" width="460" height="60" rx="8" fill="#ea580c"/><text x="350" y="261" text-anchor="middle" font-size="27" font-weight="800" fill="#fff7ed" ${F} letter-spacing="5">ASSEMBLY LINE 3</text>
      <g transform="translate(1260,210)"><rect width="560" height="150" rx="12" fill="#0b1220" stroke="#334155" stroke-width="6"/><text x="30" y="52" font-size="22" font-weight="800" fill="#94a3b8" ${F}>NIGHT SHIFT · TARGET</text><text x="530" y="52" text-anchor="end" font-size="30" font-weight="800" fill="#e2e8f0" ${F}>1,200</text><text x="30" y="112" font-size="22" font-weight="800" fill="#94a3b8" ${F}>ACTUAL</text><text id="aAct" x="530" y="116" text-anchor="end" font-size="40" font-weight="800" fill="#f87171" ${F}>540</text></g>
      <rect x="-400" y="820" width="2720" height="540" fill="url(#aFloor)"/><rect x="-400" y="960" width="2720" height="10" fill="#eab308" opacity=".55"/>`,
    mid: () => `${[0, 1, 2, 3, 4, 5].map(station).join("")}
      <g transform="translate(1000,0)"><rect x="-10" y="470" width="150" height="230" rx="10" fill="#1e3a5f"/><rect x="10" y="490" width="110" height="80" rx="6" fill="#0b1220"/><g id="aRam"><rect x="45" y="560" width="40" height="70" fill="#94a3b8"/><rect x="25" y="625" width="80" height="16" rx="3" fill="#64748b"/></g><text x="65" y="535" text-anchor="middle" font-size="16" font-weight="800" fill="#93c5fd" ${F}>PRESS</text>
       <rect x="110" y="440" width="22" height="34" rx="6" fill="#334155"/><rect id="aBeacon" x="110" y="440" width="22" height="34" rx="6" fill="#ef4444" opacity="0"/><circle id="aBeaconG" cx="121" cy="457" r="60" fill="#ef4444" opacity="0"/></g>
      <rect x="-200" y="748" width="2320" height="40" rx="10" fill="#1e293b"/><rect x="-200" y="748" width="2320" height="8" fill="#475569"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${-180 + i * 58}" cy="${786}" r="9" fill="#334155" stroke="#64748b" stroke-width="2"/>`).join("")}
      <g id="aParts">${Array.from({ length: 18 }, (_, i) => `<g id="aP${i}"><rect x="-22" y="-16" width="44" height="18" rx="4" fill="#cbd5e1"/><rect x="-14" y="-24" width="28" height="10" rx="3" fill="#0f766e"/></g>`).join("")}</g>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${-180 + i * 200}" y="788" width="14" height="40" fill="#334155"/>`).join("")}`,
    fg: () => "",
  };

  /* ---------- the night canteen ---------- */
  A.sets.canteen = {
    bg: () => `<defs><linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eadcc6"/><stop offset="1" stop-color="#d6c2a2"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1000" fill="url(#kWall)"/><rect x="-400" y="800" width="2720" height="560" fill="#9a8466"/><rect x="-400" y="640" width="2720" height="12" fill="#b9a280"/>
      <rect x="1300" y="120" width="500" height="340" rx="10" fill="#0c1a33" stroke="#8a6440" stroke-width="10"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${1330 + ((i * 131) % 440)}" cy="${150 + ((i * 71) % 280)}" r="2" fill="#f8fafc" opacity=".7"/>`).join("")}<path d="M1550,120 L1550,460 M1300,290 L1800,290" stroke="#8a6440" stroke-width="8"/>
      <g transform="translate(1080,180)"><circle r="56" fill="#f8fafc" stroke="#7c5a3a" stroke-width="7"/><line id="kClockM" x1="0" y1="0" x2="0" y2="-40" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/><line id="kClockH" x1="0" y1="0" x2="24" y2="0" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/></g>
      <rect x="120" y="120" width="420" height="70" rx="8" fill="#7c2d12"/><text x="330" y="166" text-anchor="middle" font-size="30" font-weight="800" fill="#fef3c7" ${F} letter-spacing="6">CANTEEN</text>
      <g transform="translate(120,500)"><rect width="640" height="200" rx="10" fill="#8a6440"/><rect width="640" height="26" rx="10" fill="#a57c52"/>
       <rect x="40" y="-150" width="110" height="160" rx="16" fill="url(#kSteel)"/><defs><linearGradient id="kSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#94a3b8"/><stop offset=".5" stop-color="#f1f5f9"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs><rect x="80" y="-170" width="30" height="24" rx="4" fill="#64748b"/><rect x="150" y="-60" width="30" height="10" fill="#64748b"/>
       ${[0, 1, 2, 3, 4].map((i) => `<path d="M${220 + i * 56},-46 L${252 + i * 56},-46 L${248 + i * 56},-6 L${224 + i * 56},-6Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`).join("")}
       <rect x="470" y="-210" width="150" height="110" rx="8" fill="#1f2937"/><text x="545" y="-172" text-anchor="middle" font-size="18" font-weight="800" fill="#fde68a" ${F}>TEA</text><text x="545" y="-136" text-anchor="middle" font-size="16" font-weight="700" fill="#f8fafc" ${F}>10 MIN BREAK</text></g>
      <g id="kNoteG" transform="translate(860,270)"><circle cx="70" cy="-6" r="6" fill="#64748b"/><line x1="70" y1="-6" x2="70" y2="20" stroke="#64748b" stroke-width="3"/><rect id="kNote" x="0" y="20" width="140" height="180" rx="6" fill="#fef9c3" stroke="#a16207" stroke-width="3"/><text x="70" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e" ${F}>BREAK REGISTER</text>${[0, 1, 2, 3].map((r) => `<path d="M16,${80 + r * 26} L${80 + (r % 2) * 30},${80 + r * 26}" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>`).join("")}</g>
      <g id="kTV" opacity="0" transform="translate(820,260)"><rect width="380" height="200" rx="12" fill="#0b1220" stroke="#334155" stroke-width="8"/><text x="190" y="44" text-anchor="middle" font-size="20" font-weight="800" fill="#93c5fd" ${F}>BREAK PASS · LINE 3</text><text x="190" y="118" text-anchor="middle" font-size="52" font-weight="800" fill="#4ade80" ${F}>2 / 15</text><text x="190" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#bbf7d0" ${F}>on break now</text></g>`,
    mid: () => `${[340, 980].map((x) => `<g transform="translate(${x},820)"><rect width="520" height="26" rx="8" fill="#a57c52"/><rect x="30" y="26" width="20" height="100" fill="#7c5a3a"/><rect x="470" y="26" width="20" height="100" fill="#7c5a3a"/>${[0, 1, 2].map((i) => `<path d="M${90 + i * 140},-26 L${116 + i * 140},-26 L${112 + i * 140},0 L${94 + i * 140},0Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`).join("")}</g>`).join("")}`,
    fg: () => "",
  };

  /* ---------- the night shift office ---------- */
  const OFFICE = A.sets.office;
  A.sets.shiftoffice = {
    bg: () => `${OFFICE.bg()}<rect x="660" y="300" width="600" height="70" rx="10" fill="#334155"/><text x="960" y="347" text-anchor="middle" font-size="30" font-weight="800" fill="#e2e8f0" ${F} letter-spacing="5">SHIFT OFFICE · NIGHT</text>
      <g transform="translate(1250,110)"><rect width="560" height="340" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="6"/><text x="28" y="44" font-size="24" font-weight="800" fill="#0f2347" ${F}>NIGHT ROSTER · LINE 3</text><line x1="28" y1="60" x2="532" y2="60" stroke="#cbd5e1" stroke-width="3"/>
       ${[0, 1, 2, 3, 4, 5].map((k) => `<text x="${40 + (k % 2) * 270}" y="${108 + Math.floor(k / 2) * 76}" font-size="24" font-weight="800" fill="#334155" ${F}>ST-${k + 1}</text><text id="rR${k}" x="${200 + (k % 2) * 270}" y="${108 + Math.floor(k / 2) * 76}" text-anchor="end" font-size="26" font-weight="800" fill="#15803d" ${F} font-style="italic">✓</text>`).join("")}</g>`,
    mid: OFFICE.mid,
    fg: () => `<rect x="300" y="640" width="1320" height="36" rx="8" fill="#a57c52"/><rect x="320" y="676" width="1280" height="330" fill="#7c5a3a"/><rect x="320" y="676" width="1280" height="16" fill="rgba(0,0,0,.18)"/>
      <g id="oLeave" transform="translate(1040,560)"><rect width="230" height="80" rx="6" fill="#475569"/>${[0, 1, 2].map((i) => `<rect x="${14 + i * 6}" y="${-24 + i * 8}" width="190" height="40" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" transform="rotate(${(i - 1) * 3} 110 0)"/>`).join("")}<text x="115" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="#e2e8f0" ${F}>LEAVE APPROVALS</text><g id="oLeaveP"><text x="115" y="-2" text-anchor="middle" font-size="15" font-weight="800" fill="#b91c1c" ${F}>PENDING</text></g></g>
      <g transform="translate(420,600) rotate(-3)"><rect width="200" height="44" rx="4" fill="#f8fafc"/><rect x="12" y="10" width="120" height="8" rx="3" fill="#94a3b8"/><rect x="12" y="26" width="160" height="6" rx="3" fill="#cbd5e1"/></g>`,
  };
})();
