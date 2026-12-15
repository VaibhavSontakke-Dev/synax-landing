# Oil, Gas & Energy film: "The Heat Number" (source)

Source for `public/videos/oilgas-heat-number.mp4` (720p, the Watch overview button on the Oil, Gas & Energy page,
`/solutions/oil-gas-energy`) and the 1080p master `video-exports/synax-oilgas-heat-number-1080p.mp4` (git-ignored). A
stylised 2.5D dialogue film with sets, machines and roles of an oil and gas valve supplier:

- **the refinery at dusk** (the customer's site): unit 2 in shutdown, distillation columns, a flickering flare stack, a pipe
  rack, wind turbines on the horizon, our crate of twelve gate valves tagged HOLD; with Synax, a valve installed, tagged OK;
- **the valve test bay**: a CNC lathe turning a valve body with its part counter, the hydrostatic test bench with the valve
  clamped between blind flanges, the pressure gauge and its readout (a failed test drops in the flashback), a rack of
  finished valves V1–V12 (V7 red, then all green), the inspection spreadsheet on the wall;
- **stores and dispatch**: bar stock with heat-number tags (H-4471 and H-4417, side by side), the mill certificate, the GRN
  register and MTC file, packing crates for the refinery with the typed certificate of conformance.

Roles: quality manager, plant head, test bay operator, stores, dispatch, and the refinery's site inspector. Indian voices.
No subtitles.

## Story (2 min 45 s)

| Part | What happens |
| --- | --- |
| The emergency (0:00–1:08) | **Dusk, the refinery in shutdown.** The inspector has stopped the install of our valves: the body is stamped H-4471, our certificate says H-4417. On the call: twelve valves on the pipe rack, the unit restarts at six tomorrow; prove the material and the tests by ten tonight or the whole lot is rejected. A countdown runs. Stores copied the heats from the mill certificates by hand (two bars came in the same day), valve seven failed the pressure test and was reworked and retested "in an email", the inspection reports are in three spreadsheets, none on the route card, and dispatch typed the certificate after packing, copying the heat from the last job. "Four records. And not one of them proves what we shipped!" Two hours left. |
| The root cause (1:08–1:24) | Flashback, "Last month": the heat copied wrong into the GRN register, the pressure test failing on the gauge, the spreadsheet, the typed certificate on the crate. |
| The turning point (1:24–1:36) | "The valves were good. The record could not prove it." The Synax logo and seven linked areas over the test bay. |
| The solution (1:36–2:11) | Six panels on the narrator's words: material receipt (gate entry, GRN, Material ID), the route card (counts from the machine, 12 of 12 confirmed), inspection and buy-offs (receiving, stage, final), NCR and CAPA (valve 7, reworked, closed), the certificate of conformance (issued from the record) and dispatch (GST invoice, e-way bill). |
| The outcome (2:11–2:31) | The same night: "All twelve valves traced. Heat forty-four seventy-one, every test passed, and valve seven's NCR is closed." "Send the corrected certificate to the refinery now!" The valves installed, the unit restarted on time. |
| Brand close | "STOP PROVING IT AFTER SHIPPING. START PROVING IT AS YOU WORK." and "Synax ERP for oil, gas and energy – From the material to the certificate, on one record." |

**Claims** come from the Oil, Gas & Energy page (gate entry, GRN and store inward with Material ID; the route card;
machine-proposed counts confirmed by the operator; receiving, stage and final inspection with the part held until the
check is recorded; NCR with corrective and preventive action; the certificate of conformance issued from the record, then
the GST invoice and the e-way bill). The film does not claim Synax reads mill certificates or test rigs. The panels are
illustrations with demo data. No names and no money amounts.

## Voices

Kokoro (Apache 2.0), run on this computer with `tools/voice-kit`. `clips.json` holds the cast and every line:

| Role | Voice |
| --- | --- |
| Narrator | Lewis with Omega (sample 14, lewis-indian, the house voice) |
| Plant Head | George with Omega |
| Quality Manager | Alpha (Indian female) with a little Emma |
| Refinery Inspector | Michael with Omega, slightly lower |
| Stores | Daniel with Psi, slightly lower |
| Test Bay Operator | Psi with George, slightly higher |
| Dispatch | Beta (Indian female) with a little Emma |

## Files

`art.js`, `art3.js`, `art-h.js`, `art4.js` and `art-s.js` are the rig of the earlier films (the people come from there).
`art-o.js` is this film's own: the refinery, the test bay, stores and dispatch, and the quality manager, test bay operator
and refinery inspector. `director.js` is the timeline, `check.js` the layout checks (no screenshots), `sound.js` the
synthesised sound design and score.

## Rebuild

Voices (in `tools/voice-kit`): `node make-voice.mjs cast ../oilgas-crisis-video/clips.json ../oilgas-crisis-video/audio`

Then, in a scratch folder with `playwright` (Chromium), `ffmpeg-static` and `@fontsource/inter`, copy these files and
`assets/synax-pro-light.webp` (from `public/images`):

```
node icons.mjs && node build.js && node meta.js && node check.js && node sound.js
node render.js 0 4 & node render.js 1 4 & node render.js 2 4 & node render.js 3 4
node encode.js
```
