# Rubber film: "The Wrong Batch" (source)

Source for `public/videos/rubber-wrong-batch.mp4` (720p, the Watch overview button on the Rubber Manufacturing page,
`/products/manufacturing-erp/rubber-manufacturing`, industry slug `rubber-polymer-moulding`) and the 1080p master
`video-exports/synax-rubber-wrong-batch-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film with sets, machines and
roles of the rubber industry only:

- **the compound mixing room**: an internal mixer (the ram working, the batch temperature), a two-roll mill with the rubber
  band on the front roll, the weighing bench with its scale and the accelerator bag, ingredient drums (carbon black,
  accelerator, sulphur, zinc oxide), NBR polymer bales, the compound bin with hand-written lot tags, the mixing register;
- **the press shop**: four hydraulic compression presses opening and closing with steam, heated moulds, cure timers and
  set times, a sticky note on press 4, trays of moulded oil seals;
- **the rubber lab**: a rheometer drawing its cure curve, a Shore A hardness tester, the spec card (70 ± 5), a cracked oil
  seal, the paper result slip, and a wall screen (the customer return; with Synax, the trace).

Roles: QA chemist, plant head, mixing operator, press operator, compound store keeper, the customer on the phone. Indian
voices. No subtitles.

## Story (2 min 26 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–1:02) | **18:00, the press shop, then the lab.** The customer's line has rejected our oil seals, cracking at fitment; hardness reads 78 Shore A on every sample against 70 ± 5. The customer: 8,000 seals on our line, tell us which are bad by eight o'clock or we stop the line and send them all back. A countdown runs. The mixing operator weighed by hand (the register says every weight was right), press 4 ran a shorter cure from a sticky note, the lab result for the compound lot is on a paper slip, and three batches went into one bin with hand-written labels. "Four records. And not one of them traces a seal to its batch!" One hour left. |
| The root cause (1:02–1:16) | Flashback, "Last week": the accelerator weighed by hand and written down from memory (the scale says 1.38 kg, the register 1.2 kg), the cure time changed on a sticky note, the lab result left on paper, three mix lots in one bin. |
| The turning point (1:16–1:28) | "The fault was in one batch. The record could not say which." The Synax logo and seven linked areas over the press shop. |
| The solution (1:28–1:59) | Six panels on the narrator's words: compound formulas (versioned, approved, ingredient by ingredient), mixing on the live scale (weight from the scale, within tolerance), the lab by compound lot (lot 12 rejected), moulds and cure recipes (versioned, press 4's recipe locked), the route card (moulding, post-cure, confirmed) and rubber traceability (seal batch, mix lot, accelerator lot). |
| The outcome (1:59–2:14) | The same evening in the lab: "Only mix lot twelve is affected. Six hundred seals, and we know exactly where they are." "Tell the customer to keep the line running!" The presses run on the right cure time. |
| Brand close | "STOP GUESSING WHICH BATCH. START KNOWING." and "Synax ERP for rubber – From the ingredient to the seal, on one record." |

**Claims** come from the portal's rubber suite as written on the Rubber page (compound formulas with versions and approval,
mixing orders weighed on the live scale within tolerance, lab pass or reject per compound lot, moulds and versioned cure
recipes, moulding and post-cure on the route card, rubber traceability from part to mix lot and ingredient lots). The
panels are illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| QA Chemist | Alpha (Indian female) with a little Emma |
| Customer, on the phone | Omega with Michael, slightly lower, phone filter |
| Mixing Operator | Daniel with Psi, slightly lower |
| Press Operator | Psi with George, slightly higher |
| Compound Store | Beta (Indian female) with a little Emma |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-r.js` is this film's own: the mixing room, the press shop and the rubber lab, and the QA chemist, mixing operator and
press operator. `director.js` is the timeline, `check.js` the layout checks (no screenshots), `sound.js` the synthesised
sound design and score (press steam added).

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../rubber-crisis-video/clips.json ../rubber-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
