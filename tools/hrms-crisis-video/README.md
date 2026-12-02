# HRMS film: "The Payday Shift" (source)

Source for `public/videos/hrms-payday-shift.mp4` (720p, the Watch overview button on the HRMS page) and the 1080p master
`video-exports/synax-hrms-payday-shift-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film made the same way as the
manufacturing films (`tools/mfg-crisis3-video/`), with Indian voices for everyone who speaks. No subtitles.

## Story (2 min 13 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:54) | **Payday, 06:50, the plant gate.** Line 2 starts at 07:00, but the morning shift will not start: last month's overtime is missing from their salary. The supervisor radios the production head; a customer calls for the first lot by noon. Then nobody's record agrees: the supervisor approved four hours each on paper slips, HR's register shows normal shifts, payroll ran from the attendance sheet, and two people were marked present on days they were not there. "Four records. And none of them agree!" Seven o'clock, the siren, Line 2 still stopped. |
| The root cause (0:54–1:08) | Flashback, "Last month": overtime slips are signed and pinned to the notice board by the gate. They never reach HR. A worker signs the gate register by hand, then again for a friend. |
| The turning point (1:08–1:19) | "The people were never the problem. The records were." A blue ripple, the Synax logo and seven linked HRMS areas. |
| The solution (1:19–1:49) | Six panels on the narrator's words: attendance from the biometric device (missing punch, late in, early out), overtime requested and approved with who and when, break pass with a limit for the floor, leave and holiday policies, payroll approved and locked behind a verification code, and the HRMS compliance dashboard (pending items). |
| The outcome (1:49–2:02) | The same morning with Synax: workers punch in at the biometric device, payroll confirms the overtime, "Start Line 2!", the barrier lifts. |
| Brand close | "STOP CHASING RECORDS. START TRUSTING THEM." and "Synax HRMS – Every shift, every hour, on one record." |

**Claims** come from the portal's HRMS module (checked on 2 December 2026): attendance statuses (on duty, missing punch, late
in, early out), biometric attendance, OT approval (requested vs approved, approved by and at), break pass (a limit of active
breaks, passes per week), leave policies (annual limit, carry forward, encashment) and the holiday calendar, payroll with
approvals and a code-based lock, and the HRMS compliance dashboard (pending leave approvals, offboarding, FNF, exit
interviews). The panels are illustrations with demo data, not portal screenshots. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Production Head | George with Omega |
| Shift Supervisor | Psi, faster |
| Machine Operator | Psi with George, slightly higher |
| Customer, on the phone | Omega with Michael, slightly lower, phone filter |
| HR Executive | Alpha (Indian female) with a little Emma |
| Payroll Executive | Beta (Indian female) with a little Emma |

## Files

`art.js` and `art3.js` are the rig and sets of the manufacturing films (unchanged copies); `art-h.js` adds this film's cast,
the plant gate and the HR desk. `director.js` is the timeline, `check.js` the layout checks (no screenshots), `sound.js` the
synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../hrms-crisis-video/clips.json ../hrms-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
