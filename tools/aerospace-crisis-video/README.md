# Aerospace & Defence film: "The First Article" (source)

Source for `public/videos/aerospace-first-article.mp4` (720p, the Watch overview button on the Aerospace & Defence page,
`/solutions/aerospace-defence`) and the 1080p master `video-exports/synax-aerospace-first-article-1080p.mp4` (git-ignored). A
stylised 2.5D dialogue film made the same way as the manufacturing, HRMS and Staffing films, with Indian voices for everyone
who speaks. No subtitles.

## Story (2 min 23 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:55) | **The FAI bench.** The customer's quality representative measures the first article of bracket BR-220: the bore reads 12.08 against 12.00 ± 0.02. It was machined to revision C; the drawing is revision D. Without the sign-off the 16:00 shipment cannot go, and the customer's programme calls: their assembly line needs the brackets tomorrow morning. A countdown runs. Engineering released revision D by email, the machinist's traveler and program say revision C, stores cannot match the material certificate to the lot, and quality signed a paper traveler. "Two revisions. And no proof of either!" The inspector leaves at four: two hours. |
| The root cause (0:55–1:10) | Flashback, "Two weeks ago": revision D arrives by email, the old traveler is printed from a shared folder, the machine program is never updated, and the material certificate goes into a box file. |
| The turning point (1:10–1:21) | "The part was made right. To the wrong revision." A blue ripple, the Synax logo and seven linked areas. |
| The solution (1:21–1:58) | Six panels on the narrator's words: contract review (requirements, drawing revision, PO accepted), part revisions and supersessions (revision D current), the route card with stage buy-offs and the NC program, the FAIR register (46 characteristics against revision D), genealogy (material lot, approved supplier, calibrated gauge), and NCR, CAPA and the release with the COC. |
| The outcome (1:58–2:10) | The same day with Synax, at the dispatch bay: "Revision D, first article complete. I am signing it off." "Load the shipment!" The truck leaves before 16:00. |
| Brand close | "STOP PROVING IT AFTER THE FACT. PROVE IT AS YOU BUILD." and "Synax ERP – Every revision, every part, every certificate, on one record." |

**Claims** come from the portal's Manufacturing menu (read 2 December 2026): Contract Review, Part Master revisions and Part
Supersessions, route cards with stage buy-offs, NC Programs, FAIR, Quality Genealogy, Calibration, Supplier Quality, NCR,
CAPA, Final Inspection & COC and Dispatch Releases. The film does not claim that old revisions are blocked automatically or
how the NC program is linked to the route card: it says they are in the same system. The panels are illustrations with
demo data, not portal screenshots. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Quality Manager | Alpha (Indian female) with a little Emma |
| Customer quality representative | Daniel with Psi, slightly lower |
| Customer programme, on the phone | Omega with Michael, slightly lower, phone filter |
| Engineering Lead | Beta (Indian female) with a little Emma |
| Machinist | Psi with George, slightly higher |
| Store Keeper | Alpha, Beta and Heart |

## Files

`art.js`, `art3.js`, `art-h.js` and `art4.js` are the rig and sets of the earlier films (unchanged copies). `director.js` is
the timeline (it relabels the part tag, the traveler tag, the dispatch board, the printed traveler and the certificate for
this film), `check.js` the layout checks (no screenshots), `sound.js` the synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../aerospace-crisis-video/clips.json ../aerospace-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
