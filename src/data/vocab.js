// 物品單字＋常用短句（學習內容不放中文；英文提示預設隱藏）。
// 日文：ます形 text/reading/romaji ＋ 辞書形 dictText/dictReading/dictRomaji；level "N5"，少數居家必備但不在 N5 字表的字標 "N5+"。
// anim：點短句時 3D 場景要播的動作動畫（src/animations.js）。
const J = (text, reading, romaji) => ({ text, reading, romaji });
const P = (ja, d, id, en, anim) => ({ anim, ja: { ...ja, dictText: d.text, dictReading: d.reading, dictRomaji: d.romaji }, id: { text: id }, en: { text: en } });
const O = (id, room, emoji, jaLevel, ja, idw, en, ph) => ({ id, room, emoji, level: { ja: jaLevel, id: "高頻", en: "日常" }, w: { ja, id: { text: idw }, en: { text: en } }, ph });
export const OBJECTS = [
  // ===== 前院・花園 =====
  O("flower", "garden", "🌷", "N5", J("花", "はな", "hana"), "bunga", "flower", [
    P(J("花に水をやります。", "はなに みずを やります。", "hana ni mizu o yarimasu."), J("花に水をやる。", "はなに みずを やる。", "hana ni mizu o yaru."), "Saya menyiram bunga.", "I water the flowers.", "water_flowers"),
    P(J("きれいな花ですね。", "きれいな はなですね。", "kirei na hana desu ne."), J("きれいな花だね。", "きれいな はなだね。", "kirei na hana da ne."), "Bunganya cantik, ya.", "What pretty flowers!", "flower_bloom")]),
  O("tree", "garden", "🌳", "N5", J("木", "き", "ki"), "pohon", "tree", [
    P(J("木の下で休みます。", "きの したで やすみます。", "ki no shita de yasumimasu."), J("木の下で休む。", "きの したで やすむ。", "ki no shita de yasumu."), "Saya istirahat di bawah pohon.", "I rest under the tree.", "tree_sway"),
    P(J("大きい木があります。", "おおきい きが あります。", "ookii ki ga arimasu."), J("大きい木がある。", "おおきい きが ある。", "ookii ki ga aru."), "Ada pohon besar.", "There's a big tree.", "tree_sway")]),
  O("mailbox", "garden", "📮", "N5", J("ポスト", "ポスト", "posuto"), "kotak surat", "mailbox", [
    P(J("ポストを見ます。", "ポストを みます。", "posuto o mimasu."), J("ポストを見る。", "ポストを みる。", "posuto o miru."), "Saya cek kotak surat.", "I check the mailbox.", "open_mailbox"),
    P(J("手紙が来ました。", "てがみが きました。", "tegami ga kimashita."), J("手紙が来る。", "てがみが くる。", "tegami ga kuru."), "Ada surat datang.", "A letter came.", "open_mailbox")]),
  O("bicycle", "garden", "🚲", "N5", J("自転車", "じてんしゃ", "jitensha"), "sepeda", "bicycle", [
    P(J("自転車に乗ります。", "じてんしゃに のります。", "jitensha ni norimasu."), J("自転車に乗る。", "じてんしゃに のる。", "jitensha ni noru."), "Saya naik sepeda.", "I ride my bike.", "ride_bike"),
    P(J("自転車で学校へ行きます。", "じてんしゃで がっこうへ いきます。", "jitensha de gakkou e ikimasu."), J("自転車で学校へ行く。", "じてんしゃで がっこうへ いく。", "jitensha de gakkou e iku."), "Saya ke sekolah naik sepeda.", "I go to school by bike.", "ride_bike")]),
  O("watering_can", "garden", "🚿", "N5+", J("じょうろ", "じょうろ", "jouro"), "penyiram tanaman", "watering can", [
    P(J("じょうろに水を入れます。", "じょうろに みずを いれます。", "jouro ni mizu o iremasu."), J("じょうろに水を入れる。", "じょうろに みずを いれる。", "jouro ni mizu o ireru."), "Saya isi penyiram dengan air.", "I fill the watering can with water.", "fill_can"),
    P(J("じょうろで花に水をやります。", "じょうろで はなに みずを やります。", "jouro de hana ni mizu o yarimasu."), J("じょうろで花に水をやる。", "じょうろで はなに みずを やる。", "jouro de hana ni mizu o yaru."), "Saya menyiram bunga pakai penyiram.", "I water the flowers with the watering can.", "water_flowers")]),
  O("bench", "garden", "🪑", "N5+", J("ベンチ", "ベンチ", "benchi"), "bangku", "bench", [
    P(J("ベンチに座ります。", "ベンチに すわります。", "benchi ni suwarimasu."), J("ベンチに座る。", "ベンチに すわる。", "benchi ni suwaru."), "Saya duduk di bangku.", "I sit on the bench.", "sit"),
    P(J("庭で本を読みます。", "にわで ほんを よみます。", "niwa de hon o yomimasu."), J("庭で本を読む。", "にわで ほんを よむ。", "niwa de hon o yomu."), "Saya baca buku di taman.", "I read a book in the garden.", "sit")]),
  // ===== 1F 玄關 =====
  O("door", "entrance", "🚪", "N5", J("ドア", "ドア", "doa"), "pintu", "door", [
    P(J("ドアを開けます。", "ドアを あけます。", "doa o akemasu."), J("ドアを開ける。", "ドアを あける。", "doa o akeru."), "Saya buka pintunya.", "I'll open the door.", "open_door"),
    P(J("ドアを閉めてください。", "ドアを しめて ください。", "doa o shimete kudasai."), J("ドアを閉める。", "ドアを しめる。", "doa o shimeru."), "Tolong tutup pintunya.", "Please close the door.", "close_door")]),
  O("shoes", "entrance", "👟", "N5", J("靴", "くつ", "kutsu"), "sepatu", "shoes", [
    P(J("靴を脱ぎます。", "くつを ぬぎます。", "kutsu o nugimasu."), J("靴を脱ぐ。", "くつを ぬぐ。", "kutsu o nugu."), "Saya lepas sepatu.", "I take off my shoes.", "take_off_shoes"),
    P(J("靴を履きます。", "くつを はきます。", "kutsu o hakimasu."), J("靴を履く。", "くつを はく。", "kutsu o haku."), "Saya pakai sepatu.", "I put on my shoes.", "put_on_shoes")]),
  O("shoe_rack", "entrance", "🗄️", "N5+", J("靴箱", "くつばこ", "kutsubako"), "rak sepatu", "shoe rack", [
    P(J("靴を靴箱に入れてください。", "くつを くつばこに いれて ください。", "kutsu o kutsubako ni irete kudasai."), J("靴を靴箱に入れる。", "くつを くつばこに いれる。", "kutsu o kutsubako ni ireru."), "Tolong taruh sepatu di rak sepatu.", "Please put your shoes in the shoe rack.", "open_cabinet"),
    P(J("靴箱にスリッパがあります。", "くつばこに スリッパが あります。", "kutsubako ni surippa ga arimasu."), J("靴箱にスリッパがある。", "くつばこに スリッパが ある。", "kutsubako ni surippa ga aru."), "Ada sandal di rak sepatu.", "There are slippers in the shoe rack.", "open_cabinet")]),
  O("keys", "entrance", "🔑", "N5", J("鍵", "かぎ", "kagi"), "kunci", "keys", [
    P(J("鍵はどこですか。", "かぎは どこですか。", "kagi wa doko desu ka."), J("鍵はどこ？", "かぎは どこ？", "kagi wa doko?"), "Kunci saya di mana?", "Where are my keys?", "keys_jingle"),
    P(J("鍵をかけます。", "かぎを かけます。", "kagi o kakemasu."), J("鍵をかける。", "かぎを かける。", "kagi o kakeru."), "Saya kunci pintunya.", "I'll lock the door.", "use_keys")]),
  O("umbrella", "entrance", "☂️", "N5", J("傘", "かさ", "kasa"), "payung", "umbrella", [
    P(J("傘を持って行きます。", "かさを もって いきます。", "kasa o motte ikimasu."), J("傘を持って行く。", "かさを もって いく。", "kasa o motte iku."), "Saya bawa payung.", "I'll take an umbrella.", "open_umbrella"),
    P(J("外は雨です。", "そとは あめです。", "soto wa ame desu."), J("外は雨だ。", "そとは あめだ。", "soto wa ame da."), "Di luar hujan.", "It's raining outside.", "open_umbrella")]),
  O("mirror", "entrance", "🪞", "N5+", J("鏡", "かがみ", "kagami"), "cermin", "mirror", [
    P(J("鏡を見ます。", "かがみを みます。", "kagami o mimasu."), J("鏡を見る。", "かがみを みる。", "kagami o miru."), "Saya bercermin.", "I look in the mirror.", "mirror_shimmer"),
    P(J("鏡はきれいです。", "かがみは きれいです。", "kagami wa kirei desu."), J("鏡はきれいだ。", "かがみは きれいだ。", "kagami wa kirei da."), "Cerminnya bersih.", "The mirror is clean.", "mirror_shimmer")]),
  // ===== 1F 客廳 =====
  O("sofa", "living", "🛋️", "N5+", J("ソファ", "ソファ", "sofa"), "sofa", "sofa", [
    P(J("ソファに座ってください。", "ソファに すわって ください。", "sofa ni suwatte kudasai."), J("ソファに座る。", "ソファに すわる。", "sofa ni suwaru."), "Silakan duduk di sofa.", "Please have a seat on the sofa.", "sit"),
    P(J("このソファは大きいです。", "この ソファは おおきいです。", "kono sofa wa ookii desu."), J("このソファは大きい。", "この ソファは おおきい。", "kono sofa wa ookii."), "Sofa ini besar.", "This sofa is big.", "bounce")]),
  O("tv", "living", "📺", "N5", J("テレビ", "テレビ", "terebi"), "televisi", "TV", [
    P(J("テレビを見ます。", "テレビを みます。", "terebi o mimasu."), J("テレビを見る。", "テレビを みる。", "terebi o miru."), "Saya nonton TV.", "I watch TV.", "tv_on"),
    P(J("テレビをつけてください。", "テレビを つけて ください。", "terebi o tsukete kudasai."), J("テレビをつける。", "テレビを つける。", "terebi o tsukeru."), "Tolong nyalakan TV.", "Please turn on the TV.", "tv_on")]),
  O("table", "living", "🪵", "N5", J("テーブル", "テーブル", "teeburu"), "meja", "table", [
    P(J("テーブルの上に新聞があります。", "テーブルの うえに しんぶんが あります。", "teeburu no ue ni shinbun ga arimasu."), J("テーブルの上に新聞がある。", "テーブルの うえに しんぶんが ある。", "teeburu no ue ni shinbun ga aru."), "Ada koran di atas meja.", "There's a newspaper on the table.", "sparkle"),
    P(J("テーブルに置いてください。", "テーブルに おいて ください。", "teeburu ni oite kudasai."), J("テーブルに置く。", "テーブルに おく。", "teeburu ni oku."), "Tolong taruh di meja.", "Please put it on the table.", "put_down")]),
  O("chair", "living", "🪑", "N5", J("椅子", "いす", "isu"), "kursi", "chair", [
    P(J("椅子に座ります。", "いすに すわります。", "isu ni suwarimasu."), J("椅子に座る。", "いすに すわる。", "isu ni suwaru."), "Saya duduk di kursi.", "I sit on the chair.", "sit"),
    P(J("この椅子、いいですか。", "この いす、いいですか。", "kono isu, ii desu ka."), J("この椅子、いい？", "この いす、いい？", "kono isu, ii?"), "Kursi ini kosong?", "Is this chair free?", "wiggle")]),
  O("clock", "living", "🕰️", "N5", J("時計", "とけい", "tokei"), "jam dinding", "clock", [
    P(J("今何時ですか。", "いま なんじですか。", "ima nanji desu ka."), J("今何時？", "いま なんじ？", "ima nanji?"), "Sekarang jam berapa?", "What time is it now?", "clock_tick"),
    P(J("時計は壁にあります。", "とけいは かべに あります。", "tokei wa kabe ni arimasu."), J("時計は壁にある。", "とけいは かべに ある。", "tokei wa kabe ni aru."), "Jamnya ada di dinding.", "The clock is on the wall.", "clock_tick")]),
  O("window", "living", "🪟", "N5", J("窓", "まど", "mado"), "jendela", "window", [
    P(J("窓を開けます。", "まどを あけます。", "mado o akemasu."), J("窓を開ける。", "まどを あける。", "mado o akeru."), "Saya buka jendela.", "I'll open the window.", "open_window"),
    P(J("窓を閉めてください。", "まどを しめて ください。", "mado o shimete kudasai."), J("窓を閉める。", "まどを しめる。", "mado o shimeru."), "Tolong tutup jendelanya.", "Please close the window.", "close_window")]),
  O("lamp", "living", "💡", "N5", J("電気", "でんき", "denki"), "lampu", "light", [
    P(J("電気をつけます。", "でんきを つけます。", "denki o tsukemasu."), J("電気をつける。", "でんきを つける。", "denki o tsukeru."), "Saya nyalakan lampu.", "I'll turn on the light.", "lamp_on"),
    P(J("電気を消してください。", "でんきを けして ください。", "denki o keshite kudasai."), J("電気を消す。", "でんきを けす。", "denki o kesu."), "Tolong matikan lampunya.", "Please turn off the light.", "lamp_off")]),
  // ===== 1F 廚房 =====
  O("fridge", "kitchen", "🧊", "N5", J("冷蔵庫", "れいぞうこ", "reizouko"), "kulkas", "fridge", [
    P(J("冷蔵庫を開けます。", "れいぞうこを あけます。", "reizouko o akemasu."), J("冷蔵庫を開ける。", "れいぞうこを あける。", "reizouko o akeru."), "Saya buka kulkas.", "I open the fridge.", "open_fridge"),
    P(J("冷蔵庫に牛乳があります。", "れいぞうこに ぎゅうにゅうが あります。", "reizouko ni gyuunyuu ga arimasu."), J("冷蔵庫に牛乳がある。", "れいぞうこに ぎゅうにゅうが ある。", "reizouko ni gyuunyuu ga aru."), "Ada susu di kulkas.", "There's milk in the fridge.", "open_fridge")]),
  O("stove", "kitchen", "🔥", "N5+", J("コンロ", "コンロ", "konro"), "kompor", "stove", [
    P(J("コンロの火をつけます。", "コンロの ひを つけます。", "konro no hi o tsukemasu."), J("コンロの火をつける。", "コンロの ひを つける。", "konro no hi o tsukeru."), "Saya nyalakan kompor.", "I turn on the stove.", "stove_on"),
    P(J("熱いですから、気をつけて。", "あついですから、きを つけて。", "atsui desu kara, ki o tsukete."), J("熱いから、気をつける。", "あついから、きを つける。", "atsui kara, ki o tsukeru."), "Hati-hati, panas.", "Careful, it's hot.", "stove_on")]),
  O("sink", "kitchen", "🚰", "N5+", J("流し", "ながし", "nagashi"), "bak cuci piring", "sink", [
    P(J("流しでお皿を洗います。", "ながしで おさらを あらいます。", "nagashi de osara o araimasu."), J("流しでお皿を洗う。", "ながしで おさらを あらう。", "nagashi de osara o arau."), "Saya cuci piring di bak cuci.", "I wash the dishes in the sink.", "water_tap"),
    P(J("手を洗います。", "てを あらいます。", "te o araimasu."), J("手を洗う。", "てを あらう。", "te o arau."), "Saya cuci tangan.", "I wash my hands.", "water_tap")]),
  O("cup", "kitchen", "🥛", "N5", J("コップ", "コップ", "koppu"), "gelas", "cup", [
    P(J("水を一杯ください。", "みずを いっぱい ください。", "mizu o ippai kudasai."), J("水を一杯もらう。", "みずを いっぱい もらう。", "mizu o ippai morau."), "Minta segelas air.", "A glass of water, please.", "drink"),
    P(J("コップはテーブルの上です。", "コップは テーブルの うえです。", "koppu wa teeburu no ue desu."), J("コップはテーブルの上だ。", "コップは テーブルの うえだ。", "koppu wa teeburu no ue da."), "Gelasnya di atas meja.", "The cup is on the table.", "lift")]),
  O("plate", "kitchen", "🍽️", "N5", J("皿", "さら", "sara"), "piring", "plate", [
    P(J("お皿を出してください。", "おさらを だして ください。", "osara o dashite kudasai."), J("お皿を出す。", "おさらを だす。", "osara o dasu."), "Tolong ambil piringnya.", "Please get the plates out.", "lift"),
    P(J("このお皿はきれいです。", "この おさらは きれいです。", "kono osara wa kirei desu."), J("このお皿はきれいだ。", "この おさらは きれいだ。", "kono osara wa kirei da."), "Piring ini bersih.", "This plate is clean.", "sparkle")]),
  O("pot", "kitchen", "🍲", "N5+", J("鍋", "なべ", "nabe"), "panci", "pot", [
    P(J("鍋でスープを作ります。", "なべで スープを つくります。", "nabe de suupu o tsukurimasu."), J("鍋でスープを作る。", "なべで スープを つくる。", "nabe de suupu o tsukuru."), "Saya masak sup di panci.", "I make soup in the pot.", "cook"),
    P(J("この鍋は重いです。", "この なべは おもいです。", "kono nabe wa omoi desu."), J("この鍋は重い。", "この なべは おもい。", "kono nabe wa omoi."), "Panci ini berat.", "This pot is heavy.", "heavy_lift")]),
  O("apple", "kitchen", "🍎", "N5", J("りんご", "りんご", "ringo"), "apel", "apple", [
    P(J("りんごを食べます。", "りんごを たべます。", "ringo o tabemasu."), J("りんごを食べる。", "りんごを たべる。", "ringo o taberu."), "Saya makan apel.", "I eat an apple.", "eat"),
    P(J("このりんごはおいしいです。", "この りんごは おいしいです。", "kono ringo wa oishii desu."), J("このりんごはおいしい。", "この りんごは おいしい。", "kono ringo wa oishii."), "Apel ini enak.", "This apple is delicious.", "eat")]),
  // ===== 1F 廁所 =====
  O("toilet", "bathroom", "🚽", "N5", J("トイレ", "トイレ", "toire"), "kloset", "toilet", [
    P(J("トイレはどこですか。", "トイレは どこですか。", "toire wa doko desu ka."), J("トイレはどこ？", "トイレは どこ？", "toire wa doko?"), "Toiletnya di mana?", "Where's the bathroom?", "toilet_lid"),
    P(J("ちょっとトイレに行きます。", "ちょっと トイレに いきます。", "chotto toire ni ikimasu."), J("ちょっとトイレに行く。", "ちょっと トイレに いく。", "chotto toire ni iku."), "Saya ke toilet sebentar.", "I'm just going to the bathroom.", "flush")]),
  O("washbasin", "bathroom", "🧼", "N5+", J("洗面台", "せんめんだい", "senmendai"), "wastafel", "washbasin", [
    P(J("顔を洗います。", "かおを あらいます。", "kao o araimasu."), J("顔を洗う。", "かおを あらう。", "kao o arau."), "Saya cuci muka.", "I wash my face.", "water_tap"),
    P(J("タオルは洗面台の上です。", "タオルは せんめんだいの うえです。", "taoru wa senmendai no ue desu."), J("タオルは洗面台の上だ。", "タオルは せんめんだいの うえだ。", "taoru wa senmendai no ue da."), "Handuknya di atas wastafel.", "The towel is by the washbasin.", "sparkle")]),
  O("shower", "bathroom", "🚿", "N5", J("シャワー", "シャワー", "shawaa"), "pancuran", "shower", [
    P(J("シャワーを浴びます。", "シャワーを あびます。", "shawaa o abimasu."), J("シャワーを浴びる。", "シャワーを あびる。", "shawaa o abiru."), "Saya mandi.", "I take a shower.", "shower_on"),
    P(J("お湯が熱いです。", "おゆが あついです。", "oyu ga atsui desu."), J("お湯が熱い。", "おゆが あつい。", "oyu ga atsui."), "Airnya panas.", "The water is hot.", "shower_on")]),
  O("towel", "bathroom", "🧺", "N5", J("タオル", "タオル", "taoru"), "handuk", "towel", [
    P(J("タオルで手をふきます。", "タオルで てを ふきます。", "taoru de te o fukimasu."), J("タオルで手をふく。", "タオルで てを ふく。", "taoru de te o fuku."), "Saya lap tangan pakai handuk.", "I dry my hands with a towel.", "towel_wave"),
    P(J("タオルをください。", "タオルを ください。", "taoru o kudasai."), J("タオルをもらう。", "タオルを もらう。", "taoru o morau."), "Minta handuk.", "Can I have a towel?", "lift")]),
  O("toothbrush", "bathroom", "🪥", "N5+", J("歯ブラシ", "はブラシ", "haburashi"), "sikat gigi", "toothbrush", [
    P(J("歯を磨きます。", "はを みがきます。", "ha o migakimasu."), J("歯を磨く。", "はを みがく。", "ha o migaku."), "Saya sikat gigi.", "I brush my teeth.", "brush_teeth"),
    P(J("私の歯ブラシは青いです。", "わたしの はブラシは あおいです。", "watashi no haburashi wa aoi desu."), J("私の歯ブラシは青い。", "わたしの はブラシは あおい。", "watashi no haburashi wa aoi."), "Sikat gigi saya yang biru.", "My toothbrush is the blue one.", "lift")]),
  O("toilet_paper", "bathroom", "🧻", "N5+", J("トイレットペーパー", "トイレットペーパー", "toirettopeepaa"), "tisu toilet", "toilet paper", [
    P(J("トイレットペーパーがありません。", "トイレットペーパーが ありません。", "toirettopeepaa ga arimasen."), J("トイレットペーパーがない。", "トイレットペーパーが ない。", "toirettopeepaa ga nai."), "Tisu toiletnya habis.", "We're out of toilet paper.", "tp_roll"),
    P(J("トイレットペーパーはここです。", "トイレットペーパーは ここです。", "toirettopeepaa wa koko desu."), J("トイレットペーパーはここだ。", "トイレットペーパーは ここだ。", "toirettopeepaa wa koko da."), "Tisu toiletnya di sini.", "The toilet paper is here.", "tp_roll")]),
  // ===== 2F 房間 =====
  O("bed", "bedroom", "🛏️", "N5", J("ベッド", "ベッド", "beddo"), "tempat tidur", "bed", [
    P(J("ベッドで寝ます。", "ベッドで ねます。", "beddo de nemasu."), J("ベッドで寝る。", "ベッドで ねる。", "beddo de neru."), "Saya tidur di tempat tidur.", "I sleep in the bed.", "sleep"),
    P(J("朝七時に起きます。", "あさ しちじに おきます。", "asa shichiji ni okimasu."), J("朝七時に起きる。", "あさ しちじに おきる。", "asa shichiji ni okiru."), "Saya bangun jam tujuh pagi.", "I get up at seven in the morning.", "wake")]),
  O("pillow", "bedroom", "🛌", "N5+", J("枕", "まくら", "makura"), "bantal", "pillow", [
    P(J("枕はベッドの上です。", "まくらは ベッドの うえです。", "makura wa beddo no ue desu."), J("枕はベッドの上だ。", "まくらは ベッドの うえだ。", "makura wa beddo no ue da."), "Bantalnya di atas tempat tidur.", "The pillow is on the bed.", "sleep"),
    P(J("枕をもう一つください。", "まくらを もう ひとつ ください。", "makura o mou hitotsu kudasai."), J("枕をもう一つもらう。", "まくらを もう ひとつ もらう。", "makura o mou hitotsu morau."), "Minta satu bantal lagi.", "Can I have one more pillow?", "bounce")]),
  O("desk", "bedroom", "🖊️", "N5", J("机", "つくえ", "tsukue"), "meja belajar", "desk", [
    P(J("机で勉強します。", "つくえで べんきょうします。", "tsukue de benkyou shimasu."), J("机で勉強する。", "つくえで べんきょうする。", "tsukue de benkyou suru."), "Saya belajar di meja.", "I study at my desk.", "study"),
    P(J("机の上にペンがあります。", "つくえの うえに ペンが あります。", "tsukue no ue ni pen ga arimasu."), J("机の上にペンがある。", "つくえの うえに ペンが ある。", "tsukue no ue ni pen ga aru."), "Ada pulpen di atas meja.", "There's a pen on the desk.", "sparkle")]),
  O("computer", "bedroom", "💻", "N5", J("パソコン", "パソコン", "pasokon"), "komputer", "computer", [
    P(J("パソコンを使います。", "パソコンを つかいます。", "pasokon o tsukaimasu."), J("パソコンを使う。", "パソコンを つかう。", "pasokon o tsukau."), "Saya pakai komputer.", "I use the computer.", "type"),
    P(J("パソコンでメールを書きます。", "パソコンで メールを かきます。", "pasokon de meeru o kakimasu."), J("パソコンでメールを書く。", "パソコンで メールを かく。", "pasokon de meeru o kaku."), "Saya menulis email di komputer.", "I write emails on the computer.", "type")]),
  O("book", "bedroom", "📚", "N5", J("本", "ほん", "hon"), "buku", "book", [
    P(J("本を読みます。", "ほんを よみます。", "hon o yomimasu."), J("本を読む。", "ほんを よむ。", "hon o yomu."), "Saya baca buku.", "I read a book.", "read"),
    P(J("この本はおもしろいです。", "この ほんは おもしろいです。", "kono hon wa omoshiroi desu."), J("この本はおもしろい。", "この ほんは おもしろい。", "kono hon wa omoshiroi."), "Buku ini menarik.", "This book is interesting.", "read")]),
  O("wardrobe", "bedroom", "👕", "N5+", J("クローゼット", "クローゼット", "kuroozetto"), "lemari pakaian", "wardrobe", [
    P(J("服はクローゼットの中です。", "ふくは クローゼットの なかです。", "fuku wa kuroozetto no naka desu."), J("服はクローゼットの中だ。", "ふくは クローゼットの なかだ。", "fuku wa kuroozetto no naka da."), "Bajunya di dalam lemari.", "My clothes are in the wardrobe.", "open_cabinet"),
    P(J("服を着ます。", "ふくを きます。", "fuku o kimasu."), J("服を着る。", "ふくを きる。", "fuku o kiru."), "Saya pakai baju.", "I get dressed.", "open_cabinet")]),
  // ===== 2F 陽台 =====
  O("washing_machine", "balcony", "🫧", "N5+", J("洗濯機", "せんたくき", "sentakuki"), "mesin cuci", "washing machine", [
    P(J("洗濯をします。", "せんたくを します。", "sentaku o shimasu."), J("洗濯をする。", "せんたくを する。", "sentaku o suru."), "Saya mencuci baju.", "I do the laundry.", "wash_clothes"),
    P(J("洗濯機を回します。", "せんたくきを まわします。", "sentakuki o mawashimasu."), J("洗濯機を回す。", "せんたくきを まわす。", "sentakuki o mawasu."), "Saya nyalakan mesin cuci.", "I run the washing machine.", "wash_clothes")]),
  O("clothesline", "balcony", "🧷", "N5+", J("物干し竿", "ものほしざお", "monohoshizao"), "jemuran", "clothesline", [
    P(J("服を干します。", "ふくを ほします。", "fuku o hoshimasu."), J("服を干す。", "ふくを ほす。", "fuku o hosu."), "Saya jemur baju.", "I hang the clothes out to dry.", "hang_clothes"),
    P(J("今日はよく乾きます。", "きょうは よく かわきます。", "kyou wa yoku kawakimasu."), J("今日はよく乾く。", "きょうは よく かわく。", "kyou wa yoku kawaku."), "Hari ini cepat kering.", "Things dry fast today.", "dry_clothes")]),
  O("clothes", "balcony", "👚", "N5", J("服", "ふく", "fuku"), "baju", "clothes", [
    P(J("服をたたみます。", "ふくを たたみます。", "fuku o tatamimasu."), J("服をたたむ。", "ふくを たたむ。", "fuku o tatamu."), "Saya lipat baju.", "I fold the clothes.", "fold_clothes"),
    P(J("服が乾きました。", "ふくが かわきました。", "fuku ga kawakimashita."), J("服が乾く。", "ふくが かわく。", "fuku ga kawaku."), "Bajunya sudah kering.", "The clothes are dry.", "hang_clothes")]),
  O("potted_plant", "balcony", "🪴", "N5+", J("鉢植え", "はちうえ", "hachiue"), "tanaman pot", "potted plant", [
    P(J("鉢植えに水をやります。", "はちうえに みずを やります。", "hachiue ni mizu o yarimasu."), J("鉢植えに水をやる。", "はちうえに みずを やる。", "hachiue ni mizu o yaru."), "Saya siram tanaman pot.", "I water the potted plant.", "water_plant"),
    P(J("葉が大きくなりました。", "はが おおきく なりました。", "ha ga ookiku narimashita."), J("葉が大きくなる。", "はが おおきく なる。", "ha ga ookiku naru."), "Daunnya jadi besar.", "The leaves have gotten big.", "plant_grow")]),
  O("slippers", "balcony", "🩴", "N5", J("スリッパ", "スリッパ", "surippa"), "sandal", "slippers", [
    P(J("スリッパを履きます。", "スリッパを はきます。", "surippa o hakimasu."), J("スリッパを履く。", "スリッパを はく。", "surippa o haku."), "Saya pakai sandal.", "I put on slippers.", "put_on_slippers"),
    P(J("ベランダでスリッパを脱ぎます。", "ベランダで スリッパを ぬぎます。", "beranda de surippa o nugimasu."), J("ベランダでスリッパを脱ぐ。", "ベランダで スリッパを ぬぐ。", "beranda de surippa o nugu."), "Saya lepas sandal di balkon.", "I take off my slippers on the balcony.", "take_off_slippers")]),
  O("balcony_chair", "balcony", "🪑", "N5", J("ベランダの椅子", "ベランダの いす", "beranda no isu"), "kursi balkon", "balcony chair", [
    P(J("ベランダで休みます。", "ベランダで やすみます。", "beranda de yasumimasu."), J("ベランダで休む。", "ベランダで やすむ。", "beranda de yasumu."), "Saya santai di balkon.", "I relax on the balcony.", "sit"),
    P(J("ここでお茶を飲みます。", "ここで おちゃを のみます。", "koko de ocha o nomimasu."), J("ここでお茶を飲む。", "ここで おちゃを のむ。", "koko de ocha o nomu."), "Saya minum teh di sini.", "I drink tea here.", "sit")]),
  // ===== 3F 書房・休閒室 =====
  O("stairs", "third_floor", "🪜", "N5", J("階段", "かいだん", "kaidan"), "tangga", "stairs", [
    P(J("階段を上ります。", "かいだんを のぼります。", "kaidan o noborimasu."), J("階段を上る。", "かいだんを のぼる。", "kaidan o noboru."), "Saya naik tangga.", "I go up the stairs.", "climb_stairs"),
    P(J("階段を降ります。", "かいだんを おります。", "kaidan o orimasu."), J("階段を降りる。", "かいだんを おりる。", "kaidan o oriru."), "Saya turun tangga.", "I go down the stairs.", "descend_stairs")]),
  O("air_conditioner", "third_floor", "❄️", "N5+", J("エアコン", "エアコン", "eakon"), "AC", "air conditioner", [
    P(J("エアコンをつけます。", "エアコンを つけます。", "eakon o tsukemasu."), J("エアコンをつける。", "エアコンを つける。", "eakon o tsukeru."), "Saya nyalakan AC.", "I turn on the AC.", "ac_on"),
    P(J("部屋が涼しいです。", "へやが すずしいです。", "heya ga suzushii desu."), J("部屋が涼しい。", "へやが すずしい。", "heya ga suzushii."), "Kamarnya sejuk.", "The room is cool.", "ac_on")]),
  O("fan", "third_floor", "🌀", "N5+", J("扇風機", "せんぷうき", "senpuuki"), "kipas angin", "fan", [
    P(J("扇風機をつけます。", "せんぷうきを つけます。", "senpuuki o tsukemasu."), J("扇風機をつける。", "せんぷうきを つける。", "senpuuki o tsukeru."), "Saya nyalakan kipas angin.", "I turn on the fan.", "fan_on"),
    P(J("今日は暑いです。", "きょうは あついです。", "kyou wa atsui desu."), J("今日は暑い。", "きょうは あつい。", "kyou wa atsui."), "Hari ini panas.", "It's hot today.", "fan_on")]),
  O("curtain", "third_floor", "🎐", "N5+", J("カーテン", "カーテン", "kaaten"), "gorden", "curtain", [
    P(J("カーテンを開けます。", "カーテンを あけます。", "kaaten o akemasu."), J("カーテンを開ける。", "カーテンを あける。", "kaaten o akeru."), "Saya buka gorden.", "I open the curtains.", "open_curtain"),
    P(J("カーテンを閉めます。", "カーテンを しめます。", "kaaten o shimemasu."), J("カーテンを閉める。", "カーテンを しめる。", "kaaten o shimeru."), "Saya tutup gorden.", "I close the curtains.", "close_curtain")]),
  O("suitcase", "third_floor", "🧳", "N5+", J("スーツケース", "スーツケース", "suutsukeesu"), "koper", "suitcase", [
    P(J("スーツケースに服を入れます。", "スーツケースに ふくを いれます。", "suutsukeesu ni fuku o iremasu."), J("スーツケースに服を入れる。", "スーツケースに ふくを いれる。", "suutsukeesu ni fuku o ireru."), "Saya masukkan baju ke koper.", "I pack clothes in my suitcase.", "open_suitcase"),
    P(J("明日、旅行に行きます。", "あした、りょこうに いきます。", "ashita, ryokou ni ikimasu."), J("明日、旅行に行く。", "あした、りょこうに いく。", "ashita, ryokou ni iku."), "Besok saya pergi liburan.", "I'm going on a trip tomorrow.", "suitcase_roll")]),
  O("guitar", "third_floor", "🎸", "N5", J("ギター", "ギター", "gitaa"), "gitar", "guitar", [
    P(J("ギターを弾きます。", "ギターを ひきます。", "gitaa o hikimasu."), J("ギターを弾く。", "ギターを ひく。", "gitaa o hiku."), "Saya main gitar.", "I play the guitar.", "play_guitar"),
    P(J("歌を歌います。", "うたを うたいます。", "uta o utaimasu."), J("歌を歌う。", "うたを うたう。", "uta o utau."), "Saya menyanyi.", "I sing a song.", "play_guitar")]),
];
export const OBJ = Object.fromEntries(OBJECTS.map((o) => [o.id, o]));
