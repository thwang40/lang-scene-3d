# 3D 語言情境學習（3D Language Scenes）

在 3D「家裡」點物品學單字、聽情境對話、玩找物品測驗。介面是繁體中文，學習語言可即時切換：

- 🇯🇵 日文（JLPT N5，含假名讀音與羅馬拼音）
- 🇮🇩 印尼文（最高頻生活單字）
- 🇺🇸 英文（日常口語）

正式網址：<https://thwang40.github.io/lang-scene-3d/>

## 內容

- 大分類：🏠 家裡（之後可加 餐廳、車站、超市、辦公室）
- 子分類：玄關、客廳、廚房、房間、廁所，共 32 個可點的 3D 物品
- 每個物品：單字＋讀音＋中文、2 句常用短句、三語對照小卡、1.0×／0.75× 發音
- 情境對話：每個房間 2 段、共 10 段（A 女聲／B 男聲），可整段播放、隱藏中文、只聽不看
- 找物品測驗：聽（或看）單字，在 3D 場景點出物品，記錄分數與連勝
- 音檔：edge-tts 預先產生的 MP3（408 個，約 5 MB），載入失敗時改用瀏覽器語音

## 擴充

| 想加什麼 | 改哪裡 |
| --- | --- |
| 新語言（韓文、法文、泰文…） | `src/data/languages.js` 加一筆；`vocab.js`、`dialogues.js`、`categories.js` 每個項目加同一個 code；再跑音檔腳本 |
| 新大分類（餐廳、車站…） | `src/data/categories.js` 加分類與房間；`vocab.js`、`dialogues.js` 加資料；在 `src/models/` 寫場景建構器並登錄到 `src/scene.js` 的 `BUILDERS` |

## 開發

```bash
npm ci
npm run dev          # 本機預覽
node scripts/manifest.mjs && python3 scripts/tts.py   # 產生缺少的 MP3（需要 edge-tts、ffmpeg）
npm run build
```

推上 `main` 後，GitHub Actions（`.github/workflows/deploy.yml`）會建置並部署到 GitHub Pages。
