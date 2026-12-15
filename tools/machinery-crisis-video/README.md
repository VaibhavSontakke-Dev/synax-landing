# Industrial Machinery film: "Four Versions of One Pump" (source)

Source for `public/videos/machinery-four-versions.mp4` (720p, the Watch overview button on the Industrial Machinery &
Equipment page, `/solutions/industrial-machinery-equipment`) and the 1080p master
`video-exports/synax-machinery-four-versions-1080p.mp4` (git-ignored). A stylised 2.5D dialogue film with sets, machines and
roles of a pump maker:

- **the town's pumping station** (the customer): blue water mains, two motor-and-pump sets, one failed and leaking under a
  red lamp, the reservoir level falling on the wall; with Synax, the new pump running and the level rising;
- **the pump assembly bay**: an overhead crane lowering the impeller onto an upright shaft, where it jams (bore 48, shaft
  50) and, with Synax, goes down to its seat; the baseplate waiting for its pump; the dispatch door with the truck;
- **the heavy machine shop**: a horizontal boring mill with its stack light and status screen, the machine plan on a
  whiteboard with two jobs in one slot, and the two spreadsheets that disagree.

Roles: assembly lead, plant head, design engineer, production planner, machinist, accounts, and the town's station engineer.
Indian voices. No subtitles.

## Story (2 min 30 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–1:01) | The town's second pump has failed and the reservoir is falling. At our plant the impeller jams on the shaft of the new pump, which must be on the truck by ten tonight or the town has no water in the morning. A countdown runs. Design changed the shaft in one spreadsheet and the shop had the old one; the whiteboard has two jobs on the boring mill; the mill has been down since four and nobody told the office; accounts is still typing the parts in. "Four versions of one pump. And not one of them is right!" Three hours left. |
| The root cause (1:01–1:16) | Flashback, "Last month": the shaft size changes in one spreadsheet, two jobs are written on one machine, the mill stops, accounts types every part again. |
| The turning point (1:16–1:28) | "Everyone knew their work. They were just not looking at the same pump." The Synax logo and seven linked areas, while the impeller goes down to its seat. |
| The solution (1:28–2:01) | Six panels on the narrator's words: part master and BOM with its routing, the route card released against that BOM, the machine schedule (the two jobs one after the other), live machines (counts confirmed by the operator, downtime), inspection, and the GST invoice with the Tally bridge. |
| The outcome (2:01–2:16) | The same evening: "The impeller is seated, sir. Fifty on fifty." The truck leaves, the pump runs at the station and the reservoir rises. |
| Brand close | "STOP BUILDING FROM FOUR VERSIONS. START BUILDING FROM ONE." and "Synax ERP for industrial machinery – From the part to the invoice, on one record." |

**Claims** come from the Industrial Machinery page and the Manufacturing ERP modules (part masters, BOMs and operation
routing, route cards released against the BOM, machine scheduling, machine counts, alarms and downtime with
operator-confirmed counts, inspection, GST invoice and the Tally bridge). The film does not claim Synax prevents a clash or
a wrong size by itself: the planner sees the load, and design and the shop work from the same part. The panels are
illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Assembly Lead | Daniel with Psi, slightly lower |
| Station Engineer | Beta (Indian female) with a little Emma |
| Design Engineer | Alpha (Indian female) with a little Emma |
| Production Planner | Michael with Omega |
| Machinist | Psi with George, slightly higher |
| Accounts | Beta with Alpha, slightly higher |

"BOM" is spelled out letter by letter (`SAY` in `tools/voice-kit/make-voice.mjs`).

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-y.js` is this film's own: the three sets and their people. `director.js` is the timeline, `check.js` the layout checks
(no screenshots), `sound.js` the synthesised sound design and score. `encode.js` stops if a frame is missing: ffmpeg would
otherwise end the film silently at the first gap (this happened once with the Oil & Gas film).

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../machinery-crisis-video/clips.json ../machinery-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
