// v23：📅 學習紀錄頁籤 —— 左側月曆＋右側學習清單。
// v24：右側改為「點選日期所在的整週」（週日～週六，7 天）；例句／對話註記一併秀出所屬單語與圖示；
//      每筆可切換顯示語言（🇯🇵／🇮🇩／🇺🇸，預設＝註記當時的語言）；「延伸練習」展開該單語的其他例句；
//      例句文字遵守「先用聽的」：預設模糊，點一下顯示，顯示後可用 🙈 收合；每句例句有 ▶ 動畫（回 3D 播放該句動作）。
// 主要資料＝🏷 時間註記（BM：單語 obj／例句 ph／對話 dlg）；可選擇一併顯示 ✅ 已學習單字（ST.learned，本身就有 t 時間）。
// 日期一律用 Asia/Taipei（與 bmTime 顯示的時間註記同一個時鐘），避免瀏覽器時區不同造成日期錯位。
import { BM, bmDel, bmNewest } from "./bookmarks.js";
import { ST, lnToggle } from "./study.js";

const TZ = "Asia/Taipei";
const WD = ["日", "一", "二", "三", "四", "五", "六"];
const z = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function slParts(ts) {
  try {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date(ts));
    const g = (t) => (p.find((x) => x.type === t) || {}).value || "";
    if (g("year") && g("hour")) return { y: +g("year"), m: +g("month"), d: +g("day"), hh: z(+g("hour") % 24), mm: z(+g("minute")) };
  } catch (e) {}
  const d = new Date(ts); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), hh: z(d.getHours()), mm: z(d.getMinutes()) };
}
export const slDate = (ts) => { const p = slParts(ts); return p.y + "-" + z(p.m) + "-" + z(p.d); };
export const slHM = (ts) => { const p = slParts(ts); return p.hh + ":" + p.mm; };
const todayStr = () => slDate(Date.now());
// 純日期運算（用 UTC 正午避免日光節約問題）
const toUTC = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d, 12); };
const fromUTC = (t) => { const d = new Date(t); return d.getUTCFullYear() + "-" + z(d.getUTCMonth() + 1) + "-" + z(d.getUTCDate()); };
export const addDays = (s, n) => fromUTC(toUTC(s) + n * 86400000);
const weekday = (s) => new Date(toUTC(s)).getUTCDay();
const md = (s) => { const [, m, d] = s.split("-").map(Number); return m + "/" + d; };
// v24：一週＝週日～週六（與月曆欄位相同）
export const weekStart = (s) => addDays(s, -weekday(s));
export const weekDays = (s) => { const a = weekStart(s); return [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(a, i)); };

export function createStudyLog(ctx) {
  // ctx: { $, OBJ, roomOf, catLabelOfRoom, LANG, LANGUAGES, DIALOGUES, audio, wordItem, phraseItem, dictItem, lineItem, goMark, goLearned, playAnim, toast }
  const { $, OBJ, roomOf, catLabelOfRoom, LANG, LANGUAGES, audio } = ctx;
  const root = $("#studylog");
  // vl：每筆的顯示語言（uid → lang）；ext：延伸練習展開；rev：已顯示文字的例句（先聽後看）
  const S = { open: false, sel: todayStr(), ym: todayStr().slice(0, 7), lang: "all", type: "all", learned: false, vl: {}, ext: {}, rev: {} };
  const isOpen = () => S.open;
  const uidOf = (src, key) => (src === "ln" ? "ln|" : "bm|") + key;

  function entries() {
    const out = [];
    for (const k of bmNewest()) {
      const it = BM.items[k]; if (!it || !it.t) continue;
      const [lang, kind, id, i] = k.split(":");
      out.push({ src: "bm", key: k, t: it.t, lang: it.lang || lang, kind: it.kind || kind, id: it.id || id, i: it.i != null ? it.i : i != null ? +i : null });
    }
    if (S.learned) for (const [k, it] of Object.entries(ST.learned.items)) {
      if (!it) continue; const [lang, ...rest] = k.split(":"); const id = it.id || rest.join(":");
      out.push({ src: "ln", key: k, t: it.t || it.u || 0, lang: it.lang || lang, kind: "learned", id, i: null });
    }
    return out.filter((e) => e.t && (S.lang === "all" || e.lang === S.lang) && (S.type === "all" || (S.type === "obj" ? e.kind === "obj" || e.kind === "learned" : e.kind === S.type)));
  }
  const byDay = (list) => { const m = {}; for (const e of list) (m[slDate(e.t)] ||= []).push(e); for (const d in m) m[d].sort((a, b) => b.t - a.t); return m; };

  // 這筆註記所屬的單語（物品）：單語／例句／已學習＝該物品；對話＝對話中出現的物品（d.objects）
  function objsOf(e) {
    if (e.kind === "dlg") { const d = ctx.DIALOGUES.find((x) => x.id === e.id); return d ? (d.objects || []).map((id) => OBJ[id]).filter(Boolean) : []; }
    const o = OBJ[e.id]; return o ? [o] : [];
  }
  const viewLang = (e) => { const v = S.vl[uidOf(e.src, e.key)]; return v && LANG[v] ? v : LANG[e.lang] ? e.lang : "ja"; };

  function whereOf(e) {
    if (e.kind === "dlg") { const d = ctx.DIALOGUES.find((x) => x.id === e.id); if (!d) return { where: "", cat: "" }; const r = roomOf(d.room); return { where: (r ? r.emoji + " " + r.zh + "｜" : "") + d.title, cat: r ? catLabelOfRoom(d.room) : "" }; }
    const o = OBJ[e.id]; if (!o) return { where: "", cat: "" }; const r = roomOf(o.room);
    return { where: r ? r.emoji + " " + r.zh : "", cat: catLabelOfRoom(o.room) };
  }

  // 單語列：圖示＋日文單語（附讀音）＋目前顯示語言的單語
  function wordHtml(o, vl, tag) {
    const ja = o.w.ja || { text: "—" }, cur = o.w[vl] || { text: "—" }, lg = LANG[vl] || {};
    let h = '<div class="sl-word" data-oid="' + esc(o.id) + '"><span class="sl-wicon" aria-hidden="true">' + esc(o.emoji || "📦") + '</span><span class="sl-wtag">' + esc(tag || "單語") + "</span>"
      + '<span class="sl-wja"><b>' + esc(ja.text) + "</b>" + (ja.reading && ja.reading !== ja.text ? '<small>' + esc(ja.reading) + "</small>" : "") + "</span>";
    if (vl !== "ja") h += '<span class="sl-wvl">' + esc(lg.flag || "") + " <b>" + esc(cur.text) + "</b></span>";
    h += '<button class="sl-btn play sm" data-sl="wplay" data-oid="' + esc(o.id) + '" title="播放單語（依目前語速）" aria-label="播放單語">🔊</button></div>';
    return h;
  }

  // 一句例句（或對話句子）：預設模糊；附 🔊、日文辞書形 🔊辞、▶ 動畫、👁／🙈 收合
  function sentenceHtml(o, i, vl, rk, label, extra) {
    const p = o.ph[i]?.[vl]; if (!p) return "";
    const lg = LANG[vl] || {}, hid = !S.rev[rk];
    const reading = lg.showReading && p.reading && p.reading !== p.text ? p.reading : "";
    const dict = vl === "ja" && p.dictText ? p.dictText + (p.dictReading && p.dictReading !== p.dictText ? "（" + p.dictReading + "）" : "") : "";
    return '<div class="sl-sent' + (hid ? " hid" : "") + (extra || "") + '" data-rk="' + esc(rk) + '"><span class="sl-slabel">' + esc(label) + "</span>"
      + '<div class="sl-stx" data-sl="reveal" title="' + (hid ? "點一下顯示文字" : "") + '">' + (vl === "ja" ? '<em class="sl-form">ます形</em>' : "") + '<div class="t1">' + esc(p.text) + "</div>" + (reading ? '<div class="t2">' + esc(reading) + "</div>" : "") + (dict ? '<div class="t3 sl-dict"><em>辞書形</em> ' + esc(dict) + "</div>" : "") + "</div>"
      + '<div class="sl-sacts"><button class="sl-btn play" data-sl="pplay" data-oid="' + esc(o.id) + '" data-i="' + i + '" title="播放（依目前語速）" aria-label="播放例句">🔊</button>'
      + (dict ? '<button class="sl-btn play dict" data-sl="pdict" data-oid="' + esc(o.id) + '" data-i="' + i + '" title="播放辞書形" aria-label="播放辞書形">🔊<small>辞</small></button>' : "")
      + '<button class="sl-btn anim" data-sl="anim" data-oid="' + esc(o.id) + '" data-i="' + i + '" title="回到 3D，選取這個物品並播放這句的動作">▶ 動畫</button>'
      + '<button class="sl-btn eye" data-sl="eye" title="' + (hid ? "顯示這句文字" : "收合這句文字") + '">' + (hid ? "👁" : "🙈 收合") + "</button></div></div>";
  }

  function dlgHtml(d, vl, rk) {
    const lg = LANG[vl] || {}, hid = !S.rev[rk];
    return '<div class="sl-sent sl-dlg' + (hid ? " hid" : "") + '" data-rk="' + esc(rk) + '"><span class="sl-slabel">對話・' + d.lines.length + " 句</span><div class=\"sl-lines\">"
      + d.lines.map((ln, j) => { const t = ln[vl] || {}; const rd = lg.showReading && t.reading && t.reading !== t.text ? t.reading : "";
        return '<div class="sl-stx" data-sl="reveal"><div class="t1"><i class="sl-who">' + esc(ln.who || "") + "</i>" + esc(t.text || "") + "</div>" + (rd ? '<div class="t2">' + esc(rd) + "</div>" : "") + "</div>"; }).join("")
      + '</div><div class="sl-sacts"><button class="sl-btn play" data-sl="play" title="播放整段對話（依目前語速）" aria-label="播放對話">🔊</button>'
      + '<button class="sl-btn eye" data-sl="eye" title="' + (hid ? "顯示對話文字" : "收合對話文字") + '">' + (hid ? "👁" : "🙈 收合") + "</button></div></div>";
  }

  function langSwitchHtml(e, vl) {
    return '<span class="sl-vlang" role="group" aria-label="這筆的顯示語言" title="切換這筆顯示的語言（單語與例句）">' + LANGUAGES.map((l) => '<button class="sl-vl' + (l.code === vl ? " on" : "") + '" data-sl="vlang" data-l="' + l.code + '" aria-pressed="' + (l.code === vl) + '" title="' + esc(l.label) + '">' + l.flag + "</button>").join("") + "</span>";
  }

  function renderCal(days) {
    const [y, m] = S.ym.split("-").map(Number), today = todayStr();
    const first = y + "-" + z(m) + "-01", lead = weekday(first), nDays = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const win = weekDays(S.sel), ws = win[0], we = win[6];
    let h = '<div class="sl-cal-head"><button class="sl-nav" data-sl="prev-m" aria-label="上個月">‹</button><b class="sl-month">' + y + " 年 " + m + ' 月</b><button class="sl-nav" data-sl="next-m" aria-label="下個月">›</button><button class="sl-today" data-sl="today">今天</button></div>';
    h += '<div class="sl-grid sl-wd">' + WD.map((w, i) => '<span class="' + (i === 0 ? "sun" : i === 6 ? "sat" : "") + '">' + w + "</span>").join("") + "</div><div class=\"sl-grid sl-cells\">";
    for (let i = 0; i < lead; i++) h += '<span class="sl-day blank"></span>';
    let mDays = 0, mObj = 0, mPh = 0, mDlg = 0, mLn = 0;
    for (let d = 1; d <= nDays; d++) {
      const ds = y + "-" + z(m) + "-" + z(d), list = days[ds] || [], wd = weekday(ds);
      const c = { obj: 0, ph: 0, dlg: 0, learned: 0 }; for (const e of list) c[e.kind] = (c[e.kind] || 0) + 1;
      if (list.length) { mDays++; mObj += c.obj; mPh += c.ph; mDlg += c.dlg; mLn += c.learned; }
      const inWin = win.includes(ds);
      const cls = ["sl-day", wd === 0 ? "sun" : wd === 6 ? "sat" : "", ds === today ? "today" : "", ds === S.sel ? "sel" : "", inWin ? "win" : "", inWin && ds === ws ? "wk-start" : "", inWin && ds === we ? "wk-end" : "", list.length ? "has" : ""].filter(Boolean).join(" ");
      h += '<button class="' + cls + '" data-sl="day" data-d="' + ds + '" aria-label="' + ds + (list.length ? "，" + list.length + " 筆" : "") + '"' + (ds === S.sel ? ' aria-pressed="true"' : "") + '><span class="n">' + d + "</span>"
        + (list.length ? '<span class="sl-cnt">' + list.length + '<i> 筆</i></span>' : "") + "</button>";
    }
    h += "</div>";
    h += '<div class="sl-sum"><div class="sl-sum-t">' + m + ' 月學習摘要</div><div class="sl-sum-row"><span><b>' + mDays + '</b>本月學習天數</span><span><b>' + mObj + '</b>本月單語數</span><span><b>' + mPh + '</b>本月例句數</span>' + (mDlg ? "<span><b>" + mDlg + "</b>本月對話數</span>" : "") + (mLn ? "<span><b>" + mLn + "</b>本月已學習</span>" : "") + "</div></div>";
    h += '<div class="sl-legend"><span><i class="lg-today"></i>今天</span><span><i class="lg-sel"></i>選定日期</span><span><i class="lg-win"></i>右側顯示的這一週</span></div>';
    $("#sl-cal").innerHTML = h;
  }

  function renderFilters() {
    const lc = [{ code: "all", flag: "🌐", label: "全部" }].concat(LANGUAGES.map((l) => ({ code: l.code, flag: l.flag, label: l.label })));
    const tc = [["all", "全部"], ["obj", "單語"], ["ph", "例句"]];
    $("#sl-filters").innerHTML = '<div class="sl-fgroup" role="group" aria-label="語言篩選">' + lc.map((l) => '<button class="chip' + (S.lang === l.code ? " on" : "") + '" data-sl="lang" data-k="' + l.code + '">' + l.flag + " " + esc(l.label) + "</button>").join("") + "</div>"
      + '<div class="sl-fgroup" role="group" aria-label="類型篩選">' + tc.map(([k, t]) => '<button class="chip' + (S.type === k ? " on" : "") + '" data-sl="type" data-k="' + k + '">' + t + "</button>").join("") + "</div>"
      + '<label class="sl-ln-toggle' + (S.learned ? " on" : "") + '" title="一併顯示標記為 ✅ 已學習 的單字（依標記時間）"><input type="checkbox" id="sl-learned"' + (S.learned ? " checked" : "") + "> ✅ 已學習</label>";
  }

  const KIND = { obj: ["單語", "k-obj"], ph: ["例句", "k-ph"], dlg: ["對話", "k-dlg"], learned: ["已學習", "k-ln"] };

  function itemHtml(e) {
    const objs = objsOf(e); if (e.kind !== "dlg" && !objs.length) return "";
    if (e.kind === "ph" && !objs[0].ph[e.i]) return "";
    const d = e.kind === "dlg" ? ctx.DIALOGUES.find((x) => x.id === e.id) : null; if (e.kind === "dlg" && !d) return "";
    const vl = viewLang(e), uid = uidOf(e.src, e.key), saved = LANG[e.lang] || {}, [kt, kc] = KIND[e.kind] || [e.kind, ""];
    const wh = whereOf(e), dk = e.src === "ln" ? ' data-src="ln"' : "";
    let h = '<article class="sl-item ' + kc + '" data-key="' + esc(e.key) + '" data-vl="' + esc(vl) + '"' + dk + '><div class="sl-meta"><span class="sl-time">' + slHM(e.t) + '</span><span class="sl-kind ' + kc + '">' + kt + '</span><span class="sl-lang" title="註記當時的語言">' + esc((saved.flag || "") + " " + (saved.label || e.lang)) + '</span>' + (wh.cat ? '<span class="sl-cat">' + esc(wh.cat) + "</span>" : "") + '<span class="sl-where">' + esc(wh.where) + "</span>" + langSwitchHtml(e, vl) + "</div>";
    h += '<div class="sl-body"><div class="sl-tx">';
    // 單語（含圖示）
    if (e.kind === "dlg") objs.forEach((o, k) => { h += wordHtml(o, vl, k === 0 ? "對話單語" : ""); });
    else h += wordHtml(objs[0], vl, "單語");
    // 儲存的內容
    if (e.kind === "ph") h += sentenceHtml(objs[0], e.i, vl, uid + "|s", "例句 " + (e.i + 1), " sl-saved");
    else if (d) h += dlgHtml(d, vl, uid + "|s");
    // 延伸練習：該單語的其他例句
    const ext = !!S.ext[uid];
    const groups = objs.map((o) => ({ o, idx: o.ph.map((_, j) => j).filter((j) => !(e.kind === "ph" && o.id === e.id && j === e.i)) })).filter((g) => g.idx.length);
    const nOther = groups.reduce((a, g) => a + g.idx.length, 0);
    if (nOther) h += '<div class="sl-extbar"><button class="sl-btn ext' + (ext ? " on" : "") + '" data-sl="ext" aria-expanded="' + ext + '">' + (ext ? "▾ 收合延伸練習" : "▸ 延伸練習") + '<small>其他例句 ' + nOther + "</small></button></div>";
    if (ext && nOther) {
      h += '<div class="sl-ext">';
      for (const g of groups) {
        if (objs.length > 1 || e.kind === "dlg") h += '<div class="sl-ext-h">' + esc(g.o.emoji) + " " + esc((g.o.w[vl] || {}).text || "") + "</div>";
        for (const j of g.idx) h += sentenceHtml(g.o, j, vl, uid + "|p|" + g.o.id + "|" + j, "例句 " + (j + 1), " sl-prac");
      }
      h += "</div>";
    }
    h += '</div><div class="sl-acts"><button class="sl-btn go" data-sl="go" title="回到 3D 並前往這個項目">🎯 前往 3D</button>'
      + '<button class="sl-btn x" data-sl="del" title="' + (e.src === "ln" ? "取消已學習" : "刪除這個時間註記") + '" aria-label="' + (e.src === "ln" ? "取消已學習" : "刪除這個時間註記") + '">✕</button></div></div></article>';
    return h;
  }

  function renderList(days) {
    const today = todayStr(), yest = addDays(today, -1);
    const wk = weekDays(S.sel);
    $("#sl-range").textContent = md(wk[0]) + "（日）～ " + md(wk[6]) + "（六）";
    let h = "";
    for (const ds of wk) {
      const list = days[ds] || [], c = { obj: 0, ph: 0, dlg: 0, learned: 0 }; for (const e of list) c[e.kind] = (c[e.kind] || 0) + 1;
      const rel = ds === today ? "今天" : ds === yest ? "昨天" : "";
      const sum = ["單語 " + c.obj, "例句 " + c.ph].concat(c.dlg ? ["對話 " + c.dlg] : [], c.learned ? ["已學習 " + c.learned] : []).join("・");
      h += '<section class="sl-daycard' + (ds === today ? " is-today" : "") + (ds === S.sel ? " is-sel" : "") + (list.length ? "" : " is-empty") + '" data-day="' + ds + '"><header class="sl-dh"><b>' + md(ds) + "（" + WD[weekday(ds)] + "）</b>" + (rel ? '<span class="sl-rel">' + rel + "</span>" : "") + '<span class="sl-dsum">' + (list.length ? sum : "尚無紀錄") + "</span></header>";
      for (const e of list) h += itemHtml(e);
      h += "</section>";
    }
    $("#sl-days").innerHTML = h;
  }

  function render() {
    if (!root || root.hidden) return;
    const list = entries(), days = byDay(list);
    renderCal(days); renderFilters(); renderList(days);
    const wk = weekDays(S.sel), n = wk.reduce((a, d) => a + (days[d] || []).length, 0);
    const tot = $("#sl-total"); if (tot) tot.textContent = "本週 " + n + " 筆";
  }
  function setSel(ds) { S.sel = ds; S.ym = ds.slice(0, 7); render(); }
  function shiftMonth(n) { const [y, m] = S.ym.split("-").map(Number); const d = new Date(Date.UTC(y, m - 1 + n, 1)); S.ym = d.getUTCFullYear() + "-" + z(d.getUTCMonth() + 1); render(); }

  function open() {
    if (!root) return;
    S.open = true; root.hidden = false; document.body.classList.add("log-open");
    document.querySelectorAll("[data-view]").forEach((b) => { const on = b.dataset.view === "log"; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
    render(); root.scrollTop = 0;
  }
  function close() {
    if (!root) return;
    S.open = false; root.hidden = true; document.body.classList.remove("log-open"); audio.stop();
    document.querySelectorAll("[data-view]").forEach((b) => { const on = b.dataset.view === "3d"; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
  }

  function findEntry(el) { const it = el.closest(".sl-item"); if (!it) return null; const src = it.dataset.src === "ln" ? "ln" : "bm", key = it.dataset.key; return { key, src, uid: uidOf(src, key), vl: it.dataset.vl || key.split(":")[0] }; }
  root?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sl]"); if (!b) return;
    const a = b.dataset.sl;
    if (a === "prev-m") return shiftMonth(-1);
    if (a === "next-m") return shiftMonth(1);
    if (a === "today" || a === "back-today") return setSel(todayStr());
    if (a === "day") return setSel(b.dataset.d);
    if (a === "prevw" || a === "prev3") return setSel(addDays(S.sel, -7));
    if (a === "nextw" || a === "next3") return setSel(addDays(S.sel, 7));
    if (a === "lang") { S.lang = b.dataset.k; return render(); }
    if (a === "type") { S.type = b.dataset.k; return render(); }
    if (a === "to3d") return close();
    const f = findEntry(b); if (!f) return;
    const vl = LANG[f.vl] ? f.vl : "ja";
    if (a === "vlang") { if (LANG[b.dataset.l]) S.vl[f.uid] = b.dataset.l; return render(); }
    if (a === "ext") { S.ext[f.uid] = !S.ext[f.uid]; return render(); }
    if (a === "reveal") { const s = b.closest(".sl-sent"); if (s && s.classList.contains("hid")) { S.rev[s.dataset.rk] = true; render(); } return; }
    if (a === "eye") { const s = b.closest(".sl-sent"); if (s) { if (S.rev[s.dataset.rk]) delete S.rev[s.dataset.rk]; else S.rev[s.dataset.rk] = true; render(); } return; }
    if (a === "wplay") { const o = OBJ[b.dataset.oid]; if (o) audio.play(ctx.wordItem(o, vl)); return; }
    if (a === "pplay" || a === "pdict") { const o = OBJ[b.dataset.oid], i = +b.dataset.i; if (o && o.ph[i]) audio.play(a === "pdict" ? ctx.dictItem(o, i, vl) : ctx.phraseItem(o, i, vl)); return; }
    if (a === "anim") { const o = OBJ[b.dataset.oid], i = +b.dataset.i; if (o && o.ph[i]) { close(); ctx.playAnim(o.id, i, vl); } return; }
    if (a === "play") { // 對話整段（以這筆目前顯示的語言播放）
      if (f.src === "bm") { const it = BM.items[f.key]; if (!it) return; const d = ctx.DIALOGUES.find((x) => x.id === (it.id || f.key.split(":")[2])); if (d) audio.playSequence(d.lines.map((_, j) => ctx.lineItem(d, j, vl))); }
      return;
    }
    if (a === "go") { close(); if (f.src === "bm") ctx.goMark(f.key); else ctx.goLearned(f.key); return; }
    if (a === "del") {
      if (f.src === "bm") { bmDel(f.key); ctx.toast("🏷 已刪除這個註記"); ctx.afterDelete(); }
      else { const [lang, ...rest] = f.key.split(":"); lnToggle(lang, rest.join(":")); ctx.toast("✅ 已取消已學習"); ctx.afterDelete(); }
      render(); return;
    }
  });
  root?.addEventListener("change", (e) => { if (e.target.id === "sl-learned") { S.learned = e.target.checked; render(); } });
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-view]"); if (!b) return; if (b.dataset.view === "log") open(); else close(); });

  return { open, close, render, isOpen, state: S };
}
