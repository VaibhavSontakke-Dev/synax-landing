# Voice kit: packages and licences

`tools/voice-kit` makes the narration and dialogue for the Synax videos on this computer. No paid licence is needed. Every
part is free open-source software, and the audio it makes can be used commercially (website, YouTube, ads, sales
presentations, customer demos).

Checked on 26 November 2026 from the installed packages (`node_modules`) and the Kokoro model card. This is a summary of the
licence terms, not legal advice.

## What the kit uses

| Package | What it does | Licence |
| --- | --- | --- |
| **Kokoro-82M** (`onnx-community/Kokoro-82M-v1.0-ONNX`, from Hugging Face) | The voice model, including the Indian voices Omega and Psi | Apache 2.0 |
| **kokoro-js** 1.2.1 | Runs Kokoro in Node.js; includes the voice files | Apache 2.0 |
| **@huggingface/transformers** 3.8.1 | Loads and runs the model | Apache 2.0 |
| **onnxruntime-node** (Microsoft) | The engine that does the computing | MIT |
| **phonemizer** 1.2.1 | Turns text into pronunciation sounds | Apache 2.0 for the package; the eSpeak NG engine inside it is GPL-3.0 |
| **sharp** 0.34.5 (pulled in by transformers, not used by the kit) | Image tool | Apache 2.0; its Windows add-on `@img/sharp-win32-x64` is LGPL-3.0 |
| About 50 small helper packages | Internal plumbing | MIT, ISC, BSD-3-Clause, BlueOak-1.0.0 or MIT/CC0 |

The audio finishing in `make-voice.mjs` (EQ, compression, room sound, loudness) and the pronunciation rules are our own code
and use no outside library.

## What that means

- **The recordings are free to use commercially.** Apache 2.0 and MIT allow commercial use. Kokoro's makers write that it is
  deployed in commercial products, and that it was trained only on permissively licensed or non-copyrighted audio.
- **The GPL and LGPL parts do not affect the audio.** They are tools that run on this computer to make the files. Their
  conditions apply only if the tool software itself is given to someone else, in which case its licence notices must go
  with it.
- **No credit is needed in the videos.** Crediting Kokoro is a courtesy, not a requirement.
- **Training data note:** the Kokoro model card lists a few hours of CC BY audio in its training data. That applies to the
  training data, not to the recordings made with the model, so nothing is owed in the videos.

## Not covered by this kit

The narration in the older films was made with the unofficial Microsoft Edge voice service (`msedge-tts`), not with this
kit. That service is not cleared for commercial use, so those voices should be replaced (for example, re-voiced with this kit)
before a public launch:

- Watch overview (`manufacturing-crisis.mp4`)
- Watch overview 2 (`manufacturing-crisis-2-full.mp4`)
- The home page overview film (`synax-overview-crisis-v2.mp4`)
- The old HRMS explainer (`hrms-explainer.mp4`, no longer on the site)
- The Assets explainer (`assets-tour-v5.mp4`)

Watch overview (`manufacturing-crisis-3.mp4`) and Watch overview 2 (`manufacturing-crisis-4.mp4`) on the Manufacturing ERP page, the Aerospace & Defence film (`aerospace-first-article.mp4`), the Precision Components film (`precision-every-piece.mp4`), the Shop Floor film (`shopfloor-hidden-hours.mp4`), the Plant Workforce film (`workforce-empty-station.mp4`), the IT Services film (`itservices-billing-day.mp4`), the Rubber film (`rubber-wrong-batch.mp4`), the Oil, Gas & Energy film (`oilgas-heat-number.mp4`), the Industrial Machinery film (`machinery-four-versions.mp4`), the AI & BI film (`ai-nine-oclock.mp4`), the Why Synax film (`why-synax-one-order.mp4`), the Work & Delivery film (`work-ninety-percent.mp4`), the Asset Management film (`asset-who-has-it.mp4`), the Project Management film (`project-ended-friday.mp4`), the HRMS film "The Payday Shift" (`hrms-payday-shift.mp4`) and the Staffing film "The Monday Go-Live" (`staffing-monday-golive.mp4`) already use this kit.


## Sources

- Kokoro model card: https://huggingface.co/hexgrad/Kokoro-82M
- Kokoro ONNX files: https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX
- Apache 2.0: https://www.apache.org/licenses/LICENSE-2.0
- MIT: https://opensource.org/license/mit
- eSpeak NG (GPL-3.0): https://github.com/espeak-ng/espeak-ng
