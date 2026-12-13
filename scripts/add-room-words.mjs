import fs from "fs";
const q = JSON.stringify, J = (a,b,c)=>"J("+q(a)+", "+q(b)+", "+q(c)+")";
const lines = fs.readFileSync("scripts/room-words.txt","utf8").split("\n").filter(Boolean);
const cards = []; for (const l of lines) { if (l.startsWith(" ")) cards.at(-1).ph.push(l.trim().split("|")); else { const [id, room, emoji, jt, jr, jro, idw, enw] = l.split("|"); cards.push({ id, room, emoji, jt, jr, jro, idw, enw, ph: [] }); } }
let out = "  // ===== 空間單字（房間名稱；isRoomWord：不進入「找物品測驗」，點選時鏡頭飛到該空間）=====\n", gram = "";
cards.forEach((c, ci) => { out += "  R(" + [q(c.id), q(c.room), q(c.emoji), J(c.jt,c.jr,c.jro), q(c.idw), q(c.enw)].join(", ") + ", [\n";
  out += c.ph.map((p, i) => { const [jt,jr,jro,dt,dr,dro,id,en,anim,on,g] = p; gram += "  " + q(c.id+"."+i) + ": " + q(g) + ",\n";
    const core = "P(" + J(jt,jr,jro) + ", " + J(dt,dr,dro) + ", " + q(id) + ", " + q(en) + ", " + (anim ? q(anim) : "null") + ")"; return "    " + (on ? "T(" + core + ", " + q(on) + ")" : core); }).join(",\n") + "]),\n"; });
let v = fs.readFileSync("src/data/vocab.js","utf8");
const marker = "];\nexport const OBJ = ";
if (!v.includes(marker) || v.includes("const R = ")) throw new Error("marker/dup");
v = v.replace(marker, () => out + marker);
v = v.replace("export const OBJECTS = [", () => "// 空間單字：房間名稱本身（isRoomWord）；T = 指定這句要播動畫的 3D 物品（animOn）\nconst R = (id, room, emoji, ja, idw, en, ph) => ({ ...O(id, room, emoji, \"N5+\", ja, idw, en, ph), isRoomWord: true });\nconst T = (ph, on) => { ph.animOn = on; return ph; };\nexport const OBJECTS = [");
fs.writeFileSync("src/data/vocab.js", v);
let g = fs.readFileSync("src/data/grammar.js","utf8"); g = g.replace(/\n};\s*$/, () => "\n" + gram + "};\n"); fs.writeFileSync("src/data/grammar.js", g);
console.log("cards", cards.length, "phrases", cards.reduce((a,c)=>a+c.ph.length,0));
