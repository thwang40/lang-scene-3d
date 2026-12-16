// 預先產生的 MP3（edge-tts）＋ Web Speech API 備援。檔名規則與 scripts/manifest.mjs 相同。
const BASE = import.meta.env.BASE_URL + "audio/";
export const wordSrc = (lang, objId) => BASE + lang + "/w_" + objId + ".mp3";
export const phraseSrc = (lang, objId, i) => BASE + lang + "/p_" + objId + "_" + i + ".mp3";
export const altSrc = (lang, name) => BASE + lang + "/" + name + ".mp3";
export const dictSrc = (lang, objId, i) => BASE + lang + "/x_" + objId + "_" + i + ".mp3";
export const lineSrc = (lang, dlgId, i) => BASE + lang + "/d_" + dlgId + "_" + i + ".mp3";
const el = new Audio(); el.preload = "auto"; let finish = null, session = 0;
// 全域語速（0.7× / 0.85× / 1×）：正常 🔊 播放都用這個速度；🐢 慢速固定 0.7×。選擇存在 localStorage。
export const SPEEDS = [0.7, 0.85, 1];
let speed = (() => { try { const v = +localStorage.getItem("langscene.speed"); return SPEEDS.includes(v) ? v : 1; } catch { return 1; } })();
export const getSpeed = () => speed;
function applyRate(r) { el.defaultPlaybackRate = r; el.playbackRate = r; el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true; }
export function setSpeed(v) { v = +v; if (!SPEEDS.includes(v)) return speed; speed = v; try { localStorage.setItem("langscene.speed", String(v)); } catch {} if (!el.paused) applyRate(speed); return speed; }
export const stats = { played: 0, fallback: 0, errors: [] };
function done() { const f = finish; finish = null; f?.(); }
export function stop() { session++; el.pause(); try { speechSynthesis.cancel(); } catch {} done(); }
function speak(text, lang, rate) {
  return new Promise((res) => { try { if (!("speechSynthesis" in window) || !text) return res(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = rate; const v = speechSynthesis.getVoices().find((x) => x.lang.replace("_", "-").startsWith(lang.slice(0, 2))); if (v) u.voice = v; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 8000); } catch { res(); } });
}
// item: { src, text, speechLang }，rate 省略時用全域語速；🐢 傳固定 0.7
function playOne(item, rate) {
  done(); el.pause();
  return new Promise((res) => {
    finish = res; const my = session;
    el.onended = () => { if (my === session) done(); };
    el.onerror = () => { if (my !== session) return; stats.fallback++; stats.errors.push(item.src); speak(item.text, item.speechLang, rate).then(() => my === session && done()); };
    el.src = item.src; applyRate(rate);
    el.play().then(() => { stats.played++; applyRate(rate); }).catch((err) => { if (my !== session) return; if (err && err.name === "NotAllowedError") return done(); });
  });
}
export async function play(item, rate = speed) { stop(); await playOne(item, rate); }
export async function playSequence(items, rate = speed, onLine) {
  stop(); const my = session;
  for (let i = 0; i < items.length; i++) { if (my !== session) return; onLine?.(i); await playOne(items[i], rate); if (my !== session) return; await new Promise((r) => setTimeout(r, 380)); }
  if (my === session) onLine?.(-1);
}
export const isPlaying = () => !el.paused;
