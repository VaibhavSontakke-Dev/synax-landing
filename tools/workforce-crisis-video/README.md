# Plant Workforce film: "The Empty Station" (source)

Source for `public/videos/workforce-empty-station.mp4` (720p, the Watch overview button on the Plant Workforce & HR page,
`/solutions/plant-workforce-hcm`) and the 1080p master `video-exports/synax-workforce-empty-station-1080p.mp4` (git-ignored).
A stylised 2.5D dialogue film with **sets of its own**: assembly line 3 at night (a moving conveyor, six workstations with
hanging tools and status plates, a press with a beacon, a target-versus-actual board), the night canteen (tea counter, the
break notebook, a clock) and the night shift office (the line 3 roster, the leave approvals tray). It is about who is on the
line, not pay (the HRMS film, "The Payday Shift", covers overtime and payroll). Indian voices. No subtitles.

## Story (2 min 8 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:55) | **22:30, assembly line 3.** The line has stopped: two stations are empty and the press on station 4 ran on its own. Four operators went for tea at the same time. The customer calls: the trucks load at six. A countdown runs. HR: the gate register says 48 inside, the biometric says 41. The supervisor: the break register is a notebook. HR: two operators were on leave tonight, the approval is still on the desk. The operator: nobody planned a cover for station 4. "Four records. And nobody knew who was on the line!" Midnight, 200 pieces behind. |
| The root cause (0:55–1:10) | Flashback, "Every night": the gate register signed by hand, breaks in a notebook, leave approved on paper after the shift began, and a roster that shows every station covered. |
| The turning point (1:10–1:20) | "The people were there. The plan was not." The Synax logo and seven linked HRMS areas over the line. |
| The solution (1:20–1:43) | Six panels on the narrator's words: biometric attendance (41 inside, 3 missing punches, 2 late in), the break pass (2 of 15 on break, a limit for line 3), leave approvals before the shift, 8 hours of overtime approved for cover, department KPIs, and line 3 tonight (stations 2 and 4 covered, output on plan). |
| The outcome (1:43–1:55) | The same night: every station covered, the board on plan. "Tell the customer the trucks load at six!" |
| Brand close | "STOP COUNTING HEADS. START SEEING THEM." and "Synax HRMS – Every punch, every break, every shift, on one record." |

**Claims** come from the portal's HRMS module (checked 2 December 2026): biometric attendance with missing punch and late in
flags, the break pass with a limit of active breaks, leave requests and approvals against your own policies, OT approval and
department KPIs. The panels are illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Night Shift Supervisor | Psi |
| Line Operator | Psi with George, slightly higher |
| HR Executive | Alpha (Indian female) with a little Emma |
| Customer logistics, on the phone | Omega with Michael, slightly lower, phone filter |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-w.js` is this film's own: assembly line 3, the canteen and the shift office. `director.js` is the timeline, `check.js`
the layout checks (no screenshots), `sound.js` the synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../workforce-crisis-video/clips.json ../workforce-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
