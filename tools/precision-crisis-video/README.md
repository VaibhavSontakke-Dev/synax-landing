# Precision film: "Every Piece Counts" (source)

Source for `public/videos/precision-every-piece.mp4` (720p, the Watch overview button on the Precision Components page,
`/products/manufacturing-erp/precision-components`) and the 1080p master `video-exports/synax-precision-every-piece-1080p.mp4`
(git-ignored). A stylised 2.5D dialogue film like the other films, but with **sets, machines and roles of its own** so it does
not look like the factory films: a VMC cell, a metrology lab with a CMM, the job-work inward bay and the job-work desk.
Indian voices for everyone who speaks. No subtitles.

## Story (2 min 21 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–0:56) | **Month end, the job-work desk.** The customer has put the payment on hold: they sent 2,000 forgings on challan and the invoices cover 1,700. Their materials manager calls: account for every piece by six o'clock, their ITC-04 closes today and the next lot waits. A countdown runs. The inward store keeper issued by the bin, not by the piece; the VMC setter's sheet says 600 but the machine counter says 612; the CMM inspector has 70 rejects in the red bin that nobody booked; fifty went back last week on a paper challan. "Four counts. And none of them add up!" One hour left. |
| The root cause (0:56–1:09) | Flashback, "Every week": forgings issued by the bin, counts copied from the machine to a shift sheet, rejects waiting in a red bin, returns on paper challans. |
| The turning point (1:09–1:20) | "The material never left. Its record did." A blue ripple over the VMC cell, the Synax logo and seven linked areas. |
| The solution (1:20–1:54) | Six panels on the narrator's words: customer material (challan, a Material ID per piece, the owner), the machine count (612 cycles proposed, confirmed by the operator), inspection (1,700 accepted, 70 rejected against the route card), the delivery challan for the 50 returned, the balance (1,700 invoiced, 180 in process, 70 rejected, 50 returned = 2,000), and the GST invoice, IRN, e-way bill and Tally voucher. |
| The outcome (1:54–2:08) | The same evening at the inward bay, every bin labelled with its Material IDs: the customer calls back, "every piece accounted for, your payment is released". "Tell them to send the next lot!" |
| Brand close | "STOP COUNTING TWICE. START COUNTING ONCE." and "Synax ERP – From the customer's forging to the GST invoice, on one record." |

**Claims** are the Precision page's own and the portal's (Customer Material, Material IDs, route cards with machine counts
the operator confirms, inspection with rejections against the job, delivery challans, the customer material balance, the
ITC-04 data pack, GST invoice, IRN, e-way bill, the Tally bridge). The film does not claim a CMM connection: it says
inspection results are recorded against the job. The panels are illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Job-Work Coordinator | Beta (Indian female) with a little Emma |
| Customer materials manager, on the phone | Omega with Michael, slightly lower, phone filter |
| Inward Store Keeper | Daniel with Psi, slightly lower |
| VMC Setter-Operator | Psi with George, slightly higher |
| CMM Inspector | Alpha (Indian female) with a little Emma |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (unchanged copies; the plant
office and the people come from there). `art-p.js` is this film's own: the VMC cell, the metrology lab, the inward bay, the
job-work desk and the four new roles. `director.js` is the timeline, `check.js` the layout checks (no screenshots),
`sound.js` the synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../precision-crisis-video/clips.json ../precision-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
