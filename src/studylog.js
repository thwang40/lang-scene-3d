// v23：📅 學習紀錄頁籤 —— 左側月曆＋右側三天學習清單。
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

export function createStudyLog(ctx) {
  // ctx: { $, OBJ, roomOf, catLabelOfRoom, LANG, LANGUAGES, audio, wordItem, phraseItem, dictItem, lineItem, goMark, goLearned, toast }
  const { $, OBJ, roomOf, catLabelOfRoom, LANG, LANGUAGES, audio } = ctx;
  const root = $("#studylog");
  const S = { open: false, sel: todayStr(), ym: todayStr().slice(0, 7), lang: "all", type: "all", learned: false };
  const isOpen = () => S.open;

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

  function textOf(e) {
    const lg = LANG[e.lang] || {};
    if (e.kind === "dlg") {
      const d = ctx.DIALOGUES.find((x) => x.id === e.id); if (!d) return null;
      const r = roomOf(d.room), l0 = d.lines[0]?.[e.lang] || {};
      return { emoji: "💬", where: (r ? r.emoji + " " + r.zh + "｜" : "") + d.title, cat: r ? catLabelOfRoom(d.room) : "", main: l0.text || "", reading: lg.showReading && l0.reading && l0.reading !== l0.text ? l0.reading : "", dict: "", sub: d.lines.length + " 句" };
    }
    const o = OBJ[e.id]; if (!o) return null;
    const r = roomOf(o.room), w = o.w[e.lang] || { text: "—" };
    const where = (r ? r.emoji + " " + r.zh : "") + (e.kind === "ph" ? "・" + w.text : "");
    if (e.kind === "ph") {
      const p = o.ph[e.i]?.[e.lang]; if (!p) return null;
      return { emoji: o.emoji, where, cat: catLabelOfRoom(o.room), main: p.text, reading: lg.showReading && p.reading && p.reading !== p.text ? p.reading : "", dict: p.dictText ? p.dictText + (p.dictReading && p.dictReading !== p.dictText ? "（" + p.dictReading + "）" : "") : "", sub: "第 " + (e.i + 1) + " 句" };
    }
    return { emoji: o.emoji, where, cat: catLabelOfRoom(o.room), main: w.text, reading: lg.showReading && w.reading && w.reading !== w.text ? w.reading : "", dict: "", sub: "" };
  }
  const KIND = { obj: ["單語", "k-obj"], ph: ["例句", "k-ph"], dlg: ["對話", "k-dlg"], learned: ["已學習", "k-ln"] };

  function renderCal(days) {
    const [y, m] = S.ym.split("-").map(Number), today = todayStr();
    const first = y + "-" + z(m) + "-01", lead = weekday(first), nDays = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const win = [S.sel, addDays(S.sel, -1), addDays(S.sel, -2)];
    let h = '<div class="sl-cal-head"><button class="sl-nav" data-sl="prev-m" aria-label="上個月">‹</button><b class="sl-month">' + y + " 年 " + m + ' 月</b><button class="sl-nav" data-sl="next-m" aria-label="下個月">›</button><button class="sl-today" data-sl="today">今天</button></div>';
    h += '<div class="sl-grid sl-wd">' + WD.map((w, i) => '<span class="' + (i === 0 ? "sun" : i === 6 ? "sat" : "") + '">' + w + "</span>").join("") + "</div><div class=\"sl-grid sl-cells\">";
    for (let i = 0; i < lead; i++) h += '<span class="sl-day blank"></span>';
    let mDays = 0, mObj = 0, mPh = 0, mDlg = 0, mLn = 0;
    for (let d = 1; d <= nDays; d++) {
      const ds = y + "-" + z(m) + "-" + z(d), list = days[ds] || [], wd = weekday(ds);
      const c = { obj: 0, ph: 0, dlg: 0, learned: 0 }; for (const e of list) c[e.kind] = (c[e.kind] || 0) + 1;
      if (list.length) { mDays++; mObj += c.obj; mPh += c.ph; mDlg += c.dlg; mLn += c.learned; }
      const cls = ["sl-day", wd === 0 ? "sun" : wd === 6 ? "sat" : "", ds === today ? "today" : "", ds === S.sel ? "sel" : "", win.includes(ds) ? "win" : "", list.length ? "has" : ""].filter(Boolean).join(" ");
      h += '<button class="' + cls + '" data-sl="day" data-d="' + ds + '" aria-label="' + ds + (list.length ? "，" + list.length + " 筆" : "") + '"' + (ds === S.sel ? ' aria-pressed="true"' : "") + '><span class="n">' + d + "</span>"
        + (list.length ? '<span class="sl-cnt">' + list.length + '<i> 筆</i></span>' : "") + "</button>";
    }
    h += "</div>";
    h += '<div class="sl-sum"><div class="sl-sum-t">' + m + ' 月學習摘要</div><div class="sl-sum-row"><span><b>' + mDays + '</b>本月學習天數</span><span><b>' + mObj + '</b>本月單語數</span><span><b>' + mPh + '</b>本月例句數</span>' + (mDlg ? "<span><b>" + mDlg + "</b>本月對話數</span>" : "") + (mLn ? "<span><b>" + mLn + "</b>本月已學習</span>" : "") + "</div></div>";
    h += '<div class="sl-legend"><span><i class="lg-today"></i>今天</span><span><i class="lg-sel"></i>選定日期</span><span><i class="lg-win"></i>右側顯示的三天</span></div>';
    $("#sl-cal").innerHTML = h;
  }

  function renderFilters(all) {
    const lc = [{ code: "all", flag: "🌐", label: "全部" }].concat(LANGUAGES.map((l) => ({ code: l.code, flag: l.flag, label: l.label })));
    const tc = [["all", "全部"], ["obj", "單語"], ["ph", "例句"]];
    $("#sl-filters").innerHTML = '<div class="sl-fgroup" role="group" aria-label="語言篩選">' + lc.map((l) => '<button class="chip' + (S.lang === l.code ? " on" : "") + '" data-sl="lang" data-k="' + l.code + '">' + l.flag + " " + esc(l.label) + "</button>").join("") + "</div>"
      + '<div class="sl-fgroup" role="group" aria-label="類型篩選">' + tc.map(([k, t]) => '<button class="chip' + (S.type === k ? " on" : "") + '" data-sl="type" data-k="' + k + '">' + t + "</button>").join("") + "</div>"
      + '<label class="sl-ln-toggle' + (S.learned ? " on" : "") + '" title="一併顯示標記為 ✅ 已學習 的單字（依標記時間）"><input type="checkbox" id="sl-learned"' + (S.learned ? " checked" : "") + "> ✅ 已學習</label>";
  }

  function renderList(days) {
    const today = todayStr(), yest = addDays(today, -1);
    const ds3 = [S.sel, addDays(S.sel, -1), addDays(S.sel, -2)];
    $("#sl-range").textContent = md(ds3[2]) + " ～ " + md(ds3[0]);
    let h = "";
    for (const ds of ds3) {
      const list = days[ds] || [], c = { obj: 0, ph: 0, dlg: 0, learned: 0 }; for (const e of list) c[e.kind] = (c[e.kind] || 0) + 1;
      const rel = ds === today ? "今天" : ds === yest ? "昨天" : "";
      const sum = ["單語 " + c.obj, "例句 " + c.ph].concat(c.dlg ? ["對話 " + c.dlg] : [], c.learned ? ["已學習 " + c.learned] : []).join("・");
      h += '<section class="sl-daycard' + (ds === today ? " is-today" : "") + (ds === S.sel ? " is-sel" : "") + '" data-day="' + ds + '"><header class="sl-dh"><b>' + md(ds) + "（" + WD[weekday(ds)] + "）</b>" + (rel ? '<span class="sl-rel">' + rel + "</span>" : "") + '<span class="sl-dsum">' + (list.length ? sum : "0 筆") + "</span></header>";
      if (!list.length) h += '<div class="sl-empty">🏷 這天尚未留下時間註記</div>';
      for (const e of list) {
        const tx = textOf(e); if (!tx) continue;
        const lg = LANG[e.lang] || {}, [kt, kc] = KIND[e.kind] || [e.kind, ""];
        const dk = e.src === "ln" ? ' data-src="ln"' : "";
        h += '<article class="sl-item ' + kc + '" data-key="' + esc(e.key) + '"' + dk + '><div class="sl-meta"><span class="sl-time">' + slHM(e.t) + '</span><span class="sl-kind ' + kc + '">' + kt + '</span><span class="sl-lang">' + esc((lg.flag || "") + " " + (lg.label || e.lang)) + '</span>' + (tx.cat ? '<span class="sl-cat">' + esc(tx.cat) + "</span>" : "") + '<span class="sl-where">' + esc(tx.where) + "</span></div>"
          + '<div class="sl-body"><div class="sl-tx"><div class="t1">' + (e.kind === "obj" || e.kind === "learned" ? esc(tx.emoji) + " " : "") + esc(tx.main) + "</div>" + (tx.reading ? '<div class="t2">' + esc(tx.reading) + "</div>" : "") + (tx.dict ? '<div class="t3 sl-dict"><em>辞書形</em> ' + esc(tx.dict) + "</div>" : "") + "</div>"
          + '<div class="sl-acts"><button class="sl-btn play" data-sl="play" title="播放（依目前語速）" aria-label="播放">🔊</button>' + (tx.dict ? '<button class="sl-btn play dict" data-sl="playdict" title="播放辞書形" aria-label="播放辞書形">🔊<small>辞</small></button>' : "")
          + '<button class="sl-btn go" data-sl="go" title="回到 3D 並前往這個項目">🎯 前往 3D</button>'
          + '<button class="sl-btn x" data-sl="del" title="' + (e.src === "ln" ? "取消已學習" : "刪除這個時間註記") + '" aria-label="' + (e.src === "ln" ? "取消已學習" : "刪除這個時間註記") + '">✕</button></div></div></article>';
      }
      h += "</section>";
    }
    $("#sl-days").innerHTML = h;
  }

  function render() {
    if (!root || root.hidden) return;
    const list = entries(), days = byDay(list);
    renderCal(days); renderFilters(list); renderList(days);
    const tot = $("#sl-total"); if (tot) tot.textContent = list.length ? "共 " + list.length + " 筆" : "";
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

  function findEntry(el) { const it = el.closest(".sl-item"); if (!it) return null; return { key: it.dataset.key, src: it.dataset.src === "ln" ? "ln" : "bm" }; }
  root?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sl]"); if (!b) return;
    const a = b.dataset.sl;
    if (a === "prev-m") return shiftMonth(-1);
    if (a === "next-m") return shiftMonth(1);
    if (a === "today" || a === "back-today") return setSel(todayStr());
    if (a === "day") return setSel(b.dataset.d);
    if (a === "prev3") return setSel(addDays(S.sel, -3));
    if (a === "next3") return setSel(addDays(S.sel, 3));
    if (a === "lang") { S.lang = b.dataset.k; return render(); }
    if (a === "type") { S.type = b.dataset.k; return render(); }
    if (a === "to3d") return close();
    const f = findEntry(b); if (!f) return;
    if (a === "play" || a === "playdict") {
      if (f.src === "bm") { const it = BM.items[f.key]; if (!it) return; const [lang, kind, id, i] = f.key.split(":"); const lg = it.lang || lang, kd = it.kind || kind, oid = it.id || id, idx = it.i != null ? it.i : +i;
        if (kd === "dlg") { const d = ctx.DIALOGUES.find((x) => x.id === oid); if (d) audio.playSequence(d.lines.map((_, j) => ctx.lineItem(d, j, lg))); }
        else { const o = OBJ[oid]; if (!o) return; audio.play(kd === "ph" ? (a === "playdict" ? ctx.dictItem(o, idx, lg) : ctx.phraseItem(o, idx, lg)) : ctx.wordItem(o, lg)); } }
      else { const o = OBJ[f.key.split(":").slice(1).join(":")]; if (o) audio.play(ctx.wordItem(o, f.key.split(":")[0])); }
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
