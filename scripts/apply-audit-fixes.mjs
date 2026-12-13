import fs from "fs";
const rows = fs.readFileSync("scripts/audit-fixes.tsv","utf8").trim().split("\n").map(l=>l.split("|"));
let v = fs.readFileSync("src/data/vocab.js","utf8").split("\n"), g = fs.readFileSync("src/data/grammar.js","utf8");
const q = (s)=>JSON.stringify(s);
const J = (a,b,c)=>"J("+q(a)+", "+q(b)+", "+q(c)+")";
for (const r of rows) {
  const [key, jt, jr, jro, dt, dr, dro, id, en, anim, gram] = r; const [oid, idx] = key.split("."); 
  const s = v.findIndex(l=>l.startsWith('  O("'+oid+'",')); if (s<0) throw new Error("no obj "+oid);
  let n = -1, li = -1; for (let i=s+1;i<v.length && !v[i].startsWith("  O(");i++) { if (/^    (ALT\()?P\(/.test(v[i])) { n++; if (n==+idx) { li=i; break; } } }
  if (li<0) throw new Error("no phrase "+key);
  const old = v[li]; const m = old.match(/"([a-z_0-9]+)"\)+(,|\]\),?)?\s*$/); if (!m) throw new Error("anim parse "+key+old);
  const end = old.match(/(\)+\]?\)?,?)\s*$/)[1];
  if (old.includes("ALT(")) throw new Error("ALT "+key);
  if (!jt) { // only EN change
    const mm = old.match(/^(.*"[^"]*", )"[^"]*"(, "[a-z_0-9]+"\).*)$/); if (!mm) throw new Error("en parse "+key);
    v[li] = mm[1] + q(en) + mm[2]; continue; }
  const a = anim || m[1];
  const tail = old.trim().endsWith("]),") ? "]),": old.trim().endsWith("),")? "),": ")";
  v[li] = "    P("+J(jt,jr,jro)+", "+J(dt,dr,dro)+", "+q(id)+", "+q(en)+", "+q(a)+tail.replace(/^\]\)/,")]")+(tail==="]),"?"":"")  ;
  if (tail==="]),") v[li] = "    P("+J(jt,jr,jro)+", "+J(dt,dr,dro)+", "+q(id)+", "+q(en)+", "+q(a)+")]),";
  else if (tail==="),") v[li] = "    P("+J(jt,jr,jro)+", "+J(dt,dr,dro)+", "+q(id)+", "+q(en)+", "+q(a)+"),";
  else v[li] = "    P("+J(jt,jr,jro)+", "+J(dt,dr,dro)+", "+q(id)+", "+q(en)+", "+q(a)+")";
  const re = new RegExp('^  "'+key.replace(".","\\.")+'": .*$',"m");
  if (re.test(g)) g = g.replace(re, ()=>'  "'+key+'": '+q(gram)+","); else g = g.replace(/\n};\s*$/, ()=>'\n  "'+key+'": '+q(gram)+",\n};\n");
}
fs.writeFileSync("src/data/vocab.js", v.join("\n")); fs.writeFileSync("src/data/grammar.js", g); console.log("applied", rows.length);
