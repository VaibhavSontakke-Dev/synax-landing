# Asset Management film: "Who Has the Laptop?" (source)

Source for `public/videos/asset-who-has-it.mp4` (720p, the Watch overview button on the Asset Management page,
`/products/asset-management`) and the 1080p master `video-exports/synax-asset-who-has-it-1080p.mp4` (git-ignored). A stylised
2.5D dialogue film with the moving camera of the Why Synax and Work & Delivery films. Sets of its own:

- **the sales office**: the old laptop sheet on the wall screen, a street window where the taxi pulls up; with Synax, the search,
  the four counts and the laptop found;
- **the storeroom**: eighteen items that fall off the shelves when the door opens, and fly back with an asset code each;
- **the hall**: six desks and one laptop that passes along them, first with "Later!" over every desk, then with its record
  growing at each stop.

## Story (2 min 8 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:47) | A salesperson's laptop dies an hour before the taxi to the airport. The company bought sixty laptops. The storeroom gives four empty boxes, the sheet says team two has six spares (they gave them back), one left with an employee in March, and the dead one's warranty ended last week. "Sixty laptops. And we cannot find one!" The taxi arrives. |
| The root cause (0:47–1:01) | "How they go missing": from the store to a desk, from team to team, and everyone will write it down later. |
| The turn (1:01–1:13) | "The laptops were never lost. Only the record was." The storeroom puts itself right. |
| The solution (1:13–1:41) | The same journey on record: register (make, model, serial, code), purchase and warranty, assign, return with its condition, history, search. |
| The outcome (1:41–1:57) | "Three laptops are available. This one is assigned to you." The salesperson runs for the taxi and makes the flight. |
| Brand close | "STOP ASKING WHO HAS IT. START KNOWING." and "Synax Asset Management – From the day you buy it, to the day it comes back." |

**Claims** come from the Asset Management page (one register with a generated asset code, make, model and serial number;
purchase date and warranty expiry; assignment with issue and expected return dates; return with condition; history with who
did it; status available, assigned, lost or retired; search). The film does not claim warranty alerts, barcodes or live
location, and it is about what employees hold, not plant machinery. Demo data, no names, no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line. The narrator is
Lewis with Omega (sample 14, lewis-indian, the house voice); the salesperson Psi with George; the office admin Alpha with a
little Emma; the head of sales George with Omega; IT Daniel with Psi; HR Beta with Emma; accounts Michael with Omega.

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there). `art-e.js`
is this film's own: the three sets and their people. `director.js` is the timeline (`PASS` and `RIDE` say where the laptop
is), `check.js` the layout checks (no screenshots), `sound.js` the synthesised sound design and score, `encode.js` stops if a
frame is missing.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../asset-crisis-video/clips.json ../asset-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium; 1.65.1 matches the browser already on this computer), `ffmpeg-static`
and `@fontsource/inter`, copy these files and `assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
