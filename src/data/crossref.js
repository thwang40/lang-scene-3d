// 例句「同詞延伸」：每句例句的動詞／名詞詞條（由人工整理的詞庫比對，不用停用詞過濾，所以不會把「の」「the」「di」當成詞）。
// xrefFor(lang, objId, i) → { verbs:[{key, links:[{o,i}]}], nouns:[{key, links:[{o,i}]}] }；links 已排除自己這個物品，以物品去重。
import { OBJECTS } from "./vocab.js";

// ---- 詞庫：[詞條, 比對式]；先寫的先比對（較具體的放前面）。比對到的範圍會被「吃掉」，避免重複計算。
const JA_V = [ ["確かめる", "確かめる"], ["呼ぶ", "呼ぶ"], ["決める", "決める"], ["頼む", "頼む"], ["重ねる", "重ねる"], ["注ぐ", "注ぐ"], ["払う", "払う"], ["しまう", "しまう"], ["洗う", "洗う"], ["待つ", "待つ"], ["選ぶ", "選ぶ"], ["案内する", "案内され|案内する"], ["撮る", "撮る"], ["立つ", "立つ"], ["戻す", "戻す"], ["持つ", "持つ"], ["置く", "置く"],
  ["乗る", "乗る"], ["降りる", "降りる"], ["開ける", "開ける|開く"], ["閉める", "閉める"], ["閉じる", "閉じる"], ["つける", "(?<!気を)つける"], ["消す", "消す"],
  ["止める", "止める|止まる"], ["入れる", "入れる"], ["出す", "出す"], ["洗う", "洗う"], ["見る", "見る"], ["読む", "読む"], ["座る", "座る"],
  ["寝る", "寝る"], ["着る", "着る"], ["脱ぐ", "脱ぐ"], ["履く", "履く"], ["かぶる", "かぶる"], ["使う", "使う"], ["押す", "押す"],
  ["掃除する", "掃除する|きれいにする|掃く"], ["かける", "かける|掛ける"], ["置く", "置く"], ["もらう", "もらう"], ["持つ", "持つ|持って"], ["行く", "行く"],
  ["来る", "来る"], ["運ぶ", "運ぶ"], ["上る", "上る"], ["休む", "休む"], ["食べる", "食べる"], ["飲む", "飲む"], ["作る", "作る"], ["弾く", "弾く"],
  ["歌う", "歌う"], ["遊ぶ", "遊ぶ"], ["干す", "干す"], ["乾く", "乾く|乾かす"], ["たたむ", "たたむ"], ["やる", "やる"], ["替える", "替える"],
  ["直す", "直す"], ["集める", "集める"], ["片付ける", "片付ける"], ["買う", "買う"], ["起きる", "起きる"], ["勉強する", "勉強する"], ["運動する", "運動する"],
  ["走る", "走る"], ["磨く", "磨く"], ["拭く", "拭く|ふく"], ["浴びる", "浴びる"], ["回す", "回す"], ["立てる", "立てる"], ["照らす", "照らす"],
  ["沸かす", "沸かす"], ["合わせる", "合わせる"], ["あげる", "あげる"], ["いただく", "いただく"], ["抱く", "抱く"], ["洗濯する", "洗濯をする|洗濯する"],
  ["書く", "書く"], ["空く", "空いて|空く"], ["出る", "出る"], ["さす", "さす"], ["探す", "探す"], ["並べる", "並べる"], ["取る", "取る"], ["入る", "入って|入る"], ["寄せる", "寄せる"], ["壊れる", "壊れる"], ["払う", "払う"], ["注文する", "注文する"], ["選ぶ", "選ぶ"], ["寄る", "寄る"], ["渡す", "渡す"], ["受け取る", "受け取る"], ["送る", "送る"], ["おろす", "おろす"], ["確認する", "確認する"], ["予約する", "予約する"], ["散歩する", "散歩する"], ["待つ", "待つ"], ["歩く", "歩く"], ["休む", "休む"], ["並ぶ", "並ぶ"], ["支払う", "支払う"], ["温める", "温める"], ["測る", "測る"], ["貼る", "貼る"], ["数える", "数える"], ["滑る", "滑る"], ["握る", "握る"], ["戻す", "戻す"], ["借りる", "借りる"], ["返す", "返す"], ["点検する", "点検する"],
];
const JA_N = [ "ウェイティングリスト", "看板メニュー", "待合ベンチ", "傘立て", "消毒液", "メニュー", "注文タブレット", "コップ", "箸立て", "ナプキン入れ", "ナプキン", "調味料入れ", "荷物かご", "ラーメン", "れんげ", "湯のみ", "小皿", "デザート皿", "プリン", "持ち帰り用の箱", "カウンター", "受け渡し口", "厨房", "水差し", "おしぼり", "レジ", "伝票入れ", "カード端末", "レシート", "洗面所の洗面台", "店員", "餃子", "スープ", "入口・待合", "客席", "料理", "レジ・トイレ","車", "バイク", "自転車", "ドア", "窓", "水", "お湯", "服", "靴", "靴箱", "スリッパ", "傘", "鍵|かぎ", "鏡", "ソファ", "テレビ", "テーブル", "椅子|いす", "時計", "電気",
  "冷蔵庫", "冷凍庫", "牛乳", "コンロ", "火", "流し", "お皿", "手", "顔", "歯", "歯ブラシ", "タオル", "ベッド", "枕", "机", "パソコン", ["本", "(?<!日)本"], "メール", "洗濯機", "乾燥機", "洗剤",
  "かご", "箱", "工具箱", "掃除機", "ほうき", "はしご", "階段", "部屋", "庭", "ベランダ", "ガレージ", "リモコン", "ヘルメット", "タイヤ", "ボタン", "エレベーター", "おもちゃ",
  "ぬいぐるみ", "かばん", "教科書", "地球儀", "仏壇", "お線香", "香炉", "ろうそく", "果物", "映画", "プロジェクター", "給湯器", "懐中電灯", "ごみ", "スープ", "りんご", "お茶",
  "花", "木", "鉢植え", "カーテン", "スーツケース", "ギター", "歌", "エアコン", "扇風機", "除湿機", "アイス", "新聞", "ペン", "じょうろ", "ポスト", "手紙", "アイロン", "鍋", "コップ",
  "トイレ", "ベンチ", "葉", "灰", "壁", "雨", "ランニングマシン", "クローゼット", "お供え物", "道具", "日本", "湿気", "駐車場", "地下室", "玄関", "リビング", "台所", "物置", "寝室", "子ども部屋", "洗濯室", "仏間", "三階", "夕ご飯", "地下", "旅行", "ローソン", "カフェ", "パン屋", "病院", "薬局", "駅", "公園", "郵便局", "銀行", "クリーニング", "美容院", "町", "パン", "コーヒー", "薬", "電車", "お金", "カード", "切手", "荷物", "買い物かご", "レジ", "弁当", "おにぎり", "冷蔵ケース", "レシート", "メニュー", "カウンター", "ケーキ", "医者", "体温計", "受付", "マスク", "券売機", "改札", "ホーム", "切符", "滑り台", "ブランコ", "噴水", "郵便ポスト", "小包", "封筒", "ATM", "現金", "学校"];

const ID_V = [ ["tulis", "tulis|menulis"], ["cek", "cek|mengecek"], ["panggil", "panggil|memanggil"], ["pilih", "pilih|memilih"], ["pesan", "pesan|memesan"], ["tuang", "tuang|menuang|menuangkan"], ["bayar", "bayar|membayar"], ["tunggu", "tunggu|menunggu"], ["minta", "minta|meminta"], ["kembalikan", "kembalikan|mengembalikan"], ["cuci", "cuci|mencuci"], ["lihat", "lihat|melihat"], ["makan", "makan"], ["minum", "minum"],
  ["buka", "buka|membuka|terbuka"], ["tutup", "tutup|menutup"], ["nyalakan", "nyalakan|menyalakan"], ["matikan", "matikan|mematikan"], ["naik", "naik"], ["turun", "turun"],
  ["masukkan", "masukkan|memasukkan"], ["keluarkan", "keluarkan|mengeluarkan|keluarin"], ["keluar", "keluar"], ["masuk", "masuk"], ["ambil", "ambil"], ["cuci", "cuci|mencuci"], ["bersihkan", "bersihkan|membersihkan"],
  ["taruh", "taruh|meletakkan"], ["gantung", "gantung|menggantung"], ["pakai", "(?<=aku )(?:pakai|memakai)"], ["lepas", "lepas|melepas"], ["tekan", "tekan|menekan|ditekan"], ["gosok", "gosok|menggosok"], ["cari", "cari|mencari"], ["tata", "tata|menata"], ["kurangi", "kurangi|mengurangi"],
  ["duduk", "duduk"], ["tidur", "tidur"], ["baca", "baca|membaca"], ["nonton", "nonton|menonton"], ["lihat", "lihat|melihat"], ["cek", "cek"], ["kunci", "(?<=aku )kunci|mengunci"],
  ["siram", "siram|menyiram"], ["bawa", "bawa|membawa"], ["angkat", "angkat|mengangkat"], ["isi", "isi|mengisi"], ["ganti", "ganti|mengganti"], ["parkir", "parkir"],
  ["main", "main|bermain"], ["nyanyi", "nyanyi|menyanyi"], ["masak", "masak|memasak"], ["makan", "makan"], ["minum", "minum"], ["lap", "lap|mengelap"], ["jemur", "jemur"],
  ["lipat", "lipat|melipat"], ["keringkan", "keringkan|mengeringkan"], ["kering", "kering"], ["setrika", "setrika|menyetrika"], ["sedot", "menyedot|nyedot|sedot"], ["sapu", "menyapu|sapu"],
  ["kumpulkan", "kumpulkan|mengumpulkan"], ["beresin", "beresin|merapikan"], ["peluk", "peluk|memeluk"], ["beli", "beli|membeli"], ["periksa", "periksa|memeriksa"],
  ["putar", "putar|memutar"], ["lari", "lari"], ["olahraga", "olahraga"], ["belajar", "belajar"], ["tulis", "tulis|menulis|nulis"], ["bangun", "bangun"], ["pergi", "pergi"],
  ["santai", "santai"], ["istirahat", "istirahat"], ["panaskan", "panaskan|memanaskan"], ["perbaiki", "perbaiki|memperbaiki"], ["berdoa", "berdoa"], ["tancapkan", "tancapkan|menancapkan"],
  ["persembahkan", "persembahkan|mempersembahkan"], ["mandi", "mandi"], ["mundur", "mundur(?:in)?|memundurkan|mundurkan"], ["maju", "maju(?:in)?|memajukan"], ["berhenti", "berhenti"], ["minggir", "minggir"], ["pasang", "pasang|memasang"], ["sorot", "sorot|menyorot"], ["bayar", "bayar|membayar"], ["pesan", "pesan|memesan"], ["pilih", "pilih|memilih"], ["mampir", "mampir"], ["kirim", "kirim|mengirim"], ["tunggu", "tunggu|menunggu"], ["jalan", "jalan|berjalan"], ["tarik", "tarik|menarik"], ["potong", "potong|memotong"], ["antre", "antre"], ["ukur", "ukur|mengukur"], ["tempel", "tempel|menempel"], ["hitung", "hitung|menghitung"], ["pinjam", "pinjam|meminjam"], ["kembalikan", "kembalikan|mengembalikan"], ["meluncur", "meluncur"], ["minta", "minta"],
];
const ID_N = [ "daftar tunggu", "papan menu", "bangku tunggu", "tempat payung", "hand sanitizer", "menu", "meja makan", "tablet pesanan", "gelas", "tempat alat makan", "kotak tisu", "rak bumbu", "keranjang tas", "ramen", "sendok bebek", "cangkir teh", "piring kecil", "piring pencuci mulut", "kotak bawa pulang", "kursi bar", "tempat penyajian", "dapur", "teko air", "handuk hangat", "mesin kasir", "map tagihan", "mesin kartu", "struk", "wastafel toilet", "pelayan", "gyoza", "kuah", "pintu masuk", "area meja makan", "hidangan", "konter", "kasir & toilet","pintu garasi", "pintu", "jendela", "air", "baju", "sepatu", "rak sepatu", "sandal", "payung", "kunci", "cermin", "sofa", "TV", "meja", "kursi", "jam", "lampu", "kulkas", "freezer", "susu", "kompor",
  "bak cuci", "piring", "tangan", "muka", "gigi", "sikat gigi", "handuk", "tempat tidur", "kasur", "bantal", "buku", "komputer", "mesin cuci", "mesin pengering", "deterjen", "keranjang", "kardus",
  "kotak perkakas", "tangga lipat", "tangga", "kamar", "taman", "balkon", "garasi", "remote", "helm", "ban", "tombol", "lift", "mainan", "boneka", "tas", "mobil", "motor", "sepeda", "gorden",
  "koper", "gitar", "lilin", "dupa", "sampah", "bunga", "pohon", "teh", "sup", "apel", "film", "email", "penyiram", "panci", "gelas", "toilet", "wastafel", "es krim", "pemanas air", "senter",
  "proyektor", "setrika", "tanaman pot", "bohlam", "lemari", "dinding", "buah", "abu", "altar", "koran", "pulpen", "surat", "kotak surat", "scooter", "lantai", "treadmill", "bola dunia", "tisu toilet", "tempat dupa", "alat pengering udara", "sekolah", "tempat sampah", "basement", "alat", "Jepang", "kelembapan", "tempat parkir", "halaman depan", "ruang bawah tanah", "pintu masuk", "ruang tamu", "dapur", "gudang", "kamar tidur utama", "kamar anak", "ruang cuci", "ruang altar", "lantai tiga", "Indomaret", "kafe", "toko roti", "klinik", "apotek", "stasiun", "kantor pos", "bank", "laundry", "salon", "lingkungan", "roti", "kopi", "obat", "kereta", "uang", "kartu", "paket", "keranjang belanja", "kasir", "nasi kotak", "onigiri", "kulkas minuman", "struk", "menu", "meja kasir", "kue", "dokter", "termometer", "meja pendaftaran", "masker", "mesin tiket", "gerbang tiket", "peron", "tiket kereta", "perosotan", "ayunan", "air mancur", "kotak pos", "amplop", "ATM", "uang tunai", "makan malam"];

const EN_V = [ ["check", "checks?"], ["call", "calls?"], ["choose", "choose"], ["order", "(?<!\w)orders?(?! tablet)"], ["pour", "pours?"], ["pay", "pays?"], ["wait", "waits?"], ["ask", "asks?"], ["eat", "eats?|eating"], ["drink", "drinks?"], ["look", "looks?"], ["put", "puts?"], ["take", "takes?"], ["hold", "holds?"], ["stack", "stacks?"], ["wipe", "wipes?"],
  ["turn on", "turns? on|turned on"], ["turn off", "turns? off"], ["get in", "get in"], ["get out of", "get out of"], ["ride", "ride"], ["park", "park"], ["put on", "put on"],
  ["take off", "take off"], ["take out", "take out|get (?:the |your |my )?\\w+ out(?! of)"], ["put away", "put away"], ["put", "put(?! on| away| up)|place"], ["take", "take(?! off| out)"], ["pick up", "pick up"], ["pump up", "pump up"],
  ["open", "opens?"], ["close", "close"], ["go into", "go into"], ["go up", "go up"], ["tidy up", "tidy up"], ["step out", "step out"], ["walk up", "walk up"], ["pull out", "pull (?:\\w+ ){0,3}?out"], ["go down", "go down"], ["go", "go(?:ing)?(?! up| down)"], ["check", "check"], ["watch", "watch"], ["look", "look(?! up| for)"],
  ["sit", "sit"], ["have a seat", "have a seat"], ["sleep", "sleep"], ["wash", "wash"], ["clean", "(?<=i )clean"], ["wipe", "wipe"], ["dry", "(?<=i )dry|(?<=things )dry|(?<=to )dry"],
  ["hang", "hang"], ["fold", "fold"], ["use", "use"], ["read", "read"], ["write", "write"], ["play", "play"], ["sing", "sing"], ["sweep", "sweep"], ["gather", "gather"],
  ["carry", "carry"], ["fix", "fix"], ["change", "change"], ["fill", "fill"], ["water", "(?<=i )water"], ["heat", "heat"], ["brush", "brush"], ["iron", "(?<=i )iron"],
  ["vacuum", "(?<=i )vacuum"], ["lock", "lock"], ["light up", "light up"], ["light", "(?<=i )light"], ["blow out", "blow out"], ["offer", "offer"], ["pray", "pray"], ["hug", "hug"],
  ["spin", "spin"], ["buy", "buy"], ["add", "add"], ["get up", "get up"], ["get dressed", "get dressed"], ["relax", "relax"], ["rest", "rest"], ["drink", "drink"], ["eat", "eat"],
  ["make", "make"], ["pack", "pack"], ["back up", "back (?:\\w+ )*up"], ["pull over", "pull over"], ["move", "move"], ["have", "have(?! gotten)"], ["study", "study"], ["exercise", "exercise"], ["run", "run"],
  ["press", "press"], ["climb down", "climb down"], ["climb", "climb"], ["look for", "look for"], ["arrange", "arrange"], ["remove", "remove"], ["put up", "put up"], ["share", "share"], ["pay", "pay"], ["order", "order"], ["choose", "choose|pick out"], ["stop by", "stop by"], ["send", "send"], ["mail", "mail"], ["wait", "wait"], ["walk", "walk"], ["withdraw", "withdraw"], ["book", "book"], ["stroll", "stroll"], ["line up", "line up"], ["heat", "heat"], ["measure", "measure"], ["count", "count"], ["borrow", "borrow"], ["return", "return"], ["slide", "slide"], ["board", "board"], ["insert", "insert"], ["love", "love"],
];
const EN_N = [ "waiting list", "menu board", "waiting bench", "umbrella stand", "hand sanitizer", "menu", "dining table", "order tablet", "glass", "cutlery holder", "napkin box", "napkin", "condiment rack", "bag basket", "ramen", "soup spoon", "tea cup", "small plate", "dessert plate", "takeout box", "bar stool", "kitchen pass", "kitchen", "water pitcher", "hot towel", "cash register", "bill folder", "card terminal", "receipt", "restroom sink", "staff", "gyoza", "soup", "entrance", "dining area", "food", "counter", "checkout & restroom","car", "garage gate", "garage door", "door", "window", "water heater", "water", "clothes", "shoe rack", "shoe", "slipper", "umbrella", "key", "mirror", "sofa", "TV", "table", "desk", "chair", "clock",
  "light bulb", "light", "fridge", "freezer", "milk", "stove", "sink", "plate", "hand", "face", "tooth|teeth", "toothbrush", "towel", "bed", "pillow", "computer", "book", "email", "washing machine",
  "dryer", "detergent", "basket", "box", "toolbox", "vacuum", "broom", "ladder", "stairs", "room", "garden", "balcony", "remote", "helmet", "tire", "button", "elevator", "toy", "teddy bear",
  "school bag", "textbook", "globe", "altar", "incense", "burner", "candle", "fruit", "movie", "projector", "flashlight", "trash", "soup", "apple", "tea", "flower", "tree", "potted plant",
  "curtain", "suitcase", "guitar", "song", "AC", "fan", "dehumidifier", "ice cream", "newspaper", "pen", "watering can", "mailbox", "letter", "iron", "pot", "cup|glass", "bathroom", "bench",
  "leaves", "ash", "wall", "scooter", "bike", "treadmill", "floor", "toilet paper", "wardrobe", "bunk", "lamp", "offering fruit", "trip", "shower", "bathroom", "tool", "Japan", "humidity", "parking lot", "front yard", "basement", "entrance", "living room", "kitchen", "storage room", "master bedroom", "kids' room", "laundry room", "altar room", "third floor", "supermarket", "cafe", "bakery", "clinic", "pharmacy", "station", "park", "post office", "bank", "dry cleaner", "hair salon", "town", "bread", "coffee", "medicine", "train", "cash", "card", "parcel", "shopping basket", "cash register", "bento box", "rice ball", "drink cooler", "receipt", "menu", "counter", "cake", "doctor", "thermometer", "reception desk", "face mask", "ticket machine", "ticket gate", "platform", "train ticket", "slide", "swing", "fountain", "postbox", "envelope", "ATM", "dinner"];

// ---- 比對
const mk = (arr, flags) => arr.map((a) => { const [k, re] = Array.isArray(a) ? a : [a.split("|")[0], a]; return { k, re }; });
function compile(list, lang, noun) {
  const items = mk(list), out = items.map(({ k, re }) => {
    let src = re;
    if (lang === "ja") src = "(?:" + src + ")";
    else if (noun) src = "\\b(?:" + src.split("|").map((x) => x + (lang === "en" && !/s$/.test(x) ? "(?:e?s)?" : lang === "id" ? "(?:nya)?" : "")).join("|") + ")\\b";
    else src = "\\b(?:" + src + ")\\b";
    return { k, re: new RegExp(src, lang === "ja" ? "g" : "gi"), len: k.length };
  });
  return noun ? out.sort((a, b) => b.len - a.len || 0) : out;
}
const LEX = {};
for (const l of ["ja", "id", "en"]) { const [V, N] = l === "ja" ? [JA_V, JA_N] : l === "id" ? [ID_V, ID_N] : [EN_V, EN_N]; LEX[l] = { V: compile(V, l, false), N: compile(N, l, true) }; }

function extract(text, lang) {
  const used = new Array(text.length).fill(false), verbs = [], nouns = [];
  const run = (list, into) => { for (const { k, re } of list) { re.lastIndex = 0; let m; while ((m = re.exec(text))) { if (!m[0]) { re.lastIndex++; continue; } const a = m.index, b = a + m[0].length; let clash = false; for (let x = a; x < b; x++) if (used[x]) clash = true; if (clash) continue; for (let x = a; x < b; x++) used[x] = true; if (!into.includes(k)) into.push(k); } } };
  run(LEX[lang].V, verbs); run(LEX[lang].N, nouns); return { verbs, nouns };
}
const srcText = (p, lang) => (lang === "ja" ? p.ja.dictText || p.ja.text : p[lang].text).replace(/[。、？！?!,.]/g, " ");

const IDX = {}; // lang -> { phr: Map("obj.i" -> {verbs,nouns}), v: Map(term -> [{o,i}]), n: Map(term -> [{o,i}]) }
for (const lang of ["ja", "id", "en"]) {
  const phr = new Map(), v = new Map(), n = new Map(), add = (m, k, o, i) => { if (!m.has(k)) m.set(k, []); m.get(k).push({ o, i }); };
  for (const o of OBJECTS) {
    // 物品本身的名稱也算名詞出處（i = -1）
    const nameText = (o.w[lang]?.text || "").replace(/[。、]/g, " ");
    const nm = extract(nameText, lang); for (const k of nm.nouns) if (nameText.length) add(n, k, o.id, -1);
    o.ph.forEach((p, i) => { if (!p[lang]) return; const e = extract(srcText(p, lang), lang); phr.set(o.id + "." + i, e); e.verbs.forEach((k) => add(v, k, o.id, i)); e.nouns.forEach((k) => add(n, k, o.id, i)); });
  }
  IDX[lang] = { phr, v, n };
}
const ROOM = Object.fromEntries(OBJECTS.map((o) => [o.id, o.room]));
function links(map, k, self) { const seen = new Map(); for (const x of map.get(k) || []) { if (x.o === self) continue; const cur = seen.get(x.o); if (!cur || (cur.i < 0 && x.i >= 0)) seen.set(x.o, x); } return [...seen.values()]; }
export function xrefFor(lang, objId, i) {
  const I = IDX[lang], e = I?.phr.get(objId + "." + i); if (!e) return { verbs: [], nouns: [] };
  const g = (ks, map) => ks.map((k) => ({ key: k, links: links(map, k, objId).map((x) => ({ o: x.o, i: x.i, room: ROOM[x.o] })) })).filter((x) => x.links.length).sort((a, b) => b.links.length - a.links.length);
  return { verbs: g(e.verbs, I.v), nouns: g(e.nouns, I.n) };
}
// 稽核用：回傳每個語言的統計與每句的詞條
export function xrefAudit() {
  const out = {};
  for (const lang of ["ja", "id", "en"]) { const I = IDX[lang]; const vs = [...I.v.keys()], ns = [...I.n.keys()];
    const lv = vs.filter((k) => new Set(I.v.get(k).map((x) => x.o)).size > 1), ln = ns.filter((k) => new Set(I.n.get(k).map((x) => x.o)).size > 1);
    out[lang] = { phrases: I.phr.size, noVerb: [...I.phr].filter(([, e]) => !e.verbs.length).map(([k]) => k), verbsLinked: lv.length, verbsTotal: vs.length, nounsLinked: ln.length, nounsTotal: ns.length,
      verbObjs: Object.fromEntries(lv.map((k) => [k, new Set(I.v.get(k).map((x) => x.o)).size])), nounObjs: Object.fromEntries(ln.map((k) => [k, new Set(I.n.get(k).map((x) => x.o)).size])),
      phrWithLinks: [...I.phr.keys()].filter((k) => { const [o, i] = k.split("."); const r = xrefFor(lang, o, +i); return r.verbs.length || r.nouns.length; }).length, per: Object.fromEntries([...I.phr].map(([k, e]) => [k, e.verbs.join(",") + " / " + e.nouns.join(",")])) }; }
  return out;
}
