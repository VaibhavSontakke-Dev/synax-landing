import { FlareFlame } from "./flare-flame";

/**
 * The Oil & Gas hero picture brought to life. The hero shows `/images/industry-oil-gas-calm.webp`: the original
 * 1920×1080 illustration with the three wind-turbine rotors removed (towers, power line and sky kept). This layer draws:
 *   - the burning gas flare (FlareFlame);
 *   - a rotor on each turbine, light blue with a light-orange border, starting at the original blades' angles and
 *     turning slowly, each at its own pace;
 *   - a few sparks drifting up from the flare;
 *   - the picture's brightest stars, twinkling.
 *
 * Placement follows the picture's `object-cover` at 60% 40% (PosterHero) with the same size-container maths as the
 * flare: `--s` is one picture pixel on screen. Positions are in picture pixels. Styles and motion: globals.css
 * ("Oil & Gas scene"); with reduced motion everything stays still. Decorative, hidden from screen readers.
 */

/** Hubs, blade length and the angle of the first blade in the original drawing (0° = straight up, clockwise). */
const ROTORS = [
  { x: 170, y: 490, len: 152, start: 11.5, period: 14 },
  { x: 390, y: 531, len: 124, start: 47.4, period: 11 },
  { x: 590, y: 560, len: 102, start: -39.3, period: 9 },
];

/** Sparks from the flare top: horizontal drift (picture px), duration and delay (s). */
const SPARKS = [
  { dx: -14, dur: 2.6, delay: 0 },
  { dx: 10, dur: 3.1, delay: -0.8 },
  { dx: -4, dur: 2.2, delay: -1.5 },
  { dx: 18, dur: 3.4, delay: -2.1 },
  { dx: -20, dur: 2.9, delay: -0.4 },
  { dx: 6, dur: 2.4, delay: -1.9 },
];

/** The picture's brightest stars. */
const STARS = [
  { x: 553, y: 105, d: 0 },
  { x: 1645, y: 307, d: -0.7 },
  { x: 1452, y: 393, d: -1.6 },
  { x: 1598, y: 444, d: -2.3 },
  { x: 1876, y: 474, d: -1.1 },
  { x: 1382, y: 407, d: -2.8 },
  { x: 1332, y: 625, d: -0.3 },
  { x: 346, y: 36, d: -1.9 },
];

/** One blade pointing up from the hub (0,0) to the tip at (0,-100), slightly curved like the drawing's. */
const BLADE = "M-3.2 -7 C-5.2 -24 -4.6 -55 -0.6 -100 L0.9 -100 C3.4 -62 5.6 -30 4.2 -7 Z";

export function OilGasMotion() {
  return (
    <>
      <FlareFlame />
      {/* The rotors sit ABOVE the hero's dark left-hand overlay (which would hide them behind the headline) and below the
          text; a light fill keeps the copy readable while the light-orange border carries the shape. */}
      <div className="synax-oil-layer pointer-events-none absolute inset-0 -z-[5]" aria-hidden="true">
        {ROTORS.map((r, i) => (
          <svg
            key={i}
            className="synax-oil-rotor"
            viewBox="-104 -104 208 208"
            overflow="visible"
            style={
              { "--x": r.x, "--y": r.y, "--len": r.len, "--start": `${r.start}deg`, animationDuration: `${r.period}s` } as React.CSSProperties
            }
          >
            {[0, 120, 240].map((a) => (
              <path key={a} d={BLADE} transform={`rotate(${a})`} className="synax-oil-blade" vectorEffect="non-scaling-stroke" />
            ))}
            <circle r="7.5" className="synax-oil-hub" vectorEffect="non-scaling-stroke" />
          </svg>
        ))}
      </div>
      <div className="synax-oil-layer pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        {SPARKS.map((p, i) => (
          <span
            key={i}
            className="synax-oil-spark"
            style={{ "--dx": p.dx, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` } as React.CSSProperties}
          />
        ))}
        {STARS.map((st, i) => (
          <span key={i} className="synax-oil-star" style={{ "--x": st.x, "--y": st.y, animationDelay: `${st.d}s` } as React.CSSProperties} />
        ))}
      </div>
    </>
  );
}
