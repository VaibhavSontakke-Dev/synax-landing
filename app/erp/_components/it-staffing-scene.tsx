/**
 * The IT Services & Consulting hero backdrop: a night scene drawn in the style of the Oil & Gas illustration, made for
 * IT staffing. Along the bottom, a skyline of office buildings with a scatter of warm lit windows (some flicker, like
 * people working late) and a communications tower whose orange beacon blinks and sends out signal rings. On either side
 * of the headline, a talent network: candidate and client nodes linked by fine lines, with orange pulses travelling
 * between them.
 *
 * Plain SVG (viewBox 1920×640) fitted to the hero's width and anchored to its bottom, so the skyline always sits on the
 * bottom edge, nothing is cut off at the sides, and the network stays beside the centred copy. All shapes are generated from fixed numbers, so the
 * server and the browser draw the same scene. Motion: globals.css ("IT staffing scene"); with reduced motion it stays
 * still and the pulses are hidden. Decorative, hidden from screen readers. Server component.
 */

/** A small deterministic random series (same scene on every render). */
function series(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

type Building = { x: number; w: number; h: number; tone: number };

/** Two rows of buildings: a paler row behind and a darker row in front. */
function skyline(seed: number, baseHeight: number, spread: number, minW: number, maxW: number): Building[] {
  const rnd = series(seed);
  const out: Building[] = [];
  let x = -20;
  while (x < 1940) {
    const w = Math.round(minW + rnd() * (maxW - minW));
    // Taller towers in the outer thirds, lower blocks under the centred headline.
    const centre = Math.abs(x + w / 2 - 960) / 960;
    const h = Math.round(baseHeight * (0.45 + 0.55 * centre) + rnd() * spread);
    out.push({ x, w, h, tone: rnd() });
    x += w + Math.round(4 + rnd() * 10);
  }
  return out;
}

const BACK = skyline(7, 170, 110, 46, 92);
const FRONT = skyline(19, 110, 90, 60, 120);

/** Windows on the front row: a regular grid per building, a few of them lit (and some of those flickering). */
function windowsFor(buildings: Building[], seed: number) {
  const rnd = series(seed);
  const lit: { x: number; y: number; flicker: boolean; delay: number }[] = [];
  for (const b of buildings) {
    for (let wy = 640 - b.h + 16; wy < 628; wy += 18) {
      for (let wx = b.x + 9; wx < b.x + b.w - 12; wx += 15) {
        const r = rnd();
        if (r < 0.14) lit.push({ x: wx, y: wy, flicker: r < 0.05, delay: Math.round(rnd() * 60) / 10 });
      }
    }
  }
  return lit;
}

const LIT = windowsFor(FRONT, 31);

/** The tower stands on the tallest front building in the right third. */
const TOWER_BASE = (() => {
  const right = FRONT.filter((b) => b.x > 1250 && b.x < 1700).sort((a, b) => b.h - a.h)[0] ?? FRONT[0];
  return { x: right.x + right.w / 2, y: 640 - right.h };
})();

/** The talent network: candidate nodes (left) and client nodes (right), with the links between them. */
const NODES = [
  { id: "a", x: 150, y: 150, r: 15 },
  { id: "b", x: 330, y: 95, r: 12 },
  { id: "c", x: 300, y: 250, r: 17 },
  { id: "d", x: 500, y: 175, r: 13 },
  { id: "e", x: 1420, y: 175, r: 13 },
  { id: "f", x: 1600, y: 95, r: 12 },
  { id: "g", x: 1630, y: 250, r: 17 },
  { id: "h", x: 1790, y: 150, r: 15 },
];
const node = (id: string) => NODES.find((n) => n.id === id)!;
const LINKS: [string, string, number][] = [
  ["a", "b", 0],
  ["a", "c", -1.4],
  ["b", "d", -0.6],
  ["c", "d", -2.2],
  ["e", "f", -0.9],
  ["e", "g", -1.8],
  ["f", "h", -0.3],
  ["g", "h", -2.6],
];
const linkPath = ([p, q]: [string, string, number]) => {
  const a = node(p), b = node(q);
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 26;
  return `M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`;
};

export function ItStaffingScene() {
  return (
    <svg
      className="synax-its-scene pointer-events-none absolute inset-0 size-full"
      viewBox="0 0 1920 640"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="synax-its-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24407f" />
          <stop offset="100%" stopColor="#172c5e" />
        </linearGradient>
        <linearGradient id="synax-its-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2f66" />
          <stop offset="100%" stopColor="#0e1c44" />
        </linearGradient>
        <radialGradient id="synax-its-beacon">
          <stop offset="0%" stopColor="rgb(255 214 160)" />
          <stop offset="45%" stopColor="rgb(255 150 60 / 0.6)" />
          <stop offset="100%" stopColor="rgb(255 120 40 / 0)" />
        </radialGradient>
      </defs>

      {/* Talent network beside the headline. */}
      <g className="synax-its-net">
        {LINKS.map((l, i) => (
          <path key={i} d={linkPath(l)} className="synax-its-link" />
        ))}
        {LINKS.map((l, i) => (
          <circle key={`p${i}`} r="3.5" className="synax-its-pulse">
            <animateMotion path={linkPath(l)} dur="3.2s" begin={`${l[2]}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {NODES.map((n, i) => (
          <g key={n.id} className="synax-its-node" style={{ animationDelay: `${-i * 0.55}s` }}>
            <circle cx={n.x} cy={n.y} r={n.r + 7} className="synax-its-node-halo" />
            <circle cx={n.x} cy={n.y} r={n.r} className="synax-its-node-ring" />
            {/* A person: head and shoulders. */}
            <circle cx={n.x} cy={n.y - n.r * 0.22} r={n.r * 0.3} className="synax-its-person" />
            <path
              d={`M${n.x - n.r * 0.55} ${n.y + n.r * 0.55} Q${n.x} ${n.y + n.r * 0.05} ${n.x + n.r * 0.55} ${n.y + n.r * 0.55}`}
              className="synax-its-person-body"
            />
          </g>
        ))}
      </g>

      {/* Skyline: paler back row, darker front row with lit windows. */}
      <g>
        {BACK.map((b, i) => (
          <rect key={i} x={b.x} y={640 - b.h - 40} width={b.w} height={b.h + 40} fill="url(#synax-its-back)" opacity={0.55 + b.tone * 0.25} />
        ))}
      </g>
      <g>
        {FRONT.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={640 - b.h} width={b.w} height={b.h} fill="url(#synax-its-front)" />
            <rect x={b.x} y={640 - b.h} width={b.w} height="2" fill="rgb(147 197 253 / 0.35)" />
          </g>
        ))}
        {LIT.map((w, i) => (
          <rect
            key={i}
            x={w.x}
            y={w.y}
            width="7"
            height="9"
            rx="1"
            className={w.flicker ? "synax-its-window synax-its-window-flicker" : "synax-its-window"}
            style={w.flicker ? { animationDelay: `${-w.delay}s` } : undefined}
          />
        ))}
      </g>

      {/* Communications tower with a blinking beacon and signal rings. */}
      <g>
        <path
          d={`M${TOWER_BASE.x - 16} ${TOWER_BASE.y} L${TOWER_BASE.x - 3} ${TOWER_BASE.y - 120} L${TOWER_BASE.x + 3} ${TOWER_BASE.y - 120} L${TOWER_BASE.x + 16} ${TOWER_BASE.y}`}
          className="synax-its-tower"
        />
        <path
          d={`M${TOWER_BASE.x - 12} ${TOWER_BASE.y - 30} L${TOWER_BASE.x + 12} ${TOWER_BASE.y - 30} M${TOWER_BASE.x - 8} ${TOWER_BASE.y - 70} L${TOWER_BASE.x + 8} ${TOWER_BASE.y - 70}`}
          className="synax-its-tower"
        />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={TOWER_BASE.x} cy={TOWER_BASE.y - 126} r="14" className="synax-its-signal" style={{ animationDelay: `${-k * 0.9}s` }} />
        ))}
        <circle cx={TOWER_BASE.x} cy={TOWER_BASE.y - 126} r="16" fill="url(#synax-its-beacon)" className="synax-its-beacon" />
        <circle cx={TOWER_BASE.x} cy={TOWER_BASE.y - 126} r="3.5" fill="rgb(255 226 180)" />
      </g>
    </svg>
  );
}
