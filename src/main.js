import "./style.css";
import { LANGUAGES, LANG, DEFAULT_LANG } from "./data/languages.js";
import { CATEGORIES, CATEGORY } from "./data/categories.js";
import { OBJECTS, OBJ } from "./data/vocab.js";
import { DIALOGUES } from "./data/dialogues.js";
import { createScene } from "./scene.js";
import * as audio from "./audio.js";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const saved = JSON.parse(localStorage.getItem("langscene.v2") || "{}");
// showEn：英文提示預設隱藏（每次開啟都從隱藏開始）
const state = { cat: "home", lang: LANG[saved.lang] ? saved.lang : DEFAULT_LANG, floor: null, room: null, obj: null, tab: "vocab", labels: saved.labels ?? true, showEn: false, isolate: true, listenOnly: false, rate: 1,
  quiz: { scope: "room", mode: "see", target: null, score: 0, total: 0, streak: 0, best: saved.best || 0 } };
const persist = () => localStorage.setItem("langscene.v2", JSON.stringify({ lang: state.lang, labels: state.labels, best: state.quiz.best }));
const cat = () => CATEGORY[state.cat];
const L = () => LANG[state.lang];
const roomOf = (id) => cat().rooms.find((r) => r.id === id);
const floorRooms = (f) => cat().rooms.filter((r) => !f || r.floor === f);
const objsIn = (rid) => OBJECTS.filter((o) => !rid || o.room === rid);
const scopeObjs = () => (state.room ? objsIn(state.room) : state.floor ? OBJECTS.filter((o) => roomOf(o.room).floor === state.floor) : OBJECTS);
const W = (o, l = state.lang) => o.w[l] || { text: "—" };
const lvl = (o, l = state.lang) => o.level?.[l] || LANG[l].badge;
const badge = (b) => '<span class="badge' + (b === "N5+" ? " plus" : "") + '" title="' + (b === "N5+" ? "居家必備字（不在 N5 字表，句型仍是 N5）" : esc(L().levelName)) + '">' + esc(b) + "</span>";
// 英文提示：學英文時不重複顯示
const gloss = (en) => (state.lang === "en" || !en ? "" : '<span class="gl"><button class="en-pill" data-act="peek" title="點一下偷看英文">EN</button><span class="en-t">' + esc(en) + "</span></span>");
function readingHtml(t, l = state.lang) { const lg = LANG[l]; let h = ""; if (lg.showReading && t.reading && t.reading !== t.text) h += '<div class="t2">' + esc(t.reading) + "</div>"; if (lg.showRomaji && t.romaji) h += '<div class="t3">' + esc(t.romaji) + "</div>"; return h; }
const wordItem = (o, l = state.lang) => ({ src: audio.wordSrc(l, o.id), text: W(o, l).text, speechLang: LANG[l].speechLang });
const phraseItem = (o, i) => ({ src: audio.phraseSrc(state.lang, o.id, i), text: o.ph[i][state.lang]?.text, speechLang: L().speechLang });
const dictItem = (o, i) => ({ src: audio.dictSrc(state.lang, o.id, i), text: o.ph[i][state.lang]?.dictText, speechLang: L().speechLang });
const lineItem = (d, i) => ({ src: audio.lineSrc(state.lang, d.id, i), text: d.lines[i][state.lang]?.text, speechLang: L().speechLang });

// ---------- 3D ----------
const sc = createScene($("#scene"), cat(), { onPick, onHover });
window.__lang = { state, sc, audio, OBJECTS, DIALOGUES, setFloor: (f) => setFloor(f), setRoom: (r) => setRoom(r) };
$("#loading").remove();
let lastPick = 0;
function onHover(id, e) { const t = $("#tooltip"); if (!id || performance.now() - lastPick < 600) { t.hidden = true; return; } const o = OBJ[id], w = W(o); t.hidden = false; t.textContent = o.emoji + " " + w.text + (L().showReading && w.reading !== w.text ? "（" + w.reading + "）" : ""); t.style.left = e.clientX + 14 + "px"; t.style.top = e.clientY + 12 + "px"; }
function onPick(id) { lastPick = performance.now(); $("#tooltip").hidden = true;
  if (state.tab === "quiz" && state.quiz.target) { if (id) answerQuiz(id); return; }
  if (id) selectObject(id); }
function selectObject(id, fly = true) {
  const o = OBJ[id], r = roomOf(o.room); state.obj = id;
  if (state.room !== o.room) { state.room = o.room; state.floor = r.floor; sc.setView(r.floor, o.room); renderNav(); renderLabels(); setTimeout(() => sc.focusObject(id, fly), 650); } else sc.focusObject(id, fly);
  sc.mark([]); if (state.tab !== "vocab") setTab("vocab"); else renderVocab();
  audio.play(wordItem(o), 1); openPanel();
}
function setFloor(f) { if (f) { state.isolate = true; sc.setIsolate(true); } state.floor = f; state.room = null; state.obj = null; sc.clearSelection(); sc.mark([]); sc.setView(f, null); renderNav(); renderAll(); }
function setRoom(id) { const r = roomOf(id); state.room = id; state.floor = r.floor; state.obj = null; sc.clearSelection(); sc.mark([]); sc.setView(r.floor, id); renderNav(); renderAll(); }
function hideTip() { $("#tooltip").hidden = true; }

// ---------- 頂部 ----------
$("#cat").innerHTML = CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.emoji + " " + esc(c.zh) + "</option>").join("") + '<option disabled>🍜 餐廳（即將推出）</option><option disabled>🚉 車站（即將推出）</option><option disabled>🛒 超市（即將推出）</option><option disabled>🏢 辦公室（即將推出）</option>';
$("#langs").innerHTML = LANGUAGES.map((l) => '<button class="lang-btn" role="tab" data-lang="' + l.code + '" title="' + esc(l.label + "（" + l.levelName + "）") + '">' + l.flag + ' <span class="nm">' + esc(l.label) + '</span><span class="lv">' + esc(l.badge) + "</span></button>").join("");
$("#langs").addEventListener("click", (e) => { const b = e.target.closest(".lang-btn"); if (b) setLang(b.dataset.lang); });
function setLang(code) { state.lang = code; persist(); audio.stop(); state.quiz.target = null; renderAll(); }
$("#label-btn").addEventListener("click", () => { state.labels = !state.labels; persist(); renderTopBtns(); });
$("#en-btn").addEventListener("click", () => { state.showEn = !state.showEn; document.querySelectorAll(".gl.peek").forEach((x) => x.classList.remove("peek")); renderTopBtns(); });
function renderTopBtns() { const b = $("#label-btn"); b.classList.toggle("on", state.labels); b.querySelector("span").textContent = state.labels ? "隱藏標籤" : "顯示標籤"; sc.setLabelsVisible(state.labels);
  const e = $("#en-btn"); e.classList.toggle("on", state.showEn); e.innerHTML = state.showEn ? "🙈 <span>隱藏英文提示</span>" : "👁 <span>顯示英文提示</span>"; e.hidden = state.lang === "en"; document.body.classList.toggle("show-en", state.showEn); }
document.addEventListener("click", (e) => { const p = e.target.closest('[data-act="peek"]'); if (p) { e.stopPropagation(); p.parentElement.classList.toggle("peek"); } }, true);

function renderNav() {
  const fl = [{ id: null, emoji: "🏠", zh: "全棟總覽" }].concat(cat().floors);
  $("#floors").innerHTML = fl.map((f) => '<button class="floor-btn' + (state.floor === f.id ? " active" : "") + '" data-floor="' + (f.id || "") + '">' + (f.id === null ? "🏠 " : f.id === "G" ? "🌳 " : "") + esc(f.zh) + "</button>").join("") +
    (state.floor ? '<button class="floor-btn iso' + (state.isolate ? " on" : "") + '" id="iso-btn" title="只顯示選取的樓層／疊層顯示">' + (state.isolate ? "🔲 只看單層" : "🧱 疊層顯示") + "</button>" : "");
  $("#rooms").innerHTML = floorRooms(state.floor).map((r) => '<button class="view-btn' + (state.room === r.id ? " active" : "") + '" data-room="' + r.id + '">' + r.emoji + " " + esc(r.zh) + "<small>" + esc(r.name[state.lang]?.text || "") + "</small></button>").join("");
}
$("#floors").addEventListener("click", (e) => { const b = e.target.closest(".floor-btn"); if (!b) return; hideTip(); if (b.id === "iso-btn") { state.isolate = !state.isolate; sc.setIsolate(state.isolate); renderNav(); return; } setFloor(b.dataset.floor || null); });
$("#rooms").addEventListener("click", (e) => { const b = e.target.closest(".view-btn"); if (b) { hideTip(); setRoom(b.dataset.room); } });
function renderLabels() {
  const map = {}; for (const o of OBJECTS) { const w = W(o); map[o.id] = esc(w.text) + (L().showReading && w.reading && w.reading !== w.text ? '<span class="rd">' + esc(w.reading) + "</span>" : ""); }
  sc.setLabels(map); sc.setLabelFilter((id) => state.room ? OBJ[id].room === state.room : state.floor ? roomOf(OBJ[id].room).floor === state.floor : true);
}

// ---------- 分頁 ----------
document.querySelector(".tabs").addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) setTab(b.dataset.tab); });
function setTab(t) { state.tab = t; audio.stop(); document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === t)); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== t; if (t !== "quiz") state.quiz.target = null; if (t !== "dialog") sc.mark([]); renderAll(); openPanel(); }
$("#panel-handle").addEventListener("click", () => document.body.classList.toggle("panel-min"));
function openPanel() { document.body.classList.remove("panel-min"); }
let toastT = 0;
function act(o, i) { const ph = o.ph[i]; const dur = sc.anim.play(o.id, ph.anim); const t = $("#toast"); t.hidden = false; t.innerHTML = "🎬 演出中… <b>" + esc(ph[state.lang]?.text || "") + "</b>"; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), dur || 2800); }

// 物品單字
function renderVocab() {
  const el = $("#tab-vocab"), lg = L();
  if (state.obj) {
    const o = OBJ[state.obj], w = W(o), r = roomOf(o.room);
    el.innerHTML = '<button class="back" data-act="back">← ' + esc(r.zh) + "的所有物品</button>" +
      '<div class="card"><div class="word-top"><span>' + o.emoji + " " + esc(r.zh) + "</span>" + badge(lvl(o)) + "</div>" +
      '<div class="big">' + esc(w.text) + "</div>" + (lg.showReading && w.reading && w.reading !== w.text ? '<div class="reading">' + esc(w.reading) + "</div>" : "") + (lg.showRomaji && w.romaji ? '<div class="romaji">' + esc(w.romaji) + "</div>" : "") +
      '<div class="meaning">' + gloss(o.w.en.text) + "</div>" +
      '<div class="play-row"><button class="btn" data-act="word" data-rate="1">🔊 播放發音・1.0× 正常</button><button class="btn ghost" data-act="word" data-rate="0.75">🐢 0.75× 慢速</button></div></div>' +
      '<h3 class="sec">常用生活短句・動作例句 <span class="hint-s">（點句子＝發音＋🎬 3D 動作）</span></h3><div class="card">' + o.ph.map((p, i) => { const t = p[state.lang] || { text: "—" };
        let h = '<div class="phrase" data-i="' + i + '"><button class="icon act" data-act="ph" data-i="' + i + '" title="播放＋3D 動作">🎬</button><div class="tx" data-act="ph" data-i="' + i + '">' + (lg.code === "ja" ? '<span class="form">ます形</span>' : "") + '<div class="t1">' + esc(t.text) + "</div>" + readingHtml(t) + "</div>" + '<div class="btns"><button class="icon" data-act="ph" data-i="' + i + '" title="1.0×">🔊</button><button class="icon" data-act="phs" data-i="' + i + '" title="0.75× 慢速">🐢</button></div></div>';
        if (lg.code === "ja" && t.dictText) h += '<div class="phrase dict"><span class="icon ghosticon"></span><div class="tx" data-act="dict" data-i="' + i + '"><span class="form dictf">辞書形</span><div class="t1">' + esc(t.dictText) + "</div>" + (t.dictReading !== t.dictText ? '<div class="t2">' + esc(t.dictReading) + "</div>" : "") + '<div class="t3">' + esc(t.dictRomaji) + '</div></div><div class="btns"><button class="icon" data-act="dict" data-i="' + i + '" title="辞書形 1.0×">🔊</button><button class="icon" data-act="dicts" data-i="' + i + '" title="辞書形 0.75×">🐢</button></div></div>';
        return '<div class="ph-block">' + h + '<div class="ph-gl">' + gloss(p.en.text) + "</div></div>"; }).join("") + "</div>" +
      '<h3 class="sec">三語對照小卡（點一下聽發音）</h3><div class="tri">' + LANGUAGES.map((l) => { const x = W(o, l.code); return '<div class="cell' + (l.code === state.lang ? " cur" : "") + '" data-act="tri" data-l="' + l.code + '"><small>' + l.flag + " " + esc(l.label) + " " + esc(lvl(o, l.code)) + "</small><b>" + esc(x.text) + "</b>" + (l.showReading && x.reading && x.reading !== x.text ? "<i>" + esc(x.reading) + "</i>" : l.showRomaji && x.romaji ? "<i>" + esc(x.romaji) + "</i>" : "") + "</div>"; }).join("") + "</div>";
    return;
  }
  const rooms = state.room ? [roomOf(state.room)] : floorRooms(state.floor);
  el.innerHTML = '<div class="room-head"><b>' + (state.room ? rooms[0].emoji + " " + esc(rooms[0].zh) : state.floor ? (state.floor === "G" ? "🌳 戶外" : "🏠 " + state.floor) : "🏠 全棟總覽") + "</b><span>" + esc(state.room ? rooms[0].name[state.lang]?.text : cat().name[state.lang]?.text) + "</span></div>" +
    '<p class="muted">點物品（或 3D 場景裡的物品）會飛過去並打開學習卡。目前語言：' + lg.flag + " " + esc(lg.label) + " " + esc(lg.levelName) + "</p>" +
    rooms.map((r) => '<div class="room-group">' + (state.room ? "" : "<h4>" + r.emoji + " " + esc(r.zh) + "・" + esc(r.name[state.lang]?.text) + "</h4>") + '<div class="grid">' + objsIn(r.id).map((o) => { const w = W(o); return '<button class="obj-chip" data-obj="' + o.id + '"><span class="em">' + o.emoji + '</span><span class="t"><b>' + esc(w.text) + "</b><small>" + (lg.showReading && w.reading !== w.text ? esc(w.reading) : lg.showRomaji ? esc(w.romaji) : "&nbsp;") + "</small>" + (state.lang !== "en" ? '<small class="en-hint">' + esc(o.w.en.text) + "</small>" : "") + "</span></button>"; }).join("") + "</div></div>").join("");
}
$("#tab-vocab").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act],[data-obj]"); if (!b || b.dataset.act === "peek") return;
  if (b.dataset.obj) return selectObject(b.dataset.obj);
  const o = OBJ[state.obj], a = b.dataset.act, i = +b.dataset.i;
  if (a === "back") { state.obj = null; sc.clearSelection(); if (state.room) sc.setView(state.floor, state.room); renderVocab(); }
  if (a === "word") audio.play(wordItem(o), +b.dataset.rate);
  if (a === "ph" || a === "phs") { flashIcon(b); audio.play(phraseItem(o, i), a === "phs" ? 0.75 : 1); act(o, i); }
  if (a === "dict" || a === "dicts") { flashIcon(b); audio.play(dictItem(o, i), a === "dicts" ? 0.75 : 1); act(o, i); }
  if (a === "tri") audio.play(wordItem(o, b.dataset.l), 1);
});
function flashIcon(b) { b.classList.add("playing"); setTimeout(() => b.classList.remove("playing"), 1200); }

// 情境對話
function renderDialog() {
  const el = $("#tab-dialog"); const list = DIALOGUES.filter((d) => state.room ? d.room === state.room : state.floor ? roomOf(d.room).floor === state.floor : true);
  el.innerHTML = '<div class="toggles"><button class="chip' + (state.listenOnly ? " on" : "") + '" data-act="listen">只聽不看</button><button class="chip' + (state.rate < 1 ? " on" : "") + '" data-act="rate">🐢 慢速 0.75×</button>' + (state.lang !== "en" ? '<span class="muted" style="align-self:center">英文提示：右上「👁」或點 EN</span>' : "") + "</div>" +
    '<div class="' + (state.listenOnly ? "listen-only" : "") + '">' +
    list.map((d) => { const r = roomOf(d.room); return '<div class="card dlg" data-d="' + d.id + '"><div class="dlg-head"><b>' + r.emoji + " " + esc(r.zh) + "｜" + esc(d.title) + '</b><button class="btn sm warm" data-act="all">▶ 播放整段對話</button></div>' +
      '<div class="dlg-objs">' + d.objects.map((id) => '<button data-obj="' + id + '">' + OBJ[id].emoji + " " + esc(W(OBJ[id]).text) + "</button>").join("") + "</div>" +
      d.lines.map((ln, i) => { const t = ln[state.lang] || { text: "—" }; return '<div class="line ' + ln.who + '" data-i="' + i + '"><div class="av">' + ln.who + '</div><div class="bub"><div class="t1">' + esc(t.text) + "</div>" + readingHtml(t) + '<div class="t4">' + gloss(ln.en.text) + '</div></div><button class="icon" data-act="line" data-i="' + i + '">🔊</button></div>'; }).join("") + "</div>"; }).join("") + "</div>" +
    '<p class="muted">A＝女聲、B＝男聲。點對話卡會在 3D 場景用藍光標出相關物品；「只聽不看」時點對話泡泡可顯示原文。</p>';
}
$("#tab-dialog").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act],[data-obj]"), card = e.target.closest(".dlg"); if (b?.dataset.act === "peek") return;
  if (b?.dataset.act === "listen") { state.listenOnly = !state.listenOnly; return renderDialog(); }
  if (b?.dataset.act === "rate") { state.rate = state.rate < 1 ? 1 : 0.75; return renderDialog(); }
  if (b?.dataset.obj) { const id = b.dataset.obj; state.obj = id; sc.focusObject(id); audio.play(wordItem(OBJ[id])); return; }
  if (!card) return; const d = DIALOGUES.find((x) => x.id === card.dataset.d); const r = roomOf(d.room);
  if (state.room !== d.room) { state.room = d.room; state.floor = r.floor; sc.setView(r.floor, d.room); renderNav(); renderLabels(); }
  sc.mark(d.objects);
  const bub = e.target.closest(".bub"); if (bub && state.listenOnly) bub.classList.toggle("reveal");
  const setNow = (i) => card.querySelectorAll(".line").forEach((x) => x.classList.toggle("now", +x.dataset.i === i));
  if (b?.dataset.act === "all") audio.playSequence(d.lines.map((_, i) => lineItem(d, i)), state.rate, setNow);
  if (b?.dataset.act === "line") { const i = +b.dataset.i; setNow(i); audio.play(lineItem(d, i), state.rate).then(() => setNow(-1)); }
});

// 找物品測驗
function renderQuiz() {
  const q = state.quiz, el = $("#tab-quiz"), lg = L();
  const scopeTxt = state.room ? roomOf(state.room).zh : state.floor ? (state.floor === "G" ? "戶外" : state.floor) : "全棟";
  let body = "";
  if (q.target) { const o = OBJ[q.target], w = W(o);
    body = '<div class="card quiz-q"><div class="muted">請在 3D 場景中點出這個物品 👇</div>' + (q.mode === "see" ? '<div class="big">' + esc(w.text) + "</div>" + (lg.showReading && w.reading !== w.text ? '<div class="reading">' + esc(w.reading) + "</div>" : "") + (lg.showRomaji ? '<div class="romaji">' + esc(w.romaji || "") + "</div>" : "") : '<div class="big">🎧</div><div class="muted">只聽發音模式</div>') +
      '<div class="play-row" style="justify-content:center"><button class="btn" data-act="replay">🔊 再聽一次</button><button class="btn ghost" data-act="slow">🐢 慢速</button><button class="btn ghost" data-act="skip">略過（看答案）</button></div><div class="fb ' + (q.fb?.ok ? "ok" : q.fb ? "bad" : "") + '">' + (q.fb ? q.fb.msg : "") + "</div></div>";
  } else body = '<div class="card quiz-q"><div class="big">🎯</div><p class="muted">系統會播放一個' + esc(lg.label) + "單字，請在 3D 場景裡點出對應的物品。建議先「隱藏標籤」再挑戰！</p>" + (q.fb ? '<div class="fb ' + (q.fb.ok ? "ok" : "bad") + '">' + q.fb.msg + "</div>" : "") + '<button class="btn warm" data-act="start" style="margin-top:8px">▶ 開始測驗（' + esc(q.scope === "all" ? "全棟" : scopeTxt) + "）</button></div>";
  el.innerHTML = '<div class="muted">範圍</div><div class="seg"><button class="chip' + (q.scope === "room" ? " on" : "") + '" data-act="scope" data-v="room">目前範圍（' + esc(scopeTxt) + ')</button><button class="chip' + (q.scope === "all" ? " on" : "") + '" data-act="scope" data-v="all">整棟＋戶外</button></div>' +
    '<div class="muted">模式</div><div class="seg"><button class="chip' + (q.mode === "see" ? " on" : "") + '" data-act="mode" data-v="see">看字＋聽音</button><button class="chip' + (q.mode === "listen" ? " on" : "") + '" data-act="mode" data-v="listen">🎧 只聽音</button></div>' +
    body + '<div class="score"><div><b>' + q.score + "/" + q.total + "</b><small>答對</small></div><div><b>" + q.streak + "🔥</b><small>連續答對</small></div><div><b>" + q.best + "</b><small>最佳連勝</small></div></div>";
}
const wd = (o) => esc(W(o).text) + " " + o.emoji;
function nextQuestion() {
  const q = state.quiz; if (q.scope === "all" && (state.room || state.floor)) { state.room = null; state.floor = null; sc.setView(null, null); renderNav(); renderLabels(); }
  const pool = (q.scope === "all" ? OBJECTS : scopeObjs()).filter((o) => o.id !== q.target);
  q.target = pool[Math.floor(Math.random() * pool.length)].id; q.fb = null; sc.clearSelection(); state.obj = null; renderQuiz(); audio.play(wordItem(OBJ[q.target]));
}
function answerQuiz(id) {
  const q = state.quiz, t = OBJ[q.target], ok = id === q.target; q.total++;
  if (ok) { q.score++; q.streak++; q.best = Math.max(q.best, q.streak); persist(); sc.flash(id, true); q.fb = { ok: true, msg: "⭕ 答對了！" + wd(t) }; renderQuiz(); setTimeout(() => state.tab === "quiz" && state.quiz.target === t.id && nextQuestion(), 1300); }
  else { q.streak = 0; sc.flash(id, false); q.fb = { ok: false, msg: "❌ 那是「" + wd(OBJ[id]) + "」，再找找看！" }; renderQuiz(); }
}
$("#tab-quiz").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b) return; const q = state.quiz, a = b.dataset.act;
  if (a === "scope") { q.scope = b.dataset.v; q.target = null; renderQuiz(); }
  if (a === "mode") { q.mode = b.dataset.v; renderQuiz(); }
  if (a === "start") nextQuestion();
  if (a === "replay") audio.play(wordItem(OBJ[q.target]));
  if (a === "slow") audio.play(wordItem(OBJ[q.target]), 0.75);
  if (a === "skip") { const t = OBJ[q.target]; q.streak = 0; q.total++; sc.focusObject(t.id); q.fb = { ok: false, msg: "答案：" + wd(t) }; q.target = null; renderQuiz(); }
});

function renderAll() {
  const lg = L(); document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  $("#subtitle").textContent = cat().emoji + " " + cat().zh + "（B1～3F＋陽台＋電梯＋前院＋停車場）・正在學 " + lg.flag + " " + lg.label + "（" + lg.levelName + "）";
  renderNav(); renderLabels(); renderTopBtns();
  if (state.tab === "vocab") renderVocab(); else if (state.tab === "dialog") renderDialog(); else renderQuiz();
}
if (innerWidth <= 860) document.body.classList.add("panel-min");
renderAll();
