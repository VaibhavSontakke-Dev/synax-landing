/**
 * A burning flare on top of the gas-flare stack in the Oil & Gas hero photo (`/images/industry-oil-gas.webp`,
 * 1920×1080). The photo's own flame is static; this draws an animated one exactly over it: the outer flame sways and
 * flickers from its base, a brighter core flickers on its own rhythm, and the glow around it breathes.
 *
 * Placement follows the photo's `object-cover` with `object-position: 60% 40%` (see PosterHero): the layer is a size
 * container, so `--s` (one photo pixel on screen) and the offsets can be worked out in CSS for any screen size. The
 * flame is drawn a little larger than the photo's so the static one never shows through. Styles and motion live in
 * globals.css ("Oil & Gas flare"); with reduced motion the flame simply stays still. Decorative, hidden from screen
 * readers. Server component.
 */
export function FlareFlame() {
  return (
    <div className="synax-flare-layer pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
      <span className="synax-flare-glow" />
      <svg className="synax-flare" viewBox="0 0 60 100" overflow="visible">
        <defs>
          <linearGradient id="synax-flare-outer" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ff6a13" />
            <stop offset="55%" stopColor="#ff8f2e" />
            <stop offset="100%" stopColor="#ffb54d" />
          </linearGradient>
          <linearGradient id="synax-flare-core" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#fff1c2" />
            <stop offset="100%" stopColor="#ffd36b" />
          </linearGradient>
        </defs>
        <g className="synax-flare-outer">
          <path
            fill="url(#synax-flare-outer)"
            d="M30 0C37 20 57 36 56 63C55 86 43 100 30 100C17 100 4 88 4 66C4 47 17 37 22 18C26 30 29 35 31 41C34 30 33 15 30 0Z"
          />
        </g>
        <g className="synax-flare-core">
          <path fill="url(#synax-flare-core)" d="M30 44C35 57 45 65 43 80C41 93 36 98 30 98C24 98 17 92 17 81C17 67 27 60 30 44Z" />
        </g>
      </svg>
    </div>
  );
}
