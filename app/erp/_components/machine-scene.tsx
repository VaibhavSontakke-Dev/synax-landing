/**
 * The Industrial Machinery & Equipment hero background, drawn in code: a dusk sky with a faint blueprint grid, a train of three
 * meshing gears turning in it (the big one clockwise, the two it drives the other way, each at the speed its tooth count asks
 * for, so the teeth keep meshing and every loop is seamless), a factory skyline along the bottom with sawtooth roofs, two
 * chimneys with drifting smoke and a few windows that flicker, and sparks rising from the furnace glow. In front of the skyline, on the
 * right, a shop floor: a conveyor with crates travelling along it, a robot arm swinging over it and a CNC machining centre whose
 * spindle moves up and down. Motion: globals.css,
 * "Machinery scene" (all of it off for reduced motion). `preserveAspectRatio` keeps the gears on the right, so the headline on the
 * left stays clear of them. Decorative apart from its label. Server component.
 */

/** A gear outline with `teeth` trapezoid teeth between a root and a tip radius, centred on (0, 0). */
function gearPath(teeth: number, root: number, tip: number) {
  const step = (Math.PI * 2) / teeth;
  const offs = [-0.46, -0.28, 0.28, 0.46];
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const rs = [root, tip, tip, root];
    offs.forEach((o, k) => {
      const ang = i * step + o * step;
      pts.push(`${(rs[k] * Math.cos(ang)).toFixed(1)} ${(rs[k] * Math.sin(ang)).toFixed(1)}`);
    });
  }
  return `M${pts.join(" L")} Z`;
}

/*
 * Three gears. Pitch radius is proportional to the tooth count, and each gear is turned so a tooth of one meets a gap of the other
 * at the contact point. Periods: the big gear (24 teeth) 56 s, the 14-tooth gear 56 * 14 / 24 s, the 18-tooth gear 56 * 18 / 24 s.
 */
const G1 = { x: 1500, y: 430, teeth: 24, root: 170, tip: 190, period: 56 };
const G2 = { teeth: 14, root: 96, tip: 114, period: 32.7, phase: 8.57 };
const G3 = { teeth: 18, root: 126, tip: 144, period: 42, phase: -5 };
const rad = (d: number) => (d * Math.PI) / 180;
const G2_AT = { x: G1.x + 285 * Math.cos(rad(-30)), y: G1.y + 285 * Math.sin(rad(-30)) };
const G3_AT = { x: G1.x + 315 * Math.cos(rad(165)), y: G1.y + 315 * Math.sin(rad(165)) };

/** A deterministic series, so the server and the browser draw the same skyline. */
function series(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Sawtooth-roofed sheds along the bottom, with a few lit windows. */
function skyline() {
  const rnd = series(7);
  const sheds: { x: number; w: number; h: number; teeth: number; win: { x: number; y: number; flicker: boolean }[] }[] = [];
  let x = -30;
  while (x < 1950) {
    const w = 110 + Math.round(rnd() * 130);
    const h = 90 + Math.round(rnd() * 110);
    const teeth = Math.max(2, Math.round(w / 55));
    const win = Array.from({ length: Math.round(w / 38) }, (_, i) => ({ x: x + 12 + i * 34, y: 1080 - h + 34 + Math.round(rnd() * 26), flicker: rnd() > 0.7 })).filter(() => rnd() > 0.45);
    sheds.push({ x, w, h, teeth, win });
    x += w + 8 + Math.round(rnd() * 14);
  }
  return sheds;
}
const SHEDS = skyline();
const CHIMNEYS = [
  { x: 1290, h: 330 },
  { x: 1640, h: 270 },
];
const SPARKS = [
  { x: 1380, delay: 0, dur: 5.2, dx: 30 },
  { x: 1440, delay: -1.3, dur: 6.1, dx: -24 },
  { x: 1520, delay: -2.6, dur: 5.6, dx: 18 },
  { x: 1580, delay: -0.6, dur: 6.8, dx: -34 },
  { x: 1660, delay: -3.4, dur: 5.9, dx: 26 },
  { x: 1720, delay: -4.4, dur: 6.4, dx: -16 },
  { x: 1480, delay: -5, dur: 7, dx: 12 },
];

function Gear({ path, root, rim = 0.78, holes, fill, spin, delay = "0s", ccw = false, phase = 0 }: {
  path: string;
  root: number;
  rim?: number;
  holes: number;
  fill: string;
  spin: number;
  delay?: string;
  ccw?: boolean;
  phase?: number;
}) {
  return (
    <g className={ccw ? "synax-spin-ccw" : "synax-spin-cw"} style={{ animationDuration: `${spin}s`, animationDelay: delay }}>
      <g transform={`rotate(${phase})`}>
        <path d={path} fill={fill} stroke="#9cc3f5" strokeOpacity=".55" strokeWidth="2" />
        <circle r={root * rim} fill="none" stroke="#ffffff" strokeOpacity=".18" strokeWidth="2" />
        {Array.from({ length: holes }, (_, i) => (
          <circle key={i} cx={root * 0.5 * Math.cos((i * Math.PI * 2) / holes)} cy={root * 0.5 * Math.sin((i * Math.PI * 2) / holes)} r={root * 0.13} fill="#06112e" opacity=".55" />
        ))}
        <circle r={root * 0.22} fill="#06112e" opacity=".7" />
        <circle r={root * 0.12} fill="#fdba74" opacity=".9" />
      </g>
    </g>
  );
}

export function MachineScene({ label }: { label: string }) {
  const big = gearPath(G1.teeth, G1.root, G1.tip);
  const mid = gearPath(G2.teeth, G2.root, G2.tip);
  const sm = gearPath(G3.teeth, G3.root, G3.tip);
  return (
    <div className="synax-sky-layer pointer-events-none absolute inset-0 -z-20" role="img" aria-label={label}>
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMaxYMid slice" className="synax-sky-drift size-full" aria-hidden="true">
        <defs>
          <linearGradient id="ms-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06112e" />
            <stop offset=".55" stopColor="#12297a" />
            <stop offset="1" stopColor="#24408f" />
          </linearGradient>
          <radialGradient id="ms-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fb923c" stopOpacity=".7" />
            <stop offset=".5" stopColor="#fb923c" stopOpacity=".18" />
            <stop offset="1" stopColor="#fb923c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ms-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3b63c4" stopOpacity=".9" />
            <stop offset="1" stopColor="#1b3a8f" stopOpacity=".9" />
          </linearGradient>
          <pattern id="ms-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0 H0 V64" fill="none" stroke="#9cc3f5" strokeOpacity=".07" strokeWidth="1" />
          </pattern>
          <clipPath id="ms-belt">
            <rect x="880" y="900" width="600" height="100" />
          </clipPath>
          <filter id="ms-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <rect width="1920" height="1080" fill="url(#ms-bg)" />
        <rect width="1920" height="1080" fill="url(#ms-grid)" />
        <circle cx="1500" cy="1060" r="620" fill="url(#ms-glow)" />

        {/* The gear train */}
        <g opacity=".92">
          <g transform={`translate(${G3_AT.x},${G3_AT.y})`}>
            <Gear path={sm} root={G3.root} holes={6} fill="url(#ms-steel)" spin={G3.period} ccw phase={G3.phase} />
          </g>
          <g transform={`translate(${G1.x},${G1.y})`}>
            <Gear path={big} root={G1.root} holes={8} fill="url(#ms-steel)" spin={G1.period} />
          </g>
          <g transform={`translate(${G2_AT.x},${G2_AT.y})`}>
            <Gear path={mid} root={G2.root} holes={5} fill="#f97316" spin={G2.period} ccw phase={G2.phase} />
          </g>
        </g>

        {/* Smoke from two chimneys */}
        {CHIMNEYS.map((c) => (
          <g key={c.x} filter="url(#ms-soft)">
            {[0, 1, 2].map((i) => (
              <circle key={i} className="synax-smoke" cx={c.x + 8} cy={1080 - c.h - 10} r={26 + i * 8} fill="#cbd5e1" style={{ animationDelay: `${-i * 3.2}s` }} />
            ))}
          </g>
        ))}

        {/* Sparks rising from the furnace glow */}
        {SPARKS.map((p, i) => (
          <circle
            key={i}
            className="synax-spark"
            cx={p.x}
            cy="980"
            r="3.4"
            fill="#fdba74"
            style={{ animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, ["--dx" as string]: `${p.dx}px` }}
          />
        ))}

        {/* The factory skyline */}
        <g>
          {CHIMNEYS.map((c) => (
            <g key={c.x}>
              <rect x={c.x} y={1080 - c.h} width="16" height={c.h} fill="#0a1a4a" />
              <rect x={c.x - 3} y={1080 - c.h} width="22" height="8" fill="#14275f" />
              <circle cx={c.x + 8} cy={1080 - c.h - 4} r="3" fill="#f97316" className="synax-sky-glow" />
            </g>
          ))}
          {SHEDS.map((s, i) => {
            const top = 1080 - s.h;
            const tw = s.w / s.teeth;
            const roof = Array.from({ length: s.teeth }, (_, k) => `L${(s.x + k * tw + tw * 0.15).toFixed(1)} ${top - 26} L${(s.x + (k + 1) * tw).toFixed(1)} ${top}`).join(" ");
            return (
              <g key={i}>
                <path d={`M${s.x} 1080 L${s.x} ${top} ${roof} L${s.x + s.w} 1080 Z`} fill={i % 2 ? "#0a1a4a" : "#0d2060"} />
                {s.win.map((w, k) => (
                  <rect key={k} className={w.flicker ? "synax-win" : undefined} x={w.x} y={w.y} width="14" height="10" rx="2" fill="#fdba74" opacity=".8" />
                ))}
              </g>
            );
          })}
        </g>

        {/* The shop floor: a conveyor with crates, a robot arm and a CNC machining centre */}
        <g>
          <rect x="860" y="1012" width="1100" height="80" fill="#06112e" opacity=".9" />
          <rect x="880" y="986" width="600" height="26" rx="6" fill="#1b3a8f" stroke="#7aa7e6" strokeOpacity=".5" strokeWidth="2" />
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={910 + i * 92} cy="999" r="8" fill="#0a1a4a" stroke="#7aa7e6" strokeOpacity=".5" strokeWidth="1.5" />
          ))}
          <g clipPath="url(#ms-belt)">
            <g className="synax-belt">
              {Array.from({ length: 6 }, (_, i) => (
                <g key={i} transform={`translate(${900 + i * 160},952)`}>
                  <rect width="70" height="34" rx="4" fill={i % 3 === 0 ? "#f97316" : "#3b63c4"} stroke="#9cc3f5" strokeOpacity=".6" strokeWidth="2" />
                  <path d="M0 12 H70" stroke="#ffffff" strokeOpacity=".3" strokeWidth="2" />
                </g>
              ))}
            </g>
          </g>

          {/* Robot arm over the conveyor */}
          <g transform="translate(1280,925)">
            <rect x="-48" y="50" width="96" height="12" rx="3" fill="#0a1a4a" stroke="#7aa7e6" strokeOpacity=".5" strokeWidth="2" />
            <rect x="-18" y="2" width="36" height="50" fill="#14275f" stroke="#7aa7e6" strokeOpacity=".5" strokeWidth="2" />
            <g className="synax-arm-a">
              <rect x="0" y="-10" width="140" height="20" rx="8" fill="#3b63c4" stroke="#9cc3f5" strokeOpacity=".7" strokeWidth="2" />
              <g transform="translate(140,0)">
                <g className="synax-arm-b">
                  <rect x="0" y="-8" width="116" height="16" rx="7" fill="#f97316" stroke="#fed7aa" strokeOpacity=".7" strokeWidth="2" />
                  <path d="M116 -14 H134 M116 14 H134 M134 -14 V14" fill="none" stroke="#fed7aa" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <circle r="13" fill="#0a1a4a" stroke="#fed7aa" strokeWidth="3" />
              </g>
            </g>
            <circle r="17" fill="#0a1a4a" stroke="#fed7aa" strokeWidth="3" />
            <circle r="5" fill="#fed7aa" />
          </g>

          {/* CNC machining centre */}
          <g transform="translate(1580,812)">
            <rect x="-6" y="196" width="40" height="10" rx="3" fill="#0a1a4a" />
            <rect x="196" y="196" width="40" height="10" rx="3" fill="#0a1a4a" />
            <rect width="230" height="200" rx="16" fill="#14275f" stroke="#7aa7e6" strokeOpacity=".6" strokeWidth="2" />
            <rect x="16" y="20" width="140" height="120" rx="10" fill="#0a1a4a" stroke="#9cc3f5" strokeOpacity=".6" strokeWidth="2" />
            <rect x="24" y="28" width="124" height="104" rx="6" fill="#12297a" />
            <rect x="60" y="28" width="26" height="30" fill="#3b63c4" />
            <g className="synax-spindle">
              <rect x="66" y="58" width="14" height="40" rx="3" fill="#9cc3f5" />
              <path d="M73 98 V108" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
              <circle cx="73" cy="110" r="4" fill="#fdba74" className="synax-sky-glow" />
            </g>
            <rect x="46" y="112" width="70" height="12" rx="3" fill="#3b63c4" />
            <rect x="172" y="20" width="42" height="120" rx="8" fill="#0a1a4a" stroke="#7aa7e6" strokeOpacity=".5" strokeWidth="2" />
            <rect x="178" y="28" width="30" height="34" rx="4" fill="#06112e" />
            <path d="M184 52 L190 44 L196 49 L203 38" fill="none" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="186" cy="84" r="5" fill="#f97316" className="synax-sky-glow" />
            <circle cx="202" cy="84" r="5" fill="#9cc3f5" />
            <circle cx="186" cy="104" r="5" fill="#9cc3f5" />
            <circle cx="202" cy="104" r="5" fill="#9cc3f5" />
            <rect x="16" y="156" width="198" height="30" rx="8" fill="#0a1a4a" opacity=".8" />
            <path d="M115 162 V180" stroke="#7aa7e6" strokeWidth="3" strokeLinecap="round" />
            <rect x="94" y="-14" width="12" height="34" rx="3" fill="#0a1a4a" />
            <circle cx="100" cy="-10" r="4" fill="#4ade80" className="synax-sky-glow" />
          </g>
        </g>
      </svg>
    </div>
  );
}
