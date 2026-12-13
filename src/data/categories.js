// 大分類 → 子分類（房間）。之後要加「餐廳、車站、超市、辦公室」：在這裡加一個分類、在 vocab.js / dialogues.js 加資料、在 src/models/ 加一個場景建構器並登錄到 scene.js 的 BUILDERS。
const J = (text, reading, romaji) => ({ text, reading, romaji });
export const CATEGORIES = [
  {
    id: "home", zh: "家裡", emoji: "🏠", builder: "home",
    name: { ja: J("家", "いえ", "ie"), id: { text: "Rumah" }, en: { text: "Home" } },
    rooms: [
      { id: "entrance", zh: "玄關", emoji: "🚪", bounds: [-1, 1, 3, 5], name: { ja: J("玄関", "げんかん", "genkan"), id: { text: "Pintu Masuk" }, en: { text: "Entrance" } } },
      { id: "living", zh: "客廳", emoji: "🛋️", bounds: [-7, -5, 1, 1], name: { ja: J("リビング", "リビング", "ribingu"), id: { text: "Ruang Tamu" }, en: { text: "Living Room" } } },
      { id: "kitchen", zh: "廚房", emoji: "🍳", bounds: [1, -5, 7, 1], name: { ja: J("台所", "だいどころ", "daidokoro"), id: { text: "Dapur" }, en: { text: "Kitchen" } } },
      { id: "bedroom", zh: "房間", emoji: "🛏️", bounds: [-7, 1, -1, 5], name: { ja: J("部屋", "へや", "heya"), id: { text: "Kamar Tidur" }, en: { text: "Bedroom" } } },
      { id: "bathroom", zh: "廁所", emoji: "🚽", bounds: [3, 1, 7, 5], name: { ja: J("トイレ", "トイレ", "toire"), id: { text: "Kamar Mandi" }, en: { text: "Bathroom" } } },
    ],
  },
];
export const CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
