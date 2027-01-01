import "./style.css";
import { LANGUAGES, LANG, DEFAULT_LANG } from "./data/languages.js";
import { CATEGORIES, CATEGORY, TOP_CATEGORIES, subtypesOf, topOf } from "./data/categories.js";
import { OBJECTS, OBJ, TOWN_HOST } from "./data/vocab.js";
import { DIALOGUES } from "./data/dialogues.js";
import { createScene } from "./scene.js";
import * as audio from "./audio.js";
import { BM, bmSet, bmDel, bmClear, bmNewest, bmTime, bmOnChange, bmReplace } from "./bookmarks.js";
import { ST, stOnChange, stReplace, rvKey, rvHas, rvToggle, rvDel, rvKeys, rvParse, lnHas, lnToggle, lnCount } from "./study.js";
import { createTrios } from "./trios.js";
import { xrefFor } from "./data/crossref.js";
import { GRAMMAR } from "./data/grammar.js";
import { initSync, syncNow, signIn, signOutSync, notifyLocalChange, syncState } from "./sync.js";
import { createStudyLog } from "./studylog.js";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const saved = JSON.parse(localStorage.getItem("langscene.v2") || "{}");
// showEn：英文提示預設隱藏（每次開啟都從隱藏開始）
const state = { cat: "home", lang: LANG[saved.lang] ? saved.lang : DEFAULT_LANG, floor: null, room: null, obj: null, tab: "vocab", labels: saved.labels ?? true, showEn: false, showPhrase: false, phOv: {}, gOpen: {}, xrOpen: {}, isolate: true, listenOnly: true, rate: 1, triShow: false,
  quiz: { scope: "room", mode: "see", target: null, score: 0, total: 0, streak: 0, best: saved.best || 0 } };
const persist = () => localStorage.setItem("langscene.v2", JSON.stringify({ lang: state.lang, labels: state.labels, best: state.quiz.best }));
const cat = () => CATEGORY[state.cat];
const L = () => LANG[state.lang];
const roomOf = (id) => { for (const c of CATEGORIES) { const r = c.rooms.find((x) => x.id === id); if (r) return r; } return undefined; }; // 跨大分類查找（註記／複習跳轉用）
const catOfRoom = (rid) => CATEGORIES.find((c) => c.rooms.some((r) => r.id === rid))?.id || "home";
const catObjs = () => OBJECTS.filter((o) => catOfRoom(o.room) === state.cat); // 目前大分類的單字
// 切換大分類：換 3D 場景、回到該分類總覽
function switchCategory(cid, reset = true) {
  if (!CATEGORY[cid] || cid === state.cat) return;
  state.cat = cid; sc.setCategory(cid); audio.stop(); xrefStack.length = 0;
  if (reset) { state.floor = null; state.room = null; state.obj = null; state.quiz.target = null; sc.clearSelection(); sc.mark([]); }
  const sel = $("#cat"); const top = topOf(cid); if (sel && sel.value !== top) sel.value = top;
  document.body.classList.toggle("cat-single", !!cat().singleFloor);
  renderAll();
}
const ensureCatOfRoom = (rid) => { const c = catOfRoom(rid); if (c !== state.cat) switchCategory(c, false); };
const floorRooms = (f) => cat().rooms.filter((r) => !f || r.floor === f);
const objsIn = (rid) => catObjs().filter((o) => !rid || o.room === rid).sort((a, b) => (b.isRoomWord ? 1 : 0) - (a.isRoomWord ? 1 : 0)); // 空間單字排在最前面
const scopeObjs = () => (state.room ? objsIn(state.room) : state.floor ? catObjs().filter((o) => roomOf(o.room).floor === state.floor) : catObjs());
const W = (o, l = state.lang) => o.w[l] || { text: "—" };
const lvl = (o, l = state.lang) => o.level?.[l] || LANG[l].badge;
const badge = (b) => '<span class="badge' + (b === "N5+" ? " plus" : "") + '" title="' + (b === "N5+" ? "居家必備字（不在 N5 字表，句型仍是 N5）" : esc(L().levelName)) + '">' + esc(b) + "</span>";
// 英文提示：學英文時不重複顯示
const phShown = (oid, i) => state.phOv[oid + ":" + i] ?? state.showPhrase;
const gloss = (en) => (state.lang === "en" || !en ? "" : '<span class="gl"><button class="en-pill" data-act="peek" title="點一下偷看英文">EN</button><span class="en-t">' + esc(en) + "</span></span>");
function readingHtml(t, l = state.lang) { const lg = LANG[l]; let h = ""; if (lg.showReading && t.reading && t.reading !== t.text) h += '<div class="t2">' + esc(t.reading) + "</div>"; if (lg.showRomaji && t.romaji) h += '<div class="t3">' + esc(t.romaji) + "</div>"; return h; }
const wordItem = (o, l = state.lang) => ({ src: audio.wordSrc(l, o.id), text: W(o, l).text, speechLang: LANG[l].speechLang });
const phraseItem = (o, i) => ({ src: audio.phraseSrc(state.lang, o.id, i), text: o.ph[i][state.lang]?.text, speechLang: L().speechLang });
const altItem = (o, i, k) => { const a = o.ph[i][state.lang].alt[k]; return { src: audio.altSrc(state.lang, a.audio), text: a.text, speechLang: L().speechLang }; };
const dictItem = (o, i) => ({ src: audio.dictSrc(state.lang, o.id, i), text: o.ph[i][state.lang]?.dictText, speechLang: L().speechLang });
const lineItem = (d, i) => ({ src: audio.lineSrc(state.lang, d.id, i), text: d.lines[i][state.lang]?.text, speechLang: L().speechLang });

// ---------- 3D ----------
const sc = createScene($("#scene"), cat(), { onPick, onHover }); sc.setLang(state.lang);
window.__lang = { state, sc, audio, OBJECTS, DIALOGUES, setFloor: (f) => setFloor(f), setRoom: (r) => setRoom(r) };
$("#loading").remove();
let lastPick = 0;
function onHover(id, e) { const t = $("#tooltip"); if (!id || performance.now() - lastPick < 600) { t.hidden = true; return; } const o = OBJ[id], w = W(o); t.hidden = false; t.textContent = o.emoji + " " + w.text + (L().showReading && w.reading !== w.text ? "（" + w.reading + "）" : ""); t.style.left = e.clientX + 14 + "px"; t.style.top = e.clientY + 12 + "px"; }
function onPick(id) { lastPick = performance.now(); $("#tooltip").hidden = true;
  if (state.tab === "quiz" && state.quiz.target) { if (id) answerQuiz(id); return; }
  if (id) selectObject(id); }
const xrefStack = [];
let xrefNav = false;
function selectObject(id, fly = true, quiet = false) {
  if (!xrefNav) xrefStack.length = 0;
  const o = OBJ[id], r = roomOf(o.room); ensureCatOfRoom(o.room); if (state.obj !== id) state.triShow = false; state.obj = id;
  if (o.isRoomWord) { state.room = o.room; state.floor = r.floor; sc.setView(r.floor, o.room); sc.highlightRoom(o.room); renderNav(); renderLabels(); }
  else if (state.room !== o.room) { state.room = o.room; state.floor = r.floor; sc.setView(r.floor, o.room); renderNav(); renderLabels(); setTimeout(() => sc.focusObject(id, fly), 650); } else sc.focusObject(id, fly);
  sc.mark([]); if (state.tab !== "vocab") setTab("vocab"); else renderVocab();
  if (!quiet) audio.play(wordItem(o)); openPanel(); bmPaint();
}
function setFloor(f) { if (!f) setNavOpen(false); xrefStack.length = 0; if (f) { state.isolate = true; sc.setIsolate(true); } state.floor = f; state.room = null; state.obj = null; sc.clearSelection(); sc.mark([]); sc.setView(f, null); renderNav(); renderAll(); }
function setRoom(id) { setNavOpen(false); xrefStack.length = 0; ensureCatOfRoom(id); const r = roomOf(id); state.room = id; state.floor = r.floor; state.obj = null; sc.clearSelection(); sc.mark([]); sc.setView(r.floor, id); renderNav(); renderAll(); }
function hideTip() { $("#tooltip").hidden = true; }

// ---------- 頂部 ----------
$("#cat").innerHTML = TOP_CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.emoji + " " + esc(c.zh) + "</option>").join("") + '<option disabled>🏢 辦公室（即將推出）</option>';
$("#cat").addEventListener("change", (e) => { const v = e.target.value; if (CATEGORY[v]) { switchCategory(topOf(state.cat) === v ? state.cat : v); } else e.target.value = state.cat; }); // 再選同一個大分類時留在目前的子店型
$("#langs").innerHTML = LANGUAGES.map((l) => '<button class="lang-btn" role="tab" data-lang="' + l.code + '" title="' + esc(l.label + "（" + l.levelName + "）") + '">' + l.flag + ' <span class="nm">' + esc(l.label) + '</span><span class="lv">' + esc(l.badge) + "</span></button>").join("");
$("#langs").addEventListener("click", (e) => { const b = e.target.closest(".lang-btn"); if (b) setLang(b.dataset.lang); });
function setLang(code) { xrefStack.length = 0; state.lang = code; sc.setLang(code); persist(); audio.stop(); state.quiz.target = null; renderAll(); trios?.refresh(); }
$("#label-btn").addEventListener("click", () => { state.labels = !state.labels; persist(); renderTopBtns(); });
$("#en-btn").addEventListener("click", () => { state.showEn = !state.showEn; document.querySelectorAll(".gl.peek").forEach((x) => x.classList.remove("peek")); renderTopBtns(); });
function renderTopBtns() { const b = $("#label-btn"); b.classList.toggle("on", state.labels); b.querySelector("span").textContent = state.labels ? "隱藏標籤" : "顯示標籤"; sc.setLabelsVisible(state.labels);
  const e = $("#en-btn"); e.classList.toggle("on", state.showEn); e.innerHTML = state.showEn ? "🙈 <span>隱藏英文提示</span>" : "👁 <span>顯示英文提示</span>"; e.hidden = state.lang === "en"; document.body.classList.toggle("show-en", state.showEn); }
document.addEventListener("click", (e) => { const p = e.target.closest('[data-act="peek"]'); if (p) { e.stopPropagation(); p.parentElement.classList.toggle("peek"); } }, true);

function renderNavPill() { const t = $("#nav-toggle"); if (!t) return; const r = state.room ? roomOf(state.room) : null; const f = cat().floors.find((x) => x.id === state.floor);
  const single = !!cat().singleFloor;
  const rtype = subtypesOf(topOf(state.cat)).length > 1 ? cat().emoji + " " + cat().zh + "・" : "";
  const txt = r ? (single ? rtype : r.floor === "G" ? "🌳 " : "🏠 " + r.floor + "・") + r.zh : state.floor && !single ? (f ? f.emoji + " " : "") + (f ? f.zh : state.floor) : rtype + (rtype ? "" : cat().emoji + " ") + (cat().overviewZh || "全棟總覽");
  t.textContent = txt + " ▾"; t.setAttribute("aria-expanded", String(document.body.classList.contains("nav-open"))); }
function setNavOpen(b) { document.body.classList.toggle("nav-open", !!b); renderNavPill(); sc.updateMobileOffset?.(); }
function renderNav() {
  const single = !!cat().singleFloor;
  const fl = [{ id: null, emoji: cat().emoji, zh: cat().overviewZh || "全棟總覽" }].concat(single ? [] : cat().floors);
  $("#floors").innerHTML = fl.map((f) => '<button class="floor-btn' + (state.floor === f.id ? " active" : "") + '" data-floor="' + (f.id || "") + '">' + (f.id === null ? cat().emoji + " " : f.id === "G" ? "🌳 " : "") + esc(f.zh) + "</button>").join("") +
    (state.floor && !single ? '<button class="floor-btn iso' + (state.isolate ? " on" : "") + '" id="iso-btn" title="只顯示選取的樓層／疊層顯示">' + (state.isolate ? "🔲 只看單層" : "🧱 疊層顯示") + "</button>" : "");
  const rt = $("#rtypes");
  if (rt) { const subs = subtypesOf(topOf(state.cat)); const show = subs.length > 1; rt.hidden = !show; rt.innerHTML = show ? '<span class="rtype-label">店型</span>' + subs.map((t) => '<button class="floor-btn rtype' + (state.cat === t.id ? " active" : "") + '" data-rtype="' + t.id + '">' + esc(t.switchZh || t.emoji + " " + t.zh) + "</button>").join("") : ""; }
  $("#rooms").innerHTML = floorRooms(single ? null : state.floor).map((r) => '<button class="view-btn' + (state.room === r.id ? " active" : "") + '" data-room="' + r.id + '">' + r.emoji + " " + esc(r.zh) + "<small>" + esc(r.name[state.lang]?.text || "") + "</small></button>").join("");
  renderNavPill();
}
$("#rtypes")?.addEventListener("click", (e) => { const b = e.target.closest("[data-rtype]"); if (!b) return; hideTip(); switchCategory(b.dataset.rtype); });
$("#floors").addEventListener("click", (e) => { const b = e.target.closest(".floor-btn"); if (!b) return; hideTip(); if (b.id === "iso-btn") { state.isolate = !state.isolate; sc.setIsolate(state.isolate); renderNav(); return; } setFloor(b.dataset.floor || null); });
$("#nav-toggle").addEventListener("click", () => setNavOpen(!document.body.classList.contains("nav-open")));
$("#nav-close").addEventListener("click", () => setNavOpen(false));
document.addEventListener("pointerdown", (e) => { if (!document.body.classList.contains("nav-open")) return; if (e.target.closest("#nav")) return; setNavOpen(false); }, true);
$("#rooms").addEventListener("click", (e) => { const b = e.target.closest(".view-btn"); if (b) { hideTip(); setRoom(b.dataset.room); } });
function renderLabels() {
  const map = {}; for (const o of OBJECTS) { const w = W(o); map[o.id] = esc(w.text) + (L().showReading && w.reading && w.reading !== w.text ? '<span class="rd">' + esc(w.reading) + "</span>" : ""); }
  sc.setLabels(map); const OUTDOOR_OPEN = new Set(["slide", "swing", "fountain", "train", "platform", "postbox", "atm"]);
  sc.setLabelFilter((id) => {
    const h = TOWN_HOST[id];
    if (sc.openBuilding) return h === sc.openBuilding || id === sc.openBuilding;
    if (state.room) return OBJ[id].room === state.room && (!h || OUTDOOR_OPEN.has(id));
    if (state.floor) return roomOf(OBJ[id].room).floor === state.floor && (!h || OUTDOOR_OPEN.has(id));
    if (cat().singleFloor) return !!OBJ[id] && catOfRoom(OBJ[id].room) === state.cat;
    return roomOf(OBJ[id].room).floor === "G" && !h;
  });
}

// ---------- 分頁 ----------
document.querySelector(".tabs").addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) setTab(b.dataset.tab); });
function setTab(t) { state.tab = t; audio.stop(); document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === t)); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== t; if (t !== "quiz") state.quiz.target = null; if (t !== "dialog") sc.mark([]); renderAll(); openPanel(); }
$("#panel-handle").addEventListener("click", () => { const b = document.body.classList; if (b.contains("panel-min")) b.remove("panel-min"); else if (!b.contains("panel-max")) b.add("panel-max"); else { b.remove("panel-max"); b.add("panel-min"); } syncPanelHint(); });
function openPanel() { document.body.classList.remove("panel-min", "panel-max"); syncPanelHint(); }
function syncPanelHint() { const e = $("#panel-handle .ph-hint"); if (!e) return; e.textContent = document.body.classList.contains("panel-min") ? "▴ 展開" : "▾ 收合"; }
let toastT = 0;
function act(o, i) { const ph = o.ph[i]; const tid = ph.animOn || o.id; if (o.isRoomWord && !(ph.anim && sc.objects[tid])) { sc.setView(state.floor, o.room); sc.highlightRoom(o.room); return; } const dur = sc.anim.play(tid, ph.anim); const t = $("#toast"); t.hidden = false; t.innerHTML = "🎬 演出中…" + (phShown(o.id, i) ? " <b>" + esc(ph[state.lang]?.text || "") + "</b>" : ""); clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), dur || 2800); }

// 物品單字
// 進入室內／看外觀：目前選取的是可開屋頂的建築本身，或屬於該建築的室內物品時，回傳該建築 id
function interiorBuildingOf(id) { if (!id || !OBJ[id]) return null; if (sc.objects[id]?.userData.roofGroup) return id; const h = TOWN_HOST[id]; return h && sc.objects[h]?.userData.roofGroup ? h : null; }
function interiorToggleHtml(id) { const bid = interiorBuildingOf(id); if (!bid) return ""; const open = sc.openBuilding === bid; const label = open ? "🏠 看外觀" : "🚪 進入室內"; return '<button class="btn interior-toggle' + (open ? " on" : "") + '" data-act="interior-toggle" data-bid="' + bid + '" aria-pressed="' + open + '" title="' + (open ? "蓋回屋頂，回到店家外觀" : "打開屋頂，進入店家室內") + '">' + label + "</button>"; }
function syncInteriorFab() { const fab = $("#interior-fab"); if (!fab) return; const bid = state.tab === "vocab" ? interiorBuildingOf(state.obj) : null; fab.hidden = !bid; if (!bid) return; const open = sc.openBuilding === bid; fab.dataset.bid = bid; fab.textContent = open ? "🏠 看外觀" : "🚪 進入室內"; fab.classList.toggle("on", open); fab.setAttribute("aria-pressed", String(open)); }
function toggleInterior(bid) { if (!bid) return; if (sc.openBuilding === bid) sc.exitBuilding(bid); else sc.enterBuilding(bid); renderVocab(); }
function renderVocab() { renderVocab0(); bmPaint(); syncInteriorFab(); }
function renderVocab0() {
  const el = $("#tab-vocab"), lg = L();
  if (state.obj) {
    const o = OBJ[state.obj], w = W(o), r = roomOf(o.room);
    el.innerHTML = '<div class="back-row"><button class="back" data-act="back">← ' + esc(r.zh) + "的所有物品</button>" + xrefBackHtml() + "</div>" +
      '<div class="card"><div class="word-top"><span>' + o.emoji + " " + esc(r.zh) + "</span>" + badge(lvl(o)) + (o.isRoomWord ? '<span class="badge space" title="房間／空間的名稱">空間</span>' : "") + '<button class="ph-copy" data-act="copyword" title="複製單字">📋</button><button class="bm-btn" data-bm="' + bmKey("obj", o.id) + '"></button></div>' +
      '<div class="big">' + esc(w.text) + "</div>" + (lg.showReading && w.reading && w.reading !== w.text ? '<div class="reading">' + esc(w.reading) + "</div>" : "") + (lg.showRomaji && w.romaji ? '<div class="romaji">' + esc(w.romaji) + "</div>" : "") +
      '<div class="meaning">' + gloss(o.w.en.text) + "</div>" +
      '<div class="play-row"><button class="btn" data-act="word" data-rate="1">🔊 播放發音</button><button class="btn ghost" data-act="word" data-rate="0.7">🐢 0.7× 慢速</button>' + interiorToggleHtml(o.id) + learnedBtnHtml(o.id) + '</div></div>' +
      '<h3 class="sec ph-sec">常用生活短句・動作例句 <button class="btn ghost ph-toggle" id="ph-toggle" data-act="phall">' + (state.showPhrase ? "🙈 隱藏例句文字" : "👁 顯示例句文字") + '</button></h3><div class="hint-s ph-tip">' + (state.showPhrase ? "點 🎬 / 🔊 / 🐢 播放；點句子播放並看 3D 動作" : "先用聽的：點 🎬 / 🔊 / 🐢 播放，想確認再點模糊的句子") + '</div><div class="card' + (state.showPhrase ? "" : " ph-listen") + '">' + o.ph.map((p, i) => { const t = p[state.lang] || { text: "—" }; const hid = !phShown(o.id, i); const gkey = o.id + "." + i; const gram = !hid && lg.code === "ja" && GRAMMAR[gkey];
        const gramBtn = gram ? '<button class="ph-gram' + (state.gOpen[gkey] ? " on" : "") + '" data-act="gram" data-i="' + i + '">📖 文法</button>' : "";
        const extra = hid ? "" : (gram && state.gOpen[gkey] ? gramHtml(gkey, p.en.text) : "") + xrefHtml(o, i);
        let h = '<div class="phrase" data-i="' + i + '"><button class="icon act" data-act="ph" data-i="' + i + '" title="播放＋3D 動作">🎬</button><div class="tx" data-act="ph" data-i="' + i + '">' + (lg.code === "ja" ? '<span class="form">ます形</span>' : "") + '<div class="t1">' + esc(t.text) + "</div>" + readingHtml(t) + "</div>" + '<div class="btns"><button class="icon" data-act="ph" data-i="' + i + '" title="播放（依語速設定）">🔊</button><button class="icon" data-act="phs" data-i="' + i + '" title="0.7× 慢速">🐢</button></div></div>';
        if (!hid && t.alt) h += t.alt.map((a, k) => '<div class="phrase alt"><span class="icon ghosticon"></span><div class="tx" data-act="alt" data-i="' + i + '" data-a="' + k + '"><span class="form altf">另說</span><div class="t1">' + esc(a.text) + "</div>" + readingHtml({ text: a.text, reading: a.kana, romaji: a.romaji }) + '</div><div class="btns"><button class="icon" data-act="alt" data-i="' + i + '" data-a="' + k + '" title="另說（依語速設定）">🔊</button><button class="icon" data-act="alts" data-i="' + i + '" data-a="' + k + '" title="另說 0.7× 慢速">🐢</button></div></div>').join("");
        if (lg.code === "ja" && t.dictText) h += '<div class="phrase dict"><span class="icon ghosticon"></span><div class="tx" data-act="dict" data-i="' + i + '"><span class="form dictf">辞書形</span><div class="t1">' + esc(t.dictText) + "</div>" + (t.dictReading !== t.dictText ? '<div class="t2">' + esc(t.dictReading) + "</div>" : "") + '<div class="t3">' + esc(t.dictRomaji) + '</div></div><div class="btns"><button class="icon" data-act="dict" data-i="' + i + '" title="辞書形（依語速設定）">🔊</button><button class="icon" data-act="dicts" data-i="' + i + '" title="辞書形 0.7× 慢速">🐢</button></div></div>';
        return '<div class="ph-block' + (hid ? " hid" : "") + '" data-i="' + i + '">' + h + '<div class="ph-gl">' + gloss(p.en.text) + '<span class="ph-acts">' + gramBtn + (hid ? "" : '<button class="ph-copy" data-act="copyph" data-i="' + i + '" title="複製整段例句">📋</button>') + '<button class="ph-eye" data-act="pheye" data-i="' + i + '" title="顯示／隱藏這句文字">' + (hid ? "👁" : "🙈 收合") + '</button><button class="bm-btn" data-bm="' + bmKey("ph", o.id, i) + '"></button>' + rvBtnHtml("ph", o.id, i) + '</span></div>' + extra + "</div>"; }).join("") + "</div>" +
      '<h3 class="sec tri-sec">三語對照小卡（點一下聽發音） <button class="btn ghost ph-toggle tri-toggle" data-act="tri-toggle" title="顯示／收合三語單字">' + (state.triShow ? "🙈 收合" : "👁 顯示單字") + '</button></h3><div class="tri' + (state.triShow ? "" : " tri-hid") + '">' + LANGUAGES.map((l) => { const x = W(o, l.code); return '<div class="cell' + (l.code === state.lang ? " cur" : "") + '" data-act="tri" data-l="' + l.code + '"><small>' + l.flag + " " + esc(l.label) + " " + esc(lvl(o, l.code)) + "</small><b>" + esc(x.text) + "</b>" + (l.showReading && x.reading && x.reading !== x.text ? "<i>" + esc(x.reading) + "</i>" : l.showRomaji && x.romaji ? "<i>" + esc(x.romaji) + "</i>" : "") + "</div>"; }).join("") + "</div>";
    return;
  }
  const rooms = state.room ? [roomOf(state.room)] : floorRooms(state.floor);
  el.innerHTML = '<div class="room-head"><b>' + (state.room ? rooms[0].emoji + " " + esc(rooms[0].zh) : state.floor && !cat().singleFloor ? (state.floor === "G" ? "🌳 戶外" : "🏠 " + state.floor) : cat().emoji + " " + (cat().overviewZh || "全棟總覽")) + "</b><span>" + esc(state.room ? rooms[0].name[state.lang]?.text : cat().name[state.lang]?.text) + "</span></div>" +
    '<p class="muted">點物品（或 3D 場景裡的物品）會飛過去並打開學習卡。目前語言：' + lg.flag + " " + esc(lg.label) + " " + esc(lg.levelName) + "</p>" +
    rooms.map((r) => '<div class="room-group">' + (state.room ? "" : "<h4>" + r.emoji + " " + esc(r.zh) + "・" + esc(r.name[state.lang]?.text) + "</h4>") + '<div class="grid">' + objsIn(r.id).map((o) => { const w = W(o); return '<button class="obj-chip' + (lnHas(state.lang, o.id) ? " learned" : "") + '" data-obj="' + o.id + '"><span class="em">' + o.emoji + '</span><span class="t"><b>' + esc(w.text) + (lnHas(state.lang, o.id) ? '<i class="learned-pill">已學習</i>' : "") + '</b>' + (o.isRoomWord ? '<i class="space-pill">空間</i>' : "") + "</b><small>" + (lg.showReading && w.reading !== w.text ? esc(w.reading) : lg.showRomaji ? esc(w.romaji) : "&nbsp;") + "</small>" + (state.lang !== "en" ? '<small class="en-hint">' + esc(o.w.en.text) + "</small>" : "") + "</span></button>"; }).join("") + "</div></div>").join("");
}
function gramHtml(key, en) { return '<div class="gram"><div class="gram-t">📖 文法</div><div class="gram-b">' + GRAMMAR[key].split(" · ").map((x) => "<span>" + esc(x) + "</span>").join("") + '</div><div class="gram-m">→ “' + esc(en) + "”</div></div>"; }
function pickDiverse(links, n) { const by = {}; links.forEach((l) => (by[l.room] ||= []).push(l)); const out = []; const qs = Object.values(by); for (let r = 0; out.length < n && r < 50; r++) for (const q of qs) if (q[r] && out.length < n) out.push(q[r]); return out; }
function xrefHtml(o, i) {
  const x = xrefFor(state.lang, o.id, i); const row = (kind, g) => { const id = o.id + "." + i + "." + kind + "." + g.key, open = state.xrOpen[id], list = pickDiverse(g.links, open ? 99 : 5), more = g.links.length - list.length;
    return '<div class="xr-row"><span class="xr-k">' + (kind === "v" ? "動詞" : "名詞") + '</span><b class="xr-t">' + esc(g.key) + "</b>" + list.map((l) => '<button class="xref-chip" data-xref-obj="' + l.o + '" data-xref-ph="' + l.i + '" title="' + esc(roomOf(l.room)?.name[state.lang]?.text || "") + '">' + OBJ[l.o].emoji + " " + esc(W(OBJ[l.o]).text) + "</button>").join("") + (more > 0 ? '<button class="xref-chip more" data-act="xrmore" data-xr="' + id + '">+' + more + "</button>" : open ? '<button class="xref-chip more" data-act="xrmore" data-xr="' + id + '">−</button>' : "") + "</div>"; };
  const rows = x.verbs.slice(0, 2).map((g) => row("v", g)).concat(x.nouns.slice(0, 2).map((g) => row("n", g))); return rows.length ? '<div class="xref">' + rows.join("") + "</div>" : "";
}
function xrefBackHtml() {
  if (!xrefStack.length) return "";
  const top = xrefStack[xrefStack.length - 1], o = OBJ[top.objId]; if (!o) return "";
  return '<button class="xr-back" data-act="xrback" title="回到原本的句子">↩ 回到原本的句子（' + o.emoji + " " + esc(W(o).text) + "）" + (xrefStack.length > 1 ? '<small> · 還有 ' + (xrefStack.length - 1) + " 層</small>" : "") + "</button>";
}
function xrefBack() {
  const top = xrefStack.pop(); if (!top || !OBJ[top.objId]) { renderVocab(); return; }
  state.isolate = true; sc.setIsolate(true); if (innerWidth <= 860) document.body.classList.remove("panel-min", "panel-max");
  if (top.wasRevealed && top.phIdx >= 0) state.phOv[top.objId + ":" + top.phIdx] = true;
  xrefNav = true; try { state.tab = "vocab"; document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "vocab")); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== "vocab"; state.room = null; selectObject(top.objId, true, true); } finally { xrefNav = false; }
  setTimeout(() => flashEl(top.phIdx >= 0 ? document.querySelector('.ph-block[data-i="' + top.phIdx + '"]') : document.querySelector("#tab-vocab .card")), 150);
}
function xrefGo(id, i, fromIdx) {
  if (state.obj && fromIdx != null) xrefStack.push({ objId: state.obj, phIdx: fromIdx, wasRevealed: phShown(state.obj, fromIdx) });
  xrefNav = true; try { xrefGo0(id, i); } finally { xrefNav = false; }
}
function xrefGo0(id, i) {
  if (!OBJ[id]) return; state.isolate = true; sc.setIsolate(true); if (innerWidth <= 860) document.body.classList.remove("panel-min", "panel-max");
  state.tab = "vocab"; document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "vocab")); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== "vocab"; state.room = null; selectObject(id, true, true);
  setTimeout(() => flashEl(i >= 0 ? document.querySelector('.ph-block[data-i="' + i + '"]') : document.querySelector("#tab-vocab .card")), 150);
}
$("#tab-vocab").addEventListener("click", (e) => {
  if (e.target.closest("[data-bm]")) return;
  const xc = e.target.closest("[data-xref-obj]"); if (xc) { const blk = xc.closest(".ph-block"); return xrefGo(xc.dataset.xrefObj, +xc.dataset.xrefPh, blk ? +blk.dataset.i : -1); }
  if (window.getSelection && String(window.getSelection())) return;
  const hb = e.target.closest(".ph-block.hid");
  if (hb && !e.target.closest("button.icon, .bm-btn, .ph-eye, .rv-btn")) { e.stopPropagation(); state.phOv[state.obj + ":" + hb.dataset.i] = true; return renderVocab(); }
  const b = e.target.closest("[data-act],[data-obj]"); if (!b || b.dataset.act === "peek") return;
  if (b.dataset.obj) return selectObject(b.dataset.obj);
  const o = OBJ[state.obj], a = b.dataset.act, i = +b.dataset.i;
  if (a === "gram") { const k = o.id + "." + i; state.gOpen[k] = !state.gOpen[k]; return renderVocab(); }
  if (a === "xrmore") { const k = b.dataset.xr; state.xrOpen[k] = !state.xrOpen[k]; return renderVocab(); }
  if (a === "alt" || a === "alts") { flashIcon(b); return audio.play(altItem(o, i, +b.dataset.a), a === "alts" ? 0.7 : audio.getSpeed()); }
  if (a === "copyph") { const p = o.ph[i], t = p[state.lang] || {}; const lines = [t.text]; if (state.lang === "ja" && t.dictText) lines.push(t.dictText); (t.alt || []).forEach((x) => lines.push(x.text)); return copyText(lines.filter(Boolean).join("\n"), b, "📋 已複製例句"); }
  if (a === "copyword") { const w = W(o); const lines = [w.text]; if (state.lang === "ja" && w.reading && w.reading !== w.text) lines.push(w.reading); return copyText(lines.join("\n"), b, "📋 已複製單字"); }
  if (a === "phall") { state.showPhrase = !state.showPhrase; state.phOv = {}; return renderVocab(); }
  if (a === "pheye") { state.phOv[o.id + ":" + i] = !phShown(o.id, i); return renderVocab(); }
  if (a === "xrback") return xrefBack();
  if (a === "back") { xrefStack.length = 0; state.obj = null; sc.clearSelection(); if (state.room) sc.setView(state.floor, state.room); renderVocab(); }
  if (a === "interior-toggle") return toggleInterior(b.dataset.bid);
  if (a === "word") audio.play(wordItem(o), +b.dataset.rate === 0.7 ? 0.7 : audio.getSpeed());
  if (a === "ph" || a === "phs") { flashIcon(b); audio.play(phraseItem(o, i), a === "phs" ? 0.7 : audio.getSpeed()); act(o, i); }
  if (a === "dict" || a === "dicts") { flashIcon(b); audio.play(dictItem(o, i), a === "dicts" ? 0.7 : audio.getSpeed()); act(o, i); }
  if (a === "tri") audio.play(wordItem(o, b.dataset.l));
  if (a === "tri-toggle") { state.triShow = !state.triShow; return renderVocab(); }
});
function copyFallback(text) { const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length); let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); return ok; }
async function copyText(text, btn, msg) {
  let ok = false;
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch {}
  if (!ok) ok = copyFallback(text);
  if (btn) { const old = btn.textContent; btn.textContent = ok ? "✅" : "⚠️"; btn.classList.add("copied"); setTimeout(() => { btn.textContent = old; btn.classList.remove("copied"); }, 1400); }
  bmToast(ok ? msg : "複製失敗，請長按文字手動複製");
}
function flashIcon(b) { b.classList.add("playing"); setTimeout(() => b.classList.remove("playing"), 1200); }

// 情境對話
function renderDialog() { renderDialog0(); bmPaint(); }
function renderDialog0() {
  const el = $("#tab-dialog"); const list = DIALOGUES.filter((d) => catOfRoom(d.room) === state.cat && (state.room ? d.room === state.room : state.floor && !cat().singleFloor ? roomOf(d.room).floor === state.floor : true));
  el.innerHTML = '<div class="toggles"><button class="chip' + (state.listenOnly ? " on" : "") + '" data-act="listen">只聽不看</button>' + (state.lang !== "en" ? '<span class="muted" style="align-self:center">英文提示：右上「👁」或點 EN</span>' : "") + "</div>" +
    '<div class="' + (state.listenOnly ? "listen-only" : "") + '">' +
    list.map((d) => { const r = roomOf(d.room); return '<div class="card dlg" data-d="' + d.id + '"><div class="dlg-head"><b>' + r.emoji + " " + esc(r.zh) + "｜" + esc(d.title) + '</b><button class="bm-btn" data-bm="' + bmKey("dlg", d.id) + '"></button><button class="btn sm warm" data-act="all">▶ 播放整段對話</button></div>' +
      '<div class="dlg-objs">' + d.objects.map((id) => '<button data-obj="' + id + '">' + OBJ[id].emoji + " " + esc(W(OBJ[id]).text) + "</button>").join("") + "</div>" +
      d.lines.map((ln, i) => { const t = ln[state.lang] || { text: "—" }; return '<div class="line ' + ln.who + '" data-i="' + i + '"><div class="av">' + ln.who + '</div><div class="bub"><div class="t1">' + esc(t.text) + "</div>" + readingHtml(t) + '<div class="t4">' + gloss(ln.en.text) + '</div></div><span class="line-acts"><button class="icon" data-act="line" data-i="' + i + '">🔊</button><button class="icon line-copy" data-act="copyline" data-i="' + i + '" title="複製這句對話">📋</button>' + rvBtnHtml("dl", d.id, i) + '</span></div>'; }).join("") + "</div>"; }).join("") + "</div>" +
    '<p class="muted">A＝女聲、B＝男聲。點對話卡會在 3D 場景用藍光標出相關物品；「只聽不看」預設開啟，點對話泡泡可單獨顯示該句原文。</p>';
}
$("#tab-dialog").addEventListener("click", (e) => {
  if (e.target.closest("[data-bm]")) return;
  const b = e.target.closest("[data-act],[data-obj]"), card = e.target.closest(".dlg"); if (b?.dataset.act === "peek") return;
  if (b?.dataset.act === "listen") { state.listenOnly = !state.listenOnly; return renderDialog(); }
  if (b?.dataset.obj) { const id = b.dataset.obj; state.obj = id; sc.focusObject(id); audio.play(wordItem(OBJ[id])); return; }
  if (!card) return; const d = DIALOGUES.find((x) => x.id === card.dataset.d); const r = roomOf(d.room);
  if (state.room !== d.room) { state.room = d.room; state.floor = r.floor; sc.setView(r.floor, d.room); renderNav(); renderLabels(); }
  sc.mark(d.objects);
  if (e.target.closest('[data-act="copyline"]')) { const ln = d.lines[+e.target.closest('[data-act="copyline"]').dataset.i]; const t = ln[state.lang] || {}; return copyText(t.text || "", e.target.closest('[data-act="copyline"]'), "📋 已複製對話"); }
  if (window.getSelection && String(window.getSelection())) return;
  const bub = e.target.closest(".bub"); if (bub && state.listenOnly && !bub.classList.contains("reveal")) bub.classList.add("reveal");
  const setNow = (i) => card.querySelectorAll(".line").forEach((x) => x.classList.toggle("now", +x.dataset.i === i));
  if (b?.dataset.act === "all") audio.playSequence(d.lines.map((_, i) => lineItem(d, i)), audio.getSpeed(), setNow);
  if (b?.dataset.act === "line") { const i = +b.dataset.i; setNow(i); audio.play(lineItem(d, i), audio.getSpeed()).then(() => setNow(-1)); }
});

// 找物品測驗
function renderQuiz() {
  const q = state.quiz, el = $("#tab-quiz"), lg = L();
  const scopeTxt = state.room ? roomOf(state.room).zh : state.floor && !cat().singleFloor ? (state.floor === "G" ? "戶外" : state.floor) : (cat().singleFloor ? "全廳" : "全棟");
  let body = "";
  if (q.target) { const o = OBJ[q.target], w = W(o);
    body = '<div class="card quiz-q"><div class="muted">請在 3D 場景中點出這個物品 👇</div>' + (q.mode === "see" ? '<div class="big">' + esc(w.text) + "</div>" + (lg.showReading && w.reading !== w.text ? '<div class="reading">' + esc(w.reading) + "</div>" : "") + (lg.showRomaji ? '<div class="romaji">' + esc(w.romaji || "") + "</div>" : "") : '<div class="big">🎧</div><div class="muted">只聽發音模式</div>') +
      '<div class="play-row" style="justify-content:center"><button class="btn" data-act="replay">🔊 再聽一次</button><button class="btn ghost" data-act="slow">🐢 0.7× 慢速</button><button class="btn ghost" data-act="skip">略過（看答案）</button></div><div class="fb ' + (q.fb?.ok ? "ok" : q.fb ? "bad" : "") + '">' + (q.fb ? q.fb.msg : "") + "</div></div>";
  } else body = '<div class="card quiz-q"><div class="big">🎯</div><p class="muted">系統會播放一個' + esc(lg.label) + "單字，請在 3D 場景裡點出對應的物品。建議先「隱藏標籤」再挑戰！</p>" + (q.fb ? '<div class="fb ' + (q.fb.ok ? "ok" : "bad") + '">' + q.fb.msg + "</div>" : "") + '<button class="btn warm" data-act="start" style="margin-top:8px">▶ 開始測驗（' + esc(q.scope === "all" ? "全棟" : scopeTxt) + "）</button></div>";
  el.innerHTML = '<div class="muted">範圍</div><div class="seg"><button class="chip' + (q.scope === "room" ? " on" : "") + '" data-act="scope" data-v="room">目前範圍（' + esc(scopeTxt) + ')</button><button class="chip' + (q.scope === "all" ? " on" : "") + '" data-act="scope" data-v="all">' + (cat().singleFloor ? "🍜 全廳" : "整棟＋戶外") + '</button></div>' +
    '<div class="muted">模式</div><div class="seg"><button class="chip' + (q.mode === "see" ? " on" : "") + '" data-act="mode" data-v="see">看字＋聽音</button><button class="chip' + (q.mode === "listen" ? " on" : "") + '" data-act="mode" data-v="listen">🎧 只聽音</button></div>' +
    body + '<div class="score"><div><b>' + q.score + "/" + q.total + "</b><small>答對</small></div><div><b>" + q.streak + "🔥</b><small>連續答對</small></div><div><b>" + q.best + "</b><small>最佳連勝</small></div></div>";
}
const wd = (o) => esc(W(o).text) + " " + o.emoji;
function nextQuestion() {
  const q = state.quiz; if (q.scope === "all" && (state.room || state.floor)) { state.room = null; state.floor = null; sc.setView(null, null); renderNav(); renderLabels(); }
  const pool = (q.scope === "all" ? catObjs() : scopeObjs()).filter((o) => o.id !== q.target && !o.isRoomWord); // 空間單字沒有對應的 3D 物品，不出題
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
  if (a === "slow") audio.play(wordItem(OBJ[q.target]), 0.7);
  if (a === "skip") { const t = OBJ[q.target]; q.streak = 0; q.total++; sc.focusObject(t.id); q.fb = { ok: false, msg: "答案：" + wd(t) }; q.target = null; renderQuiz(); }
});

function renderAll() {
  const lg = L(); document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  $("#subtitle").textContent = cat().emoji + " " + cat().zh + "（" + (cat().subtitle || "B1～3F＋陽台＋電梯＋前院＋停車場") + "）・正在學 " + lg.flag + " " + lg.label + "（" + lg.levelName + "）";
  renderNav(); renderLabels(); renderTopBtns();
  if (state.tab === "vocab") renderVocab(); else if (state.tab === "dialog") renderDialog(); else renderQuiz();
  bmPaint(); syncInteriorFab(); syncPanelHint(); rvCountBadge(); learnedCountPaint();
}
if (innerWidth <= 860) document.body.classList.add("panel-min");
renderAll();

// ---------- v4：時間註記（🏷）＋ Google 雲端同步（users/{uid}/apps/lang-scene-3d） ----------
const bmToastEl = document.createElement("div"); bmToastEl.id = "bm-toast"; bmToastEl.setAttribute("role", "status"); document.body.appendChild(bmToastEl);
let bmToastT = 0, bmAskKey = null, bmClearArm = false, bmFilter = "all";
function bmToast(msg) { bmToastEl.textContent = msg; bmToastEl.classList.add("show"); clearTimeout(bmToastT); bmToastT = setTimeout(() => bmToastEl.classList.remove("show"), 2200); }
const bmKey = (kind, id, i) => state.lang + ":" + kind + ":" + id + (i != null ? ":" + i : "");
function bmParse(key) { const [lang, kind, id, i] = key.split(":"); return { lang, kind, id, i: i != null ? +i : null }; }
function bmData(key) { const p = bmParse(key); return { kind: p.kind, lang: p.lang, id: p.id, ...(p.i != null ? { i: p.i } : {}) }; }
function bmLabel(key) {
  const it = BM.items[key], p = it || bmParse(key), lg = LANG[p.lang]; if (!lg) return key;
  const w = (o) => (o.w[p.lang] || { text: "—" });
  if (p.kind === "dlg") { const d = DIALOGUES.find((x) => x.id === p.id); if (!d) return key; const r = roomOf(d.room); return { f: lg.flag, a: "💬 " + r.zh + "｜" + d.title, b: d.lines[0]?.[p.lang]?.text || "" }; }
  const o = OBJ[p.id]; if (!o) return key; const r = roomOf(o.room), x = w(o);
  if (p.kind === "ph") return { f: lg.flag, a: o.emoji + " " + r.zh + "・" + x.text, b: o.ph[p.i]?.[p.lang]?.text || "" };
  return { f: lg.flag, a: o.emoji + " " + r.zh, b: x.text + (lg.showReading && x.reading && x.reading !== x.text ? "（" + x.reading + "）" : "") };
}
function bmStamp(key) { const old = bmSet(key, bmData(key)); bmToast((old ? "🏷 時間已更新" : "🏷 已加上時間註記") + "・" + bmTime(BM.items[key].t)); bmPaint(); }
function bmBtnPaint(b, key) {
  const it = BM.items[key]; b.classList.toggle("on", !!it); b.setAttribute("aria-pressed", it ? "true" : "false");
  b.innerHTML = "🏷" + (it ? '<span class="bmt">' + bmTime(it.t) + "</span>" : "");
  b.title = it ? "已註記（按一下可更新時間或刪除）・" + bmTime(it.t) : "加上時間註記（記下現在的日期時間）"; b.setAttribute("aria-label", b.title);
}
function bmPaint() {
  document.querySelectorAll("[data-bm]").forEach((b) => { bmBtnPaint(b, b.dataset.bm); b.closest(".ph-block, .dlg, .card")?.classList.toggle("bm-on", !!BM.items[b.dataset.bm]); });
  const n = bmNewest().length; $("#bm-count").textContent = n ? String(n) : "";
  studyLog?.render();
  if (!$("#bm-modal").hidden) renderBmModal();
}
function renderBmModal() {
  const all = bmNewest(), keys = all.filter((k) => bmFilter === "all" || BM.items[k].lang === bmFilter);
  $("#bm-mtitle").textContent = "🏷 全部時間註記" + (all.length ? "（" + all.length + "）" : "");
  $("#bm-filter").innerHTML = all.length ? [{ code: "all", flag: "🌐", label: "全部" }].concat(LANGUAGES.map((l) => ({ code: l.code, flag: l.flag, label: l.label }))).map((l) => '<button class="chip' + (bmFilter === l.code ? " on" : "") + '" data-bma="filter" data-k="' + l.code + '">' + l.flag + " " + esc(l.label) + (l.code !== "all" ? " " + all.filter((k) => BM.items[k].lang === l.code).length : "") + "</button>").join("") : "";
  $("#bm-list").innerHTML = keys.length ? keys.map((k, i) => { const it = BM.items[k], lb = bmLabel(k); const kind = it.kind === "dlg" ? "對話" : it.kind === "ph" ? "短句" : "單字";
    return '<div class="bm-row' + (i ? "" : " latest") + '"><button class="bm-go" data-bma="go" data-k="' + esc(k) + '"><span class="tm">🏷 ' + esc(bmTime(it.t)) + ' <em>' + kind + "</em></span>" + (lb.f ? lb.f + " " : "") + '<span class="bm-a">' + esc(lb.a || "") + '</span><span class="bm-b">' + esc(lb.b || "") + ' <span class="bm-arrow">›</span></span></button><button class="bm-x" data-bma="x" data-k="' + esc(k) + '" title="刪除這個註記" aria-label="刪除這個註記">×</button></div>'; }).join("")
    : '<div class="bm-empty"><div>🏷 ' + (all.length ? "這個語言還沒有註記" : "尚未建立任何時間註記") + '</div><div class="bm-hint">在單字卡、短句或情境對話上按 🏷，就會記下日期時間。</div></div>';
  $("#bm-foot").innerHTML = !all.length ? '<button class="btn sm" data-bma="log">📅 學習紀錄</button><button class="btn sm ghost" data-bma="close">關閉</button>'
    : bmClearArm ? '<span class="bm-confirm">確定要清除全部？</span><button class="btn sm danger" data-bma="clearyes">確定清除</button><button class="btn sm ghost" data-bma="clearno">取消</button>'
    : '<button class="btn sm ghost" data-bma="clear">清除全部</button><button class="btn sm" data-bma="log">📅 學習紀錄</button><button class="btn sm" data-bma="close">關閉</button>';
}
function openBmModal() { closeBmAsk(); bmClearArm = false; $("#bm-modal").hidden = false; renderBmModal(); renderSync(); }
function closeBmModal() { $("#bm-modal").hidden = true; bmClearArm = false; }
function closeBmAsk() { document.getElementById("bm-ask")?.remove(); bmAskKey = null; }
function openBmAsk(btn, key) {
  closeBmAsk(); const it = BM.items[key]; if (!it) return;
  const el = document.createElement("div"); el.id = "bm-ask";
  el.innerHTML = "<div>🏷 已註記・" + esc(bmTime(it.t)) + '</div><div class="acts"><button class="btn sm" data-bma="upd" data-k="' + esc(key) + '">更新時間</button><button class="btn sm ghost danger-t" data-bma="del" data-k="' + esc(key) + '">刪除</button><button class="btn sm ghost" data-bma="cancel">取消</button></div>';
  document.body.appendChild(el); bmAskKey = key;
  const r = btn.getBoundingClientRect(), h = el.offsetHeight, w = el.offsetWidth;
  el.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + "px"; el.style.top = (r.bottom + h + 12 > innerHeight ? r.top - h - 6 : r.bottom + 6) + "px";
}
const flashEl = (el) => { if (!el) return; el.scrollIntoView({ block: "center", behavior: "smooth" }); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); };
function bmGo(key) {
  const it = BM.items[key]; if (!it) return;
  if (it.lang !== state.lang && LANG[it.lang]) setLang(it.lang);
  state.isolate = true; sc.setIsolate(true);
  if (innerWidth <= 860) document.body.classList.remove("panel-min", "panel-max");
  if (it.kind === "dlg") { const d = DIALOGUES.find((x) => x.id === it.id); if (!d) return; setRoom(d.room); state.tab = "dialog"; setTab("dialog"); sc.mark(d.objects); setTimeout(() => flashEl(document.querySelector('.dlg[data-d="' + it.id + '"]')), 120); return; }
  xrefStack.length = 0;
  if (!OBJ[it.id]) return; state.tab = "vocab"; document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "vocab")); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== "vocab"; state.room = null; selectObject(it.id, true, true);
  setTimeout(() => flashEl(it.kind === "ph" ? document.querySelector('.ph-block[data-i="' + it.i + '"]') : document.querySelector("#tab-vocab .card")), 150);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-bm]");
  if (b) { const key = b.dataset.bm; if (BM.items[key]) { if (bmAskKey === key) closeBmAsk(); else openBmAsk(b, key); } else { closeBmAsk(); bmStamp(key); } return; }
  const a = e.target.closest("[data-bma]");
  if (a) {
    const act = a.dataset.bma, key = a.dataset.k;
    if (act === "upd") { closeBmAsk(); bmStamp(key); }
    else if (act === "del") { closeBmAsk(); bmDel(key); bmToast("🏷 已刪除這個註記"); bmPaint(); }
    else if (act === "cancel") closeBmAsk();
    else if (act === "go") { closeBmModal(); closeBmAsk(); bmGo(key); }
    else if (act === "x") { bmDel(key); bmToast("🏷 已刪除這個註記"); bmPaint(); }
    else if (act === "all") openBmModal();
    else if (act === "close") closeBmModal();
    else if (act === "log") { closeBmModal(); studyLog?.open(); }
    else if (act === "filter") { bmFilter = key; renderBmModal(); }
    else if (act === "clear") { bmClearArm = true; renderBmModal(); }
    else if (act === "clearno") { bmClearArm = false; renderBmModal(); }
    else if (act === "clearyes") { bmClearArm = false; bmClear(); bmToast("🏷 已清除全部註記"); bmPaint(); }
    return;
  }
  if (bmAskKey && !e.target.closest("#bm-ask")) closeBmAsk();
  if (e.target.id === "bm-modal") closeBmModal();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeBmAsk(); if (!$("#bm-modal").hidden) closeBmModal(); } });

let syncSt = syncState(), syncWasUser = null;
const zTime = (ts) => (ts ? bmTime(ts) + "（台北時間）" : "尚未同步");
function renderSync() {
  const b = $("#sync-btn"), u = syncSt.user; let cls = "out", label = "登入同步";
  if (u) { cls = syncSt.syncing ? "busy" : syncSt.err ? "err" : "ok"; label = syncSt.syncing ? "同步中…" : syncSt.err ? "同步失敗" : "已同步"; } else if (syncSt.failed) { cls = "off"; }
  b.className = "tool-btn sync-btn " + cls; b.innerHTML = '☁️<span class="sdot"></span><span class="slab">' + esc(label) + "</span>";
  b.title = u ? "已同步至 " + u.email : syncSt.failed ? "雲端同步暫時無法使用・已存本機" : "用 Google 登入同步"; b.setAttribute("aria-label", b.title);
  const pop = $("#sync-pop"); if (!u) pop.hidden = true;
  else pop.innerHTML = '<div class="sp-h">☁️ 雲端同步（Google 帳號）</div><div class="sp-row"><span>帳號</span><b id="sync-email">' + esc(u.email) + '</b></div><div class="sp-row"><span>上次同步</span><b>' + esc(syncSt.syncing ? "同步中…" : zTime(syncSt.lastSynced)) + "</b></div>" + (syncSt.err ? '<div class="sp-err">⚠ 同步失敗 · ' + esc(syncSt.err) + "</div>" : "") + '<div class="sp-acts"><button class="btn sm" data-sync="now">立即同步</button><button class="btn sm ghost" data-sync="out">登出</button></div>';
  const bar = $("#bm-syncbar");
  if (bar) bar.innerHTML = u ? '<span class="sb-ok">☁️ 已同步至 ' + esc(u.email) + (syncSt.lastSynced ? " · " + esc(bmTime(syncSt.lastSynced)) : "") + '</span><button class="btn sm ghost" data-sync="now">' + (syncSt.syncing ? "同步中…" : "立即同步") + "</button>"
    : syncSt.failed ? '<span class="sb-off">雲端同步暫時無法使用・已存本機</span><button class="btn sm ghost" data-sync="in">用 Google 登入同步</button>'
    : '<span class="sb-off">未登入・僅存本機</span><button class="btn sm" data-sync="in">用 Google 登入同步</button>';
}
document.addEventListener("click", (e) => {
  const sb = e.target.closest("#sync-btn");
  if (sb) { if (syncSt.user) { $("#sync-pop").hidden = !$("#sync-pop").hidden; } else if (!signIn()) bmToast("同步服務準備中，請再按一次"); return; }
  const a = e.target.closest("[data-sync]");
  if (a) { const k = a.dataset.sync; if (k === "in") { if (!signIn()) bmToast("同步服務準備中，請再按一次"); } else if (k === "now") syncNow("manual"); else if (k === "out") { signOutSync(); $("#sync-pop").hidden = true; } return; }
  if (!e.target.closest("#sync-pop")) $("#sync-pop").hidden = true;
});
bmOnChange(() => notifyLocalChange());
initSync({
  getStore: () => ({ items: { ...BM.items }, tomb: { ...BM.tomb } }),
  applyStore: (st) => { bmReplace(st); bmPaint(); },
  getStudy: () => ({ review: { items: { ...ST.review.items }, tomb: { ...ST.review.tomb } }, learned: { items: { ...ST.learned.items }, tomb: { ...ST.learned.tomb } }, trios: { items: { ...ST.trios.items }, tomb: { ...ST.trios.tomb } } }),
  applyStudy: (kind, st) => { stReplace(kind, st); renderAll(); studyLog?.render(); trios?.refresh(); if (!$("#rv-modal").hidden) renderRvModal(); },
  onStatus: (st) => { syncSt = st; renderSync(); const em = st.user ? st.user.email : ""; if (syncWasUser !== null && em && em !== syncWasUser) bmToast("已登入，時間註記開始同步・" + em); syncWasUser = em; },
});
// ---------- v10：不熟句子複習清單 ⭐ ＋ 已學習單字 ✅（皆依語言 ja / id / en 分開記錄，雲端同步於 users/{uid}/apps/lang-scene-3d） ----------
function learnedBtnHtml(id) { const on = lnHas(state.lang, id); return '<button class="btn learned-toggle' + (on ? " on" : "") + '" data-learned="' + id + '" aria-pressed="' + on + '" title="' + (on ? "已學習（再按一次取消）・只記錄目前語言" : "標記為已學習（只記錄目前語言）") + '">' + (on ? "✅ 已學習" : "✓ 標記已學習") + "</button>"; }
function rvBtnHtml(kind, id, i) { const on = rvHas(rvKey(state.lang, kind, id, i)); return '<button class="rv-btn' + (on ? " on" : "") + '" data-rv="' + kind + '" data-id="' + id + '" data-i="' + i + '" aria-pressed="' + on + '" title="' + (on ? "已存到複習清單（再按一次移除）・只存目前語言" : "存到複習清單（只存目前語言）") + '">' + (on ? "★ 已存複習" : "☆ 複習") + "</button>"; }
let rvLang = null, rvShowAll = false, rvReveal = new Set(), rvPlayTok = 0;
const rvItem = (lang, kind, id, i) => kind === "dl" ? { src: audio.lineSrc(lang, id, i), text: DIALOGUES.find((d) => d.id === id)?.lines[i]?.[lang]?.text, speechLang: LANG[lang].speechLang } : { src: audio.phraseSrc(lang, id, i), text: OBJ[id]?.ph[i]?.[lang]?.text, speechLang: LANG[lang].speechLang };
const rvDictItem = (lang, id, i) => ({ src: audio.dictSrc(lang, id, i), text: OBJ[id]?.ph[i]?.[lang]?.dictText, speechLang: LANG[lang].speechLang });
function rvValid(key) { const p = rvParse(key); if (!LANG[p.lang]) return false; if (p.kind === "ph") return !!OBJ[p.id]?.ph[p.i]; if (p.kind === "dl") return !!DIALOGUES.find((d) => d.id === p.id)?.lines[p.i]; return false; }
function learnedCountPaint() { const e = $("#learned-count"); if (!e) return; const CO = catObjs(); const n = CO.filter((o) => lnHas(state.lang, o.id)).length; const all = OBJECTS.filter((o) => lnHas(state.lang, o.id)).length; e.textContent = "✅ 已學習 " + n + " / " + CO.length; e.title = L().label + "・" + cat().emoji + " " + cat().zh + "：已學習 " + n + " 個，共 " + CO.length + " 個單字；全部分類合計 " + all + " / " + OBJECTS.length + "（依語言分開計算）"; }
function rvCountBadge() { const n = rvKeys(state.lang).filter(rvValid).length; const c = $("#rv-count"); if (c) c.textContent = n ? String(n) : ""; const b = $("#rv-top"); if (b) b.title = "不熟句子複習清單（" + L().label + " " + n + " 句・依語言分開）"; }
function openRvModal() { rvLang = state.lang; rvShowAll = false; rvReveal = new Set(); $("#rv-modal").hidden = false; renderRvModal(); }
function closeRvModal() { $("#rv-modal").hidden = true; rvPlayTok++; audio.stop(); }
function rvReadingHtml(t, lg) { let h = ""; if (lg.showReading && t.reading && t.reading !== t.text) h += '<div class="t2">' + esc(t.reading) + "</div>"; if (lg.showRomaji && t.romaji) h += '<div class="t3">' + esc(t.romaji) + "</div>"; return h; }
function renderRvModal() {
  const lang = rvLang || state.lang, lg = LANG[lang];
  const keys = rvKeys(lang).filter(rvValid);
  $("#rv-mtitle").textContent = "⭐ 不熟句子複習";
  $("#rv-filter").innerHTML = LANGUAGES.map((l) => '<button class="chip' + (lang === l.code ? " on" : "") + '" data-rva="filter" data-k="' + l.code + '">' + l.flag + " " + esc(l.label) + " (" + rvKeys(l.code).filter(rvValid).length + ")</button>").join("");
  $("#rv-tools").innerHTML = keys.length ? '<button class="btn sm warm" data-rva="playall">▶ 依序播放全部</button><button class="btn sm ghost" data-rva="showall">' + (rvShowAll ? "🙈 全部遮住" : "👁 顯示全部文字") + '</button><span class="muted">先聽：點模糊的句子可顯示文字</span>' : "";
  $("#rv-list").innerHTML = keys.length ? keys.map((k, n) => {
    const p = rvParse(k), it = ST.review.items[k]; const shown = rvShowAll || rvReveal.has(k);
    let t, src;
    if (p.kind === "dl") { const d = DIALOGUES.find((x) => x.id === p.id), r = roomOf(d.room); t = d.lines[p.i][lang] || { text: "—" }; src = lg.flag + " 💬 " + esc(r.zh) + "｜" + esc(d.title); }
    else { const o = OBJ[p.id], r = roomOf(o.room), w = o.w[lang] || { text: "—" }; t = o.ph[p.i][lang] || { text: "—" }; src = lg.flag + " " + o.emoji + " " + esc(w.text) + (lg.showReading && w.reading && w.reading !== w.text ? "（" + esc(w.reading) + "）" : "") + "・" + esc(r.zh); }
    const hid = shown ? "" : " rv-hid";
    let h = '<div class="rv-item' + (shown ? " shown" : "") + '" data-k="' + esc(k) + '"><div class="rv-src"><span>' + (n + 1) + ". " + src + (p.kind === "dl" ? "・對話" : "") + '</span><small>⭐ ' + esc(bmTime(it.t)) + "</small></div>";
    h += '<div class="rv-line' + hid + '"><button class="icon" data-rva="play" data-k="' + esc(k) + '" title="播放">🔊</button><button class="icon" data-rva="slow" data-k="' + esc(k) + '" title="0.7× 慢速">🐢</button><div class="rv-tx" data-rva="reveal" data-k="' + esc(k) + '" title="點一下顯示／遮住文字">' + (lang === "ja" && p.kind === "ph" ? '<span class="form">ます形</span>' : "") + '<div class="t1">' + esc(t.text) + "</div>" + rvReadingHtml(t, lg) + "</div></div>";
    if (lang === "ja" && p.kind === "ph" && t.dictText) h += '<div class="rv-line dict' + hid + '"><button class="icon" data-rva="dplay" data-k="' + esc(k) + '" title="辞書形">🔊</button><button class="icon" data-rva="dslow" data-k="' + esc(k) + '" title="辞書形 0.7× 慢速">🐢</button><div class="rv-tx" data-rva="reveal" data-k="' + esc(k) + '"><span class="form dictf">辞書形</span><div class="t1">' + esc(t.dictText) + "</div>" + (t.dictReading && t.dictReading !== t.dictText ? '<div class="t2">' + esc(t.dictReading) + "</div>" : "") + (t.dictRomaji ? '<div class="t3">' + esc(t.dictRomaji) + "</div>" : "") + "</div></div>";
    h += '<div class="rv-acts"><button class="btn sm ghost" data-rva="reveal" data-k="' + esc(k) + '">' + (shown ? "🙈 收合" : "👁 顯示") + '</button><button class="btn sm" data-rva="go3d" data-k="' + esc(k) + '">🎬 看 3D</button><button class="btn sm rv-done" data-rva="done" data-k="' + esc(k) + '">✓ 已熟練</button></div></div>';
    return h;
  }).join("") : '<div class="bm-empty"><div>⭐ ' + esc(lg.flag + " " + lg.label) + '還沒有存不熟的句子</div><div class="bm-hint">在短句或對話旁邊按 ☆ 複習，就會存到這個語言的複習清單（每個語言分開）。</div></div>';
  $("#rv-foot").innerHTML = '<button class="btn sm ghost" data-rva="close">關閉</button>';
}
async function rvPlayAll() {
  const lang = rvLang || state.lang, keys = rvKeys(lang).filter(rvValid).reverse(); const tok = ++rvPlayTok;
  for (const k of keys) {
    if (tok !== rvPlayTok || $("#rv-modal").hidden) return;
    const p = rvParse(k); document.querySelectorAll(".rv-item.playing").forEach((e) => e.classList.remove("playing"));
    const row = document.querySelector('.rv-item[data-k="' + CSS.escape(k) + '"]'); row?.classList.add("playing"); row?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    await audio.play(rvItem(lang, p.kind, p.id, p.i), audio.getSpeed());
    if (tok !== rvPlayTok) return;
    if (lang === "ja" && p.kind === "ph" && OBJ[p.id].ph[p.i].ja?.dictText) { await new Promise((r) => setTimeout(r, 350)); if (tok !== rvPlayTok) return; await audio.play(rvDictItem(lang, p.id, p.i), audio.getSpeed()); }
    await new Promise((r) => setTimeout(r, 500));
  }
  document.querySelectorAll(".rv-item.playing").forEach((e) => e.classList.remove("playing"));
}
function rvGo3D(key) {
  const p = rvParse(key); closeRvModal();
  if (p.lang !== state.lang && LANG[p.lang]) setLang(p.lang);
  state.isolate = true; sc.setIsolate(true);
  if (innerWidth <= 860) document.body.classList.remove("panel-min", "panel-max");
  if (p.kind === "dl") { const d = DIALOGUES.find((x) => x.id === p.id); if (!d) return; setRoom(d.room); state.tab = "dialog"; setTab("dialog"); sc.mark(d.objects); setTimeout(() => flashEl(document.querySelector('.dlg[data-d="' + d.id + '"] .line[data-i="' + p.i + '"]')), 150); return; }
  const o = OBJ[p.id]; if (!o) return; xrefStack.length = 0;
  state.tab = "vocab"; document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "vocab")); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== "vocab";
  selectObject(o.id, true, true);
  setTimeout(() => { const ph = o.ph[p.i]; if (ph?.anim) act(o, p.i); flashEl(document.querySelector('.ph-block[data-i="' + p.i + '"]')); }, 250);
}
document.addEventListener("click", (e) => {
  const rb = e.target.closest("[data-rv]");
  if (rb) { const kind = rb.dataset.rv, id = rb.dataset.id, i = +rb.dataset.i, key = rvKey(state.lang, kind, id, i); const on = rvToggle(key, { lang: state.lang, kind, id, i }); bmToast(on ? "⭐ 已存到" + L().label + "複習清單" : "⭐ 已從" + L().label + "複習清單移除"); renderAll(); return; }
  const lb = e.target.closest("[data-learned]");
  if (lb) { const id = lb.dataset.learned; const on = lnToggle(state.lang, id); bmToast(on ? "✅ 已標記為" + L().label + "已學習" : "已取消" + L().label + "已學習"); renderAll(); return; }
  const a = e.target.closest("[data-rva]");
  if (a) {
    const act2 = a.dataset.rva, k = a.dataset.k, lang = rvLang || state.lang;
    if (act2 === "all") openRvModal();
    else if (act2 === "close") closeRvModal();
    else if (act2 === "filter") { rvLang = k; rvReveal = new Set(); rvPlayTok++; audio.stop(); renderRvModal(); }
    else if (act2 === "showall") { rvShowAll = !rvShowAll; rvReveal = new Set(); renderRvModal(); }
    else if (act2 === "reveal") { if (rvShowAll) { rvShowAll = false; rvReveal = new Set(rvKeys(lang)); } if (rvReveal.has(k)) rvReveal.delete(k); else rvReveal.add(k); renderRvModal(); }
    else if (act2 === "play" || act2 === "slow") { rvPlayTok++; const p = rvParse(k); audio.play(rvItem(lang, p.kind, p.id, p.i), act2 === "slow" ? 0.7 : audio.getSpeed()); }
    else if (act2 === "dplay" || act2 === "dslow") { rvPlayTok++; const p = rvParse(k); audio.play(rvDictItem(lang, p.id, p.i), act2 === "dslow" ? 0.7 : audio.getSpeed()); }
    else if (act2 === "playall") rvPlayAll();
    else if (act2 === "go3d") rvGo3D(k);
    else if (act2 === "done") { rvDel(k); rvReveal.delete(k); bmToast("✓ 已熟練，從" + LANG[lang].label + "複習清單移除"); renderRvModal(); rvCountBadge(); }
    return;
  }
  if (e.target.id === "rv-modal") closeRvModal();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#rv-modal").hidden) closeRvModal(); });
stOnChange(() => { notifyLocalChange(); rvCountBadge(); studyLog?.render(); trios?.refresh(); });
window.__lang.bm = () => ({ keys: bmNewest(), items: BM.items });
window.__lang.study = () => JSON.parse(JSON.stringify(ST));
window.__lang.syncState = syncState;

// ---------- 全域語速 0.7× / 0.85× / 1×（所有語言、所有正常 🔊 播放；🐢 固定 0.7×） ----------
function paintSpeed() { document.querySelectorAll("#speed-seg [data-speed]").forEach((b) => { const on = +b.dataset.speed === audio.getSpeed(); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
paintSpeed();
$("#speed-seg")?.addEventListener("click", (e) => { const b = e.target.closest("[data-speed]"); if (!b) return; audio.setSpeed(+b.dataset.speed); paintSpeed(); });

// v17：#learned-count 永遠放在 .topbar 下緣 +8px（頂列換行變兩排時也不會被蓋住）；#interior-fab 在計數下方
function placeLearnedCount() {
  const tb = document.querySelector(".topbar"), lc = $("#learned-count"); if (!tb || !lc) return;
  const bottom = tb.getBoundingClientRect().bottom;
  lc.style.top = Math.round(bottom + 8) + "px";
  document.documentElement.style.setProperty("--tb-bottom", Math.round(bottom) + "px");
  const fab = $("#interior-fab"); if (fab) fab.style.top = Math.round(bottom + 8 + lc.offsetHeight + 8) + "px";
}
{
  const tb = document.querySelector(".topbar");
  if (tb && window.ResizeObserver) new ResizeObserver(placeLearnedCount).observe(tb);
  window.addEventListener("resize", placeLearnedCount);
  window.addEventListener("orientationchange", placeLearnedCount);
  document.fonts?.ready?.then(placeLearnedCount);
  placeLearnedCount();
}

$("#interior-fab")?.addEventListener("click", (e) => toggleInterior(e.currentTarget.dataset.bid));


// ---------- v25：📅 學習紀錄的 3D 動畫預覽窗 ----------
// 把既有的 #scene 畫布縮小、移到浮動預覽窗 #sl-preview 的顯示區上方（z-index 在學習紀錄之上），切到該物品的場景並選取、聚焦，
// 再用與 3D 面板相同的 act(o, i) 演出動畫。關閉預覽或離開學習紀錄時，畫布與原本的 3D 檢視狀態（分類、樓層、房間、物品、鏡頭、只看單層）全部還原。
var slPrev = null, slPrevSeq = 0;
function slPreviewPlace() {
  const pv = $("#sl-preview"), view = $("#sl-pv-view"), c = $("#scene"); if (!pv || pv.hidden) return;
  const r = view.getBoundingClientRect();
  Object.assign(c.style, { inset: "auto", left: r.left + "px", top: r.top + "px", right: "auto", bottom: "auto", width: r.width + "px", height: r.height + "px" });
  sc.renderer.setSize(r.width, r.height, false);
  sc.camera.aspect = r.width / Math.max(1, r.height);
  if (sc.camera.view && sc.camera.view.enabled) sc.camera.clearViewOffset();
  sc.camera.updateProjectionMatrix();
}
function slPreviewPosition(sentEl) {
  const pv = $("#sl-preview");
  pv.classList.remove("avoid-left", "avoid-right");
  if (innerWidth <= 899) { pv.classList.add("avoid-bottom"); return; }
  pv.classList.remove("avoid-bottom");
  // 桌機：預設放左下（蓋在月曆上）；若正在播放的句子落在左下，就改放右下
  if (sentEl) { const r = sentEl.getBoundingClientRect(), p = pv.getBoundingClientRect(); const hit = r.left < p.right + 8 && r.right > p.left - 8 && r.top < p.bottom + 8 && r.bottom > p.top - 8; if (hit) pv.classList.add("avoid-right"); }
}
function slPreviewShow(oid, i, lang, sentEl) {
  const o = OBJ[oid]; if (!o || !o.ph[i]) return;
  const pv = $("#sl-preview"); if (!pv) return;
  if (!slPrev) {
    slPrev = { cat: state.cat, floor: state.floor, room: state.room, obj: state.obj, isolate: state.isolate, scIsolate: sc.isolate, pos: sc.camera.position.clone(), tgt: sc.controls.target.clone(), body: [...document.body.classList].filter((k) => /^panel-/.test(k)) };
  }
  pv.hidden = false; document.body.classList.add("sl-preview-open");
  slPreviewPosition(sentEl); slPreviewPlace();
  const w = o.w[lang] || o.w.ja || {}; const t = $("#sl-pv-title"); if (t) t.textContent = "🎬 " + (o.emoji || "") + " " + (w.text || "") + "・例句 " + (i + 1);
  state.isolate = true; sc.setIsolate(true);
  xrefStack.length = 0;
  selectObject(oid, true, true);
  const seq = ++slPrevSeq;
  setTimeout(() => { if (seq !== slPrevSeq || !slPrev) return; slPreviewPlace(); act(o, i); }, 1000);
}
function slPreviewClose() {
  const pv = $("#sl-preview"); if (!pv || !slPrev) { if (pv) pv.hidden = true; return; }
  slPrevSeq++;
  const s = slPrev; slPrev = null;
  pv.hidden = true; document.body.classList.remove("sl-preview-open");
  const c = $("#scene"); for (const k of ["left", "top", "right", "bottom", "width", "height", "inset"]) c.style.removeProperty(k);
  sc.renderer.setSize(innerWidth, innerHeight);
  sc.camera.aspect = innerWidth / innerHeight; sc.camera.clearViewOffset(); sc.camera.updateProjectionMatrix();
  if (s.cat !== state.cat) switchCategory(s.cat, false);
  state.floor = s.floor; state.room = s.room; state.obj = s.obj; state.isolate = s.isolate;
  sc.setIsolate(s.scIsolate);
  if (s.obj && OBJ[s.obj]) { const o = OBJ[s.obj]; if (o.isRoomWord) { sc.setView(s.floor, o.room); sc.highlightRoom(o.room); } else { sc.setView(s.floor, s.room); sc.focusObject(s.obj, false); } }
  else if (s.room) sc.setView(s.floor, s.room);
  else { sc.clearSelection(); sc.setView(s.floor, null); }
  sc.snapCamera(s.pos, s.tgt); // 停止還原前殘留的飛行動畫，鏡頭精確回到原本位置
  document.body.classList.remove("panel-min", "panel-max"); for (const k of s.body) document.body.classList.add(k);
  renderNav(); renderAll();
}
$("#sl-pv-close")?.addEventListener("click", () => slPreviewClose());
addEventListener("resize", () => { if (slPrev) setTimeout(slPreviewPlace, 0); });
// ---------- v23/v24：📅 學習紀錄（左側月曆＋右側每週學習清單；資料＝🏷 時間註記，可選擇一併顯示 ✅ 已學習） ----------
var studyLog = null;
{
  const catLabelOfRoom = (rid) => { const c = CATEGORY[catOfRoom(rid)]; const t = c ? CATEGORY[topOf(c.id)] || c : null; return t ? t.emoji + " " + t.zh : ""; };
  studyLog = createStudyLog({
    $, OBJ, roomOf, catLabelOfRoom, LANG, LANGUAGES, DIALOGUES, audio,
    wordItem: (o, l) => ({ src: audio.wordSrc(l, o.id), text: W(o, l).text, speechLang: LANG[l].speechLang }),
    phraseItem: (o, i, l) => ({ src: audio.phraseSrc(l, o.id, i), text: o.ph[i][l]?.text, speechLang: LANG[l].speechLang }),
    dictItem: (o, i, l) => ({ src: audio.dictSrc(l, o.id, i), text: o.ph[i][l]?.dictText, speechLang: LANG[l].speechLang }),
    lineItem: (d, i, l) => ({ src: audio.lineSrc(l, d.id, i), text: d.lines[i][l]?.text, speechLang: LANG[l].speechLang }),
    goMark: (key) => bmGo(key),
    goLearned: (key) => { const [lang, ...rest] = key.split(":"); const id = rest.join(":"); if (!OBJ[id]) return; if (lang !== state.lang && LANG[lang]) setLang(lang); state.isolate = true; sc.setIsolate(true); if (innerWidth <= 860) document.body.classList.remove("panel-min", "panel-max"); state.tab = "vocab"; document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "vocab")); for (const k of ["vocab", "dialog", "quiz"]) $("#tab-" + k).hidden = k !== "vocab"; state.room = null; selectObject(id, true, true); },
    // v25：學習紀錄裡點例句 🔊／🔊辞 → 播放的同時，在學習紀錄畫面上的浮動 3D 預覽窗演出該句動畫（不離開學習紀錄）。
    previewAnim: (oid, i, lang, sentEl) => slPreviewShow(oid, i, lang, sentEl),
    closePreview: () => slPreviewClose(),
    toast: (m) => bmToast(m),
    afterDelete: () => { bmPaint(); learnedCountPaint(); renderAll(); },
  });
  window.__lang.studyLog = studyLog;
}

// ---------- v26：🧩 三字一組 ----------
var trios = null;
{
  const trioRooms = (g) => [...new Set(g.ids.map((id) => OBJ[id].room))];
  const showTrioRooms = (g) => { // 同樓層：只看單層；跨樓層（例如電梯組）：顯示相關樓層
    const fl = [...new Set(trioRooms(g).map((r) => roomOf(r).floor))];
    if (fl.length > 1 && !cat().singleFloor) { state.isolate = false; sc.setIsolate(false); for (const f of fl) { state.floor = f; } }
    else { state.isolate = true; sc.setIsolate(true); }
  };
  trios = createTrios({
    $, OBJ, LANG, CATEGORY, TOP_CATEGORIES, topOf, catOfRoom, roomOf, state, L, W, audio,
    wordItem: (o, l) => ({ src: audio.wordSrc(l, o.id), text: W(o, l).text, speechLang: LANG[l].speechLang }),
    phraseItem: (o, i, l) => ({ src: audio.phraseSrc(l, o.id, i), text: o.ph[i][l]?.text, speechLang: LANG[l].speechLang }),
    dictItem: (o, i, l) => ({ src: audio.dictSrc(l, o.id, i), text: o.ph[i][l]?.dictText, speechLang: LANG[l].speechLang }),
    act: (o, i) => act(o, i),
    focusTrio: (g, k) => {
      const rooms = trioRooms(g);
      ensureCatOfRoom(g.ids[0] && OBJ[g.ids[0]].room);
      showTrioRooms(g);
      if (innerWidth <= 860) document.body.classList.add("panel-min");
      if (k < 0) { const r = roomOf(rooms[0]); state.room = rooms.length === 1 ? r.id : null; state.floor = r.floor; state.obj = null; sc.clearSelection(); sc.setView(r.floor, rooms.length === 1 ? r.id : null); sc.mark(g.ids); renderNav(); renderAll(); }
      else { const o = OBJ[g.ids[k]]; xrefStack.length = 0; state.tab = "vocab"; selectObject(o.id, true, true); showTrioRooms(g); sc.mark(g.ids.filter((id) => id !== o.id)); }
    },
    highlightTrio: (g) => { ensureCatOfRoom(OBJ[g.ids[0]].room); showTrioRooms(g); const rooms = trioRooms(g), r = roomOf(rooms[0]); state.obj = null; sc.clearSelection(); state.room = rooms.length === 1 ? r.id : null; state.floor = r.floor; sc.setView(r.floor, rooms.length === 1 ? r.id : null); sc.mark(g.ids); renderNav(); renderAll(); },
    leaveTrio: () => { sc.mark([]); },
    copyText: (t, b, m) => copyText(t, b, m),
    bmKey: (kind, id, i) => bmKey(kind, id, i),
    bmPaint: () => bmPaint(),
    markLearned: (l, ids) => { let n = 0; for (const id of ids) if (!lnHas(l, id)) { lnToggle(l, id); n++; } if (n) { learnedCountPaint(); renderAll(); } },
    toast: (m) => bmToast(m),
  });
  window.__lang.trios = trios;
}
