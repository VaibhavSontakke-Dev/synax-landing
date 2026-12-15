# Manufacturing film 4: "The Customer Audit" (source)

Source for `public/videos/manufacturing-crisis-4.mp4` (720p, the Watch overview 2 button on the Manufacturing ERP page) and
the 1080p master `video-exports/synax-manufacturing-crisis-4-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film made the
same way as film 3 (`tools/mfg-crisis3-video/`) and the HRMS and Staffing films, with Indian voices for everyone who speaks.
No subtitles. It shows the modules that film 3 does not: genealogy, live monitoring and OEE, maintenance, calibration, the
quality suite and the dispatch release.

## Story (2 min 17 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:55) | **The QC bench.** The customer's line rejected last night's batch: forty pieces oversize (the caliper reads 25.46 against 25.40 ± 0.02). The operator ran them on machine two, which gave an alarm but kept running. The customer's auditor calls: they arrive at eleven and want the lot, the machine and the gauge. Then nobody's record answers: the maintenance log book shows a service and no alarm, the gauge's calibration was due two weeks ago, the alarm is in the operator's notebook, and quality cannot trace the batch to its material lot. "Five questions. And no one record that answers them!" The auditor is at the gate. |
| The root cause (0:55–1:09) | Flashback, "Last Thursday": machine two raises a spindle alarm on the night shift, it is written in a notebook, the machine keeps running, the gauge is past its calibration date, and the batch is shipped. |
| The turning point (1:09–1:20) | "The problem was found. The evidence was lost." A blue ripple, the Synax logo and seven linked areas. |
| The solution (1:20–1:53) | Six panels on the narrator's words: quality genealogy (route card, machine, operator, material lot), live monitoring (the alarm logged, shift OEE), maintenance (an order raised, the machine's history), calibration (gauges, due this week, overdue), NCR and CAPA with customer complaints (PPAP and FAIR on file), and the dispatch release (final inspection, quality release, gate exit). |
| The outcome (1:53–2:05) | The same audit with Synax, at the dispatch bay: the auditor accepts the corrective action, "Send the replacement batch!", the truck leaves. |
| Brand close | "STOP SEARCHING FOR EVIDENCE. START SHOWING IT." and "Synax ERP – Every part, every machine, every check, on one record." |

**Claims** come from the portal's Manufacturing menu (read 2 December 2026): Quality Genealogy and the Traveler Timeline, Live
Monitoring, Downtime & Alarms and the Shift OEE Report, Maintenance, Calibration, NCR, CAPA, Customer Complaints, PPAP, FAIR,
Dispatch Releases and the Dispatch Gate Exit. The film does not say that an alarm raises a maintenance order by itself. The
panels are illustrations with demo data, not portal screenshots. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Quality Manager | Alpha (Indian female) with a little Emma |
| Maintenance Engineer | Psi |
| Machine Operator | Psi with George, slightly higher |
| Customer auditor | Omega with Michael, slightly lower (`aud` on the phone, `aud2` in person) |

## Files

`art.js`, `art3.js` and `art-h.js` are the rig and sets of the earlier films (unchanged copies); `art4.js` adds this film's
cast, the calibration sticker on the QC bench and the night-shift notebook. `director.js` is the timeline, `check.js` the
layout checks (no screenshots), `sound.js` the synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../mfg-crisis4-video/clips.json ../mfg-crisis4-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
