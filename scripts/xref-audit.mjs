import { xrefAudit } from "../src/data/crossref.js";
const a = xrefAudit(); const lang = process.argv[2]; 
for (const l of lang ? [lang] : ["ja","id","en"]) { const x = a[l]; console.log("==", l, "phrases", x.phrases, "withLinks", x.phrWithLinks, "verbs linked", x.verbsLinked + "/" + x.verbsTotal, "nouns linked", x.nounsLinked + "/" + x.nounsTotal, "noVerb", x.noVerb.length);
  if (process.argv[3] === "per") for (const [k, v] of Object.entries(x.per)) console.log(k, "|", v);
  else { console.log("verbObjs", JSON.stringify(x.verbObjs)); console.log("nounObjs", JSON.stringify(x.nounObjs)); console.log("noVerb", x.noVerb.join(" ")); } }
