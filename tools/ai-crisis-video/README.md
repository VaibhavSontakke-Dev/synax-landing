# AI & Business Intelligence film: "The Nine O'Clock Question" (source)

Source for `public/videos/ai-nine-oclock.mp4` (720p, the Watch overview button on the AI & Business Intelligence page,
`/products/ai-business-intelligence`) and the 1080p master `video-exports/synax-ai-nine-oclock-1080p.mp4` (git-ignored). A
stylised 2.5D dialogue film with sets of its own:

- **the boardroom**: a glass room over the city in the morning, a wall screen with six reports and six answers, a clock that
  runs, paper everywhere; with Synax, the question typed on the screen, the answer lot by lot, the draft and its Approve
  button, the guests at the door;
- **the customer's car** on the highway, hills, trees and signs passing the window;
- **the records room**: racks of files under swinging lamps and the three things nobody saw; with Synax, six agents move
  along the racks and mark what they found.

Roles: managing director, reports analyst, stores, dispatch, accounts, and the customer's director. Indian voices. No
subtitles.

## Story (2 min 22 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:57) | The customer's director arrives at nine and wants to know which lots ship this week, or the next order goes to someone else. Six printed reports disagree. Two challans are past their return date, a packed lot has an open quality check that nobody mentioned, three payments are late, and the analyst needs two days to put it together. "We had every fact. And nobody saw them in time!" |
| The root cause (0:57–1:11) | Flashback, "Last week": the return date passes inside a file, the quality check waits in one inbox, the payment goes late, the reports are old by morning. |
| The turning point (1:11–1:20) | "The facts were there. Nobody was watching them." The Synax logo, seven linked areas and the agents along the racks. |
| The solution (1:20–1:54) | Six panels on the narrator's words: Ask Synax (an answer from live records), the challan agent (reminders drafted), dispatch readiness (5 of 6 lots, and what holds up the rest), receivables (follow-ups drafted), "You approve" (the AI only proposes; approved and recorded) and the dashboard. |
| The outcome (1:54–2:10) | The same morning: the question is typed, five lots are ready, one waits for a quality check, two reminders need approval. "Approved. Please, show our guests in!" |
| Brand close | "STOP SEARCHING FOR ANSWERS. START ASKING." and "Synax AI – It finds the problem and proposes the fix. You approve." |

**Claims** come from the AI & BI page (ask in plain language from live records; the challan, overdue, dispatch readiness,
receivables and quality agents; agents only propose, an approver with the right role decides, the decision is recorded in
the event history; dashboards). The film never shows the AI sending, changing or deciding anything: it says "drafted" and
"flagged", and the managing director approves. The panels are illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Managing Director | Beta (Indian female) with Emma |
| Reports Analyst | Psi with George, slightly higher |
| Customer's Director | Michael with Omega, slightly lower |
| Stores | Daniel with Psi, slightly lower |
| Dispatch | Alpha (Indian female) with a little Emma |
| Accounts | George with Omega |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-z.js` is this film's own: the three sets, the agents and the people. Each set has its own copy of the agents' gradients,
because a gradient inside a hidden set does not paint. `director.js` is the timeline, `check.js` the layout checks (no
screenshots), `sound.js` the synthesised sound design and score, `encode.js` stops if a frame is missing.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../ai-crisis-video/clips.json ../ai-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
