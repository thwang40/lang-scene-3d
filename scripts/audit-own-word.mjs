// 稽核：每個物品的例句是否含有該物品自己的單字（JA/ID/EN）。用法：node scripts/audit-own-word.mjs
import { OBJECTS } from "../src/data/vocab.js";
const flagged = [];
for (const o of OBJECTS) o.ph.forEach((p, i) => {
  const miss = [];
  const jw = o.w.ja.text, jr = o.w.ja.reading;
  const jt = p.ja.dictText + p.ja.text;
  if (!jt.includes(jw) && !(jr && jt.includes(jr))) miss.push("ja");
  const iw = o.w.id.text.toLowerCase(), it = p.id.text.toLowerCase();
  if (!it.split(/[^a-z]+/).some((w) => iw.split(" ").some((x) => w.replace(/nya$/, "") === x || w.replace(/^(me|meng|meny|mem)/, "") === x))) miss.push("id");
  const ew = o.w.en.text.toLowerCase(), et = p.en.text.toLowerCase();
  const stem = ew.split(" ").pop().replace(/s$/, "");
  if (!et.includes(stem) && !et.includes(ew)) miss.push("en");
  if (miss.length) flagged.push(o.id + "." + i + " [" + miss.join(",") + "] " + o.w.ja.text + "/" + o.w.id.text + "/" + o.w.en.text + " :: " + p.ja.dictText + " | " + p.id.text + " | " + p.en.text);
});
console.log(flagged.join("\n")); console.log("flagged", flagged.length);
