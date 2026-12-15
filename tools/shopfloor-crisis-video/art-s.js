/* Staffing film ("The Monday Go-Live"): the cast and three sets, added to the rig of the earlier films (art.js, art3.js,
   art-h.js). floor: an IT delivery office (city windows, a go-live screen, a digital clock, a requirements board, a desk
   with three monitors). meet: a glass meeting room with a staffing tracker whiteboard. onboard: the onboarding desk,
   built from the HR desk of the HRMS film. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    // Delivery Manager (the lead)
    dm: { skin: "#b97f52", skinD: "#a16b41", hair: "#1f1a17", style: "short", brow: "#1f1a17", shirt: "#bfdbfe", sleeve: "#bfdbfe", collar: "#e0f2fe", pants: "#1e293b", badge: 1 },
    // Recruiter
    rec: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#0f766e", sleeve: "#0f766e", collar: "#115e59", pants: "#1e293b", badge: 1 },
    // Consultant
    con: { skin: "#a86f46", skinD: "#925d38", hair: "#111111", style: "short", brow: "#111111", shirt: "#334155", sleeve: "#334155", collar: "#475569", pants: "#1e3a5f", glasses: 1, badge: 1 },
    // Onboarding (HR) Executive and Accounts Executive
    hrx: { ...A.CAST.hr },
    acc2: { skin: "#d9a073", skinD: "#c48a5c", hair: "#231815", style: "short", brow: "#231815", shirt: "#f8fafc", sleeve: "#475569", collar: "#ffffff", pants: "#1e293b", coat: "#475569", glasses: 1, badge: 1 },
    // colleagues in the background
    it1: { skin: "#b9764a", skinD: "#a3643c", hair: "#111", style: "short", shirt: "#64748b", sleeve: "#64748b", collar: "#94a3b8", pants: "#334155", badge: 1 },
    it2: { skin: "#e8b48a", skinD: "#d39b70", hair: "#3f2a1d", style: "bun", shirt: "#7c3aed", sleeve: "#7c3aed", collar: "#6d28d9", pants: "#1e293b", badge: 1 },
    it3: { skin: "#d9a073", skinD: "#c48a5c", hair: "#111", style: "none", shirt: "#0ea5e9", sleeve: "#0ea5e9", collar: "#0284c7", pants: "#334155", badge: 1 },
  });
  A.FRONT.laptop = `<g transform="translate(0,-214) rotate(-3)"><rect x="-78" y="-50" width="156" height="96" rx="8" fill="#1e293b"/><rect x="-70" y="-42" width="140" height="80" rx="4" fill="#1d4ed8"/><rect x="-60" y="-32" width="70" height="8" rx="3" fill="#bfdbfe"/><rect x="-60" y="-18" width="110" height="6" rx="3" fill="#93c5fd"/><rect x="-60" y="-6" width="90" height="6" rx="3" fill="#93c5fd"/><rect x="-88" y="46" width="176" height="12" rx="4" fill="#94a3b8"/></g>`;
  A.FRONT.invoice2 = `<g transform="translate(0,-222) rotate(4)"><rect x="-56" y="-72" width="112" height="146" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><text x="-44" y="-48" font-size="17" font-weight="800" fill="#1e3a8a" ${F}>INVOICE</text><path d="M-44,-30 L44,-30 M-44,-14 L30,-14 M-44,2 L40,2" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><text x="-44" y="44" font-size="20" font-weight="800" fill="#15803d" ${F}>Hours ✓</text></g>`;

  const monitor = (k, x) => `<g transform="translate(${x},620)"><rect x="0" y="0" width="230" height="150" rx="10" fill="#0f172a"/><rect x="10" y="10" width="210" height="124" rx="4" fill="#1e3a5f"/><g id="sMon${k}"></g><rect x="100" y="150" width="30" height="26" fill="#334155"/><rect x="70" y="174" width="90" height="10" rx="4" fill="#334155"/></g>`;
  A.sets.floor = {
    bg: () => `<defs>
      <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0e6"/><stop offset="1" stop-color="#dbeafe"/></linearGradient>
      <linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26364f"/><stop offset="1" stop-color="#3a4f70"/></linearGradient>
      <linearGradient id="sFloorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55657d"/><stop offset="1" stop-color="#2b374b"/></linearGradient>
      <radialGradient id="sLamp"><stop offset="0" stop-color="#f8fafc" stop-opacity=".3"/><stop offset="1" stop-color="#f8fafc" stop-opacity="0"/></radialGradient>
      <clipPath id="sWin"><rect x="1180" y="150" width="640" height="560"/></clipPath></defs>
      <rect x="-400" y="-200" width="2720" height="1000" fill="url(#sWall)"/>
      <g clip-path="url(#sWin)"><rect x="1180" y="150" width="640" height="560" fill="url(#sSky)"/>
        ${[[1190, 380, 90, 330], [1290, 300, 70, 410], [1370, 420, 110, 290], [1490, 250, 80, 460], [1580, 360, 120, 350], [1710, 300, 90, 410]].map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${["#5b7aa6", "#4a6890", "#6a88b2"][i % 3]}"/>${Array.from({ length: Math.floor(h / 40) }, (_, r) => `<rect x="${x + 12}" y="${y + 16 + r * 40}" width="${w - 24}" height="12" fill="#c7dbf5" opacity=".45"/>`).join("")}`).join("")}</g>
      <rect x="1170" y="140" width="660" height="20" fill="#475569"/><rect x="1170" y="700" width="660" height="20" fill="#475569"/>${[1170, 1490, 1810].map((x) => `<rect x="${x}" y="140" width="20" height="580" fill="#475569"/>`).join("")}
      <rect x="120" y="96" width="420" height="56" rx="8" fill="#ea580c"/><text x="330" y="134" text-anchor="middle" font-size="28" font-weight="800" fill="#fff7ed" ${F} letter-spacing="6">DELIVERY</text>
      <g transform="translate(150,190)"><rect width="220" height="104" rx="12" fill="#0b1220" stroke="#475569" stroke-width="5"/><text id="sClock" x="110" y="74" text-anchor="middle" font-size="62" font-weight="800" fill="#f87171" ${F}>09:30</text></g>
      <g id="sBoard"><rect x="560" y="170" width="540" height="250" rx="12" fill="#0f172a" stroke="#334155" stroke-width="8"/><text x="590" y="218" font-size="26" font-weight="800" fill="#e2e8f0" ${F}>CLIENT GO-LIVE</text>
        <rect x="590" y="238" width="480" height="3" fill="#334155"/><text x="590" y="286" font-size="25" font-weight="700" fill="#94a3b8" ${F}>Go-live</text><text x="1070" y="286" text-anchor="end" font-size="25" font-weight="800" fill="#e2e8f0" ${F}>11:00</text>
        <text x="590" y="340" font-size="25" font-weight="700" fill="#94a3b8" ${F}>Consultants</text><text id="sCons" x="1070" y="340" text-anchor="end" font-size="25" font-weight="800" fill="#f87171" ${F}>1 of 3</text>
        <text x="590" y="392" font-size="25" font-weight="700" fill="#94a3b8" ${F}>Status</text><text id="sStatus" x="1070" y="392" text-anchor="end" font-size="27" font-weight="800" fill="#f87171" ${F}>AT RISK</text></g>
      <g id="sNotes"><rect x="120" y="340" width="400" height="300" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="6"/><text x="320" y="378" text-anchor="middle" font-size="20" font-weight="800" fill="#334155" ${F} letter-spacing="4">REQUIREMENTS</text>
        ${[[150, 396, "#fde68a", "Java dev"], [270, 400, "#fbcfe8", "Java dev"], [390, 396, "#bbf7d0", "QA"], [160, 510, "#bfdbfe", "SOW?"], [290, 516, "#fde68a", "Replace"], [400, 508, "#fed7aa", "Access"]].map(([x, y, c, tx], k) => `<g id="sN${k}" transform="translate(${x},${y}) rotate(${(k % 2 ? 4 : -4)})"><rect width="100" height="92" rx="3" fill="${c}"/><text x="50" y="52" text-anchor="middle" font-size="17" font-weight="800" fill="#334155" ${F}>${tx}</text></g>`).join("")}</g>
      ${[860, 1490].map((x) => `<g transform="translate(${x},90)"><rect x="-90" y="0" width="180" height="14" rx="6" fill="#cbd5e1"/><ellipse cy="40" rx="190" ry="70" fill="url(#sLamp)"/></g>`).join("")}
      <rect x="-400" y="790" width="2720" height="560" fill="url(#sFloorG)"/>
      ${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${960 + (i - 2) * 120}" y1="792" x2="${960 + (i - 2) * 460}" y2="1350" stroke="rgba(255,255,255,.05)" stroke-width="2"/>`).join("")}`,
    // the delivery desk with three monitors; colleagues sit behind it
    mid: () => `<g id="sDesk"><rect x="400" y="790" width="1120" height="26" rx="6" fill="#e2e8f0"/><rect x="420" y="816" width="1080" height="150" fill="#94a3b8"/><rect x="420" y="816" width="1080" height="12" fill="rgba(0,0,0,.15)"/>
      ${monitor(0, 470)}${monitor(1, 845)}${monitor(2, 1220)}</g>`,
    fg: () => `<g transform="translate(1840,860)"><rect x="-30" y="80" width="60" height="70" rx="8" fill="#b45309"/><path d="M0,80 Q-50,20 -30,-40 M0,80 Q10,0 0,-60 M0,80 Q50,10 36,-36" fill="none" stroke="#15803d" stroke-width="16" stroke-linecap="round"/></g>`,
  };

  /* ---------- the meeting room ---------- */
  A.sets.meet = {
    bg: () => `<defs><linearGradient id="mWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22324d"/><stop offset="1" stop-color="#34496a"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="900" fill="url(#mWall)"/><rect x="-400" y="700" width="2720" height="600" fill="#2a384e"/>
      ${[-200, 220, 1700, 2100].map((x) => `<rect x="${x}" y="-200" width="8" height="900" fill="#93c5fd" opacity=".25"/>`).join("")}
      <rect x="-400" y="420" width="2720" height="6" fill="#93c5fd" opacity=".18"/>
      <g transform="translate(1400,190)"><circle r="54" fill="#f8fafc" stroke="#64748b" stroke-width="7"/><line id="mClockM" x1="0" y1="0" x2="0" y2="-38" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/><line id="mClockH" x1="0" y1="0" x2="24" y2="0" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/></g>
      <g><rect x="640" y="110" width="600" height="300" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="6"/><text x="670" y="156" font-size="26" font-weight="800" fill="#0f2347" ${F}>STAFFING TRACKER</text>
       ${["Requirement", "Candidate", "Onboarding", "Timesheet"].map((r, i) => `<text x="670" y="${206 + i * 50}" font-size="21" font-weight="700" fill="#334155" ${F}>${r}</text><rect x="860" y="${188 + i * 50}" width="${140 + (i % 2) * 90}" height="22" rx="5" fill="${i === 2 ? "#fca5a5" : "#bfdbfe"}"/><text x="1210" y="${206 + i * 50}" text-anchor="end" font-size="22" font-weight="800" fill="#b91c1c" ${F}>?</text>`).join("")}</g>
      <g transform="translate(150,170)"><rect width="300" height="200" rx="12" fill="#0f172a" stroke="#334155" stroke-width="6"/><rect x="16" y="16" width="268" height="168" rx="6" fill="#1e3a5f"/><circle cx="150" cy="86" r="34" fill="#334155"/><rect x="104" y="128" width="92" height="40" rx="20" fill="#334155"/><text x="150" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="#93c5fd" ${F}>CLIENT CALL</text></g>`,
    mid: () => "",
    fg: () => `<rect x="120" y="980" width="1680" height="40" rx="12" fill="#cbd5e1"/><rect x="160" y="1020" width="1600" height="120" fill="#94a3b8"/>
      ${[[320, 958], [900, 962], [1500, 958]].map(([x, y]) => `<rect x="${x}" y="${y}" width="110" height="26" rx="4" fill="#1e293b"/>`).join("")}`,
  };

  /* ---------- the onboarding desk ---------- */
  const OFFICE = A.sets.office;
  A.sets.onboard = {
    bg: () => `${OFFICE.bg()}<rect x="680" y="300" width="560" height="70" rx="10" fill="#ea580c"/><text x="960" y="347" text-anchor="middle" font-size="30" font-weight="800" fill="#fff7ed" ${F} letter-spacing="5">PEOPLE &amp; ONBOARDING</text>`,
    mid: OFFICE.mid,
    fg: A.sets.hroffice.fg,
  };
})();
