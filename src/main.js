import "./style.css";
import { LANGUAGES, LANG, DEFAULT_LANG } from "./data/languages.js";
import { CATEGORIES, CATEGORY } from "./data/categories.js";
import { OBJECTS, OBJ } from "./data/vocab.js";
import { DIALOGUES } from "./data/dialogues.js";
import { createScene } from "./scene.js";
import * as audio from "./audio.js";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const saved = JSON.parse(localStorage.getItem("langscene.v1") || "{}");
const state = { cat: "home", lang: LANG[saved.lang] ? saved.lang : DEFAULT_LANG, room: null, obj: null, tab: "vocab", labels: saved.labels ?? true, hideZh: false, listenOnly: false, rate: 1,
  quiz: { scope: "room", mode: "see", target: null, score: 0, total: 0, streak: 0, best: saved.best || 0 } };
const persist = () => localStorage.setItem("langscene.v1", JSON.stringify({ lang: state.lang, labels: state.labels, best: state.quiz.best }));
const cat = () => CATEGORY[state.cat];
const L = () => LANG[state.lang];
const roomOf = (id) => cat().rooms.find((r) => r.id === id);
const objsIn = (rid) => OBJECTS.filter((o) => !rid || o.room === rid);
const W = (o, l = state.lang) => o.w[l] || { text: "—" };
const lvl = (o, l = state.lang) => o.level?.[l] || LANG[l].badge;
const badge = (b) => '<span class="badge' + (b === "N5+" ? " plus" : "") + '" title="' + (b === "N5+" ? "居家必備字（不在 N5 字表，句型仍是 N5）" : esc(LANG[state.lang].levelName)) + '">' + esc(b) + "</span>";
function readingHtml(t, l = state.lang) { const lg = LANG[l]; let h = ""; if (lg.showReading && t.reading && t.reading !== t.text) h += '<div class="t2">' + esc(t.reading) + "</div>"; if (lg.showRomaji && t.romaji) h += '<div class="t3">' + esc(t.romaji) + "</div>"; return h; }
const wordItem = (o, l = state.lang) => ({ src: audio.wordSrc(l, o.id), text: W(o, l).text, speechLang: LANG[l].speechLang });
const phraseItem = (o, i) => ({ src: audio.phraseSrc(state.lang, o.id, i), text: o.ph[i][state.lang]?.text, speechLang: L().speechLang });
const lineItem = (d, i) => ({ src: audio.lineSrc(state.lang, d.id, i), text: d.lines[i][state.lang]?.text, speechLang: L().speechLang });

// ---------- 3D ----------
const sc = createScene($("#scene"), cat(), { onPick, onHover });
window.__lang = { state, sc, audio, OBJECTS, DIALOGUES };
$("#loading").remove();
function onHover(id, e) { const t = $("#tooltip"); if (!id || performance.now() - lastPick < 600) { t.hidden = true; return; } const o = OBJ[id]; t.hidden = false; t.textContent = o.emoji + " " + W(o).text + "・" + o.zh; t.style.left = e.clientX + 14 + "px"; t.style.top = e.clientY + 12 + "px"; }
let lastPick = 0;
function onPick(id) {
  lastPick = performance.now(); $("#tooltip").hidden = true;
  if (state.tab === "quiz" && state.quiz.target) { if (id) answerQuiz(id); return; }
  if (!id) return; selectObject(id);
}
function selectObject(id, fly = true) {
  const o = OBJ[id]; state.obj = id;
  if (state.room !== o.room) { state.room = o.room; sc.setRoom(o.room); renderRooms(); setTimeout(() => sc.focusObject(id, fly), 650); } else sc.focusObject(id, fly);
  sc.mark([]); if (state.tab !== "vocab") setTab("vocab"); else renderVocab();
  audio.play(wordItem(o), 1); openPanel();
}
function setRoom(id) { $("#tooltip").hidden = true; state.room = id; state.obj = null; sc.clearSelection(); sc.mark([]); sc.setRoom(id); renderRooms(); renderAll(); }

// ---------- 頂部 ----------
$("#cat").innerHTML = CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.emoji + " " + esc(c.zh) + "</option>").join("") + '<option disabled>🍜 餐廳（即將推出）</option><option disabled>🚉 車站（即將推出）</option><option disabled>🛒 超市（即將推出）</option><option disabled>🏢 辦公室（即將推出）</option>';
$("#langs").innerHTML = LANGUAGES.map((l) => '<button class="lang-btn" role="tab" data-lang="' + l.code + '" title="' + esc(l.label + "（" + l.levelName + "）") + '">' + l.flag + ' <span class="nm">' + esc(l.label) + '</span><span class="lv">' + esc(l.badge) + "</span></button>").join("");
$("#langs").addEventListener("click", (e) => { const b = e.target.closest(".lang-btn"); if (b) setLang(b.dataset.lang); });
function setLang(code) { state.lang = code; persist(); audio.stop(); if (state.quiz.target) state.quiz.target = null; renderAll(); }
$("#label-btn").addEventListener("click", () => { state.labels = !state.labels; persist(); renderLabelsBtn(); });
function renderLabelsBtn() { const b = $("#label-btn"); b.classList.toggle("on", state.labels); b.querySelector("span").textContent = state.labels ? "隱藏標籤" : "顯示標籤"; sc.setLabelsVisible(state.labels); }
function renderRooms() {
  const items = [{ id: null, emoji: "🏠", zh: "全家總覽", name: cat().name }].concat(cat().rooms);
  $("#rooms").innerHTML = items.map((r) => '<button class="view-btn' + (state.room === r.id ? " active" : "") + '" data-room="' + (r.id || "") + '">' + r.emoji + " " + esc(r.zh) + "<small>" + esc(r.name[state.lang]?.text || "") + "</small></button>").join("");
}
$("#rooms").addEventListener("click", (e) => { const b = e.target.closest(".view-btn"); if (b) setRoom(b.dataset.room || null); });
function renderLabels() {
  const map = {}; for (const o of OBJECTS) { const w = W(o); map[o.id] = esc(w.text) + (L().showReading && w.reading && w.reading !== w.text ? '<span class="rd">' + esc(w.reading) + "</span>" : ""); }
  sc.setLabels(map); sc.setLabelFilter((id) => !state.room || OBJ[id].room === state.room);
}

// ---------- 分頁 ----------
document.querySelector(".tabs").addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) setTab(b.dataset.tab); });
function setTab(t) { state.tab = t; audio.stop(); document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === t)); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== t; if (t !== "quiz") state.quiz.target = null; if (t !== "dialog") sc.mark([]); renderAll(); openPanel(); }
$("#panel-handle").addEventListener("click", () => document.body.classList.toggle("panel-min"));
function openPanel() { document.body.classList.remove("panel-min"); }

// 物品單字
function renderVocab() {
  const el = $("#tab-vocab"), lg = L();
  if (state.obj) {
    const o = OBJ[state.obj], w = W(o), r = roomOf(o.room);
    el.innerHTML = '<button class="back" data-act="back">← ' + esc(r.zh) + "的所有物品</button>" +
      '<div class="card"><div class="word-top"><span>' + o.emoji + " " + esc(r.zh) + " › " + esc(o.zh) + "</span>" + badge(lvl(o)) + "</div>" +
      '<div class="big">' + esc(w.text) + "</div>" + (lg.showReading && w.reading && w.reading !== w.text ? '<div class="reading">' + esc(w.reading) + "</div>" : "") + (lg.showRomaji && w.romaji ? '<div class="romaji">' + esc(w.romaji) + "</div>" : "") +
      '<div class="zh">' + esc(o.zh) + "</div>" +
      '<div class="play-row"><button class="btn" data-act="word" data-rate="1">🔊 播放發音・1.0× 正常</button><button class="btn ghost" data-act="word" data-rate="0.75">🐢 0.75× 慢速</button></div></div>' +
      '<h3 class="sec">常用生活短句・動作例句</h3><div class="card">' + o.ph.map((p, i) => { const t = p[state.lang] || { text: "—" };
        return '<div class="phrase"><button class="icon" data-act="ph" data-i="' + i + '" title="播放">🔊</button><div class="tx"><div class="t1">' + esc(t.text) + "</div>" + readingHtml(t) + '<div class="t4">' + esc(p.zh) + '</div></div><button class="icon" data-act="phs" data-i="' + i + '" title="0.75× 慢速">🐢</button></div>'; }).join("") + "</div>" +
      '<h3 class="sec">三語對照小卡（點一下聽發音）</h3><div class="tri">' + LANGUAGES.map((l) => { const x = W(o, l.code); return '<div class="cell' + (l.code === state.lang ? " cur" : "") + '" data-act="tri" data-l="' + l.code + '"><small>' + l.flag + " " + esc(l.label) + " " + esc(lvl(o, l.code)) + "</small><b>" + esc(x.text) + "</b>" + (l.showReading && x.reading && x.reading !== x.text ? "<i>" + esc(x.reading) + "</i>" : l.showRomaji && x.romaji ? "<i>" + esc(x.romaji) + "</i>" : "") + "</div>"; }).join("") + "</div>" +
      '<p class="muted" style="margin-top:12px">💡 也可以直接在 3D 場景點其他物品；切換上方語言會立刻換成該語言。</p>';
    return;
  }
  const rooms = state.room ? [roomOf(state.room)] : cat().rooms;
  el.innerHTML = (state.room ? '<div class="room-head"><b>' + rooms[0].emoji + " " + esc(rooms[0].zh) + "</b><span>" + esc(rooms[0].name[state.lang]?.text) + (lg.showReading && rooms[0].name[state.lang]?.reading !== rooms[0].name[state.lang]?.text ? "（" + esc(rooms[0].name[state.lang]?.reading) + "）" : "") + "</span></div>" : '<div class="room-head"><b>🏠 全家總覽</b><span>' + esc(cat().name[state.lang]?.text) + "</span></div>") +
    '<p class="muted">點下面的物品（或直接點 3D 場景裡的物品）會飛過去並打開學習卡。目前語言：' + lg.flag + " " + esc(lg.label) + " " + esc(lg.levelName) + "</p>" +
    rooms.map((r) => '<div class="room-group">' + (state.room ? "" : "<h4>" + r.emoji + " " + esc(r.zh) + "・" + esc(r.name[state.lang]?.text) + "</h4>") + '<div class="grid">' + objsIn(r.id).map((o) => '<button class="obj-chip" data-obj="' + o.id + '"><span class="em">' + o.emoji + '</span><span class="t"><b>' + esc(W(o).text) + "</b><small>" + esc(o.zh) + (lg.showReading && W(o).reading !== W(o).text ? "・" + esc(W(o).reading) : "") + "</small></span></button>").join("") + "</div></div>").join("");
}
$("#tab-vocab").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act],[data-obj]"); if (!b) return;
  if (b.dataset.obj) return selectObject(b.dataset.obj);
  const o = OBJ[state.obj], a = b.dataset.act;
  if (a === "back") { state.obj = null; sc.clearSelection(); if (state.room) sc.setRoom(state.room); renderVocab(); }
  if (a === "word") audio.play(wordItem(o), +b.dataset.rate);
  if (a === "ph" || a === "phs") { flashIcon(b); audio.play(phraseItem(o, +b.dataset.i), a === "phs" ? 0.75 : 1); }
  if (a === "tri") audio.play(wordItem(o, b.dataset.l), 1);
});
function flashIcon(b) { b.classList.add("playing"); setTimeout(() => b.classList.remove("playing"), 1200); }

// 情境對話
function renderDialog() {
  const el = $("#tab-dialog"); const list = DIALOGUES.filter((d) => !state.room || d.room === state.room);
  el.innerHTML = '<div class="toggles"><button class="chip' + (state.hideZh ? " on" : "") + '" data-act="hidezh">隱藏中文</button><button class="chip' + (state.listenOnly ? " on" : "") + '" data-act="listen">只聽不看</button><button class="chip' + (state.rate < 1 ? " on" : "") + '" data-act="rate">🐢 慢速 0.75×</button></div>' +
    '<div class="' + (state.hideZh ? "hide-zh " : "") + (state.listenOnly ? "listen-only" : "") + '">' +
    list.map((d) => { const r = roomOf(d.room); return '<div class="card dlg" data-d="' + d.id + '"><div class="dlg-head"><b>' + r.emoji + " " + esc(r.zh) + "｜" + esc(d.title) + '</b><button class="btn sm warm" data-act="all">▶ 播放整段對話</button></div>' +
      '<div class="dlg-objs">' + d.objects.map((id) => '<button data-obj="' + id + '">' + OBJ[id].emoji + " " + esc(W(OBJ[id]).text) + "</button>").join("") + "</div>" +
      d.lines.map((ln, i) => { const t = ln[state.lang] || { text: "—" }; return '<div class="line ' + ln.who + '" data-i="' + i + '"><div class="av">' + ln.who + '</div><div class="bub"><div class="t1">' + esc(t.text) + "</div>" + readingHtml(t) + '<div class="t4">' + esc(ln.zh) + '</div></div><button class="icon" data-act="line" data-i="' + i + '">🔊</button></div>'; }).join("") + "</div>"; }).join("") + "</div>" +
    '<p class="muted">A＝女聲、B＝男聲。點對話卡會在 3D 場景裡用藍光標出相關物品；「只聽不看」時滑過或點對話泡泡可顯示原文。</p>';
}
$("#tab-dialog").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act],[data-obj]"), card = e.target.closest(".dlg");
  if (b?.dataset.act === "hidezh") { state.hideZh = !state.hideZh; return renderDialog(); }
  if (b?.dataset.act === "listen") { state.listenOnly = !state.listenOnly; return renderDialog(); }
  if (b?.dataset.act === "rate") { state.rate = state.rate < 1 ? 1 : 0.75; return renderDialog(); }
  if (b?.dataset.obj) { const id = b.dataset.obj; state.obj = id; sc.focusObject(id); audio.play(wordItem(OBJ[id])); return; }
  if (!card) return; const d = DIALOGUES.find((x) => x.id === card.dataset.d);
  if (state.room !== d.room) { state.room = d.room; sc.setRoom(d.room); renderRooms(); renderLabels(); }
  sc.mark(d.objects);
  const bub = e.target.closest(".bub"); if (bub && state.listenOnly) bub.classList.toggle("reveal");
  const setNow = (i) => card.querySelectorAll(".line").forEach((x) => x.classList.toggle("now", +x.dataset.i === i));
  if (b?.dataset.act === "all") audio.playSequence(d.lines.map((_, i) => lineItem(d, i)), state.rate, setNow);
  if (b?.dataset.act === "line") { const i = +b.dataset.i; setNow(i); audio.play(lineItem(d, i), state.rate).then(() => setNow(-1)); }
});

// 找物品測驗
function renderQuiz() {
  const q = state.quiz, el = $("#tab-quiz"), lg = L();
  const scopeTxt = state.room ? roomOf(state.room).zh : "全家";
  let body = "";
  if (q.target) { const o = OBJ[q.target], w = W(o);
    body = '<div class="card quiz-q"><div class="muted">請在 3D 場景中點出這個物品 👇</div>' + (q.mode === "see" ? '<div class="big">' + esc(w.text) + "</div>" + (lg.showReading && w.reading !== w.text ? '<div class="reading">' + esc(w.reading) + "</div>" : "") + (lg.showRomaji ? '<div class="romaji">' + esc(w.romaji || "") + "</div>" : "") : '<div class="big">🎧</div><div class="muted">只聽發音模式</div>') +
      '<div class="play-row" style="justify-content:center"><button class="btn" data-act="replay">🔊 再聽一次</button><button class="btn ghost" data-act="slow">🐢 慢速</button><button class="btn ghost" data-act="skip">略過（看答案）</button></div><div class="fb ' + (q.fb?.ok ? "ok" : q.fb ? "bad" : "") + '">' + (q.fb ? esc(q.fb.msg) : "") + "</div></div>";
  } else body = '<div class="card quiz-q"><div class="big">🎯</div><p class="muted">系統會播放一個' + esc(lg.label) + "單字，請在 3D 場景裡點出對應的物品。建議先「隱藏標籤」再挑戰！</p>" + (q.fb ? '<div class="fb ' + (q.fb.ok ? "ok" : "bad") + '">' + esc(q.fb.msg) + "</div>" : "") + '<button class="btn warm" data-act="start" style="margin-top:8px">▶ 開始測驗（' + esc(scopeTxt) + "）</button></div>";
  el.innerHTML = '<div class="muted">範圍</div><div class="seg"><button class="chip' + (q.scope === "room" ? " on" : "") + '" data-act="scope" data-v="room">目前房間（' + esc(state.room ? roomOf(state.room).zh : "全家") + ')</button><button class="chip' + (q.scope === "all" ? " on" : "") + '" data-act="scope" data-v="all">整個家</button></div>' +
    '<div class="muted">模式</div><div class="seg"><button class="chip' + (q.mode === "see" ? " on" : "") + '" data-act="mode" data-v="see">看字＋聽音</button><button class="chip' + (q.mode === "listen" ? " on" : "") + '" data-act="mode" data-v="listen">🎧 只聽音</button></div>' +
    body + '<div class="score"><div><b>' + q.score + "/" + q.total + "</b><small>答對</small></div><div><b>" + q.streak + "🔥</b><small>連續答對</small></div><div><b>" + q.best + "</b><small>最佳連勝</small></div></div>";
}
function nextQuestion() {
  const q = state.quiz; const pool = objsIn(q.scope === "room" ? state.room : null).filter((o) => o.id !== q.target);
  if (q.scope === "all" && state.room) { state.room = null; sc.setRoom(null); renderRooms(); renderLabels(); }
  q.target = pool[Math.floor(Math.random() * pool.length)].id; q.fb = null; sc.clearSelection(); state.obj = null; renderQuiz(); audio.play(wordItem(OBJ[q.target]));
}
function answerQuiz(id) {
  const q = state.quiz, t = OBJ[q.target], ok = id === q.target; q.total++;
  if (ok) { q.score++; q.streak++; q.best = Math.max(q.best, q.streak); persist(); sc.flash(id, true); q.fb = { ok: true, msg: "⭕ 答對了！" + W(t).text + "＝" + t.zh }; renderQuiz(); setTimeout(() => state.tab === "quiz" && state.quiz.target === t.id && nextQuestion(), 1300); }
  else { q.streak = 0; sc.flash(id, false); q.fb = { ok: false, msg: "❌ 那是「" + W(OBJ[id]).text + "（" + OBJ[id].zh + "）」，再找找看！" }; renderQuiz(); }
}
$("#tab-quiz").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b) return; const q = state.quiz, a = b.dataset.act;
  if (a === "scope") { q.scope = b.dataset.v; q.target = null; renderQuiz(); }
  if (a === "mode") { q.mode = b.dataset.v; renderQuiz(); }
  if (a === "start") nextQuestion();
  if (a === "replay") audio.play(wordItem(OBJ[q.target]));
  if (a === "slow") audio.play(wordItem(OBJ[q.target]), 0.75);
  if (a === "skip") { const t = OBJ[q.target]; q.streak = 0; q.total++; sc.focusObject(t.id); q.fb = { ok: false, msg: "答案：" + W(t).text + "＝" + t.zh }; q.target = null; renderQuiz(); }
});

function renderAll() {
  const lg = L(); document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  $("#subtitle").textContent = cat().emoji + " " + cat().zh + "・正在學 " + lg.flag + " " + lg.label + "（" + lg.levelName + "）";
  renderRooms(); renderLabels(); renderLabelsBtn();
  if (state.tab === "vocab") renderVocab(); else if (state.tab === "dialog") renderDialog(); else renderQuiz();
}
if (innerWidth <= 860) document.body.classList.add("panel-min");
renderAll();
