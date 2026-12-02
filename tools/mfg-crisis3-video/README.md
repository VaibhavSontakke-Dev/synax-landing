# Manufacturing crisis film 3: "The Missing Forty" (source)

Source for `public/videos/manufacturing-crisis-3.mp4` (720p, the "Watch overview 3" button on the Manufacturing ERP page) and the
1080p master `video-exports/synax-manufacturing-crisis-3-1080p.mp4` (git-ignored). It is a stylised 2.5D film like films 1 and 2
(`tools/mfg-crisis-video/`, `tools/mfg-crisis2-video/`), with a new emergency and Indian voices for everyone who speaks.
No subtitles.

## Story (2 min 16 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:54) | **17:30, the dispatch bay.** The truck leaves at 18:00. Of 500 pieces only 460 are packed; two cartons are missing. The dispatch in-charge radios the manager. The customer calls: their line stops tonight, and it is their material. "Hold the truck!" Then nobody's record agrees: the operator's machine ran 500 cycles, the store keeper issued 500, the inspector put some aside on a slip, accounts cannot change the invoice. "Five departments. Five records." The search, the horn, "the driver cannot wait any more!" |
| The root cause (0:54–1:10) | Flashback, "That morning": 40 parts are set aside for rework on a paper slip. The crate is moved, the slip falls off, and the parts vanish from every register. |
| The turning point (1:10–1:22) | "The parts were never lost. The information was." A blue ripple, the Synax logo and seven linked areas. |
| The solution (1:22–1:53) | Six panels on the narrator's words: customer material (challan, Material ID), machine count confirmed by the operator, inspection (460 accepted, 40 rework, recorded against the order), the material balance, Synax AI proposing the next step (the manager approves), then packing, GST invoice, IRN and e-way bill. |
| The outcome (1:53–2:06) | The same evening with Synax: 500 of 500, the truck leaves. |
| Brand close | "DON'T SEARCH FOR ANSWERS. SEE THEM." and "Synax ERP – From the machine to the GST invoice." |

**Claims** are the website's own (`_data/live.ts`): challans and Material IDs, machine counts confirmed by the operator,
rejections kept against the job, the customer material balance, agents that only propose, and packing, GST invoice, IRN and
e-way bill in one flow. The panels are illustrations with demo data, not portal screenshots. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Manager | George with Omega, a little faster |
| Dispatch In-charge | Psi (sample 3), faster |
| Machine Operator | Psi with George (sample 4), slightly higher |
| Customer, on the phone | Omega with Michael (sample 2), slightly lower, phone filter |
| Store Keeper | Beta (Indian female) with a little Emma |
| Quality Inspector | Alpha (Indian female) with a little Emma |
| Accounts Executive | Alpha, Beta and Heart |

Word timings (`words.json`) are estimated from the recordings (pauses and word lengths), to about a tenth of a second; they drive
the mouths and the animation.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../mfg-crisis3-video/clips.json ../mfg-crisis3-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
