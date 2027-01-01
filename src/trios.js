// v26：🧩 三字一組 —— 每組 3 個前後有關聯的單字：清單 → 看 1→2→3 → 逐字學習（單字＋連結例句＋動畫）→ 小測驗（聽音選字、排出順序）→ 完成／下一組。
// 進度存在 langscene.study 的 trios（key：<語言>:<組id>），與 review／learned 一樣經 Firebase 同步（users/{uid}/apps/lang-scene-3d）。
import { TRIOS, TRIO } from "./data/trios.js";
import { ST, trDone, trMark } from "./study.js";
import { BM } from "./bookmarks.js";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function createTrios(ctx) {
  // ctx: { $, OBJ, LANG, CATEGORY, TOP_CATEGORIES, topOf, catOfRoom, roomOf, state, L, W, audio, wordItem, phraseItem, dictItem, act, focusTrio, highlightTrio, leaveTrio, copyText, bmKey, bmPaint, markLearned, toast, sceneLabel }
  const { $, OBJ, LANG } = ctx;
  const list = $("#trios"), panel = $("#trio-panel");
  const S = { listOpen: false, filter: "all", gid: null, phase: "intro", step: 0, rev: {}, quiz: null, order: null };
  const lang = () => ctx.state.lang;
  const isOpen = () => S.listOpen || !!S.gid;

  const groupsOf = (cat) => TRIOS.filter((g) => cat === "all" || g.cat === cat || ctx.topOf(g.cat) === cat);
  function nextGroup(g) {
    const l = lang();
    const same = TRIOS.filter((x) => x.cat === g.cat && x.id !== g.id && !trDone(l, x.id));
    if (same.length) { const i = TRIOS.indexOf(g); return same.find((x) => TRIOS.indexOf(x) > i) || same[0]; }
    const top = ctx.topOf(g.cat);
    const rel = TRIOS.filter((x) => ctx.topOf(x.cat) === top && x.id !== g.id && !trDone(l, x.id));
    if (rel.length) return rel[0];
    return TRIOS.find((x) => !trDone(l, x.id)) || null;
  }

  // ---------- 清單 ----------
  function renderList() {
    if (!list || list.hidden) return;
    const l = lang(), lg = LANG[l];
    const cats = ctx.TOP_CATEGORIES;
    let h = '<div class="tr-wrap"><div class="tr-head"><div class="sl-title"><h2>🧩 三字一組</h2><span class="tr-sub">每組 3 個前後有關聯的單字，串成小故事一起記</span></div><button class="sl-nav sl-to3d" data-tr="close-list">🗺️ 回 3D</button></div>';
    h += '<div class="tr-filters"><button class="chip' + (S.filter === "all" ? " on" : "") + '" data-tr="filter" data-k="all">全部</button>' + cats.map((c) => '<button class="chip' + (S.filter === c.id ? " on" : "") + '" data-tr="filter" data-k="' + c.id + '">' + c.emoji + " " + esc(c.zh) + "</button>").join("") + "</div>";
    const gs = groupsOf(S.filter), done = gs.filter((g) => trDone(l, g.id)).length;
    h += '<div class="tr-prog">' + lg.flag + " " + esc(lg.label) + "：已完成 <b>" + done + "</b> / " + gs.length + " 組" + (done < gs.length ? ' <button class="sl-btn" data-tr="next-any">▶ 從未完成的一組開始</button>' : " 🎉") + "</div>";
    let curCat = null;
    for (const g of gs) {
      if (g.cat !== curCat) { curCat = g.cat; const c = ctx.CATEGORY[g.cat]; h += (curCat !== gs[0].cat ? "</div>" : "") + '<h3 class="tr-cat">' + c.emoji + " " + esc(c.zh) + "</h3><div class=\"tr-grid\">"; }
      const d = trDone(l, g.id);
      h += '<button class="tr-card' + (d ? " done" : "") + '" data-tr="start" data-g="' + g.id + '"><span class="tr-card-t">' + esc(g.title) + (d ? '<i class="tr-done">✅ 已完成</i>' : "") + '</span><span class="tr-chain">' + g.ids.map((id, k) => { const o = OBJ[id]; const w = o.w[l] || {}; return (k ? '<i class="tr-arrow">→</i>' : "") + '<span class="tr-node"><span class="tr-em">' + o.emoji + '</span><b>' + esc(w.text) + "</b>" + (l === "ja" && w.reading && w.reading !== w.text ? "<small>" + esc(w.reading) + "</small>" : "") + "</span>"; }).join("") + "</span></button>";
    }
    if (curCat) h += "</div>";
    h += "</div>";
    list.innerHTML = h;
  }

  // ---------- 學習面板 ----------
  const G = () => TRIO[S.gid];
  function chainHtml(g, active) {
    const l = lang();
    return '<div class="tp-chain">' + g.ids.map((id, k) => { const o = OBJ[id], w = o.w[l] || {}; return (k ? '<i class="tr-arrow">→</i>' : "") + '<button class="tp-node' + (k === active ? " on" : "") + (active > k || S.phase === "done" ? " past" : "") + '" data-tr="jump" data-k="' + k + '"><span class="tp-num">' + (k + 1) + '</span><span class="tr-em">' + o.emoji + '</span><b>' + esc(w.text) + "</b></button>"; }).join("") + "</div>";
  }
  function sentenceHtml(g, k) {
    const l = lang(), lg = LANG[l], o = OBJ[g.ids[k]], i = g.ph[k], p = o.ph[i]?.[l] || {};
    const rk = g.id + "|" + k + "|" + l, hid = !S.rev[rk];
    const reading = lg.showReading && p.reading && p.reading !== p.text ? p.reading : "";
    const key = ctx.bmKey("ph", o.id, i);
    return '<div class="tp-sent ph-block' + (hid ? " hid" : "") + '" data-rk="' + esc(rk) + '" data-i="' + i + '"><div class="tp-sent-h">🔗 連結例句 ' + (k + 1) + "</div>"
      + '<div class="tp-stx" data-tr="reveal" title="' + (hid ? "點一下顯示文字" : "") + '">' + (l === "ja" ? '<em class="sl-form">ます形</em>' : "") + '<div class="t1">' + esc(p.text) + "</div>" + (reading ? '<div class="t2">' + esc(reading) + "</div>" : "")
      + (l === "ja" && p.dictText ? '<div class="t3 sl-dict"><em>辞書形</em> ' + esc(p.dictText + (p.dictReading && p.dictReading !== p.dictText ? "（" + p.dictReading + "）" : "")) + "</div>" : "") + "</div>"
      + '<div class="tp-sacts"><button class="sl-btn play" data-tr="pplay" title="播放例句＋3D 動畫（依目前語速）">🔊 例句＋🎬</button>' + (l === "ja" && p.dictText ? '<button class="sl-btn play dict" data-tr="pdict" title="播放辞書形＋3D 動畫">🔊<small>辞</small></button>' : "")
      + '<button class="sl-btn eye" data-tr="eye">' + (hid ? "👁" : "🙈 收合") + '</button><button class="ph-copy" data-tr="copy" title="複製整段例句">📋</button><button class="bm-btn" data-bm="' + key + '"></button></div></div>';
  }
  function quizHtml(g) {
    const l = lang(), q = S.quiz;
    if (q.kind === "listen") {
      const target = g.ids[q.target];
      return '<div class="tp-quiz"><div class="tp-q-h">🎧 小測驗 1／2：聽發音，選出是哪一個單字</div><div class="tp-q-play"><button class="btn" data-tr="q-listen">🔊 再聽一次</button><span class="muted">第 ' + (q.asked.length + 1) + " / 3 題" + (q.msg ? "・" + esc(q.msg) : "") + "</span></div>"
        + '<div class="tp-q-opts">' + q.opts.map((id) => { const o = OBJ[id]; return '<button class="tp-opt' + (q.wrong === id ? " bad" : "") + (q.right === id ? " ok" : "") + '" data-tr="q-pick" data-id="' + id + '"><span class="tr-em">' + o.emoji + "</span><b>" + esc((o.w[l] || {}).text) + "</b></button>"; }).join("") + "</div></div>";
    }
    const od = S.order;
    return '<div class="tp-quiz"><div class="tp-q-h">🔢 小測驗 2／2：依照故事順序，依序點 1 → 2 → 3</div><div class="tp-order-slot">' + [0, 1, 2].map((k) => { const id = od.picked[k]; const o = id ? OBJ[id] : null; return '<span class="tp-slot' + (o ? " filled" : "") + '"><i>' + (k + 1) + "</i>" + (o ? '<span class="tr-em">' + o.emoji + "</span>" + esc((o.w[l] || {}).text) : "？") + "</span>" + (k < 2 ? '<i class="tr-arrow">→</i>' : ""); }).join("") + "</div>"
      + '<div class="tp-q-opts">' + od.opts.map((id) => { const o = OBJ[id]; return '<button class="tp-opt' + (od.picked.includes(id) ? " used" : "") + (od.bad === id ? " bad" : "") + '" data-tr="o-pick" data-id="' + id + '"' + (od.picked.includes(id) ? " disabled" : "") + '><span class="tr-em">' + o.emoji + "</span><b>" + esc((o.w[l] || {}).text) + "</b></button>"; }).join("") + "</div>"
      + (od.msg ? '<div class="tp-msg">' + esc(od.msg) + "</div>" : "") + (od.picked.length ? '<button class="sl-btn" data-tr="o-reset">↺ 重排</button>' : "") + "</div>";
  }
  function renderPanel() {
    if (!panel) return;
    const g = G();
    if (!g) { panel.hidden = true; document.body.classList.remove("trio-on"); return; }
    panel.hidden = false; document.body.classList.add("trio-on");
    const l = lang();
    let h = '<div class="tp-head"><button class="sl-btn" data-tr="back-list">‹ 組別清單</button><b class="tp-title">🧩 ' + esc(g.title) + "</b>" + (trDone(l, g.id) ? '<i class="tr-done">✅ 已完成</i>' : "") + '<button class="sl-btn x" data-tr="exit" title="結束三字一組">✕</button></div>';
    const active = S.phase === "step" ? S.step : -1;
    h += chainHtml(g, active);
    if (S.phase === "intro") {
      h += '<div class="tp-intro">3D 裡已同時標出這 3 個物品。照 1 → 2 → 3 的順序，一個一個學，注意前後的關聯。</div><div class="tp-nav"><button class="btn" data-tr="begin">▶ 開始：第 1 個</button></div>';
    } else if (S.phase === "step") {
      const k = S.step, o = OBJ[g.ids[k]], w = o.w[l] || {}, lg = LANG[l];
      h += '<div class="tp-word"><span class="tp-num big">' + (k + 1) + '</span><span class="tr-em big">' + o.emoji + '</span><span class="tp-w"><b>' + esc(w.text) + "</b>" + (lg.showReading && w.reading && w.reading !== w.text ? "<small>" + esc(w.reading) + "</small>" : "") + '</span><button class="sl-btn play" data-tr="wplay" title="播放單字">🔊</button><button class="ph-copy" data-tr="copyword" title="複製單字">📋</button><button class="bm-btn" data-bm="' + ctx.bmKey("obj", o.id) + '"></button></div>';
      h += sentenceHtml(g, k);
      h += '<div class="tp-nav">' + (k > 0 ? '<button class="sl-btn" data-tr="prev">‹ 上一個</button>' : "") + '<button class="btn" data-tr="replay">🔁 再看一次</button>' + (k < 2 ? '<button class="btn" data-tr="next">下一個 ›</button>' : '<button class="btn" data-tr="to-quiz">🎧 小測驗 ›</button>') + "</div>";
    } else if (S.phase === "quiz") {
      h += quizHtml(g);
    } else if (S.phase === "done") {
      const nx = nextGroup(g);
      h += '<div class="tp-done"><div class="tp-done-h">🎉 完成這一組！3 個單字已標記 ✅ 已學習</div><div class="tp-story">' + g.ids.map((id, k) => { const o = OBJ[id], p = o.ph[g.ph[k]]?.[l] || {}; return '<div class="tp-story-l"><span class="tp-num">' + (k + 1) + "</span>" + o.emoji + " " + esc(p.text) + "</div>"; }).join("") + "</div>"
        + '<div class="tp-nav"><button class="sl-btn" data-tr="restart">↺ 再學一次</button>' + (nx ? '<button class="btn" data-tr="next-group" data-g="' + nx.id + '">下一組 › ' + esc(nx.title) + "</button>" : '<span class="muted">全部組別都完成了 🎉</span>') + '<button class="sl-btn" data-tr="back-list">組別清單</button></div></div>';
    }
    panel.innerHTML = h;
    ctx.bmPaint();
  }

  // ---------- 動作 ----------
  function openList() {
    if (!list) return;
    ctx.leaveTrio?.();
    S.gid = null; renderPanel();
    S.listOpen = true; list.hidden = false; document.body.classList.add("trio-list-open");
    document.querySelectorAll("[data-view]").forEach((b) => { const on = b.dataset.view === "trio"; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
    renderList(); list.scrollTop = 0;
  }
  function closeList() {
    if (!list) return;
    S.listOpen = false; list.hidden = true; document.body.classList.remove("trio-list-open");
    document.querySelectorAll("[data-view]").forEach((b) => { const on = b.dataset.view === "3d"; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
  }
  function startGroup(gid) {
    const g = TRIO[gid]; if (!g) return;
    closeList();
    S.gid = gid; S.phase = "intro"; S.step = 0; S.quiz = null; S.order = null;
    ctx.focusTrio(g, -1);
    renderPanel();
  }
  function playStep(k, withWord = true) {
    const g = G(), l = lang(), o = OBJ[g.ids[k]], i = g.ph[k];
    ctx.focusTrio(g, k);
    const go = () => { ctx.audio.play(ctx.phraseItem(o, i, l)).then(() => {}); setTimeout(() => ctx.act(o, i), 50); };
    if (withWord) ctx.audio.play(ctx.wordItem(o, l)).then(() => { if (S.gid === g.id && S.phase === "step" && S.step === k) go(); }); else go();
  }
  function goStep(k) { S.phase = "step"; S.step = k; renderPanel(); playStep(k); }
  function startQuiz() {
    const g = G();
    S.phase = "quiz";
    const seq = shuffle([0, 1, 2]);
    S.quiz = { kind: "listen", seq, asked: [], target: seq[0], opts: shuffle(g.ids), wrong: null, right: null, msg: "" };
    S.order = null;
    ctx.highlightTrio(g);
    renderPanel();
    setTimeout(() => { const o = OBJ[g.ids[S.quiz.target]]; ctx.audio.play(ctx.wordItem(o, lang())); }, 300);
  }
  function startOrder() {
    const g = G();
    S.quiz.kind = "order";
    S.order = { opts: shuffle(g.ids), picked: [], bad: null, msg: "" };
    renderPanel();
  }
  function finish() {
    const g = G(), l = lang();
    trMark(l, g.id);
    ctx.markLearned(l, g.ids);
    S.phase = "done";
    ctx.highlightTrio(g);
    renderPanel();
  }
  function exitStudy() { S.gid = null; ctx.audio.stop(); renderPanel(); ctx.leaveTrio?.(); }

  list?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tr]"); if (!b) return;
    const a = b.dataset.tr;
    if (a === "close-list") return closeList();
    if (a === "filter") { S.filter = b.dataset.k; return renderList(); }
    if (a === "start") return startGroup(b.dataset.g);
    if (a === "next-any") { const l = lang(); const gs = groupsOf(S.filter); const g = gs.find((x) => !trDone(l, x.id)) || TRIOS.find((x) => !trDone(l, x.id)); if (g) startGroup(g.id); }
  });
  panel?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tr]"); if (!b) return;
    const g = G(); if (!g) return;
    const a = b.dataset.tr, l = lang();
    if (a === "back-list") { exitStudy(); return openList(); }
    if (a === "exit") return exitStudy();
    if (a === "begin") return goStep(0);
    if (a === "next") return goStep(Math.min(2, S.step + 1));
    if (a === "prev") return goStep(Math.max(0, S.step - 1));
    if (a === "jump") { const k = +b.dataset.k; if (S.phase === "step" || S.phase === "intro") return goStep(k); return; }
    if (a === "replay") return playStep(S.step);
    if (a === "wplay") { const o = OBJ[g.ids[S.step]]; return ctx.audio.play(ctx.wordItem(o, l)); }
    if (a === "pplay" || a === "pdict") { const o = OBJ[g.ids[S.step]], i = g.ph[S.step]; ctx.audio.play(a === "pdict" ? ctx.dictItem(o, i, l) : ctx.phraseItem(o, i, l)); ctx.act(o, i); return; }
    if (a === "reveal") { const s = b.closest(".tp-sent"); if (s && s.classList.contains("hid")) { S.rev[s.dataset.rk] = true; renderPanel(); } return; }
    if (a === "eye") { const s = b.closest(".tp-sent"); if (s) { if (S.rev[s.dataset.rk]) delete S.rev[s.dataset.rk]; else S.rev[s.dataset.rk] = true; renderPanel(); } return; }
    if (a === "copy") { const o = OBJ[g.ids[S.step]], p = o.ph[g.ph[S.step]][l] || {}; const lines = [p.text]; if (l === "ja" && p.dictText) lines.push(p.dictText); return ctx.copyText(lines.filter(Boolean).join("\n"), b, "📋 已複製例句"); }
    if (a === "copyword") { const o = OBJ[g.ids[S.step]], w = o.w[l] || {}; const lines = [w.text]; if (l === "ja" && w.reading && w.reading !== w.text) lines.push(w.reading); return ctx.copyText(lines.join("\n"), b, "📋 已複製單字"); }
    if (a === "to-quiz") return startQuiz();
    if (a === "q-listen") { const o = OBJ[g.ids[S.quiz.target]]; return ctx.audio.play(ctx.wordItem(o, l)); }
    if (a === "q-pick") {
      const q = S.quiz, id = b.dataset.id;
      if (id === g.ids[q.target]) {
        q.asked.push(q.target); q.right = id; q.wrong = null; q.msg = "✅ 答對了";
        if (q.asked.length >= 3) { renderPanel(); return setTimeout(startOrder, 700); }
        q.target = q.seq[q.asked.length]; renderPanel();
        setTimeout(() => { q.right = null; q.msg = ""; renderPanel(); ctx.audio.play(ctx.wordItem(OBJ[g.ids[q.target]], l)); }, 700);
      } else { q.wrong = id; q.msg = "再聽一次試試"; renderPanel(); }
      return;
    }
    if (a === "o-pick") {
      const od = S.order, id = b.dataset.id, want = g.ids[od.picked.length];
      if (id === want) { od.picked.push(id); od.bad = null; od.msg = ""; if (od.picked.length === 3) { renderPanel(); return setTimeout(finish, 500); } }
      else { od.bad = id; od.msg = "順序不對，想想故事的先後"; }
      return renderPanel();
    }
    if (a === "o-reset") { S.order.picked = []; S.order.msg = ""; return renderPanel(); }
    if (a === "restart") return goStep(0);
    if (a === "next-group") return startGroup(b.dataset.g);
  });
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-view]"); if (!b) return; if (b.dataset.view === "trio") { if (S.gid) exitStudy(); openList(); } else { if (S.listOpen) closeList(); if (S.gid && b.dataset.view === "log") exitStudy(); } });

  function refresh() { if (S.listOpen) renderList(); if (S.gid) renderPanel(); }
  return { openList, closeList, startGroup, refresh, exitStudy, isOpen, state: S, nextGroup };
}
