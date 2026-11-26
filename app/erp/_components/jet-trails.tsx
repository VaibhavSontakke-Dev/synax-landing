"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * The Aerospace & Defence hero photo (`/images/aerospace.webp`, 1920×1280, `object-cover` at 70% 50%) made to feel in
 * flight: the whole photo drifts and bobs very slightly, and a soft exhaust trail streams back from each visible
 * engine of the business jet and the Rafale. (The drone's exhaust is not visible in the photo, so it has none.)
 *
 * The trails sit in the same drifting layer as the photo, so they move with the jets. The layer is a size container:
 * `--s` is one photo pixel on screen, `--ox`/`--oy` where the photo's top-left corner lands, so each trail is pinned to
 * its nozzle at any screen size. Each trail is given in photo pixels: nozzle position, length, thickness, the angle it
 * streams back at (the jet's climb), and a delay so they do not pulse together. Styles and motion: globals.css
 * ("Aerospace jets"); with reduced motion the photo and trails stay still. The trails fade in only once the photo has
 * loaded, so they never float on the empty navy background.
 */
const TRAILS = [
  // Business jet: the exhausts at the BACK of its two side engines, where each casing tapers into the tail (the round
  // openings at the front are the air intakes). Climbing at about 9°.
  // Upper engine: its rear end, on the engine's centre line where it tucks under the tail stripe.
  { x: 600, y: 327, len: 330, h: 15, angle: -9, delay: 0 },
  // Lower engine: the small dark exhaust oval at the back of the casing (left of the registration).
  { x: 550, y: 405, len: 310, h: 15, angle: -9, delay: -0.9 },
  // Rafale: the lips of its twin rear-facing nozzles. Climbing at about 11°.
  { x: 770, y: 724, len: 380, h: 19, angle: -11, delay: -0.4 },
  { x: 791, y: 766, len: 360, h: 19, angle: -11, delay: -1.3 },
];

const vars = (tr: (typeof TRAILS)[number]) =>
  ({ "--x": tr.x, "--y": tr.y, "--len": tr.len, "--h": tr.h, "--a": `${tr.angle}deg` }) as React.CSSProperties;

export function JetTrails({ alt }: { alt: string }) {
  const [ready, setReady] = useState(false);
  const readyAttr = ready ? "true" : undefined;
  return (
    <>
      <div className="synax-jets-layer pointer-events-none absolute inset-0 -z-20" data-ready={readyAttr}>
        <div className="synax-jets-drift absolute inset-0">
        <Image
          src="/images/aerospace.webp"
          alt={alt}
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-[70%_50%]"
          onLoad={() => setReady(true)}
          ref={(img) => {
            // Already loaded from the cache before React attached onLoad.
            if (img?.complete && img.naturalWidth > 0) setReady(true);
          }}
        />
        {TRAILS.map((tr, i) => (
          <span key={i} className="synax-jet-trail" aria-hidden="true" style={{ ...vars(tr), animationDelay: `${tr.delay}s, ${tr.delay}s` }} />
        ))}
        </div>
      </div>
      {/* The exhaust flames, in their own layer ABOVE the hero's navy overlay (which would swallow the orange) and below
          the text. It runs the identical drift, started at the same moment, so the flames stay on the nozzles. */}
      <div className="synax-jets-layer pointer-events-none absolute inset-0 -z-[5]" data-ready={readyAttr} aria-hidden="true">
        <div className="synax-jets-drift absolute inset-0">
          {TRAILS.map((tr, i) => (
            <span key={i} className="synax-jet-flame" style={{ ...vars(tr), animationDelay: `${tr.delay * 0.37}s` }} />
          ))}
        </div>
      </div>
    </>
  );
}
