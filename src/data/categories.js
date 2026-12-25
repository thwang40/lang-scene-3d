// 大分類 → 樓層 → 子分類（空間）。新大分類：在這裡加分類、vocab.js / dialogues.js 加資料、src/models/ 加場景建構器並登錄到 scene.js 的 BUILDERS。
const J = (text, reading, romaji) => ({ text, reading, romaji });
export const FLOOR_H = 3.2;
export const CATEGORIES = [
  {
    id: "home", zh: "家裡", emoji: "🏠", builder: "home",
    name: { ja: J("家", "いえ", "ie"), id: { text: "Rumah" }, en: { text: "Home" } },
    floors: [
      { id: "G", zh: "戶外", emoji: "🌳", level: 0 },
      { id: "B1", zh: "B1", emoji: "⬇️", level: -1 },
      { id: "1F", zh: "1F", emoji: "1️⃣", level: 0 },
      { id: "2F", zh: "2F", emoji: "2️⃣", level: 1 },
      { id: "3F", zh: "3F", emoji: "3️⃣", level: 2 },
    ],
    rooms: [
      { id: "garden", floor: "G", zh: "前院・花園", emoji: "🌷", bounds: [-7, 5, 7, 10], name: { ja: J("庭", "にわ", "niwa"), id: { text: "Halaman Depan" }, en: { text: "Front Yard" } } },
      { id: "parking", floor: "G", zh: "停車場", emoji: "🚗", bounds: [7.6, 3.6, 13.6, 10.4], name: { ja: J("駐車場", "ちゅうしゃじょう", "chuushajou"), id: { text: "Tempat Parkir" }, en: { text: "Parking" } } },
      { id: "street", floor: "G", zh: "路上", emoji: "🚦", bounds: [-16, -6, 31.5, 31], name: { ja: J("通り", "とおり", "toori"), id: { text: "Jalan" }, en: { text: "Street" } } },
      { id: "neighbors", floor: "G", zh: "鄰居", emoji: "🏘️", bounds: [-18, -6, 32.5, 31.5], name: { ja: J("近所", "きんじょ", "kinjo"), id: { text: "Lingkungan Sekitar" }, en: { text: "Neighborhood" } } },
      { id: "town", floor: "G", zh: "街區・店家", emoji: "🏪", bounds: [6, -3, 57.5, 46], name: { ja: J("町", "まち", "machi"), id: { text: "Lingkungan" }, en: { text: "Town" } } },
      { id: "basement", floor: "B1", zh: "地下室", emoji: "🔦", bounds: [-7, -5, 7, 5], name: { ja: J("地下室", "ちかしつ", "chikashitsu"), id: { text: "Ruang Bawah Tanah" }, en: { text: "Basement" } } },
      { id: "entrance", floor: "1F", zh: "玄關", emoji: "🚪", bounds: [-1, 1, 3, 5], name: { ja: J("玄関", "げんかん", "genkan"), id: { text: "Pintu Masuk" }, en: { text: "Entrance" } } },
      { id: "living", floor: "1F", zh: "客廳", emoji: "🛋️", bounds: [-7, -5, 1, 1], name: { ja: J("リビング", "リビング", "ribingu"), id: { text: "Ruang Tamu" }, en: { text: "Living Room" } } },
      { id: "kitchen", floor: "1F", zh: "廚房", emoji: "🍳", bounds: [1, -5, 7, 1], name: { ja: J("台所", "だいどころ", "daidokoro"), id: { text: "Dapur" }, en: { text: "Kitchen" } } },
      { id: "bathroom", floor: "1F", zh: "廁所", emoji: "🚽", bounds: [3, 1, 7, 5], name: { ja: J("トイレ", "トイレ", "toire"), id: { text: "Kamar Mandi" }, en: { text: "Bathroom" } } },
      { id: "storage", floor: "1F", zh: "儲藏室", emoji: "📦", bounds: [-7, 1, -4, 4], name: { ja: J("物置", "ものおき", "monooki"), id: { text: "Gudang" }, en: { text: "Storage Room" } } },
      { id: "elevator", floor: "1F", zh: "電梯", emoji: "🛗", bounds: [-3.4, 1.4, -1.4, 3.6], name: { ja: J("エレベーター", "エレベーター", "erebeetaa"), id: { text: "Lift" }, en: { text: "Elevator" } } },
      { id: "master_bedroom", floor: "2F", zh: "主臥", emoji: "🛏️", bounds: [-7, -5, 0, 1], name: { ja: J("寝室", "しんしつ", "shinshitsu"), id: { text: "Kamar Tidur Utama" }, en: { text: "Master Bedroom" } } },
      { id: "kids_room", floor: "2F", zh: "小朋友房間", emoji: "🧸", bounds: [0, -5, 7, -0.5], name: { ja: J("子ども部屋", "こどもべや", "kodomobeya"), id: { text: "Kamar Anak" }, en: { text: "Kids' Room" } } },
      { id: "laundry", floor: "2F", zh: "洗衣間", emoji: "🫧", bounds: [3.5, -0.5, 7, 4], name: { ja: J("洗濯室", "せんたくしつ", "sentakushitsu"), id: { text: "Ruang Cuci" }, en: { text: "Laundry Room" } } },
      { id: "balcony", floor: "2F", zh: "陽台", emoji: "🧺", bounds: [7, -2.5, 9.8, 3.5], name: { ja: J("ベランダ", "ベランダ", "beranda"), id: { text: "Balkon" }, en: { text: "Balcony" } } },
      { id: "altar_room", floor: "3F", zh: "佛廳", emoji: "🪷", bounds: [3, -5, 7, 1], name: { ja: J("仏間", "ぶつま", "butsuma"), id: { text: "Ruang Altar" }, en: { text: "Altar Room" } } },
      { id: "third_floor", floor: "3F", zh: "三樓・書房", emoji: "🎸", bounds: [-7, -5, 3, 5], name: { ja: J("三階", "さんがい", "sangai"), id: { text: "Lantai Tiga" }, en: { text: "Third Floor" } } },
    ],
  },
  {
    id: "restaurant", zh: "餐廳", emoji: "🍜", builder: "restaurant", parent: "restaurant", switchZh: "🍜 拉麵食堂", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "入口候位＋用餐座位＋料理餐點＋吧台出餐＋結帳洗手間",
    name: { ja: J("レストラン", "レストラン", "resutoran"), id: { text: "Restoran" }, en: { text: "Restaurant" } },
    views: { all: { pos: [11, 13.5, 19], target: [0, 0.4, 0.3] }, R: { pos: [11, 13.5, 19], target: [0, 0.4, 0.3] } },
    floors: [{ id: "R", zh: "餐廳", emoji: "🍜", level: 0 }],
    rooms: [
      { id: "rest_entrance", floor: "R", zh: "入口・候位區", emoji: "🚪", bounds: [-8, 4.2, 8, 7.6], view: { pos: [-2.2, 6.2, 0.6], target: [-1.6, 0.5, 5.8] }, name: { ja: J("入口・待合", "いりぐち・まちあい", "iriguchi machiai"), id: { text: "Pintu Masuk" }, en: { text: "Entrance & Waiting" } } },
      { id: "rest_dining", floor: "R", zh: "用餐座位區", emoji: "🪑", bounds: [-8, -1.4, 0.4, 4.2], view: { pos: [-1.5, 3.4, 2.9], target: [-1.6, 0.7, -0.45] }, name: { ja: J("客席", "きゃくせき", "kyakuseki"), id: { text: "Area Meja Makan" }, en: { text: "Dining Area" } } },
      { id: "rest_food", floor: "R", zh: "料理・餐點區", emoji: "🍜", bounds: [-4.4, 1.8, -2.0, 3.4], view: { pos: [-2.6, 3.2, 5.6], target: [-3.2, 0.75, 2.6] }, name: { ja: J("料理", "りょうり", "ryouri"), id: { text: "Hidangan" }, en: { text: "Food & Drinks" } } },
      { id: "rest_counter", floor: "R", zh: "吧台・出餐口", emoji: "🍳", bounds: [-5.2, -6, 2.4, -3.2], view: { pos: [-1.2, 4.4, 1.2], target: [-1.6, 1.0, -5.0] }, name: { ja: J("カウンター", "カウンター", "kauntaa"), id: { text: "Konter" }, en: { text: "Counter & Kitchen" } } },
      { id: "rest_checkout", floor: "R", zh: "結帳櫃檯・洗手間", emoji: "🧾", bounds: [4.4, -6, 8, 5.4], view: { pos: [1.0, 8.2, 4.6], target: [6.3, 0.5, -0.8] }, name: { ja: J("レジ・トイレ", "レジ・トイレ", "reji toire"), id: { text: "Kasir & Toilet" }, en: { text: "Checkout & Restroom" } } },
    ],
  },
  {
    id: "kurasushi", parent: "restaurant", zh: "藏壽司", emoji: "🍣", switchZh: "🍣 藏壽司 Kura", builder: "kurasushi", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "迴轉軌道座位＋桌邊自助調味料＋入口自助結帳",
    name: { ja: J("くら寿司", "くら寿司", "kura sushi"), id: { text: "Kura Sushi" }, en: { text: "Kura Sushi" } },
    views: { all: { pos: [7.8, 9.2, 12.6], target: [-0.4, 0.6, -0.4] }, K: { pos: [7.8, 9.2, 12.6], target: [-0.4, 0.6, -0.4] } },
    floors: [{ id: "K", zh: "藏壽司", emoji: "🍣", level: 0 }],
    rooms: [
      { id: "kura_belt", floor: "K", zh: "迴轉軌道・座位區", emoji: "🍣", bounds: [-7, -2.6, 7, 3.8], view: { pos: [0.5, 6.2, 7.6], target: [0, 0.8, -0.3] }, name: { ja: J("回転レーン", "かいてんレーン", "kaiten reen"), id: { text: "Area Ban Berjalan" }, en: { text: "Conveyor Belt Area" } } },
      { id: "kura_table", floor: "K", zh: "桌邊自助・調味料區", emoji: "🍵", bounds: [-4.6, 0.6, 6.4, 1.8], view: { pos: [0.6, 3.6, 5.4], target: [0.4, 0.9, 1.2] }, name: { ja: J("テーブル", "テーブル", "teeburu"), id: { text: "Meja" }, en: { text: "Table Condiments" } } },
      { id: "kura_checkout", floor: "K", zh: "入口・自助結帳區", emoji: "🧾", bounds: [-7, 3.6, 7, 5.2], view: { pos: [0.2, 5.4, -0.6], target: [0.2, 0.6, 4.4] }, name: { ja: J("入口・レジ", "いりぐち・レジ", "iriguchi reji"), id: { text: "Pintu Masuk & Kasir" }, en: { text: "Entrance & Checkout" } } },
    ],
  },
  {
    id: "sukiya", parent: "restaurant", zh: "すき家", emoji: "🍛", switchZh: "🍛 すき家 Sukiya", builder: "sukiya", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "U 型吧台點餐＋桌邊配料飲水＋外帶自助收銀",
    name: { ja: J("すき家", "すきや", "sukiya"), id: { text: "Sukiya" }, en: { text: "Sukiya" } },
    views: { all: { pos: [6.6, 8.6, 11.8], target: [-0.6, 0.6, -0.6] }, S: { pos: [6.6, 8.6, 11.8], target: [-0.6, 0.6, -0.6] } },
    floors: [{ id: "S", zh: "すき家", emoji: "🍛", level: 0 }],
    rooms: [
      { id: "sukiya_counter", floor: "S", zh: "U 型吧台・點餐區", emoji: "🍛", bounds: [-4.6, -4.4, 3.2, -0.2], view: { pos: [-0.6, 5.2, 3.2], target: [-0.6, 0.8, -2.8] }, name: { ja: J("カウンター", "カウンター", "kauntaa"), id: { text: "Konter" }, en: { text: "Counter" } } },
      { id: "sukiya_condiments", floor: "S", zh: "桌邊配料・飲水區", emoji: "🫚", bounds: [-4.0, -3.0, 2.8, -0.8], view: { pos: [-0.6, 4.2, 1.6], target: [-0.8, 1.0, -2.2] }, name: { ja: J("薬味", "やくみ", "yakumi"), id: { text: "Bumbu Meja" }, en: { text: "Table Condiments" } } },
      { id: "sukiya_takeout", floor: "S", zh: "外帶・自助收銀區", emoji: "🥡", bounds: [-7, 2.8, 7, 5.2], view: { pos: [0.4, 5.6, -0.4], target: [0.4, 0.6, 4.0] }, name: { ja: J("テイクアウト・レジ", "テイクアウト・レジ", "teikuauto reji"), id: { text: "Bawa Pulang & Kasir" }, en: { text: "Takeout & Checkout" } } },
    ],
  },
  {
    id: "ichiran", parent: "restaurant", zh: "一蘭", emoji: "🍜", switchZh: "🍜 一蘭", builder: "ichiran", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "食券機買券＋空席案内板＋味集中個人座竹簾出餐",
    name: { ja: J("一蘭", "いちらん", "ichiran"), id: { text: "Ichiran" }, en: { text: "Ichiran" } },
    views: { all: { pos: [5.6, 8.6, 11.4], target: [-0.6, 0.8, -0.8] }, I: { pos: [5.6, 8.6, 11.4], target: [-0.6, 0.8, -0.8] } },
    floors: [{ id: "I", zh: "一蘭", emoji: "🍜", level: 0 }],
    rooms: [
      { id: "ichiran_entry", floor: "I", zh: "入口・食券區", emoji: "🎫", bounds: [-5.8, -1.4, -2.6, 4.5], view: { pos: [-1.2, 4.2, 4.6], target: [-4.6, 1.1, 0.4] }, name: { ja: J("入口・食券機", "いりぐち・しょっけんき", "iriguchi shokkenki"), id: { text: "Pintu Masuk & Mesin Tiket" }, en: { text: "Entrance & Ticket Machine" } } },
      { id: "ichiran_booth", floor: "I", zh: "味集中個人座", emoji: "🪑", bounds: [-4.8, -3.0, 3.6, -0.4], view: { pos: [1.6, 3.6, 2.4], target: [-0.6, 1.0, -2.2] }, name: { ja: J("味集中カウンター", "あじしゅうちゅうカウンター", "aji shuuchuu kauntaa"), id: { text: "Konter Konsentrasi Rasa" }, en: { text: "Flavor Concentration Counter" } } },
      { id: "ichiran_meal", floor: "I", zh: "拉麵・加麵區", emoji: "🍜", bounds: [-4.8, -3.2, 5.8, 4.0], view: { pos: [1.2, 3.2, 1.6], target: [-0.6, 1.0, -2.4] }, name: { ja: J("ラーメン・替玉", "ラーメン・かえだま", "raamen kaedama"), id: { text: "Ramen & Tambah Mi" }, en: { text: "Ramen & Extra Noodles" } } },
    ],
  },
  {
    id: "izakaya", parent: "restaurant", zh: "居酒屋", emoji: "🍢", switchZh: "🍢 居酒屋", builder: "izakaya", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "紅提燈入口＋炭火烤台＋木製包廂乾杯點串燒",
    name: { ja: J("居酒屋", "いざかや", "izakaya"), id: { text: "Izakaya" }, en: { text: "Izakaya" } },
    views: { all: { pos: [7.4, 9.0, 11.2], target: [-0.4, 0.7, -0.4] }, Z: { pos: [7.4, 9.0, 11.2], target: [-0.4, 0.7, -0.4] } },
    floors: [{ id: "Z", zh: "居酒屋", emoji: "🍢", level: 0 }],
    rooms: [
      { id: "izakaya_entry", floor: "Z", zh: "入口・提燈區", emoji: "🏮", bounds: [-6.3, 3.2, 6.3, 5.4], view: { pos: [0.4, 4.2, 9.6], target: [0, 1.4, 3.6] }, name: { ja: J("入口", "いりぐち", "iriguchi"), id: { text: "Pintu Masuk" }, en: { text: "Entrance" } } },
      { id: "izakaya_drinks", floor: "Z", zh: "乾杯・點餐區", emoji: "🍺", bounds: [-5.6, 1.0, -3.0, 3.4], view: { pos: [-1.2, 3.6, 5.2], target: [-4.2, 0.8, 2.0] }, name: { ja: J("乾杯・注文", "かんぱい・ちゅうもん", "kanpai chuumon"), id: { text: "Bersulang & Pesan" }, en: { text: "Toast & Order" } } },
      { id: "izakaya_food", floor: "Z", zh: "串燒・結帳區", emoji: "🍢", bounds: [-6.3, -4.8, 4.0, 3.4], view: { pos: [-1.6, 3.4, 5.0], target: [-4.2, 0.8, 2.0] }, name: { ja: J("焼き鳥・会計", "やきとり・かいけい", "yakitori kaikei"), id: { text: "Sate Ayam & Bayar" }, en: { text: "Yakitori & Bill" } } },
    ],
  },
  {
    id: "yakiniku", parent: "restaurant", zh: "燒肉店", emoji: "🥩", switchZh: "🥩 燒肉店", builder: "yakiniku", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "一人燒肉吧台＋團體包廂抽油煙管＋炭火烤網",
    name: { ja: J("焼肉店", "やきにくてん", "yakiniku ten"), id: { text: "Restoran Yakiniku" }, en: { text: "Yakiniku Restaurant" } },
    views: { all: { pos: [7.4, 9.0, 11.2], target: [-0.4, 0.7, -0.4] }, Y: { pos: [7.4, 9.0, 11.2], target: [-0.4, 0.7, -0.4] } },
    floors: [{ id: "Y", zh: "燒肉店", emoji: "🥩", level: 0 }],
    rooms: [
      { id: "yakiniku_grill", floor: "Y", zh: "烤網・抽煙區", emoji: "🔥", bounds: [-5.6, -4.0, -3.2, 3.2], view: { pos: [-1.4, 3.6, 4.6], target: [-4.4, 0.8, -0.4] }, name: { ja: J("焼き網・ダクト", "やきあみ・ダクト", "yakiami dakuto"), id: { text: "Panggangan & Cerobong Asap" }, en: { text: "Grill & Exhaust Duct" } } },
      { id: "yakiniku_meat", floor: "Y", zh: "肉盤・沾醬區", emoji: "🥩", bounds: [1.8, 1.2, 5.4, 4.2], view: { pos: [1.2, 3.2, 5.6], target: [3.6, 0.8, 2.6] }, name: { ja: J("肉・タレ", "にく・タレ", "niku tare"), id: { text: "Daging & Saus" }, en: { text: "Meat & Sauce" } } },
      { id: "yakiniku_service", floor: "Y", zh: "自助・結帳區", emoji: "🧾", bounds: [-6.3, 3.4, 6.3, 5.2], view: { pos: [2.0, 3.6, 8.6], target: [3.6, 0.9, 4.0] }, name: { ja: J("セルフ・会計", "セルフ・かいけい", "serufu kaikei"), id: { text: "Swalayan & Bayar" }, en: { text: "Self-Service & Checkout" } } },
    ],
  },
  {
    id: "famires", parent: "restaurant", zh: "家庭餐廳", emoji: "🍽️", switchZh: "🍽️ 家庭餐廳", builder: "famires", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "飲料吧＋湯吧＋貓耳送餐機器人＋卡座鐵板漢堡排",
    name: { ja: J("ファミリーレストラン", "ファミリーレストラン", "famirii resutoran"), id: { text: "Restoran Keluarga" }, en: { text: "Family Restaurant" } },
    views: { all: { pos: [7.6, 9.2, 11.6], target: [-0.4, 0.7, -0.4] }, F: { pos: [7.6, 9.2, 11.6], target: [-0.4, 0.7, -0.4] } },
    floors: [{ id: "F", zh: "家庭餐廳", emoji: "🍽️", level: 0 }],
    rooms: [
      { id: "famires_bar", floor: "F", zh: "飲料吧・湯吧區", emoji: "🥤", bounds: [-5.6, -5.0, 4.8, -3.4], view: { pos: [-0.6, 3.4, 0.6], target: [-1.2, 1.2, -4.4] }, name: { ja: J("ドリンクバー・スープバー", "ドリンクバー・スープバー", "dorinku baa suupu baa"), id: { text: "Bar Minuman & Sup" }, en: { text: "Drink Bar & Soup Bar" } } },
      { id: "famires_seat", floor: "F", zh: "卡座・機器人區", emoji: "🤖", bounds: [-6.0, -3.4, 1.2, 4.6], view: { pos: [1.6, 4.0, 5.4], target: [-2.4, 0.8, 0.4] }, name: { ja: J("ボックス席・ロボット", "ボックスせき・ロボット", "bokkusu seki robotto"), id: { text: "Kursi Booth & Robot" }, en: { text: "Booths & Robot" } } },
      { id: "famires_food", floor: "F", zh: "鐵板主餐・甜點結帳區", emoji: "🍳", bounds: [2.6, 1.0, 6.4, 5.0], view: { pos: [1.8, 3.2, 5.6], target: [4.4, 0.8, 2.6] }, name: { ja: J("鉄板・デザート・会計", "てっぱん・デザート・かいけい", "teppan dezaato kaikei"), id: { text: "Hidangan Panas, Pencuci Mulut & Bayar" }, en: { text: "Sizzling Plates, Dessert & Checkout" } } },
    ],
  },
  {
    id: "marugame", parent: "restaurant", zh: "丸龜製麵", emoji: "🍲", switchZh: "🍲 丸龜製麵", builder: "marugame", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "開放式廚房大釜＋自助餐線天婦羅飯糰＋藥味角",
    name: { ja: J("丸亀製麺", "まるがめせいめん", "marugame seimen"), id: { text: "Marugame Udon" }, en: { text: "Marugame Udon" } },
    views: { all: { pos: [7.4, 9.0, 11.2], target: [-0.4, 0.7, -0.4] }, M: { pos: [7.4, 9.0, 11.2], target: [-0.4, 0.7, -0.4] } },
    floors: [{ id: "M", zh: "丸龜製麵", emoji: "🍲", level: 0 }],
    rooms: [
      { id: "marugame_kitchen", floor: "M", zh: "廚房・大釜區", emoji: "♨️", bounds: [-6.3, -4.8, 6.3, -2.6], view: { pos: [0.6, 3.6, 0.6], target: [-1.0, 1.2, -4.2] }, name: { ja: J("厨房・大釜", "ちゅうぼう・おおがま", "chuubou oogama"), id: { text: "Dapur & Panci Besar" }, en: { text: "Kitchen & Big Pot" } } },
      { id: "marugame_line", floor: "M", zh: "自助餐線・天婦羅飯糰區", emoji: "🍤", bounds: [-6.3, -2.6, 3.0, 0.2], view: { pos: [-0.6, 3.6, 3.2], target: [-1.6, 0.9, -1.6] }, name: { ja: J("セルフ・天ぷら・おにぎり", "セルフ・てんぷら・おにぎり", "serufu tenpura onigiri"), id: { text: "Jalur Swalayan, Tempura & Onigiri" }, en: { text: "Self-Serve Line, Tempura & Onigiri" } } },
      { id: "marugame_seat", floor: "M", zh: "藥味・用餐結帳區", emoji: "🥢", bounds: [-6.3, 0.2, 6.3, 5.0], view: { pos: [1.8, 3.6, 6.6], target: [2.6, 0.8, 1.6] }, name: { ja: J("薬味・食事・会計", "やくみ・しょくじ・かいけい", "yakumi shokuji kaikei"), id: { text: "Bumbu, Makan & Bayar" }, en: { text: "Condiments, Dining & Checkout" } } },
    ],
  },
  {
    id: "komeda", parent: "restaurant", zh: "客美多咖啡", emoji: "☕", switchZh: "☕ 客美多咖啡", builder: "komeda", singleFloor: true, overviewZh: "全廳總覽",
    subtitle: "紅絲絨沙發座位＋招牌甜點シロノワール＋早餐套餐",
    name: { ja: J("コメダ珈琲", "コメダこーひー", "komeda koohii"), id: { text: "Komeda Coffee" }, en: { text: "Komeda Coffee" } },
    views: { all: { pos: [7.6, 9.2, 11.6], target: [-0.4, 0.7, -0.4] }, K: { pos: [7.6, 9.2, 11.6], target: [-0.4, 0.7, -0.4] } },
    floors: [{ id: "K", zh: "客美多咖啡", emoji: "☕", level: 0 }],
    rooms: [
      { id: "komeda_seat", floor: "K", zh: "紅沙發・座位區", emoji: "🛋️", bounds: [-6.3, -4.6, 3.0, 4.6], view: { pos: [0.8, 4.0, 4.8], target: [-2.8, 0.8, -0.6] }, name: { ja: J("赤いソファ・席", "あかいソファ・せき", "akai sofa seki"), id: { text: "Sofa Merah & Tempat Duduk" }, en: { text: "Red Sofas & Seating" } } },
      { id: "komeda_food", floor: "K", zh: "招牌餐點・咖啡區", emoji: "🍨", bounds: [0.2, 0.6, 3.2, 3.8], view: { pos: [2.6, 2.8, 5.2], target: [1.6, 0.8, 2.2] }, name: { ja: J("名物・コーヒー", "めいぶつ・コーヒー", "meibutsu koohii"), id: { text: "Menu Andalan & Kopi" }, en: { text: "Signature Menu & Coffee" } } },
      { id: "komeda_service", floor: "K", zh: "櫃台・雜誌結帳區", emoji: "🧾", bounds: [2.6, -4.8, 6.3, 5.0], view: { pos: [1.4, 3.6, 1.4], target: [4.6, 1.2, -3.8] }, name: { ja: J("カウンター・雑誌・会計", "カウンター・ざっし・かいけい", "kauntaa zasshi kaikei"), id: { text: "Konter, Majalah & Bayar" }, en: { text: "Counter, Magazines & Checkout" } } },
    ],
  },
  {
    id: "convenience", zh: "超商・超市", emoji: "🏪", parent: "convenience", switchZh: "🏪 LAWSON", builder: "lawson", singleFloor: true, overviewZh: "全店總覽",
    subtitle: "入口雜誌・ATM・影印機＋冷藏便當飯糰・飲料・零食貨架＋熱食咖啡結帳",
    name: { ja: J("ローソン", "ローソン", "rooson"), id: { text: "Lawson" }, en: { text: "Lawson" } },
    views: { all: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] }, L: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] } },
    floors: [{ id: "L", zh: "LAWSON", emoji: "🏪", level: 0 }],
    rooms: [
      { id: "lawson_entry", floor: "L", zh: "入口・雜誌・機台區", emoji: "🚪", bounds: [-6.3, 2.6, 6.3, 5.0], view: { pos: [0.6, 4.6, 0.4], target: [-0.4, 0.8, 4.0] }, name: { ja: J("入口・雑誌・ATM", "いりぐち・ざっし・エーティーエム", "iriguchi zasshi eetiiemu"), id: { text: "Pintu Masuk, Majalah & ATM" }, en: { text: "Entrance, Magazines & Machines" } } },
      { id: "lawson_shelves", floor: "L", zh: "冷藏・貨架區", emoji: "🍙", bounds: [-6.3, -3.4, 0.9, 2.6], view: { pos: [1.2, 4.4, 3.6], target: [-2.4, 1.0, -2.2] }, name: { ja: J("冷蔵ケース・棚", "れいぞうケース・たな", "reizou keesu tana"), id: { text: "Kulkas & Rak" }, en: { text: "Chillers & Shelves" } } },
      { id: "lawson_counter", floor: "L", zh: "櫃檯・熱食結帳區", emoji: "🧾", bounds: [0.9, -4.8, 6.3, -3.4], view: { pos: [3.6, 3.8, 0.6], target: [3.6, 1.2, -4.2] }, name: { ja: J("カウンター・ホットスナック・レジ", "カウンター・ホットスナック・レジ", "kauntaa hotto sunakku reji"), id: { text: "Konter, Camilan Panas & Kasir" }, en: { text: "Counter, Hot Snacks & Checkout" } } },
    ],
  },
  {
    id: "seven", parent: "convenience", zh: "7-Eleven", emoji: "🏪", switchZh: "🏪 7-Eleven", builder: "seven", singleFloor: true, overviewZh: "全店總覽",
    subtitle: "セブンカフェ・おでん・肉まん熱食＋冷凍食品・飲品・三明治・日用品貨架＋結帳自助服務",
    name: { ja: J("セブン-イレブン", "セブン-イレブン", "sebun irebun"), id: { text: "Seven Eleven" }, en: { text: "7-Eleven" } },
    views: { all: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] }, V: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] } },
    floors: [{ id: "V", zh: "7-Eleven", emoji: "🏪", level: 0 }],
    rooms: [
      { id: "seven_hot", floor: "V", zh: "熱食・咖啡區", emoji: "🍢", bounds: [0.8, -4.8, 6.3, -3.4], view: { pos: [3.5, 3.8, 0.6], target: [3.5, 1.2, -4.2] }, name: { ja: J("ホットスナック・コーヒー", "ホットスナック・コーヒー", "hotto sunakku koohii"), id: { text: "Camilan Panas & Kopi" }, en: { text: "Hot Snacks & Coffee" } } },
      { id: "seven_aisle", floor: "V", zh: "冷凍・飲品貨架區", emoji: "🥪", bounds: [-6.3, -4.8, 2.2, 2.6], view: { pos: [1.2, 4.4, 3.6], target: [-2.4, 1.0, -2.2] }, name: { ja: J("冷凍食品・飲み物・棚", "れいとうしょくひん・のみもの・たな", "reitou shokuhin nomimono tana"), id: { text: "Makanan Beku, Minuman & Rak" }, en: { text: "Frozen Food, Drinks & Shelves" } } },
      { id: "seven_checkout", floor: "V", zh: "結帳・自助服務區", emoji: "🧾", bounds: [-6.3, 2.6, 6.3, 5.0], view: { pos: [0.6, 4.6, 0.2], target: [-0.4, 0.8, 4.0] }, name: { ja: J("レジ・セルフレジ・ごみ箱", "レジ・セルフレジ・ごみばこ", "reji serufu reji gomibako"), id: { text: "Kasir & Layanan Mandiri" }, en: { text: "Checkout & Self-Service" } } },
    ],
  },
  {
    id: "indomaret", parent: "convenience", zh: "Indomaret", emoji: "🏪", switchZh: "🏪 Indomaret", builder: "indomaret", singleFloor: true, overviewZh: "全店總覽",
    subtitle: "Selamat Datang 入口・Point Coffee・ATM・ガロン水＋インスタント麺・スナック・冷たい飲み物・パン棚＋レジ・QRIS・チャージ端末・エコバッグ",
    name: { ja: J("インドマレット", "インドマレット", "indomaretto"), id: { text: "Indomaret" }, en: { text: "Indomaret" } },
    views: { all: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] }, I: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] } },
    floors: [{ id: "I", zh: "Indomaret", emoji: "🏪", level: 0 }],
    rooms: [
      { id: "indo_entry", floor: "I", zh: "入口・ATM・咖啡區", emoji: "☕", bounds: [-6.3, 2.6, 6.3, 5.0], view: { pos: [0.6, 4.6, 0.4], target: [-0.4, 0.8, 4.0] }, name: { ja: J("入口・ATM・コーヒー", "いりぐち・エーティーエム・コーヒー", "iriguchi eetiiemu koohii"), id: { text: "Pintu Masuk, ATM & Point Coffee" }, en: { text: "Entrance, ATM & Point Coffee" } } },
      { id: "indo_aisle", floor: "I", zh: "貨架・冷飲區", emoji: "🍜", bounds: [-6.3, -4.8, 0.9, 2.6], view: { pos: [1.2, 4.4, 3.6], target: [-2.4, 1.0, -2.2] }, name: { ja: J("棚・冷たい飲み物", "たな・つめたいのみもの", "tana tsumetai nomimono"), id: { text: "Rak & Minuman Dingin" }, en: { text: "Shelves & Cold Drinks" } } },
      { id: "indo_checkout", floor: "I", zh: "結帳・QRIS・儲值區", emoji: "🧾", bounds: [0.9, -4.8, 6.3, 2.6], view: { pos: [1.6, 3.8, 1.2], target: [4.2, 1.1, -3.6] }, name: { ja: J("レジ・QRIS・チャージ", "レジ・キューアールアイエス・チャージ", "reji kyuu aaru ai esu chaaji"), id: { text: "Kasir, QRIS & Isi Pulsa" }, en: { text: "Checkout, QRIS & Top-up" } } },
    ],
  },
  {
    id: "shopping", parent: "shopping", zh: "藥妝・購物", emoji: "🛍️", switchZh: "💊 松本清藥妝", builder: "matsukiyo", singleFloor: true, overviewZh: "全店總覽",
    subtitle: "黃色招牌マツモトキヨシ＋藥品保健櫃檯・美妝試用・面膜防曬＋免稅護照封袋結帳",
    name: { ja: J("マツモトキヨシ", "マツモトキヨシ", "matsumoto kiyoshi"), id: { text: "Matsumoto Kiyoshi" }, en: { text: "Matsumoto Kiyoshi" } },
    views: { all: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] }, D: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] } },
    floors: [{ id: "D", zh: "松本清藥妝", emoji: "💊", level: 0 }],
    rooms: [
      { id: "mk_medicine", floor: "D", zh: "醫藥・保健品區", emoji: "💊", bounds: [-6.3, -4.8, 1.2, -1.2], view: { pos: [-1.0, 4.2, 1.2], target: [-2.6, 1.0, -3.4] }, name: { ja: J("薬・健康食品", "くすり・けんこうしょくひん", "kusuri kenkou shokuhin"), id: { text: "Obat & Suplemen" }, en: { text: "Medicine & Health Products" } } },
      { id: "mk_beauty", floor: "D", zh: "美妝・日用品區", emoji: "💄", bounds: [-6.3, -1.2, 1.2, 5.0], view: { pos: [0.6, 4.4, 3.8], target: [-2.6, 1.0, -0.2] }, name: { ja: J("化粧品・日用品", "けしょうひん・にちようひん", "keshouhin nichiyouhin"), id: { text: "Kosmetik & Kebutuhan Harian" }, en: { text: "Cosmetics & Daily Goods" } } },
      { id: "mk_taxfree", floor: "D", zh: "免稅結帳區", emoji: "🧾", bounds: [1.2, -4.8, 6.3, 5.0], view: { pos: [1.6, 3.8, 1.2], target: [4.2, 1.1, -3.6] }, name: { ja: J("免税レジ", "めんぜいレジ", "menzei reji"), id: { text: "Kasir Bebas Pajak" }, en: { text: "Tax-Free Checkout" } } },
    ],
  },
  {
    id: "apparel", parent: "shopping", zh: "UNIQLO 服飾", emoji: "👕", switchZh: "👕 UNIQLO 服飾", builder: "apparel", singleFloor: true, overviewZh: "全店總覽",
    subtitle: "紅白 UNIQLO 招牌＋模特兒・衣架・尺寸桌＋試衣間・全身鏡・改褲長＋RFID 自助結帳",
    name: { ja: J("ユニクロ", "ユニクロ", "yunikuro"), id: { text: "UNIQLO" }, en: { text: "UNIQLO" } },
    views: { all: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] }, A: { pos: [8.8, 11.0, 15.5], target: [1.6, 0.6, -0.3] } },
    floors: [{ id: "A", zh: "UNIQLO 服飾", emoji: "👕", level: 0 }],
    rooms: [
      { id: "ap_display", floor: "A", zh: "展示・選購區", emoji: "👕", bounds: [-6.3, -1.6, 1.6, 5.0], view: { pos: [0.8, 4.4, 4.0], target: [-2.4, 1.0, 0.2] }, name: { ja: J("ディスプレイ・売り場", "ディスプレイ・うりば", "disupurei uriba"), id: { text: "Area Pajangan & Pilihan" }, en: { text: "Display & Shopping Area" } } },
      { id: "ap_fitting", floor: "A", zh: "試穿・修改區", emoji: "🪞", bounds: [-6.3, -4.8, 1.6, -1.6], view: { pos: [-0.8, 4.0, 1.0], target: [-2.6, 1.0, -3.6] }, name: { ja: J("試着・裾上げ", "しちゃく・すそあげ", "shichaku susoage"), id: { text: "Ruang Pas & Potong Celana" }, en: { text: "Fitting & Hemming" } } },
      { id: "ap_checkout", floor: "A", zh: "自助結帳・免稅區", emoji: "🧾", bounds: [1.6, -4.8, 6.3, 5.0], view: { pos: [1.6, 3.8, 1.2], target: [4.2, 1.1, -3.6] }, name: { ja: J("セルフレジ・免税", "セルフレジ・めんぜい", "serufu reji menzei"), id: { text: "Kasir Mandiri & Bebas Pajak" }, en: { text: "Self-Checkout & Tax-Free" } } },
    ],
  },
  {
    id: "transit", parent: "transit", zh: "交通", emoji: "🚆", switchZh: "🚆 JR／地鐵車站", builder: "station", singleFloor: true, overviewZh: "全站總覽",
    subtitle: "JR 綠白站名看板＋券売機・ICカード・改札機・駅員室＋コインロッカー・発車案内・のりかえ案内＋月台点字ブロック・ホームドア・山手線電車",
    name: { ja: J("駅", "えき", "eki"), id: { text: "Stasiun" }, en: { text: "Station" } },
    views: { all: { pos: [9.2, 11.6, 16.0], target: [0.6, 0.8, -0.4] }, T: { pos: [9.2, 11.6, 16.0], target: [0.6, 0.8, -0.4] } },
    floors: [{ id: "T", zh: "JR／地鐵車站", emoji: "🚆", level: 0 }],
    rooms: [
      { id: "tr_ticket", floor: "T", zh: "售票・剪票口區", emoji: "🎫", bounds: [-6.5, -0.6, -0.8, 5.0], view: { pos: [-1.0, 4.6, 6.2], target: [-3.8, 0.9, 2.0] }, name: { ja: J("きっぷ・改札", "きっぷ・かいさつ", "kippu kaisatsu"), id: { text: "Tiket & Gerbang" }, en: { text: "Tickets & Gates" } } },
      { id: "tr_hall", floor: "T", zh: "大廳・指示區", emoji: "🛅", bounds: [-0.8, -0.6, 6.5, 5.0], view: { pos: [1.0, 4.6, 6.4], target: [3.4, 1.2, 1.8] }, name: { ja: J("コンコース・案内", "コンコース・あんない", "konkoosu annai"), id: { text: "Aula & Petunjuk" }, en: { text: "Concourse & Signs" } } },
      { id: "tr_platform", floor: "T", zh: "月台・電車區", emoji: "🚃", bounds: [-6.5, -5.6, 6.5, -0.6], view: { pos: [1.5, 5.2, 3.2], target: [0.0, 1.0, -3.6] }, name: { ja: J("ホーム・電車", "ホーム・でんしゃ", "hoomu densha"), id: { text: "Peron & Kereta" }, en: { text: "Platform & Train" } } },
    ],
  },
  {
    id: "airport", parent: "transit", zh: "機場報到登機", emoji: "✈️", switchZh: "✈️ 機場報到登機", builder: "airport", singleFloor: true, overviewZh: "全館總覽",
    subtitle: "INTERNATIONAL TERMINAL 航廈招牌＋報到櫃檯・行李託運・登機證護照＋保安検査・出国審査＋搭乗口・行李轉盤・税関",
    name: { ja: J("空港", "くうこう", "kuukou"), id: { text: "Bandara" }, en: { text: "Airport" } },
    views: { all: { pos: [9.2, 11.6, 16.0], target: [0.4, 0.8, -0.2] }, Q: { pos: [9.2, 11.6, 16.0], target: [0.4, 0.8, -0.2] } },
    floors: [{ id: "Q", zh: "機場報到登機", emoji: "✈️", level: 0 }],
    rooms: [
      { id: "ar_checkin", floor: "Q", zh: "報到・行李託運區", emoji: "🧳", bounds: [-6.5, -5.2, 1.6, -1.6], view: { pos: [-1.2, 4.6, 1.6], target: [-2.6, 1.0, -3.6] }, name: { ja: J("チェックイン・手荷物", "チェックイン・てにもつ", "chekkuin tenimotsu"), id: { text: "Check-in & Bagasi" }, en: { text: "Check-in & Baggage" } } },
      { id: "ar_security", floor: "Q", zh: "安檢・出境審查區", emoji: "🛂", bounds: [1.6, -5.2, 6.5, 5.2], view: { pos: [0.6, 4.8, 2.6], target: [4.2, 1.1, -2.0] }, name: { ja: J("保安検査・出国審査", "ほあんけんさ・しゅっこくしんさ", "hoan kensa shukkoku shinsa"), id: { text: "Keamanan & Imigrasi" }, en: { text: "Security & Immigration" } } },
      { id: "ar_arrival", floor: "Q", zh: "登機門・入境領行李區", emoji: "🛫", bounds: [-6.5, -1.6, 1.6, 5.2], view: { pos: [0.4, 4.8, 7.4], target: [-2.8, 0.9, 2.2] }, name: { ja: J("搭乗口・到着", "とうじょうぐち・とうちゃく", "toujouguchi touchaku"), id: { text: "Gerbang & Kedatangan" }, en: { text: "Gate & Arrival" } } },
    ],
  },
  {
    id: "taxi", parent: "transit", zh: "計程車・叫車", emoji: "🚕", switchZh: "🚕 計程車・叫車", builder: "taxi", singleFloor: true, overviewZh: "全區總覽",
    subtitle: "黃色 TAXI のりば 招牌＋計程車・タクシー乗り場・配車アプリ・ベンチ＋自動ドア・後部座席・運転席・トランク＋料金メーター・カーナビ・決済端末・領収書",
    name: { ja: J("タクシー", "タクシー", "takushii"), id: { text: "Taksi" }, en: { text: "Taxi" } },
    views: { all: { pos: [9.2, 11.6, 16.0], target: [0.2, 0.8, -0.2] }, X: { pos: [9.2, 11.6, 16.0], target: [0.2, 0.8, -0.2] } },
    floors: [{ id: "X", zh: "計程車・叫車", emoji: "🚕", level: 0 }],
    rooms: [
      { id: "tx_stand", floor: "X", zh: "招呼站・叫車區", emoji: "🚕", bounds: [-6.5, 1.4, 6.5, 5.2], view: { pos: [0.4, 5.0, 8.6], target: [-0.2, 1.0, 2.2] }, name: { ja: J("乗り場・配車", "のりば・はいしゃ", "noriba haisha"), id: { text: "Pangkalan & Pesan Taksi" }, en: { text: "Taxi Stand & Ride-hail" } } },
      { id: "tx_cabin", floor: "X", zh: "上車・座位區", emoji: "💺", bounds: [-3.2, -2.2, 3.0, 1.4], view: { pos: [1.2, 4.4, 4.2], target: [-0.2, 0.9, -0.8] }, name: { ja: J("乗車・座席", "じょうしゃ・ざせき", "jousha zaseki"), id: { text: "Naik & Tempat Duduk" }, en: { text: "Boarding & Seats" } } },
      { id: "tx_pay", floor: "X", zh: "車資・付款區", emoji: "💴", bounds: [-2.2, -1.8, 1.4, 0.4], view: { pos: [0.8, 3.6, 2.6], target: [-0.4, 1.0, -0.7] }, name: { ja: J("料金・支払い", "りょうきん・しはらい", "ryoukin shiharai"), id: { text: "Tarif & Pembayaran" }, en: { text: "Fare & Payment" } } },
    ],
  },
  {
    id: "bus", parent: "transit", zh: "公車・巴士站", emoji: "🚌", switchZh: "🚌 公車・巴士站", builder: "bus", singleFloor: true, overviewZh: "全區總覽",
    subtitle: "藍白 BUS STOP バス停 招牌＋公車・バス停・時刻表・ベンチ＋運転席・整理券・ICカードリーダー・運賃箱＋運賃表・降車ボタン・つり革・優先席",
    name: { ja: J("バス", "バス", "basu"), id: { text: "Bus" }, en: { text: "Bus" } },
    views: { all: { pos: [9.2, 11.6, 16.0], target: [0.2, 0.8, -0.2] }, Y: { pos: [9.2, 11.6, 16.0], target: [0.2, 0.8, -0.2] } },
    floors: [{ id: "Y", zh: "公車・巴士站", emoji: "🚌", level: 0 }],
    rooms: [
      { id: "bs_stop", floor: "Y", zh: "公車站・候車區", emoji: "🚏", bounds: [-6.5, 0.9, 6.5, 5.2], view: { pos: [1.0, 7.0, 8.6], target: [-0.4, 1.0, 1.6] }, name: { ja: J("バス停・待合", "バスてい・まちあい", "basutei machiai"), id: { text: "Halte & Ruang Tunggu" }, en: { text: "Bus Stop & Waiting" } } },
      { id: "bs_board", floor: "Y", zh: "上車・整理券區", emoji: "🎫", bounds: [-4.6, -2.0, 3.8, 0.9], view: { pos: [1.6, 7.6, 5.2], target: [-0.3, 0.9, -0.6] }, name: { ja: J("乗車・整理券", "じょうしゃ・せいりけん", "jousha seiriken"), id: { text: "Naik & Tiket Nomor" }, en: { text: "Boarding & Numbered Ticket" } } },
      { id: "bs_ride", floor: "Y", zh: "車內・下車區", emoji: "🔔", bounds: [-3.4, -1.9, 2.4, 0.9], view: { pos: [1.2, 7.2, 4.6], target: [-0.4, 1.0, -0.6] }, name: { ja: J("車内・降車", "しゃない・こうしゃ", "shanai kousha"), id: { text: "Dalam Bus & Turun" }, en: { text: "Inside the Bus & Getting Off" } } },
    ],
  },
];
export const CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
// 🍜 餐廳的店型（拉麵食堂／藏壽司／すき家…）。新店型：加一個 parent: "restaurant" 的分類＋場景建構器即可。
export const RESTAURANT_TYPES = CATEGORIES.filter((c) => c.parent === "restaurant");
// 任何大分類底下的子店型（parent 指向大分類 id；大分類本身 parent === id 也算一個子店型）。
export const subtypesOf = (parentId) => CATEGORIES.filter((c) => c.parent === parentId);
// 子分類 → 所屬大分類 id
export const topOf = (cid) => CATEGORY[cid]?.parent || cid;
export const TOP_CATEGORIES = CATEGORIES.filter((c) => !c.parent || c.parent === c.id);
