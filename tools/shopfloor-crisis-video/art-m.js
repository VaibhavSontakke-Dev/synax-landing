/* Shop Floor film ("The Hidden Hours"): sets of its own. line: a production bay with a row of five CNC machines, each with
   an andon light and a status screen, a material pallet with a "waiting" sign, and a wall board that is a hand-written shift
   report before Synax and the live machine board with Synax. planning: the planning room with a magnetic load chart (five
   machines by six days) and the planner's desk. Cast: production planner, shift supervisor, operator and maintenance come
   from the earlier rigs. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  const machine = (k) => {
    const x = 80 + k * 370;
    return `<g id="m${k}" transform="translate(${x},450)"><rect width="300" height="340" rx="16" fill="#334155"/><rect width="300" height="40" rx="16" fill="#1e293b"/><rect y="36" width="300" height="8" fill="#f97316"/>
      <text x="18" y="28" font-size="20" font-weight="800" fill="#e2e8f0" ${F}>M-${k + 1}</text>
      <rect x="24" y="70" width="170" height="160" rx="12" fill="#0b1220"/><rect x="24" y="70" width="170" height="160" rx="12" fill="#93c5fd" opacity=".06"/>
      <rect x="40" y="130" width="60" height="44" rx="6" fill="#475569"/><rect x="100" y="142" width="70" height="20" rx="3" fill="#94a3b8"/><rect x="150" y="100" width="30" height="40" rx="4" fill="#475569"/>
      <rect x="210" y="70" width="70" height="90" rx="8" fill="#0f172a"/><g id="mS${k}"></g>
      <rect x="210" y="172" width="70" height="58" rx="6" fill="#1e293b"/>${[0, 1, 2, 3].map((i) => `<rect x="${218 + (i % 2) * 30}" y="${180 + Math.floor(i / 2) * 24}" width="24" height="18" rx="3" fill="#475569"/>`).join("")}
      <rect x="0" y="290" width="300" height="50" rx="6" fill="#1e293b"/><rect x="270" y="-50" width="10" height="50" fill="#64748b"/>
      <rect id="mL${k}" x="256" y="-86" width="38" height="40" rx="8" fill="#22c55e"/><circle id="mG${k}" cx="275" cy="-66" r="56" fill="#22c55e" opacity=".18"/></g>`;
  };
  A.sets.line = {
    bg: () => `<defs><linearGradient id="lWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#172234"/><stop offset="1" stop-color="#2a3a50"/></linearGradient><linearGradient id="lFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f4e63"/><stop offset="1" stop-color="#1e293b"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="1000" fill="url(#lWall)"/>
      ${Array.from({ length: 8 }, (_, i) => `<polygon points="${-200 + i * 330},-200 ${-60 + i * 330},-200 ${-20 + i * 330},40 ${-160 + i * 330},40" fill="#9fb7d6" opacity=".22"/>`).join("")}
      ${[260, 700, 1220, 1660].map((x) => `<g transform="translate(${x},60)"><rect x="-80" y="0" width="160" height="12" rx="5" fill="#e2e8f0"/><ellipse cy="30" rx="170" ry="50" fill="#fef9c3" opacity=".08"/></g>`).join("")}
      <g transform="translate(0,-50)"><g id="lWB"><rect x="560" y="110" width="800" height="250" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="6"/><text x="590" y="156" font-size="26" font-weight="800" fill="#0f2347" ${F}>SHIFT REPORT · B</text>
       ${[0, 1, 2, 3, 4].map((k) => `<text x="${600 + (k % 3) * 250}" y="${210 + Math.floor(k / 3) * 50}" font-size="26" font-weight="700" fill="#1e3a8a" ${F} font-style="italic">M-${k + 1} running ✓</text>`).join("")}
       <text x="1100" y="320" font-size="30" font-weight="800" fill="#15803d" ${F} font-style="italic">ALL RUNNING ✓</text></g>
      <g id="lTV" opacity="0"><rect x="560" y="110" width="800" height="250" rx="12" fill="#0b1220" stroke="#334155" stroke-width="8"/><text x="590" y="152" font-size="24" font-weight="800" fill="#93c5fd" ${F}>LIVE MACHINE BOARD</text>
       ${[0, 1, 2, 3, 4].map((k) => `<g transform="translate(${590 + k * 152},180)"><rect id="lT${k}" width="138" height="150" rx="10" fill="#14532d"/><text x="69" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="#e2e8f0" ${F}>M-${k + 1}</text><text id="lTs${k}" x="69" y="90" text-anchor="middle" font-size="18" font-weight="800" fill="#bbf7d0" ${F}>RUNNING</text><text id="lTo${k}" x="69" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#bbf7d0" ${F}>OEE 84%</text></g>`).join("")}</g></g>
      <rect x="-400" y="790" width="2720" height="560" fill="url(#lFloor)"/><rect x="-400" y="930" width="2720" height="10" fill="#eab308" opacity=".55"/>
      ${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${960 + (i - 2) * 110}" y1="792" x2="${960 + (i - 2) * 440}" y2="1350" stroke="rgba(255,255,255,.05)" stroke-width="2"/>`).join("")}`,
    mid: () => `${[0, 1, 2, 3, 4].map(machine).join("")}
      <g id="mWait" transform="translate(470,800)"><rect width="140" height="16" rx="3" fill="#8a6440"/><rect x="10" y="16" width="20" height="14" fill="#6e4d2f"/><rect x="110" y="16" width="20" height="14" fill="#6e4d2f"/><rect x="62" y="-80" width="8" height="80" fill="#64748b"/><rect x="0" y="-130" width="140" height="56" rx="8" fill="#facc15"/><text x="70" y="-108" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b" ${F}>WAITING FOR</text><text x="70" y="-86" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b" ${F}>MATERIAL</text></g>`,
    fg: () => "",
  };

  /* ---------- the planning room ---------- */
  const COLS = ["#2563eb", "#0f766e", "#b45309", "#7c3aed", "#475569"];
  A.sets.planning = {
    bg: () => `<defs><linearGradient id="gWall2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd8e6"/><stop offset="1" stop-color="#b3c1d6"/></linearGradient></defs>
      <rect x="-400" y="-200" width="2720" height="900" fill="url(#gWall2)"/><rect x="-400" y="700" width="2720" height="600" fill="#7f90aa"/>
      <rect x="300" y="100" width="1320" height="430" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="8"/>
      <text x="330" y="146" font-size="28" font-weight="800" fill="#0f2347" ${F}>LOAD CHART · WEEK 49</text>
      ${["MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d, c) => `<text x="${520 + c * 180 + 80}" y="190" text-anchor="middle" font-size="20" font-weight="800" fill="#475569" ${F}>${d}</text>`).join("")}
      ${[0, 1, 2, 3, 4].map((r) => `<text x="340" y="${238 + r * 60}" font-size="22" font-weight="800" fill="#334155" ${F}>M-${r + 1}</text><line x1="330" y1="${252 + r * 60}" x2="1590" y2="${252 + r * 60}" stroke="#e2e8f0" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map((c) => `<rect id="pm${r}_${c}" x="${525 + c * 180}" y="${210 + r * 60}" width="170" height="40" rx="6" fill="${COLS[(r + c) % 5]}"/><text id="pt${r}_${c}" x="${610 + c * 180}" y="${237 + r * 60}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" ${F}>JOB ${410 + r * 6 + c}</text>`).join("")}`).join("")}
      <text id="pFull" x="1590" y="146" text-anchor="end" font-size="26" font-weight="800" fill="#b91c1c" ${F}>FULL</text>
      <g transform="translate(1700,140)"><circle r="54" fill="#f8fafc" stroke="#64748b" stroke-width="7"/><line id="gClockM" x1="0" y1="0" x2="0" y2="-38" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="-20" y2="12" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/></g>`,
    mid: () => "",
    fg: () => `<rect x="120" y="990" width="1680" height="40" rx="12" fill="#a57c52"/><rect x="160" y="1030" width="1600" height="120" fill="#7c5a3a"/>
      <g transform="translate(1420,930)"><rect width="200" height="60" rx="6" fill="#f8fafc"/><rect x="14" y="14" width="120" height="8" rx="3" fill="#94a3b8"/><rect x="14" y="30" width="160" height="6" rx="3" fill="#cbd5e1"/></g>`,
  };
})();
