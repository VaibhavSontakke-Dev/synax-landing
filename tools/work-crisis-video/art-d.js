/* Work & Delivery film ("Ninety Percent Done"): sets of its own.
   hosp: the hospital lobby (sliding glass doors, the booking screen with its login error, the desk; with Synax, the doors open and
   patients walk in).
   room: the project room (a wall of forty sticky notes that curl and drop off, a gauge that says 90%; with Synax, the same
   forty notes fly into the Work Tracker's three columns and the gauge counts what is really done).
   chat: an empty dark space for the flashback (a phone whose chat scrolls a blocker away, two teams drawing the same screen,
   the ninety percent that dissolves). */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  const icon = (n, x, y, s, c, w = 2) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;
  Object.assign(A.CAST, {
    xpc: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "pony", brow: "#1c1412", shirt: "#0ea5e9", sleeve: "#0ea5e9", collar: "#0284c7", pants: "#1e293b", badge: 1 },
    xdh: { skin: "#b97f52", skinD: "#a16b41", hair: "#1f1a17", style: "short", brow: "#1f1a17", shirt: "#f8fafc", sleeve: "#1e3a8a", collar: "#ffffff", pants: "#1e293b", coat: "#1e3a8a" },
    xad: { skin: "#d39a6a", skinD: "#bd8455", hair: "#231815", style: "bun", brow: "#231815", shirt: "#ccfbf1", sleeve: "#f8fafc", collar: "#ffffff", pants: "#134e4a", coat: "#f8fafc", badge: 1 },
    xd1: { skin: "#a86f46", skinD: "#925d38", hair: "#111111", style: "short", brow: "#111111", shirt: "#475569", sleeve: "#475569", collar: "#64748b", pants: "#1e293b", glasses: 1, badge: 1 },
    xd2: { skin: "#d9a073", skinD: "#c48a5c", hair: "#3f2a1d", style: "pony", brow: "#3f2a1d", shirt: "#e11d48", sleeve: "#e11d48", collar: "#be123c", pants: "#334155", badge: 1 },
    xsu: { skin: "#b9764a", skinD: "#a3643c", hair: "#16110f", style: "short", brow: "#16110f", shirt: "#16a34a", sleeve: "#16a34a", collar: "#15803d", pants: "#1e293b", badge: 1 },
    xpm: { skin: "#c58c5c", skinD: "#ad7548", hair: "#292524", style: "short", brow: "#292524", shirt: "#fdba74", sleeve: "#fdba74", collar: "#fed7aa", pants: "#1e293b", badge: 1 },
  });

  /* ---------- the hospital lobby ---------- */
  A.sets.hosp = {
    bg: () => `<defs><linearGradient id="dW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f4f4"/><stop offset="1" stop-color="#c3dcdf"/></linearGradient><linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fca769"/><stop offset="1" stop-color="#fef3c7"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1020" fill="url(#dW)"/><rect x="-400" y="820" width="2720" height="540" fill="#9fb8bd"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${-380 + i * 180},820 L${-560 + i * 200},1360" stroke="#8aa5ab" stroke-width="4"/>`).join("")}<rect x="-400" y="600" width="2720" height="14" fill="#5eaab0"/>
      <rect x="60" y="100" width="620" height="76" rx="12" fill="#0f766e"/><g transform="translate(112,138)"><rect x="-10" y="-26" width="20" height="52" fill="#fff"/><rect x="-26" y="-10" width="52" height="20" fill="#fff"/></g><text x="400" y="151" text-anchor="middle" font-size="36" font-weight="800" fill="#ecfeff" ${F} letter-spacing="5">CITY HOSPITAL</text>
      <rect x="100" y="210" width="540" height="612" fill="#475569"/><rect x="116" y="226" width="508" height="596" fill="url(#dSky)"/><path d="M116,620 L180,560 L230,600 L300,520 L370,600 L440,540 L520,610 L624,560 L624,822 L116,822Z" fill="#7a9c8a"/>
      <g id="dDl"><rect x="116" y="226" width="254" height="596" fill="#bfe3ea" opacity=".75"/><rect x="116" y="226" width="254" height="596" fill="none" stroke="#475569" stroke-width="12"/><rect x="346" y="470" width="10" height="110" rx="5" fill="#334155"/></g><g id="dDr"><rect x="370" y="226" width="254" height="596" fill="#bfe3ea" opacity=".75"/><rect x="370" y="226" width="254" height="596" fill="none" stroke="#475569" stroke-width="12"/><rect x="384" y="470" width="10" height="110" rx="5" fill="#334155"/></g>
      <rect x="80" y="196" width="36" height="626" fill="#64748b"/><rect x="624" y="196" width="36" height="626" fill="#64748b"/><rect x="80" y="196" width="580" height="34" fill="#64748b"/>
      ${[1640, 1760, 1880].map((x) => `<g transform="translate(${x},690)"><rect x="-46" y="-90" width="92" height="84" rx="12" fill="#0d9488"/><rect x="-50" y="-6" width="100" height="26" rx="8" fill="#0f766e"/><rect x="-40" y="20" width="10" height="110" fill="#475569"/><rect x="30" y="20" width="10" height="110" fill="#475569"/></g>`).join("")}`,
    mid: () => `<rect x="790" y="110" width="660" height="380" rx="18" fill="#0b1220" stroke="#334155" stroke-width="10"/><text x="1120" y="170" text-anchor="middle" font-size="30" font-weight="800" fill="#99f6e4" ${F}>ONLINE BOOKING</text>
      <g id="dErr"><g transform="translate(1120,268)"><path d="M0,-58 L64,50 L-64,50Z" fill="#f59e0b"/><rect x="-6" y="-22" width="12" height="38" rx="5" fill="#451a03"/><circle cy="32" r="8" fill="#451a03"/></g><text x="1120" y="386" text-anchor="middle" font-size="42" font-weight="800" fill="#fca5a5" ${F}>LOGIN ERROR</text><g id="dSpin" transform="translate(1120,440)">${[0, 1, 2, 3, 4].map((i) => `<circle id="dS${i}" cx="${-60 + i * 30}" r="8" fill="#94a3b8"/>`).join("")}</g></g>
      <g id="dOk"><circle cx="1120" cy="262" r="58" fill="#16a34a"/><path d="M1092,262 l20,22 l38,-44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><text x="1120" y="384" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" ${F}>WELCOME</text><text x="1120" y="440" text-anchor="middle" font-size="29" font-weight="700" fill="#5eead4" ${F}>400 patients booked today</text></g>
      <path d="M740,690 L1060,690 L1080,730 L720,730Z" fill="#f8fafc"/><rect x="734" y="730" width="332" height="110" fill="#0d9488"/><rect x="734" y="730" width="332" height="14" fill="#115e59"/>`,
    fg: () => "",
  };

  /* ---------- the project room ---------- */
  const NC = ["#fde047", "#fda4af", "#93c5fd", "#86efac", "#fdba74"];
  const note = (k) => `<g id="dN${k}"><g id="dNi${k}"><rect x="-42" y="-38" width="84" height="76" rx="4" fill="${NC[(k * 3 + (k >> 2)) % 5]}"/><path d="M-30,-18 L${18 + (k % 3) * 6},-18 M-30,-2 L${10 + (k % 4) * 6},-2 M-30,14 L${(k % 5) * 6},14" stroke="#334155" stroke-width="5" stroke-linecap="round" opacity=".55"/><circle cx="0" cy="-34" r="5" fill="#b91c1c"/></g></g>`;
  A.sets.room = {
    bg: () => `<defs><linearGradient id="dR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd6fe"/><stop offset="1" stop-color="#b9b0e0"/></linearGradient></defs><rect x="-400" y="-200" width="2920" height="1020" fill="url(#dR)"/><rect x="-400" y="820" width="2920" height="540" fill="#6d6a8c"/><rect x="-400" y="820" width="2920" height="10" fill="#524f70"/>
      ${[-260, 1980].map((x) => `<g transform="translate(${x},120)"><rect width="380" height="420" rx="8" fill="#1e293b"/><rect x="12" y="12" width="356" height="396" fill="#fed7aa"/><path d="M12,300 L90,220 L150,260 L230,180 L368,280 L368,408 L12,408Z" fill="#a78b76"/><rect x="184" y="12" width="12" height="396" fill="#1e293b"/></g>`).join("")}
      ${[200, 960, 1700].map((x) => `<g transform="translate(${x},-40)"><rect x="-2" width="4" height="100" fill="#475569"/><path d="M-70,130 Q-60,96 0,96 Q60,96 70,130Z" fill="#4c1d95"/></g>`).join("")}`,
    mid: () => `<g id="dWood"><rect x="440" y="96" width="1040" height="414" rx="12" fill="#fef3c7" stroke="#a16207" stroke-width="12"/></g>
      <g id="dTrk"><rect x="440" y="96" width="1040" height="414" rx="18" fill="#0b1220" stroke="#334155" stroke-width="10"/>${[["To do", "#94a3b8", 466], ["Doing", "#60a5fa", 798], ["Done", "#4ade80", 1130]].map(([n, c, x], i) => `<rect x="${x}" y="116" width="322" height="376" rx="12" fill="#16213a"/><circle cx="${x + 26}" cy="140" r="9" fill="${c}"/><text x="${x + 46}" y="150" font-size="25" font-weight="800" fill="#e2e8f0" ${F}>${n}</text><text id="dCn${i}" x="${x + 304}" y="150" text-anchor="end" font-size="26" font-weight="800" fill="${c}" ${F}>0</text>`).join("")}</g>
      ${Array.from({ length: 40 }, (_, k) => note(k)).join("")}
      <g transform="translate(1690,300)"><rect x="-160" y="-200" width="320" height="410" rx="24" fill="#0b1220" stroke="#334155" stroke-width="8"/><circle r="104" cy="-34" fill="none" stroke="#1e293b" stroke-width="30"/><circle id="dRing" r="104" cy="-34" fill="none" stroke="#f59e0b" stroke-width="30" stroke-linecap="round" stroke-dasharray="0 654" transform="rotate(-90 0 -34)"/><text id="dPct" y="-14" text-anchor="middle" font-size="58" font-weight="800" fill="#fff" ${F}>90%</text><text id="dPctS" y="142" text-anchor="middle" font-size="27" font-weight="800" fill="#fbbf24" ${F}>REPORTED</text><text id="dPctT" y="180" text-anchor="middle" font-size="21" font-weight="700" fill="#94a3b8" ${F}>for 3 weeks</text></g>`,
    fg: () => [["TriangleAlert", "Blocked", 34], ["Files", "Built twice", 30], ["Clock", "9 days old", 30], ["Gauge", "90%?", 40]].map(([ic, t, fs], i) => `<g id="dB${i}"><path d="M-118,-40 Q-118,-56 -102,-56 L102,-56 Q118,-56 118,-40 L118,24 Q118,40 102,40 L16,40 L0,62 L-16,40 L-102,40 Q-118,40 -118,24Z" fill="#fff" stroke="#dc2626" stroke-width="6"/>${icon(ic, -104, -30, 44, "#b91c1c", 2.2)}<text x="26" y="${4}" text-anchor="middle" font-size="${fs > 32 ? 30 : 25}" font-weight="800" fill="#7f1d1d" ${F}>${t}</text></g>`).join(""),
  };

  /* ---------- the flashback ---------- */
  const MSG = [["Lunch at one?", 0], ["Sharing the new logo", 1], ["Nice!", 0], ["Who has the charger?", 1], ["BLOCKED: need approval", 2], ["Match tonight?", 0], ["Happy birthday!", 1], ["Cake in the pantry", 0], ["On my way", 1], ["Anyone seen my mug?", 0], ["Great work, team", 1]];
  const twin = (s) => `<g id="dTw${s}"><rect x="-250" y="-190" width="500" height="340" rx="20" fill="#0f172a" stroke="#64748b" stroke-width="10"/><rect x="-40" y="150" width="80" height="50" fill="#64748b"/><rect x="-120" y="196" width="240" height="18" rx="9" fill="#64748b"/><text y="-140" text-anchor="middle" font-size="28" font-weight="800" fill="#93c5fd" ${F}>TEAM ${s ? "B" : "A"}</text>${[["-200", "-112", "400", "52", "#1d4ed8"], ["-200", "-44", "190", "76", "#334155"], ["10", "-44", "190", "76", "#334155"], ["-200", "48", "400", "66", "#16a34a"]].map(([x, y, w, h, c], i) => `<rect id="dTp${s}${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}"/>`).join("")}<text id="dTt${s}" y="91" text-anchor="middle" font-size="28" font-weight="800" fill="#fff" ${F}>REMINDER</text></g>`;
  A.sets.chat = {
    bg: () => `<defs><radialGradient id="dK" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#3b2a5c"/><stop offset="1" stop-color="#110b20"/></radialGradient><clipPath id="dClip"><rect x="722" y="160" width="476" height="770" rx="20"/></clipPath></defs><rect x="-400" y="-300" width="2720" height="1700" fill="url(#dK)"/>`,
    mid: () => `<g id="dSw">${Array.from({ length: 16 }, (_, i) => `<g id="dW${i}"><rect x="-52" y="-48" width="104" height="96" rx="5" fill="${NC[i % 5]}"/><path d="M-36,-20 L30,-20 M-36,0 L20,0 M-36,20 L8,20" stroke="#334155" stroke-width="6" stroke-linecap="round" opacity=".55"/></g>`).join("")}</g>
      <g id="dPh"><rect x="690" y="60" width="540" height="960" rx="64" fill="#0b0f1c" stroke="#94a3b8" stroke-width="10"/><rect x="722" y="96" width="476" height="888" rx="40" fill="#f1f5f9"/><rect x="722" y="96" width="476" height="76" rx="30" fill="#4f46e5"/><text x="960" y="146" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" ${F}>Team chat</text>
        <g clip-path="url(#dClip)"><g id="dMs">${MSG.map(([t, k], i) => `<g transform="translate(${k === 1 ? 790 : 742},${i * 118})"><rect width="${k === 2 ? 436 : 388}" height="92" rx="24" fill="${["#fff", "#c7d2fe", "#dc2626"][k]}" stroke="${k === 2 ? "#7f1d1d" : "#cbd5e1"}" stroke-width="3"/><text x="26" y="57" font-size="${k === 2 ? 30 : 28}" font-weight="${k === 2 ? 800 : 600}" fill="${k === 2 ? "#fff" : "#1e293b"}" ${F}>${t}</text></g>`).join("")}</g></g></g>
      ${twin(0)}${twin(1)}<text id="dEq" x="960" y="590" text-anchor="middle" font-size="190" font-weight="800" fill="#ef4444" ${F}>=</text>
      <g id="dBig"><text id="dBt" text-anchor="middle" y="120" font-size="380" font-weight="800" fill="#fbbf24" ${F}>90%</text></g>`,
    fg: () => "",
  };
})();
