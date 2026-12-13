// 從資料檔產生 MP3 清單（scripts/audio-manifest.json），給 tts.py 用；檔名規則同 src/audio.js。
import { writeFileSync } from "node:fs";
import { LANGUAGES } from "../src/data/languages.js";
import { OBJECTS } from "../src/data/vocab.js";
import { DIALOGUES } from "../src/data/dialogues.js";
const items = [];
for (const L of LANGUAGES) {
  const c = L.code;
  for (const o of OBJECTS) {
    const w = o.w[c]; if (!w) continue;
    items.push({ file: c + "/w_" + o.id + ".mp3", text: w.reading || w.text, voice: L.ttsVoice.A });
    o.ph.forEach((p, i) => { if (!p[c]) return; (p[c].alt || []).forEach((a) => items.push({ file: c + "/" + a.audio + ".mp3", text: a.text, voice: L.ttsVoice.A })); items.push({ file: c + "/p_" + o.id + "_" + i + ".mp3", text: p[c].text, voice: L.ttsVoice.A }); if (p[c].dictText) items.push({ file: c + "/x_" + o.id + "_" + i + ".mp3", text: p[c].dictText, voice: L.ttsVoice.A }); });
  }
  for (const d of DIALOGUES) d.lines.forEach((ln, i) => ln[c] && items.push({ file: c + "/d_" + d.id + "_" + i + ".mp3", text: ln[c].text, voice: L.ttsVoice[ln.who] }));
}
writeFileSync(new URL("./audio-manifest.json", import.meta.url), JSON.stringify(items, null, 1));
console.log("items", items.length);
