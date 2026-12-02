# Staffing film: "The Monday Go-Live" (source)

Source for `public/videos/staffing-monday-golive.mp4` (720p, the Watch overview button on the Staffing & Resource Management
page) and the 1080p master `video-exports/synax-staffing-monday-golive-1080p.mp4` (git-ignored). A stylised 2.5D dialogue
film made the same way as the manufacturing and HRMS films, set at an IT services firm, with Indian voices for everyone who
speaks. No subtitles.

## Story (2 min 11 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:55) | **Monday, 09:30, the delivery floor.** A client goes live at 11:00. Two consultants have not joined, and one consultant's contract ended on Friday with nobody telling him what is next. The client calls: the invoice bills hours they never approved, and where is the team? Then nobody's record agrees: the recruiter's sheet says both candidates joined, onboarding was never finished (no laptop, no client access), accounts built the invoice from timesheet emails, and a replacement was promised on a chat message. "Four teams. And four versions of the truth!" At 10:30 the client is on the line again. |
| The root cause (0:55–1:09) | Flashback, "Three weeks ago": the requirement arrives by email and the SOW is saved to a folder, a replacement is promised on a chat message, and timesheets are approved in reply-all threads. |
| The turning point (1:09–1:21) | "The people were ready. The process was not." A blue ripple, the Synax logo and seven linked staffing areas. |
| The solution (1:21–1:47) | Six panels on the narrator's words: customer, requirement and SOW on one record; the candidate pipeline (candidates, interviews, offers, joined); onboarding and deployment; timesheets approved by the client; invoices and payments; performance and risk, with a replacement approved. |
| The outcome (1:47–2:00) | The same Monday with Synax: the replacement is deployed, the client approved the timesheets, three of three consultants, "Tell them we go live!" |
| Brand close | "STOP CHASING UPDATES. START TRUSTING THEM." and "Synax Staffing – From requirement to invoice, on one record." |

**Claims.** The Staffing pages of the portal did not open for this login (they return to Home), so the film shows only what
the portal's Staffing menu lists (Dashboard, Masters, Customers, Requirements, SOW, Candidates, Interviews, Offers,
Onboarding, Deployments, Work Logs, Timesheets, Invoices, Payments, Performance & Risk, Replacements, Approvals, Reports,
Audit Trail) and what the website already says about Staffing. It makes no claim about how a screen works inside (no
automatic matching, no field-level detail). The panels are illustrations with demo data, not portal screenshots. No names
and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Delivery Manager | George with Omega |
| Recruiter | Beta (Indian female) with a little Emma |
| Consultant | Psi with George, slightly higher |
| Client, on the phone | Omega with Michael, slightly lower, phone filter |
| Onboarding Executive | Alpha (Indian female) with a little Emma |
| Accounts Executive | Daniel with Psi |

## Files

`art.js`, `art3.js` and `art-h.js` are the rig and sets of the earlier films (unchanged copies); `art-s.js` adds this film's
cast, the delivery floor, the meeting room and the onboarding desk. `director.js` is the timeline, `check.js` the layout
checks (no screenshots), `sound.js` the synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../staffing-crisis-video/clips.json ../staffing-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
