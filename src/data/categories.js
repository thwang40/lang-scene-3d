// 大分類 → 樓層 → 子分類（空間）。新大分類：在這裡加分類、vocab.js / dialogues.js 加資料、src/models/ 加場景建構器並登錄到 scene.js 的 BUILDERS。
const J = (text, reading, romaji) => ({ text, reading, romaji });
export const FLOOR_H = 3.2;
export const CATEGORIES = [
  {
    id: "home", zh: "家裡", emoji: "🏠", builder: "home",
    name: { ja: J("家", "いえ", "ie"), id: { text: "Rumah" }, en: { text: "Home" } },
    floors: [
      { id: "G", zh: "前院", emoji: "🌷", level: 0 },
      { id: "1F", zh: "1F", emoji: "1️⃣", level: 0 },
      { id: "2F", zh: "2F", emoji: "2️⃣", level: 1 },
      { id: "3F", zh: "3F", emoji: "3️⃣", level: 2 },
    ],
    rooms: [
      { id: "garden", floor: "G", zh: "前院・花園", emoji: "🌷", bounds: [-7, 5, 7, 10], name: { ja: J("庭", "にわ", "niwa"), id: { text: "Halaman Depan" }, en: { text: "Front Yard" } } },
      { id: "entrance", floor: "1F", zh: "玄關", emoji: "🚪", bounds: [-1, 1, 3, 5], name: { ja: J("玄関", "げんかん", "genkan"), id: { text: "Pintu Masuk" }, en: { text: "Entrance" } } },
      { id: "living", floor: "1F", zh: "客廳", emoji: "🛋️", bounds: [-7, -5, 1, 1], name: { ja: J("リビング", "リビング", "ribingu"), id: { text: "Ruang Tamu" }, en: { text: "Living Room" } } },
      { id: "kitchen", floor: "1F", zh: "廚房", emoji: "🍳", bounds: [1, -5, 7, 1], name: { ja: J("台所", "だいどころ", "daidokoro"), id: { text: "Dapur" }, en: { text: "Kitchen" } } },
      { id: "bathroom", floor: "1F", zh: "廁所", emoji: "🚽", bounds: [3, 1, 7, 5], name: { ja: J("トイレ", "トイレ", "toire"), id: { text: "Kamar Mandi" }, en: { text: "Bathroom" } } },
      { id: "bedroom", floor: "2F", zh: "房間", emoji: "🛏️", bounds: [-7, -1, 1, 4], name: { ja: J("部屋", "へや", "heya"), id: { text: "Kamar Tidur" }, en: { text: "Bedroom" } } },
      { id: "balcony", floor: "2F", zh: "陽台", emoji: "🧺", bounds: [7, -2.5, 9.8, 3.5], name: { ja: J("ベランダ", "ベランダ", "beranda"), id: { text: "Balkon" }, en: { text: "Balcony" } } },
      { id: "third_floor", floor: "3F", zh: "三樓・書房", emoji: "🎸", bounds: [-7, -5, 3, 5], name: { ja: J("三階", "さんがい", "sangai"), id: { text: "Lantai Tiga" }, en: { text: "Third Floor" } } },
    ],
  },
];
export const CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
