// 物品單字＋常用短句（學習內容不放中文；英文提示預設隱藏）。
// 日文：ます形 text/reading/romaji ＋ 辞書形 dictText/dictReading/dictRomaji；level "N5"，少數居家必備但不在 N5 字表的字標 "N5+"。
// anim：點短句時 3D 場景要播的動作動畫（src/animations.js）。
const J = (text, reading, romaji) => ({ text, reading, romaji });
const P = (ja, d, id, en, anim) => ({ anim, ja: { ...ja, dictText: d.text, dictReading: d.reading, dictRomaji: d.romaji }, id: { text: id }, en: { text: en } });
// alt：另說（同一句的另一種說法），顯示在句子文字展開後，附獨立語音（檔名 = audio 欄位）
const ALT = (ph, alt, lang = "ja") => { ph[lang].alt = alt; return ph; };
const O = (id, room, emoji, jaLevel, ja, idw, en, ph) => ({ id, room, emoji, level: { ja: jaLevel, id: "高頻", en: "日常" }, w: { ja, id: { text: idw }, en: { text: en } }, ph });
// 空間單字：房間名稱本身（isRoomWord）；T = 指定這句要播動畫的 3D 物品（animOn）
const R = (id, room, emoji, ja, idw, en, ph) => ({ ...O(id, room, emoji, "N5+", ja, idw, en, ph), isRoomWord: true });
const T = (ph, on) => { ph.animOn = on; return ph; };
export const OBJECTS = [
  // ===== 前院・花園 =====
  O("flower", "garden", "🌷", "N5", J("花", "はな", "hana"), "bunga", "flower", [
    P(J("花に水をやります。", "はなに みずを やります。", "hana ni mizu o yarimasu."), J("花に水をやる。", "はなに みずを やる。", "hana ni mizu o yaru."), "Aku siram bunga.", "I water the flowers.", "water_flowers"),
    P(J("きれいな花ですね。", "きれいな はなですね。", "kirei na hana desu ne."), J("きれいな花だね。", "きれいな はなだね。", "kirei na hana da ne."), "Bunganya cantik, ya.", "What pretty flowers!", "flower_bloom")]),
  O("tree", "garden", "🌳", "N5", J("木", "き", "ki"), "pohon", "tree", [
    P(J("木の下で休みます。", "きの したで やすみます。", "ki no shita de yasumimasu."), J("木の下で休む。", "きの したで やすむ。", "ki no shita de yasumu."), "Aku istirahat di bawah pohon.", "I rest under the tree.", "tree_sway"),
    P(J("大きい木があります。", "おおきい きが あります。", "ookii ki ga arimasu."), J("大きい木がある。", "おおきい きが ある。", "ookii ki ga aru."), "Ada pohon besar.", "There's a big tree.", "tree_sway")]),
  O("mailbox", "garden", "📮", "N5", J("ポスト", "ポスト", "posuto"), "kotak surat", "mailbox", [
    P(J("ポストを見ます。", "ポストを みます。", "posuto o mimasu."), J("ポストを見る。", "ポストを みる。", "posuto o miru."), "Aku cek kotak surat.", "I check the mailbox.", "open_mailbox"),
    P(J("ポストに手紙が入っています。", "ポストに てがみが はいって います。", "posuto ni tegami ga haitte imasu."), J("ポストに手紙が入っている。", "ポストに てがみが はいって いる。", "posuto ni tegami ga haitte iru."), "Ada surat di kotak surat.", "There's a letter in the mailbox.", "open_mailbox")]),
  O("bicycle", "garden", "🚲", "N5", J("自転車", "じてんしゃ", "jitensha"), "sepeda", "bicycle", [
    P(J("自転車に乗ります。", "じてんしゃに のります。", "jitensha ni norimasu."), J("自転車に乗る。", "じてんしゃに のる。", "jitensha ni noru."), "Aku naik sepeda.", "I ride my bike.", "ride_bike"),
    P(J("自転車で学校へ行きます。", "じてんしゃで がっこうへ いきます。", "jitensha de gakkou e ikimasu."), J("自転車で学校へ行く。", "じてんしゃで がっこうへ いく。", "jitensha de gakkou e iku."), "Aku ke sekolah naik sepeda.", "I go to school by bike.", "ride_bike")]),
  O("watering_can", "garden", "🚿", "N5+", J("じょうろ", "じょうろ", "jouro"), "penyiram tanaman", "watering can", [
    P(J("じょうろに水を入れます。", "じょうろに みずを いれます。", "jouro ni mizu o iremasu."), J("じょうろに水を入れる。", "じょうろに みずを いれる。", "jouro ni mizu o ireru."), "Aku isi penyiram dengan air.", "I fill the watering can with water.", "fill_can"),
    P(J("じょうろで花に水をやります。", "じょうろで はなに みずを やります。", "jouro de hana ni mizu o yarimasu."), J("じょうろで花に水をやる。", "じょうろで はなに みずを やる。", "jouro de hana ni mizu o yaru."), "Aku siram bunga pakai penyiram.", "I water the flowers with the watering can.", "water_flowers")]),
  O("bench", "garden", "🪑", "N5+", J("ベンチ", "ベンチ", "benchi"), "bangku", "bench", [
    P(J("ベンチに座ります。", "ベンチに すわります。", "benchi ni suwarimasu."), J("ベンチに座る。", "ベンチに すわる。", "benchi ni suwaru."), "Aku duduk di bangku.", "I sit on the bench.", "sit"),
    P(J("ベンチで本を読みます。", "ベンチで ほんを よみます。", "benchi de hon o yomimasu."), J("ベンチで本を読む。", "ベンチで ほんを よむ。", "benchi de hon o yomu."), "Aku baca buku di bangku.", "I read a book on the bench.", "sit"),
    P(J("あそこに長いベンチがあります。", "あそこに ながい ベンチが あります。", "asoko ni nagai benchi ga arimasu."), J("あそこに長いベンチがある。", "あそこに ながい ベンチが ある。", "asoko ni nagai benchi ga aru."), "Ada bangku panjang di sana.", "There is a long bench over there.", "sparkle")]),
  // ===== 1F 玄關 =====
  O("door", "entrance", "🚪", "N5", J("ドア", "ドア", "doa"), "pintu", "door", [
    P(J("ドアを開けます。", "ドアを あけます。", "doa o akemasu."), J("ドアを開ける。", "ドアを あける。", "doa o akeru."), "Aku buka pintunya.", "I'll open the door.", "open_door"),
    P(J("ドアを閉めてください。", "ドアを しめて ください。", "doa o shimete kudasai."), J("ドアを閉める。", "ドアを しめる。", "doa o shimeru."), "Tolong tutup pintunya.", "Please close the door.", "close_door")]),
  O("shoes", "entrance", "👟", "N5", J("靴", "くつ", "kutsu"), "sepatu", "shoes", [
    P(J("靴を脱ぎます。", "くつを ぬぎます。", "kutsu o nugimasu."), J("靴を脱ぐ。", "くつを ぬぐ。", "kutsu o nugu."), "Aku lepas sepatu.", "I take off my shoes.", "take_off_shoes"),
    P(J("靴を履きます。", "くつを はきます。", "kutsu o hakimasu."), J("靴を履く。", "くつを はく。", "kutsu o haku."), "Aku pakai sepatu.", "I put on my shoes.", "put_on_shoes")]),
  O("shoe_rack", "entrance", "🗄️", "N5+", J("靴箱", "くつばこ", "kutsubako"), "rak sepatu", "shoe rack", [
    P(J("靴を靴箱に入れてください。", "くつを くつばこに いれて ください。", "kutsu o kutsubako ni irete kudasai."), J("靴を靴箱に入れる。", "くつを くつばこに いれる。", "kutsu o kutsubako ni ireru."), "Tolong taruh sepatu di rak sepatu.", "Please put your shoes in the shoe rack.", "open_cabinet"),
    P(J("靴箱にスリッパがあります。", "くつばこに スリッパが あります。", "kutsubako ni surippa ga arimasu."), J("靴箱にスリッパがある。", "くつばこに スリッパが ある。", "kutsubako ni surippa ga aru."), "Ada sandal di rak sepatu.", "There are slippers in the shoe rack.", "open_cabinet")]),
  O("keys", "entrance", "🔑", "N5", J("鍵", "かぎ", "kagi"), "kunci", "keys", [
    P(J("鍵はどこですか。", "かぎは どこですか。", "kagi wa doko desu ka."), J("鍵はどこ？", "かぎは どこ？", "kagi wa doko?"), "Kunci aku di mana?", "Where are my keys?", "keys_jingle"),
    P(J("鍵をかけます。", "かぎを かけます。", "kagi o kakemasu."), J("鍵をかける。", "かぎを かける。", "kagi o kakeru."), "Aku kunci pintunya.", "I lock the door with my keys.", "use_keys")]),
  O("umbrella", "entrance", "☂️", "N5", J("傘", "かさ", "kasa"), "payung", "umbrella", [
    P(J("傘を持って行きます。", "かさを もって いきます。", "kasa o motte ikimasu."), J("傘を持って行く。", "かさを もって いく。", "kasa o motte iku."), "Aku bawa payung.", "I'll take an umbrella.", "take_umbrella"),
    P(J("傘をさします。", "かさを さします。", "kasa o sashimasu."), J("傘をさす。", "かさを さす。", "kasa o sasu."), "Aku pakai payung.", "I put up my umbrella.", "open_umbrella"),
    P(J("傘を閉じてください。", "かさを とじて ください。", "kasa o tojite kudasai."), J("傘を閉じる。", "かさを とじる。", "kasa o tojiru."), "Tolong tutup payungnya.", "Please close your umbrella.", "close_umbrella")]),
  O("mirror", "entrance", "🪞", "N5+", J("鏡", "かがみ", "kagami"), "cermin", "mirror", [
    P(J("鏡を見ます。", "かがみを みます。", "kagami o mimasu."), J("鏡を見る。", "かがみを みる。", "kagami o miru."), "Aku bercermin.", "I look in the mirror.", "mirror_shimmer"),
    P(J("鏡を拭きます。", "かがみを ふきます。", "kagami o fukimasu."), J("鏡を拭く。", "かがみを ふく。", "kagami o fuku."), "Aku lap cermin.", "I wipe the mirror.", "mirror_shimmer")]),
  // ===== 1F 客廳 =====
  O("sofa", "living", "🛋️", "N5+", J("ソファ", "ソファ", "sofa"), "sofa", "sofa", [
    P(J("ソファに座ってください。", "ソファに すわって ください。", "sofa ni suwatte kudasai."), J("ソファに座る。", "ソファに すわる。", "sofa ni suwaru."), "Silakan duduk di sofa.", "Please have a seat on the sofa.", "sit"),
    P(J("このソファは大きいです。", "この ソファは おおきいです。", "kono sofa wa ookii desu."), J("このソファは大きい。", "この ソファは おおきい。", "kono sofa wa ookii."), "Sofa ini besar.", "This sofa is big.", "bounce")]),
  O("tv", "living", "📺", "N5", J("テレビ", "テレビ", "terebi"), "televisi", "TV", [
    P(J("テレビを見ます。", "テレビを みます。", "terebi o mimasu."), J("テレビを見る。", "テレビを みる。", "terebi o miru."), "Aku nonton TV.", "I watch TV.", "tv_on"),
    P(J("テレビをつけてください。", "テレビを つけて ください。", "terebi o tsukete kudasai."), J("テレビをつける。", "テレビを つける。", "terebi o tsukeru."), "Tolong nyalakan TV.", "Please turn on the TV.", "tv_on")]),
  O("table", "living", "🪵", "N5", J("テーブル", "テーブル", "teeburu"), "meja", "table", [
    P(J("テーブルの上に新聞があります。", "テーブルの うえに しんぶんが あります。", "teeburu no ue ni shinbun ga arimasu."), J("テーブルの上に新聞がある。", "テーブルの うえに しんぶんが ある。", "teeburu no ue ni shinbun ga aru."), "Ada koran di atas meja.", "There's a newspaper on the table.", "sparkle"),
    P(J("テーブルに置いてください。", "テーブルに おいて ください。", "teeburu ni oite kudasai."), J("テーブルに置く。", "テーブルに おく。", "teeburu ni oku."), "Tolong taruh di meja.", "Please put it on the table.", "put_down")]),
  O("chair", "living", "🪑", "N5", J("椅子", "いす", "isu"), "kursi", "chair", [
    P(J("椅子に座ります。", "いすに すわります。", "isu ni suwarimasu."), J("椅子に座る。", "いすに すわる。", "isu ni suwaru."), "Aku duduk di kursi.", "I sit on the chair.", "sit"),
    P(J("この椅子、いいですか。", "この いす、いいですか。", "kono isu, ii desu ka."), J("この椅子、いい？", "この いす、いい？", "kono isu, ii?"), "Kursi ini kosong?", "Is this chair free?", "wiggle")]),
  O("clock", "living", "🕰️", "N5", J("時計", "とけい", "tokei"), "jam dinding", "clock", [
    P(J("時計を見ます。", "とけいを みます。", "tokei o mimasu."), J("時計を見る。", "とけいを みる。", "tokei o miru."), "Aku lihat jam.", "I look at the clock.", "clock_tick"),
    P(J("時計を壁に掛けます。", "とけいを かべに かけます。", "tokei o kabe ni kakemasu."), J("時計を壁に掛ける。", "とけいを かべに かける。", "tokei o kabe ni kakeru."), "Aku gantung jam di dinding.", "I hang the clock on the wall.", "clock_tick")]),
  O("window", "living", "🪟", "N5", J("窓", "まど", "mado"), "jendela", "window", [
    P(J("窓を開けます。", "まどを あけます。", "mado o akemasu."), J("窓を開ける。", "まどを あける。", "mado o akeru."), "Aku buka jendela.", "I'll open the window.", "open_window"),
    P(J("窓を閉めてください。", "まどを しめて ください。", "mado o shimete kudasai."), J("窓を閉める。", "まどを しめる。", "mado o shimeru."), "Tolong tutup jendelanya.", "Please close the window.", "close_window")]),
  O("lamp", "living", "💡", "N5", J("電気", "でんき", "denki"), "lampu", "light", [
    P(J("電気をつけます。", "でんきを つけます。", "denki o tsukemasu."), J("電気をつける。", "でんきを つける。", "denki o tsukeru."), "Aku nyalakan lampu.", "I'll turn on the light.", "lamp_on"),
    P(J("電気を消してください。", "でんきを けして ください。", "denki o keshite kudasai."), J("電気を消す。", "でんきを けす。", "denki o kesu."), "Tolong matikan lampunya.", "Please turn off the light.", "lamp_off")]),
  // ===== 1F 廚房 =====
  O("fridge", "kitchen", "🧊", "N5", J("冷蔵庫", "れいぞうこ", "reizouko"), "kulkas", "fridge", [
    P(J("冷蔵庫を開けます。", "れいぞうこを あけます。", "reizouko o akemasu."), J("冷蔵庫を開ける。", "れいぞうこを あける。", "reizouko o akeru."), "Aku buka kulkas.", "I open the fridge.", "open_fridge"),
    P(J("冷蔵庫に牛乳があります。", "れいぞうこに ぎゅうにゅうが あります。", "reizouko ni gyuunyuu ga arimasu."), J("冷蔵庫に牛乳がある。", "れいぞうこに ぎゅうにゅうが ある。", "reizouko ni gyuunyuu ga aru."), "Ada susu di kulkas.", "There's milk in the fridge.", "open_fridge")]),
  O("stove", "kitchen", "🔥", "N5+", J("コンロ", "コンロ", "konro"), "kompor", "stove", [
    P(J("コンロの火をつけます。", "コンロの ひを つけます。", "konro no hi o tsukemasu."), J("コンロの火をつける。", "コンロの ひを つける。", "konro no hi o tsukeru."), "Aku nyalakan kompor.", "I turn on the stove.", "stove_on"),
    P(J("コンロが熱いから、気をつけます。", "コンロが あついから、きを つけます。", "konro ga atsui kara, ki o tsukemasu."), J("コンロが熱いから、気をつける。", "コンロが あついから、きを つける。", "konro ga atsui kara, ki o tsukeru."), "Kompornya panas, hati-hati.", "The stove is hot, so be careful.", "stove_on")]),
  O("sink", "kitchen", "🚰", "N5+", J("流し", "ながし", "nagashi"), "bak cuci piring", "sink", [
    P(J("流しでお皿を洗います。", "ながしで おさらを あらいます。", "nagashi de osara o araimasu."), J("流しでお皿を洗う。", "ながしで おさらを あらう。", "nagashi de osara o arau."), "Aku cuci piring di bak cuci.", "I wash the dishes in the sink.", "water_tap"),
    P(J("流しで手を洗います。", "ながしで てを あらいます。", "nagashi de te o araimasu."), J("流しで手を洗う。", "ながしで てを あらう。", "nagashi de te o arau."), "Aku cuci tangan di bak cuci.", "I wash my hands in the sink.", "water_tap")]),
  O("cup", "kitchen", "🥛", "N5", J("コップ", "コップ", "koppu"), "gelas", "cup", [
    P(J("コップで水を飲みます。", "コップで みずを のみます。", "koppu de mizu o nomimasu."), J("コップで水を飲む。", "コップで みずを のむ。", "koppu de mizu o nomu."), "Aku minum air pakai gelas.", "I drink water from a cup.", "drink"),
    P(J("コップをテーブルに置きます。", "コップを テーブルに おきます。", "koppu o teeburu ni okimasu."), J("コップをテーブルに置く。", "コップを テーブルに おく。", "koppu o teeburu ni oku."), "Aku taruh gelas di meja.", "I put the cup on the table.", "lift")]),
  O("plate", "kitchen", "🍽️", "N5", J("皿", "さら", "sara"), "piring", "plate", [
    P(J("お皿を出してください。", "おさらを だして ください。", "osara o dashite kudasai."), J("お皿を出す。", "おさらを だす。", "osara o dasu."), "Tolong ambil piringnya.", "Please get the plates out.", "lift"),
    P(J("このお皿はきれいです。", "この おさらは きれいです。", "kono osara wa kirei desu."), J("このお皿はきれいだ。", "この おさらは きれいだ。", "kono osara wa kirei da."), "Piring ini bersih.", "This plate is clean.", "sparkle")]),
  O("pot", "kitchen", "🍲", "N5+", J("鍋", "なべ", "nabe"), "panci", "pot", [
    P(J("鍋でスープを作ります。", "なべで スープを つくります。", "nabe de suupu o tsukurimasu."), J("鍋でスープを作る。", "なべで スープを つくる。", "nabe de suupu o tsukuru."), "Aku masak sup di panci.", "I make soup in the pot.", "cook"),
    P(J("この鍋は重いです。", "この なべは おもいです。", "kono nabe wa omoi desu."), J("この鍋は重い。", "この なべは おもい。", "kono nabe wa omoi."), "Panci ini berat.", "This pot is heavy.", "heavy_lift")]),
  O("apple", "kitchen", "🍎", "N5", J("りんご", "りんご", "ringo"), "apel", "apple", [
    P(J("りんごを食べます。", "りんごを たべます。", "ringo o tabemasu."), J("りんごを食べる。", "りんごを たべる。", "ringo o taberu."), "Aku makan apel.", "I eat an apple.", "eat"),
    P(J("このりんごはおいしいです。", "この りんごは おいしいです。", "kono ringo wa oishii desu."), J("このりんごはおいしい。", "この りんごは おいしい。", "kono ringo wa oishii."), "Apel ini enak.", "This apple is delicious.", "eat")]),
  // ===== 1F 廁所 =====
  O("toilet", "bathroom", "🚽", "N5", J("トイレ", "トイレ", "toire"), "kloset", "toilet", [
    P(J("トイレはどこですか。", "トイレは どこですか。", "toire wa doko desu ka."), J("トイレはどこ？", "トイレは どこ？", "toire wa doko?"), "Toiletnya di mana?", "Where's the bathroom?", "toilet_lid"),
    P(J("ちょっとトイレに行きます。", "ちょっと トイレに いきます。", "chotto toire ni ikimasu."), J("ちょっとトイレに行く。", "ちょっと トイレに いく。", "chotto toire ni iku."), "Aku ke toilet sebentar.", "I'm just going to the bathroom.", "flush")]),
  O("washbasin", "bathroom", "🧼", "N5+", J("洗面台", "せんめんだい", "senmendai"), "wastafel", "washbasin", [
    P(J("洗面台で顔を洗います。", "せんめんだいで かおを あらいます。", "senmendai de kao o araimasu."), J("洗面台で顔を洗う。", "せんめんだいで かおを あらう。", "senmendai de kao o arau."), "Aku cuci muka di wastafel.", "I wash my face at the washbasin.", "water_tap"),
    P(J("タオルは洗面台の上です。", "タオルは せんめんだいの うえです。", "taoru wa senmendai no ue desu."), J("タオルは洗面台の上だ。", "タオルは せんめんだいの うえだ。", "taoru wa senmendai no ue da."), "Handuknya di atas wastafel.", "The towel is by the washbasin.", "sparkle")]),
  O("shower", "bathroom", "🚿", "N5", J("シャワー", "シャワー", "shawaa"), "pancuran", "shower", [
    P(J("シャワーを浴びます。", "シャワーを あびます。", "shawaa o abimasu."), J("シャワーを浴びる。", "シャワーを あびる。", "shawaa o abiru."), "Aku mandi.", "I take a shower.", "shower_on"),
    P(J("シャワーのお湯が熱いです。", "シャワーの おゆが あついです。", "shawaa no oyu ga atsui desu."), J("シャワーのお湯が熱い。", "シャワーの おゆが あつい。", "shawaa no oyu ga atsui."), "Air showernya panas.", "The shower water is hot.", "shower_on")]),
  O("towel", "bathroom", "🧺", "N5", J("タオル", "タオル", "taoru"), "handuk", "towel", [
    P(J("タオルで手をふきます。", "タオルで てを ふきます。", "taoru de te o fukimasu."), J("タオルで手をふく。", "タオルで てを ふく。", "taoru de te o fuku."), "Aku lap tangan pakai handuk.", "I dry my hands with a towel.", "towel_wave"),
    P(J("タオルをください。", "タオルを ください。", "taoru o kudasai."), J("タオルをもらう。", "タオルを もらう。", "taoru o morau."), "Minta handuk.", "Can I have a towel?", "lift")]),
  O("toothbrush", "bathroom", "🪥", "N5+", J("歯ブラシ", "はブラシ", "haburashi"), "sikat gigi", "toothbrush", [
    P(J("歯ブラシで歯を磨きます。", "はブラシで はを みがきます。", "haburashi de ha o migakimasu."), J("歯ブラシで歯を磨く。", "はブラシで はを みがく。", "haburashi de ha o migaku."), "Aku gosok gigi pakai sikat gigi.", "I brush my teeth with a toothbrush.", "brush_teeth"),
    P(J("私の歯ブラシは青いです。", "わたしの はブラシは あおいです。", "watashi no haburashi wa aoi desu."), J("私の歯ブラシは青い。", "わたしの はブラシは あおい。", "watashi no haburashi wa aoi."), "Sikat gigi aku yang biru.", "My toothbrush is the blue one.", "lift")]),
  O("toilet_paper", "bathroom", "🧻", "N5+", J("トイレットペーパー", "トイレットペーパー", "toirettopeepaa"), "tisu toilet", "toilet paper", [
    P(J("トイレットペーパーがありません。", "トイレットペーパーが ありません。", "toirettopeepaa ga arimasen."), J("トイレットペーパーがない。", "トイレットペーパーが ない。", "toirettopeepaa ga nai."), "Tisu toiletnya habis.", "We're out of toilet paper.", "tp_roll"),
    P(J("トイレットペーパーはここです。", "トイレットペーパーは ここです。", "toirettopeepaa wa koko desu."), J("トイレットペーパーはここだ。", "トイレットペーパーは ここだ。", "toirettopeepaa wa koko da."), "Tisu toiletnya di sini.", "The toilet paper is here.", "tp_roll")]),
  // ===== 2F 房間 =====
  O("bed", "master_bedroom", "🛏️", "N5", J("ベッド", "ベッド", "beddo"), "tempat tidur", "bed", [
    P(J("ベッドで寝ます。", "ベッドで ねます。", "beddo de nemasu."), J("ベッドで寝る。", "ベッドで ねる。", "beddo de neru."), "Aku tidur di tempat tidur.", "I sleep in the bed.", "sleep"),
    P(J("朝七時にベッドから起きます。", "あさ しちじに ベッドから おきます。", "asa shichiji ni beddo kara okimasu."), J("朝七時にベッドから起きる。", "あさ しちじに ベッドから おきる。", "asa shichiji ni beddo kara okiru."), "Aku bangun dari tempat tidur jam tujuh pagi.", "I get out of bed at seven in the morning.", "wake")]),
  O("pillow", "master_bedroom", "🛌", "N5+", J("枕", "まくら", "makura"), "bantal", "pillow", [
    P(J("枕をベッドに置きます。", "まくらを ベッドに おきます。", "makura o beddo ni okimasu."), J("枕をベッドに置く。", "まくらを ベッドに おく。", "makura o beddo ni oku."), "Aku taruh bantal di tempat tidur.", "I put the pillow on the bed.", "lift"),
    P(J("枕をもう一つください。", "まくらを もう ひとつ ください。", "makura o mou hitotsu kudasai."), J("枕をもう一つもらう。", "まくらを もう ひとつ もらう。", "makura o mou hitotsu morau."), "Minta satu bantal lagi.", "Can I have one more pillow?", "bounce")]),
  O("desk", "master_bedroom", "🖊️", "N5", J("机", "つくえ", "tsukue"), "meja belajar", "desk", [
    P(J("机で勉強します。", "つくえで べんきょうします。", "tsukue de benkyou shimasu."), J("机で勉強する。", "つくえで べんきょうする。", "tsukue de benkyou suru."), "Aku belajar di meja.", "I study at my desk.", "study"),
    P(J("机の上にペンがあります。", "つくえの うえに ペンが あります。", "tsukue no ue ni pen ga arimasu."), J("机の上にペンがある。", "つくえの うえに ペンが ある。", "tsukue no ue ni pen ga aru."), "Ada pulpen di atas meja.", "There's a pen on the desk.", "sparkle")]),
  O("computer", "master_bedroom", "💻", "N5", J("パソコン", "パソコン", "pasokon"), "komputer", "computer", [
    P(J("パソコンを使います。", "パソコンを つかいます。", "pasokon o tsukaimasu."), J("パソコンを使う。", "パソコンを つかう。", "pasokon o tsukau."), "Aku pakai komputer.", "I use the computer.", "type"),
    P(J("パソコンでメールを書きます。", "パソコンで メールを かきます。", "pasokon de meeru o kakimasu."), J("パソコンでメールを書く。", "パソコンで メールを かく。", "pasokon de meeru o kaku."), "Aku nulis email di komputer.", "I write emails on the computer.", "type")]),
  O("book", "master_bedroom", "📚", "N5", J("本", "ほん", "hon"), "buku", "book", [
    P(J("本を読みます。", "ほんを よみます。", "hon o yomimasu."), J("本を読む。", "ほんを よむ。", "hon o yomu."), "Aku baca buku.", "I read a book.", "read"),
    P(J("この本はおもしろいです。", "この ほんは おもしろいです。", "kono hon wa omoshiroi desu."), J("この本はおもしろい。", "この ほんは おもしろい。", "kono hon wa omoshiroi."), "Buku ini menarik.", "This book is interesting.", "read")]),
  O("wardrobe", "master_bedroom", "👕", "N5+", J("クローゼット", "クローゼット", "kuroozetto"), "lemari pakaian", "wardrobe", [
    P(J("服をクローゼットに掛けます。", "ふくを クローゼットに かけます。", "fuku o kuroozetto ni kakemasu."), J("服をクローゼットに掛ける。", "ふくを クローゼットに かける。", "fuku o kuroozetto ni kakeru."), "Aku gantung baju di lemari.", "I hang my clothes in the wardrobe.", "open_cabinet"),
    P(J("クローゼットから服を出します。", "クローゼットから ふくを だします。", "kuroozetto kara fuku o dashimasu."), J("クローゼットから服を出す。", "クローゼットから ふくを だす。", "kuroozetto kara fuku o dasu."), "Aku ambil baju dari lemari.", "I take clothes out of the wardrobe.", "open_cabinet")]),
  // ===== 2F 陽台 =====
  O("washing_machine", "laundry", "🫧", "N5+", J("洗濯機", "せんたくき", "sentakuki"), "mesin cuci", "washing machine", [
    P(J("洗濯機で洗濯をします。", "せんたくきで せんたくを します。", "sentakuki de sentaku o shimasu."), J("洗濯機で洗濯をする。", "せんたくきで せんたくを する。", "sentakuki de sentaku o suru."), "Aku cuci baju pakai mesin cuci.", "I do the laundry in the washing machine.", "wash_clothes"),
    P(J("洗濯機を回します。", "せんたくきを まわします。", "sentakuki o mawashimasu."), J("洗濯機を回す。", "せんたくきを まわす。", "sentakuki o mawasu."), "Aku nyalakan mesin cuci.", "I run the washing machine.", "wash_clothes")]),
  O("clothesline", "balcony", "🧷", "N5+", J("物干し竿", "ものほしざお", "monohoshizao"), "jemuran", "clothesline", [
    P(J("物干し竿に服を干します。", "ものほしざおに ふくを ほします。", "monohoshizao ni fuku o hoshimasu."), J("物干し竿に服を干す。", "ものほしざおに ふくを ほす。", "monohoshizao ni fuku o hosu."), "Aku jemur baju di jemuran.", "I hang clothes on the clothesline.", "hang_clothes"),
    P(J("物干し竿の服はよく乾きます。", "ものほしざおの ふくは よく かわきます。", "monohoshizao no fuku wa yoku kawakimasu."), J("物干し竿の服はよく乾く。", "ものほしざおの ふくは よく かわく。", "monohoshizao no fuku wa yoku kawaku."), "Baju di jemuran cepat kering.", "Clothes on the clothesline dry fast.", "dry_clothes")]),
  O("clothes", "balcony", "👚", "N5", J("服", "ふく", "fuku"), "baju", "clothes", [
    P(J("服をたたみます。", "ふくを たたみます。", "fuku o tatamimasu."), J("服をたたむ。", "ふくを たたむ。", "fuku o tatamu."), "Aku lipat baju.", "I fold the clothes.", "fold_clothes"),
    P(J("服が乾きました。", "ふくが かわきました。", "fuku ga kawakimashita."), J("服が乾く。", "ふくが かわく。", "fuku ga kawaku."), "Bajunya sudah kering.", "The clothes are dry.", "hang_clothes")]),
  O("potted_plant", "balcony", "🪴", "N5+", J("鉢植え", "はちうえ", "hachiue"), "tanaman pot", "potted plant", [
    P(J("鉢植えに水をやります。", "はちうえに みずを やります。", "hachiue ni mizu o yarimasu."), J("鉢植えに水をやる。", "はちうえに みずを やる。", "hachiue ni mizu o yaru."), "Aku siram tanaman pot.", "I water the potted plant.", "water_plant"),
    P(J("鉢植えの葉が大きくなります。", "はちうえの はが おおきく なります。", "hachiue no ha ga ookiku narimasu."), J("鉢植えの葉が大きくなる。", "はちうえの はが おおきく なる。", "hachiue no ha ga ookiku naru."), "Daun tanaman pot jadi besar.", "The potted plant's leaves get big.", "plant_grow")]),
  O("slippers", "balcony", "🩴", "N5", J("スリッパ", "スリッパ", "surippa"), "sandal", "slippers", [
    P(J("スリッパを履きます。", "スリッパを はきます。", "surippa o hakimasu."), J("スリッパを履く。", "スリッパを はく。", "surippa o haku."), "Aku pakai sandal.", "I put on slippers.", "put_on_slippers"),
    P(J("ベランダでスリッパを脱ぎます。", "ベランダで スリッパを ぬぎます。", "beranda de surippa o nugimasu."), J("ベランダでスリッパを脱ぐ。", "ベランダで スリッパを ぬぐ。", "beranda de surippa o nugu."), "Aku lepas sandal di balkon.", "I take off my slippers on the balcony.", "take_off_slippers")]),
  O("balcony_chair", "balcony", "🪑", "N5", J("ベランダの椅子", "ベランダの いす", "beranda no isu"), "kursi balkon", "balcony chair", [
    P(J("ベランダの椅子で休みます。", "ベランダの いすで やすみます。", "beranda no isu de yasumimasu."), J("ベランダの椅子で休む。", "ベランダの いすで やすむ。", "beranda no isu de yasumu."), "Aku santai di kursi balkon.", "I relax on the balcony chair.", "sit"),
    P(J("ベランダの椅子でお茶を飲みます。", "ベランダの いすで おちゃを のみます。", "beranda no isu de ocha o nomimasu."), J("ベランダの椅子でお茶を飲む。", "ベランダの いすで おちゃを のむ。", "beranda no isu de ocha o nomu."), "Aku minum teh di kursi balkon.", "I drink tea on the balcony chair.", "sit")]),
  // ===== 3F 書房・休閒室 =====
  O("stairs", "third_floor", "🪜", "N5", J("階段", "かいだん", "kaidan"), "tangga", "stairs", [
    P(J("階段を上ります。", "かいだんを のぼります。", "kaidan o noborimasu."), J("階段を上る。", "かいだんを のぼる。", "kaidan o noboru."), "Aku naik tangga.", "I go up the stairs.", "climb_stairs"),
    P(J("階段を降ります。", "かいだんを おります。", "kaidan o orimasu."), J("階段を降りる。", "かいだんを おりる。", "kaidan o oriru."), "Aku turun tangga.", "I go down the stairs.", "descend_stairs")]),
  O("air_conditioner", "third_floor", "❄️", "N5+", J("エアコン", "エアコン", "eakon"), "AC", "air conditioner", [
    P(J("エアコンをつけます。", "エアコンを つけます。", "eakon o tsukemasu."), J("エアコンをつける。", "エアコンを つける。", "eakon o tsukeru."), "Aku nyalakan AC.", "I turn on the AC.", "ac_on"),
    P(J("エアコンで部屋が涼しいです。", "エアコンで へやが すずしいです。", "eakon de heya ga suzushii desu."), J("エアコンで部屋が涼しい。", "エアコンで へやが すずしい。", "eakon de heya ga suzushii."), "Kamarnya sejuk pakai AC.", "The AC makes the room cool.", "ac_on")]),
  O("fan", "third_floor", "🌀", "N5+", J("扇風機", "せんぷうき", "senpuuki"), "kipas angin", "fan", [
    P(J("扇風機をつけます。", "せんぷうきを つけます。", "senpuuki o tsukemasu."), J("扇風機をつける。", "せんぷうきを つける。", "senpuuki o tsukeru."), "Aku nyalakan kipas angin.", "I turn on the fan.", "fan_on"),
    P(J("扇風機で涼しいです。", "せんぷうきで すずしいです。", "senpuuki de suzushii desu."), J("扇風機で涼しい。", "せんぷうきで すずしい。", "senpuuki de suzushii."), "Pakai kipas angin jadi sejuk.", "The fan keeps me cool.", "fan_on")]),
  O("curtain", "third_floor", "🎐", "N5+", J("カーテン", "カーテン", "kaaten"), "gorden", "curtain", [
    P(J("カーテンを開けます。", "カーテンを あけます。", "kaaten o akemasu."), J("カーテンを開ける。", "カーテンを あける。", "kaaten o akeru."), "Aku buka gorden.", "I open the curtains.", "open_curtain"),
    P(J("カーテンを閉めます。", "カーテンを しめます。", "kaaten o shimemasu."), J("カーテンを閉める。", "カーテンを しめる。", "kaaten o shimeru."), "Aku tutup gorden.", "I close the curtains.", "close_curtain")]),
  O("suitcase", "third_floor", "🧳", "N5+", J("スーツケース", "スーツケース", "suutsukeesu"), "koper", "suitcase", [
    P(J("スーツケースに服を入れます。", "スーツケースに ふくを いれます。", "suutsukeesu ni fuku o iremasu."), J("スーツケースに服を入れる。", "スーツケースに ふくを いれる。", "suutsukeesu ni fuku o ireru."), "Aku masukkan baju ke koper.", "I pack clothes in my suitcase.", "open_suitcase"),
    P(J("スーツケースを持って旅行に行きます。", "スーツケースを もって りょこうに いきます。", "suutsukeesu o motte ryokou ni ikimasu."), J("スーツケースを持って旅行に行く。", "スーツケースを もって りょこうに いく。", "suutsukeesu o motte ryokou ni iku."), "Aku pergi liburan bawa koper.", "I'm going on a trip with my suitcase.", "suitcase_roll")]),
  O("guitar", "third_floor", "🎸", "N5", J("ギター", "ギター", "gitaa"), "gitar", "guitar", [
    P(J("ギターを弾きます。", "ギターを ひきます。", "gitaa o hikimasu."), J("ギターを弾く。", "ギターを ひく。", "gitaa o hiku."), "Aku main gitar.", "I play the guitar.", "play_guitar"),
    P(J("ギターを弾きながら歌います。", "ギターを ひきながら うたいます。", "gitaa o hikinagara utaimasu."), J("ギターを弾きながら歌う。", "ギターを ひきながら うたう。", "gitaa o hikinagara utau."), "Aku nyanyi sambil main gitar.", "I sing while playing the guitar.", "play_guitar")]),
  O("car", "parking", "🚗", "N5", J("車", "くるま", "kuruma"), "mobil", "car", [
    P(J("車に乗ります。", "くるまに のります。", "kuruma ni norimasu."), J("車に乗る。", "くるまに のる。", "kuruma ni noru."), "Aku naik mobil.", "I get in the car.", "car_drive"),
    P(J("車を止めます。", "くるまを とめます。", "kuruma o tomemasu."), J("車を止める。", "くるまを とめる。", "kuruma o tomeru."), "Aku parkir mobil.", "I park the car.", "car_park"),
    ALT(P(J("車を降ります。", "くるまを おります。", "kuruma o orimasu."), J("車を降りる。", "くるまを おりる。", "kuruma o oriru."), "Aku turun dari mobil.", "I get out of the car.", "car_exit"), [{ text: "車から降ります。", kana: "くるまから おります。", romaji: "kuruma kara orimasu.", audio: "a_car_2" }]),
    ALT(P(J("車を少しバックします。", "くるまを すこし バックします。", "kuruma o sukoshi bakku shimasu."), J("車を少しバックする。", "くるまを すこし バックする。", "kuruma o sukoshi bakku suru."), "Aku mundur sedikit.", "I back the car up a little.", "car_back"), [{ text: "Aku mundurin mobil sedikit.", audio: "a_car_3" }], "id"),
    ALT(ALT(P(J("車を端に寄せて止めます。", "くるまを はしに よせて とめます。", "kuruma o hashi ni yosete tomemasu."), J("車を端に寄せて止める。", "くるまを はしに よせて とめる。", "kuruma o hashi ni yosete tomeru."), "Aku berhenti di pinggir.", "I pull over to the side.", "car_pull"), [{ text: "左に寄せて止めます。", kana: "ひだりに よせて とめます。", romaji: "hidari ni yosete tomemasu.", audio: "a_car_4a" }, { text: "路肩に止めます。", kana: "ろかたに とめます。", romaji: "rokata ni tomemasu.", audio: "a_car_4b" }]), [{ text: "Aku minggir dulu.", audio: "a_car_4" }], "id"),
    ALT(P(J("車を少し前に出します。", "くるまを すこし まえに だします。", "kuruma o sukoshi mae ni dashimasu."), J("車を少し前に出す。", "くるまを すこし まえに だす。", "kuruma o sukoshi mae ni dasu."), "Aku maju sedikit.", "I move the car forward a little bit.", "car_forward"), [{ text: "Aku majuin mobil sedikit.", audio: "a_car_5" }], "id")]),
  O("scooter", "parking", "🛵", "N5+", J("バイク", "バイク", "baiku"), "sepeda motor", "scooter", [
    P(J("バイクに乗ります。", "バイクに のります。", "baiku ni norimasu."), J("バイクに乗る。", "バイクに のる。", "baiku ni noru."), "Aku naik motor.", "I ride my scooter.", "scooter_ride"),
    P(J("バイクのかぎをかけます。", "バイクの かぎを かけます。", "baiku no kagi o kakemasu."), J("バイクのかぎをかける。", "バイクの かぎを かける。", "baiku no kagi o kakeru."), "Aku kunci motor.", "I lock the scooter.", "scooter_lock")]),
  O("garage_gate", "parking", "🚧", "N5+", J("ガレージ", "ガレージ", "gareeji"), "pintu garasi", "garage gate", [
    P(J("ガレージを開けます。", "ガレージを あけます。", "gareeji o akemasu."), J("ガレージを開ける。", "ガレージを あける。", "gareeji o akeru."), "Aku buka pintu garasi.", "I open the garage gate.", "gate_open"),
    P(J("ガレージを閉めます。", "ガレージを しめます。", "gareeji o shimemasu."), J("ガレージを閉める。", "ガレージを しめる。", "gareeji o shimeru."), "Aku tutup pintu garasi.", "I close the garage gate.", "gate_close"),
    P(J("ガレージが壊れて、途中で止まりました。", "ガレージが こわれて、とちゅうで とまりました。", "gareeji ga kowarete, tochuu de tomarimashita."), J("ガレージが壊れて、途中で止まる。", "ガレージが こわれて、とちゅうで とまる。", "gareeji ga kowarete, tochuu de tomaru."), "Pintu garasi rusak dan macet di tengah.", "The garage door is broken and stuck halfway.", "gate_stuck"),
    P(J("リモコンでガレージを開けます。", "リモコンで ガレージを あけます。", "rimokon de gareeji o akemasu."), J("リモコンでガレージを開ける。", "リモコンで ガレージを あける。", "rimokon de gareeji o akeru."), "Aku buka pintu garasi dengan remote.", "I open the garage door with the remote.", "gate_remote")]),
  O("helmet", "parking", "⛑️", "N5+", J("ヘルメット", "ヘルメット", "herumetto"), "helm", "helmet", [
    P(J("ヘルメットをかぶります。", "ヘルメットを かぶります。", "herumetto o kaburimasu."), J("ヘルメットをかぶる。", "ヘルメットを かぶる。", "herumetto o kaburu."), "Aku pakai helm.", "I put on my helmet.", "helmet_put_on"),
    P(J("ヘルメットを脱ぎます。", "ヘルメットを ぬぎます。", "herumetto o nugimasu."), J("ヘルメットを脱ぐ。", "ヘルメットを ぬぐ。", "herumetto o nugu."), "Aku lepas helm.", "I take off my helmet.", "helmet_take_off")]),
  O("tire", "parking", "🛞", "N5+", J("タイヤ", "タイヤ", "taiya"), "ban", "tire", [
    P(J("タイヤに空気を入れます。", "タイヤに くうきを いれます。", "taiya ni kuuki o iremasu."), J("タイヤに空気を入れる。", "タイヤに くうきを いれる。", "taiya ni kuuki o ireru."), "Aku isi angin ban.", "I pump up the tire.", "tire_pump"),
    P(J("タイヤを替えます。", "タイヤを かえます。", "taiya o kaemasu."), J("タイヤを替える。", "タイヤを かえる。", "taiya o kaeru."), "Aku ganti ban.", "I change the tire.", "tire_roll")]),
  O("cardboard_box", "storage", "📦", "N5", J("箱", "はこ", "hako"), "kardus", "cardboard box", [
    P(J("箱を開けます。", "はこを あけます。", "hako o akemasu."), J("箱を開ける。", "はこを あける。", "hako o akeru."), "Aku buka kardus.", "I open the box.", "box_open"),
    P(J("箱を運びます。", "はこを はこびます。", "hako o hakobimasu."), J("箱を運ぶ。", "はこを はこぶ。", "hako o hakobu."), "Aku angkat kardus.", "I carry the box.", "heavy_lift")]),
  O("vacuum", "storage", "🧹", "N5+", J("掃除機", "そうじき", "soujiki"), "penyedot debu", "vacuum cleaner", [
    P(J("掃除機をかけます。", "そうじきを かけます。", "soujiki o kakemasu."), J("掃除機をかける。", "そうじきを かける。", "soujiki o kakeru."), "Aku sedot debu.", "I vacuum the floor.", "vacuum_run"),
    P(J("掃除機で部屋を掃除します。", "そうじきで へやを そうじします。", "soujiki de heya o souji shimasu."), J("掃除機で部屋を掃除する。", "そうじきで へやを そうじする。", "soujiki de heya o souji suru."), "Aku bersihkan kamar pakai penyedot debu.", "I clean the room with the vacuum.", "vacuum_run")]),
  O("toolbox", "storage", "🧰", "N5+", J("工具箱", "こうぐばこ", "kougubako"), "kotak perkakas", "toolbox", [
    P(J("工具箱を出します。", "こうぐばこを だします。", "kougubako o dashimasu."), J("工具箱を出す。", "こうぐばこを だす。", "kougubako o dasu."), "Aku ambil kotak perkakas.", "I take out the toolbox.", "toolbox_open"),
    P(J("工具箱の道具でいすを直します。", "こうぐばこの どうぐで いすを なおします。", "kougubako no dougu de isu o naoshimasu."), J("工具箱の道具でいすを直す。", "こうぐばこの どうぐで いすを なおす。", "kougubako no dougu de isu o naosu."), "Aku perbaiki kursi pakai alat dari kotak perkakas.", "I fix the chair with tools from the toolbox.", "hammer")]),
  O("ladder", "storage", "🪜", "N5+", J("はしご", "はしご", "hashigo"), "tangga lipat", "step ladder", [
    P(J("はしごに上ります。", "はしごに のぼります。", "hashigo ni noborimasu."), J("はしごに上る。", "はしごに のぼる。", "hashigo ni noboru."), "Aku naik tangga lipat.", "I climb the ladder.", "ladder_climb"),
    P(J("はしごを降ります。", "はしごを おります。", "hashigo o orimasu."), J("はしごを降りる。", "はしごを おりる。", "hashigo o oriru."), "Aku turun dari tangga.", "I climb down the ladder.", "ladder_down")]),
  O("broom", "storage", "🧹", "N5+", J("ほうき", "ほうき", "houki"), "sapu", "broom", [
    P(J("ほうきで掃きます。", "ほうきで はきます。", "houki de hakimasu."), J("ほうきで掃く。", "ほうきで はく。", "houki de haku."), "Aku menyapu.", "I sweep with a broom.", "sweep"),
    P(J("ほうきでごみを集めます。", "ほうきで ごみを あつめます。", "houki de gomi o atsumemasu."), J("ほうきでごみを集める。", "ほうきで ごみを あつめる。", "houki de gomi o atsumeru."), "Aku kumpulkan sampah pakai sapu.", "I gather the trash with a broom.", "sweep")]),
  O("elevator_car", "elevator", "🛗", "N5", J("エレベーター", "エレベーター", "erebeetaa"), "lift", "elevator", [
    P(J("エレベーターに乗ります。", "エレベーターに のります。", "erebeetaa ni norimasu."), J("エレベーターに乗る。", "エレベーターに のる。", "erebeetaa ni noru."), "Aku naik lift.", "I take the elevator.", "elevator_ride"),
    P(J("エレベーターで三階へ行きます。", "エレベーターで さんがいへ いきます。", "erebeetaa de sangai e ikimasu."), J("エレベーターで三階へ行く。", "エレベーターで さんがいへ いく。", "erebeetaa de sangai e iku."), "Aku ke lantai tiga naik lift.", "I go up to the third floor by elevator.", "elevator_ride")]),
  O("elevator_button", "elevator", "🔘", "N5+", J("ボタン", "ボタン", "botan"), "tombol lift", "elevator button", [
    P(J("ボタンを押します。", "ボタンを おします。", "botan o oshimasu."), J("ボタンを押す。", "ボタンを おす。", "botan o osu."), "Aku tekan tombol.", "I press the button.", "elevator_call"),
    P(J("ボタンを押すと、ドアが開きます。", "ボタンを おすと、ドアが あきます。", "botan o osu to, doa ga akimasu."), J("ボタンを押すと、ドアが開く。", "ボタンを おすと、ドアが あく。", "botan o osu to, doa ga aku."), "Kalau tombol ditekan, pintunya terbuka.", "When I press the button, the doors open.", "elevator_call")]),
  O("bunk_bed", "kids_room", "🛏️", "N5+", J("二段ベッド", "にだんベッド", "nidan beddo"), "tempat tidur tingkat", "bunk bed", [
    P(J("二段ベッドの上で寝ます。", "にだんベッドの うえで ねます。", "nidan beddo no ue de nemasu."), J("二段ベッドの上で寝る。", "にだんベッドの うえで ねる。", "nidan beddo no ue de neru."), "Aku tidur di atas tempat tidur tingkat.", "I sleep on top of the bunk bed.", "sleep"),
    P(J("二段ベッドのはしごで上ります。", "にだんベッドの はしごで のぼります。", "nidan beddo no hashigo de noborimasu."), J("二段ベッドのはしごで上る。", "にだんベッドの はしごで のぼる。", "nidan beddo no hashigo de noboru."), "Aku naik tempat tidur tingkat lewat tangga.", "I climb the bunk bed ladder.", "bunk_climb")]),
  O("toys", "kids_room", "🧸", "N5+", J("おもちゃ", "おもちゃ", "omocha"), "mainan", "toys", [
    P(J("おもちゃで遊びます。", "おもちゃで あそびます。", "omocha de asobimasu."), J("おもちゃで遊ぶ。", "おもちゃで あそぶ。", "omocha de asobu."), "Aku main mainan.", "I play with toys.", "toys_hop"),
    P(J("おもちゃを片付けます。", "おもちゃを かたづけます。", "omocha o katazukemasu."), J("おもちゃを片付ける。", "おもちゃを かたづける。", "omocha o katazukeru."), "Aku beresin mainan.", "I put the toys away.", "toys_tidy")]),
  O("plush_toy", "kids_room", "🐻", "N5+", J("ぬいぐるみ", "ぬいぐるみ", "nuigurumi"), "boneka", "stuffed bear", [
    P(J("ぬいぐるみを抱きます。", "ぬいぐるみを だきます。", "nuigurumi o dakimasu."), J("ぬいぐるみを抱く。", "ぬいぐるみを だく。", "nuigurumi o daku."), "Aku peluk boneka.", "I hug my teddy bear.", "plush_hug"),
    P(J("くまのぬいぐるみが好きです。", "くまの ぬいぐるみが すきです。", "kuma no nuigurumi ga suki desu."), J("くまのぬいぐるみが好きだ。", "くまの ぬいぐるみが すきだ。", "kuma no nuigurumi ga suki da."), "Aku suka boneka beruang.", "I love my teddy bear.", "plush_wave")]),
  O("backpack", "kids_room", "🎒", "N5", J("かばん", "かばん", "kaban"), "tas sekolah", "school bag", [
    P(J("かばんを持ちます。", "かばんを もちます。", "kaban o mochimasu."), J("かばんを持つ。", "かばんを もつ。", "kaban o motsu."), "Aku bawa tas.", "I pick up my school bag.", "lift"),
    P(J("かばんに教科書を入れます。", "かばんに きょうかしょを いれます。", "kaban ni kyoukasho o iremasu."), J("かばんに教科書を入れる。", "かばんに きょうかしょを いれる。", "kaban ni kyoukasho o ireru."), "Aku masukkan buku pelajaran ke tas sekolah.", "I put my textbooks in my school bag.", "backpack_pack")]),
  O("globe", "kids_room", "🌍", "N5+", J("地球儀", "ちきゅうぎ", "chikyuugi"), "bola dunia", "globe", [
    P(J("地球儀を回します。", "ちきゅうぎを まわします。", "chikyuugi o mawashimasu."), J("地球儀を回す。", "ちきゅうぎを まわす。", "chikyuugi o mawasu."), "Aku putar bola dunia.", "I spin the globe.", "globe_spin"),
    P(J("地球儀で日本を探します。", "ちきゅうぎで にほんを さがします。", "chikyuugi de nihon o sagashimasu."), J("地球儀で日本を探す。", "ちきゅうぎで にほんを さがす。", "chikyuugi de nihon o sagasu."), "Aku cari Jepang di bola dunia.", "I look for Japan on the globe.", "globe_spin")]),
  O("dryer", "laundry", "🌀", "N5+", J("乾燥機", "かんそうき", "kansouki"), "mesin pengering", "dryer", [
    P(J("乾燥機を使います。", "かんそうきを つかいます。", "kansouki o tsukaimasu."), J("乾燥機を使う。", "かんそうきを つかう。", "kansouki o tsukau."), "Aku pakai mesin pengering.", "I use the dryer.", "dryer_spin"),
    P(J("乾燥機で服を乾かします。", "かんそうきで ふくを かわかします。", "kansouki de fuku o kawakashimasu."), J("乾燥機で服を乾かす。", "かんそうきで ふくを かわかす。", "kansouki de fuku o kawakasu."), "Aku keringkan baju pakai mesin pengering.", "I dry the clothes in the dryer.", "dryer_spin")]),
  O("detergent", "laundry", "🧴", "N5+", J("洗剤", "せんざい", "senzai"), "deterjen", "detergent", [
    P(J("洗剤を入れます。", "せんざいを いれます。", "senzai o iremasu."), J("洗剤を入れる。", "せんざいを いれる。", "senzai o ireru."), "Aku masukkan deterjen.", "I add the detergent.", "pour_detergent"),
    P(J("洗剤を買います。", "せんざいを かいます。", "senzai o kaimasu."), J("洗剤を買う。", "せんざいを かう。", "senzai o kau."), "Aku beli deterjen.", "I buy detergent.", "bounce")]),
  O("laundry_basket", "laundry", "🧺", "N5+", J("洗濯かご", "せんたくかご", "sentakukago"), "keranjang cucian", "laundry basket", [
    P(J("服をかごに入れます。", "ふくを かごに いれます。", "fuku o kago ni iremasu."), J("服をかごに入れる。", "ふくを かごに いれる。", "fuku o kago ni ireru."), "Aku taruh baju di keranjang.", "I put the clothes in the basket.", "basket_fill"),
    P(J("かごを運びます。", "かごを はこびます。", "kago o hakobimasu."), J("かごを運ぶ。", "かごを はこぶ。", "kago o hakobu."), "Aku bawa keranjang.", "I carry the basket.", "heavy_lift")]),
  O("iron", "laundry", "♨️", "N5+", J("アイロン", "アイロン", "airon"), "setrika", "iron", [
    P(J("アイロンをかけます。", "アイロンを かけます。", "airon o kakemasu."), J("アイロンをかける。", "アイロンを かける。", "airon o kakeru."), "Aku setrika baju.", "I iron the clothes.", "iron_glide"),
    P(J("アイロンは熱いです。", "アイロンは あついです。", "airon wa atsui desu."), J("アイロンは熱い。", "アイロンは あつい。", "airon wa atsui."), "Setrikanya panas.", "The iron is hot.", "iron_glide")]),
  O("altar_table", "altar_room", "🪷", "N5+", J("仏壇", "ぶつだん", "butsudan"), "altar", "altar table", [
    P(J("仏壇に手を合わせます。", "ぶつだんに てを あわせます。", "butsudan ni te o awasemasu."), J("仏壇に手を合わせる。", "ぶつだんに てを あわせる。", "butsudan ni te o awaseru."), "Aku berdoa di depan altar.", "I pray at the altar.", "pray"),
    P(J("仏壇をきれいにします。", "ぶつだんを きれいに します。", "butsudan o kirei ni shimasu."), J("仏壇をきれいにする。", "ぶつだんを きれいに する。", "butsudan o kirei ni suru."), "Aku bersihkan altar.", "I clean the altar.", "clean_altar")]),
  O("incense", "altar_room", "🥢", "N5+", J("お線香", "おせんこう", "osenkou"), "dupa", "incense", [
    P(J("お線香をあげます。", "おせんこうを あげます。", "osenkou o agemasu."), J("お線香をあげる。", "おせんこうを あげる。", "osenkou o ageru."), "Aku nyalakan dupa.", "I offer incense.", "incense_smoke"),
    P(J("お線香のいいにおいがします。", "おせんこうの いい においが します。", "osenkou no ii nioi ga shimasu."), J("お線香のいいにおいがする。", "おせんこうの いい においが する。", "osenkou no ii nioi ga suru."), "Dupanya wangi.", "The incense smells nice.", "incense_smoke")]),
  O("incense_burner", "altar_room", "🏺", "N5+", J("香炉", "こうろ", "kouro"), "tempat dupa", "incense burner", [
    P(J("香炉にお線香を立てます。", "こうろに おせんこうを たてます。", "kouro ni osenkou o tatemasu."), J("香炉にお線香を立てる。", "こうろに おせんこうを たてる。", "kouro ni osenkou o tateru."), "Aku pasang dupa di tempat dupa.", "I place incense in the burner.", "incense_smoke"),
    P(J("香炉の灰を片付けます。", "こうろの はいを かたづけます。", "kouro no hai o katazukemasu."), J("香炉の灰を片付ける。", "こうろの はいを かたづける。", "kouro no hai o katazukeru."), "Aku bersihkan abu dupa.", "I clear the ash from the burner.", "clean_altar")]),
  O("candle", "altar_room", "🕯️", "N5+", J("ろうそく", "ろうそく", "rousoku"), "lilin", "candle", [
    P(J("ろうそくに火をつけます。", "ろうそくに ひを つけます。", "rousoku ni hi o tsukemasu."), J("ろうそくに火をつける。", "ろうそくに ひを つける。", "rousoku ni hi o tsukeru."), "Aku nyalakan lilin.", "I light the candles.", "candle_flicker"),
    P(J("ろうそくの火を消します。", "ろうそくの ひを けします。", "rousoku no hi o keshimasu."), J("ろうそくの火を消す。", "ろうそくの ひを けす。", "rousoku no hi o kesu."), "Aku matikan lilin.", "I blow out the candles.", "candle_out")]),
  O("offering_fruit", "altar_room", "🍊", "N5+", J("お供え物", "おそなえもの", "osonaemono"), "buah sesajen", "fruit offering", [
    P(J("お供え物を並べます。", "おそなえものを ならべます。", "osonaemono o narabemasu."), J("お供え物を並べる。", "おそなえものを ならべる。", "osonaemono o naraberu."), "Aku tata buah sesajen.", "I arrange the fruit offering.", "fruit_offer"),
    P(J("お供え物をいただきます。", "おそなえものを いただきます。", "osonaemono o itadakimasu."), J("お供え物をいただく。", "おそなえものを いただく。", "osonaemono o itadaku."), "Aku makan buah sesajen.", "We share the offering fruit.", "eat")]),
  O("dehumidifier", "basement", "💧", "N5+", J("除湿機", "じょしつき", "joshitsuki"), "alat pengering udara", "dehumidifier", [
    P(J("除湿機をつけます。", "じょしつきを つけます。", "joshitsuki o tsukemasu."), J("除湿機をつける。", "じょしつきを つける。", "joshitsuki o tsukeru."), "Aku nyalakan alat pengering udara.", "I turn on the dehumidifier.", "dehumid_on"),
    P(J("除湿機で湿気を取ります。", "じょしつきで しっけを とります。", "joshitsuki de shikke o torimasu."), J("除湿機で湿気を取る。", "じょしつきで しっけを とる。", "joshitsuki de shikke o toru."), "Aku kurangi kelembapan pakai alat pengering udara.", "I remove the humidity with the dehumidifier.", "dehumid_on")]),
  O("treadmill", "basement", "🏃", "N5+", J("ランニングマシン", "ランニングマシン", "ranningu mashin"), "treadmill", "treadmill", [
    P(J("ランニングマシンで走ります。", "ランニングマシンで はしります。", "ranningu mashin de hashirimasu."), J("ランニングマシンで走る。", "ランニングマシンで はしる。", "ranningu mashin de hashiru."), "Aku lari di treadmill.", "I run on the treadmill.", "treadmill_run"),
    P(J("ランニングマシンで運動します。", "ランニングマシンで うんどうします。", "ranningu mashin de undou shimasu."), J("ランニングマシンで運動する。", "ランニングマシンで うんどうする。", "ranningu mashin de undou suru."), "Aku olahraga di treadmill.", "I exercise on the treadmill.", "treadmill_run")]),
  O("projector", "basement", "📽️", "N5+", J("プロジェクター", "プロジェクター", "purojekutaa"), "proyektor", "projector", [
    P(J("プロジェクターで映画を見ます。", "プロジェクターで えいがを みます。", "purojekutaa de eiga o mimasu."), J("プロジェクターで映画を見る。", "プロジェクターで えいがを みる。", "purojekutaa de eiga o miru."), "Aku nonton film pakai proyektor.", "I watch a movie with the projector.", "projector_on"),
    P(J("プロジェクターをつけます。", "プロジェクターを つけます。", "purojekutaa o tsukemasu."), J("プロジェクターをつける。", "プロジェクターを つける。", "purojekutaa o tsukeru."), "Aku nyalakan proyektor.", "I turn on the projector.", "projector_on")]),
  O("freezer", "basement", "🧊", "N5+", J("冷凍庫", "れいとうこ", "reitouko"), "lemari es beku", "freezer", [
    P(J("冷凍庫を開けます。", "れいとうこを あけます。", "reitouko o akemasu."), J("冷凍庫を開ける。", "れいとうこを あける。", "reitouko o akeru."), "Aku buka freezer.", "I open the freezer.", "freezer_open"),
    P(J("冷凍庫からアイスを出します。", "れいとうこから アイスを だします。", "reitouko kara aisu o dashimasu."), J("冷凍庫からアイスを出す。", "れいとうこから アイスを だす。", "reitouko kara aisu o dasu."), "Aku ambil es krim dari freezer.", "I take ice cream out of the freezer.", "freezer_open")]),
  O("water_heater", "basement", "🔥", "N5+", J("給湯器", "きゅうとうき", "kyuutouki"), "pemanas air", "water heater", [
    P(J("給湯器でお湯を沸かします。", "きゅうとうきで おゆを わかします。", "kyuutouki de oyu o wakashimasu."), J("給湯器でお湯を沸かす。", "きゅうとうきで おゆを わかす。", "kyuutouki de oyu o wakasu."), "Aku panaskan air pakai pemanas air.", "I heat water with the water heater.", "heater_on"),
    P(J("給湯器をつけます。", "きゅうとうきを つけます。", "kyuutouki o tsukemasu."), J("給湯器をつける。", "きゅうとうきを つける。", "kyuutouki o tsukeru."), "Aku nyalakan pemanas air.", "I turn on the water heater.", "heater_on")]),
  O("flashlight", "basement", "🔦", "N5+", J("懐中電灯", "かいちゅうでんとう", "kaichuu dentou"), "senter", "flashlight", [
    P(J("懐中電灯をつけます。", "かいちゅうでんとうを つけます。", "kaichuu dentou o tsukemasu."), J("懐中電灯をつける。", "かいちゅうでんとうを つける。", "kaichuu dentou o tsukeru."), "Aku nyalakan senter.", "I turn on the flashlight.", "flashlight_on"),
    P(J("懐中電灯で暗いところを照らします。", "かいちゅうでんとうで くらい ところを てらします。", "kaichuu dentou de kurai tokoro o terashimasu."), J("懐中電灯で暗いところを照らす。", "かいちゅうでんとうで くらい ところを てらす。", "kaichuu dentou de kurai tokoro o terasu."), "Aku sorot tempat gelap pakai senter.", "I light up the dark corner with the flashlight.", "flashlight_on")]),
  // ===== 空間單字（房間名稱；isRoomWord：不進入「找物品測驗」，點選時鏡頭飛到該空間）=====
  R("room_parking", "parking", "🅿️", J("駐車場", "ちゅうしゃじょう", "chuushajou"), "tempat parkir", "parking lot", [
    T(P(J("駐車場に車を止めます。", "ちゅうしゃじょうに くるまを とめます。", "chuushajou ni kuruma o tomemasu."), J("駐車場に車を止める。", "ちゅうしゃじょうに くるまを とめる。", "chuushajou ni kuruma o tomeru."), "Aku parkir mobil di tempat parkir.", "I park the car in the parking lot.", "car_park"), "car"),
    T(P(J("駐車場から車を出します。", "ちゅうしゃじょうから くるまを だします。", "chuushajou kara kuruma o dashimasu."), J("駐車場から車を出す。", "ちゅうしゃじょうから くるまを だす。", "chuushajou kara kuruma o dasu."), "Aku keluarin mobil dari tempat parkir.", "I pull the car out of the parking lot.", "car_drive"), "car"),
    P(J("駐車場が空いています。", "ちゅうしゃじょうが あいて います。", "chuushajou ga aite imasu."), J("駐車場が空いている。", "ちゅうしゃじょうが あいて いる。", "chuushajou ga aite iru."), "Tempat parkirnya kosong.", "The parking lot has open spots.", null)]),
  R("room_garden", "garden", "🌷", J("庭", "にわ", "niwa"), "halaman depan", "front yard", [
    T(P(J("庭の花に水をやります。", "にわの はなに みずを やります。", "niwa no hana ni mizu o yarimasu."), J("庭の花に水をやる。", "にわの はなに みずを やる。", "niwa no hana ni mizu o yaru."), "Aku siram bunga di halaman depan.", "I water the flowers in the front yard.", "water_flowers"), "flower"),
    P(J("庭で休みます。", "にわで やすみます。", "niwa de yasumimasu."), J("庭で休む。", "にわで やすむ。", "niwa de yasumu."), "Aku santai di halaman depan.", "I relax in the front yard.", null)]),
  R("room_basement", "basement", "🔦", J("地下室", "ちかしつ", "chikashitsu"), "ruang bawah tanah", "basement", [
    P(J("地下室に入ります。", "ちかしつに はいります。", "chikashitsu ni hairimasu."), J("地下室に入る。", "ちかしつに はいる。", "chikashitsu ni hairu."), "Aku masuk ke ruang bawah tanah.", "I go into the basement.", null),
    P(J("地下室を片付けます。", "ちかしつを かたづけます。", "chikashitsu o katazukemasu."), J("地下室を片付ける。", "ちかしつを かたづける。", "chikashitsu o katazukeru."), "Aku beresin ruang bawah tanah.", "I tidy up the basement.", null)]),
  R("room_entrance", "entrance", "🚪", J("玄関", "げんかん", "genkan"), "pintu masuk", "entrance", [
    T(P(J("玄関で靴を脱ぎます。", "げんかんで くつを ぬぎます。", "genkan de kutsu o nugimasu."), J("玄関で靴を脱ぐ。", "げんかんで くつを ぬぐ。", "genkan de kutsu o nugu."), "Aku lepas sepatu di pintu masuk.", "I take off my shoes at the entrance.", "take_off_shoes"), "shoes"),
    P(J("玄関の電気をつけます。", "げんかんの でんきを つけます。", "genkan no denki o tsukemasu."), J("玄関の電気をつける。", "げんかんの でんきを つける。", "genkan no denki o tsukeru."), "Aku nyalakan lampu di pintu masuk.", "I turn on the light at the entrance.", null)]),
  R("room_living", "living", "🛋️", J("リビング", "リビング", "ribingu"), "ruang tamu", "living room", [
    T(P(J("リビングでテレビを見ます。", "リビングで テレビを みます。", "ribingu de terebi o mimasu."), J("リビングでテレビを見る。", "リビングで テレビを みる。", "ribingu de terebi o miru."), "Aku nonton TV di ruang tamu.", "I watch TV in the living room.", "tv_on"), "tv"),
    P(J("リビングを掃除します。", "リビングを そうじします。", "ribingu o souji shimasu."), J("リビングを掃除する。", "リビングを そうじする。", "ribingu o souji suru."), "Aku bersihkan ruang tamu.", "I clean the living room.", null)]),
  R("room_kitchen", "kitchen", "🍳", J("台所", "だいどころ", "daidokoro"), "dapur", "kitchen", [
    T(P(J("台所で夕ご飯を作ります。", "だいどころで ゆうごはんを つくります。", "daidokoro de yuugohan o tsukurimasu."), J("台所で夕ご飯を作る。", "だいどころで ゆうごはんを つくる。", "daidokoro de yuugohan o tsukuru."), "Aku masak makan malam di dapur.", "I make dinner in the kitchen.", "stove_on"), "stove"),
    P(J("台所を片付けます。", "だいどころを かたづけます。", "daidokoro o katazukemasu."), J("台所を片付ける。", "だいどころを かたづける。", "daidokoro o katazukeru."), "Aku beresin dapur.", "I tidy up the kitchen.", null)]),
  R("room_storage", "storage", "📦", J("物置", "ものおき", "monooki"), "gudang", "storage room", [
    P(J("物置に掃除機を入れます。", "ものおきに そうじきを いれます。", "monooki ni soujiki o iremasu."), J("物置に掃除機を入れる。", "ものおきに そうじきを いれる。", "monooki ni soujiki o ireru."), "Aku masukkan penyedot debu ke gudang.", "I put the vacuum cleaner in the storage room.", null),
    P(J("物置からはしごを出します。", "ものおきから はしごを だします。", "monooki kara hashigo o dashimasu."), J("物置からはしごを出す。", "ものおきから はしごを だす。", "monooki kara hashigo o dasu."), "Aku keluarin tangga lipat dari gudang.", "I take the ladder out of the storage room.", null)]),
  R("room_master_bedroom", "master_bedroom", "🛏️", J("寝室", "しんしつ", "shinshitsu"), "kamar tidur utama", "master bedroom", [
    T(P(J("寝室で寝ます。", "しんしつで ねます。", "shinshitsu de nemasu."), J("寝室で寝る。", "しんしつで ねる。", "shinshitsu de neru."), "Aku tidur di kamar tidur utama.", "I sleep in the master bedroom.", "sleep"), "bed"),
    P(J("寝室のカーテンを閉めます。", "しんしつの カーテンを しめます。", "shinshitsu no kaaten o shimemasu."), J("寝室のカーテンを閉める。", "しんしつの カーテンを しめる。", "shinshitsu no kaaten o shimeru."), "Aku tutup gorden kamar tidur utama.", "I close the master bedroom curtains.", null)]),
  R("room_kids_room", "kids_room", "🧸", J("子ども部屋", "こどもべや", "kodomobeya"), "kamar anak", "kids' room", [
    T(P(J("子どもが子ども部屋で遊びます。", "こどもが こどもべやで あそびます。", "kodomo ga kodomobeya de asobimasu."), J("子どもが子ども部屋で遊ぶ。", "こどもが こどもべやで あそぶ。", "kodomo ga kodomobeya de asobu."), "Anak-anak main di kamar anak.", "The kids play in the kids' room.", "toys_hop"), "toys"),
    T(P(J("子ども部屋を片付けます。", "こどもべやを かたづけます。", "kodomobeya o katazukemasu."), J("子ども部屋を片付ける。", "こどもべやを かたづける。", "kodomobeya o katazukeru."), "Aku beresin kamar anak.", "I tidy up the kids' room.", "toys_tidy"), "toys")]),
  R("room_laundry", "laundry", "🫧", J("洗濯室", "せんたくしつ", "sentakushitsu"), "ruang cuci", "laundry room", [
    T(P(J("洗濯室で洗濯をします。", "せんたくしつで せんたくを します。", "sentakushitsu de sentaku o shimasu."), J("洗濯室で洗濯をする。", "せんたくしつで せんたくを する。", "sentakushitsu de sentaku o suru."), "Aku cuci baju di ruang cuci.", "I do the laundry in the laundry room.", "wash_clothes"), "washing_machine"),
    P(J("洗濯室で服をたたみます。", "せんたくしつで ふくを たたみます。", "sentakushitsu de fuku o tatamimasu."), J("洗濯室で服をたたむ。", "せんたくしつで ふくを たたむ。", "sentakushitsu de fuku o tatamu."), "Aku lipat baju di ruang cuci.", "I fold clothes in the laundry room.", null)]),
  R("room_balcony", "balcony", "🧺", J("ベランダ", "ベランダ", "beranda"), "balkon", "balcony", [
    T(P(J("ベランダで服を干します。", "ベランダで ふくを ほします。", "beranda de fuku o hoshimasu."), J("ベランダで服を干す。", "ベランダで ふくを ほす。", "beranda de fuku o hosu."), "Aku jemur baju di balkon.", "I hang clothes on the balcony.", "hang_clothes"), "clothesline"),
    P(J("ベランダに出ます。", "ベランダに でます。", "beranda ni demasu."), J("ベランダに出る。", "ベランダに でる。", "beranda ni deru."), "Aku keluar ke balkon.", "I step out onto the balcony.", null)]),
  R("room_altar_room", "altar_room", "🪷", J("仏間", "ぶつま", "butsuma"), "ruang altar", "altar room", [
    T(P(J("仏間で手を合わせます。", "ぶつまで てを あわせます。", "butsuma de te o awasemasu."), J("仏間で手を合わせる。", "ぶつまで てを あわせる。", "butsuma de te o awaseru."), "Aku berdoa di ruang altar.", "I pray in the altar room.", "pray"), "altar_table"),
    P(J("仏間を掃除します。", "ぶつまを そうじします。", "butsuma o souji shimasu."), J("仏間を掃除する。", "ぶつまを そうじする。", "butsuma o souji suru."), "Aku bersihkan ruang altar.", "I clean the altar room.", null)]),
  R("room_third_floor", "third_floor", "3️⃣", J("三階", "さんがい", "sangai"), "lantai tiga", "third floor", [
    T(P(J("階段で三階に上ります。", "かいだんで さんがいに のぼります。", "kaidan de sangai ni noborimasu."), J("階段で三階に上る。", "かいだんで さんがいに のぼる。", "kaidan de sangai ni noboru."), "Aku naik tangga ke lantai tiga.", "I walk up to the third floor.", "climb_stairs"), "stairs"),
    T(P(J("三階でギターを弾きます。", "さんがいで ギターを ひきます。", "sangai de gitaa o hikimasu."), J("三階でギターを弾く。", "さんがいで ギターを ひく。", "sangai de gitaa o hiku."), "Aku main gitar di lantai tiga.", "I play the guitar on the third floor.", "play_guitar"), "guitar")]),
];
export const OBJ = Object.fromEntries(OBJECTS.map((o) => [o.id, o]));
