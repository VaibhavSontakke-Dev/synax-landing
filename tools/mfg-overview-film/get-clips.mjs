// Downloads the film's stock footage from Pexels into video-exports/mfg-film/clips (git-ignored), about 260 MB.
// Licence: https://www.pexels.com/license/ (free for commercial use, no credit needed, editing allowed).
// Clips already there are skipped, so it is safe to run again.   node tools/mfg-overview-film/get-clips.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "video-exports", "mfg-film", "clips");
// [file name, Pexels id, approximate size in MB]
const CLIPS = [
  ["1-lathe", 31016924, 21],
  ["1-cnc-coolant", 5998850, 9],
  ["1-engineer-cnc", 31016925, 4],
  ["1-metal-yard", 32332169, 33],
  ["3-turning-steel", 19791092, 15],
  ["3-cnc-milling", 35144992, 20],
  ["3-cnc-precision", 31751330, 41],
  ["3-forklift", 6079421, 17],
  ["3-measuring", 5846664, 7],
  ["3-caliper", 38854934, 4],
  ["4-pipe-inspection", 32245114, 25],
  ["4-warehouse-talk", 4291727, 15],
  ["5-invoice", 7546415, 8],
  ["5-sealing-box", 7205517, 13],
  ["6-laptop", 16943545, 4],
  ["7-loading-trucks", 39966866, 25],
];

fs.mkdirSync(DIR, { recursive: true });
let failed = 0;
for (const [i, [name, id, mb]] of CLIPS.entries()) {
  const file = path.join(DIR, `${name}-${id}.mp4`);
  const step = `${String(i + 1).padStart(2)}/${CLIPS.length}`;
  if (fs.existsSync(file)) {
    console.log(`${step}  ${name}: already there`);
    continue;
  }
  try {
    console.log(`${step}  ${name}: downloading (about ${mb} MB)...`);
    const r = await fetch(`https://www.pexels.com/download/video/${id}/`, { headers: { "user-agent": "Mozilla/5.0" } });
    const host = new URL(r.url).hostname;
    if (!r.ok || host !== "videos.pexels.com" || !/^video\//.test(r.headers.get("content-type") || "")) throw new Error(`unexpected answer (${r.status} from ${host})`);
    const data = Buffer.from(await r.arrayBuffer());
    const size = Number(r.headers.get("content-length"));
    if (size && data.length !== size) throw new Error("the download was cut short");
    fs.writeFileSync(file, data);
  } catch (e) {
    failed++;
    console.log(`      FAILED: ${e.message}. Download it by hand from https://www.pexels.com/video/${id}/ and save it as ${path.basename(file)}`);
  }
}
console.log(failed ? `Finished with ${failed} failed; run it again to retry them.` : `Done. Clips are in ${path.normalize(DIR)}`);
