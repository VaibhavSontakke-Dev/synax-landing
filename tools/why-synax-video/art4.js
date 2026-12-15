/* Film 4 ("The Customer Audit"): the cast and two props, added to the rig and sets of films 2 and 3 (art.js, art3.js) and
   the HRMS film (art-h.js). The QC bench gets a calibration sticker on the gauge; the operator gets a night-shift notebook. */
(() => {
  const F = 'font-family="Inter,sans-serif"';
  const A = ART;
  Object.assign(A.CAST, {
    // Quality Manager
    qm: { skin: "#c98f61", skinD: "#b37a4d", hair: "#1c1412", style: "bun", brow: "#1c1412", shirt: "#334155", sleeve: "#f8fafc", pants: "#334155", coat: "#f8fafc", glasses: 1, badge: 1 },
    // Maintenance Engineer
    me: { skin: "#b9764a", skinD: "#a3643c", hair: "#16110f", style: "none", brow: "#16110f", shirt: "#1e3a5f", sleeve: "#1e3a5f", collar: "#334155", pants: "#1e293b", hat: "#f97316", vest: "#ea580c", gloves: "#334155", badge: 1 },
    // the customer's auditor
    aud: { skin: "#d9a073", skinD: "#c48a5c", hair: "#2a1d18", style: "short", brow: "#2a1d18", shirt: "#f8fafc", sleeve: "#1e293b", collar: "#ffffff", pants: "#1e293b", coat: "#1e293b", glasses: 1, badge: 1 },
  });
  A.FRONT.notebook = `<g transform="translate(-10,-220) rotate(-6)"><rect x="-54" y="-66" width="108" height="132" rx="6" fill="#1e3a8a"/><rect x="-48" y="-60" width="96" height="120" rx="3" fill="#fef9c3"/><path d="M-38,-36 L34,-36 M-38,-18 L26,-18 M-38,0 L30,0 M-38,18 L14,18" stroke="#a16207" stroke-width="4" stroke-linecap="round"/><circle cx="-48" cy="-40" r="5" fill="#64748b"/><circle cx="-48" cy="40" r="5" fill="#64748b"/></g>`;
  A.FRONT.folder = `<g transform="translate(0,-222) rotate(3)"><rect x="-62" y="-70" width="124" height="142" rx="6" fill="#0f766e"/><rect x="-54" y="-62" width="108" height="126" rx="4" fill="#f8fafc"/><text x="-44" y="-36" font-size="15" font-weight="800" fill="#0f766e" ${F}>AUDIT</text><path d="M-44,-18 L44,-18 M-44,0 L30,0 M-44,18 L40,18" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/></g>`;
  // the calibration sticker hangs from the gauge on the QC bench
  const fg0 = A.sets.qc.fg;
  A.sets.qc.fg = () => `${fg0()}<g id="qSticker" transform="translate(1110,456)"><path d="M70,0 L70,-24" stroke="#94a3b8" stroke-width="3"/><rect id="qStickerB" x="0" y="0" width="150" height="70" rx="8" fill="#fde68a" stroke="#d97706" stroke-width="3"/><text x="75" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e" ${F}>CALIBRATION</text><text id="qStickerT" x="75" y="54" text-anchor="middle" font-size="18" font-weight="800" fill="#b91c1c" ${F}>DUE 14 NOV</text></g>`;
})();
