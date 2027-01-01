# 3D 語言情境學習（lang-scene-3d）交接手冊

> 給 **OpenAI Codex**（以及之後接回的 Grok Bot）閱讀。只看這個 repo 就能延續製作，不遺漏任何慣例。
> 基準：commit `8da975a`（v6.3，2026-12-13 22:52 台北時間）。本手冊所有數字、路徑、欄位都是對照該 commit 的實際程式碼驗證過的（見第 11 節的驗證方式）。
> 程式識別字、指令、路徑一律英文；說明用繁體中文（zh-TW）。使用者是 **綜漢 王**，介面與溝通用繁體中文。

---

## 0. 先讀這裡（10 分鐘上手）

1. 專案 = 一個純前端（Vite + Three.js）的 **3D 空間情境語言學習網站**：在 3D 的「家」裡點物品／聽對話學 **日文（JLPT N5/N5+）、印尼文（最高頻生活單字）、英文（日常口語）**。
2. 所有學習內容都在 `src/data/`（資料驅動），3D 模型在 `src/models/home.js`，動作動畫在 `src/animations.js`，音檔是預先用 **edge-tts** 產生的 MP3（`public/audio/`，共 1431 個，約 18 MB）。
3. 每次改內容之後的固定三步：`node scripts/stats.mjs`（檢查數字＋守則）→ 重新產生「有變動的」MP3 → `npm run build` + 驗證。**tts.py 遇到已存在的檔案會跳過**，所以改過的句子要先刪舊檔（用 `scripts/audio-diff.mjs --delete`）。
4. **絕對不要**：學習內容出現中文、印尼文用 Saya/Anda、把「選取」做成地板黃圈、把新句子插在舊句子中間（會讓音檔檔名與使用者的時間註記對錯位）、碰 Firestore 的 `users/{uid}` 或 `apps/ha3d`。完整守則見第 7 節。
5. 做完請在第 13 節 CHANGELOG 補一筆、跑「commit 前檢查清單」，再交還。

---

## 1. 專案概述

| 項目 | 內容 |
|---|---|
| 目的 | 3D 空間語言學習：在 3D 家裡點物品聽單字、短句（含 3D 動作演出）、情境對話、找物品測驗 |
| 學習語言 | 🇯🇵 日文（N5 / N5+，含平假名＋羅馬拼音、ます形＋辞書形）、🇮🇩 印尼文（高頻、口語）、🇺🇸 英文（日常口語） |
| 介面語言 | 繁體中文（UI chrome）；學習內容**不放中文** |
| 正式網址 | https://thwang40.github.io/lang-scene-3d/ |
| GitHub repo | https://github.com/thwang40/lang-scene-3d（public，預設分支 `main`） |
| 入口網站 | 已加入使用者的個人入口網站 repo `thwang40/portal`（連結存在其加密的 `apps.enc.json`，**本手冊作者未能解密驗證**；依專案記憶記載已加入） |
| 技術 | Vite `^6.0.0`（devDependency）、three `^0.170.0`（dependency）、原生 ES modules（`"type": "module"`）、無框架；Firebase JS SDK 12.4.0 以 CDN 動態載入（`src/sync.js`，非 npm 依賴） |
| 部署 | GitHub Actions `.github/workflows/deploy.yml`（名稱 "Deploy GitHub Pages"）：push 到 `main` 或手動 `workflow_dispatch` → Node 22 → `npm ci` → `npm run build`（環境變數 `VITE_BASE=/lang-scene-3d/`）→ 上傳 `dist` → `actions/deploy-pages@v4` |
| Vite 設定 | `vite.config.js`：`base: process.env.VITE_BASE || "/lang-scene-3d/"`、`build.target "es2022"`、`chunkSizeWarningLimit 1200` |
| 授權／機密 | 無後端、無私密金鑰。Firebase web config（`src/firebase_config.js`）是公開的用戶端設定，安全性靠 Authorized domains + Firestore rules |

### 1.1 版本歷史（皆為 2026-12-13，時間為台北）

| 版本 | commit | 時間 | 內容 |
|---|---|---|---|
| v1 | `9a5eae4` | 17:33 | 首版：家（5 房間、32 物品）、日／印／英、對話、找物品測驗、408 MP3 |
| v1.x | `3794e5b` `43d0e86` | 17:38 / 17:41 | 時間式房間淡化、點擊後隱藏 hover 提示；預覽截圖 |
| v2 | `ba7c27e`（+ `3ad0b12` 截圖、`c09a61b` 修 3F Z-fighting） | 18:07 / 18:10 / 18:17 | 辞書形、英文提示預設隱藏（去中文）、3 層樓＋陽台＋前院、短句 3D 動作動畫 |
| v3 | `fb07354`、`a080ba9` | 18:33 / 18:40 | 只看單層、停車場／儲藏室／電梯／主臥／兒童房／洗衣間／佛廳、B1 地下室；15 空間、82 物品、29 對話 |
| v4 / v4.1 | `08d9265` | 19:30 | 🏷 時間註記＋Firebase 跨裝置同步；短句與對話預設模糊（聽力優先）；車 +3、車庫 +2 句與動畫；安全帽穿／脫動畫分開 |
| v5 | `92ee85b` | 21:13 | 跨情境動詞／名詞連結（crossref）、日文文法拆解（grammar）、車／車庫另說（alt）、印尼文更口語、動詞統一（重產 29+ MP3） |
| v6 | `8f2bf3c` | 21:39 | 📋 複製按鈕＋可選取文字；印尼文 Saya→Aku、Anda→Kamu |
| v7（commit 標題寫 v7，內容是 v6.1） | `7e5f3a8` | 22:20 | 跨情境跳轉後的 `↩ 回到原本的句子`（多層堆疊） |
| v6.2 | `1d070a9` | 22:37 | 移除地板黃圈→物件本體暖色發光；全站稽核「每句要用到自己物品的單字」，修 42 句（含 `ladder.1` = はしごを降ります）、新增 `ladder_down` 動畫、重產 165 MP3 |
| v6.3 | `8da975a` | 22:52 | 13 張「空間名稱」單字卡（`isRoomWord`，含 駐車場）、27 句、147 MP3；收合按鈕改 `🙈 收合` |

> 版號命名有點亂（v7 的 commit 早於 v6.2）。之後請沿用「vX.Y: 說明」格式，並在第 13 節紀錄。

---

## 2. 環境與指令

需要：Node（目前 v24；CI 用 22）、npm、Python 3 + `edge-tts`（目前 7.3.1）、`ffmpeg`（目前 7.1）、（驗證用）Chrome/Chromium + `playwright-core`。

```bash
npm ci                         # 安裝（package-lock.json 已鎖定）
npm run dev                    # 本機開發（Vite）
npm run build                  # 產生 dist/（dist 已在 .gitignore）
npx vite preview --port 4317 --strictPort   # 預覽 build，網址 http://localhost:4317/lang-scene-3d/
node scripts/stats.mjs         # 目前統計 + 學習內容守則自動檢查（見 §10）
node scripts/audit-own-word.mjs   # 稽核：每句是否含該物品自己的單字（有 22 個已知的同義詞誤報，見 §7）
node scripts/xref-audit.mjs [ja|id|en] [per]  # 跨情境連結稽核；加 per 會逐句列出詞條
node scripts/manifest.mjs      # 由資料檔產生 scripts/audio-manifest.json
node scripts/audio-diff.mjs [--delete]  # 對照 git HEAD，列出新增／改過的 MP3；--delete 刪掉改過的舊檔
python3 scripts/tts.py         # 產生缺少的 MP3（已存在且 >1000 bytes 的會跳過）
npm i --no-save playwright-core && node scripts/verify/live-check.mjs <url> [輸出資料夾] [--mp3 a.mp3,b.mp3]
```

> `.gitignore` 內容：`node_modules`、`dist`、`assets-src`。在 Grok Bot 的箱子裡，`dist`／`build`／`out`／`coverage`／`target` 資料夾與 `.cache` 類目錄在機器被替換時會消失；**重要檔案不要放在這些名稱的資料夾**。

---

## 3. Repo 結構

```
lang-scene-3d/
├─ index.html                  # 殼：#scene(canvas) #labels #nav(#floors #rooms) #panel(3 個 tab) #toast #tooltip #sync-pop #bm-modal
├─ vite.config.js  package.json  package-lock.json  .gitignore
├─ .github/workflows/deploy.yml
├─ README.md                   # ⚠ 內容已過時（還寫 32 物品／408 MP3），以本手冊為準
├─ HANDOFF.md                  # 本手冊
├─ public/
│  ├─ favicon.svg
│  └─ audio/{ja,id,en}/*.mp3   # 1431 個（ja 610、id 412、en 409），命名規則見 §5
├─ scripts/
│  ├─ manifest.mjs             # 資料 → scripts/audio-manifest.json（檔名／文字／聲音）
│  ├─ audio-manifest.json      # 1431 筆；進版控
│  ├─ tts.py                   # 音檔總入口：ja/en 用 edge-tts（32kbps）；id 轉交 Pocket TTS（48kbps）；跳過已存在
│  ├─ id-voice-map.mjs + id-voice-map.json   # 印尼語 Pocket TTS 音色分配（只追加、不重排），輸出 pt-id-jobs.json
│  ├─ pt-id-jobs.json          # Pocket TTS 工作清單 {out, segs, voice}
│  ├─ pt_id_tts.py             # Pocket TTS Indonesian 產生器（worker k / N / stage_dir）
│  ├─ id_norm.py               # 印尼語數字／單位轉成文字（合成前）
│  ├─ voices/*.wav             # 4 個 CC0 Common Voice 印尼語參考音色（約 1.8 MB）
│  ├─ audio-diff.mjs           # 新增：比對 HEAD 找出新增／改過的 MP3
│  ├─ stats.mjs                # 新增：統計＋守則檢查
│  ├─ audit-own-word.mjs       # 稽核：句子要含物品自己的單字
│  ├─ xref-audit.mjs           # 稽核：跨情境連結統計
│  ├─ verify/live-check.mjs    # 新增：Playwright 桌面＋手機驗證腳本
│  ├─ apply-audit-fixes.mjs + audit-fixes.tsv   # v6.2 一次性：套用 42 句修正（勿重跑）
│  └─ add-room-words.mjs + room-words.txt       # v6.3 一次性：新增 13 張空間卡（勿重跑，已加防呆）
└─ src/
   ├─ main.js        (365 行) UI 全部：狀態、三個分頁、導覽列、單字卡、對話、測驗、🏷 註記、同步 UI、複製、crossref 跳轉
   ├─ scene.js       (103 行) Three.js 場景：渲染、樓層可見度、鏡頭飛行、房間淡化、選取發光、點選、HTML 標籤
   ├─ animations.js  (243 行) 3D 動作動畫引擎（約 110 個 key，含 bounce 備援）
   ├─ audio.js       (32 行)  MP3 播放（全域語速 0.7×／0.85×／1×、🐢 固定 0.7×）＋瀏覽器語音備援＋檔名規則
   ├─ bookmarks.js   (30 行)  🏷 時間註記資料模型（localStorage）
   ├─ sync.js / sync_merge.js / firebase_config.js   Firebase 同步與合併
   ├─ style.css      (≈217 行) 全部樣式，依版本分段；RWD 斷點 1500／1100／860／680 px
   ├─ data/
   │  ├─ languages.js   語言登錄表（code/label/badge/ttsVoice/showReading/showRomaji）
   │  ├─ categories.js  大分類→樓層→空間（rooms 的 bounds 與三語名稱）
   │  ├─ vocab.js       所有物品＋短句（O/P/ALT/R/T 輔助函式）；匯出 OBJECTS、OBJ
   │  ├─ dialogues.js   情境對話（29 段）
   │  ├─ grammar.js     日文文法拆解（key = "物品id.句序"）
   │  └─ crossref.js    跨情境動詞／名詞詞庫＋比對（xrefFor、xrefAudit）
   └─ models/
      ├─ kit.js         Three.js 小工具：mat/box/rbox/cyl/sph/tor/cone/halfSphere/hit、canvasTex/woodTex/tileTex/shade
      ├─ actor.js       可重用低面數 3D 小人角色（頭／軀幹／四肢關節＋rightHand/leftHand 掛點、setWalk/setRun/setSit/setLie/setReach/setBothReach/setScrub/setSweep/setPray/setCrouch/setClimb、dispose）
      └─ home.js        (724 行) buildHome：樓層、牆、地板、deco 家具、PLACE 物品位置、各物品建構器 B[id]
```

另外：repo 根目錄有 `preview-*.png`／`verify-*.png` 截圖（8 張已進版控、10 張未追蹤），見 §11。

---

## 4. 資料模型（皆為真實程式碼）

### 4.1 語言 `src/data/languages.js`

```js
{ code: "ja", label: "日文", nativeLabel: "日本語", flag: "🇯🇵", badge: "N5", levelName: "JLPT N5", speechLang: "ja-JP",
  ttsVoice: { A: "ja-JP-NanamiNeural", B: "ja-JP-KeitaNeural" }, showReading: true, showRomaji: true },
// id: Gadis(A)/Ardi(B)，badge "高頻"；en: Jenny(A)/Guy(B)，badge "日常"。DEFAULT_LANG = "ja"
```
新增語言：在這裡加一筆，並在 `vocab.js`／`dialogues.js` 每個項目加同一個 code 的內容，再重產音檔。

### 4.2 空間 `src/data/categories.js`（rooms，共 15 個；floors：G、B1、1F、2F、3F）

```js
{ id: "parking", floor: "G", zh: "停車場", emoji: "🚗", bounds: [7.6, 3.6, 13.6, 10.4],   // bounds = [x0, z0, x1, z1]
  name: { ja: J("駐車場", "ちゅうしゃじょう", "chuushajou"), id: { text: "Tempat Parkir" }, en: { text: "Parking" } } }
```
floors：`{ id: "B1", zh: "B1", emoji: "⬇️", level: -1 }`（level × 3.2 = Y 高度，`FLOOR_H = 3.2`）。
15 個 room id：`garden parking basement entrance living kitchen bathroom storage elevator master_bedroom kids_room laundry balcony altar_room third_floor`。
**注意**：底部導覽列顯示的是 `zh`（中文，屬 UI chrome）與 `name[lang].text`；廚房的日文名是 `台所`（不是キッチン）、`third_floor` 的日文名是 `三階`（不是書斎）。

### 4.3 物品與短句 `src/data/vocab.js`

輔助函式（檔案開頭）：
```js
const J = (text, reading, romaji) => ({ text, reading, romaji });
const P = (ja, d, id, en, anim) => ({ anim, ja: { ...ja, dictText: d.text, dictReading: d.reading, dictRomaji: d.romaji }, id: { text: id }, en: { text: en } });
const ALT = (ph, alt, lang = "ja") => { ph[lang].alt = alt; return ph; };          // 「另說」
const O = (id, room, emoji, jaLevel, ja, idw, en, ph) => ({ id, room, emoji, level: { ja: jaLevel, id: "高頻", en: "日常" }, w: { ja, id: { text: idw }, en: { text: en } }, ph });
const R = (id, room, emoji, ja, idw, en, ph) => ({ ...O(id, room, emoji, "N5+", ja, idw, en, ph), isRoomWord: true });   // 空間單字
const T = (ph, on) => { ph.animOn = on; return ph; };                               // 指定這句要在「哪個 3D 物品」上播動畫
```

**一般物品**（`jaLevel` 只能是 `"N5"` 或 `"N5+"`；N5+ = 居家必備但不在 N5 字表，句型仍是 N5）：
```js
O("shoes", "entrance", "👟", "N5", J("靴", "くつ", "kutsu"), "sepatu", "shoes", [
  P(J("靴を脱ぎます。", "くつを ぬぎます。", "kutsu o nugimasu."), J("靴を脱ぐ。", "くつを ぬぐ。", "kutsu o nugu."), "Aku lepas sepatu.", "I take off my shoes.", "take_off_shoes"),
  P(J("靴を履きます。", "くつを はきます。", "kutsu o hakimasu."), J("靴を履く。", "くつを はく。", "kutsu o haku."), "Aku pakai sepatu.", "I put on my shoes.", "put_on_shoes")])
```
欄位：`ja.text/reading/romaji` = ます形；`ja.dictText/dictReading/dictRomaji` = 辞書形；`id.text`；`en.text`；`anim` = 動畫 key（必須存在於 `animations.js` 的 `A`，否則退回 `bounce`）。

**另說（alt）**（只有 car、garage_gate 用到；ja 3 筆、id 3 筆、en 0）：
```js
ALT(P(J("車を降ります。", ...), J("車を降りる。", ...), "Aku turun dari mobil.", "I get out of the car.", "car_exit"),
    [{ text: "車から降ります。", kana: "くるまから おります。", romaji: "kuruma kara orimasu.", audio: "a_car_2" }])          // ja：text/kana/romaji/audio
ALT(P(...), [{ text: "Aku mundur sedikit.", audio: "a_car_3" }], "id")                                              // id：text/audio
```
`audio` 是 MP3 檔名（不含 .mp3），慣例 `a_<物品>_<句序>[a|b]`。

**空間單字卡**（`R(...)`，13 張，`isRoomWord: true`，id 一律 `room_<room id>`）：
```js
R("room_parking", "parking", "🅿️", J("駐車場", "ちゅうしゃじょう", "chuushajou"), "tempat parkir", "parking lot", [
  T(P(J("駐車場に車を止めます。", ...), J("駐車場に車を止める。", ...), "Aku parkir mobil di tempat parkir.", "I park the car in the parking lot.", "car_park"), "car"),
  T(P(J("駐車場から車を出します。", ...), J("駐車場から車を出す。", ...), "Aku keluarin mobil dari tempat parkir.", "I pull the car out of the parking lot.", "car_drive"), "car"),
  P(J("駐車場が空いています。", ...), J("駐車場が空いている。", ...), "Tempat parkirnya kosong.", "The parking lot has open spots.", null)])
```
空間卡沒有對應 3D 物品：`anim` 可為 `null`；有 `animOn` 時在該物品上演出，沒有時只重新聚焦房間。

### 4.4 對話 `src/data/dialogues.js`（29 段、116 句；每房 2 段，電梯 1 段；每段 4 句，A＝女聲、B＝男聲）

```js
const L = (who, ja, id, en) => ({ who, ja, id: { text: id }, en: { text: en } });
{ id: "garden_1", room: "garden", title: "庭院澆花", objects: ["flower", "watering_can", "tree"], lines: [
  L("A", J("きれいな花ですね。", "きれいな はなですね。", "kirei na hana desu ne."), "Bunganya cantik, ya.", "What pretty flowers!"), /* …共 4 句 */ ] }
```
`title` 是中文（UI chrome，顯示在對話卡標題與 🏷 清單）；`objects` 必須是真正的 3D 物品 id（不可放 `room_*`）。對話 MP3：`<lang>/d_<對話id>_<句序>.mp3`，A/B 用不同聲音。

### 4.5 日文文法 `src/data/grammar.js`（key = `"物品id.句序"`，198 筆，**每個短句都要有**）

```js
"ladder.1": "はしご (ladder) + を [route you move along] · 降ります (go down / get off)",
"flower.0": "花 (flower) + に [target] · 水 (water) + を [object] · やります (give; the verb for watering plants and feeding pets)",
```
格式：用 ` · ` 分段；詞彙後括號放英文意思；助詞功能放 `[...]`；te-form 寫「te-form」。**純英文，不放中文**。畫面會在最後自動補「→ “英文句子”」。只在日文模式顯示（`📖 文法` 按鈕，展開後才出現）。

### 4.6 跨情境連結 `src/data/crossref.js`

純「人工詞庫＋正規表達式」比對（不是斷詞，不過濾停用詞）：`JA_V/JA_N/ID_V/ID_N/EN_V/EN_N`。
```js
const JA_V = [ ["乗る", "乗る"], ["降りる", "降りる"], ["開ける", "開ける|開く"], ["つける", "(?<!気を)つける"], ["空く", "空いて|空く"], ["出る", "出る"], ... ];   // [詞條, 比對式]；先寫的先比對並「吃掉」範圍
const JA_N = ["車", "ドア", "水", "鍵|かぎ", ["本", "(?<!日)本"], "駐車場", "子ども部屋", "洗濯室", ...];                                      // 字串 或 [詞條, 比對式]
const ID_V = [..., ["pakai", "(?<=aku )(?:pakai|memakai)"], ["keluarkan", "keluarkan|mengeluarkan|keluarin"], ["masuk", "masuk"], ...];
const EN_V = [["turn on", "turns? on|turned on"], ["climb down", "climb down"], ["climb", "climb"], ["pull out", "pull (?:\\w+ ){0,3}?out"], ...];
```
- 日文用 `dictText`（辞書形）比對；名詞詞庫 `sort` 長詞優先（「子ども部屋」先於「部屋」）。
- `xrefFor(lang, objId, i)` → `{ verbs:[{key, links:[{o, i, room}]}], nouns:[...] }`；links 排除自己這個物品、以物品去重；物品名稱本身也算名詞出處（i = -1）。
- 實例（ladder.1 日文）：動詞 `降りる` → `stairs.1`、`car.2`；名詞 `はしご` → `bunk_bed.1`。
- **新句子用到新動詞／名詞時，必須把它加進詞庫**，不然不會出現 chip。加完跑 `node scripts/xref-audit.mjs ja per | grep <物品id>` 確認。

### 4.7 🏷 時間註記 `src/bookmarks.js`

```
localStorage 鍵 "langscene.marks" = { items: { [key]: { ...data, t: 註記時間, u: 更新時間 } }, tomb: { [key]: 刪除時間 } }
key：<lang>:obj:<物品id>  |  <lang>:ph:<物品id>:<句序>  |  <lang>:dlg:<對話id>      例：ja:ph:shoes:0、id:obj:room_parking
顯示格式 MM/DD HH:mm:ss（Asia/Taipei）
```
其他 localStorage：`langscene.v2`（lang、labels、best 連勝）、`langscene.syncAt`（上次同步時間）。
**因此「句序」不能變**：既有物品的短句順序一旦上線就不能重排或在中間插入——只能 **附加在最後**（v5 的車第 6 句就是這樣加的）。

---

## 5. 音檔規則（`public/audio/<lang>/`）

| 前綴 | 意義 | 檔名 | 文字來源（manifest） | 聲音 |
|---|---|---|---|---|
| `w_` | 單字 | `w_<物品id>.mp3` | ja 用 **reading（假名）**，id/en 用 text | A（女） |
| `p_` | 短句（日文＝ます形） | `p_<物品id>_<句序>.mp3` | `ph[lang].text` | A |
| `x_` | 日文辞書形（只有 ja） | `x_<物品id>_<句序>.mp3` | `ja.dictText` | A |
| `a_` | 另說（alt） | `a_car_2.mp3` 等（alt.audio） | `alt.text` | A |
| `d_` | 對話句 | `d_<對話id>_<句序>.mp3` | `lines[i][lang].text` | `who` 對應 A/B |

- 空間卡的 id 是 `room_<room>`，所以檔名例如 `ja/w_room_parking.mp3`、`en/p_room_parking_0.mp3`。
- 目前數量（由 manifest 統計）：ja = w95 + p198 + x198 + a3 + d116 = 610；id = w95 + p198 + a3 + d116 = 412；en = w95 + p198 + d116 = 409；合計 **1431**。
- 播放：`src/audio.js` 只有一個 `<audio>`；**正常播放與 🐢 慢速共用同一個 MP3**，用 `el.playbackRate` + `preservesPitch` 達成；MP3 載入失敗才 fallback 到瀏覽器 `speechSynthesis`。
- **語速控制（2026-12-16 起）**：右側面板三個分頁列下方有全域分段控制「🔉 語速 0.7×｜0.85×｜1×」（`#speed-bar` / `#speed-seg`，樣式在 `src/style.css` 最後）。
  - 適用**所有語言**的正常 🔊 播放：單字「🔊 播放發音」、選物品時自動播放、短句 🎬／🔊／點句子、另說、辞書形、三語對照小卡、對話逐句與連續播放、對話中的物品 chip、測驗出題與「🔊 再聽一次」。
  - 所有 🐢 按鈕（單字卡「🐢 0.7× 慢速」、短句／另說／辞書形的 🐢、測驗「🐢 0.7× 慢速」）固定 **0.7×**，不受全域設定影響。原本對話頁的「🐢 慢速 0.75×」切換已移除，改用全域語速。
  - 實作：`audio.js` 的 `getSpeed()` / `setSpeed(v)`；每次播放同時設 `defaultPlaybackRate` 與 `playbackRate`，並設 `preservesPitch`、`mozPreservesPitch`、`webkitPreservesPitch` 為 true；正在播放時切換語速會立即套用。`play(item)` / `playSequence(items)` 不給 rate 時就用全域語速。
  - 選擇存在 `localStorage["langscene.speed"]`（值 0.7 / 0.85 / 1），重新整理後保留；預設 1。目前選的那顆加 `.on` 高亮並設 `aria-pressed`。換音檔或下一段沿用目前語速。
- **印尼語音檔（2026-12-16 起）= Pocket TTS Indonesian**，4 個音色輪流；ja / en 仍是 edge-tts。見 §6.6。
- tts 參數（`scripts/tts.py`）：`edge_tts.Communicate(text, voice, rate="-5%")`、並行 8、失敗重試 5 次，再用 `ffmpeg -ac 1 -ar 24000 -b:a 32k` 轉檔；< 1000 bytes 視為失敗；已存在且 > 1000 bytes 的檔案**直接跳過**。

---

## 6. 工作流程（逐步）

> 通用前置：`git pull` → 改資料／程式 → 下列對應流程 → §6.9 驗證與發佈。

### 6.1 新增一個 3D 物品（含 3D 模型、單字、短句、動畫、crossref、文法、音檔）

1. **3D 模型**：`src/models/home.js`
   - 在 `const B = { ... }` 加建構器 `newobj(g) { ... }`：本地座標「地面 y=0、正面朝 +z」；用 `kit.js` 的 `box/rbox/cyl/sph/...`；小物件加 `hit(g, w, h, d, x, y, z)` 隱形點擊盒；動畫要動的零件放 `g.userData.parts = { door, steps, ... }`。
   - 在 `const PLACE = [ ... ]` 加一列 `["newobj", "<room id>", x, y, z, rotY]`（y 是擺在桌面上時的高度）。
   - 物品 id 必須與 `vocab.js` 的 id 相同；系統會自動設定 `userData.objId / room`、加入房間群組、建立 HTML 標籤 pin。
2. **單字＋短句**：`src/data/vocab.js` 加 `O("newobj", "<room>", "🔧", "N5"|"N5+", J(漢字, かな, romaji), "<id 單字>", "<en 單字>", [P(...), P(...)])`（至少 2 句；每句都要含**該物品自己的單字**，見 §7）。要有 `anim` key。
3. **動畫**：重用既有 key，或照 §6.5 新增。
4. **文法**：`src/data/grammar.js` 為每句加 `"newobj.0"`、`"newobj.1"`（純英文）。
5. **跨情境詞庫**：`src/data/crossref.js` 把新句用到、但詞庫還沒有的動詞／名詞加進去（日文用辞書形）。
6. **（選用）對話**：`dialogues.js` 的某段 `objects` 加上這個 id。
7. **檢查**：`node scripts/stats.mjs && node scripts/audit-own-word.mjs && node scripts/xref-audit.mjs ja per | grep newobj`
8. **音檔**：見 §6.6。
9. 驗證發佈：見 §6.9。

### 6.2 新增／修改短句（含該重產哪些 MP3）

- **新增**：在該物品 `ph` 陣列**最後**附加一個 `P(...)`（不可插在中間／重排：音檔檔名與使用者的 🏷 註記都以句序為準）。同步加 `grammar.js` 的 `"obj.<新句序>"`、必要的 crossref 詞條。需要產生：`ja/p_ ja/x_ id/p_ en/p_` 各 1 個（共 4 個）；有 alt 再加 `a_`。
- **修改既有句子**：改 `vocab.js` 與 `grammar.js` → `node scripts/manifest.mjs && node scripts/audio-diff.mjs --delete`（刪掉文字有變的舊 MP3）→ `python3 scripts/tts.py`。通常每個被改的句子影響 4 個檔（ja p_/x_、id p_、en p_）；只改英文則只有 `en/p_`。
- 改了動詞／名詞要檢查 crossref；改了日文句型要同步 grammar。
- 改完跑 `node scripts/audit-own-word.mjs`：被標出的句子要逐一判斷（同義詞／縮寫是合理的，如 bike/bicycle、AC、TV、kloset/toilet；真的漏了本體單字就要改）。

### 6.3 新增空間（房間）與空間單字卡

1. `src/data/categories.js` 的 `rooms` 加：`{ id, floor, zh, emoji, bounds:[x0,z0,x1,z1], name:{ ja:J(..), id:{text}, en:{text} } }`。
2. `src/models/home.js`：
   - `floorMat` 加該房間的地板材質（沒有就不會鋪地板，也就沒有空間卡的地板發光）；
   - `W` 陣列加牆 `[floor, x0,z0,x1,z1, 高度, roomId|null]`；
   - `deco("<room>", (g) => {...})` 放不可點的家具／地毯；
   - 新建的房間群組會自動依 `categories` 建立（`rooms[r.id]`），物品放進 `PLACE`。
3. `src/scene.js` 的 `roomView` 用 `bounds` 算房間總覽鏡頭（`third_floor` 有特例 ×0.75）；一般不需改。
4. **空間單字卡**：在 `vocab.js` 的 `OBJECTS` 陣列尾端（`];` 之前）加 `R("room_<id>", "<room id>", emoji, J(...), "<id>", "<en>", [P(...), P(...)])`。每句必須含該空間名稱（JA/ID/EN 都要），可用 `T(P(...), "<物品id>")` 指定演出動畫的物品。**名稱要和底部導覽列顯示的 `name` 一致**。（`scripts/add-room-words.mjs` 是 v6.3 一次性腳本，已有防呆，不要重跑。）
5. 同樣要補 grammar（`"room_<id>.0"`…）、crossref 名詞（日文空間名、ID、EN）、音檔。
6. 已存在同名物品卡的房間**不要**再加空間卡（トイレ／エレベーター 就是這樣跳過的）。

### 6.4 新增情境對話

在 `src/data/dialogues.js` 的 `DIALOGUES` 加 `{ id:"<room>_<n>", room, title:"中文標題", objects:[3D 物品 id…], lines:[L("A", J(...), "id", "en"), L("B", ...), 共 4 句] }`。日文自然口語（です・ます）、印尼文用 aku/kamu、英文口語。然後 `node scripts/manifest.mjs` → `python3 scripts/tts.py`（對話檔 `d_` 會自動納入 manifest；A=女聲、B=男聲）。

### 6.5 新增 3D 動作動畫

`src/animations.js` 的 `A` 物件加 key：
```js
mything: ({ g, P, id, objects }) => ({            // g = 物品群組；P = g.userData.parts；objects = 全部物品（可操作別的物品，如電梯）
  dur: 3.2,                                       // 動畫長度（秒），預設 2.8
  touch: [extraGroup],                            // 需要在結束時還原的額外物件（會 snap/restore）
  start: () => {}, end: () => {},                 // 選用
  update: (t, dt) => { /* t = 0→1 進度；用 hold(t, 0.3, 0.82)、ss()、lerp() */ } })
```
工具：`snap/restore` 自動還原位置／旋轉／縮放／可見性（play 時已處理）；`glow(target,color,ei)/unglow` 用 `mesh.userData.animE/animEI` 暫時發光（scene 的每幀迴圈會讀）；`spawn(pos, {ch|box, color, size, vel, life, gravity, grow})` 噴粒子；`at(g,x,y,z)` 本地→世界；`sparkles`。然後把 key 填進對應 `P(..., "mything")`。注意：要「動畫結束後復原」；不要用會留下殘留狀態的做法。例：`ladder_down` 是 `ladder_climb` 的反向版本。

**3D 小人角色慣例（`src/models/actor.js`，2026-12-18 起）**：
- 需要人演出的情境動畫（全站共 101 個動畫，透過 `floorAt(g, dx, dz, dy, follow)` 與 `wrapActor(baseFn, specFn)` 搭配 `ACTOR_SPECS` 掛載，另有 11 個純物件／存在描述動畫保留無角色）呼叫 `createActor({ scale, shirt, pants, ... })`（預設 `scale = 0.88`，約 1.40m，正面朝 `+z`，腳底踩在 `y = 0`），並自動標記 `group.userData.isActor = true`（`anim.actorCount` 可供檢查零殘留）。
- 在 `start()` 把 `actor.group` 加到 `scene`（**不要**加到 `rooms`，以免影響 `meshRoom` 射線點選與選取高亮）；在 `end()` 呼叫 `actor.dispose()` 移除並釋放幾何與材質。
- 若動畫把物品零件（例如 `P.u`）暫時 reparent 到 `actor.rightHand`，`end()` 必須在 `restore(L.s)` 前先把零件 `g.add(P.u)` 接回原群組（`finish()` 會先跑 `end()` 再跑 `restore()`），避免中斷時零件消失。

### 6.6 產生音檔（只產生新增／改過的；ja/en＝edge-tts，id＝Pocket TTS）

```bash
node scripts/manifest.mjs            # 1) 依資料檔重建 scripts/audio-manifest.json
node scripts/audio-diff.mjs --delete # 2) 對照 git HEAD：列出新增／改過的檔；--delete 刪掉「文字改過」的舊 MP3
python3 scripts/tts.py               # 3) 只會產生缺的檔（長時間工作請用 setsid nohup ... > log 背景執行並輪詢）
node scripts/stats.mjs               # 4) 確認 "MP3 missing/empty 0"
```
- audio-diff 會把新增＋改過的清單寫到 `/tmp/new-mp3.txt`，可直接給 `live-check.mjs --mp3`（用逗號分隔）。
- 預期數量：每個新增一般短句 = 4 檔（ja p_、ja x_、id p_、en p_）；每個新單字 = 3 檔（ja/id/en w_）；每句新對話 = 3 檔。
- manifest 的聲音取自 `languages.js` 的 `ttsVoice`；文字內容以 `manifest.mjs` 為準，不要手改 manifest。
- 需要 edge-tts（網路）與 ffmpeg。沒有網路就無法產生，請回報而不要用空檔案或瀏覽器語音頂替。

**印尼語 Pocket TTS（`tts.py` 會自動處理 id，不必另外下指令）：**

- `tts.py` 流程：先用 edge-tts 補 ja/en 缺檔 → 執行 `node scripts/id-voice-map.mjs`（更新音色表與 `scripts/pt-id-jobs.json`）→ 對缺的 id 檔啟動 `PT_WORKERS`（預設 3）個 `scripts/pt_id_tts.py` worker，直接寫入 `public/audio/id/`。
- 選項：`python3 scripts/tts.py --id-force`（或 `TTS_ID_FORCE=1`）重新產生**全部** id 檔；`TTS_LANGS=id` 或 `TTS_LANGS=ja,en` 只處理部分語言。
- Pocket TTS 環境：預設 python 是 `/workspace/id-tts-samples/pt-venv/bin/python`（pocket_tts + torch CPU + scipy），可用 `POCKET_PYTHON` 指定。模型 `hf://anak10thn/pocket-tts-indonesian/indonesian_6l.yaml@17257664e384561c957b02ac92edd1a24807f0e5`（`eos_threshold=-6.0`），第一次會下載。
- 輸出：24kHz 單聲道 48kbps MP3；每段前後留白（前 0.20 s、尾 0.30 s），響度正規化到 −19 dBFS。`pt_id_tts.py` 另外在輸出旁寫 `<檔名>.json`（長度、重試次數；`retries` 含 99 代表長度檢查失敗需重做）；直接寫 `public/audio` 時可刪掉這些 .json，不必進版控。
- **音色（4 個，CC0 Common Voice 參考音，放在 `scripts/voices/`）**：0＝音色1 `common_voice_id_19961910`、1＝音色2 `common_voice_id_20954552`、2＝音色3 `common_voice_id_20954811`、3＝音色4 `common_voice_id_22918082`。音色性別未對應對話的 A/B。
- **分配規則（記錄在 `scripts/id-voice-map.json`，只追加、不重排）**：
  - 已記錄的檔案：音色不變。
  - 新的 `w_`／`p_`／`a_`：依 manifest 順序接續輪流，`voice = nextNonDialogue ` 4`。
  - 新的對話：對話第一次出現時取得序號 `dialogueIndex`；偶數序號 A＝音色1、B＝音色2；奇數序號 A＝音色3、B＝音色4。同一段對話中每位說話者固定同一音色，A 與 B 不同。
  - 目前 412 檔：音色1 104、音色2 104、音色3 102、音色4 102；29 段對話已編號。
- **新增印尼語音檔**：照上面 1)～4) 做即可。`id-voice-map.mjs` 只會替新檔分配音色，舊檔不變；`tts.py` 只產生缺少的 id 檔。若改了某句印尼文，`--delete` 會刪掉舊 MP3，再跑 `tts.py` 會用**原本記錄的音色**重做。
- 若要整批重做印尼語（例如換模型）：`rm public/audio/id/*.mp3 && TTS_LANGS=id python3 scripts/tts.py`（不要刪 `id-voice-map.json`，才會保留原本音色）。

### 6.7 本機開發、建置

`npm run dev`（熱更新）或 `npm run build && npx vite preview --port 4317 --strictPort`。隱藏的除錯 hook：`window.__lang = { state, sc, audio, OBJECTS, DIALOGUES, setFloor, setRoom }`（Playwright 驗證用）。

### 6.8 Commit / Push / 確認部署

```bash
git add src scripts public HANDOFF.md        # 不要用 git add -A（根目錄有未追蹤的截圖）
git commit -m "vX.Y: <一行說明>（MP3 數量等）"
git push origin main                        # 先確認使用者允許推送
gh run list --limit 3                       # 等 "Deploy GitHub Pages" completed/success（約 30 秒）
```

### 6.9 上線驗證（每次發佈都做）

1. `node scripts/stats.mjs`：0 缺檔、0 中文、0 Saya/Anda。
2. 本機預覽驗證：`node scripts/verify/live-check.mjs http://localhost:4317/lang-scene-3d/ /tmp/shots`（桌面 1440×900 ＋手機 375/390/428 寬；檢查 0 console/page error、頂列不重疊、無橫向捲動、停車場空間卡、🙈 收合）。
3. 部署成功後對正式站跑一次，並對新增的 MP3 做 HTTP 200 檢查：
   `node scripts/verify/live-check.mjs https://thwang40.github.io/lang-scene-3d/ /tmp/shots --mp3 "$(cat /tmp/new-mp3.txt)"`
   （新增很多檔時再用 `xargs -P8 curl -s -o /dev/null -w "%{http_code}\n"` 全部抽查）。
4. 目視看截圖（桌面與手機）：頂列不遮擋、面板不蓋住 3D 重點、選取物件是物件本體發光（沒有地板黃圈）。
5. 若改了互動，再用 Playwright 實際點一次：選物品→顯示短句→展開 📖 文法→crossref chip→↩ 回到原本→🙈 收合→🏷 時間註記。
- headless 環境用 `--use-angle=swiftshader --enable-unsafe-swiftshader --no-sandbox` 才有 WebGL；手機版面板的黏性分頁列會擋住 Playwright 座標點擊，請用 DOM `.click()`（live-check.mjs 已處理）。

---

## 7. 內容守則（使用者的常駐要求，**不可違反**）

### 7.1 日文
- 每個日文動作短句都同時有 **ます形**（`p_`）與 **辞書形**（`x_`），各有**平假名讀音、羅馬拼音、獨立 MP3**；兩者都有 🔊 1.0× 與 🐢 0.75×（0.75× 用 `playbackRate`，不另做檔）。
- 自然、日常口語的標準說法，不要教科書／書面式（對話用です・ます的日常體）。
- 日文單字卡的 `ja.reading` 用於單字語音（w_ 檔）。

### 7.2 零中文（學習內容）
- **0 個中文字**出現在：單字意思、翻譯、3D 標籤、hover 提示、crossref chip、📖 文法 說明、ID/EN 內容。英文提示（EN）**預設模糊**，用頂列「👁 顯示英文提示」全域開關，或點每個 `EN` pill 偷看；學英文時不重複顯示 EN。
- 中文只允許用在 **UI chrome**：房間 `zh`、樓層名、按鈕文字、對話 `title`、等級徽章 `"高頻"/"日常"`、crossref 的 `動詞/名詞` 標籤。
- `node scripts/stats.mjs` 會檢查 ID/EN 學習文字是否含漢字（應為 0）。

### 7.3 聽力優先（預設模糊）
- 「常用生活短句・動作例句」預設**模糊**（`state.showPhrase=false`），標題右側按鈕可全部顯示／隱藏；點模糊的句子或每句的 👁 可單獨顯示；🎬／🔊／🐢／🏷 在模糊時也可用。
- 🎬 演出時的 toast 在句子模糊時**不顯示句子文字**。
- crossref chip、另說、📖 文法、📋 複製 **只有展開後才出現**；展開後點句子不會再收合（避免誤觸）；收合用按鈕 `🙈 收合`。
- 情境對話「只聽不看」預設 **ON**：所有文字（原文、讀音、EN）模糊，點單句氣泡可單獨顯示，上方 chip 可整體切換。

- **三語對照小卡的單字預設模糊**（2026-12-15 新增）：物品詳情面板底部「三語對照小卡（點一下聽發音）」的三張卡，單字與讀音／羅馬拼音**預設模糊**（`.tri.tri-hid .cell b/i`，blur(7px)，與短句相同樣式），語言標籤（🇯🇵 日文 N5+ 等）保持顯示。點卡片仍然只播放該語言的單字發音，**不會**因此顯示文字；標題右側的 `👁 顯示單字` / `🙈 收合` 按鈕（`data-act="tri-toggle"`，`state.triShow`）負責顯示與收合。切換到另一個物品時自動回到模糊（`selectObject` 內 `state.obj !== id` 時重設）。

### 7.4 印尼文
- 口語：代名詞一律 **aku / kamu**，**絕不用 Saya / Anda**（stats.mjs 會檢查）；用日常說法，避免僵硬書面動詞：例如 `mundur sedikit`、`maju sedikit`、`berhenti di pinggir`、`minggir dulu`，而不是 menepikan / memundurkan / memajukan。（2026-12-24 起 car.3／car.5 主句改為帶 mobil 的 `Aku mundurin mobil sedikit.`／`Aku majuin mobil sedikit.`，`mundur sedikit`／`maju sedikit` 改放另說：mundur／maju 是不及物動詞，後面不能直接接受詞 mobil，要接 mobil 就用口語 -in 形 mundurin／majuin。）口語動詞可用 `-in`（keluarin、mundurin、beresin）。

### 7.5 每句都要用到「自己物品的單字」
- はしご 事件：`ladder.1` 原本是「電球を替えます」，第二句沒有用到はしご。v6.2 全站稽核後修了 42 句。**規則：物品卡的每一句，JA／ID／EN 都要包含該物品自己的單字**（同義詞、縮寫可：bike/bicycle、AC、TV、toilet/bathroom；日文 `洗濯かご` 用 `かご` 也可）。
- 空間卡的每一句要含該空間名稱（JA/ID/EN）。
- `node scripts/audit-own-word.mjs`：目前 22 筆提示都是已確認可接受的同義詞／縮寫誤報（bicycle×2、mirror.0、tv×2、toilet×2、shower.0/1、air_conditioner×2、car×1（car.4）、garage_gate×2、vacuum×2、broom.0、laundry_basket×2、altar_table×2、freezer.0）。新增內容後若出現**新的**提示就要判斷。

### 7.6 動詞重複使用與跨情境
- 盡量在不同房間、不同情境重複使用高頻動詞（止める、出す、入る／入れる、掃除する、休む、片付ける、遊ぶ、干す、洗う、見る、つける、開ける、行く、上る／降りる、手を合わせる …），並在句子中也重複使用名詞。展開後的句子要顯示可點的 **動詞／名詞 chip**，連到其他出現同詞的物品／情境（每列先顯示 5 個、其餘 `+N` 展開；依房間輪流挑選）。
- 點 chip 跳到另一張卡後出現 `↩ 回到原本的句子`（多層堆疊 `xrefStack`），可連續回到原點；其他導覽動作會清空堆疊。

### 7.7 3D 互動
- 點短句（🎬／🔊／🐢／句子）**同時**播放語音與對應 3D 動畫。
- **選取物件 = 物件本體每個 mesh 的暖色（`#ffb347`）呼吸發光**（`scene.js` 迴圈中的 `cSel`，强度 0.34 + 0.34·pulse），搭配橘色選取標籤（CSS `.pin.sel`；多選提示用 `.pin.mark`）。**絕對不要再做地板黃圈／平躺圓環**（使用者明確說「用黃圈顯示怪怪的」）。每個 mesh 的材質是 clone 過的，且每幀依 `userData.base/baseE/baseEI` 還原，因此共享材質不會讓別的物品跟著亮。
- 樓層列：**全棟總覽／戶外(G)／B1／1F／2F／3F**，加上 `🔲 只看單層` / `🧱 疊層顯示` 切換；**預設只看單層**（`state.isolate=true`）。
- 房間被選時其他房間淡化（`dimT`/`dimCur`），並以一條**細線框** `outline`（`THREE.LineLoop`，貼地的房間邊界）標出範圍；這不是地板圓環，可保留。

### 7.8 空間單字卡
- `isRoomWord: true`：在該房間物品清單**最頂端**（`objsIn` 以排序保證），卡片與清單 chip 旁有 `空間` pill（`.badge.space`／`.space-pill`）。
- **不進入「找物品測驗」**（`nextQuestion` 過濾 `!o.isRoomWord`），題目永遠指向可點的 3D 物品。
- 選取空間卡 = 鏡頭飛到該房間總覽 ＋ 地板薄片柔和暖色脈動（`highlightRoom(rid)`，只作用在 `userData.flat` 的無物品薄 mesh）；播放短句時有 `animOn` 就演出，沒有就只重新聚焦房間。**不要在 3D 場景為每個房間放浮動標籤**。

### 7.9 其他
- 📋 複製：展開後的短句（含辞書形與另說）、單字卡、已展開的對話句都有；文字可自由反白，模糊中的文字不可選。
- 🏷 時間註記：每個物品卡、每個短句、每段對話都有 🏷；頂列 🏷（含數量）開全部清單、依語言篩選、點一筆直接跳過去（自動切語言＋只看該樓層）。
- **手機版（寬度 375–428）頂列不可重疊**：RWD 斷點在 `style.css`：1500／1100／860／680 px（680 以下隱藏 brand、縮小語言按鈕）。每次改 UI 都要用 `live-check.mjs` 與截圖確認。

### 7.10 🧩 三字一組（v26）
- 組別資料只放 `src/data/trios.js`；每組剛好 3 個同一場景的 3D 物品（不含空間卡），順序就是故事順序。新增物品時，請把它加進至少一組。
- `ph` 是各物品既有例句的索引（0 起算）。**不要把新句子插在舊句子中間**，否則索引會錯位；若在某物品尾端新增例句則不受影響。改動後確認每組三句仍連貫。
- 完成紀錄 `trios` 與 `learned` 一樣只在 `users/{uid}/apps/lang-scene-3d` 同步。

---

## 8. 介面行為速查（程式位置，皆在 `src/main.js`）

| 行為 | 函式／狀態 |
|---|---|
| 狀態 | `state { lang, floor, room, obj, tab, labels, showEn, showPhrase, phOv, gOpen, xrOpen, isolate, listenOnly, rate, quiz }`（`rate` 已不再使用；語速改由 `audio.getSpeed()` 決定，見 §5） |
| 全域語速 | 檔尾 `paintSpeed()` + `#speed-seg` click；`audio.js` `getSpeed / setSpeed` |
| 選物品／空間卡 | `selectObject(id, fly, quiet)`（空間卡走 `sc.setView + sc.highlightRoom`） |
| 樓層／房間 | `setFloor(f)`、`setRoom(id)`、`renderNav()` |
| 單字卡渲染 | `renderVocab0()`（短句、辞書形、另說、文法、crossref、📋、🙈 收合、🏷 都在這裡拼 HTML） |
| 播放動畫 | `act(o, i)`（用 `ph.animOn || o.id`） |
| 跨情境 | `xrefHtml / xrefGo / xrefBack`（`xrefStack`） |
| 對話 | `renderDialog0()`（`state.listenOnly` 控制模糊） |
| 測驗 | `renderQuiz / nextQuestion / answerQuiz`（範圍 room/all、模式 see/listen） |
| 時間註記／同步 | `bmSet/bmDel…`、`bmGo`、`renderSync`、`syncNow` |
| 3D | `scene.js`：`setView / focusObject / highlightRoom / clearSelection / mark / flash / setLabels`；動畫 `sc.anim.play(id, key)` |

---

## 9. Firebase 時間註記同步

- Firebase 專案：**`nh-study-sync`**（與「撿角日語」同專案）；Google 登入（`GoogleAuthProvider`，popup，失敗改 redirect）。設定檔：**`src/firebase_config.js`**（公開 web config：authDomain/projectId/storageBucket/appId… 屬於用戶端公開值；本手冊不重複貼出，也不要把任何私密金鑰或服務帳戶放進 repo）。Firebase app 名稱 `"lang-scene-3d"`（避免與其他 app 衝突）。
- **文件路徑只有這一個：`users/{uid}/apps/lang-scene-3d`**，內容 `{ marks, app: "lang-scene-3d", updatedAt }`。**絕對不可讀寫 `users/{uid}`（nh-study 本體）或 `users/{uid}/apps/ha3d`（人體結構）**。（程式只用 `m.doc(db, "users", user.uid, "apps", "lang-scene-3d")`。）
- 合併（`src/sync_merge.js`，與撿角日語相同邏輯）：每個 key 取 `updatedAt` 較新者；刪除用 **tombstone**（`{ deleted: true, updatedAt }`）一起同步；同一毫秒時刪除勝出。本機模型 `{ items, tomb }` ↔ 雲端 `marks` 用 `packMarks / applyMarks / mergeMarks / marksSig` 轉換。
- 同步流程（`src/sync.js`）：離線優先（localStorage 為主）；登入後 `runTransaction` 讀雲端→合併→寫回；`onSnapshot` 即時拉取其他裝置的變更；本機變更 debounce 1200 ms（`notifyLocalChange`）；回到前景／上線會重新同步。Firebase SDK 用 gstatic CDN（`12.4.0`）動態 import，載入失敗時註記仍留在本機。
- 未能在本 repo 驗證的：Firestore security rules 與 Authorized domains 設定在 Firebase Console（不在 repo 內）；請勿更動。若需要改規則，先問使用者。

---

## 10. 目前統計（2026-12-18，`node scripts/stats.mjs` 實測）

| 項目 | 數量 |
|---|---|
| 空間（rooms）／樓層 | 15 ／ G、B1、1F、2F、3F |
| 物品卡 | 95 = 3D 物品 82 + 空間卡 13 |
| 短句 | 199 = 3D 物品 172 + 空間卡 27（每句三語；日文每句都有 `dictText`） |
| 另說（alt） | ja 3、id 3、en 0 |
| 日文等級 | N5 34、N5+ 61（物品卡） |
| 對話 | 29 段／116 句（電梯 1 段，其餘每房 2 段） |
| 文法 | 199 筆（缺 0、孤兒 0） |
| 3D 動畫 key | 定義約 113 個（含 `bounce` 備援）；短句實際使用 112 個（101 個 3D 小人角色演出＋11 個純物件／存在描述） |
| MP3 | manifest 1435＝實體 1435（ja 612／id 413／en 410），缺或空 0；約 18 MB。id 413 檔（w95＋p199＋a3＋d116）皆為 Pocket TTS，ja／en 為 edge-tts |
| crossref（有連結的短句／動詞／名詞，linked／total） | ja：165/199、動詞 40/68、名詞 29/117；id：155/199、37/71、27/100；en：143/199、36/83、24/120 |
| 學習文字含漢字（ID/EN） | 0；Saya/Anda：0；3D 物品短句缺 anim：0 |
| 🧩 三字一組（v26，2027-01-01 實測） | 195 組；439 個 3D 物品全部至少屬於一組；空間 18、物品卡 523（3D 439＋空間卡 84）、短句 2094、MP3 manifest 11022，缺或空 0 |

---

## 11. 已知限制／待辦／注意事項

1. **README.md 過時**（仍寫 32 物品、408 MP3、簡版說明）。以本手冊為準，之後請更新 README。
2. 已展開的**對話氣泡沒有收合機制**（點一下只會展開；整體要用上方「只聽不看」切換）。短句有 `🙈 收合`。可考慮替對話加同樣的收合鈕。
3. 根目錄有大量 **preview／verify 截圖**：8 張已追蹤（`preview-dialogue-ja.png` `preview-kitchen-id.png` `preview-overview-ja.png` `preview-v2-*.png` `preview-v4-sync-*.png`），**10 張未追蹤**（`preview-v21-3f-fixed.png` `preview-v3-*.png` `preview-v5-*.png` `preview-v6-xref-back.png` `verify-no-yellow-ring.png` `verify-parking-word.png`）。建議整理到 `docs/screenshots/` 或加入 `.gitignore`；**驗證截圖不要進版控**。
4. **沒有自動化測試套件**；驗證靠 `scripts/stats.mjs`、`audit-own-word.mjs`、`xref-audit.mjs`、`scripts/verify/live-check.mjs` 與人工看截圖。
5. `scripts/apply-audit-fixes.mjs`、`scripts/add-room-words.mjs` 是一次性遷移腳本，只作為紀錄；勿重跑。
6. 版號與 commit 標題不完全一致（見 §1.1）。
7. crossref 名詞「有連結」的比例偏低（ja 名詞 29/117）是因為許多名詞只出現在單一物品；這不是 bug，但新增句子時多用已存在的名詞能增加連結。
8. 空間卡 `三階` 對應 `third_floor（三樓・書房）`；若使用者希望改成 `書斎`，需同步改 `categories.js` 的 name、空間卡文字與所有音檔。
9. 空間卡 `駐車場が空いています` 的英文刻意寫 `The parking lot has open spots.`（避免被誤讀成營業中）。
10. Firestore rules／Authorized domains 不在 repo；入口網站（thwang40/portal）的連結存在加密檔，未驗證（見 §1）。
11. 本手冊的 `scripts/verify/live-check.mjs` 需要本機 Chrome（`CHROME_PATH`，預設 `/usr/bin/google-chrome`）與 `playwright-core`；在 Codex 環境若路徑不同請自行調整。

---

## 12. 交接給 Codex 時的注意

- 先 `git log --oneline -5` 確認基準是 `8da975a`（或之後的 commit）；再跑 `node scripts/stats.mjs` 與 `npm run build` 確認一切正常。
- 只動被要求的範圍；每次先看第 7 節守則。
- 長時間的 TTS 請放背景，並檢查 `failed []`。
- 所有對外動作（push、發信、改 Firebase 規則）先取得使用者明確同意。
- 使用者看到的語言是繁體中文；回報請簡潔、附 commit 與驗證結果。

---

## 13. 交還（Handback）

### 13.1 Codex 交還時要記錄

1. 在下面 **CHANGELOG** 新增一筆：日期、做了什麼、commit 清單、新增／修改的檔案、**新規則或慣例**（若有）、最新統計（`node scripts/stats.mjs` 輸出）。
2. 新增的 MP3 數量與 HTTP 200 驗證結果；live 驗證狀態與截圖位置。
3. 未完成的事、遇到的問題、需要使用者決定的事。
4. 更新本手冊中受影響的段落（統計、版本表、守則）。

### 13.2 commit 前檢查清單

- [ ] `node scripts/stats.mjs`：MP3 缺／空 0、grammar 缺 0／孤兒 0、ID/EN 漢字 0、Saya/Anda 0、3D 短句缺 anim 0
- [ ] `node scripts/audit-own-word.mjs`：沒有「新的」漏本體單字提示
- [ ] 新句子：ます形＋辞書形＋讀音＋羅馬拼音齊全；grammar 純英文；crossref 詞庫已補
- [ ] 既有物品只在短句**尾端**附加，沒有重排
- [ ] `node scripts/manifest.mjs` 後 `audio-diff.mjs --delete` → `tts.py`；新檔都 > 1000 bytes
- [ ] `npm run build` 無錯誤；本機 `live-check.mjs` 全 PASS（桌面＋手機 375/390/428）
- [ ] 選取是物件本體發光，沒有地板圓環；手機頂列不重疊
- [ ] 沒有碰 Firestore `users/{uid}`、`apps/ha3d`；沒有放入任何私密金鑰
- [ ] `git add` 只加 `src scripts public HANDOFF.md` 等有意的檔案；驗證截圖不進版控
- [ ] commit 訊息 `vX.Y: …`；push 前確認使用者同意；push 後等 Actions success，再對正式站驗證（新 MP3 都回 200）
- [ ] CHANGELOG 已更新

### 13.3 CHANGELOG

| 日期 | 作者 | 內容 | commit |
|---|---|---|---|
| 2027-01-01 | Grok Bot | v26：**新增 🧩 三字一組 學習模式**（使用者：「設讓我每學習3個單語／這3個單語 前後有關聯 讓我容易記憶」）。頂層頁籤 `#view-tabs` 在 🗺️ 3D 學習 與 📅 學習紀錄 之間新增 `🧩 三字一組`（`data-view="trio"`），桌機與手機都點得到。資料在新檔 `src/data/trios.js`：195 組，每組 `{ id, cat, room, title, ids:[3 個物品 id，依前後順序], ph:[3 個例句索引] }`，`title` 是 zh-TW 主題名稱；同一場景／房間的物品依自然流程排序，小房間用同場景跨房間的組補齊；439 個 3D 物品全部至少屬於一組，空間卡不列入。各場景組數：home 65、restaurant 11、kurasushi 5、sukiya 6、ichiran 5、izakaya 5、yakiniku 5、famires 5、marugame 5、komeda 4、convenience 5、seven 6、indomaret 6、shopping 6、apparel 6、transit 6、airport 6、taxi 7、bus 6、shinkansen 7、carrental 6、hotel 6、ryokan 6。每組每個單字挑一句既有例句，三句依序讀成一段小故事（例：券売機の画面で行き先を選びます。→ ICカードを改札機にタッチします。→ 改札機を通って、ホームへ行きます。）；**沒有新增短句或 MP3**。介面在 `src/trios.js`：組別清單可依大分類篩選，顯示完成數與「▶ 從未完成的一組開始」；點一組會切到該場景，三個物品一起以青色發光標示（`sc.mark`），面板顯示 1 → 2 → 3 鏈。按「開始」後逐字進行：聚焦該物品、播單字音檔、顯示連結例句（先聽後看預設模糊，👁／🙈 收合，🔊 例句＋🎬 同時播音檔並演出該句 3D 動畫，與原本面板相同；日文另有 🔊辞），單字與例句都有 📋、🏷。三步之後是小測驗：先「聽發音，選出是哪一個單字」3 題，再「依照故事順序，依序點 1 → 2 → 3」（順序錯會提示）。完成後標記該組 ✅ 已完成，並把 3 個單字標成 ✅ 已學習（既有 `ST.learned`，因此出現在 📅 學習紀錄），提供「下一組」（優先同場景、再同大分類、再其他未完成組）。進度存在 `langscene.study` 的 `trios`，key `<語言>:<組id>`，依語言分開；`sync.js` 的 `EXTRA` 加入 `trios`，仍只同步 `users/{uid}/apps/lang-scene-3d`。學習中 `body.trio-on` 隱藏原本的單字面板與導覽，手機面板固定在底部。語言跟隨全域語言切換，語速跟隨全域語速。`live-check.mjs` 每個尺寸新增 10 項三字一組檢查（共 619 項）。截圖：`verify-trio-list-*.png`、`verify-trio-study-*.png`、`verify-trio-quiz-*.png`（未納入 git）。 | （本次 commit） |
| 2026-12-27 | Grok Bot | v25：**📅 學習紀錄點例句 🔊 同時在本畫面演出 3D 動畫**（使用者：「為何要製作 獨立一個動話按鈕? 參考原本方式／點擊播放同時就有動畫，再此畫面出現動畫」）。拿掉 v24 每句例句旁獨立的「▶ 動畫」鈕（含延伸練習裡的例句）。改成與原本 3D 面板相同：點例句的 🔊（`data-sl="pplay"`）或 🔊辞（`data-sl="pdict"`）播放該筆目前顯示語言的音檔，同時演出該句動畫。動畫不離開學習紀錄：新增浮動預覽窗 `#sl-preview`（標題顯示圖示＋單語＋第幾句，右上 ✕），把既有 `#scene` 畫布縮小移到預覽窗顯示區上方（z-index 32，學習紀錄 28、頂列 30），切到該物品的場景、開啟只看單層、選取並聚焦物品，再用原本的 `act(o, i)` 演出。預覽窗開啟期間暫停手機版的鏡頭偏移（`scene.js` `updateMobileOffset` 在 `body.sl-preview-open` 時不偏移）。位置：桌機預設左下（蓋在月曆上），若正在播放的句子落在左下就改放右下；手機固定在底部，高度約 40vh。預覽窗開著時再點另一句 🔊，預覽會切換到那一句的物品與動畫。✕ 關閉預覽，或離開學習紀錄（🗺️ 3D 學習、🎯 前往 3D）時自動關閉；畫布回到全螢幕，並還原原本的 3D 檢視（分類、樓層、房間、物品、只看單層、鏡頭位置；`scene.js` 新增 `snapCamera` 以停止殘留的飛行動畫，鏡頭精確回到原位）。單語列 🔊 仍只播音檔；對話播放原本就不會觸發動畫，維持不變。週檢視、單語＋圖示、每筆語言切換、延伸練習、先聽後看與 🙈 收合、🎯 前往 3D 都保留。沒有改動 localStorage 或 Firebase 路徑。`live-check.mjs` 改為確認沒有獨立動畫鈕，並檢查預覽窗在學習紀錄上開啟、✕ 關閉後畫布還原、離開學習紀錄後 3D 檢視還原（每個尺寸 +2，共 579 項）。截圖：`verify-studylog-preview-desktop.png`、`verify-studylog-preview-mobile.png`（未納入 git）。 | （本次 commit） |
| 2026-12-26 | Grok Bot | v24：**📅 學習紀錄改為每週檢視**，並讓例句註記一併秀出所屬單語（使用者：「一次選一周 點擊該日的當周」「儲存的是例句，但仍需要秀出單語」「秀出該例句的單語 並且讓我 語言可以切換，並且可延伸練習 該單語的其他例句」「該單語 需秀出 圖示 以及例句的動畫」）。右側由「選定日＋前兩天」改為點選日期所在的整週（週日～週六，7 天，週日→週六依序排列；沒有紀錄的日子只顯示精簡的一行「尚無紀錄」）；標題區間改為「12/20（日）～ 12/26（六）」與「本週 N 筆」；按鈕改為 ‹ 前一週／回到今天／後一週 ›；月曆把整週加上淡藍底，圖例改為「右側顯示的這一週」。每筆註記：上方顯示所屬**單語**列＝物品圖示（與 3D 單字清單相同的 emoji）＋「單語」標籤＋日文單語與讀音＋（顯示語言非日文時）該語言的單語＋🔊；例句註記在單語列下方顯示儲存的例句；單語／已學習註記只顯示單語列，不重複；對話註記顯示該對話出現的物品（d.objects）作為「對話單語」，並列出整段對話。每筆右上有 🇯🇵／🇮🇩／🇺🇸 顯示語言切換（預設＝註記當時的語言，只影響這一筆，與上方語言篩選 chips 分開，篩選仍依註記語言）。日文例句保留 ます形＋讀音＋辞書形（＋🔊辞）。「▸ 延伸練習」展開該單語的其他例句（例句註記排除已儲存的那一句；單語註記列出全部；對話列出各相關物品的例句），使用該筆目前的顯示語言。先聽後看：學習紀錄中的例句與對話文字預設模糊，點文字或 👁 顯示，顯示後可用 🙈 收合。每句例句（儲存的與延伸練習的）都有「▶ 動畫」：切回 3D、切到該筆顯示語言、選取物品並播放該句原本的 3D 動作。保留 🔊、🎯 前往 3D、✕ 刪除、語言／類型篩選、✅ 已學習。學習紀錄捲動時頂列改為較不透明，避免內容透出。沒有改動 localStorage 格式或 Firebase 路徑（仍只讀寫 users/{uid}/apps/lang-scene-3d）。live-check 改為檢查 7 天週區間，並每個尺寸新增 8 項（單語＋圖示、模糊／顯示／收合、語言切換、延伸練習、篩選不受影響、▶ 動畫）。截圖：verify-studylog-week-desktop.png、verify-studylog-week-practice.png、verify-studylog-week-mobile.png（未納入 git）。 | （本次 commit） |
| 2026-12-26 | Grok Bot | v23：新增頂層頁籤 **📅 學習紀錄**（使用者：「此網頁 製作另一個頁籤，紀錄每天 我學習的單語、例句時間註記／左側用行事曆月曆呈現，右側秀出三天學習的清單」）。頂列品牌右側新增 `🗺️ 3D 學習`／`📅 學習紀錄` 切換（`#view-tabs`），🏷 全部時間註記視窗底部也加了「📅 學習紀錄」按鈕；原本的 🏷 快速視窗維持不變。學習紀錄是覆蓋在 3D 上的全畫面深色檢視（`#studylog`，z-index 28，位於頂列下方），不會重建或重設 3D 場景；開啟時隱藏 #learned-count、#nav、#panel、#labels，回到 3D 後原狀保留。新檔 `src/studylog.js`。資料來源：🏷 時間註記 `langscene.marks`（單語 obj／例句 ph／對話 dlg），依 `t` 以 Asia/Taipei 換算成日期（與 bmTime 同一時鐘）與 HH:MM；✅ 已學習（`langscene.study` learned，本來就存有 `t`）可用「✅ 已學習」勾選一併顯示，預設不顯示。沒有改動任何 localStorage 格式或 Firebase 路徑（仍只讀寫 users/{uid}/apps/lang-scene-3d）。左側：日～六 7 欄月曆、‹ › 換月、今天、今天金色外框、選定日期藍色、三天區間（選定日＋前兩天）淡藍底、有紀錄的日子顯示綠色「N 筆」、下方本月學習摘要（學習天數、單語數、例句數，有對話／已學習時另列）。右側：以選定日為基準的三天（新→舊，標今天／昨天），‹ 前三天／回到今天／後三天 ›／🗺️ 回 3D；每筆顯示 HH:MM、類型徽章（單語／例句／對話／已學習）、語言、大分類與房間、原文（日文附讀音，例句附辞書形）、🔊（用目前語速；日文例句另有辞書形 🔊辞；對話播放整段）、🎯 前往 3D（切回 3D 並飛到該物品／對話）、✕ 刪除（同步更新月曆與雲端）。可依語言（全部／日文／印尼文／英文）與類型（全部／單語／例句）篩選。桌面 ≥900px 左右兩欄（左 400px 固定），手機上下排列。`live-check.mjs` 每個尺寸新增 10 項學習紀錄檢查（共 +40）。截圖：`verify-studylog-desktop.png`、`verify-studylog-mobile.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v22：新增第六個大分類 **🏨 飯店・住宿（hotel）**，含子場景 **🏨 商務飯店（hotel）** 與 **♨️ 溫泉旅館（ryokan）**（使用者：「做 🏨 飯店・住宿」），沿用 v16 的通用子場景切換列 `#rtypes`，現為 hotel,ryokan；選單中原本沒有飯店的「即將推出」項目，未需移除。商務飯店：新模型 `src/models/hotel.js`，深藍底「HOTEL ホテル FRONT DESK」招牌放在後牆上方（朝 +z，總覽由左至右，偏左避免擋鏡頭），開放式屋頂剖面；3 分區 ht_lobby 大廳・櫃檯區（フロント、ルームキー、荷物預かり、エレベーター）、ht_room 客房區（ベッド、Wi-Fi、金庫、アメニティ）、ht_facility 設施・早餐區（朝食会場、製氷機、コインランドリー、チェックアウト）；12 個 3D 物品＋3 張空間卡＝15。溫泉旅館：新模型 `src/models/ryokan.js`，木樑、榻榻米、紙燈籠，「温泉旅館 ONSEN RYOKAN」招牌放在後牆上方（朝 +z，由左至右）；開放式屋頂只留後側與外側樑，前方不放橫樑以免擋住總覽；3 分區 rk_dining 玄關・用餐區（スリッパ、懐石料理、牛乳、日本庭園）、rk_room 和室區（布団、お茶セット、浴衣、障子）、rk_onsen 溫泉・浴場區（露天風呂、桶、バスタオル、脱衣所）；12 個 3D 物品＋3 張空間卡＝15。`categories.js` 以 parent: "hotel" 登錄 ryokan，`scene.js` 登錄兩個 builder，手機總覽拉遠 1.45 倍也套用到 hotel／ryokan。合計新增 30 個單字、120 句短句、4 段情境對話（hotel_checkin_1、hotel_checkout_1、ryokan_arrive_1、ryokan_onsen_1）、642 個新 MP3（ja 294／id 174／en 174）。注意：`audit-own-word.mjs` 以非英文字母切詞，印尼文單字若含連字號（Wi-Fi、check-out）會比對失敗，因此 ht_wifi 的印尼文單字寫作 wifi、ht_checkout 寫作 checkout。`live-check.mjs` 新增飯店・住宿檢查：大分類列出 🏨 飯店・住宿、切換列 hotel,ryokan、兩個場景已學習 /15、3 分區、標籤隔離（ht_／rk_）、手機膠囊、再選 飯店・住宿 留在 ryokan、從 ryokan 跳到 ht_room，切回 家裡 時確認 hotel／ryokan 場景已隱藏。最新統計（`node scripts/stats.mjs`）：objects 523（3D 439＋空間卡 84）；phrases 2094（3D 1758＋空間卡 336），dictText 2094；dialogues 84 段／357 句；grammar 2094（缺 0、孤兒 0）；manifest 11022；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-hotel-overview.png`、`verify-ryokan-overview.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v21：🚆 交通 第二批，新增子場景 **🚅 新幹線・車廂（shinkansen）** 與 **🚗 租車・加油站（carrental）**（使用者：「A,B,C,D都做」的第二批），`#rtypes` 現為 transit,airport,taxi,bus,shinkansen,carrental。新幹線：新模型 `src/models/shinkansen.js`，白藍「SHINKANSEN 新幹線 のぞみ」招牌放在後牆上方（朝 +z，總覽由左至右）、後方月台另一側軌道；東海道新幹線 N700S 白＋藍車身，流線型車頭朝 -x，開放式車頂剖面＋近側低側裙，近側（+z）月台邊緣有黃色點字磚與排隊線；車內有藍色指定席、放下的テーブル（駅弁＋飲料）、頭頂荷物棚、特大荷物スペース、窗邊カーテン與コンセント、上方電光掲示板、デッキ、車内販売推車、トイレ；3 分區 sk_board 月台・乘車口區（乗車口、特急券、デッキ、電光掲示板）、sk_seat 指定席・座位區（指定席、テーブル、カーテン、コンセント）、sk_luggage 行李・車內販售區（荷物棚、特大荷物スペース、車内販売、トイレ）；12 個 3D 物品＋3 張空間卡＝15。租車・加油站：新模型 `src/models/carrental.js`，白底「RENT-A-CAR & GAS レンタカー・給油」招牌放在後牆上方（朝 +z，由左至右）；左側開放式租車營業所（受付カウンター＋店員、櫃檯上的運転免許証＋翻訳文、車の鍵、保険・点検表），前方停車格停白色小型レンタカー（開放式車頂剖面、近側駕駛門打開、右駕方向盤、カーナビ、ETCカード），出口旁満タン返し告示牌；右側紅／橘セルフ給油雨棚、給油機、紅／黃／綠三色給油ノズル、精算機、洗車機＋輪胎充氣機＋分類垃圾桶；3 分區 cr_office 櫃檯・手續區（受付カウンター、運転免許証、車の鍵、保険）、cr_car 租賃車・出發區（レンタカー、カーナビ、ETCカード、満タン返し）、cr_gas 加油・洗車區（給油機、給油ノズル、精算機、洗車機）；12 個 3D 物品＋3 張空間卡＝15。`categories.js` 以 parent: "transit" 登錄，`scene.js` 登錄兩個 builder，手機總覽拉遠 1.45 倍也套用到 shinkansen／carrental。合計新增 30 個單字、120 句短句、4 段情境對話（shinkansen_seat_1、shinkansen_ride_1、carrental_pickup_1、carrental_gas_1）、639 個新 MP3（ja 293／id 173／en 173）。`live-check.mjs` 改為切換列 transit,airport,taxi,bus,shinkansen,carrental、六個場景已學習 /15、標籤隔離（sk_／cr_）、手機膠囊、再選 交通 留在 carrental、從 carrental 跳到 tr_platform，切回 家裡 時確認 shinkansen／carrental 場景已隱藏。最新統計（`node scripts/stats.mjs`）：objects 493（3D 415＋空間卡 78）；phrases 1974（3D 1662＋空間卡 312），dictText 1974；dialogues 80 段／333 句；grammar 1974（缺 0、孤兒 0）；manifest 10380；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-shinkansen-overview.png`、`verify-carrental-overview.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v20：🚆 交通 第一批，新增子場景 **🚕 計程車・叫車（taxi）** 與 **🚌 公車・巴士站（bus）**（使用者：「A,B,C,D都做」的第一批），`#rtypes` 現為 transit,airport,taxi,bus。計程車：新模型 `src/models/taxi.js`，黃色「TAXI のりば PICKUP」招牌放在後牆上方（朝 +z，總覽由左至右）、後方街屋、柏油車道＋招呼站黃框＋人行道；黑／黃開放式車頂剖面計程車（車頂發光 TAXI 燈、左後自動門打開、白色後部座席、運転席與司機、料金メーター、カーナビ、後座前方決済端末、打開的トランク＋行李箱），人行道上有タクシー乗り場立牌、配車アプリ手機＋PICKUP 接送點牌、ベンチ；3 分區 tx_stand 招呼站・叫車區（タクシー、タクシー乗り場、配車アプリ、ベンチ）、tx_cabin 上車・座位區（自動ドア、後部座席、運転席、トランク）、tx_pay 車資・付款區（料金メーター、カーナビ、決済端末、領収書）；12 個 3D 物品＋3 張空間卡＝15。公車：新模型 `src/models/bus.js`，藍白「BUS STOP バス停」招牌放在後牆上方（朝 +z，由左至右）、玻璃頂候車亭（路線図）、時刻表、ベンチ、バス停站牌；低底盤市區公車停在路邊，開放式車頂＋近側不裝窗玻璃的剖面，前後門打開，車內有運転席、整理券、ICカードリーダー、運賃箱、運賃表、降車ボタン、つり革、優先席；3 分區 bs_stop 公車站・候車區（バス、バス停、時刻表、ベンチ）、bs_board 上車・整理券區（運転席、整理券、ICカードリーダー、運賃箱）、bs_ride 車內・下車區（運賃表、降車ボタン、つり革、優先席）；12 個 3D 物品＋3 張空間卡＝15。`categories.js` 以 parent: "transit" 登錄，`scene.js` 登錄兩個 builder，手機總覽拉遠 1.45 倍也套用到 taxi／bus。合計新增 30 個單字、120 句短句、4 段情境對話（taxi_stand_1、taxi_pay_1、bus_stop_1、bus_ride_1）、627 個新 MP3（ja 289／id 169／en 169）。`live-check.mjs` 改為切換列 transit,airport,taxi,bus、四個場景已學習 /15、標籤隔離（tx_／bs_）、手機膠囊、再選 交通 留在 bus、從 bus 跳到 tr_platform，切回 家裡 時確認 taxi／bus 場景已隱藏。最新統計（`node scripts/stats.mjs`）：objects 463（3D 391＋空間卡 72）；phrases 1854（3D 1566＋空間卡 288），dictText 1854；dialogues 76 段／310 句；grammar 1854（缺 0、孤兒 0）；manifest 9741；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-taxi-overview.png`、`verify-bus-overview.png`（未納入 git）。下一批：🚅 新幹線・車廂＋🚗 租車・加油站。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v19：新增第五個大分類 **🚆 交通（transit）**，含子場景 **🚆 JR／地鐵車站（transit）** 與 **✈️ 機場報到登機（airport）**，沿用 v16 的通用子場景切換列 `#rtypes`，並移除大分類選單中的「🚉 車站（即將推出）」。JR／地鐵車站：新模型 `src/models/station.js`，綠白 JR 站名看板「JR 東京駅 Tōkyō TOKYO STATION」放在後牆上方（朝 +z，總覽由左至右），開放式屋頂（柱子＋玻璃雨棚）、大廳＋月台＋軌道；3 分區 tr_ticket 售票・剪票口區（券売機、ICカード、改札機、駅員室）、tr_hall 大廳・指示區（コインロッカー、発車案内、のりかえ案内、ベンチ）、tr_platform 月台・電車區（点字ブロック、ホームドア、電車（山手線風銀色＋綠帶，車門打開可見車內）、優先席）；12 個 3D 物品＋3 張空間卡＝15。機場：新模型 `src/models/airport.js`，深藍「INTERNATIONAL TERMINAL 出発・到着」招牌放在後牆上方（朝 +z，由左至右），玻璃帷幕航廈；3 分區 ar_checkin 報到・行李託運區（チェックインカウンター、手荷物カウンター、搭乗券、パスポート）、ar_security 安檢・出境審查區（保安検査、出国審査、案内所、空港バス）、ar_arrival 登機門・入境領行李區（搭乗口、待合席、手荷物受取、税関）；12 個 3D 物品＋3 張空間卡＝15。`categories.js` 登錄 parent: "transit"，`scene.js` 登錄兩個 builder，手機總覽拉遠 1.45 倍也套用到 transit／airport。合計新增 30 個單字、120 句短句、4 段情境對話、621 個新 MP3。`live-check.mjs` 新增大分類 交通、切換列 transit,airport、兩個場景已學習 /15、標籤隔離（tr_／ar_）、手機膠囊、再選 交通 留在 airport、從 airport 跳到 tr_platform、從交通跳到松本清等檢查，切回 家裡 時也確認 transit／airport 場景已隱藏。最新統計（`node scripts/stats.mjs`）：objects 433（3D 367＋空間卡 66）；phrases 1734（3D 1470＋空間卡 264），dictText 1734；dialogues 72 段／291 句；grammar 1734（缺 0、孤兒 0）；manifest 9114；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-station-overview.png`、`verify-airport-overview.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v18：新增第四個大分類 **🛍️ 藥妝・購物（shopping）**，含子店型 **💊 松本清藥妝（shopping）** 與 **👕 UNIQLO 服飾（apparel）**，沿用 v16 的通用店型切換列 `#rtypes`。松本清：新模型 `src/models/matsukiyo.js`，黃色招牌マツモトキヨシ；3 分區 mk_medicine 醫藥・保健品區（薬カウンター、風邪薬、目薬、ビタミン）、mk_beauty 美妝・日用品區（化粧品、パック、日焼け止め、買い物かご）、mk_taxfree 免稅結帳區（免税レジ、パスポート、免税袋、クーポン）；12 個 3D 物品＋3 張空間卡＝15。UNIQLO：新模型 `src/models/apparel.js`，紅白 UNIQLO 招牌；3 分區 ap_display 展示・選購區（マネキン、ハンガーラック、サイズ棚、値札）、ap_fitting 試穿・修改區（試着室、姿見、裾上げ、試着ベンチ）、ap_checkout 自助結帳・免稅區（セルフレジ、クレジットカード、レシート、紙袋）；12 個 3D 物品＋3 張空間卡＝15。`categories.js` 登錄 parent: "shopping"，`scene.js` 登錄兩個 builder，手機總覽拉遠 1.45 倍也套用到 shopping／apparel。合計新增 30 個單字、120 句短句、4 段情境對話、618 個新 MP3。`live-check.mjs` 新增大分類 shopping、店型列 shopping,apparel、兩店已學習 /15、標籤隔離（mk_／ap_）、手機膠囊、再選 藥妝・購物 留在 apparel、跳轉自動切店等檢查，切回 家裡 時也確認 shopping／apparel 場景已隱藏。最新統計（`node scripts/stats.mjs`）：objects 403（3D 343＋空間卡 60）；phrases 1614（3D 1374＋空間卡 240），dictText 1614；dialogues 68 段／274 句；grammar 1614（缺 0、孤兒 0）；manifest 8493；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-matsukiyo-overview.png`、`verify-matsukiyo-closeup.png`、`verify-apparel-overview.png`、`verify-apparel-closeup.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v17：🏪 超商・超市 第二批，新增 **🏪 Indomaret（indomaret，印尼國民超商）**。新模型 `src/models/indomaret.js`（沿用 lawson.js 的共用外殼 `buildShell`）：白牆＋藍底「Indomaret」招牌、上下黃・紅條與藍・黃・紅三色帶（招牌不旋轉，總覽由左至右）、明亮白色淺色磁磚、正面玻璃自動門＋Selamat Datang 迎賓墊。3 分區 indo_entry 入口・ATM・咖啡區（プロモ看板 papan promo、ポイントコーヒー Point Coffee 吧台含義式咖啡機與冰咖啡杯、ATM、ガロン水 藍色 19L 水桶架）、indo_aisle 貨架・冷飲區（インスタント麺、スナック菓子、冷たい飲み物玻璃門冷藏櫃、パン棚）、indo_checkout 結帳・QRIS・儲值區（レジ、QRIS 立牌、チャージ端末 isi pulsa、エコバッグ tas belanja）；12 個 3D 物品＋3 張空間卡＝15。`categories.js` 登錄 parent: "convenience"，`scene.js` 登錄 builder 並把手機總覽拉遠套用到 indomaret。新增 15 個單字、60 句短句、2 段情境對話（QRIS 付款・購物袋・儲值手機；Point Coffee 點冰咖啡・泡麵與冰茶・買水桶）、309 個新 MP3。UI 修正：`src/main.js` 新增 `placeLearnedCount()`，用 ResizeObserver＋resize／orientationchange 把 `#learned-count` 的 top 設為 `.topbar` 下緣 +8px，`#interior-fab` 放在計數下方，頂列換行成兩排時不再蓋住左上角已學習計數。`live-check.mjs`：店型列預期 convenience,seven,indomaret，新增 indomaret 檢查（已學習 /15、標籤隔離、手機膠囊），並在 1024／1440px 檢查計數在頂列下方。最新統計（`node scripts/stats.mjs`）：objects 373（3D 319＋空間卡 54）；phrases 1494（3D 1278＋空間卡 216），dictText 1494；dialogues 64 段／258 句；grammar 1494（缺 0、孤兒 0）；manifest 7875；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-indomaret-overview.png`（1024px）、`verify-indomaret-closeup.png`、`verify-lawson-overview.png`（1024px）、`verify-indomaret-overview-1440.png`（未納入 git）。 | （本次 commit） |
| 2026-12-13 | Grok Bot | v1 → v6.3：見 §1.1 版本歷史 | `9a5eae4` … `8da975a` |
| 2026-12-14 | Grok Bot | 撰寫本交接手冊；新增 `scripts/stats.mjs`、`scripts/audio-diff.mjs`、`scripts/verify/live-check.mjs`（**尚未 commit，待使用者審閱**） | （未 commit） |
| 2026-12-15 | Grok Bot | 三語對照小卡（JP／ID／EN）的單字預設模糊，新增 `👁 顯示單字`／`🙈 收合` 按鈕，點卡片仍只播放發音，切換物品後回到模糊；ベンチ 新增第 3 句 `あそこに長いベンチがあります。`／`あそこに長いベンチがある。`／`Ada bangku panjang di sana.`／`There is a long bench over there.`（動畫 `sparkle`，位置為清單第 3 句 = index 2），新增 4 個 MP3（`ja/p_bench_2`、`ja/x_bench_2`、`id/p_bench_2`、`en/p_bench_2`）。統計：短句 198、文法 198、MP3 1431 | 見 git log（本次 commit） |
| 2026-12-16 | Grok Bot | 印尼語 412 個 MP3 全部由 edge-tts 改為 Pocket TTS Indonesian（4 個音色輪流：單字／短句／另說依 manifest 順序輪流，對話每位說話者固定音色、A≠B，偶數序號對話用音色1/2、奇數用音色3/4）；新增 `scripts/id-voice-map.mjs`、`id-voice-map.json`、`pt-id-jobs.json`、`pt_id_tts.py`、`id_norm.py`、`scripts/voices/`，`tts.py` 改為 id 轉交 Pocket TTS。新增全域語速 0.7×／0.85×／1×（面板分頁列下方，所有語言、所有正常 🔊 播放，存 localStorage）；🐢 慢速改為固定 0.7×，移除對話頁 0.75× 切換。統計：MP3 1431、缺或空 0 | 見 git log（本次 commit） |
| 2026-12-18 | Grok Bot | 雨傘（`umbrella`）新增第 3 句（index 2）：`傘を閉じてください。`／`傘を閉じる。`／`Tolong tutup payungnya.`／`Please close your umbrella.`（含文法 `umbrella.2`、`crossref.js` 補動詞 `閉じる`、4 個新 MP3：`ja/p_umbrella_2`、`ja/x_umbrella_2`、`id/p_umbrella_2`、`en/p_umbrella_2`）。新增可重用低面數 3D 小人角色 `src/models/actor.js` 並實作三段雨傘真實情境動畫：`take_umbrella`（走去傘筒抽收合的傘拿著走）、`open_umbrella`（舉起撐開＋下雨）、`close_umbrella`（收傘放回傘筒）。統計：短句 199、文法 199、MP3 1435（缺或空 0） | 見 git log（本次 commit） |
| 2026-12-18 | Grok Bot | 全站 3D 小人角色升級：擴充 `src/models/actor.js`（新增 `setRun`、`setSit`、`setLie`、`setReach`、`setBothReach`、`setScrub`、`setSweep`、`setPray`、`setCrouch`、`setClimb` 與 `isActor` 標記），並在 `src/animations.js` 加入 `floorAt`／`wrapActor`／`ACTOR_SPECS` 與 `clean_altar`（將 `altar_table.1`、`incense_burner.1` 從 `sparkle` 改為 `clean_altar`，不動任何文字與 MP3）。全站共 101 個「人會做的動作」動畫全面改由 3D 小人演出（含取代舊版浮腳與安全帽半透明剪影），保留 11 個純物件／存在動畫（`sparkle`、`bounce`、`wiggle`、`clock_tick`、`flower_bloom`、`tree_sway`、`plant_grow`、`dry_clothes`、`gate_stuck`、`tp_roll`、`toilet_lid`）。82 物品／172 短句全自動壓力測試 0 errors、8 張跨樓層截圖驗證通過 | 見 git log（本次 commit） |
| 2026-12-18 | Grok Bot | 全站單詞例句擴充至 4 句（動作連貫情境）：將 93 個不足 4 句的單詞全數補滿至 4 句（90 個 2→4、3 個 3→4：`bench`／`umbrella`／`room_parking`；`garage` 維持 4、`car` 維持 6），共新增 183 句連貫生活例句、183 則英文文法說明（全站 95 單詞、382 短句、382 文法、0 缺漏）、26 個新的 3D 小人連貫動作（`close_fridge`、`fridge_take`、`tv_off`、`stove_off`、`ac_off`、`fan_off`、`make_bed`、`sit_stand`、`wipe_clean`、`put_away`、`dry_umbrella`、`turn_off_tap`、`check_look`、`close_cabinet`、`close_box`、`close_suitcase`、`close_toolbox`、`close_mailbox`、`park_bike`、`lock_door`、`dryer_off`、`dehumid_off`、`projector_off`、`freezer_close`、`heater_off`、`flashlight_off`），並生成 732 個新三語 MP3（549 個 edge-tts 日／英 + 183 個 Pocket TTS 印尼文，全站共 2,167 個 MP3、0 缺漏／0 空檔；已刪除 ID JSON sidecar）。通過 `stats.mjs`、`npm run build` 與 Playwright 跨樓層連貫動畫驗證 0 errors | 見 git log（本次 commit） |
| 2026-12-18 | Grok Bot | 新增 24 個高頻家裡 3D 物品（廚房 7：`microwave`／`rice_cooker`／`kettle`／`bowl`／`chopsticks`／`knife`／`cutting_board`；客廳 5：`remote`／`trash_can`／`tissue_box`／`rug`／`outlet`；浴室 4：`hair_dryer`／`shampoo`／`soap`／`scale`；主臥 4：`blanket`／`alarm_clock`／`smartphone`／`glasses`；儲藏室 3：`mop`／`rag`／`scissors`；玄關 1：`doorbell`）。每個物品皆配齊 3D 模型、4 句動作連貫三語例句、英文文法說明、18 個新的 3D 小人專用動作與三語音檔（新增 96 句、456 個 MP3：336 edge-tts 日／英 + 120 Pocket TTS 印尼文）。全站累計 119 單詞（106 3D＋13 空間卡）、478 句、478 文法、2,623 MP3（0 缺漏／0 空檔）；通過 `stats.mjs`、`npm run build`、Playwright 24 物品／96 句測試與 6 房間截圖驗證 | 見 git log（本次 commit） |
| 2026-12-19 | Grok Bot | 社區延伸「路上」與「鄰居」：在戶外（G）新增 `street`（路上／通り）與 `neighbors`（鄰居／近所）兩個區域（`只看單層` 切至室內樓層時自動隱藏），無縫延伸出雙線柏油路、人行道、十字路口、轉角超商，以及左／右／對面三棟不同色系的鄰居住家。新增 18 個單詞（16 個 3D 物品＋`room_street`／`room_neighbors` 空間卡）、72 句動作連貫例句、72 則文法、3 段社區與問路對話（14 句）、16 個新 3D 小人動畫（含 `createActor` 支援多色上衣的雙人鄰居互動與搖尾柴犬）、384 個新 MP3（280 edge-tts 日／英 + 104 Pocket TTS 印尼文）。全站累計 17 空間、137 單詞（122 3D＋15 空間卡）、550 句、550 文法、32 對話（130 句）、3,007 MP3（0 缺漏／0 空檔）；通過 `stats.mjs`、`npm run build`、Playwright 全套測試與 4 張社區實景驗證 | 見 git log（本次 commit） |
| 2026-12-19 | Grok Bot | 新增完整四向十字路口（交差点）：南北雙線支道 x[16,21] 貫穿東西主幹道，向北延伸至 z=-8、向南延伸至 z=34，形成清楚的「＋」字路口；切開原本覆蓋北端的前側／對側人行道，沿支道兩側補人行道與路緣，路口四角做圓角人行道；`right_neighbor` 由 x=18.8 移到 x=27.6，落在東北街廓、不與支道重疊。`intersection` 重建：四面白色斑馬線＋各入口停止線、四向黃色中央虛線、四個「直行＋轉彎」平面車道箭頭（單一 ShapeGeometry）、四角黃色導盲磚、兩支橫桿車輛號誌＋行人號誌、西南角藍／綠路名牌（さくら通り／みどり通り）。鏡頭：點 `intersection` 拉遠框住整個十字路口；全棟總覽、戶外、路上、鄰居視角拉遠並右移，讓十字路口與右邊鄰居完整可見。未改任何單字文字與 MP3。統計：17 空間、137 單詞、550 句、550 文法、32 對話、3,007 MP3（0 缺漏）；B1/1F/2F/3F 只看單層仍隱藏路上／鄰居；build 0 errors | 見 git log（本次 commit） |
| 2026-12-19 | Grok Bot | 修正「轉視角會 lag」：(1) 陰影貼圖改為手動更新（`shadowMap.autoUpdate = false`），只在樓層／只看單層可見度改變、動畫播放中與動畫結束後一幀重算，轉視角時不再每幀重畫 2048² 陰影（全棟總覽 1,605 個投影 mesh）；(2) 全棟總覽只顯示戶外（G：前院、車庫、路上、鄰居）的 27 個標籤，室內標籤等選樓層／房間才顯示；在總覽直接點選室內物品時仍會顯示該物品的標籤；(3) 標籤只在相機、尺寸、篩選或可見度改變時重新投影，隱藏標籤不投影，位置改用 `translate3d` 且只在值改變時寫 DOM，縮小標籤陰影並加 `will-change`／`contain`；(4) 沒有選取／標記／閃爍／變暗動畫時跳過每幀對全部 mesh 的材質更新；(5) hover 射線偵測改為每個 animation frame 最多一次（拖曳中原本就略過）；(6) 關閉不需要的 `preserveDrawingBuffer`。單字、例句、MP3 不變。統計：17 空間、137 單詞、550 句、32 對話、3,007 MP3（0 缺漏） | 見 git log（本次 commit） |
| 2026-12-19 | Grok Bot | 新增 8 類街區建築（「街區・店家」`town` 分頁，位於戶外 G、只看單層切至室內時自動隱藏）：於十字路口周邊延伸道路與街廓，新增 11 棟低面數 3D 建築與 1 張空間卡（`room_town`、`supermarket`、`cafe`、`bakery`、`clinic`、`pharmacy`、`station`、`park`、`post_office`、`bank_atm`、`laundry`、`hair_salon`），零重疊配置於東南角公園、主幹道兩側與南北支道。`supermarket` 支援依語言動態切換 3D 看板與屋簷色帶（JA `LAWSON`／`ローソン`、ID `Indomaret`、EN `SUPERMARKET`）。補齊 48 句動作連貫例句、48 則英文文法、3 段街區情境對話（12 句）、15 個專屬 3D 小人動畫與 264 個三語新 MP3（192 edge-tts 日／英 + 72 Pocket TTS 印尼文，0 舊檔異動、已清 sidecar JSON）。維持按需陰影更新與全棟總覽戶外標籤精簡。統計：18 空間、149 單詞（133 3D＋16 空間卡）、598 句、598 文法、35 對話（142 句）、3,271 MP3（0 缺漏／0 空檔）；`npm run build` 0 errors | 見 git log（本次 commit） |
| 2026-12-19 | Grok Bot | 新增 29 個街區室內與設施 3D 單字＋自動開屋頂透視（LAWSON／Indomaret 6：`shopping_basket`/`cash_register`/`bento`/`onigiri`/`drink_cooler`/`receipt`；咖啡廳／麵包店 5：`coffee`/`menu`/`cafe_counter`/`bread`/`cake`；診所／藥局 5：`doctor`/`thermometer`/`reception_desk`/`medicine`/`mask`；車站 5：`ticket_machine`/`ticket_gate`/`platform`/`train`/`train_ticket`；公園 3：`slide`/`swing`/`fountain`；郵局／銀行 5：`postbox`/`parcel`/`envelope`/`atm`/`cash`）。8 棟封閉建築改為樓板＋外牆＋獨立 `userData.roofGroup`（正面招牌如動態 LAWSON／Indomaret 維持可見）；`src/data/vocab.js` 匯出 `TOWN_HOST`，`src/scene.js` 新增 `setOpenBuilding` 於選取室內物品時自動掀開該棟屋頂並俯視框景、回全棟總覽自動蓋回屋頂；全棟總覽僅顯示頂層戶外建築標籤，不堆疊 29 個室內小標籤。補齊 116 句動作連貫例句、116 則英文文法、`crossref.js` 詞庫、15 個新 3D 小人動畫與 551 個新三語 MP3（406 edge-tts 日／英 + 145 Pocket TTS 印尼文，0 舊檔異動、已清 sidecar JSON）。統計：18 空間、178 單詞（162 3D＋16 空間卡）、714 句、714 文法、35 對話（142 句）、3,822 MP3（0 缺漏／0 空檔）；`npm run build` 0 errors | 見 git log（本次 commit） |
| 2026-12-19 | Grok Bot | 新增「進入室內／看外觀」切換鈕：8 棟有室內的街區建築（supermarket／cafe／bakery／clinic／pharmacy／station／post_office／bank_atm）本身或其室內物品被選取時，右側單字卡的播放／慢速按鈕旁會出現 🚪 進入室內（屋頂關閉時）或 🏠 看外觀（屋頂打開時），3D 畫面左上也同步顯示同一顆浮動按鈕（手機放在頂列下方、不擋樓層列）。按 🚪 進入室內 會呼叫 sc.enterBuilding(bid) 打開該棟屋頂、顯示室內物品標籤並飛到室內俯視 3/4 視角；按 🏠 看外觀 會呼叫 sc.exitBuilding(bid) 蓋回屋頂並飛回正面外觀。從列表點室內物品仍會自動開屋頂，且該物品卡也會顯示 🏠 看外觀。公園與露天的溜滑梯等不顯示此鈕。未改單字、例句與 MP3；維持 shadowMap.autoUpdate = false、全棟總覽與只看單層行為。統計不變：18 空間、178 單詞、714 句、35 對話、3,822 MP3（0 缺漏） | 見 git log（本次 commit） |
| 2026-12-20 | Grok Bot | 修正 iPhone 3D 畫面被下半部面板與樓層導覽擋住大半的問題（僅 ≤860px 手機版，桌機不變）：(1) 樓層／房間導覽 #nav 從置中、會折成 3～4 行的高方塊（B1 時高 154px）改為貼齊底部面板正上方的全寬精簡列，#floors 與 #rooms 各自單行、可左右滑動（nowrap + overflow-x:auto、隱藏捲軸），房間按鈕隱藏第二行 <small>，總高降為 63px（兩行）或更矮（沒有房間列時）；(2) 手機底部面板一般高度由 52vh 降為 40vh，點面板頂端抓把會循環「收合(58px) → 一般(40vh) → 展開(72vh) → 收合」，選取物品／樓層／時間註記跳轉時回到一般高度（移除 panel-min 與 panel-max）。390×844、B1 投影機畫面：頂列與導覽列之間不被遮擋的 3D 高度由 156px（18.5%）提升到一般模式 356px（42.2%）、收合時 636px（75.4%）；375×812 一般 41.5%／收合 74.4%；428×926 一般 43.8%／收合 77.5%；0 橫向溢出、0 console 錯誤；1440×900 桌機版面量測與修改前完全相同。未改單字、例句與 MP3。統計不變：18 空間、178 單詞、714 句、35 對話、3,822 MP3 | 見 git log（本次 commit） |
| 2026-12-20 | Grok Bot | 再次改善 iPhone 3D 可視範圍（僅 ≤860px 手機版，桌機不變）：(1) 鏡頭：scene.js 新增 updateMobileOffset()，每幀依 .topbar 底部與 #panel 頂端（導覽展開時取其頂端）計算未遮擋 3D 區域的中心，手機用 camera.setViewOffset(w, h, 0, shiftY, w, h)（shiftY = 畫面高/2 − 可視中心，正值讓畫面內容上移）並 labelVer++；桌機 clearViewOffset()。點擊 raycast 與 2D 標籤投影都跟著偏移，點 ぬいぐるみ 中心可正確選取。(2) 樓層／房間導覽 #nav 在手機預設收成左下角小膠囊（例如 🏠 2F・小朋友房間 ▾，高 30px），點膠囊展開兩行橫向滑動列（左側 ✕ 可關閉），選房間、選全棟總覽或點導覽以外的地方會自動收回。(3) 手機底部面板一般高度由 40vh 改為 34dvh（vh 後備），收合高度改 76px 以容納抓把上的提示小標「▾ 收合」／「▴ 展開」。390×844、2F 小朋友房間 ぬいぐるみ：一般模式未遮擋 3D 高度 433px（51.3%），小熊中心在 y=322（可視區中心 322），完整露出；導覽展開時 47.5%；面板收合時 644px（76.3%），小熊中心 y=427（中心 428）。0 橫向溢出、0 console 錯誤；1440×900 桌機 view offset 未啟用、導覽位置不變。未改單字、例句與 MP3。統計不變：18 空間、178 單詞、714 句、35 對話、3,822 MP3 | 見 git log（本次 commit） |
| 2026-12-23 | Grok Bot | 新增兩個依語言分開記錄的學習功能：(1) ⭐ 不熟句子複習清單：每個短句（📋／🏷 旁）與每句情境對話旁新增 ☆ 複習 按鈕，存入後變金色 ★ 已存複習；只存目前語言（ja／id／en 各自獨立）。頂列 🏷 旁新增 ⭐ 按鈕（顯示目前語言的句數），打開「⭐ 不熟句子複習」視窗：上方 🇯🇵 日文 (N)／🇮🇩 印尼文 (N)／🇺🇸 英文 (N) 分頁（預設目前語言），每句預設模糊（先聽），附 🔊／🐢 0.7×（日文另有辞書形 🔊／🐢）、點模糊文字顯示、👁 顯示／🙈 收合、👁 顯示全部文字／🙈 全部遮住、▶ 依序播放全部、🎬 看 3D（關閉視窗、切到該語言、跳到該物品並播放該句 3D 動作）、✓ 已熟練（從該語言清單移除）。(2) ✅ 已學習：單字卡播放列新增 ✓ 標記已學習／✅ 已學習 切換鈕；右側物品列表中，該語言已學習的物品變灰底並顯示「已學習」徽章，切換語言時只反映該語言的紀錄。資料：新增 src/study.js，localStorage 鍵 langscene.study = { review: { items, tomb }, learned: { items, tomb } }；review key 為 <語言>:ph:<物品>:<句序> 或 <語言>:dl:<對話>:<句序>，learned key 為 <語言>:<物品>；刪除以 tombstone 記錄。雲端：src/sync.js 在同一個 users/{uid}/apps/lang-scene-3d 文件內新增 review 與 learned 兩個欄位（與 marks 並列，per-key updatedAt 合併），寫入改用 set(..., { merge: true })；不碰 users/{uid} 與 apps/ha3d，原有 🏷 時間註記 marks 不受影響。驗證：桌機 1440×900 與手機 390×844 皆確認 id 標記 proyektor 已學習＋存第 3 句、切 ja 後 proyektor 未標記且 JA 清單沒有該句、ja 標記 fridge＋存第 1 句；複習視窗各語言只顯示自己的句子；重新整理後資料保留；0 console 錯誤、0 橫向溢出。未改單字、例句與 MP3。統計不變：18 空間、178 單詞、714 句、35 對話、3,822 MP3 | 見 git log（本次 commit） |
|  | Codex | （在此新增） |  |

---

## 附錄 A：常見坑（過去踩過的）

- `tts.py` 不覆蓋既有檔 → 改過的句子要先刪舊檔（`audio-diff.mjs --delete`）。
- 音檔與 🏷 註記都以「物品 id + 句序」為鍵 → **只附加、不重排**。
- `crossref` 是詞庫比對：新動詞／名詞沒加進詞庫就不會有 chip；日文比對用辞書形；ID 的 `pakai` 用 `(?<=aku )` 後視，改代名詞時要連動。
- 印尼文代名詞改動要同步檢查 `crossref.js` 的後視條件（曾因 Saya→Aku 改過）。
- `home.js` 的物品建構器座標：地面 y=0、正面朝 +z；放在桌上用 PLACE 的 y。小物件一定要加 `hit()`，不然很難點到。
- CSS `filter: blur` 的 transition 在 swiftshader 下會卡住（已移除模糊規則的 transition）。
- 手機版面板有黏性分頁列，Playwright 座標點擊可能被擋 → 用 DOM click。
- 3F 地板曾有 Z-fighting（`c09a61b` 修過）；新增貼地物件要抬高一點點（0.01～0.03）。
- 長時間指令請 `setsid nohup … > log &` 並輪詢，避免工具逾時。

## 附錄 B：驗證指令範例

```bash
node scripts/stats.mjs
node scripts/xref-audit.mjs ja per | grep "^ladder"
npx vite preview --port 4317 --strictPort &
node scripts/verify/live-check.mjs http://localhost:4317/lang-scene-3d/ /tmp/shots
gh run list --limit 3
curl -s -o /dev/null -w "%{http_code}\n" https://thwang40.github.io/lang-scene-3d/audio/ja/w_room_parking.mp3
```

### 效能守則（轉視角流暢度）
- 陰影：`renderer.shadowMap.autoUpdate = false`；任何會改變影子的狀態（樓層可見度、只看單層、會移動物件的動畫）都要讓 `shadowMap.needsUpdate = true`。新增常駐動畫（例如一直擺動的樹）時要把它算進「moving」。
- 標籤：不要在每幀無條件寫入標籤 DOM；新增會影響標籤顯示的狀態時，記得遞增 `labelVer`，否則標籤不會更新。
- 全棟總覽只顯示戶外標籤；室內標籤在選定樓層／房間後顯示。
- 自動開屋頂慣例（街區室內建築）：建築群組把屋頂放在 `g.userData.roofGroup`、正面招牌留在外牆女兒牆上；室內物品於 `src/data/vocab.js` 的 `TOWN_HOST` 註冊所屬建築並標記 `g.userData.host`。`scene.js` 的 `setOpenBuilding(bid)` 切換屋頂可見度時須設 `shadowDirty = true; labelVer++;`，回全棟總覽須呼叫 `setOpenBuilding(null)` 蓋回屋頂。
- 量測：`/tmp/perf4.mjs` 類型的 Playwright 腳本可比較拖曳時的 frame time 與 `renderer.render` 耗時（headless 使用 SwiftShader，絕對值偏慢，只看前後比較）。
| 2026-12-23 | Grok Bot | v10.1：3D 畫面左上角新增浮動計數膠囊 `#learned-count`，顯示 `✅ 已學習 X / Y`（X＝目前語言 state.lang 的已學習單字數，Y＝OBJECTS.length＝178），pointer-events:none、半透明深色底。桌機 left 16px／top 72px（頂列下方）；手機 left 10px／top 92px（頂列下方），手機的 🚪 進入室內／🏠 看外觀 浮動鈕 `#interior-fab` 往下移到 top 128px，排在計數膠囊下方，不重疊。更新時機：`renderAll()` 結尾呼叫 `learnedCountPaint()`，所以標記／取消已學習、切換語言、Firebase 雲端同步套用（applyStudy → renderAll）都會立即更新。另外修正：物品格線改 `repeat(2,minmax(0,1fr))`、`.obj-chip{min-width:0}`，已學習物品卡的「已學習」徽章改到單字下方一行，避免徽章把格線撐寬、右側被面板裁掉。驗證：桌機 1440×900、手機 390×844，標記／取消、切 ja／id／en 計數正確且各語言分開；診所／超市／車站的外觀與室內狀態下，計數膠囊與頂列、室內切換鈕、導覽皆 0 重疊；0 console 錯誤、0 橫向溢出。未改單字、例句與 MP3 | 見 git log（本次 commit） |
| 2026-12-24 | Grok Bot | 印尼文例句全面稽核（使用者：「修正此問題，並檢查其他例句是否有一樣問題」，起因是 car 的 mundur／mundurin）：逐句檢查全部 714 句物品短句、3 句印尼文另說（alt）、142 句情境對話，共 859 句，並看過 grammar.js 的 car 條目（grammar.js 只解說日文，沒有印尼文內容，不需改）。找出的問題：(1) car.3 主句 `Aku mundur sedikit.`、car.5 主句 `Aku maju sedikit.` 沒有物品自己的單字 mobil；改為主句 `Aku mundurin mobil sedikit.`／`Aku majuin mobil sedikit.`（mundur／maju 不及物，接 mobil 要用口語 -in），原本的 `Aku mundur sedikit.`／`Aku maju sedikit.` 改放另說。全站沒有「mundur mobil」「maju mobil」這種不及物動詞直接接受詞的錯句，也沒有其他同類 -in 缺漏。(2) 其他用字不自然的句子：table.2 `Aku lap atas meja.` → `Aku lap bagian atas meja.`；soap.0 `Aku ambil sabun di tangan.` → `Aku ambil sabun dengan tangan.`（日文「手に取る」；di tangan 會被理解成「拿在手上的肥皂」）；bread.0 `Aku ambil roti hangat ke atas nampan.` → `Aku taruh roti hangat di atas nampan.`（放到托盤上）；laundry.1 `Aku cek hari selesai di laundry.` → `Aku cek tanggal selesai di laundry.`；swing.2 `Aku dorong kaki supaya ayunan melambung tinggi.` → `Aku ayun kaki supaya ayunan melambung tinggi.`（盪鞦韆是擺動雙腳）。dialogues.js、grammar.js 未改。音檔：只重新產生 9 個印尼文 MP3（Pocket TTS，音色沿用 id-voice-map.json）：id/p_car_3、id/a_car_3、id/p_car_5、id/a_car_5、id/p_table_2、id/p_soap_0、id/p_bread_0、id/p_laundry_1、id/p_swing_2；旁檔 .json 已刪除。stats：MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0。audit-own-word 提示由 24 降為 22（car.3、car.5 不再缺 mobil）。統計不變：18 空間、178 單詞、714 句、35 對話、3,822 MP3 | 見 git log（本次 commit） |

| 2026-12-25 | Grok Bot | v11：新增大分類 **🍜 餐廳（restaurant）**。`大分類` 下拉可在 🏠 家裡 ↔ 🍜 餐廳 切換（🚉 車站、🛒 超市、🏢 辦公室仍為「即將推出」）。餐廳為單層開放剖面日式休閒餐廳，5 個分區：入口・候位區、用餐座位區、料理・餐點區、吧台・出餐口、結帳櫃檯・洗手間；新增 29 個 3D 物品＋5 張空間卡＝34 個單字、136 句短句（每項 4 句，日文皆有ます形＋辞書形與 grammar）、5 段情境對話。與家裡撞名的三個 id 改為 `rest_menu`、`rest_cash_register`、`rest_receipt`，其餘新 id 皆唯一，既有家裡的 🏷 註記、⭐ 複習、已學習紀錄不受影響。新增 706 個 MP3。`scripts/verify/live-check.mjs` 增加餐廳切換檢查。 | （本次 commit） |

| 2026-12-25 | Grok Bot | v12.1：依使用者回饋「藏壽司、sukiya內裝 都不夠像 很假」，重做 `src/models/kurasushi.js` 與 `src/models/sukiya.js` 的 3D 內裝。藏壽司：木條紋下牆＋深藍腰帶、雙層迴轉軌道（下層輸送帶＋上層紅色快速レーン、透明壽司罩與盤子）、木隔板卡座（桌邊嵌入扭蛋機、觸控點餐面板、熱水龍頭、皿投入口）、吧台座位、玻璃門面＋「無添 くら寿司」招牌、入口報到機／自助結帳／外帶櫃。すき家：連續 U 型吧台＋內側不鏽鋼備餐走道（牛丼鍋、飯鍋、味噌湯機、抽油煙罩）、紅色吧台座椅與桌上調味料籃／點餐平板、磚紋下牆＋紅色腰帶的靠窗卡座、後牆菜單燈箱、紅色外觀招牌與雨遮、外帶自助機／結算機／餐具回收口。所有物品 id、單字、例句、對話、MP3 不變；只調整 3D 位置與鏡頭：`categories.js` 兩店總覽鏡頭改為較低的斜角，`scene.js` 手機（≤860px）總覽拉遠 1.45 倍。驗證：anim-rest2 112 項動畫 0 失敗；兩店各 14 個 3D 物品側欄卡片齊全、0 console 錯誤；stats 不變（objects 246、phrases 986、MP3 missing/empty 0）。 | （本次 commit） |

| 2026-12-25 | Grok Bot | v12：🍜 餐廳 內新增店型 **🍣 藏壽司（kurasushi）** 與 **🍛 すき家（sukiya）**，與原本的 **🍜 拉麵食堂（restaurant）** 並列。店型列在底部導覽 `#rtypes`：🍜 拉麵食堂｜🍣 藏壽司 Kura｜🍛 すき家 Sukiya；手機收合膠囊顯示目前店型，例如「🍣 藏壽司・全廳總覽 ▾」。每個店型是獨立的延遲建立 3D 場景（`src/models/kurasushi.js`、`src/models/sukiya.js`），在 `categories.js` 以 `parent: "restaurant"` 掛在餐廳底下，不會出現在大分類下拉。藏壽司 14 個 3D 物品＋3 張空間卡＝17；すき家同樣 17。合計新增 34 個單字、136 句短句、6 段情境對話、718 個 MP3。迴轉輸送帶只在藏壽司場景可見時移動裝飾盤，不會每幀把 shadowMap 標髒。🏷／⭐ 的 🎬 看 3D 會經 `ensureCatOfRoom` 同時切到對應大分類與店型。既有家裡與拉麵食堂 id、註記、複習與已學習進度不變。 | （本次 commit） |

| 2026-12-25 | Grok Bot | v15：🍜 餐廳 店型第三批，新增 **🍲 丸龜製麵（marugame，丸亀製麺セルフ讃岐うどん風）** 與 **☕ 客美多咖啡（komeda，コメダ珈琲店風喫茶店）**，六間日本代表餐廳全部完成。店型列 `#rtypes` 現為 🍜 拉麵食堂｜🍣 藏壽司 Kura｜🍛 すき家 Sukiya｜🍜 一蘭｜🍢 居酒屋｜🥩 燒肉店｜🍽️ 家庭餐廳｜🍲 丸龜製麵｜☕ 客美多咖啡；手機總覽拉遠 1.45 倍也套用到這兩店。**修正 v14**：燒肉店與家庭餐廳正面外牆招牌原本 `rotation.y = Math.PI`，從總覽鏡頭看到的是背面而左右鏡像；移除旋轉後「焼肉 炭火」「ファミリーレストラン」由左至右正常閱讀。新模型 `src/models/marugame.js`（白漆喰牆＋深色木樑、白底紺字「丸亀製麺／讃岐うどん」招牌、藍色暖簾、オープンキッチン大釜＋湯気、手打ち作業台、セルフのトレーレール、うどん、天ぷら棚、おにぎり棚、レジ、薬味コーナー（ねぎ・天かす・しょうが・だし）、給水器、返却口）與 `src/models/komeda.js`（レンガ腰壁＋木の羽目板、天井の梁、ペンダントライト、「コメダ珈琲／喫茶店」招牌、赤いベルベットのボックスソファ、ブレンドコーヒー、シロノワール＋ソフトクリーム＋さくらんぼ＋メープル、モーニング＋ゆで卵、小倉あん、銀のジョッキのアイスコーヒー、呼び出しベル、雑誌ラック、サイフォンのカウンター、レジ），在 `scene.js` 的 `BUILDERS` 登錄，`categories.js` 以 `parent: "restaurant"` 掛入。丸龜製麵 11 個 3D 物品＋3 張空間卡＝14（3 分區：廚房・大釜區、自助餐線・天婦羅飯糰區、藥味・用餐結帳區）；客美多咖啡 10 個 3D 物品＋3 張空間卡＝13（3 分區：紅沙發・座位區、招牌餐點・咖啡區、櫃台・雜誌結帳區）。合計新增 27 個單字、108 句短句、4 段情境對話（各 2 段）、561 個新 MP3（ja 259／id 151／en 151；ja 含辞書形 x_）。返却口 id 因與すき家 `tray_return` 重複，改名為 `marugame_return`。清除印尼語 TTS 產生的 `.json` 旁檔。`live-check.mjs` 店型列改為 9 種，並檢查兩店切換、已學習分母 14／13、標籤前綴。最新統計（`node scripts/stats.mjs`）：rooms 18；objects 327（3D 282＋空間卡 45）；phrases 1310（3D 1130＋空間卡 180），dictText 1310；dialogues 58 段／234 句；grammar 1310（缺 0、孤兒 0）；manifest 6929；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-marugame-overview.png`、`verify-marugame-closeup.png`、`verify-komeda-overview.png`、`verify-komeda-closeup.png`、`verify-yakiniku-overview.png`、`verify-famires-overview.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v16：新增第三個大分類 **🏪 超商・超市**，第一批 **🏪 LAWSON（convenience，ローソン風コンビニ）** 與 **🏪 7-Eleven（seven，セブン-イレブン風コンビニ）**。店型切換列 `#rtypes` 改為通用：`categories.js` 新增 `subtypesOf(parentId)` 與 `topOf(cid)`（`RESTAURANT_TYPES` 保留），`main.js` 只要目前大分類有 2 個以上子店型就顯示店型列，`#cat` 以 `topOf` 同步到大分類，再選同一個大分類會留在目前店型；手機膠囊在有子店型時顯示店型名稱；從下拉移除「🛒 超市（即將推出）」。`scene.js` 手機總覽拉遠 1.45 倍也套用到 convenience／seven。LAWSON：白牆＋藍白「LAWSON ローソン」牛奶罐招牌（不旋轉，總覽由左至右）、LED 燈條、淺灰奶油磁磚；3 分區 lawson_entry（自動ドア、雑誌ラック、ATM、コピー機、買い物かご）、lawson_shelves（弁当・おにぎり、飲み物、お菓子）、lawson_counter（からあげクン、コーヒーマシン、電子レンジ、レジ袋、レジ）；13 個 3D 物品＋3 張空間卡＝16。7-Eleven：綠橘紅三色條紋＋「7-ELEVEN セブン-イレブン」招牌（由左至右）；3 分區 seven_hot（セブンカフェ、おでん、肉まん、揚げ物）、seven_aisle（冷凍食品・アイス、ペットボトル、サンドイッチ、日用品）、seven_checkout（レジ／セルフレジ、電子レンジ、電子マネー、ゴミ箱）；12 個 3D 物品＋3 張空間卡＝15。兩店的櫃檯都放在後牆右側面向店內，預設總覽鏡頭稍微拉遠並右移，讓招牌與右側櫃檯同時入鏡。新模型 `src/models/lawson.js`（含共用外殼 `buildShell`）與 `src/models/seven.js`。合計新增 31 個單字、124 句短句、4 段情境對話、637 個新 MP3。`live-check.mjs` 新增超商・超市切換、店型列 convenience,seven、已學習分母 16／15、標籤隔離、手機膠囊、跳轉自動切換店型等檢查。最新統計（`node scripts/stats.mjs`）：objects 358（3D 307＋空間卡 51）；phrases 1434（3D 1230＋空間卡 204），dictText 1434；dialogues 62 段／250 句；grammar 1434（缺 0、孤兒 0）；manifest 7566；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-lawson-overview.png`、`verify-lawson-closeup.png`、`verify-seven-overview.png`、`verify-seven-closeup.png`（未納入 git）。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v14：🍜 餐廳 店型第二批，新增 **🥩 燒肉店（yakiniku，焼肉ライク風）** 與 **🍽️ 家庭餐廳（famires，Saizeriya／Gusto ファミレス風）**。店型列 `#rtypes` 現為 🍜 拉麵食堂｜🍣 藏壽司 Kura｜🍛 すき家 Sukiya｜🍜 一蘭｜🍢 居酒屋｜🥩 燒肉店｜🍽️ 家庭餐廳；手機總覽拉遠 1.45 倍也套用到這兩店。新模型 `src/models/yakiniku.js`（黒紅金「焼肉 炭火」招牌、木條入口、一人焼肉カウンター＋無煙ロースター、團體ボックス席＋上方ダクト、カルビ／ハラミ／タン塩／焼肉セット 菜單燈箱、烤網、トング、注文パネル、肉の盛り合わせ、三格タレ皿、ご飯・キムチ、サンチュ、紙エプロン、お会計レジ＋薄荷糖）與 `src/models/famires.js`（緑底「ファミリーレストラン」招牌、受付タブレット、ドリンクバー、コーヒーマシン、製氷機、スープバー、貓耳配膳ロボット、呼び出しベル、ハンバーグ鉄板、サラダ、パフェ、レジ），在 `scene.js` 的 `BUILDERS` 登錄，`categories.js` 以 `parent: "restaurant"` 掛入。燒肉店 10 個 3D 物品＋3 張空間卡＝13（3 分區：烤網・抽煙區、肉盤・沾醬區、自助・結帳區）；家庭餐廳 11 個 3D 物品＋3 張空間卡＝14（3 分區：飲料吧・湯吧區、卡座・機器人區、鐵板主餐・甜點結帳區）。合計新增 27 個單字、108 句短句、4 段情境對話（各 2 段）、561 個新 MP3（ja 259／id 151／en 151；ja 含辞書形 x_）。新短句動畫 108/108 可播放。`live-check.mjs` 加入兩店切換、已學習分母 13／14、標籤前綴檢查。清除 151 個印尼語 TTS 產生的 `.json` 旁檔。最新統計（`node scripts/stats.mjs`）：rooms 18；objects 300（3D 261＋空間卡 39）；phrases 1202（3D 1046＋空間卡 156），dictText 1202；dialogues 54 段／218 句；grammar 1202（缺 0、孤兒 0）；manifest 6368；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-yakiniku-overview.png`、`verify-yakiniku-closeup.png`、`verify-famires-overview.png`、`verify-famires-closeup.png`（未納入 git）。下一批：🍲 丸龜製麵＋☕ 客美多咖啡。 | （本次 commit） |
| 2026-12-25 | Grok Bot | v13：🍜 餐廳 店型第一批，新增 **🍜 一蘭（ichiran）** 與 **🍢 居酒屋（izakaya）**（使用者：「都做」六間日本代表餐廳的第一批）。店型列 `#rtypes` 現為 🍜 拉麵食堂｜🍣 藏壽司 Kura｜🍛 すき家 Sukiya｜🍜 一蘭｜🍢 居酒屋；`.rtypes` 改為可橫向捲動（nowrap、隱藏捲軸），手機總覽拉遠 1.45 倍也套用到這兩店。新模型 `src/models/ichiran.js`（食券機、空席案内板、味集中個人座隔板、オーダー用紙、竹簾出餐口、冷水蛇口、荷物フック、とんこつラーメン、替玉プレート、呼び出しボタン、廁所）與 `src/models/izakaya.js`（赤提灯、炭火焼き台、生ビール、ハイボール、注文タブレット、枝豆、焼き鳥、串入れ、取り皿、伝票），在 `scene.js` 的 `BUILDERS` 登錄，`categories.js` 以 `parent: "restaurant"` 掛入。一蘭 11 個 3D 物品＋3 張空間卡＝14（3 分區：入口・食券區、味集中個人座、拉麵・加麵區）；居酒屋 10 個 3D 物品＋3 張空間卡＝13（3 分區：入口・提燈區、乾杯・點餐區、串燒・結帳區）。合計新增 27 個單字、108 句短句、4 段情境對話（各 2 段）、561 個新 MP3（ja 259／id 151／en 151；ja 含辞書形 x_）。`live-check.mjs` 加入兩店切換、已學習分母 14／13、標籤前綴檢查。清除 151 個印尼語 TTS 產生的 `.json` 旁檔（未追蹤）。最新統計（`node scripts/stats.mjs`）：rooms 18；objects 273（3D 240＋空間卡 33）；phrases 1094（3D 962＋空間卡 132），dictText 1094；dialogues 50 段／202 句；grammar 1094（缺 0、孤兒 0）；manifest 5807；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。截圖：`verify-ichiran-overview.png`、`verify-ichiran-closeup.png`、`verify-izakaya-overview.png`、`verify-izakaya-closeup.png`（未納入 git）。下一批：🥩 燒肉店＋🍽️ 家庭餐廳，再 🍲 丸龜製麵＋☕ 客美多咖啡。 | （本次 commit） |

### 13.5 餐廳店型架構（v12）

- `CATEGORIES` 裡，拉麵食堂、藏壽司、すき家都有 `parent: "restaurant"`。`TOP_CATEGORIES` 只列出沒有 parent、或 parent 等於自己的分類，所以大分類下拉仍是 🏠 家裡 / 🍜 餐廳。`RESTAURANT_TYPES` 是 parent 為 restaurant 的店型，用來畫 `#rtypes`。
- `state.cat` 是實際場景 id（`home` / `restaurant` / `kurasushi` / `sukiya`）。下拉選單顯示 `category.parent || cid`，所以在店型裡大分類仍顯示 🍜 餐廳。若使用者在店型裡再選一次「餐廳」，會留在目前店型。
- `catOfRoom(room)` 回傳店型 id，因此側欄單字、情境對話、找物品測驗、`✅ 已學習 X / Y` 都只算目前店型。已學習 key 仍是 `<lang>:<objectId>`，新 id 全部唯一。
- 之後要加居酒屋、燒肉、速食、咖啡廳、Padang：新增 `src/models/<id>.js`、在 `BUILDERS` 註冊、在 `categories.js` 加一筆 `parent: "restaurant"` 的分類與分區即可，店型列會自動出現。
- 手機總覽：寬度 ≤ 860 時，藏壽司與すき家的總覽相機會拉遠約 1.45 倍，讓場景置中。


### 13.4 多大分類架構（v11）

- `src/data/categories.js`：`CATEGORIES` 目前有 `home` 與 `restaurant`。餐廳欄位：`singleFloor: true`（底部導覽只顯示「🍜 全廳總覽」＋5 個分區，不顯示 B1/1F/2F/3F／只看單層；手機膠囊同樣）、`overviewZh`、`subtitle`、`views`（總覽鏡頭）、每個 room 可給 `view: { pos, target }` 指定分區鏡頭。
- `src/scene.js`：每個分類有自己的 root group（`roots[cid]`），第一次切換時才建立（lazy）。`setCategory(cid)` 切換 root 顯示、把 `rooms/objects/floors/H/roomFloor` 指向該分類、清掉選取並把鏡頭直接放到新分類總覽、`shadowMap.needsUpdate = true`。標籤 pin 依分類延遲建立，且只顯示目前分類 `objects` 裡的物品，所以不會殘留另一個分類的標籤。動畫器使用 `allObjects`（所有已建立分類）。
- `src/main.js`：`roomOf` 會跨分類查找；`catOfRoom`、`catObjs()` 限定目前分類。側欄單字、情境對話、找物品測驗、已學習計數（`✅ 已學習 X / Y` 為目前分類；tooltip 另列全部分類合計）都依目前分類過濾。`selectObject`／`setRoom` 會先 `ensureCatOfRoom`，所以 🏷 註記與 ⭐ 不熟句子複習的「🎬 看 3D」若目標在另一個分類，會自動切換大分類再飛過去。
- 新增大分類時：categories.js 加分類 → `src/models/<id>.js` 匯出 builder → scene.js 的 `BUILDERS` 登錄 → vocab／grammar／dialogues／crossref 加資料 → 音檔。物品 id 不可與既有 id 重複（已學習鍵是 `<lang>:<物品id>`）。
- 最新統計（`node scripts/stats.mjs`）：家裡 18 個空間；全站 objects 212（3D 191＋空間卡 21），其中餐廳 34（3D 29＋空間卡 5）；phrases 850（餐廳 136）；dialogues 40 段／162 句（餐廳 5 段／20 句）；grammar 850；manifest 4528；MP3 missing/empty 0；Chinese in ID/EN 0；Saya/Anda 0；3D phrases without anim 0。
