// 學習紀錄（v10）：不熟句子複習清單（review）＋ 已學習單字（learned），兩者都「依語言分開」記錄。
// v26：三字一組完成紀錄（trios），key：<語言>:<組id>（例：ja:transit_tr_ticket_1），同樣依語言分開。
// 資料模型同時間註記：{ items: { [key]: { ...data, t, u } }, tomb: { [key]: 刪除時間 } }，存在自己的 localStorage 鍵。
// review key：<語言>:ph:<物品>:<句序> ／ <語言>:dl:<對話>:<句序>（例：id:ph:projector:2）
// learned key：<語言>:<物品>（例：ja:fridge）
const KEY = "langscene.study";
const ok = (o) => (o && typeof o === "object" ? o : {});
function load() {
  try { const o = ok(JSON.parse(localStorage.getItem(KEY) || "{}")); const rv = ok(o.review), ln = ok(o.learned);
    const tr = ok(o.trios);
    return { review: { items: ok(rv.items), tomb: ok(rv.tomb) }, learned: { items: ok(ln.items), tomb: ok(ln.tomb) }, trios: { items: ok(tr.items), tomb: ok(tr.tomb) } }; }
  catch (e) { return { review: { items: {}, tomb: {} }, learned: { items: {}, tomb: {} }, trios: { items: {}, tomb: {} } }; }
}
export const ST = load();
let onChange = null;
export function stOnChange(fn) { onChange = fn; }
function save(quiet) { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} if (!quiet && onChange) onChange(); }
export function stReplace(kind, st) { ST[kind].items = st.items || {}; ST[kind].tomb = st.tomb || {}; save(true); }
const nextTs = (old) => { let now = Date.now(); if (old && now <= (old.u || 0)) now = (old.u || 0) + 1; return now; };
function setItem(kind, key, data) { const s = ST[kind], old = s.items[key], now = nextTs(old); s.items[key] = { ...data, t: old ? old.t : now, u: now }; delete s.tomb[key]; save(); }
function delItem(kind, key) { const s = ST[kind], now = nextTs(s.items[key]); delete s.items[key]; s.tomb[key] = now; save(); }
function toggleItem(kind, key, data) { if (ST[kind].items[key]) { delItem(kind, key); return false; } setItem(kind, key, data); return true; }

export const rvKey = (lang, kind, id, i) => lang + ":" + kind + ":" + id + ":" + i;
export const rvHas = (key) => !!ST.review.items[key];
export const rvToggle = (key, data) => toggleItem("review", key, data);
export const rvDel = (key) => delItem("review", key);
export const rvKeys = (lang) => Object.keys(ST.review.items).filter((k) => !lang || ST.review.items[k].lang === lang).sort((a, b) => (ST.review.items[b].t || 0) - (ST.review.items[a].t || 0));
export function rvParse(key) { const [lang, kind, id, i] = key.split(":"); return { lang, kind, id, i: +i }; }

export const lnKey = (lang, id) => lang + ":" + id;
export const lnHas = (lang, id) => !!ST.learned.items[lnKey(lang, id)];
export const lnToggle = (lang, id) => toggleItem("learned", lnKey(lang, id), { lang, id });
export const lnCount = (lang) => Object.keys(ST.learned.items).filter((k) => ST.learned.items[k].lang === lang).length;

export const trKey = (lang, gid) => lang + ":" + gid;
export const trDone = (lang, gid) => !!ST.trios.items[trKey(lang, gid)];
export function trMark(lang, gid) { if (!ST.trios.items[trKey(lang, gid)]) setItem("trios", trKey(lang, gid), { lang, id: gid }); }
export const trCount = (lang) => Object.keys(ST.trios.items).filter((k) => ST.trios.items[k].lang === lang).length;
