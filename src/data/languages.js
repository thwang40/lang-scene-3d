// 學習語言登錄表：新增語言（韓文、法文、泰文…）只要在這裡加一筆，並在 vocab.js / dialogues.js 每個項目加上同一個 code 的內容。
export const LANGUAGES = [
  { code: "ja", label: "日文", nativeLabel: "日本語", flag: "🇯🇵", badge: "N5", levelName: "JLPT N5", speechLang: "ja-JP", ttsVoice: { A: "ja-JP-NanamiNeural", B: "ja-JP-KeitaNeural" }, showReading: true, showRomaji: true },
  { code: "id", label: "印尼文", nativeLabel: "Bahasa Indonesia", flag: "🇮🇩", badge: "高頻", levelName: "最高頻單字", speechLang: "id-ID", ttsVoice: { A: "id-ID-GadisNeural", B: "id-ID-ArdiNeural" }, showReading: false, showRomaji: false },
  { code: "en", label: "英文", nativeLabel: "English", flag: "🇺🇸", badge: "日常", levelName: "日常英文", speechLang: "en-US", ttsVoice: { A: "en-US-JennyNeural", B: "en-US-GuyNeural" }, showReading: false, showRomaji: false },
];
export const LANG = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));
export const DEFAULT_LANG = "ja";
