# Why Synax film: "Five Tools, One Order" (source)

Source for `public/videos/why-synax-one-order.mp4` (720p, both Watch overview buttons on `/why-synax`, the "Why Synax" tour)
and the 1080p master `video-exports/synax-why-synax-one-order-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film about the
whole product rather than one module, with more motion than the others:

- three visitors walk in and the coordinator runs in with the news;
- **the run**: one tracking shot down a corridor about 6,000 px long, past six desks, with pillars passing close to the lens, and more
  paper in the coordinator's arms after every desk;
- three numbers circle the managing director's head while the pile goes everywhere;
- **the tools**: five boxes drop in, bounce and shake the picture, their cables tangle and turn red, then they spiral into one
  and Synax appears with six areas in orbit;
- **the ride**: the same corridor again, one line through every desk, the order gliding along it, a card sliding in at each desk
  and a progress bar on top.

## Story (2 min 15 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:52) | An auditor, a customer and a banker arrive together and all want order 41: which material, how many, the invoice. The coordinator runs from desk to desk: stores say 500, the machines say 480, attendance is still syncing, accounts billed 512. "Which one is my order?" "Sir, they are still waiting!" |
| How it happened (0:52–1:08) | "It did not start this way." A sheet, a system for the machines, an app for attendance, a tool for GST, another for accounts. "Each one solved a problem. Together, they made a new one." |
| The turn (1:08–1:17) | "You do not need a sixth tool. You need one place for all the work. That is why there is Synax." |
| The ride (1:17–1:46) | Material accounted to the last piece; the machine's count, confirmed by the operator; inspection and the certificate with the same order; attendance and overtime in the same workspace; the GST invoice, e-way bill and Tally bridge; Synax AI proposing the fix, approved by a person. |
| One answer (1:46–2:03) | "Order forty-one. The material, the count, the certificate and the invoice. One record." The customer: "That is everything we asked for!" Free for companies with fewer than 50 employees. |
| Brand close | "STOP JOINING FIVE TOOLS. START RUNNING ONE BUSINESS." and "Synax ERP – Built by manufacturers, for manufacturers." |

**Claims** come from `app/erp/_data/live.ts` (the three pillars, pricing) and the Why Synax page (one workspace, compliance and
Tally bridge, customer material, machines that report, AI with an approver, free for SMEs under 50 employees). No competitor
is named and no time saving is claimed. The numbers are demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line. The narrator is
Lewis with Omega (sample 14, lewis-indian, the house voice); the managing director George with Omega; the coordinator Alpha
with a little Emma; the auditor Daniel with Psi; the customer Beta with Emma; the banker Michael with Omega; stores Psi with
George; the machine shop Omega with Daniel; HR Beta with Alpha; accounts Psi with George, slightly lower.

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there). `art-v.js`
is this film's own: the lobby, the corridor and the tools. `director.js` is written for this film: `path()` gives the position
and speed of the runner and of the order, the camera follows them (`track`), and the corridor has four layers with the
pillars in front. `check.js` has the layout checks (no screenshots), `sound.js` the synthesised sound design and score,
`encode.js` stops if a frame is missing.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../why-synax-video/clips.json ../why-synax-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
