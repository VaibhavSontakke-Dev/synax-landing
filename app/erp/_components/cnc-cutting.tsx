/**
 * A small cutting effect on the Precision CNC hero photo (`/images/precision.webp`, 1920×960, `object-cover` at 55% 50%
 * in the diagonal photo panel of DrawingHero): at the point where the cutter meets the metal (945, 598 in the photo)
 * a hot spot flickers, chips and sparks fly off in short falling arcs, and a faint highlight sweeps round the cutter
 * so it reads as spinning.
 *
 * The layer is a size container over the photo panel: `--s` is one photo pixel on screen and `--ox`/`--oy` where the
 * photo's top-left corner lands, so the effect stays on the cutter at any screen size. Styles and motion: globals.css
 * ("CNC cutting"); with reduced motion it is hidden. Decorative, hidden from screen readers. Server component.
 */

/** Chips: where each one lands relative to the cut (photo px), how long it flies and when it starts (s). */
const CHIPS = [
  { dx: -120, dy: 70, dur: 0.9, delay: 0 },
  { dx: -70, dy: 110, dur: 0.75, delay: -0.3 },
  { dx: 95, dy: 60, dur: 0.85, delay: -0.15 },
  { dx: 140, dy: 95, dur: 1, delay: -0.55 },
  { dx: -160, dy: 40, dur: 1.05, delay: -0.7 },
  { dx: 55, dy: 120, dur: 0.7, delay: -0.45 },
  { dx: -30, dy: 130, dur: 0.8, delay: -0.85 },
  { dx: 175, dy: 50, dur: 1.1, delay: -0.25 },
  { dx: -95, dy: 85, dur: 0.95, delay: -0.6 },
  { dx: 110, dy: 115, dur: 0.9, delay: -0.95 },
];

export function CncCutting() {
  return (
    <div className="synax-cnc-layer pointer-events-none absolute inset-0" aria-hidden="true">
      {/* A highlight sweeping across the cutter body: the tool is spinning. */}
      <span className="synax-cnc-spin" />
      {/* Heat at the cut. */}
      <span className="synax-cnc-hot" />
      {CHIPS.map((c, i) => (
        <span
          key={i}
          className="synax-cnc-chip"
          style={{ "--dx": c.dx, "--dy": c.dy, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
