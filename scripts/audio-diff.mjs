// 比對「目前的 audio-manifest.json」與 git HEAD 版本，列出新增／內容改變的 MP3；加 --delete 會刪掉「內容改變」的舊 MP3（tts.py 看到檔案存在就會跳過，所以改過的句子一定要先刪）。
// 用法：node scripts/manifest.mjs && node scripts/audio-diff.mjs --delete && python3 scripts/tts.py
import { execSync } from "node:child_process";
import fs from "node:fs";
const cur = JSON.parse(fs.readFileSync(new URL("./audio-manifest.json", import.meta.url), "utf8"));
let old = []; try { old = JSON.parse(execSync("git show HEAD:scripts/audio-manifest.json", { cwd: new URL("..", import.meta.url), encoding: "utf8", maxBuffer: 1 << 26 })); } catch { console.log("(no HEAD manifest)"); }
const om = new Map(old.map((i) => [i.file, i])), added = [], changed = [];
for (const i of cur) { const o = om.get(i.file); if (!o) added.push(i.file); else if (o.text !== i.text || o.voice !== i.voice) changed.push(i.file); }
const nf = new Set(cur.map((i) => i.file)), removed = old.filter((i) => !nf.has(i.file)).map((i) => i.file);
console.log("manifest", cur.length, "| added", added.length, "| changed", changed.length, "| removed from manifest", removed.length);
if (changed.length) console.log("changed:", changed.join(" ")); if (removed.length) console.log("removed (files stay on disk; delete by hand if unused):", removed.join(" "));
if (process.argv.includes("--delete")) { for (const f of changed) fs.rmSync(new URL("../public/audio/" + f, import.meta.url), { force: true }); console.log("deleted", changed.length, "stale MP3(s); now run: python3 scripts/tts.py"); }
fs.writeFileSync("/tmp/new-mp3.txt", [...added, ...changed].join(",")); console.log("list of new/changed MP3 written to /tmp/new-mp3.txt (feed to live-check.mjs --mp3)");
