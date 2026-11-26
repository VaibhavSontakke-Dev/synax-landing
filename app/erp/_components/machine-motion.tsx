/**
 * The Industrial Machinery hero photo (`/images/industry-machinery.webp`, a 1920×1080 blueprint, shown with
 * `object-cover` at 60% 40% in PosterHero) set to work, in the orange of the small gear: the pump's impeller spins,
 * the large gear and the small orange gear turn against each other (opposite directions, the small one faster in line
 * with its fewer teeth), and the highlighted status dot on the timeline pulses.
 *
 * Each moving part is a circular copy of its own area of the same picture, laid exactly over it and rotated, so the
 * part itself turns. The pump and the large gear are drawn in light blue in the picture; an SVG filter
 * (`#synax-orange-lines`) keeps only their bright line work and paints it orange, so they match the small gear
 * (the dark background and the faint grid drop out, so no tinted patch shows). The pump housing, base and couplings
 * get one fixed orange copy; the impeller and the large gear carry theirs on the rotating copy.
 *
 * The layer is a size container: `--s` is one picture pixel on screen and `--ox`/`--oy` where the picture's top-left
 * corner lands, so every part stays on its drawing at any screen size. Areas are given in picture pixels. Styles and
 * motion: globals.css ("Machinery at work"); with reduced motion nothing moves. Decorative, hidden from screen readers.
 * Server component.
 */
const PARTS = [
  // Large gear first, so the small gear (which meshes into it) is drawn on top.
  { id: "gear", cx: 1430, cy: 540, r: 256, className: "synax-mach-gear-lg", orange: true },
  { id: "gear-sm", cx: 1713, cy: 290, r: 152, className: "synax-mach-gear-sm", orange: false },
  { id: "impeller", cx: 855, cy: 648, r: 90, className: "synax-mach-impeller", orange: true },
];

/** The fixed parts of the pump (housing, outlet, base, shaft and couplings), as a box in picture pixels. */
const PUMP = { x: 676, y: 356, w: 570, h: 510 };

export function MachineMotion() {
  return (
    <div className="synax-mach-layer pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
      {/* Keeps only the picture's bright line work and paints it orange (alpha from brightness, dark areas dropped). */}
      <svg width="0" height="0" className="absolute" focusable="false">
        <filter id="synax-orange-lines" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.62  0 0 0 0 0.26  0.3 0.6 0.1 0 -0.36" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="2.4" intercept="0" />
          </feComponentTransfer>
        </filter>
      </svg>

      {/* The pump's fixed parts in orange (under the rotating impeller and gear, which cover their own areas). */}
      <span
        className="synax-mach-box synax-mach-tint"
        style={{ "--bx": PUMP.x, "--by": PUMP.y, "--bw": PUMP.w, "--bh": PUMP.h } as React.CSSProperties}
      />

      {PARTS.map((p) => (
        <span
          key={p.id}
          className={`synax-mach-part ${p.className}`}
          style={{ "--cx": p.cx, "--cy": p.cy, "--r": p.r } as React.CSSProperties}
        >
          {/* Its line work in orange, turning with it. */}
          {p.orange ? <span className="synax-mach-tint synax-mach-tint-fill" /> : null}
        </span>
      ))}
      {/* The highlighted step on the timeline (the large orange dot) sends out a soft pulse. */}
      <span className="synax-mach-ping" style={{ "--cx": 1420, "--cy": 975, "--r": 18 } as React.CSSProperties} />
    </div>
  );
}
