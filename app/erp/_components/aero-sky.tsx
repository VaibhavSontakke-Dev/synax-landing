/**
 * The Aerospace & Defence hero background, drawn in code instead of a photo: a dusk sky with layered cloud banks and a
 * formation of three generic twin-engine fighters (no markings, no real type): shaded fuselage with panel lines, canopy
 * glass, intakes, twin canted tails, swept wings with missiles on the pylons, and the afterburners lit with a flickering
 * flame, shock diamonds, a glow and a contrail streaming back. Two tiny far jets add depth. The sky drifts and each jet
 * bobs a little (globals.css, "Aerospace sky"; all of it off for reduced motion). `preserveAspectRatio` keeps the jets on the
 * right, where the photo had them, so the headline on the left stays clear. Decorative apart from its label. Server component.
 */

/** Shock diamonds along the flame core: x and size. */
const DIAMONDS = [
  { x: -34, r: 9 },
  { x: -72, r: 7.5 },
  { x: -110, r: 6 },
  { x: -148, r: 4.5 },
];

/** One jet, nose to the right, drawn in a 400 x 120 box with its nozzle at the left (x 6, y 62). */
function Jet({ flameDelay }: { flameDelay: string }) {
  return (
    <g>
      {/* Contrail and exhaust */}
      <path d="M-240 62 L -1150 62" stroke="url(#sky-trail)" strokeWidth="16" strokeLinecap="round" filter="url(#sky-soft2)" className="synax-sky-trail" />
      <path d="M-220 62 L -900 62" stroke="url(#sky-trail)" strokeWidth="5" strokeLinecap="round" className="synax-sky-trail" />
      <circle className="synax-sky-glow" cx="0" cy="62" r="42" fill="url(#sky-glow)" style={{ animationDelay: flameDelay }} />
      <g className="synax-sky-flame" style={{ animationDelay: flameDelay }}>
        <path d="M8 52 Q -50 44 -240 62 Q -50 80 8 72 Z" fill="url(#sky-flame)" />
        <path d="M8 57 Q -30 54 -130 62 Q -30 70 8 67 Z" fill="#fff7d6" />
        <path d="M8 60 Q -20 59 -80 62 Q -20 65 8 64 Z" fill="#dbeafe" />
        {DIAMONDS.map((d) => (
          <ellipse key={d.x} cx={d.x} cy="62" rx={d.r} ry={d.r * 0.42} fill="#ffffff" opacity=".85" />
        ))}
      </g>

      {/* Far wing and far tail (behind the fuselage) */}
      <path d="M176 46 L 146 12 L 196 16 L 246 44 Z" fill="#64748b" />
      <path d="M86 52 L 64 -8 L 100 -8 L 130 46 Z" fill="#64748b" />
      {/* Tail planes and engine nozzles */}
      <path d="M46 78 L 10 102 L 40 104 L 104 82 Z" fill="url(#sky-dark)" />
      <rect x="4" y="50" width="24" height="24" rx="5" fill="#1e293b" />
      <path d="M8 56 H 26 M 8 62 H 26 M 8 68 H 26" stroke="#475569" strokeWidth="1.2" />
      {/* Fuselage */}
      <path d="M20 62 L 92 50 C 152 44, 222 38, 294 40 C 334 41, 368 52, 400 66 C 368 76, 334 82, 294 84 C 222 88, 152 90, 92 82 L 20 74 Z" fill="url(#sky-body)" />
      {/* Dorsal spine, panel lines and the specular line along the top */}
      <path d="M92 50 C 152 42, 222 36, 262 40 L 262 48 C 222 46, 152 50, 100 56 Z" fill="#ffffff" opacity=".35" />
      <path d="M92 50 C 152 44, 222 38, 294 40 C 334 41, 368 52, 400 66" fill="none" stroke="#ffffff" strokeOpacity=".85" strokeWidth="1.6" strokeLinecap="round" />
      <g fill="none" stroke="#475569" strokeOpacity=".5" strokeWidth="1">
        <path d="M124 52 L 126 86" />
        <path d="M196 44 L 198 87" />
        <path d="M268 41 L 270 84" />
        <path d="M130 70 H 230" />
        <path d="M40 66 H 92" />
      </g>
      {/* Radome, canopy and intake */}
      <path d="M342 48 C 366 54, 388 60, 400 66 C 388 70, 366 76, 342 80 Z" fill="#334155" />
      <path d="M342 48 C 366 54, 388 60, 400 66" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
      <path d="M252 40 C 264 18, 304 16, 332 44 Z" fill="url(#sky-canopy)" />
      <path d="M262 36 C 276 24, 296 22, 312 34" fill="none" stroke="#ffffff" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round" />
      <path d="M284 22 L 286 42" stroke="#0f172a" strokeOpacity=".6" strokeWidth="1.5" />
      <path d="M222 56 L 252 50 L 254 76 L 224 80 Z" fill="#0b1220" />
      <path d="M222 56 L 252 50" stroke="#cbd5e1" strokeWidth="1.6" />
      {/* Near tail, with an orange stripe */}
      <path d="M60 60 L 24 -12 L 74 -12 L 112 52 Z" fill="url(#sky-tail)" />
      <path d="M32 2 L 68 2" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 60 L 24 -12" stroke="#ffffff" strokeOpacity=".6" strokeWidth="1.4" />
      {/* Near wing with its leading edge, two missiles and a shadow on the belly */}
      <path d="M132 80 L 74 120 L 206 116 L 252 84 Z" fill="url(#sky-wing)" />
      <path d="M132 80 L 252 84" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.4" />
      <path d="M252 84 L 206 116" stroke="#e2e8f0" strokeOpacity=".7" strokeWidth="1.6" />
      <g>
        <rect x="150" y="108" width="62" height="5.4" rx="2.7" fill="#e2e8f0" />
        <path d="M150 108 l -7 -3 v 11.4 l 7 -3 z" fill="#475569" />
        <rect x="204" y="108.6" width="9" height="4.2" rx="2" fill="#475569" />
        <rect x="116" y="112" width="52" height="5" rx="2.5" fill="#cbd5e1" opacity=".9" />
      </g>
      <rect x="120" y="82" width="110" height="9" rx="4.5" fill="#0f172a" opacity=".22" />
    </g>
  );
}

const CLOUDS = [
  { cx: 1500, cy: 940, rx: 560, ry: 50, o: 0.22 },
  { cx: 900, cy: 1000, rx: 700, ry: 42, o: 0.18 },
  { cx: 1720, cy: 800, rx: 380, ry: 30, o: 0.16 },
  { cx: 1150, cy: 860, rx: 320, ry: 26, o: 0.12 },
  { cx: 1650, cy: 640, rx: 260, ry: 18, o: 0.09 },
];

export function AeroSky({ label }: { label: string }) {
  return (
    <div className="synax-sky-layer pointer-events-none absolute inset-0 -z-20" role="img" aria-label={label}>
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMaxYMid slice" className="synax-sky-drift size-full" aria-hidden="true">
        <defs>
          <linearGradient id="sky-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06112e" />
            <stop offset=".45" stopColor="#1b3a8f" />
            <stop offset=".8" stopColor="#4a8ad6" />
            <stop offset="1" stopColor="#fdba74" />
          </linearGradient>
          <radialGradient id="sky-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fed7aa" stopOpacity=".85" />
            <stop offset="1" stopColor="#fed7aa" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sky-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f8fafc" />
            <stop offset=".35" stopColor="#dbe3ee" />
            <stop offset=".7" stopColor="#94a3b8" />
            <stop offset="1" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="sky-tail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e2e8f0" />
            <stop offset="1" stopColor="#7c8aa0" />
          </linearGradient>
          <linearGradient id="sky-wing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a99ad" />
            <stop offset="1" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="sky-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#64748b" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="sky-canopy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bae6fd" />
            <stop offset=".5" stopColor="#3b82c4" />
            <stop offset="1" stopColor="#14275f" />
          </linearGradient>
          <linearGradient id="sky-flame" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset=".3" stopColor="#fb923c" />
            <stop offset="1" stopColor="#ea580c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sky-trail" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".6" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="sky-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff7d6" stopOpacity=".95" />
            <stop offset=".4" stopColor="#fb923c" stopOpacity=".55" />
            <stop offset="1" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>
          <filter id="sky-soft" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="sky-soft2" x="-5%" y="-300%" width="110%" height="700%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <filter id="sky-far" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.7" />
          </filter>
        </defs>
        <rect width="1920" height="1080" fill="url(#sky-bg)" />
        <circle cx="1560" cy="1010" r="460" fill="url(#sky-sun)" />
        <g fill="#ffffff" filter="url(#sky-soft)">
          {CLOUDS.map((c) => (
            <ellipse key={`${c.cx}-${c.cy}`} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} opacity={c.o} />
          ))}
        </g>

        {/* Two far jets, small and a little soft, for depth */}
        <g filter="url(#sky-far)" opacity=".8">
          <g transform="translate(1640 150) rotate(-9) scale(0.32)">
            <Jet flameDelay="-.05s" />
          </g>
          <g transform="translate(1790 250) rotate(-9) scale(0.26)">
            <Jet flameDelay="-.2s" />
          </g>
        </g>

        {/* The formation, climbing to the right at slightly different angles */}
        <g transform="translate(880 740) rotate(-8) scale(0.68)" className="synax-sky-bob" style={{ animationDelay: "-5s" }}>
          <Jet flameDelay="-.1s" />
        </g>
        <g transform="translate(1150 290) rotate(-10) scale(1.5)" className="synax-sky-bob">
          <Jet flameDelay="0s" />
        </g>
        <g transform="translate(1380 580) rotate(-12) scale(1.1)" className="synax-sky-bob" style={{ animationDelay: "-2.5s" }}>
          <Jet flameDelay="-.17s" />
        </g>
      </svg>
    </div>
  );
}
