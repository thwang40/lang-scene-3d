// 印尼語 Pocket TTS 音色分配（決定性、只追加不重排）。
// 用法：node scripts/manifest.mjs && node scripts/id-voice-map.mjs
// 讀 scripts/audio-manifest.json，維護 scripts/id-voice-map.json：
//   已記錄的檔案 → 音色不變。
//   新的 w_/p_/a_ 檔 → 依 manifest 順序接續輪流 voice = next % 4。
//   新的對話 → 整段對話固定：偶數序號的對話 A=音色1、B=音色2；奇數序號 A=音色3、B=音色4（序號 = 該對話第一次出現時的順序）。
// 同時輸出 scripts/pt-id-jobs.json（pt_id_tts.py 的工作清單：{out, segs, voice}）。
import fs from "node:fs";
import { DIALOGUES } from "../src/data/dialogues.js";
const U = (p) => new URL(p, import.meta.url);
const man = JSON.parse(fs.readFileSync(U("./audio-manifest.json"), "utf8")).filter((i) => i.file.startsWith("id/"));
const mapPath = U("./id-voice-map.json");
const map = fs.existsSync(mapPath) ? JSON.parse(fs.readFileSync(mapPath, "utf8")) : { voices: ["common_voice_id_19961910", "common_voice_id_20954552", "common_voice_id_20954811", "common_voice_id_22918082"], nextNonDialogue: 0, dialogueIndex: {}, files: {} };
const who = {}; // "dlgId_lineIdx" -> A/B
for (const d of DIALOGUES) d.lines.forEach((ln, i) => (who[d.id + "_" + i] = ln.who));
let added = 0;
for (const it of man) {
  if (it.file in map.files) continue;
  const name = it.file.slice(3, -4);
  if (name.startsWith("d_")) {
    const key = name.slice(2); const m = key.match(/^(.*)_(\d+)$/); const dlg = m[1];
    if (!(dlg in map.dialogueIndex)) map.dialogueIndex[dlg] = Object.keys(map.dialogueIndex).length;
    const odd = map.dialogueIndex[dlg] % 2 === 1; const spk = who[key];
    if (!spk) throw new Error("unknown dialogue line " + it.file);
    map.files[it.file] = spk === "A" ? (odd ? 2 : 0) : (odd ? 3 : 1);
  } else {
    map.files[it.file] = map.nextNonDialogue % 4; map.nextNonDialogue++;
  }
  added++;
}
const live = new Set(man.map((i) => i.file));
const stale = Object.keys(map.files).filter((f) => !live.has(f));
fs.writeFileSync(mapPath, JSON.stringify(map, null, 1) + "\n");
const jobs = man.map((i) => ({ out: i.file.slice(0, -4), segs: [i.text], voice: map.files[i.file] }));
fs.writeFileSync(U("./pt-id-jobs.json"), JSON.stringify(jobs, null, 1) + "\n");
const cnt = [0, 0, 0, 0]; jobs.forEach((j) => cnt[j.voice]++);
console.log("id files", man.length, "| newly assigned", added, "| stale entries (kept, unused)", stale.length, "| voices", cnt.join("/"));
