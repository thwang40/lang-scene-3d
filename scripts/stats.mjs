// 目前內容統計＋學習內容守則自動檢查。用法：node scripts/stats.mjs（任何改動內容後都要跑，數字寫進 HANDOFF.md 的 CHANGELOG）
import fs from "node:fs";
import { OBJECTS } from "../src/data/vocab.js";
import { DIALOGUES } from "../src/data/dialogues.js";
import { GRAMMAR } from "../src/data/grammar.js";
import { CATEGORIES } from "../src/data/categories.js";
import { xrefAudit } from "../src/data/crossref.js";
const real = OBJECTS.filter((o) => !o.isRoomWord), rw = OBJECTS.filter((o) => o.isRoomWord), phr = (a) => a.reduce((n, o) => n + o.ph.length, 0);
const cat = CATEGORIES[0];
console.log("rooms", cat.rooms.length, "| floors", cat.floors.map((f) => f.id).join(","));
console.log("objects", OBJECTS.length, "(3D objects", real.length, "+ space cards", rw.length + ")");
console.log("phrases", phr(OBJECTS), "(3D", phr(real), "+ space", phr(rw) + ") | with dictText", OBJECTS.reduce((n, o) => n + o.ph.filter((p) => p.ja.dictText).length, 0));
console.log("dialogues", DIALOGUES.length, "lines", DIALOGUES.reduce((n, d) => n + d.lines.length, 0));
const keys = OBJECTS.flatMap((o) => o.ph.map((p, i) => o.id + "." + i));
console.log("grammar entries", Object.keys(GRAMMAR).length, "| phrases missing grammar", keys.filter((k) => !GRAMMAR[k]).length, "| orphan grammar keys", Object.keys(GRAMMAR).filter((k) => !keys.includes(k)).length);
const man = JSON.parse(fs.readFileSync(new URL("./audio-manifest.json", import.meta.url), "utf8"));
console.log("manifest items", man.length, JSON.stringify(man.reduce((m, i) => { const k = i.file.split("/")[0] + "/" + i.file.split("/")[1].split("_")[0] + "_"; m[k] = (m[k] || 0) + 1; return m; }, {})));
const missing = man.filter((i) => { try { return fs.statSync(new URL("../public/audio/" + i.file, import.meta.url)).size < 1000; } catch { return true; } });
console.log("MP3 missing/empty", missing.length, missing.slice(0, 5).map((i) => i.file).join(" "));
const a = xrefAudit(); for (const l of ["ja", "id", "en"]) { const x = a[l]; console.log("xref", l, "phrases", x.phrases, "withLinks", x.phrWithLinks, "verbs linked", x.verbsLinked + "/" + x.verbsTotal, "nouns linked", x.nounsLinked + "/" + x.nounsTotal); }
// 守則檢查
const han = /[\u4e00-\u9fff]/, bad = [], sa = /\b(saya|anda)\b/i, saya = [];
for (const o of OBJECTS) for (const l of ["id", "en"]) { if (han.test(o.w[l].text)) bad.push(o.id + ".word." + l); o.ph.forEach((p, i) => { if (han.test(p[l].text)) bad.push(o.id + "." + i + "." + l); if (l === "id" && sa.test(p.id.text)) saya.push(o.id + "." + i); (p[l].alt || []).forEach((x) => { if (han.test(x.text)) bad.push(o.id + "." + i + ".alt." + l); }); }); }
for (const d of DIALOGUES) d.lines.forEach((ln, i) => { for (const l of ["id", "en"]) if (han.test(ln[l].text)) bad.push(d.id + "." + i + "." + l); if (sa.test(ln.id.text)) saya.push(d.id + "." + i); });
const noAnim = OBJECTS.flatMap((o) => o.ph.map((p, i) => (!p.anim && !o.isRoomWord ? o.id + "." + i : null))).filter(Boolean);
console.log("Chinese in ID/EN learning text:", bad.length, bad.slice(0, 5).join(" "), "| Saya/Anda:", saya.length, "| 3D phrases without anim:", noAnim.length);
const own = [];
for (const o of OBJECTS) o.ph.forEach((p, i) => { const jt = p.ja.dictText + p.ja.text; if (!jt.includes(o.w.ja.text) && !(o.w.ja.reading && jt.includes(o.w.ja.reading))) own.push(o.id + "." + i); });
console.log("JA phrases not containing the object's own JA word:", own.length, own.join(" "));
