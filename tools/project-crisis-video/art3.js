/* Film 3 ("The Missing Forty"): the new cast and two new sets, added to the rig and sets of film 2 (art.js).
   dispatch: an evening loading bay with a truck, a whiteboard, a digital clock and five pallets of cartons (25 cartons of
   20 pieces; two are missing). stores: racks, the stock register and a rework crate whose paper slip falls off. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    // Plant Manager
    pm: { skin: "#b97f52", skinD: "#a16b41", hair: "#1f1a17", style: "short", brow: "#1f1a17", shirt: "#dbeafe", sleeve: "#dbeafe", collar: "#ffffff", pants: "#1e293b", tie: "#1e3a8a", badge: 1 },
    // Dispatch In-charge
    disp: { skin: "#c58c5c", skinD: "#ad7548", hair: "#16110f", style: "none", brow: "#16110f", shirt: "#1e3a5f", sleeve: "#1e3a5f", collar: "#334155", pants: "#1e293b", hat: "#fb923c", vest: "#ea580c", badge: 1 },
    // Machine Operator
    op: { skin: "#a86f46", skinD: "#925d38", hair: "#111111", style: "none", brow: "#111111", shirt: "#1e3a5f", sleeve: "#1e3a5f", pants: "#1e3a5f", hat: "#2563eb", safety: 1, gloves: "#334155", stripes: 1 },
    // Store Keeper
    store: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#0f766e", sleeve: "#0f766e", collar: "#115e59", pants: "#1e293b", badge: 1 },
    // Accounts Executive
    acc: { skin: "#d9a073", skinD: "#c48a5c", hair: "#231815", style: "bun", brow: "#231815", shirt: "#f8fafc", sleeve: "#475569", collar: "#ffffff", pants: "#1e293b", coat: "#475569", glasses: 1, badge: 1 },
    // truck driver
    drv: { skin: "#9a6440", skinD: "#845433", hair: "#111111", style: "short", brow: "#111111", shirt: "#64748b", sleeve: "#64748b", collar: "#475569", pants: "#334155" },
  });
  A.FRONT.register = `<g transform="translate(0,-214) rotate(-3)"><rect x="-84" y="-54" width="168" height="104" rx="6" fill="#7c2d12"/><rect x="-78" y="-48" width="76" height="92" rx="3" fill="#fef9c3"/><rect x="2" y="-48" width="76" height="92" rx="3" fill="#fef9c3"/><path d="M-70,-30 L-12,-30 M-70,-14 L-12,-14 M-70,2 L-24,2 M10,-30 L68,-30 M10,-14 L60,-14 M10,2 L68,2 M10,18 L40,18" stroke="#a16207" stroke-width="4" stroke-linecap="round"/></g>`;
  A.FRONT.invoice = `<g transform="translate(0,-222) rotate(4)"><rect x="-56" y="-72" width="112" height="146" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><text x="-44" y="-48" font-size="17" font-weight="800" fill="#1e3a8a" ${F}>INVOICE</text><path d="M-44,-30 L44,-30 M-44,-14 L30,-14 M-44,2 L40,2" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><text x="-44" y="44" font-size="26" font-weight="800" fill="#0f2347" ${F}>500</text><text x="6" y="44" font-size="16" font-weight="700" fill="#64748b" ${F}>pcs</text></g>`;

  // 25 cartons on five pallets, five to a pallet (3 + 2); cartons 23 and 24 are the missing two
  const carton = (i) => {
    const p = Math.floor(i / 5), k = i % 5;
    return [150 + p * 178 + (k < 3 ? k * 50 : 25 + (k - 3) * 50), k < 3 ? 862 : 806];
  };
  A.cartonAt = carton;
  const CART = (i) => {
    const [x, y] = carton(i);
    return `<g id="dC${i}"><rect x="${x}" y="${y}" width="48" height="54" rx="3" fill="#c99b63"/><rect x="${x}" y="${y}" width="48" height="10" rx="3" fill="#dcb47f"/><rect x="${x + 20}" y="${y}" width="8" height="54" fill="#b5854b" opacity=".6"/><rect x="${x + 8}" y="${y + 24}" width="32" height="20" rx="2" fill="#f8fafc"/><text x="${x + 24}" y="${y + 39}" text-anchor="middle" font-size="15" font-weight="800" fill="#0f2347" ${F}>20</text></g>`;
  };
  A.sets.dispatch = {
    bg: () => `<defs>
      <linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a55"/><stop offset=".55" stop-color="#b4536a"/><stop offset="1" stop-color="#f6a55f"/></linearGradient>
      <linearGradient id="dWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a42"/><stop offset="1" stop-color="#30425f"/></linearGradient>
      <linearGradient id="dFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46566e"/><stop offset="1" stop-color="#222e41"/></linearGradient>
      <radialGradient id="dLamp"><stop offset="0" stop-color="#fef9c3" stop-opacity=".4"/><stop offset="1" stop-color="#fef9c3" stop-opacity="0"/></radialGradient>
      <linearGradient id="dBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5f9"/><stop offset="1" stop-color="#b6c3d4"/></linearGradient>
      <clipPath id="dDoor"><rect x="1120" y="170" width="640" height="620"/></clipPath></defs>
      <rect x="-400" y="-200" width="2720" height="1000" fill="url(#dWall)"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${-260 + i * 330}" y="-200" width="24" height="1000" fill="#3a4d6d"/>`).join("")}
      <rect x="-400" y="90" width="2720" height="26" fill="#3a4d6d"/>
      <g clip-path="url(#dDoor)"><rect x="1120" y="170" width="640" height="620" fill="url(#dSky)"/>
        <path d="M1120,560 L1200,520 L1290,545 L1400,500 L1520,540 L1640,505 L1760,540 L1760,640 L1120,640Z" fill="#3b2f52"/>
        <rect x="1120" y="620" width="640" height="180" fill="#3d4654"/><path d="M1120,700 L1760,700" stroke="#facc15" stroke-width="6" stroke-dasharray="40 26" opacity=".7"/>
        <g id="dTruck"><rect x="1230" y="240" width="430" height="440" rx="12" fill="url(#dBox)"/><rect x="1256" y="270" width="378" height="372" fill="#0f172a"/>
          <rect x="1256" y="270" width="378" height="372" fill="#1e293b" opacity=".5"/>
          <g id="dLoad">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${1290 + (i % 3) * 108}" y="${556 - Math.floor(i / 3) * 84}" width="96" height="80" rx="4" fill="#b5854b"/><rect x="${1290 + (i % 3) * 108}" y="${556 - Math.floor(i / 3) * 84}" width="96" height="14" rx="4" fill="#cfa56d"/>`).join("")}</g>
          <path d="M1230,252 L1166,232 L1166,676 L1230,668Z" fill="#94a3b8"/><path d="M1660,252 L1724,232 L1724,676 L1660,668Z" fill="#94a3b8"/>
          <path d="M1182,320 L1214,328 M1182,560 L1214,554 M1708,320 L1676,328 M1708,560 L1676,554" stroke="#475569" stroke-width="8"/>
          <rect x="1230" y="672" width="430" height="28" rx="6" fill="#334155"/><rect id="dTailL" x="1242" y="677" width="46" height="18" rx="5" fill="#ef4444"/><rect id="dTailR" x="1602" y="677" width="46" height="18" rx="5" fill="#ef4444"/>
          <rect x="1390" y="676" width="110" height="20" rx="3" fill="#fef9c3"/>
          <circle cx="1300" cy="716" r="46" fill="#0b1220"/><circle cx="1300" cy="716" r="20" fill="#64748b"/><circle cx="1590" cy="716" r="46" fill="#0b1220"/><circle cx="1590" cy="716" r="20" fill="#64748b"/></g></g>
      <rect x="1104" y="150" width="16" height="650" fill="#facc15"/><rect x="1760" y="150" width="16" height="650" fill="#facc15"/><rect x="1104" y="140" width="672" height="32" rx="4" fill="#64748b"/><text x="1440" y="164" text-anchor="middle" font-size="22" font-weight="800" fill="#f8fafc" ${F} letter-spacing="6">DISPATCH BAY 2</text>
      <g id="dBoard"><rect x="430" y="150" width="520" height="280" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="6"/><text x="460" y="200" font-size="28" font-weight="800" fill="#0f2347" ${F}>TODAY'S DISPATCH</text>
        <rect x="460" y="220" width="460" height="4" fill="#cbd5e1"/><text x="460" y="268" font-size="26" font-weight="700" fill="#334155" ${F}>Order 4471</text><text x="920" y="268" text-anchor="end" font-size="26" font-weight="800" fill="#0f2347" ${F}>500 pcs</text>
        <text x="460" y="318" font-size="26" font-weight="700" fill="#334155" ${F}>Truck leaves</text><text x="920" y="318" text-anchor="end" font-size="26" font-weight="800" fill="#b91c1c" ${F}>18:00</text>
        <text x="460" y="368" font-size="26" font-weight="700" fill="#334155" ${F}>Packed</text><text id="dPacked" x="920" y="368" text-anchor="end" font-size="30" font-weight="800" fill="#b91c1c" ${F}>460</text></g>
      <g transform="translate(150,190)"><rect width="220" height="104" rx="12" fill="#0b1220" stroke="#475569" stroke-width="5"/><text id="dClock" x="110" y="74" text-anchor="middle" font-size="62" font-weight="800" fill="#f87171" ${F}>17:30</text></g>
      ${[300, 760, 1240, 1640].map((x) => `<g transform="translate(${x},90)"><path d="M-40,34 Q-34,0 0,0 Q34,0 40,34Z" fill="#334155"/><ellipse cy="34" rx="34" ry="7" fill="#fef9c3"/><ellipse cy="60" rx="150" ry="60" fill="url(#dLamp)"/></g>`).join("")}
      <rect x="-400" y="790" width="2720" height="560" fill="url(#dFloor)"/><path d="M-400,800 L2320,800" stroke="#facc15" stroke-width="10" opacity=".5"/>
      ${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${960 + (i - 2) * 120}" y1="792" x2="${960 + (i - 2) * 460}" y2="1350" stroke="rgba(255,255,255,.05)" stroke-width="2"/>`).join("")}`,
    mid: () => `${[0, 1, 2, 3, 4].map((p) => `<rect x="${142 + p * 178}" y="916" width="166" height="12" rx="3" fill="#8a6440"/><rect x="${150 + p * 178}" y="928" width="16" height="16" fill="#6e4d2f"/><rect x="${218 + p * 178}" y="928" width="16" height="16" fill="#6e4d2f"/><rect x="${284 + p * 178}" y="928" width="16" height="16" fill="#6e4d2f"/>`).join("")}
      ${Array.from({ length: 25 }, (_, i) => CART(i)).join("")}
      ${[23, 24].map((i) => { const [x, y] = carton(i); return `<rect id="dG${i}" x="${x}" y="${y}" width="48" height="54" rx="3" fill="rgba(239,68,68,.16)" stroke="#f87171" stroke-width="4" stroke-dasharray="9 6" opacity="0"/>`; }).join("")}`,
    fg: () => `<g transform="translate(1820,820)"><rect width="34" height="190" rx="12" fill="#facc15"/><rect y="46" width="34" height="26" fill="#1e293b"/><rect y="110" width="34" height="26" fill="#1e293b"/></g><g transform="translate(1072,850)"><rect width="30" height="150" rx="12" fill="#facc15"/><rect y="36" width="30" height="22" fill="#1e293b"/><rect y="90" width="30" height="22" fill="#1e293b"/></g>`,
  };

  const bin = (x, y, c, t) => `<g transform="translate(${x},${y})"><path d="M0,0 L120,0 L112,70 L8,70Z" fill="${c}"/><rect x="-4" y="-8" width="128" height="12" rx="4" fill="rgba(0,0,0,.25)"/><rect x="30" y="26" width="60" height="26" rx="3" fill="#f8fafc"/><text x="60" y="45" text-anchor="middle" font-size="16" font-weight="800" fill="#334155" ${F}>${t}</text></g>`;
  A.sets.stores = {
    bg: () => `<defs><linearGradient id="sSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5f9"/><stop offset=".45" stop-color="#94a3b8"/><stop offset=".55" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient><linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#202f49"/><stop offset="1" stop-color="#34496a"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="960" fill="url(#sWall)"/><rect x="-400" y="760" width="2720" height="600" fill="#2a384e"/>
      <rect x="820" y="80" width="300" height="60" rx="8" fill="#1e3a8a"/><text x="970" y="122" text-anchor="middle" font-size="32" font-weight="800" fill="#e2e8f0" ${F} letter-spacing="8">STORES</text>
      ${[60, 700, 1340].map((x, r) => `<g><rect x="${x}" y="190" width="16" height="640" fill="#475569"/><rect x="${x + 520}" y="190" width="16" height="640" fill="#475569"/>${[0, 1, 2].map((s) => `<rect x="${x}" y="${350 + s * 180}" width="536" height="18" fill="#64748b"/>${[0, 1, 2, 3].map((k) => bin(x + 22 + k * 128, 280 + s * 180, ["#2563eb", "#0f766e", "#b45309", "#475569"][(k + s + r) % 4], ["A-1", "B-4", "C-2", "D-7"][(k + r) % 4])).join("")}`).join("")}</g>`).join("")}`,
    mid: () => `<g transform="translate(560,770)"><rect width="560" height="30" rx="6" fill="#a57c52"/><rect x="20" y="30" width="520" height="170" fill="#7c5a3a"/><rect x="60" y="-22" width="150" height="24" rx="4" fill="#fef9c3"/><rect x="230" y="-16" width="110" height="18" rx="4" fill="#f1f5f9"/></g>`,
    // the rework crate on a trolley; the slip hangs on its front
    fg: () => `<g id="sCrate"><rect x="-150" y="-150" width="300" height="150" rx="8" fill="#8a6440"/><rect x="-150" y="-150" width="300" height="24" rx="8" fill="#a57c52"/><path d="M-150,-90 L150,-90 M-150,-45 L150,-45" stroke="#6e4d2f" stroke-width="6"/>
       ${[0, 1, 2, 3, 4].map((i) => `<rect x="${-128 + i * 52}" y="-174" width="46" height="30" rx="12" fill="url(#sSteel)"/>`).join("")}
       <rect x="-160" y="0" width="320" height="14" rx="5" fill="#334155"/><circle cx="-110" cy="28" r="18" fill="#0b1220"/><circle cx="110" cy="28" r="18" fill="#0b1220"/>
       </g><g id="sSlip"><rect x="-46" y="-34" width="92" height="68" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text y="-8" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e" ${F}>REWORK</text><text y="20" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a" ${F} font-style="italic">40 pcs</text></g>`,
  };
})();
