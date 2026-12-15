# IT Services film: "The Billing Day" (source)

Source for `public/videos/itservices-billing-day.mp4` (720p, the Watch overview button on the IT Services & Consulting page,
`/solutions/it-services-staffing`) and the 1080p master `video-exports/synax-itservices-billing-day-1080p.mp4` (git-ignored).
A stylised 2.5D dialogue film with sets of its own (a bright delivery floor, a glass war room) and **richer motion than the
other films** (this film only):

- people walk with a stride (`walkPose` / `walkTo` in `director.js`: the legs scissor, the arms swing, the body bobs);
- developers type, and the code on their laptops scrolls;
- kanban cards slide to the next column, the sprint burn-down redraws (over budget, then on track);
- the client's CFO talks on the war-room screen (drawn with the same rig, so the mouth follows the words);
- a tracking shot follows the project manager as she walks in;
- coloured wipes join the scenes.

It is about project delivery and billing (the Staffing film, "The Monday Go-Live", covers requirements, onboarding and
deployments). Indian voices. No subtitles.

## Story (2 min 16 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:56) | **Month end, the delivery floor.** The client has rejected the invoice: 1,240 hours billed, 1,080 approved. The client's CFO, on the war-room screen: fix it before the review at four, or the payment and the renewal are held. A countdown runs. The project manager's tracker says on budget (the hours are in a spreadsheet), the developer logs work in the team chat and fills the timesheet on Friday from memory, three consultants have been on the bench for three weeks, and finance billed from the estimate. "Four numbers. And not one of them agrees!" Thirty minutes left. |
| The root cause (0:56–1:10) | Flashback, "All month": work tracked in one place and hours in another, a work log typed into the chat ("done, 6h") that never reaches the timesheet, and an invoice built from the estimate. |
| The turning point (1:10–1:21) | "The team delivered. The record did not." The Synax logo, seven linked areas, the kanban moving and the burn-down back on track. |
| The solution (1:21–1:50) | Six panels on the narrator's words: the Work Tracker (daily meeting, tasks, project), timesheets and work logs (1,080 hours approved, development costs recorded), billing and budget, resource allocation (22 deployed, 3 on the bench moving to the new project), the PM dashboard (margin, project health) and the client review (hours matched, invoice accepted). |
| The outcome (1:50–2:03) | The same afternoon in the war room: the CFO, smiling, "The hours match our approvals. We will release the payment." "Move the three consultants to the new project!" |
| Brand close | "STOP RECONCILING AT MONTH END. DELIVER ON ONE RECORD." and "Synax Work & Delivery – From the first task to the invoice, on one record." |

**Claims** come from the Work & Delivery product and the IT Services page (Work Tracker with daily activity and meetings,
projects against requirements and SOWs, timesheets, work logs and development costs, the project billing tracker and budget
planner, PM / PC dashboards and profitability, resource allocation). The film does not claim the invoice is generated
automatically from timesheets. The panels are illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Delivery Head | George with Omega |
| Project Manager | Beta (Indian female) with a little Emma |
| Finance Executive | Daniel with Psi, slightly lower |
| Client CFO, on the video call | Omega with Michael, slightly lower, phone filter |
| Developer | Psi with George, slightly higher |
| Resource Manager | Alpha (Indian female) with a little Emma |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-i.js` is this film's own: the delivery floor and the war room, and the project manager. `director.js` is the timeline
with the motion helpers, `check.js` the layout checks (no screenshots), `sound.js` the synthesised sound design and score
(footsteps, keyboard, wipes). The template adds the `#wipe` band.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../itservices-crisis-video/clips.json ../itservices-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
