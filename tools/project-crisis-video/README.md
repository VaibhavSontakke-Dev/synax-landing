# Project Management film: "The Contract That Ended on Friday" (source)

Source for `public/videos/project-ended-friday.mp4` (720p, the Watch overview button on the Project Management page,
`/products/project-management`, and its card in the Products popup) and the 1080p master
`video-exports/synax-project-ended-friday-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film with the moving camera of the
Why Synax, Work & Delivery and Asset Management films. Sets of its own:

- **the depot gate**: a metro depot in the rain, the barrier down and the badge reader red; with Synax, the sun, the barrier up,
  the team walking in, and the test train running at night;
- **the project office**: a wall timeline of five projects, one of which ended on Friday; with Synax, the signal and the renewal;
- **the calendar**: the contract goes into an email, the email into a folder, and a calendar sheds its thirty pages; with Synax,
  the days line up and the first one rings;
- **the line**: a metro line with six stations. The project is the train.

## Story (2 min 10 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:45) | Monday, rain. Twelve engineers are locked out of a metro depot: "Your contract ended on Friday." The first test train runs tonight and the client gives them until noon. The contract is in an email to somebody who left, the project manager thought sales was renewing it, four people gave no timesheets and two invoices never went out. "And nobody was warned!" |
| The root cause (0:45–0:56) | "Thirty days earlier": the date was in a contract, in an email, in a folder, and the days went by. |
| The turn (0:56–1:09) | "Contracts do not end suddenly. They run out quietly." The thirty days line up. |
| The solution (1:09–1:40) | Six stations: the project, its contract, the team, what the timesheets have earned, billing, and the signals. |
| The outcome (1:40–1:58) | "This contract ends in thirty days. The renewal is ready for you." Signed; the gate opens; that night, the train runs. |
| Brand close | "STOP FINDING OUT ON THE LAST DAY. START KNOWING IN TIME." and "Synax Project Management – From the contract, to the money received." |

**Claims** come from the Project Management page (project setup with client, location and status; dates, working hours, value
and invoice cycle with the signed contract uploaded; the named managers and coordinator; earned from timesheets against the
contract; billed, received and outstanding; signals for missing timesheets, earnings behind pace and contracts ending within
30 days). People prepare, sign and send the renewal: the film does not claim that Synax renews contracts, signs them or
opens gates. Demo data, no names, no money amounts. The metro is fictional.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line. The narrator is
Lewis with Omega (sample 14, lewis-indian, the house voice); the team lead Psi with George; the guard Daniel with Psi; the
client Beta with Emma; the director George with Omega; the coordinator Alpha with a little Emma; the project manager
Michael with Omega; finance Beta with Alpha.

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there). `art-j.js`
is this film's own: the four sets and their people. `director.js` is the timeline (`RIDE` says where the train is), `check.js`
the layout checks (no screenshots), `sound.js` the synthesised sound design and score (with rain), `encode.js` stops if a
frame is missing.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../project-crisis-video/clips.json ../project-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium; 1.65.1 matches the browser already on this computer), `ffmpeg-static`
and `@fontsource/inter`, copy these files and `assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
