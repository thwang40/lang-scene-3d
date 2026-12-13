// 物品單字＋常用短句。每個語言 code 一個欄位；日文另有 reading（假名）與 romaji。
// level：日文 "N5"；少數居家必備但不在 N5 字表的字標 "N5+"（句型仍是 N5）。
const J = (text, reading, romaji) => ({ text, reading, romaji });
const P = (zh, ja, id, en) => ({ zh, ja, id: { text: id }, en: { text: en } });
const O = (id, room, zh, emoji, jaLevel, ja, idw, en, ph) => ({ id, room, zh, emoji, level: { ja: jaLevel, id: "高頻", en: "日常" }, w: { ja, id: { text: idw }, en: { text: en } }, ph });
export const OBJECTS = [
  // 玄關
  O("door", "entrance", "大門", "🚪", "N5", J("ドア", "ドア", "doa"), "pintu", "door", [
    P("開門。", J("ドアを開けます。", "ドアを あけます。", "doa o akemasu."), "Saya buka pintunya.", "I'll open the door."),
    P("請關門。", J("ドアを閉めてください。", "ドアを しめて ください。", "doa o shimete kudasai."), "Tolong tutup pintunya.", "Please close the door.")]),
  O("shoes", "entrance", "鞋子", "👟", "N5", J("靴", "くつ", "kutsu"), "sepatu", "shoes", [
    P("脫鞋。", J("靴を脱ぎます。", "くつを ぬぎます。", "kutsu o nugimasu."), "Saya lepas sepatu.", "I take off my shoes."),
    P("穿鞋。", J("靴を履きます。", "くつを はきます。", "kutsu o hakimasu."), "Saya pakai sepatu.", "I put on my shoes.")]),
  O("shoe_rack", "entrance", "鞋櫃", "🗄️", "N5+", J("靴箱", "くつばこ", "kutsubako"), "rak sepatu", "shoe rack", [
    P("請把鞋子放進鞋櫃。", J("靴を靴箱に入れてください。", "くつを くつばこに いれて ください。", "kutsu o kutsubako ni irete kudasai."), "Tolong taruh sepatu di rak sepatu.", "Please put your shoes in the shoe rack."),
    P("鞋櫃裡有拖鞋。", J("靴箱にスリッパがあります。", "くつばこに スリッパが あります。", "kutsubako ni surippa ga arimasu."), "Ada sandal di rak sepatu.", "There are slippers in the shoe rack.")]),
  O("keys", "entrance", "鑰匙", "🔑", "N5", J("鍵", "かぎ", "kagi"), "kunci", "keys", [
    P("我的鑰匙在哪裡？", J("鍵はどこですか。", "かぎは どこですか。", "kagi wa doko desu ka."), "Kunci saya di mana?", "Where are my keys?"),
    P("鎖門。", J("鍵をかけます。", "かぎを かけます。", "kagi o kakemasu."), "Saya kunci pintunya.", "I'll lock the door.")]),
  O("umbrella", "entrance", "雨傘", "☂️", "N5", J("傘", "かさ", "kasa"), "payung", "umbrella", [
    P("我帶傘去。", J("傘を持って行きます。", "かさを もって いきます。", "kasa o motte ikimasu."), "Saya bawa payung.", "I'll take an umbrella."),
    P("外面在下雨。", J("外は雨です。", "そとは あめです。", "soto wa ame desu."), "Di luar hujan.", "It's raining outside.")]),
  O("mirror", "entrance", "鏡子", "🪞", "N5+", J("鏡", "かがみ", "kagami"), "cermin", "mirror", [
    P("照鏡子。", J("鏡を見ます。", "かがみを みます。", "kagami o mimasu."), "Saya bercermin.", "I look in the mirror."),
    P("鏡子很乾淨。", J("鏡はきれいです。", "かがみは きれいです。", "kagami wa kirei desu."), "Cerminnya bersih.", "The mirror is clean.")]),
  // 客廳
  O("sofa", "living", "沙發", "🛋️", "N5+", J("ソファ", "ソファ", "sofa"), "sofa", "sofa", [
    P("請坐沙發。", J("ソファに座ってください。", "ソファに すわって ください。", "sofa ni suwatte kudasai."), "Silakan duduk di sofa.", "Please have a seat on the sofa."),
    P("這張沙發很大。", J("このソファは大きいです。", "この ソファは おおきいです。", "kono sofa wa ookii desu."), "Sofa ini besar.", "This sofa is big.")]),
  O("tv", "living", "電視", "📺", "N5", J("テレビ", "テレビ", "terebi"), "televisi", "TV", [
    P("看電視。", J("テレビを見ます。", "テレビを みます。", "terebi o mimasu."), "Saya nonton TV.", "I watch TV."),
    P("請開電視。", J("テレビをつけてください。", "テレビを つけて ください。", "terebi o tsukete kudasai."), "Tolong nyalakan TV.", "Please turn on the TV.")]),
  O("table", "living", "桌子", "🪵", "N5", J("テーブル", "テーブル", "teeburu"), "meja", "table", [
    P("桌上有報紙。", J("テーブルの上に新聞があります。", "テーブルの うえに しんぶんが あります。", "teeburu no ue ni shinbun ga arimasu."), "Ada koran di atas meja.", "There's a newspaper on the table."),
    P("請放在桌上。", J("テーブルに置いてください。", "テーブルに おいて ください。", "teeburu ni oite kudasai."), "Tolong taruh di meja.", "Please put it on the table.")]),
  O("chair", "living", "椅子", "🪑", "N5", J("椅子", "いす", "isu"), "kursi", "chair", [
    P("坐在椅子上。", J("椅子に座ります。", "いすに すわります。", "isu ni suwarimasu."), "Saya duduk di kursi.", "I sit on the chair."),
    P("這張椅子可以坐嗎？", J("この椅子、いいですか。", "この いす、いいですか。", "kono isu, ii desu ka."), "Kursi ini kosong?", "Is this chair free?")]),
  O("clock", "living", "時鐘", "🕰️", "N5", J("時計", "とけい", "tokei"), "jam dinding", "clock", [
    P("現在幾點？", J("今何時ですか。", "いま なんじですか。", "ima nanji desu ka."), "Sekarang jam berapa?", "What time is it now?"),
    P("時鐘在牆上。", J("時計は壁にあります。", "とけいは かべに あります。", "tokei wa kabe ni arimasu."), "Jamnya ada di dinding.", "The clock is on the wall.")]),
  O("window", "living", "窗戶", "🪟", "N5", J("窓", "まど", "mado"), "jendela", "window", [
    P("開窗。", J("窓を開けます。", "まどを あけます。", "mado o akemasu."), "Saya buka jendela.", "I'll open the window."),
    P("請關窗。", J("窓を閉めてください。", "まどを しめて ください。", "mado o shimete kudasai."), "Tolong tutup jendelanya.", "Please close the window.")]),
  O("lamp", "living", "電燈", "💡", "N5", J("電気", "でんき", "denki"), "lampu", "light", [
    P("開燈。", J("電気をつけます。", "でんきを つけます。", "denki o tsukemasu."), "Saya nyalakan lampu.", "I'll turn on the light."),
    P("請關燈。", J("電気を消してください。", "でんきを けして ください。", "denki o keshite kudasai."), "Tolong matikan lampunya.", "Please turn off the light.")]),
  // 廚房
  O("fridge", "kitchen", "冰箱", "🧊", "N5", J("冷蔵庫", "れいぞうこ", "reizouko"), "kulkas", "fridge", [
    P("打開冰箱。", J("冷蔵庫を開けます。", "れいぞうこを あけます。", "reizouko o akemasu."), "Saya buka kulkas.", "I open the fridge."),
    P("冰箱裡有牛奶。", J("冷蔵庫に牛乳があります。", "れいぞうこに ぎゅうにゅうが あります。", "reizouko ni gyuunyuu ga arimasu."), "Ada susu di kulkas.", "There's milk in the fridge.")]),
  O("stove", "kitchen", "瓦斯爐", "🔥", "N5+", J("コンロ", "コンロ", "konro"), "kompor", "stove", [
    P("打開瓦斯爐的火。", J("コンロの火をつけます。", "コンロの ひを つけます。", "konro no hi o tsukemasu."), "Saya nyalakan kompor.", "I turn on the stove."),
    P("很燙，小心。", J("熱いですから、気をつけて。", "あついですから、きを つけて。", "atsui desu kara, ki o tsukete."), "Hati-hati, panas.", "Careful, it's hot.")]),
  O("sink", "kitchen", "水槽", "🚰", "N5+", J("流し", "ながし", "nagashi"), "bak cuci piring", "sink", [
    P("在水槽洗盤子。", J("流しでお皿を洗います。", "ながしで おさらを あらいます。", "nagashi de osara o araimasu."), "Saya cuci piring di bak cuci.", "I wash the dishes in the sink."),
    P("洗手。", J("手を洗います。", "てを あらいます。", "te o araimasu."), "Saya cuci tangan.", "I wash my hands.")]),
  O("cup", "kitchen", "杯子", "🥛", "N5", J("コップ", "コップ", "koppu"), "gelas", "cup", [
    P("請給我一杯水。", J("水を一杯ください。", "みずを いっぱい ください。", "mizu o ippai kudasai."), "Minta segelas air.", "A glass of water, please."),
    P("杯子在桌上。", J("コップはテーブルの上です。", "コップは テーブルの うえです。", "koppu wa teeburu no ue desu."), "Gelasnya di atas meja.", "The cup is on the table.")]),
  O("plate", "kitchen", "盤子", "🍽️", "N5", J("皿", "さら", "sara"), "piring", "plate", [
    P("請把盤子拿出來。", J("お皿を出してください。", "おさらを だして ください。", "osara o dashite kudasai."), "Tolong ambil piringnya.", "Please get the plates out."),
    P("這個盤子很乾淨。", J("このお皿はきれいです。", "この おさらは きれいです。", "kono osara wa kirei desu."), "Piring ini bersih.", "This plate is clean.")]),
  O("pot", "kitchen", "鍋子", "🍲", "N5+", J("鍋", "なべ", "nabe"), "panci", "pot", [
    P("用鍋子煮湯。", J("鍋でスープを作ります。", "なべで スープを つくります。", "nabe de suupu o tsukurimasu."), "Saya masak sup di panci.", "I make soup in the pot."),
    P("這個鍋子很重。", J("この鍋は重いです。", "この なべは おもいです。", "kono nabe wa omoi desu."), "Panci ini berat.", "This pot is heavy.")]),
  O("apple", "kitchen", "蘋果", "🍎", "N5", J("りんご", "りんご", "ringo"), "apel", "apple", [
    P("吃蘋果。", J("りんごを食べます。", "りんごを たべます。", "ringo o tabemasu."), "Saya makan apel.", "I eat an apple."),
    P("這個蘋果很好吃。", J("このりんごはおいしいです。", "この りんごは おいしいです。", "kono ringo wa oishii desu."), "Apel ini enak.", "This apple is delicious.")]),
  // 房間
  O("bed", "bedroom", "床", "🛏️", "N5", J("ベッド", "ベッド", "beddo"), "tempat tidur", "bed", [
    P("在床上睡覺。", J("ベッドで寝ます。", "ベッドで ねます。", "beddo de nemasu."), "Saya tidur di tempat tidur.", "I sleep in the bed."),
    P("早上七點起床。", J("朝七時に起きます。", "あさ しちじに おきます。", "asa shichiji ni okimasu."), "Saya bangun jam tujuh pagi.", "I get up at seven in the morning.")]),
  O("pillow", "bedroom", "枕頭", "🛌", "N5+", J("枕", "まくら", "makura"), "bantal", "pillow", [
    P("枕頭在床上。", J("枕はベッドの上です。", "まくらは ベッドの うえです。", "makura wa beddo no ue desu."), "Bantalnya di atas tempat tidur.", "The pillow is on the bed."),
    P("請再給我一個枕頭。", J("枕をもう一つください。", "まくらを もう ひとつ ください。", "makura o mou hitotsu kudasai."), "Minta satu bantal lagi.", "Can I have one more pillow?")]),
  O("desk", "bedroom", "書桌", "🖊️", "N5", J("机", "つくえ", "tsukue"), "meja belajar", "desk", [
    P("在書桌讀書。", J("机で勉強します。", "つくえで べんきょうします。", "tsukue de benkyou shimasu."), "Saya belajar di meja.", "I study at my desk."),
    P("書桌上有筆。", J("机の上にペンがあります。", "つくえの うえに ペンが あります。", "tsukue no ue ni pen ga arimasu."), "Ada pulpen di atas meja.", "There's a pen on the desk.")]),
  O("computer", "bedroom", "電腦", "💻", "N5", J("パソコン", "パソコン", "pasokon"), "komputer", "computer", [
    P("用電腦。", J("パソコンを使います。", "パソコンを つかいます。", "pasokon o tsukaimasu."), "Saya pakai komputer.", "I use the computer."),
    P("用電腦寫電子郵件。", J("パソコンでメールを書きます。", "パソコンで メールを かきます。", "pasokon de meeru o kakimasu."), "Saya menulis email di komputer.", "I write emails on the computer.")]),
  O("book", "bedroom", "書", "📚", "N5", J("本", "ほん", "hon"), "buku", "book", [
    P("看書。", J("本を読みます。", "ほんを よみます。", "hon o yomimasu."), "Saya baca buku.", "I read a book."),
    P("這本書很有趣。", J("この本はおもしろいです。", "この ほんは おもしろいです。", "kono hon wa omoshiroi desu."), "Buku ini menarik.", "This book is interesting.")]),
  O("wardrobe", "bedroom", "衣櫃", "👕", "N5+", J("クローゼット", "クローゼット", "kuroozetto"), "lemari pakaian", "wardrobe", [
    P("衣服在衣櫃裡。", J("服はクローゼットの中です。", "ふくは クローゼットの なかです。", "fuku wa kuroozetto no naka desu."), "Bajunya di dalam lemari.", "My clothes are in the wardrobe."),
    P("穿衣服。", J("服を着ます。", "ふくを きます。", "fuku o kimasu."), "Saya pakai baju.", "I get dressed.")]),
  // 廁所
  O("toilet", "bathroom", "馬桶", "🚽", "N5", J("トイレ", "トイレ", "toire"), "kloset", "toilet", [
    P("廁所在哪裡？", J("トイレはどこですか。", "トイレは どこですか。", "toire wa doko desu ka."), "Toiletnya di mana?", "Where's the bathroom?"),
    P("我去一下廁所。", J("ちょっとトイレに行きます。", "ちょっと トイレに いきます。", "chotto toire ni ikimasu."), "Saya ke toilet sebentar.", "I'm just going to the bathroom.")]),
  O("washbasin", "bathroom", "洗手台", "🧼", "N5+", J("洗面台", "せんめんだい", "senmendai"), "wastafel", "washbasin", [
    P("洗臉。", J("顔を洗います。", "かおを あらいます。", "kao o araimasu."), "Saya cuci muka.", "I wash my face."),
    P("毛巾在洗手台上。", J("タオルは洗面台の上です。", "タオルは せんめんだいの うえです。", "taoru wa senmendai no ue desu."), "Handuknya di atas wastafel.", "The towel is by the washbasin.")]),
  O("shower", "bathroom", "蓮蓬頭", "🚿", "N5", J("シャワー", "シャワー", "shawaa"), "pancuran", "shower", [
    P("淋浴。", J("シャワーを浴びます。", "シャワーを あびます。", "shawaa o abimasu."), "Saya mandi.", "I take a shower."),
    P("熱水很燙。", J("お湯が熱いです。", "おゆが あついです。", "oyu ga atsui desu."), "Airnya panas.", "The water is hot.")]),
  O("towel", "bathroom", "毛巾", "🧺", "N5", J("タオル", "タオル", "taoru"), "handuk", "towel", [
    P("用毛巾擦手。", J("タオルで手をふきます。", "タオルで てを ふきます。", "taoru de te o fukimasu."), "Saya lap tangan pakai handuk.", "I dry my hands with a towel."),
    P("請給我毛巾。", J("タオルをください。", "タオルを ください。", "taoru o kudasai."), "Minta handuk.", "Can I have a towel?")]),
  O("toothbrush", "bathroom", "牙刷", "🪥", "N5+", J("歯ブラシ", "はブラシ", "haburashi"), "sikat gigi", "toothbrush", [
    P("刷牙。", J("歯を磨きます。", "はを みがきます。", "ha o migakimasu."), "Saya sikat gigi.", "I brush my teeth."),
    P("我的牙刷是藍色的。", J("私の歯ブラシは青いです。", "わたしの はブラシは あおいです。", "watashi no haburashi wa aoi desu."), "Sikat gigi saya yang biru.", "My toothbrush is the blue one.")]),
  O("toilet_paper", "bathroom", "衛生紙", "🧻", "N5+", J("トイレットペーパー", "トイレットペーパー", "toirettopeepaa"), "tisu toilet", "toilet paper", [
    P("沒有衛生紙了。", J("トイレットペーパーがありません。", "トイレットペーパーが ありません。", "toirettopeepaa ga arimasen."), "Tisu toiletnya habis.", "We're out of toilet paper."),
    P("衛生紙在這裡。", J("トイレットペーパーはここです。", "トイレットペーパーは ここです。", "toirettopeepaa wa koko desu."), "Tisu toiletnya di sini.", "The toilet paper is here.")]),
];
export const OBJ = Object.fromEntries(OBJECTS.map((o) => [o.id, o]));
