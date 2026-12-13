// 時間註記（同 人體結構 / 撿角日語 的資料模型）：
// { items: { [key]: { ...data, t: 註記時間, u: 更新時間 } }, tomb: { [key]: 刪除時間 } }，存在自己的 localStorage 鍵。
// key 格式：<語言>:obj:<物品> ／ <語言>:ph:<物品>:<句序> ／ <語言>:dlg:<對話>（例：ja:ph:shoes:0）
const KEY = "langscene.marks";
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; return { items: o.items && typeof o.items === "object" ? o.items : {}, tomb: o.tomb && typeof o.tomb === "object" ? o.tomb : {} }; }
  catch (e) { return { items: {}, tomb: {} }; }
}
export const BM = load();
let onChange = null;
export function bmOnChange(fn) { onChange = fn; }
function save(quiet) { try { localStorage.setItem(KEY, JSON.stringify(BM)); } catch (e) {} if (!quiet && onChange) onChange(); }
/** 用雲端合併後的結果取代整份資料（不觸發 change） */
export function bmReplace(st) { BM.items = st.items || {}; BM.tomb = st.tomb || {}; save(true); }
const nextTs = (old) => { let now = Date.now(); if (old && now <= (old.u || 0)) now = (old.u || 0) + 1; return now; };
export function bmSet(key, data) { const old = BM.items[key], now = nextTs(old); BM.items[key] = { ...data, t: now, u: now }; delete BM.tomb[key]; save(); return !!old; }
export function bmDel(key) { const now = nextTs(BM.items[key]); delete BM.items[key]; BM.tomb[key] = now; save(); }
export function bmClear() { const now = Date.now(); for (const k of Object.keys(BM.items)) BM.tomb[k] = now; BM.items = {}; save(); }
export const bmNewest = () => Object.keys(BM.items).sort((a, b) => (BM.items[b].t || 0) - (BM.items[a].t || 0));
/** MM/DD HH:MM:SS（Asia/Taipei，與 撿角日語 同一個時鐘） */
export function bmTime(ts) {
  if (!ts) return "";
  const z = (n) => String(n).padStart(2, "0");
  try {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Taipei", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date(ts));
    const g = (t) => (p.find((x) => x.type === t) || {}).value || "";
    if (g("month") && g("hour")) return z(+g("month")) + "/" + z(+g("day")) + " " + z(+g("hour") % 24) + ":" + z(+g("minute")) + ":" + z(+g("second"));
  } catch (e) {}
  const d = new Date(ts); return z(d.getMonth() + 1) + "/" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds());
}
