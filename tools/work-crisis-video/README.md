# Work & Delivery film: "Ninety Percent Done" (source)

Source for `public/videos/work-ninety-percent.mp4` (720p, the Watch overview button on the Work & Delivery Management page,
`/products/work-delivery-management`) and the 1080p master `video-exports/synax-work-ninety-percent-1080p.mp4` (git-ignored).
A stylised 2.5D dialogue film, with the moving camera of the Why Synax film. It is about knowing what is really done; the IT
Services film ("The Billing Day") has the rejected invoice. Sets of its own:

- **the hospital lobby**: glass doors, the booking screen with its login error; with Synax, the doors slide open and patients walk in;
- **the project room**: a wall of forty sticky notes that curl and drop off, and a gauge that says 90%; with Synax, the same
  forty notes fly into the Work Tracker's three columns, then move across to Done while the gauge counts them;
- **the flashback**: a phone whose chat scrolls a blocker away, two teams drawing the same screen, and a 90% that turns into "?".

## Story (2 min 13 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:57) | A hospital's booking system goes live at eight tomorrow with 400 patients booked, and the login page does not work, though the report says ninety percent. The hospital wants an answer by six. The head of delivery walks along the team: a blocker was written in the chat, the reminder screen was built twice, a ticket has been in an inbox for nine days, and the project manager wrote ninety percent because everyone said so. "Ninety percent of what?" |
| The root cause (0:57–1:08) | Flashback, "Three weeks earlier": notes, the chat, the same screen twice, and ninety percent as a feeling. |
| The turn (1:08–1:18) | "The team was never slow. Nobody could see all of the work." The notes fly into the tracker: 12 of 40 really done. |
| The solution (1:18–1:46) | Six cards while the tasks move behind them: the project with its SOW, the Work Tracker (owner, progress, blockers), the daily meeting, support tickets with a time limit, timesheets and costs, and the dashboard. |
| The outcome (1:46–2:01) | "Forty of forty tasks are done." "Then open the doors. We are going live!" |
| Brand close | "STOP GUESSING HOW MUCH IS DONE. START SEEING IT." and "Synax Work & Delivery – From the first task to the final bill." |

**Claims** come from the Work & Delivery page (Work Tracker with tasks, owners, progress and blockers; projects against customer
requirements and SOWs; daily meetings kept with the work; SLA-based support tickets; timesheets, work logs and development
costs; PM and PC dashboards; the project billing tracker). Demo data, no names, no money amounts. The hospital is fictional.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line. The narrator is
Lewis with Omega (sample 14, lewis-indian, the house voice); the head of delivery George with Omega; the coordinator Alpha with
a little Emma; the hospital administrator Beta with Emma; team A's developer Psi with George; team B's Beta with Alpha; support
Daniel with Psi; the project manager Michael with Omega.

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there). `art-d.js`
is this film's own: the three sets and their people. `director.js` is the timeline (`DONE_AT` says when each task is really
done), `check.js` the layout checks (no screenshots; one line about the pulsing "Blocker" row is expected), `sound.js` the
synthesised sound design and score, `encode.js` stops if a frame is missing.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../work-crisis-video/clips.json ../work-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
