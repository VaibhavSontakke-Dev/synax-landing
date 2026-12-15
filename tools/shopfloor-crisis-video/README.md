# Shop Floor film: "The Hidden Hours" (source)

Source for `public/videos/shopfloor-hidden-hours.mp4` (720p, the Watch overview button on the Shop Floor & Machine
Monitoring page, `/products/shop-floor-machine-monitoring`) and the 1080p master
`video-exports/synax-shopfloor-hidden-hours-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film about Shop Floor & Machine
Monitoring only, with **sets of its own**: a production bay with five CNC machines (each with an andon light and a status
screen), a material pallet with a "waiting" sign and a wall board, and the planning room with a magnetic load chart. Indian
voices for everyone who speaks. No subtitles.

## Story (2 min 9 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:54) | **The planning room.** The customer wants 2,000 flanges by Friday and the load chart is full. The shift supervisor says every machine ran all night ("ALL RUNNING" on the shift report). The customer's purchase head calls: confirm by five o'clock or the order goes to another supplier. A countdown runs. The plant head asks where the hours went: the operator's machine waited two hours for material but the sheet says running, machine five stopped three times for a coolant alarm that nobody logged, and the setup on machine three took the morning. "Four answers. And not one of them from the machine!" One hour left. |
| The root cause (0:54–1:08) | Flashback, "Every shift": "Running" written on the shift sheet, M-2 waiting for material, M-5 in alarm, M-3 in setup, and the board still saying all running. |
| The turning point (1:08–1:18) | "The capacity was never missing. It was hidden." The wall board becomes the live machine board, the Synax logo and seven linked areas. |
| The solution (1:18–1:46) | Six panels on the narrator's words: live monitoring (running, setup, alarm), downtime and alarms (5.5 h stopped, 2.0 h waiting for material), the shift OEE report (61%), the operator login and job card with the machine's own count, the load chart (14 h free, the order fits), and maintenance and NC programs. |
| The outcome (1:46–1:57) | The same afternoon, the load chart shows free slots: "we can make two thousand by Thursday". "Confirm the order!" |
| Brand close | "STOP GUESSING CAPACITY. START SEEING IT." and "Synax Shop Floor – Every machine, every minute, on one record." |

**Claims** come from the page and the portal's Machines and Shop Floor menus (read 2 December 2026): Live Monitoring,
Downtime & Alarms, the Shift OEE Report, Operator Login, Operator Job Cards with machine counts the operator confirms, the
Load Chart and All Schedules, Maintenance and NC Programs. The film does not claim stop reasons are captured automatically.
The panels are illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Production Planner | Beta (Indian female) with a little Emma |
| Shift Supervisor | Psi |
| Customer purchase head, on the phone | Omega with Michael, slightly lower, phone filter |
| Machine Operator | Psi with George, slightly higher |
| Maintenance Engineer | Daniel with Psi, slightly lower |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-m.js` is this film's own: the machine row with the wall board and the planning room. `director.js` is the timeline,
`check.js` the layout checks (no screenshots), `sound.js` the synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../shopfloor-crisis-video/clips.json ../shopfloor-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
