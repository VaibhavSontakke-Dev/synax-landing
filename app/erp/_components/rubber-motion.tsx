/**
 * The Rubber & Polymer Moulding hero blueprint at work: a moulding cycle runs on the drawing. The hero shows
 * `/images/industry-rubber-open.webp` (the 1920×1080 blueprint with the mould's top plate removed); this layer draws:
 *   - the press: the top plate and its half-cavity (a copy cut from the original picture) come down onto the bottom
 *     half, hold while a warm cure glow fills the closed cavity, then rise again (a 6 s cycle);
 *   - the finished part: the orange part in the U-shaped fixture pulses as each press opens;
 *   - inspection: an orange highlight sweeps round the large O-ring, and the callout and cross-section circles pulse;
 *   - the process line: a dot travels along the orange step line.
 *
 * It is one SVG in picture coordinates (viewBox 0 0 1920 1080), placed with the picture's `object-cover` at 60% 40%
 * (PosterHero) using the same size-container maths as the other hero scenes, so every element sits on its drawing at
 * any screen size. Styles and motion: globals.css ("Rubber moulding cycle"); with reduced motion nothing moves and the
 * travelling dot is hidden. Decorative, hidden from screen readers. Server component.
 */

/** The orange step line's points (picture px), for the travelling dot. */
const STEP_LINE = "M560 975 L760 935 L980 975 L1200 930 L1420 975 L1640 935 L1840 975";

export function RubberMotion() {
  return (
    <div className="synax-rub-layer pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
      <svg className="synax-rub-svg" viewBox="0 0 1920 1080" overflow="visible">
        <defs>
          {/* The mould's top plate and its half-cavity, as drawn in the original picture. */}
          <clipPath id="synax-rub-top">
            <rect x="1184" y="174" width="463" height="157" />
          </clipPath>
          <radialGradient id="synax-rub-glow">
            <stop offset="0%" stopColor="rgb(255 190 110)" stopOpacity="0.95" />
            <stop offset="55%" stopColor="rgb(255 140 50)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="rgb(255 120 40)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Inspection: a highlight sweeping round the O-ring. */}
        <g className="synax-rub-sweep">
          <circle cx="800" cy="520" r="270" className="synax-rub-sweep-arc" />
        </g>
        {/* Pulses on the callout and the cross-section. */}
        <circle cx="529" cy="520" r="27" className="synax-rub-ping" />
        <circle cx="330" cy="300" r="120" className="synax-rub-ping synax-rub-ping-slow" />

        {/* Cure glow in the closed cavity (where the two halves meet). */}
        <ellipse cx="1415" cy="485" rx="95" ry="70" fill="url(#synax-rub-glow)" className="synax-rub-cure" />

        {/* The press: the top plate comes down and goes back up. */}
        <g className="synax-rub-press">
          <image href="/images/industry-rubber.webp" width="1920" height="1080" clipPath="url(#synax-rub-top)" />
        </g>

        {/* The finished part in the fixture pulses as the press opens. */}
        <circle cx="1365" cy="800" r="26" className="synax-rub-part" />

        {/* A dot travelling along the step line. */}
        <circle r="8" className="synax-rub-runner">
          <animateMotion path={STEP_LINE} dur="8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}
