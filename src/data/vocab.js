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
    P(J("きれいな花ですね。", "きれいな はなですね。", "kirei na hana desu ne."), J("きれいな花だね。", "きれいな はなだね。", "kirei na hana da ne."), "Bunganya cantik, ya.", "What pretty flowers!", "flower_bloom"),
    P(J("花のにおいをかぎます。", "はなの においを かぎます。", "hana no nioi o kagimasu."), J("花のにおいをかぐ。", "はなの においを かぐ。", "hana no nioi o kagu."), "Aku cium bau bunga.", "I smell the flowers.", "check_look"),
    P(J("花を切って飾ります。", "はなを きって かざります。", "hana o kitte kazarimasu."), J("花を切って飾る。", "はなを きって かざる。", "hana o kitte kazaru."), "Aku potong bunga lalu pajang.", "I cut the flowers and display them.", "put_away")]),
  O("tree", "garden", "🌳", "N5", J("木", "き", "ki"), "pohon", "tree", [
    P(J("木の下で休みます。", "きの したで やすみます。", "ki no shita de yasumimasu."), J("木の下で休む。", "きの したで やすむ。", "ki no shita de yasumu."), "Aku istirahat di bawah pohon.", "I rest under the tree.", "tree_sway"),
    P(J("大きい木があります。", "おおきい きが あります。", "ookii ki ga arimasu."), J("大きい木がある。", "おおきい きが ある。", "ookii ki ga aru."), "Ada pohon besar.", "There's a big tree.", "tree_sway"),
    P(J("木に水をやります。", "きに みずを やります。", "ki ni mizu o yarimasu."), J("木に水をやる。", "きに みずを やる。", "ki ni mizu o yaru."), "Aku siram pohon.", "I water the tree.", "water_flowers"),
    P(J("木の葉を掃きます。", "きの はを はきます。", "ki no ha o hakimasu."), J("木の葉を掃く。", "きの はを はく。", "ki no ha o haku."), "Aku sapu daun pohon.", "I sweep up the leaves from the tree.", "sweep")]),
  O("mailbox", "garden", "📮", "N5", J("ポスト", "ポスト", "posuto"), "kotak surat", "mailbox", [
    P(J("ポストを見ます。", "ポストを みます。", "posuto o mimasu."), J("ポストを見る。", "ポストを みる。", "posuto o miru."), "Aku cek kotak surat.", "I check the mailbox.", "open_mailbox"),
    P(J("ポストに手紙が入っています。", "ポストに てがみが はいって います。", "posuto ni tegami ga haitte imasu."), J("ポストに手紙が入っている。", "ポストに てがみが はいって いる。", "posuto ni tegami ga haitte iru."), "Ada surat di kotak surat.", "There's a letter in the mailbox.", "open_mailbox"),
    P(J("ポストから手紙を出します。", "ポストから てがみを だします。", "posuto kara tegami o dashimasu."), J("ポストから手紙を出す。", "ポストから てがみを だす。", "posuto kara tegami o dasu."), "Aku ambil surat dari kotak surat.", "I take the letter out of the mailbox.", "open_mailbox"),
    P(J("ポストを閉めます。", "ポストを しめます。", "posuto o shimemasu."), J("ポストを閉める。", "ポストを しめる。", "posuto o shimeru."), "Aku tutup kotak surat.", "I close the mailbox.", "close_mailbox")]),
  O("bicycle", "garden", "🚲", "N5", J("自転車", "じてんしゃ", "jitensha"), "sepeda", "bicycle", [
    P(J("自転車に乗ります。", "じてんしゃに のります。", "jitensha ni norimasu."), J("自転車に乗る。", "じてんしゃに のる。", "jitensha ni noru."), "Aku naik sepeda.", "I ride my bike.", "ride_bike"),
    P(J("自転車で学校へ行きます。", "じてんしゃで がっこうへ いきます。", "jitensha de gakkou e ikimasu."), J("自転車で学校へ行く。", "じてんしゃで がっこうへ いく。", "jitensha de gakkou e iku."), "Aku ke sekolah naik sepeda.", "I go to school by bike.", "ride_bike"),
    P(J("自転車を止めます。", "じてんしゃを とめます。", "jitensha o tomemasu."), J("自転車を止める。", "じてんしゃを とめる。", "jitensha o tomeru."), "Aku parkir sepeda.", "I park my bicycle.", "park_bike"),
    P(J("自転車に鍵をかけます。", "じてんしゃに かぎを かけます。", "jitensha ni kagi o kakemasu."), J("自転車に鍵をかける。", "じてんしゃに かぎを かける。", "jitensha ni kagi o kakeru."), "Aku kunci sepeda.", "I lock my bicycle.", "park_bike")]),
  O("watering_can", "garden", "🚿", "N5+", J("じょうろ", "じょうろ", "jouro"), "penyiram tanaman", "watering can", [
    P(J("じょうろに水を入れます。", "じょうろに みずを いれます。", "jouro ni mizu o iremasu."), J("じょうろに水を入れる。", "じょうろに みずを いれる。", "jouro ni mizu o ireru."), "Aku isi penyiram dengan air.", "I fill the watering can with water.", "fill_can"),
    P(J("じょうろで花に水をやります。", "じょうろで はなに みずを やります。", "jouro de hana ni mizu o yarimasu."), J("じょうろで花に水をやる。", "じょうろで はなに みずを やる。", "jouro de hana ni mizu o yaru."), "Aku siram bunga pakai penyiram.", "I water the flowers with the watering can.", "water_flowers"),
    P(J("じょうろを洗います。", "じょうろを あらいます。", "jouro o araimasu."), J("じょうろを洗う。", "じょうろを あらう。", "jouro o arau."), "Aku cuci penyiram tanaman.", "I rinse the watering can.", "wipe_clean"),
    P(J("じょうろを庭に置きます。", "じょうろを にわに おきます。", "jouro o niwa ni okimasu."), J("じょうろを庭に置く。", "じょうろを にわに おく。", "jouro o niwa ni oku."), "Aku taruh penyiram tanaman di halaman.", "I put the watering can back in the yard.", "put_away")]),
  O("bench", "garden", "🪑", "N5+", J("ベンチ", "ベンチ", "benchi"), "bangku", "bench", [
    P(J("ベンチに座ります。", "ベンチに すわります。", "benchi ni suwarimasu."), J("ベンチに座る。", "ベンチに すわる。", "benchi ni suwaru."), "Aku duduk di bangku.", "I sit on the bench.", "sit"),
    P(J("ベンチで本を読みます。", "ベンチで ほんを よみます。", "benchi de hon o yomimasu."), J("ベンチで本を読む。", "ベンチで ほんを よむ。", "benchi de hon o yomu."), "Aku baca buku di bangku.", "I read a book on the bench.", "sit"),
    P(J("あそこに長いベンチがあります。", "あそこに ながい ベンチが あります。", "asoko ni nagai benchi ga arimasu."), J("あそこに長いベンチがある。", "あそこに ながい ベンチが ある。", "asoko ni nagai benchi ga aru."), "Ada bangku panjang di sana.", "There is a long bench over there.", "sparkle"),
    P(J("ベンチから立ち上がります。", "ベンチから たちあがります。", "benchi kara tachiagarimasu."), J("ベンチから立ち上がる。", "ベンチから たちあがる。", "benchi kara tachiagaru."), "Aku bangun dari bangku.", "I stand up from the bench.", "sit_stand")]),
  // ===== 1F 玄關 =====
  O("door", "entrance", "🚪", "N5", J("ドア", "ドア", "doa"), "pintu", "door", [
    P(J("ドアを開けます。", "ドアを あけます。", "doa o akemasu."), J("ドアを開ける。", "ドアを あける。", "doa o akeru."), "Aku buka pintunya.", "I'll open the door.", "open_door"),
    P(J("ドアを閉めてください。", "ドアを しめて ください。", "doa o shimete kudasai."), J("ドアを閉める。", "ドアを しめる。", "doa o shimeru."), "Tolong tutup pintunya.", "Please close the door.", "close_door"),
    P(J("ドアの鍵をかけます。", "ドアの かぎを かけます。", "doa no kagi o kakemasu."), J("ドアの鍵をかける。", "ドアの かぎを かける。", "doa no kagi o kakeru."), "Aku kunci pintunya.", "I lock the door.", "lock_door"),
    P(J("ドアをノックします。", "ドアを ノックします。", "doa o nokku shimasu."), J("ドアをノックする。", "ドアを ノックする。", "doa o nokku suru."), "Aku ketuk pintunya.", "I knock on the door.", "lock_door")]),
  O("shoes", "entrance", "👟", "N5", J("靴", "くつ", "kutsu"), "sepatu", "shoes", [
    P(J("靴を脱ぎます。", "くつを ぬぎます。", "kutsu o nugimasu."), J("靴を脱ぐ。", "くつを ぬぐ。", "kutsu o nugu."), "Aku lepas sepatu.", "I take off my shoes.", "take_off_shoes"),
    P(J("靴を履きます。", "くつを はきます。", "kutsu o hakimasu."), J("靴を履く。", "くつを はく。", "kutsu o haku."), "Aku pakai sepatu.", "I put on my shoes.", "put_on_shoes"),
    P(J("靴を拭きます。", "くつを ふきます。", "kutsu o fukimasu."), J("靴を拭く。", "くつを ふく。", "kutsu o fuku."), "Aku lap sepatu.", "I wipe my shoes.", "wipe_clean"),
    P(J("靴をそろえます。", "くつを そろえます。", "kutsu o soroemasu."), J("靴をそろえる。", "くつを そろえる。", "kutsu o soroeru."), "Aku rapikan sepatu.", "I line up my shoes neatly.", "put_away")]),
  O("shoe_rack", "entrance", "🗄️", "N5+", J("靴箱", "くつばこ", "kutsubako"), "rak sepatu", "shoe rack", [
    P(J("靴を靴箱に入れてください。", "くつを くつばこに いれて ください。", "kutsu o kutsubako ni irete kudasai."), J("靴を靴箱に入れる。", "くつを くつばこに いれる。", "kutsu o kutsubako ni ireru."), "Tolong taruh sepatu di rak sepatu.", "Please put your shoes in the shoe rack.", "open_cabinet"),
    P(J("靴箱にスリッパがあります。", "くつばこに スリッパが あります。", "kutsubako ni surippa ga arimasu."), J("靴箱にスリッパがある。", "くつばこに スリッパが ある。", "kutsubako ni surippa ga aru."), "Ada sandal di rak sepatu.", "There are slippers in the shoe rack.", "open_cabinet"),
    P(J("靴箱から靴を出します。", "くつばこから くつを だします。", "kutsubako kara kutsu o dashimasu."), J("靴箱から靴を出す。", "くつばこから くつを だす。", "kutsubako kara kutsu o dasu."), "Aku ambil sepatu dari rak sepatu.", "I take my shoes out of the shoe rack.", "open_cabinet"),
    P(J("靴箱のドアを閉めます。", "くつばこの ドアを しめます。", "kutsubako no doa o shimemasu."), J("靴箱のドアを閉める。", "くつばこの ドアを しめる。", "kutsubako no doa o shimeru."), "Aku tutup pintu rak sepatu.", "I close the shoe rack door.", "close_cabinet")]),
  O("keys", "entrance", "🔑", "N5", J("鍵", "かぎ", "kagi"), "kunci", "keys", [
    P(J("鍵はどこですか。", "かぎは どこですか。", "kagi wa doko desu ka."), J("鍵はどこ？", "かぎは どこ？", "kagi wa doko?"), "Kunci aku di mana?", "Where are my keys?", "keys_jingle"),
    P(J("鍵をかけます。", "かぎを かけます。", "kagi o kakemasu."), J("鍵をかける。", "かぎを かける。", "kagi o kakeru."), "Aku kunci pintunya.", "I lock the door with my keys.", "use_keys"),
    P(J("鍵を開けます。", "かぎを あけます。", "kagi o akemasu."), J("鍵を開ける。", "かぎを あける。", "kagi o akeru."), "Aku buka kunci pintunya.", "I unlock the door with my keys.", "use_keys"),
    P(J("鍵を玄関に置きます。", "かぎを げんかんに おきます。", "kagi o genkan ni okimasu."), J("鍵を玄関に置く。", "かぎを げんかんに おく。", "kagi o genkan ni oku."), "Aku taruh kunci di pintu masuk.", "I put my keys down at the entrance.", "put_away")]),
  O("umbrella", "entrance", "☂️", "N5", J("傘", "かさ", "kasa"), "payung", "umbrella", [
    P(J("傘を持って行きます。", "かさを もって いきます。", "kasa o motte ikimasu."), J("傘を持って行く。", "かさを もって いく。", "kasa o motte iku."), "Aku bawa payung.", "I'll take an umbrella.", "take_umbrella"),
    P(J("傘をさします。", "かさを さします。", "kasa o sashimasu."), J("傘をさす。", "かさを さす。", "kasa o sasu."), "Aku pakai payung.", "I put up my umbrella.", "open_umbrella"),
    P(J("傘を閉じてください。", "かさを とじて ください。", "kasa o tojite kudasai."), J("傘を閉じる。", "かさを とじる。", "kasa o tojiru."), "Tolong tutup payungnya.", "Please close your umbrella.", "close_umbrella"),
    P(J("傘を玄関に置きます。", "かさを げんかんに おきます。", "kasa o genkan ni okimasu."), J("傘を玄関に置く。", "かさを げんかんに おく。", "kasa o genkan ni oku."), "Aku taruh payung di pintu masuk.", "I put the umbrella back by the entrance.", "dry_umbrella")]),
  O("mirror", "entrance", "🪞", "N5+", J("鏡", "かがみ", "kagami"), "cermin", "mirror", [
    P(J("鏡を見ます。", "かがみを みます。", "kagami o mimasu."), J("鏡を見る。", "かがみを みる。", "kagami o miru."), "Aku bercermin.", "I look in the mirror.", "mirror_shimmer"),
    P(J("鏡を拭きます。", "かがみを ふきます。", "kagami o fukimasu."), J("鏡を拭く。", "かがみを ふく。", "kagami o fuku."), "Aku lap cermin.", "I wipe the mirror.", "mirror_shimmer"),
    P(J("鏡の前で髪を直します。", "かがみの まえで かみを なおします。", "kagami no mae de kami o naoshimasu."), J("鏡の前で髪を直す。", "かがみの まえで かみを なおす。", "kagami no mae de kami o naosu."), "Aku rapikan rambut di depan cermin.", "I fix my hair in front of the mirror.", "check_look"),
    P(J("鏡の前で服を確認します。", "かがみの まえで ふくを かくにんします。", "kagami no mae de fuku o kakunin shimasu."), J("鏡の前で服を確認する。", "かがみの まえで ふくを かくにんする。", "kagami no mae de fuku o kakunin suru."), "Aku cek baju di depan cermin.", "I check my outfit in the mirror.", "check_look")]),
  // ===== 1F 客廳 =====
  O("sofa", "living", "🛋️", "N5+", J("ソファ", "ソファ", "sofa"), "sofa", "sofa", [
    P(J("ソファに座ってください。", "ソファに すわって ください。", "sofa ni suwatte kudasai."), J("ソファに座る。", "ソファに すわる。", "sofa ni suwaru."), "Silakan duduk di sofa.", "Please have a seat on the sofa.", "sit"),
    P(J("このソファは大きいです。", "この ソファは おおきいです。", "kono sofa wa ookii desu."), J("このソファは大きい。", "この ソファは おおきい。", "kono sofa wa ookii."), "Sofa ini besar.", "This sofa is big.", "bounce"),
    P(J("ソファで休みます。", "ソファで やすみます。", "sofa de yasumimasu."), J("ソファで休む。", "ソファで やすむ。", "sofa de yasumu."), "Aku istirahat di sofa.", "I rest on the sofa.", "sit"),
    P(J("ソファから立ちます。", "ソファから たちます。", "sofa kara tachimasu."), J("ソファから立つ。", "ソファから たつ。", "sofa kara tatsu."), "Aku berdiri dari sofa.", "I stand up from the sofa.", "sit_stand")]),
  O("tv", "living", "📺", "N5", J("テレビ", "テレビ", "terebi"), "televisi", "TV", [
    P(J("テレビを見ます。", "テレビを みます。", "terebi o mimasu."), J("テレビを見る。", "テレビを みる。", "terebi o miru."), "Aku nonton TV.", "I watch TV.", "tv_on"),
    P(J("テレビをつけてください。", "テレビを つけて ください。", "terebi o tsukete kudasai."), J("テレビをつける。", "テレビを つける。", "terebi o tsukeru."), "Tolong nyalakan TV.", "Please turn on the TV.", "tv_on"),
    P(J("テレビのチャンネルを変えます。", "テレビの チャンネルを かえます。", "terebi no channeru o kaemasu."), J("テレビのチャンネルを変える。", "テレビの チャンネルを かえる。", "terebi no channeru o kaeru."), "Aku ganti saluran televisi.", "I change the TV channel.", "tv_on"),
    P(J("テレビを消してください。", "テレビを けして ください。", "terebi o keshite kudasai."), J("テレビを消す。", "テレビを けす。", "terebi o kesu."), "Tolong matikan televisinya.", "Please turn off the TV.", "tv_off")]),
  O("table", "living", "🪵", "N5", J("テーブル", "テーブル", "teeburu"), "meja", "table", [
    P(J("テーブルの上に新聞があります。", "テーブルの うえに しんぶんが あります。", "teeburu no ue ni shinbun ga arimasu."), J("テーブルの上に新聞がある。", "テーブルの うえに しんぶんが ある。", "teeburu no ue ni shinbun ga aru."), "Ada koran di atas meja.", "There's a newspaper on the table.", "sparkle"),
    P(J("テーブルに置いてください。", "テーブルに おいて ください。", "teeburu ni oite kudasai."), J("テーブルに置く。", "テーブルに おく。", "teeburu ni oku."), "Tolong taruh di meja.", "Please put it on the table.", "put_down"),
    P(J("テーブルの上を拭きます。", "テーブルの うえを ふきます。", "teeburu no ue o fukimasu."), J("テーブルの上を拭く。", "テーブルの うえを ふく。", "teeburu no ue o fuku."), "Aku lap atas meja.", "I wipe the top of the table.", "wipe_clean"),
    P(J("テーブルを片付けます。", "テーブルを かたづけます。", "teeburu o katazukemasu."), J("テーブルを片付ける。", "テーブルを かたづける。", "teeburu o katazukeru."), "Aku bereskan meja.", "I clear the table.", "put_away")]),
  O("chair", "living", "🪑", "N5", J("椅子", "いす", "isu"), "kursi", "chair", [
    P(J("椅子に座ります。", "いすに すわります。", "isu ni suwarimasu."), J("椅子に座る。", "いすに すわる。", "isu ni suwaru."), "Aku duduk di kursi.", "I sit on the chair.", "sit"),
    P(J("この椅子、いいですか。", "この いす、いいですか。", "kono isu, ii desu ka."), J("この椅子、いい？", "この いす、いい？", "kono isu, ii?"), "Kursi ini kosong?", "Is this chair free?", "wiggle"),
    P(J("椅子を引きます。", "いすを ひきます。", "isu o hikimasu."), J("椅子を引く。", "いすを ひく。", "isu o hiku."), "Aku tarik kursi.", "I pull out the chair.", "put_away"),
    P(J("椅子を元に戻します。", "いすを もとに もどします。", "isu o moto ni modoshimasu."), J("椅子を元に戻す。", "いすを もとに もどす。", "isu o moto ni modosu."), "Aku kembalikan kursi ke tempatnya.", "I push the chair back in place.", "sit_stand")]),
  O("clock", "living", "🕰️", "N5", J("時計", "とけい", "tokei"), "jam dinding", "clock", [
    P(J("時計を見ます。", "とけいを みます。", "tokei o mimasu."), J("時計を見る。", "とけいを みる。", "tokei o miru."), "Aku lihat jam.", "I look at the clock.", "clock_tick"),
    P(J("時計を壁に掛けます。", "とけいを かべに かけます。", "tokei o kabe ni kakemasu."), J("時計を壁に掛ける。", "とけいを かべに かける。", "tokei o kabe ni kakeru."), "Aku gantung jam di dinding.", "I hang the clock on the wall.", "clock_tick"),
    P(J("時計の電池を替えます。", "とけいの でんちを かえます。", "tokei no denchi o kaemasu."), J("時計の電池を替える。", "とけいの でんちを かえる。", "tokei no denchi o kaeru."), "Aku ganti baterai jam dinding.", "I change the clock battery.", "clock_tick"),
    P(J("時計の時間を合わせます。", "とけいの じかんを あわせます。", "tokei no jikan o awasemasu."), J("時計の時間を合わせる。", "とけいの じかんを あわせる。", "tokei no jikan o awaseru."), "Aku atur waktu jam dinding.", "I set the time on the clock.", "clock_tick")]),
  O("window", "living", "🪟", "N5", J("窓", "まど", "mado"), "jendela", "window", [
    P(J("窓を開けます。", "まどを あけます。", "mado o akemasu."), J("窓を開ける。", "まどを あける。", "mado o akeru."), "Aku buka jendela.", "I'll open the window.", "open_window"),
    P(J("窓を閉めてください。", "まどを しめて ください。", "mado o shimete kudasai."), J("窓を閉める。", "まどを しめる。", "mado o shimeru."), "Tolong tutup jendelanya.", "Please close the window.", "close_window"),
    P(J("窓から外を見ます。", "まどから そとを みます。", "mado kara soto o mimasu."), J("窓から外を見る。", "まどから そとを みる。", "mado kara soto o miru."), "Aku lihat ke luar lewat jendela.", "I look outside through the window.", "check_look"),
    P(J("窓を拭きます。", "まどを ふきます。", "mado o fukimasu."), J("窓を拭く。", "まどを ふく。", "mado o fuku."), "Aku lap jendela.", "I wipe the window.", "wipe_clean")]),
  O("lamp", "living", "💡", "N5", J("電気", "でんき", "denki"), "lampu", "light", [
    P(J("電気をつけます。", "でんきを つけます。", "denki o tsukemasu."), J("電気をつける。", "でんきを つける。", "denki o tsukeru."), "Aku nyalakan lampu.", "I'll turn on the light.", "lamp_on"),
    P(J("電気を消してください。", "でんきを けして ください。", "denki o keshite kudasai."), J("電気を消す。", "でんきを けす。", "denki o kesu."), "Tolong matikan lampunya.", "Please turn off the light.", "lamp_off"),
    P(J("電気のスイッチを押します。", "でんきの スイッチを おします。", "denki no suitchi o oshimasu."), J("電気のスイッチを押す。", "でんきの スイッチを おす。", "denki no suitchi o osu."), "Aku tekan sakelar lampu.", "I press the light switch.", "lamp_on"),
    P(J("電気を消して寝ます。", "でんきを けして ねます。", "denki o keshite nemasu."), J("電気を消して寝る。", "でんきを けして ねる。", "denki o keshite neru."), "Aku matikan lampu lalu tidur.", "I turn off the light and go to sleep.", "lamp_off")]),
  // ===== 1F 廚房 =====
  O("fridge", "kitchen", "🧊", "N5", J("冷蔵庫", "れいぞうこ", "reizouko"), "kulkas", "fridge", [
    P(J("冷蔵庫を開けます。", "れいぞうこを あけます。", "reizouko o akemasu."), J("冷蔵庫を開ける。", "れいぞうこを あける。", "reizouko o akeru."), "Aku buka kulkas.", "I open the fridge.", "open_fridge"),
    P(J("冷蔵庫に牛乳があります。", "れいぞうこに ぎゅうにゅうが あります。", "reizouko ni gyuunyuu ga arimasu."), J("冷蔵庫に牛乳がある。", "れいぞうこに ぎゅうにゅうが ある。", "reizouko ni gyuunyuu ga aru."), "Ada susu di kulkas.", "There's milk in the fridge.", "open_fridge"),
    P(J("冷蔵庫から牛乳を出します。", "れいぞうこから ぎゅうにゅうを だします。", "reizouko kara gyuunyuu o dashimasu."), J("冷蔵庫から牛乳を出す。", "れいぞうこから ぎゅうにゅうを だす。", "reizouko kara gyuunyuu o dasu."), "Aku ambil susu dari kulkas.", "I take the milk out of the fridge.", "fridge_take"),
    P(J("冷蔵庫を閉めてください。", "れいぞうこを しめて ください。", "reizouko o shimete kudasai."), J("冷蔵庫を閉める。", "れいぞうこを しめる。", "reizouko o shimeru."), "Tolong tutup kulkasnya.", "Please close the fridge.", "close_fridge")]),
  O("stove", "kitchen", "🔥", "N5+", J("コンロ", "コンロ", "konro"), "kompor", "stove", [
    P(J("コンロの火をつけます。", "コンロの ひを つけます。", "konro no hi o tsukemasu."), J("コンロの火をつける。", "コンロの ひを つける。", "konro no hi o tsukeru."), "Aku nyalakan kompor.", "I turn on the stove.", "stove_on"),
    P(J("コンロが熱いから、気をつけます。", "コンロが あついから、きを つけます。", "konro ga atsui kara, ki o tsukemasu."), J("コンロが熱いから、気をつける。", "コンロが あついから、きを つける。", "konro ga atsui kara, ki o tsukeru."), "Kompornya panas, hati-hati.", "The stove is hot, so be careful.", "stove_on"),
    P(J("コンロの火を消します。", "コンロの ひを けします。", "konro no hi o keshimasu."), J("コンロの火を消す。", "コンロの ひを けす。", "konro no hi o kesu."), "Aku matikan api kompor.", "I turn off the stove.", "stove_off"),
    P(J("コンロを拭きます。", "コンロを ふきます。", "konro o fukimasu."), J("コンロを拭く。", "コンロを ふく。", "konro o fuku."), "Aku lap kompor.", "I wipe the stove.", "wipe_clean")]),
  O("sink", "kitchen", "🚰", "N5+", J("流し", "ながし", "nagashi"), "bak cuci piring", "sink", [
    P(J("流しでお皿を洗います。", "ながしで おさらを あらいます。", "nagashi de osara o araimasu."), J("流しでお皿を洗う。", "ながしで おさらを あらう。", "nagashi de osara o arau."), "Aku cuci piring di bak cuci.", "I wash the dishes in the sink.", "water_tap"),
    P(J("流しで手を洗います。", "ながしで てを あらいます。", "nagashi de te o araimasu."), J("流しで手を洗う。", "ながしで てを あらう。", "nagashi de te o arau."), "Aku cuci tangan di bak cuci.", "I wash my hands in the sink.", "water_tap"),
    P(J("流しで野菜を洗います。", "ながしで やさいを あらいます。", "nagashi de yasai o araimasu."), J("流しで野菜を洗う。", "ながしで やさいを あらう。", "nagashi de yasai o arau."), "Aku cuci sayur di bak cuci piring.", "I wash vegetables in the sink.", "water_tap"),
    P(J("流しをきれいにします。", "ながしを きれいに します。", "nagashi o kirei ni shimasu."), J("流しをきれいにする。", "ながしを きれいに する。", "nagashi o kirei ni suru."), "Aku bersihkan bak cuci piring.", "I clean the sink.", "wipe_clean")]),
  O("cup", "kitchen", "🥛", "N5", J("コップ", "コップ", "koppu"), "gelas", "cup", [
    P(J("コップで水を飲みます。", "コップで みずを のみます。", "koppu de mizu o nomimasu."), J("コップで水を飲む。", "コップで みずを のむ。", "koppu de mizu o nomu."), "Aku minum air pakai gelas.", "I drink water from a cup.", "drink"),
    P(J("コップをテーブルに置きます。", "コップを テーブルに おきます。", "koppu o teeburu ni okimasu."), J("コップをテーブルに置く。", "コップを テーブルに おく。", "koppu o teeburu ni oku."), "Aku taruh gelas di meja.", "I put the cup on the table.", "lift"),
    P(J("コップに水を入れます。", "コップに みずを いれます。", "koppu ni mizu o iremasu."), J("コップに水を入れる。", "コップに みずを いれる。", "koppu ni mizu o ireru."), "Aku tuang air ke gelas.", "I pour water into the cup.", "lift"),
    P(J("コップを洗います。", "コップを あらいます。", "koppu o araimasu."), J("コップを洗う。", "コップを あらう。", "koppu o arau."), "Aku cuci gelas.", "I wash the cup.", "wipe_clean")]),
  O("plate", "kitchen", "🍽️", "N5", J("皿", "さら", "sara"), "piring", "plate", [
    P(J("お皿を出してください。", "おさらを だして ください。", "osara o dashite kudasai."), J("お皿を出す。", "おさらを だす。", "osara o dasu."), "Tolong ambil piringnya.", "Please get the plates out.", "lift"),
    P(J("このお皿はきれいです。", "この おさらは きれいです。", "kono osara wa kirei desu."), J("このお皿はきれいだ。", "この おさらは きれいだ。", "kono osara wa kirei da."), "Piring ini bersih.", "This plate is clean.", "sparkle"),
    P(J("お皿に料理を載せます。", "おさらに りょうりを のせます。", "osara ni ryouri o nosemasu."), J("お皿に料理を載せる。", "おさらに りょうりを のせる。", "osara ni ryouri o noseru."), "Aku taruh makanan di piring.", "I put the food on the plate.", "put_down"),
    P(J("お皿を洗って片付けます。", "おさらを あらって かたづけます。", "osara o aratte katazukemasu."), J("お皿を洗って片付ける。", "おさらを あらって かたづける。", "osara o aratte katazukeru."), "Aku cuci lalu rapikan piring.", "I wash and put away the plate.", "wipe_clean")]),
  O("pot", "kitchen", "🍲", "N5+", J("鍋", "なべ", "nabe"), "panci", "pot", [
    P(J("鍋でスープを作ります。", "なべで スープを つくります。", "nabe de suupu o tsukurimasu."), J("鍋でスープを作る。", "なべで スープを つくる。", "nabe de suupu o tsukuru."), "Aku masak sup di panci.", "I make soup in the pot.", "cook"),
    P(J("この鍋は重いです。", "この なべは おもいです。", "kono nabe wa omoi desu."), J("この鍋は重い。", "この なべは おもい。", "kono nabe wa omoi."), "Panci ini berat.", "This pot is heavy.", "heavy_lift"),
    P(J("鍋のふたを開けます。", "なべの ふたを あけます。", "nabe no futa o akemasu."), J("鍋のふたを開ける。", "なべの ふたを あける。", "nabe no futa o akeru."), "Aku buka tutup panci.", "I open the pot lid.", "cook"),
    P(J("鍋を洗います。", "なべを あらいます。", "nabe o araimasu."), J("鍋を洗う。", "なべを あらう。", "nabe o arau."), "Aku cuci panci.", "I wash the pot.", "wipe_clean")]),
  O("apple", "kitchen", "🍎", "N5", J("りんご", "りんご", "ringo"), "apel", "apple", [
    P(J("りんごを食べます。", "りんごを たべます。", "ringo o tabemasu."), J("りんごを食べる。", "りんごを たべる。", "ringo o taberu."), "Aku makan apel.", "I eat an apple.", "eat"),
    P(J("このりんごはおいしいです。", "この りんごは おいしいです。", "kono ringo wa oishii desu."), J("このりんごはおいしい。", "この りんごは おいしい。", "kono ringo wa oishii."), "Apel ini enak.", "This apple is delicious.", "eat"),
    P(J("りんごを洗います。", "りんごを あらいます。", "ringo o araimasu."), J("りんごを洗う。", "りんごを あらう。", "ringo o arau."), "Aku cuci apel.", "I wash the apple.", "wipe_clean"),
    P(J("りんごを切ります。", "りんごを きります。", "ringo o kirimasu."), J("りんごを切る。", "りんごを きる。", "ringo o kiru."), "Aku potong apel.", "I cut the apple.", "put_away")]),
  // ===== 1F 廁所 =====
  O("toilet", "bathroom", "🚽", "N5", J("トイレ", "トイレ", "toire"), "kloset", "toilet", [
    P(J("トイレはどこですか。", "トイレは どこですか。", "toire wa doko desu ka."), J("トイレはどこ？", "トイレは どこ？", "toire wa doko?"), "Toiletnya di mana?", "Where's the bathroom?", "toilet_lid"),
    P(J("ちょっとトイレに行きます。", "ちょっと トイレに いきます。", "chotto toire ni ikimasu."), J("ちょっとトイレに行く。", "ちょっと トイレに いく。", "chotto toire ni iku."), "Aku ke toilet sebentar.", "I'm just going to the bathroom.", "flush"),
    P(J("トイレの水を流します。", "トイレの みずを ながします。", "toire no mizu o nagashimasu."), J("トイレの水を流す。", "トイレの みずを ながす。", "toire no mizu o nagasu."), "Aku siram kloset.", "I flush the toilet.", "flush"),
    P(J("トイレを掃除します。", "トイレを そうじします。", "toire o souji shimasu."), J("トイレを掃除する。", "トイレを そうじする。", "toire o souji suru."), "Aku bersihkan kloset.", "I clean the toilet.", "wipe_clean")]),
  O("washbasin", "bathroom", "🧼", "N5+", J("洗面台", "せんめんだい", "senmendai"), "wastafel", "washbasin", [
    P(J("洗面台で顔を洗います。", "せんめんだいで かおを あらいます。", "senmendai de kao o araimasu."), J("洗面台で顔を洗う。", "せんめんだいで かおを あらう。", "senmendai de kao o arau."), "Aku cuci muka di wastafel.", "I wash my face at the washbasin.", "water_tap"),
    P(J("タオルは洗面台の上です。", "タオルは せんめんだいの うえです。", "taoru wa senmendai no ue desu."), J("タオルは洗面台の上だ。", "タオルは せんめんだいの うえだ。", "taoru wa senmendai no ue da."), "Handuknya di atas wastafel.", "The towel is by the washbasin.", "sparkle"),
    P(J("洗面台で手を洗います。", "せんめんだいで てを あらいます。", "senmendai de te o araimasu."), J("洗面台で手を洗う。", "せんめんだいで てを あらう。", "senmendai de te o arau."), "Aku cuci tangan di wastafel.", "I wash my hands at the washbasin.", "water_tap"),
    P(J("洗面台を拭きます。", "せんめんだいを ふきます。", "senmendai o fukimasu."), J("洗面台を拭く。", "せんめんだいを ふく。", "senmendai o fuku."), "Aku lap wastafel.", "I wipe the washbasin.", "wipe_clean")]),
  O("shower", "bathroom", "🚿", "N5", J("シャワー", "シャワー", "shawaa"), "pancuran", "shower", [
    P(J("シャワーを浴びます。", "シャワーを あびます。", "shawaa o abimasu."), J("シャワーを浴びる。", "シャワーを あびる。", "shawaa o abiru."), "Aku mandi.", "I take a shower.", "shower_on"),
    P(J("シャワーのお湯が熱いです。", "シャワーの おゆが あついです。", "shawaa no oyu ga atsui desu."), J("シャワーのお湯が熱い。", "シャワーの おゆが あつい。", "shawaa no oyu ga atsui."), "Air showernya panas.", "The shower water is hot.", "shower_on"),
    P(J("シャワーで髪を洗います。", "シャワーで かみを あらいます。", "shawaa de kami o araimasu."), J("シャワーで髪を洗う。", "シャワーで かみを あらう。", "shawaa de kami o arau."), "Aku keramas pakai pancuran.", "I wash my hair in the shower.", "shower_on"),
    P(J("シャワーを止めます。", "シャワーを とめます。", "shawaa o tomemasu."), J("シャワーを止める。", "シャワーを とめる。", "shawaa o tomeru."), "Aku matikan pancuran.", "I turn off the shower.", "turn_off_tap")]),
  O("towel", "bathroom", "🧺", "N5", J("タオル", "タオル", "taoru"), "handuk", "towel", [
    P(J("タオルで手をふきます。", "タオルで てを ふきます。", "taoru de te o fukimasu."), J("タオルで手をふく。", "タオルで てを ふく。", "taoru de te o fuku."), "Aku lap tangan pakai handuk.", "I dry my hands with a towel.", "towel_wave"),
    P(J("タオルをください。", "タオルを ください。", "taoru o kudasai."), J("タオルをもらう。", "タオルを もらう。", "taoru o morau."), "Minta handuk.", "Can I have a towel?", "lift"),
    P(J("タオルで顔を拭きます。", "タオルで かおを ふきます。", "taoru de kao o fukimasu."), J("タオルで顔を拭く。", "タオルで かおを ふく。", "taoru de kao o fuku."), "Aku lap muka dengan handuk.", "I dry my face with a towel.", "towel_wave"),
    P(J("タオルを掛けます。", "タオルを かけます。", "taoru o kakemasu."), J("タオルを掛ける。", "タオルを かける。", "taoru o kakeru."), "Aku gantung handuk.", "I hang up the towel.", "put_away")]),
  O("toothbrush", "bathroom", "🪥", "N5+", J("歯ブラシ", "はブラシ", "haburashi"), "sikat gigi", "toothbrush", [
    P(J("歯ブラシで歯を磨きます。", "はブラシで はを みがきます。", "haburashi de ha o migakimasu."), J("歯ブラシで歯を磨く。", "はブラシで はを みがく。", "haburashi de ha o migaku."), "Aku gosok gigi pakai sikat gigi.", "I brush my teeth with a toothbrush.", "brush_teeth"),
    P(J("私の歯ブラシは青いです。", "わたしの はブラシは あおいです。", "watashi no haburashi wa aoi desu."), J("私の歯ブラシは青い。", "わたしの はブラシは あおい。", "watashi no haburashi wa aoi."), "Sikat gigi aku yang biru.", "My toothbrush is the blue one.", "lift"),
    P(J("歯ブラシを洗います。", "はブラシを あらいます。", "haburashi o araimasu."), J("歯ブラシを洗う。", "はブラシを あらう。", "haburashi o arau."), "Aku bilas sikat gigi.", "I rinse my toothbrush.", "wipe_clean"),
    P(J("歯ブラシを元に戻します。", "はブラシを もとに もどします。", "haburashi o moto ni modoshimasu."), J("歯ブラシを元に戻す。", "はブラシを もとに もどす。", "haburashi o moto ni modosu."), "Aku taruh kembali sikat gigi.", "I put my toothbrush back.", "put_away")]),
  O("toilet_paper", "bathroom", "🧻", "N5+", J("トイレットペーパー", "トイレットペーパー", "toirettopeepaa"), "tisu toilet", "toilet paper", [
    P(J("トイレットペーパーがありません。", "トイレットペーパーが ありません。", "toirettopeepaa ga arimasen."), J("トイレットペーパーがない。", "トイレットペーパーが ない。", "toirettopeepaa ga nai."), "Tisu toiletnya habis.", "We're out of toilet paper.", "tp_roll"),
    P(J("トイレットペーパーはここです。", "トイレットペーパーは ここです。", "toirettopeepaa wa koko desu."), J("トイレットペーパーはここだ。", "トイレットペーパーは ここだ。", "toirettopeepaa wa koko da."), "Tisu toiletnya di sini.", "The toilet paper is here.", "tp_roll"),
    P(J("トイレットペーパーを取ります。", "トイレットペーパーを とります。", "toiretto peepaa o torimasu."), J("トイレットペーパーを取る。", "トイレットペーパーを とる。", "toiretto peepaa o toru."), "Aku ambil tisu toilet.", "I take some toilet paper.", "lift"),
    P(J("トイレットペーパーを替えます。", "トイレットペーパーを かえます。", "toiretto peepaa o kaemasu."), J("トイレットペーパーを替える。", "トイレットペーパーを かえる。", "toiretto peepaa o kaeru."), "Aku ganti tisu toilet.", "I replace the toilet paper.", "put_away")]),
  // ===== 2F 房間 =====
  O("bed", "master_bedroom", "🛏️", "N5", J("ベッド", "ベッド", "beddo"), "tempat tidur", "bed", [
    P(J("ベッドで寝ます。", "ベッドで ねます。", "beddo de nemasu."), J("ベッドで寝る。", "ベッドで ねる。", "beddo de neru."), "Aku tidur di tempat tidur.", "I sleep in the bed.", "sleep"),
    P(J("朝七時にベッドから起きます。", "あさ しちじに ベッドから おきます。", "asa shichiji ni beddo kara okimasu."), J("朝七時にベッドから起きる。", "あさ しちじに ベッドから おきる。", "asa shichiji ni beddo kara okiru."), "Aku bangun dari tempat tidur jam tujuh pagi.", "I get out of bed at seven in the morning.", "wake"),
    P(J("ベッドに横になります。", "ベッドに よこに なります。", "beddo ni yoko ni narimasu."), J("ベッドに横になる。", "ベッドに よこに なる。", "beddo ni yoko ni naru."), "Aku berbaring di tempat tidur.", "I lie down on the bed.", "sleep"),
    P(J("ベッドを整えます。", "ベッドを ととのえます。", "beddo o totonoemasu."), J("ベッドを整える。", "ベッドを ととのえる。", "beddo o totonoeru."), "Aku rapikan tempat tidur.", "I make the bed.", "make_bed")]),
  O("pillow", "master_bedroom", "🛌", "N5+", J("枕", "まくら", "makura"), "bantal", "pillow", [
    P(J("枕をベッドに置きます。", "まくらを ベッドに おきます。", "makura o beddo ni okimasu."), J("枕をベッドに置く。", "まくらを ベッドに おく。", "makura o beddo ni oku."), "Aku taruh bantal di tempat tidur.", "I put the pillow on the bed.", "lift"),
    P(J("枕をもう一つください。", "まくらを もう ひとつ ください。", "makura o mou hitotsu kudasai."), J("枕をもう一つもらう。", "まくらを もう ひとつ もらう。", "makura o mou hitotsu morau."), "Minta satu bantal lagi.", "Can I have one more pillow?", "bounce"),
    P(J("枕に頭を乗せます。", "まくらに あたまを のせます。", "makura ni atama o nosemasu."), J("枕に頭を乗せる。", "まくらに あたまを のせる。", "makura ni atama o noseru."), "Aku taruh kepala di bantal.", "I rest my head on the pillow.", "sleep"),
    P(J("枕を干します。", "まくらを ほします。", "makura o hoshimasu."), J("枕を干す。", "まくらを ほす。", "makura o hosu."), "Aku jemur bantal.", "I air out the pillow.", "lift")]),
  O("desk", "master_bedroom", "🖊️", "N5", J("机", "つくえ", "tsukue"), "meja belajar", "desk", [
    P(J("机で勉強します。", "つくえで べんきょうします。", "tsukue de benkyou shimasu."), J("机で勉強する。", "つくえで べんきょうする。", "tsukue de benkyou suru."), "Aku belajar di meja.", "I study at my desk.", "study"),
    P(J("机の上にペンがあります。", "つくえの うえに ペンが あります。", "tsukue no ue ni pen ga arimasu."), J("机の上にペンがある。", "つくえの うえに ペンが ある。", "tsukue no ue ni pen ga aru."), "Ada pulpen di atas meja.", "There's a pen on the desk.", "sparkle"),
    P(J("机の上を片付けます。", "つくえの うえを かたづけます。", "tsukue no ue o katazukemasu."), J("机の上を片付ける。", "つくえの うえを かたづける。", "tsukue no ue o katazukeru."), "Aku bereskan meja belajar.", "I tidy up my desk.", "put_away"),
    P(J("机を拭きます。", "つくえを ふきます。", "tsukue o fukimasu."), J("机を拭く。", "つくえを ふく。", "tsukue o fuku."), "Aku lap meja belajar.", "I wipe the desk.", "wipe_clean")]),
  O("computer", "master_bedroom", "💻", "N5", J("パソコン", "パソコン", "pasokon"), "komputer", "computer", [
    P(J("パソコンを使います。", "パソコンを つかいます。", "pasokon o tsukaimasu."), J("パソコンを使う。", "パソコンを つかう。", "pasokon o tsukau."), "Aku pakai komputer.", "I use the computer.", "type"),
    P(J("パソコンでメールを書きます。", "パソコンで メールを かきます。", "pasokon de meeru o kakimasu."), J("パソコンでメールを書く。", "パソコンで メールを かく。", "pasokon de meeru o kaku."), "Aku nulis email di komputer.", "I write emails on the computer.", "type"),
    P(J("パソコンの電源を入れます。", "パソコンの でんげんを いれます。", "pasokon no dengen o iremasu."), J("パソコンの電源を入れる。", "パソコンの でんげんを いれる。", "pasokon no dengen o ireru."), "Aku nyalakan komputer.", "I turn on the computer.", "type"),
    P(J("パソコンを消します。", "パソコンを けします。", "pasokon o keshimasu."), J("パソコンを消す。", "パソコンを けす。", "pasokon o kesu."), "Aku matikan komputer.", "I turn off the computer.", "put_away")]),
  O("book", "master_bedroom", "📚", "N5", J("本", "ほん", "hon"), "buku", "book", [
    P(J("本を読みます。", "ほんを よみます。", "hon o yomimasu."), J("本を読む。", "ほんを よむ。", "hon o yomu."), "Aku baca buku.", "I read a book.", "read"),
    P(J("この本はおもしろいです。", "この ほんは おもしろいです。", "kono hon wa omoshiroi desu."), J("この本はおもしろい。", "この ほんは おもしろい。", "kono hon wa omoshiroi."), "Buku ini menarik.", "This book is interesting.", "read"),
    P(J("本を開きます。", "ほんを ひらきます。", "hon o hirakimasu."), J("本を開く。", "ほんを ひらく。", "hon o hiraku."), "Aku buka buku.", "I open the book.", "read"),
    P(J("本を閉じて棚に戻します。", "ほんを とじて たなに もどします。", "hon o tojite tana ni modoshimasu."), J("本を閉じて棚に戻す。", "ほんを とじて たなに もどす。", "hon o tojite tana ni modosu."), "Aku tutup buku lalu taruh lagi.", "I close the book and put it back.", "put_away")]),
  O("wardrobe", "master_bedroom", "👕", "N5+", J("クローゼット", "クローゼット", "kuroozetto"), "lemari pakaian", "wardrobe", [
    P(J("服をクローゼットに掛けます。", "ふくを クローゼットに かけます。", "fuku o kuroozetto ni kakemasu."), J("服をクローゼットに掛ける。", "ふくを クローゼットに かける。", "fuku o kuroozetto ni kakeru."), "Aku gantung baju di lemari.", "I hang my clothes in the wardrobe.", "open_cabinet"),
    P(J("クローゼットから服を出します。", "クローゼットから ふくを だします。", "kuroozetto kara fuku o dashimasu."), J("クローゼットから服を出す。", "クローゼットから ふくを だす。", "kuroozetto kara fuku o dasu."), "Aku ambil baju dari lemari.", "I take clothes out of the wardrobe.", "open_cabinet"),
    P(J("クローゼットを開けます。", "クローゼットを あけます。", "kuroozetto o akemasu."), J("クローゼットを開ける。", "クローゼットを あける。", "kuroozetto o akeru."), "Aku buka lemari pakaian.", "I open the wardrobe.", "open_cabinet"),
    P(J("クローゼットを閉めます。", "クローゼットを しめます。", "kuroozetto o shimemasu."), J("クローゼットを閉める。", "クローゼットを しめる。", "kuroozetto o shimeru."), "Aku tutup lemari pakaian.", "I close the wardrobe.", "close_cabinet")]),
  // ===== 2F 陽台 =====
  O("washing_machine", "laundry", "🫧", "N5+", J("洗濯機", "せんたくき", "sentakuki"), "mesin cuci", "washing machine", [
    P(J("洗濯機で洗濯をします。", "せんたくきで せんたくを します。", "sentakuki de sentaku o shimasu."), J("洗濯機で洗濯をする。", "せんたくきで せんたくを する。", "sentakuki de sentaku o suru."), "Aku cuci baju pakai mesin cuci.", "I do the laundry in the washing machine.", "wash_clothes"),
    P(J("洗濯機を回します。", "せんたくきを まわします。", "sentakuki o mawashimasu."), J("洗濯機を回す。", "せんたくきを まわす。", "sentakuki o mawasu."), "Aku nyalakan mesin cuci.", "I run the washing machine.", "wash_clothes"),
    P(J("洗濯機に服を入れます。", "せんたくきに ふくを いれます。", "sentakuki ni fuku o iremasu."), J("洗濯機に服を入れる。", "せんたくきに ふくを いれる。", "sentakuki ni fuku o ireru."), "Aku masukkan baju ke mesin cuci.", "I put the clothes into the washing machine.", "wash_clothes"),
    P(J("洗濯機から服を出します。", "せんたくきから ふくを だします。", "sentakuki kara fuku o dashimasu."), J("洗濯機から服を出す。", "せんたくきから ふくを だす。", "sentakuki kara fuku o dasu."), "Aku keluarkan baju dari mesin cuci.", "I take the clothes out of the washing machine.", "put_away")]),
  O("clothesline", "balcony", "🧷", "N5+", J("物干し竿", "ものほしざお", "monohoshizao"), "jemuran", "clothesline", [
    P(J("物干し竿に服を干します。", "ものほしざおに ふくを ほします。", "monohoshizao ni fuku o hoshimasu."), J("物干し竿に服を干す。", "ものほしざおに ふくを ほす。", "monohoshizao ni fuku o hosu."), "Aku jemur baju di jemuran.", "I hang clothes on the clothesline.", "hang_clothes"),
    P(J("物干し竿の服はよく乾きます。", "ものほしざおの ふくは よく かわきます。", "monohoshizao no fuku wa yoku kawakimasu."), J("物干し竿の服はよく乾く。", "ものほしざおの ふくは よく かわく。", "monohoshizao no fuku wa yoku kawaku."), "Baju di jemuran cepat kering.", "Clothes on the clothesline dry fast.", "dry_clothes"),
    P(J("物干し竿を拭きます。", "ものほしざおを ふきます。", "monohoshizao o fukimasu."), J("物干し竿を拭く。", "ものほしざおを ふく。", "monohoshizao o fuku."), "Aku lap jemuran.", "I wipe the clothesline.", "wipe_clean"),
    P(J("物干し竿から服を取り込みます。", "ものほしざおから ふくを とりこみます。", "monohoshizao kara fuku o torikomimasu."), J("物干し竿から服を取り込む。", "ものほしざおから ふくを とりこむ。", "monohoshizao kara fuku o torikomu."), "Aku angkat baju dari jemuran.", "I take the clothes off the clothesline.", "hang_clothes")]),
  O("clothes", "balcony", "👚", "N5", J("服", "ふく", "fuku"), "baju", "clothes", [
    P(J("服をたたみます。", "ふくを たたみます。", "fuku o tatamimasu."), J("服をたたむ。", "ふくを たたむ。", "fuku o tatamu."), "Aku lipat baju.", "I fold the clothes.", "fold_clothes"),
    P(J("服が乾きました。", "ふくが かわきました。", "fuku ga kawakimashita."), J("服が乾く。", "ふくが かわく。", "fuku ga kawaku."), "Bajunya sudah kering.", "The clothes are dry.", "hang_clothes"),
    P(J("服を着ます。", "ふくを きます。", "fuku o kimasu."), J("服を着る。", "ふくを きる。", "fuku o kiru."), "Aku pakai baju.", "I put on my clothes.", "put_away"),
    P(J("服を片付けます。", "ふくを かたづけます。", "fuku o katazukemasu."), J("服を片付ける。", "ふくを かたづける。", "fuku o katazukeru."), "Aku simpan baju.", "I put the clothes away.", "fold_clothes")]),
  O("potted_plant", "balcony", "🪴", "N5+", J("鉢植え", "はちうえ", "hachiue"), "tanaman pot", "potted plant", [
    P(J("鉢植えに水をやります。", "はちうえに みずを やります。", "hachiue ni mizu o yarimasu."), J("鉢植えに水をやる。", "はちうえに みずを やる。", "hachiue ni mizu o yaru."), "Aku siram tanaman pot.", "I water the potted plant.", "water_plant"),
    P(J("鉢植えの葉が大きくなります。", "はちうえの はが おおきく なります。", "hachiue no ha ga ookiku narimasu."), J("鉢植えの葉が大きくなる。", "はちうえの はが おおきく なる。", "hachiue no ha ga ookiku naru."), "Daun tanaman pot jadi besar.", "The potted plant's leaves get big.", "plant_grow"),
    P(J("鉢植えを日向に置きます。", "はちうえを ひなたに おきます。", "hachiue o hinata ni okimasu."), J("鉢植えを日向に置く。", "はちうえを ひなたに おく。", "hachiue o hinata ni oku."), "Aku taruh tanaman pot di tempat terang.", "I put the potted plant in the sun.", "put_away"),
    P(J("鉢植えの枯れた葉を取ります。", "はちうえの かれた はを とります。", "hachiue no kareta ha o torimasu."), J("鉢植えの枯れた葉を取る。", "はちうえの かれた はを とる。", "hachiue no kareta ha o toru."), "Aku buang daun kering tanaman pot.", "I remove the dry leaves from the potted plant.", "wipe_clean")]),
  O("slippers", "balcony", "🩴", "N5", J("スリッパ", "スリッパ", "surippa"), "sandal", "slippers", [
    P(J("スリッパを履きます。", "スリッパを はきます。", "surippa o hakimasu."), J("スリッパを履く。", "スリッパを はく。", "surippa o haku."), "Aku pakai sandal.", "I put on slippers.", "put_on_slippers"),
    P(J("ベランダでスリッパを脱ぎます。", "ベランダで スリッパを ぬぎます。", "beranda de surippa o nugimasu."), J("ベランダでスリッパを脱ぐ。", "ベランダで スリッパを ぬぐ。", "beranda de surippa o nugu."), "Aku lepas sandal di balkon.", "I take off my slippers on the balcony.", "take_off_slippers"),
    P(J("スリッパを履いて歩きます。", "スリッパを はいて あるきます。", "surippa o haite arukimasu."), J("スリッパを履いて歩く。", "スリッパを はいて あるく。", "surippa o haite aruku."), "Aku jalan pakai sandal.", "I walk around in slippers.", "put_on_slippers"),
    P(J("スリッパをそろえます。", "スリッパを そろえます。", "surippa o soroemasu."), J("スリッパをそろえる。", "スリッパを そろえる。", "surippa o soroeru."), "Aku rapikan sandal.", "I line up the slippers neatly.", "put_away")]),
  O("balcony_chair", "balcony", "🪑", "N5", J("ベランダの椅子", "ベランダの いす", "beranda no isu"), "kursi balkon", "balcony chair", [
    P(J("ベランダの椅子で休みます。", "ベランダの いすで やすみます。", "beranda no isu de yasumimasu."), J("ベランダの椅子で休む。", "ベランダの いすで やすむ。", "beranda no isu de yasumu."), "Aku santai di kursi balkon.", "I relax on the balcony chair.", "sit"),
    P(J("ベランダの椅子でお茶を飲みます。", "ベランダの いすで おちゃを のみます。", "beranda no isu de ocha o nomimasu."), J("ベランダの椅子でお茶を飲む。", "ベランダの いすで おちゃを のむ。", "beranda no isu de ocha o nomu."), "Aku minum teh di kursi balkon.", "I drink tea on the balcony chair.", "sit"),
    P(J("ベランダの椅子に座ります。", "ベランダの いすに すわります。", "beranda no isu ni suwarimasu."), J("ベランダの椅子に座る。", "ベランダの いすに すわる。", "beranda no isu ni suwaru."), "Aku duduk di kursi balkon.", "I sit on the balcony chair.", "sit"),
    P(J("ベランダの椅子を拭きます。", "ベランダの いすを ふきます。", "beranda no isu o fukimasu."), J("ベランダの椅子を拭く。", "ベランダの いすを ふく。", "beranda no isu o fuku."), "Aku lap kursi balkon.", "I wipe the balcony chair.", "wipe_clean")]),
  // ===== 3F 書房・休閒室 =====
  O("stairs", "third_floor", "🪜", "N5", J("階段", "かいだん", "kaidan"), "tangga", "stairs", [
    P(J("階段を上ります。", "かいだんを のぼります。", "kaidan o noborimasu."), J("階段を上る。", "かいだんを のぼる。", "kaidan o noboru."), "Aku naik tangga.", "I go up the stairs.", "climb_stairs"),
    P(J("階段を降ります。", "かいだんを おります。", "kaidan o orimasu."), J("階段を降りる。", "かいだんを おりる。", "kaidan o oriru."), "Aku turun tangga.", "I go down the stairs.", "descend_stairs"),
    P(J("階段をゆっくり歩きます。", "かいだんを ゆっくり あるきます。", "kaidan o yukkuri arukimasu."), J("階段をゆっくり歩く。", "かいだんを ゆっくり あるく。", "kaidan o yukkuri aruku."), "Aku jalan pelan di tangga.", "I walk slowly on the stairs.", "climb_stairs"),
    P(J("階段を掃除します。", "かいだんを そうじします。", "kaidan o souji shimasu."), J("階段を掃除する。", "かいだんを そうじする。", "kaidan o souji suru."), "Aku bersihkan tangga.", "I clean the stairs.", "sweep")]),
  O("air_conditioner", "third_floor", "❄️", "N5+", J("エアコン", "エアコン", "eakon"), "AC", "air conditioner", [
    P(J("エアコンをつけます。", "エアコンを つけます。", "eakon o tsukemasu."), J("エアコンをつける。", "エアコンを つける。", "eakon o tsukeru."), "Aku nyalakan AC.", "I turn on the AC.", "ac_on"),
    P(J("エアコンで部屋が涼しいです。", "エアコンで へやが すずしいです。", "eakon de heya ga suzushii desu."), J("エアコンで部屋が涼しい。", "エアコンで へやが すずしい。", "eakon de heya ga suzushii."), "Kamarnya sejuk pakai AC.", "The AC makes the room cool.", "ac_on"),
    P(J("エアコンの温度を下げます。", "エアコンの おんどを さげます。", "eakon no ondo o sagemasu."), J("エアコンの温度を下げる。", "エアコンの おんどを さげる。", "eakon no ondo o sageru."), "Aku turunkan suhu AC.", "I lower the air conditioner temperature.", "ac_on"),
    P(J("エアコンを消してください。", "エアコンを けして ください。", "eakon o keshite kudasai."), J("エアコンを消す。", "エアコンを けす。", "eakon o kesu."), "Tolong matikan AC.", "Please turn off the air conditioner.", "ac_off")]),
  O("fan", "third_floor", "🌀", "N5+", J("扇風機", "せんぷうき", "senpuuki"), "kipas angin", "fan", [
    P(J("扇風機をつけます。", "せんぷうきを つけます。", "senpuuki o tsukemasu."), J("扇風機をつける。", "せんぷうきを つける。", "senpuuki o tsukeru."), "Aku nyalakan kipas angin.", "I turn on the fan.", "fan_on"),
    P(J("扇風機で涼しいです。", "せんぷうきで すずしいです。", "senpuuki de suzushii desu."), J("扇風機で涼しい。", "せんぷうきで すずしい。", "senpuuki de suzushii."), "Pakai kipas angin jadi sejuk.", "The fan keeps me cool.", "fan_on"),
    P(J("扇風機の風を強くします。", "せんぷうきの かぜを つよく します。", "senpuuki no kaze o tsuyoku shimasu."), J("扇風機の風を強くする。", "せんぷうきの かぜを つよく する。", "senpuuki no kaze o tsuyoku suru."), "Aku besarkan angin kipas angin.", "I turn up the fan speed.", "fan_on"),
    P(J("扇風機を消します。", "せんぷうきを けします。", "senpuuki o keshimasu."), J("扇風機を消す。", "せんぷうきを けす。", "senpuuki o kesu."), "Aku matikan kipas angin.", "I turn off the fan.", "fan_off")]),
  O("curtain", "third_floor", "🎐", "N5+", J("カーテン", "カーテン", "kaaten"), "gorden", "curtain", [
    P(J("カーテンを開けます。", "カーテンを あけます。", "kaaten o akemasu."), J("カーテンを開ける。", "カーテンを あける。", "kaaten o akeru."), "Aku buka gorden.", "I open the curtains.", "open_curtain"),
    P(J("カーテンを閉めます。", "カーテンを しめます。", "kaaten o shimemasu."), J("カーテンを閉める。", "カーテンを しめる。", "kaaten o shimeru."), "Aku tutup gorden.", "I close the curtains.", "close_curtain"),
    P(J("カーテンを少し開けます。", "カーテンを すこし あけます。", "kaaten o sukoshi akemasu."), J("カーテンを少し開ける。", "カーテンを すこし あける。", "kaaten o sukoshi akeru."), "Aku buka gorden sedikit.", "I open the curtain a little.", "open_curtain"),
    P(J("カーテンを洗います。", "カーテンを あらいます。", "kaaten o araimasu."), J("カーテンを洗う。", "カーテンを あらう。", "kaaten o arau."), "Aku cuci gorden.", "I wash the curtains.", "wipe_clean")]),
  O("suitcase", "third_floor", "🧳", "N5+", J("スーツケース", "スーツケース", "suutsukeesu"), "koper", "suitcase", [
    P(J("スーツケースに服を入れます。", "スーツケースに ふくを いれます。", "suutsukeesu ni fuku o iremasu."), J("スーツケースに服を入れる。", "スーツケースに ふくを いれる。", "suutsukeesu ni fuku o ireru."), "Aku masukkan baju ke koper.", "I pack clothes in my suitcase.", "open_suitcase"),
    P(J("スーツケースを持って旅行に行きます。", "スーツケースを もって りょこうに いきます。", "suutsukeesu o motte ryokou ni ikimasu."), J("スーツケースを持って旅行に行く。", "スーツケースを もって りょこうに いく。", "suutsukeesu o motte ryokou ni iku."), "Aku pergi liburan bawa koper.", "I'm going on a trip with my suitcase.", "suitcase_roll"),
    P(J("スーツケースを閉めます。", "スーツケースを しめます。", "suutsukeesu o shimemasu."), J("スーツケースを閉める。", "スーツケースを しめる。", "suutsukeesu o shimeru."), "Aku tutup koper.", "I close my suitcase.", "close_suitcase"),
    P(J("スーツケースを部屋に片付けます。", "スーツケースを へやに かたづけます。", "suutsukeesu o heya ni katazukemasu."), J("スーツケースを部屋に片付ける。", "スーツケースを へやに かたづける。", "suutsukeesu o heya ni katazukeru."), "Aku simpan koper di kamar.", "I put the suitcase away in the room.", "put_away")]),
  O("guitar", "third_floor", "🎸", "N5", J("ギター", "ギター", "gitaa"), "gitar", "guitar", [
    P(J("ギターを弾きます。", "ギターを ひきます。", "gitaa o hikimasu."), J("ギターを弾く。", "ギターを ひく。", "gitaa o hiku."), "Aku main gitar.", "I play the guitar.", "play_guitar"),
    P(J("ギターを弾きながら歌います。", "ギターを ひきながら うたいます。", "gitaa o hikinagara utaimasu."), J("ギターを弾きながら歌う。", "ギターを ひきながら うたう。", "gitaa o hikinagara utau."), "Aku nyanyi sambil main gitar.", "I sing while playing the guitar.", "play_guitar"),
    P(J("ギターの音を合わせます。", "ギターの おとを あわせます。", "gitaa no oto o awasemasu."), J("ギターの音を合わせる。", "ギターの おとを あわせる。", "gitaa no oto o awaseru."), "Aku setel nada gitar.", "I tune the guitar.", "play_guitar"),
    P(J("ギターを元の場所に戻します。", "ギターを もとの ばしょに もどします。", "gitaa o moto no basho ni modoshimasu."), J("ギターを元の場所に戻す。", "ギターを もとの ばしょに もどす。", "gitaa o moto no basho ni modosu."), "Aku taruh kembali gitar ke tempatnya.", "I put the guitar back in its place.", "put_away")]),
  O("car", "parking", "🚗", "N5", J("車", "くるま", "kuruma"), "mobil", "car", [
    P(J("車に乗ります。", "くるまに のります。", "kuruma ni norimasu."), J("車に乗る。", "くるまに のる。", "kuruma ni noru."), "Aku naik mobil.", "I get in the car.", "car_drive"),
    P(J("車を止めます。", "くるまを とめます。", "kuruma o tomemasu."), J("車を止める。", "くるまを とめる。", "kuruma o tomeru."), "Aku parkir mobil.", "I park the car.", "car_park"),
    ALT(P(J("車を降ります。", "くるまを おります。", "kuruma o orimasu."), J("車を降りる。", "くるまを おりる。", "kuruma o oriru."), "Aku turun dari mobil.", "I get out of the car.", "car_exit"), [{ text: "車から降ります。", kana: "くるまから おります。", romaji: "kuruma kara orimasu.", audio: "a_car_2" }]),
    ALT(P(J("車を少しバックします。", "くるまを すこし バックします。", "kuruma o sukoshi bakku shimasu."), J("車を少しバックする。", "くるまを すこし バックする。", "kuruma o sukoshi bakku suru."), "Aku mundur sedikit.", "I back the car up a little.", "car_back"), [{ text: "Aku mundurin mobil sedikit.", audio: "a_car_3" }], "id"),
    ALT(ALT(P(J("車を端に寄せて止めます。", "くるまを はしに よせて とめます。", "kuruma o hashi ni yosete tomemasu."), J("車を端に寄せて止める。", "くるまを はしに よせて とめる。", "kuruma o hashi ni yosete tomeru."), "Aku berhenti di pinggir.", "I pull over to the side.", "car_pull"), [{ text: "左に寄せて止めます。", kana: "ひだりに よせて とめます。", romaji: "hidari ni yosete tomemasu.", audio: "a_car_4a" }, { text: "路肩に止めます。", kana: "ろかたに とめます。", romaji: "rokata ni tomemasu.", audio: "a_car_4b" }]), [{ text: "Aku minggir dulu.", audio: "a_car_4" }], "id"),
    ALT(P(J("車を少し前に出します。", "くるまを すこし まえに だします。", "kuruma o sukoshi mae ni dashimasu."), J("車を少し前に出す。", "くるまを すこし まえに だす。", "kuruma o sukoshi mae ni dasu."), "Aku maju sedikit.", "I move the car forward a little bit.", "car_forward"), [{ text: "Aku majuin mobil sedikit.", audio: "a_car_5" }], "id")]),
  O("scooter", "parking", "🛵", "N5+", J("バイク", "バイク", "baiku"), "sepeda motor", "scooter", [
    P(J("バイクに乗ります。", "バイクに のります。", "baiku ni norimasu."), J("バイクに乗る。", "バイクに のる。", "baiku ni noru."), "Aku naik motor.", "I ride my scooter.", "scooter_ride"),
    P(J("バイクのかぎをかけます。", "バイクの かぎを かけます。", "baiku no kagi o kakemasu."), J("バイクのかぎをかける。", "バイクの かぎを かける。", "baiku no kagi o kakeru."), "Aku kunci motor.", "I lock the scooter.", "scooter_lock"),
    P(J("バイクを止めます。", "バイクを とめます。", "baiku o tomemasu."), J("バイクを止める。", "バイクを とめる。", "baiku o tomeru."), "Aku parkir sepeda motor.", "I park my scooter.", "scooter_lock"),
    P(J("バイクを洗います。", "バイクを あらいます。", "baiku o araimasu."), J("バイクを洗う。", "バイクを あらう。", "baiku o arau."), "Aku cuci sepeda motor.", "I wash my scooter.", "wipe_clean")]),
  O("garage_gate", "parking", "🚧", "N5+", J("ガレージ", "ガレージ", "gareeji"), "pintu garasi", "garage gate", [
    P(J("ガレージを開けます。", "ガレージを あけます。", "gareeji o akemasu."), J("ガレージを開ける。", "ガレージを あける。", "gareeji o akeru."), "Aku buka pintu garasi.", "I open the garage gate.", "gate_open"),
    P(J("ガレージを閉めます。", "ガレージを しめます。", "gareeji o shimemasu."), J("ガレージを閉める。", "ガレージを しめる。", "gareeji o shimeru."), "Aku tutup pintu garasi.", "I close the garage gate.", "gate_close"),
    P(J("ガレージが壊れて、途中で止まりました。", "ガレージが こわれて、とちゅうで とまりました。", "gareeji ga kowarete, tochuu de tomarimashita."), J("ガレージが壊れて、途中で止まる。", "ガレージが こわれて、とちゅうで とまる。", "gareeji ga kowarete, tochuu de tomaru."), "Pintu garasi rusak dan macet di tengah.", "The garage door is broken and stuck halfway.", "gate_stuck"),
    P(J("リモコンでガレージを開けます。", "リモコンで ガレージを あけます。", "rimokon de gareeji o akemasu."), J("リモコンでガレージを開ける。", "リモコンで ガレージを あける。", "rimokon de gareeji o akeru."), "Aku buka pintu garasi dengan remote.", "I open the garage door with the remote.", "gate_remote")]),
  O("helmet", "parking", "⛑️", "N5+", J("ヘルメット", "ヘルメット", "herumetto"), "helm", "helmet", [
    P(J("ヘルメットをかぶります。", "ヘルメットを かぶります。", "herumetto o kaburimasu."), J("ヘルメットをかぶる。", "ヘルメットを かぶる。", "herumetto o kaburu."), "Aku pakai helm.", "I put on my helmet.", "helmet_put_on"),
    P(J("ヘルメットを脱ぎます。", "ヘルメットを ぬぎます。", "herumetto o nugimasu."), J("ヘルメットを脱ぐ。", "ヘルメットを ぬぐ。", "herumetto o nugu."), "Aku lepas helm.", "I take off my helmet.", "helmet_take_off"),
    P(J("ヘルメットをかぶって出発します。", "ヘルメットを かぶって しゅっぱつします。", "herumetto o kabutte shuppatsu shimasu."), J("ヘルメットをかぶって出発する。", "ヘルメットを かぶって しゅっぱつする。", "herumetto o kabutte shuppatsu suru."), "Aku pakai helm lalu berangkat.", "I put on my helmet and head out.", "helmet_put_on"),
    P(J("ヘルメットをバイクに置きます。", "ヘルメットを バイクに おきます。", "herumetto o baiku ni okimasu."), J("ヘルメットをバイクに置く。", "ヘルメットを バイクに おく。", "herumetto o baiku ni oku."), "Aku taruh helm di sepeda motor.", "I put my helmet on the scooter.", "put_away")]),
  O("tire", "parking", "🛞", "N5+", J("タイヤ", "タイヤ", "taiya"), "ban", "tire", [
    P(J("タイヤに空気を入れます。", "タイヤに くうきを いれます。", "taiya ni kuuki o iremasu."), J("タイヤに空気を入れる。", "タイヤに くうきを いれる。", "taiya ni kuuki o ireru."), "Aku isi angin ban.", "I pump up the tire.", "tire_pump"),
    P(J("タイヤを替えます。", "タイヤを かえます。", "taiya o kaemasu."), J("タイヤを替える。", "タイヤを かえる。", "taiya o kaeru."), "Aku ganti ban.", "I change the tire.", "tire_roll"),
    P(J("タイヤの空気を確認します。", "タイヤの くうきを かくにんします。", "taiya no kuuki o kakunin shimasu."), J("タイヤの空気を確認する。", "タイヤの くうきを かくにんする。", "taiya no kuuki o kakunin suru."), "Aku cek angin ban.", "I check the tire air pressure.", "check_look"),
    P(J("タイヤを洗います。", "タイヤを あらいます。", "taiya o araimasu."), J("タイヤを洗う。", "タイヤを あらう。", "taiya o arau."), "Aku cuci ban.", "I wash the tire.", "wipe_clean")]),
  O("cardboard_box", "storage", "📦", "N5", J("箱", "はこ", "hako"), "kardus", "cardboard box", [
    P(J("箱を開けます。", "はこを あけます。", "hako o akemasu."), J("箱を開ける。", "はこを あける。", "hako o akeru."), "Aku buka kardus.", "I open the box.", "box_open"),
    P(J("箱を運びます。", "はこを はこびます。", "hako o hakobimasu."), J("箱を運ぶ。", "はこを はこぶ。", "hako o hakobu."), "Aku angkat kardus.", "I carry the box.", "heavy_lift"),
    P(J("箱に物を入れます。", "はこに ものを いれます。", "hako ni mono o iremasu."), J("箱に物を入れる。", "はこに ものを いれる。", "hako ni mono o ireru."), "Aku masukkan barang ke kardus.", "I put things in the cardboard box.", "box_open"),
    P(J("箱を閉めます。", "はこを しめます。", "hako o shimemasu."), J("箱を閉める。", "はこを しめる。", "hako o shimeru."), "Aku tutup kardus.", "I close the cardboard box.", "close_box")]),
  O("vacuum", "storage", "🧹", "N5+", J("掃除機", "そうじき", "soujiki"), "penyedot debu", "vacuum cleaner", [
    P(J("掃除機をかけます。", "そうじきを かけます。", "soujiki o kakemasu."), J("掃除機をかける。", "そうじきを かける。", "soujiki o kakeru."), "Aku sedot debu.", "I vacuum the floor.", "vacuum_run"),
    P(J("掃除機で部屋を掃除します。", "そうじきで へやを そうじします。", "soujiki de heya o souji shimasu."), J("掃除機で部屋を掃除する。", "そうじきで へやを そうじする。", "soujiki de heya o souji suru."), "Aku bersihkan kamar pakai penyedot debu.", "I clean the room with the vacuum.", "vacuum_run"),
    P(J("掃除機をつけます。", "そうじきを つけます。", "soujiki o tsukemasu."), J("掃除機をつける。", "そうじきを つける。", "soujiki o tsukeru."), "Aku nyalakan penyedot debu.", "I turn on the vacuum cleaner.", "vacuum_run"),
    P(J("掃除機を片付けます。", "そうじきを かたづけます。", "soujiki o katazukemasu."), J("掃除機を片付ける。", "そうじきを かたづける。", "soujiki o katazukeru."), "Aku simpan penyedot debu.", "I put the vacuum cleaner away.", "put_away")]),
  O("toolbox", "storage", "🧰", "N5+", J("工具箱", "こうぐばこ", "kougubako"), "kotak perkakas", "toolbox", [
    P(J("工具箱を出します。", "こうぐばこを だします。", "kougubako o dashimasu."), J("工具箱を出す。", "こうぐばこを だす。", "kougubako o dasu."), "Aku ambil kotak perkakas.", "I take out the toolbox.", "toolbox_open"),
    P(J("工具箱の道具でいすを直します。", "こうぐばこの どうぐで いすを なおします。", "kougubako no dougu de isu o naoshimasu."), J("工具箱の道具でいすを直す。", "こうぐばこの どうぐで いすを なおす。", "kougubako no dougu de isu o naosu."), "Aku perbaiki kursi pakai alat dari kotak perkakas.", "I fix the chair with tools from the toolbox.", "hammer"),
    P(J("工具箱を開けます。", "こうぐばこを あけます。", "kougubako o akemasu."), J("工具箱を開ける。", "こうぐばこを あける。", "kougubako o akeru."), "Aku buka kotak perkakas.", "I open the toolbox.", "toolbox_open"),
    P(J("工具箱を閉めて片付けます。", "こうぐばこを しめて かたづけます。", "kougubako o shimete katazukemasu."), J("工具箱を閉めて片付ける。", "こうぐばこを しめて かたづける。", "kougubako o shimete katazukeru."), "Aku tutup lalu simpan kotak perkakas.", "I close and put away the toolbox.", "close_toolbox")]),
  O("ladder", "storage", "🪜", "N5+", J("はしご", "はしご", "hashigo"), "tangga lipat", "step ladder", [
    P(J("はしごに上ります。", "はしごに のぼります。", "hashigo ni noborimasu."), J("はしごに上る。", "はしごに のぼる。", "hashigo ni noboru."), "Aku naik tangga lipat.", "I climb the ladder.", "ladder_climb"),
    P(J("はしごを降ります。", "はしごを おります。", "hashigo o orimasu."), J("はしごを降りる。", "はしごを おりる。", "hashigo o oriru."), "Aku turun dari tangga.", "I climb down the ladder.", "ladder_down"),
    P(J("はしごを立てます。", "はしごを たてます。", "hashigo o tatemasu."), J("はしごを立てる。", "はしごを たてる。", "hashigo o tateru."), "Aku dirikan tangga lipat.", "I set up the step ladder.", "put_away"),
    P(J("はしごを片付けます。", "はしごを かたづけます。", "hashigo o katazukemasu."), J("はしごを片付ける。", "はしごを かたづける。", "hashigo o katazukeru."), "Aku simpan tangga lipat.", "I put the step ladder away.", "put_away")]),
  O("broom", "storage", "🧹", "N5+", J("ほうき", "ほうき", "houki"), "sapu", "broom", [
    P(J("ほうきで掃きます。", "ほうきで はきます。", "houki de hakimasu."), J("ほうきで掃く。", "ほうきで はく。", "houki de haku."), "Aku menyapu.", "I sweep with a broom.", "sweep"),
    P(J("ほうきでごみを集めます。", "ほうきで ごみを あつめます。", "houki de gomi o atsumemasu."), J("ほうきでごみを集める。", "ほうきで ごみを あつめる。", "houki de gomi o atsumeru."), "Aku kumpulkan sampah pakai sapu.", "I gather the trash with a broom.", "sweep"),
    P(J("ほうきを取ります。", "ほうきを とります。", "houki o torimasu."), J("ほうきを取る。", "ほうきを とる。", "houki o toru."), "Aku ambil sapu.", "I grab the broom.", "lift"),
    P(J("ほうきを元に戻します。", "ほうきを もとに もどします。", "houki o moto ni modoshimasu."), J("ほうきを元に戻す。", "ほうきを もとに もどす。", "houki o moto ni modosu."), "Aku taruh kembali sapu.", "I put the broom back.", "put_away")]),
  O("elevator_car", "elevator", "🛗", "N5", J("エレベーター", "エレベーター", "erebeetaa"), "lift", "elevator", [
    P(J("エレベーターに乗ります。", "エレベーターに のります。", "erebeetaa ni norimasu."), J("エレベーターに乗る。", "エレベーターに のる。", "erebeetaa ni noru."), "Aku naik lift.", "I take the elevator.", "elevator_ride"),
    P(J("エレベーターで三階へ行きます。", "エレベーターで さんがいへ いきます。", "erebeetaa de sangai e ikimasu."), J("エレベーターで三階へ行く。", "エレベーターで さんがいへ いく。", "erebeetaa de sangai e iku."), "Aku ke lantai tiga naik lift.", "I go up to the third floor by elevator.", "elevator_ride"),
    P(J("エレベーターを待ちます。", "エレベーターを まちます。", "erebeetaa o machimasu."), J("エレベーターを待つ。", "エレベーターを まつ。", "erebeetaa o matsu."), "Aku tunggu lift.", "I wait for the elevator.", "check_look"),
    P(J("エレベーターから降ります。", "エレベーターから おります。", "erebeetaa kara orimasu."), J("エレベーターから降りる。", "エレベーターから おりる。", "erebeetaa kara oriru."), "Aku keluar dari lift.", "I get off the elevator.", "elevator_ride")]),
  O("elevator_button", "elevator", "🔘", "N5+", J("ボタン", "ボタン", "botan"), "tombol lift", "elevator button", [
    P(J("ボタンを押します。", "ボタンを おします。", "botan o oshimasu."), J("ボタンを押す。", "ボタンを おす。", "botan o osu."), "Aku tekan tombol.", "I press the button.", "elevator_call"),
    P(J("ボタンを押すと、ドアが開きます。", "ボタンを おすと、ドアが あきます。", "botan o osu to, doa ga akimasu."), J("ボタンを押すと、ドアが開く。", "ボタンを おすと、ドアが あく。", "botan o osu to, doa ga aku."), "Kalau tombol ditekan, pintunya terbuka.", "When I press the button, the doors open.", "elevator_call"),
    P(J("上のボタンを押します。", "うえの ボタンを おします。", "ue no botan o oshimasu."), J("上のボタンを押す。", "うえの ボタンを おす。", "ue no botan o osu."), "Aku tekan tombol lift ke atas.", "I press the up elevator button.", "elevator_call"),
    P(J("下のボタンを押してください。", "したの ボタンを おして ください。", "shita no botan o oshite kudasai."), J("下のボタンを押す。", "したの ボタンを おす。", "shita no botan o osu."), "Tolong tekan tombol lift ke bawah.", "Please press the down elevator button.", "elevator_call")]),
  O("bunk_bed", "kids_room", "🛏️", "N5+", J("二段ベッド", "にだんベッド", "nidan beddo"), "tempat tidur tingkat", "bunk bed", [
    P(J("二段ベッドの上で寝ます。", "にだんベッドの うえで ねます。", "nidan beddo no ue de nemasu."), J("二段ベッドの上で寝る。", "にだんベッドの うえで ねる。", "nidan beddo no ue de neru."), "Aku tidur di atas tempat tidur tingkat.", "I sleep on top of the bunk bed.", "sleep"),
    P(J("二段ベッドのはしごで上ります。", "にだんベッドの はしごで のぼります。", "nidan beddo no hashigo de noborimasu."), J("二段ベッドのはしごで上る。", "にだんベッドの はしごで のぼる。", "nidan beddo no hashigo de noboru."), "Aku naik tempat tidur tingkat lewat tangga.", "I climb the bunk bed ladder.", "bunk_climb"),
    P(J("二段ベッドから降ります。", "にだんベッドから おります。", "nidan beddo kara orimasu."), J("二段ベッドから降りる。", "にだんベッドから おりる。", "nidan beddo kara oriru."), "Aku turun dari tempat tidur tingkat.", "I climb down from the bunk bed.", "bunk_climb"),
    P(J("二段ベッドを整えます。", "にだんベッドを ととのえます。", "nidan beddo o totonoemasu."), J("二段ベッドを整える。", "にだんベッドを ととのえる。", "nidan beddo o totonoeru."), "Aku rapikan tempat tidur tingkat.", "I tidy up the bunk bed.", "make_bed")]),
  O("toys", "kids_room", "🧸", "N5+", J("おもちゃ", "おもちゃ", "omocha"), "mainan", "toys", [
    P(J("おもちゃで遊びます。", "おもちゃで あそびます。", "omocha de asobimasu."), J("おもちゃで遊ぶ。", "おもちゃで あそぶ。", "omocha de asobu."), "Aku main mainan.", "I play with toys.", "toys_hop"),
    P(J("おもちゃを片付けます。", "おもちゃを かたづけます。", "omocha o katazukemasu."), J("おもちゃを片付ける。", "おもちゃを かたづける。", "omocha o katazukeru."), "Aku beresin mainan.", "I put the toys away.", "toys_tidy"),
    P(J("おもちゃを出します。", "おもちゃを だします。", "omocha o dashimasu."), J("おもちゃを出す。", "おもちゃを だす。", "omocha o dasu."), "Aku keluarkan mainan.", "I take out the toys.", "toys_hop"),
    P(J("おもちゃを箱に戻します。", "おもちゃを はこに もどします。", "omocha o hako ni modoshimasu."), J("おもちゃを箱に戻す。", "おもちゃを はこに もどす。", "omocha o hako ni modosu."), "Aku masukkan mainan ke kotak lagi.", "I put the toys back in the box.", "toys_tidy")]),
  O("plush_toy", "kids_room", "🐻", "N5+", J("ぬいぐるみ", "ぬいぐるみ", "nuigurumi"), "boneka", "stuffed bear", [
    P(J("ぬいぐるみを抱きます。", "ぬいぐるみを だきます。", "nuigurumi o dakimasu."), J("ぬいぐるみを抱く。", "ぬいぐるみを だく。", "nuigurumi o daku."), "Aku peluk boneka.", "I hug my teddy bear.", "plush_hug"),
    P(J("くまのぬいぐるみが好きです。", "くまの ぬいぐるみが すきです。", "kuma no nuigurumi ga suki desu."), J("くまのぬいぐるみが好きだ。", "くまの ぬいぐるみが すきだ。", "kuma no nuigurumi ga suki da."), "Aku suka boneka beruang.", "I love my teddy bear.", "plush_wave"),
    P(J("ぬいぐるみと寝ます。", "ぬいぐるみと ねます。", "nuigurumi to nemasu."), J("ぬいぐるみと寝る。", "ぬいぐるみと ねる。", "nuigurumi to neru."), "Aku tidur bersama boneka.", "I sleep with my stuffed bear.", "plush_hug"),
    P(J("ぬいぐるみをベッドに置きます。", "ぬいぐるみを ベッドに おきます。", "nuigurumi o beddo ni okimasu."), J("ぬいぐるみをベッドに置く。", "ぬいぐるみを ベッドに おく。", "nuigurumi o beddo ni oku."), "Aku taruh boneka di tempat tidur.", "I put my stuffed bear on the bed.", "put_away")]),
  O("backpack", "kids_room", "🎒", "N5", J("かばん", "かばん", "kaban"), "tas sekolah", "school bag", [
    P(J("かばんを持ちます。", "かばんを もちます。", "kaban o mochimasu."), J("かばんを持つ。", "かばんを もつ。", "kaban o motsu."), "Aku bawa tas.", "I pick up my school bag.", "lift"),
    P(J("かばんに教科書を入れます。", "かばんに きょうかしょを いれます。", "kaban ni kyoukasho o iremasu."), J("かばんに教科書を入れる。", "かばんに きょうかしょを いれる。", "kaban ni kyoukasho o ireru."), "Aku masukkan buku pelajaran ke tas sekolah.", "I put my textbooks in my school bag.", "backpack_pack"),
    P(J("かばんのファスナーを閉めます。", "かばんの ファスナーを しめます。", "kaban no fasunaa o shimemasu."), J("かばんのファスナーを閉める。", "かばんの ファスナーを しめる。", "kaban no fasunaa o shimeru."), "Aku tutup resleting tas sekolah.", "I zip up my school bag.", "backpack_pack"),
    P(J("かばんを机の横に置きます。", "かばんを つくえの よこに おきます。", "kaban o tsukue no yoko ni okimasu."), J("かばんを机の横に置く。", "かばんを つくえの よこに おく。", "kaban o tsukue no yoko ni oku."), "Aku taruh tas sekolah di samping meja.", "I put my school bag beside the desk.", "put_away")]),
  O("globe", "kids_room", "🌍", "N5+", J("地球儀", "ちきゅうぎ", "chikyuugi"), "bola dunia", "globe", [
    P(J("地球儀を回します。", "ちきゅうぎを まわします。", "chikyuugi o mawashimasu."), J("地球儀を回す。", "ちきゅうぎを まわす。", "chikyuugi o mawasu."), "Aku putar bola dunia.", "I spin the globe.", "globe_spin"),
    P(J("地球儀で日本を探します。", "ちきゅうぎで にほんを さがします。", "chikyuugi de nihon o sagashimasu."), J("地球儀で日本を探す。", "ちきゅうぎで にほんを さがす。", "chikyuugi de nihon o sagasu."), "Aku cari Jepang di bola dunia.", "I look for Japan on the globe.", "globe_spin"),
    P(J("地球儀で台湾を探します。", "ちきゅうぎで たいわんを さがします。", "chikyuugi de taiwan o sagashimasu."), J("地球儀で台湾を探す。", "ちきゅうぎで たいわんを さがす。", "chikyuugi de taiwan o sagasu."), "Aku cari Taiwan di bola dunia.", "I look for Taiwan on the globe.", "globe_spin"),
    P(J("地球儀のほこりを拭きます。", "ちきゅうぎの ほこりを ふきます。", "chikyuugi no hokori o fukimasu."), J("地球儀のほこりを拭く。", "ちきゅうぎの ほこりを ふく。", "chikyuugi no hokori o fuku."), "Aku lap debu di bola dunia.", "I dust the globe.", "wipe_clean")]),
  O("dryer", "laundry", "🌀", "N5+", J("乾燥機", "かんそうき", "kansouki"), "mesin pengering", "dryer", [
    P(J("乾燥機を使います。", "かんそうきを つかいます。", "kansouki o tsukaimasu."), J("乾燥機を使う。", "かんそうきを つかう。", "kansouki o tsukau."), "Aku pakai mesin pengering.", "I use the dryer.", "dryer_spin"),
    P(J("乾燥機で服を乾かします。", "かんそうきで ふくを かわかします。", "kansouki de fuku o kawakashimasu."), J("乾燥機で服を乾かす。", "かんそうきで ふくを かわかす。", "kansouki de fuku o kawakasu."), "Aku keringkan baju pakai mesin pengering.", "I dry the clothes in the dryer.", "dryer_spin"),
    P(J("乾燥機に服を入れます。", "かんそうきに ふくを いれます。", "kansouki ni fuku o iremasu."), J("乾燥機に服を入れる。", "かんそうきに ふくを いれる。", "kansouki ni fuku o ireru."), "Aku masukkan baju ke mesin pengering.", "I put the clothes into the dryer.", "dryer_spin"),
    P(J("乾燥機から暖かい服を出します。", "かんそうきから あたたかい ふくを だします。", "kansouki kara atatakai fuku o dashimasu."), J("乾燥機から暖かい服を出す。", "かんそうきから あたたかい ふくを だす。", "kansouki kara atatakai fuku o dasu."), "Aku ambil baju hangat dari mesin pengering.", "I take the warm clothes out of the dryer.", "dryer_off")]),
  O("detergent", "laundry", "🧴", "N5+", J("洗剤", "せんざい", "senzai"), "deterjen", "detergent", [
    P(J("洗剤を入れます。", "せんざいを いれます。", "senzai o iremasu."), J("洗剤を入れる。", "せんざいを いれる。", "senzai o ireru."), "Aku masukkan deterjen.", "I add the detergent.", "pour_detergent"),
    P(J("洗剤を買います。", "せんざいを かいます。", "senzai o kaimasu."), J("洗剤を買う。", "せんざいを かう。", "senzai o kau."), "Aku beli deterjen.", "I buy detergent.", "bounce"),
    P(J("洗剤のふたを開けます。", "せんざいの ふたを あけます。", "senzai no futa o akemasu."), J("洗剤のふたを開ける。", "せんざいの ふたを あける。", "senzai no futa o akeru."), "Aku buka tutup deterjen.", "I open the detergent cap.", "pour_detergent"),
    P(J("洗剤のふたを閉めて戻します。", "せんざいの ふたを しめて もどします。", "senzai no futa o shimete modoshimasu."), J("洗剤のふたを閉めて戻す。", "せんざいの ふたを しめて もどす。", "senzai no futa o shimete modosu."), "Aku tutup deterjen lalu taruh lagi.", "I close the detergent cap and put it back.", "put_away")]),
  O("laundry_basket", "laundry", "🧺", "N5+", J("洗濯かご", "せんたくかご", "sentakukago"), "keranjang cucian", "laundry basket", [
    P(J("服をかごに入れます。", "ふくを かごに いれます。", "fuku o kago ni iremasu."), J("服をかごに入れる。", "ふくを かごに いれる。", "fuku o kago ni ireru."), "Aku taruh baju di keranjang.", "I put the clothes in the basket.", "basket_fill"),
    P(J("かごを運びます。", "かごを はこびます。", "kago o hakobimasu."), J("かごを運ぶ。", "かごを はこぶ。", "kago o hakobu."), "Aku bawa keranjang.", "I carry the basket.", "heavy_lift"),
    P(J("洗濯かごから服を取り出します。", "せんたくかごから ふくを とりだします。", "sentakukago kara fuku o toridashimasu."), J("洗濯かごから服を取り出す。", "せんたくかごから ふくを とりだす。", "sentakukago kara fuku o toridasu."), "Aku ambil baju dari keranjang cucian.", "I take the clothes out of the laundry basket.", "basket_fill"),
    P(J("洗濯かごを元の場所に戻します。", "せんたくかごを もとの ばしょに もどします。", "sentakukago o moto no basho ni modoshimasu."), J("洗濯かごを元の場所に戻す。", "せんたくかごを もとの ばしょに もどす。", "sentakukago o moto no basho ni modosu."), "Aku taruh kembali keranjang cucian.", "I put the laundry basket back in place.", "put_away")]),
  O("iron", "laundry", "♨️", "N5+", J("アイロン", "アイロン", "airon"), "setrika", "iron", [
    P(J("アイロンをかけます。", "アイロンを かけます。", "airon o kakemasu."), J("アイロンをかける。", "アイロンを かける。", "airon o kakeru."), "Aku setrika baju.", "I iron the clothes.", "iron_glide"),
    P(J("アイロンは熱いです。", "アイロンは あついです。", "airon wa atsui desu."), J("アイロンは熱い。", "アイロンは あつい。", "airon wa atsui."), "Setrikanya panas.", "The iron is hot.", "iron_glide"),
    P(J("アイロンの電源を入れます。", "アイロンの でんげんを いれます。", "airon no dengen o iremasu."), J("アイロンの電源を入れる。", "アイロンの でんげんを いれる。", "airon no dengen o ireru."), "Aku nyalakan setrika.", "I turn on the iron.", "iron_glide"),
    P(J("アイロンを消して片付けます。", "アイロンを けして かたづけます。", "airon o keshite katazukemasu."), J("アイロンを消して片付ける。", "アイロンを けして かたづける。", "airon o keshite katazukeru."), "Aku matikan lalu simpan setrika.", "I turn off and put away the iron.", "put_away")]),
  O("altar_table", "altar_room", "🪷", "N5+", J("仏壇", "ぶつだん", "butsudan"), "altar", "altar table", [
    P(J("仏壇に手を合わせます。", "ぶつだんに てを あわせます。", "butsudan ni te o awasemasu."), J("仏壇に手を合わせる。", "ぶつだんに てを あわせる。", "butsudan ni te o awaseru."), "Aku berdoa di depan altar.", "I pray at the altar.", "pray"),
    P(J("仏壇をきれいにします。", "ぶつだんを きれいに します。", "butsudan o kirei ni shimasu."), J("仏壇をきれいにする。", "ぶつだんを きれいに する。", "butsudan o kirei ni suru."), "Aku bersihkan altar.", "I clean the altar.", "clean_altar"),
    P(J("仏壇の前で頭を下げます。", "ぶつだんの まえで あたまを さげます。", "butsudan no mae de atama o sagemasu."), J("仏壇の前で頭を下げる。", "ぶつだんの まえで あたまを さげる。", "butsudan no mae de atama o sageru."), "Aku membungkuk di depan altar.", "I bow in front of the altar table.", "pray"),
    P(J("仏壇に花を飾ります。", "ぶつだんに はなを かざります。", "butsudan ni hana o kazarimasu."), J("仏壇に花を飾る。", "ぶつだんに はなを かざる。", "butsudan ni hana o kazaru."), "Aku taruh bunga di altar.", "I place flowers on the altar table.", "fruit_offer")]),
  O("incense", "altar_room", "🥢", "N5+", J("お線香", "おせんこう", "osenkou"), "dupa", "incense", [
    P(J("お線香をあげます。", "おせんこうを あげます。", "osenkou o agemasu."), J("お線香をあげる。", "おせんこうを あげる。", "osenkou o ageru."), "Aku nyalakan dupa.", "I offer incense.", "incense_smoke"),
    P(J("お線香のいいにおいがします。", "おせんこうの いい においが します。", "osenkou no ii nioi ga shimasu."), J("お線香のいいにおいがする。", "おせんこうの いい においが する。", "osenkou no ii nioi ga suru."), "Dupanya wangi.", "The incense smells nice.", "incense_smoke"),
    P(J("お線香に火をつけます。", "おせんこうに ひを つけます。", "osenkou ni hi o tsukemasu."), J("お線香に火をつける。", "おせんこうに ひを つける。", "osenkou ni hi o tsukeru."), "Aku bakar ujung dupa.", "I light the incense.", "candle_flicker"),
    P(J("お線香を手に持って祈ります。", "おせんこうを てに もって いのります。", "osenkou o te ni motte inorimasu."), J("お線香を手に持って祈る。", "おせんこうを てに もって いのる。", "osenkou o te ni motte inoru."), "Aku pegang dupa sambil berdoa.", "I hold the incense and pray.", "incense_smoke")]),
  O("incense_burner", "altar_room", "🏺", "N5+", J("香炉", "こうろ", "kouro"), "tempat dupa", "incense burner", [
    P(J("香炉にお線香を立てます。", "こうろに おせんこうを たてます。", "kouro ni osenkou o tatemasu."), J("香炉にお線香を立てる。", "こうろに おせんこうを たてる。", "kouro ni osenkou o tateru."), "Aku pasang dupa di tempat dupa.", "I place incense in the burner.", "incense_smoke"),
    P(J("香炉の灰を片付けます。", "こうろの はいを かたづけます。", "kouro no hai o katazukemasu."), J("香炉の灰を片付ける。", "こうろの はいを かたづける。", "kouro no hai o katazukeru."), "Aku bersihkan abu dupa.", "I clear the ash from the burner.", "clean_altar"),
    P(J("香炉の前で手を合わせます。", "こうろの まえで てを あわせます。", "kouro no mae de te o awasemasu."), J("香炉の前で手を合わせる。", "こうろの まえで てを あわせる。", "kouro no mae de te o awaseru."), "Aku berdoa di depan tempat dupa.", "I put my hands together before the incense burner.", "pray"),
    P(J("香炉をきれいに拭きます。", "こうろを きれいに ふきます。", "kouro o kirei ni fukimasu."), J("香炉をきれいに拭く。", "こうろを きれいに ふく。", "kouro o kirei ni fuku."), "Aku lap tempat dupa sampai bersih.", "I wipe the incense burner clean.", "clean_altar")]),
  O("candle", "altar_room", "🕯️", "N5+", J("ろうそく", "ろうそく", "rousoku"), "lilin", "candle", [
    P(J("ろうそくに火をつけます。", "ろうそくに ひを つけます。", "rousoku ni hi o tsukemasu."), J("ろうそくに火をつける。", "ろうそくに ひを つける。", "rousoku ni hi o tsukeru."), "Aku nyalakan lilin.", "I light the candles.", "candle_flicker"),
    P(J("ろうそくの火を消します。", "ろうそくの ひを けします。", "rousoku no hi o keshimasu."), J("ろうそくの火を消す。", "ろうそくの ひを けす。", "rousoku no hi o kesu."), "Aku matikan lilin.", "I blow out the candles.", "candle_out"),
    P(J("ろうそくを立てます。", "ろうそくを たてます。", "rousoku o tatemasu."), J("ろうそくを立てる。", "ろうそくを たてる。", "rousoku o tateru."), "Aku pasang lilin.", "I set up the candle.", "fruit_offer"),
    P(J("ろうそくの火を確認します。", "ろうそくの ひを かくにんします。", "rousoku no hi o kakunin shimasu."), J("ろうそくの火を確認する。", "ろうそくの ひを かくにんする。", "rousoku no hi o kakunin suru."), "Aku cek api lilin sudah mati.", "I check that the candle is out.", "check_look")]),
  O("offering_fruit", "altar_room", "🍊", "N5+", J("お供え物", "おそなえもの", "osonaemono"), "buah sesajen", "fruit offering", [
    P(J("お供え物を並べます。", "おそなえものを ならべます。", "osonaemono o narabemasu."), J("お供え物を並べる。", "おそなえものを ならべる。", "osonaemono o naraberu."), "Aku tata buah sesajen.", "I arrange the fruit offering.", "fruit_offer"),
    P(J("お供え物をいただきます。", "おそなえものを いただきます。", "osonaemono o itadakimasu."), J("お供え物をいただく。", "おそなえものを いただく。", "osonaemono o itadaku."), "Aku makan buah sesajen.", "We share the offering fruit.", "eat"),
    P(J("お供え物の果物を洗います。", "おそなえものの くだものを あらいます。", "osonaemono no kudamono o araimasu."), J("お供え物の果物を洗う。", "おそなえものの くだものを あらう。", "osonaemono no kudamono o arau."), "Aku cuci buah sesajen.", "I wash the fruit offering.", "wipe_clean"),
    P(J("お供え物を下げます。", "おそなえものを さげます。", "osonaemono o sagemasu."), J("お供え物を下げる。", "おそなえものを さげる。", "osonaemono o sageru."), "Aku angkat buah sesajen dari altar.", "I take down the fruit offering.", "put_away")]),
  O("dehumidifier", "basement", "💧", "N5+", J("除湿機", "じょしつき", "joshitsuki"), "alat pengering udara", "dehumidifier", [
    P(J("除湿機をつけます。", "じょしつきを つけます。", "joshitsuki o tsukemasu."), J("除湿機をつける。", "じょしつきを つける。", "joshitsuki o tsukeru."), "Aku nyalakan alat pengering udara.", "I turn on the dehumidifier.", "dehumid_on"),
    P(J("除湿機で湿気を取ります。", "じょしつきで しっけを とります。", "joshitsuki de shikke o torimasu."), J("除湿機で湿気を取る。", "じょしつきで しっけを とる。", "joshitsuki de shikke o toru."), "Aku kurangi kelembapan pakai alat pengering udara.", "I remove the humidity with the dehumidifier.", "dehumid_on"),
    P(J("除湿機の水を捨てます。", "じょしつきの みずを すてます。", "joshitsuki no mizu o sutemasu."), J("除湿機の水を捨てる。", "じょしつきの みずを すてる。", "joshitsuki no mizu o suteru."), "Aku buang air alat pengering udara.", "I empty the dehumidifier water tank.", "put_away"),
    P(J("除湿機を消します。", "じょしつきを けします。", "joshitsuki o keshimasu."), J("除湿機を消す。", "じょしつきを けす。", "joshitsuki o kesu."), "Aku matikan alat pengering udara.", "I turn off the dehumidifier.", "dehumid_off")]),
  O("treadmill", "basement", "🏃", "N5+", J("ランニングマシン", "ランニングマシン", "ranningu mashin"), "treadmill", "treadmill", [
    P(J("ランニングマシンで走ります。", "ランニングマシンで はしります。", "ranningu mashin de hashirimasu."), J("ランニングマシンで走る。", "ランニングマシンで はしる。", "ranningu mashin de hashiru."), "Aku lari di treadmill.", "I run on the treadmill.", "treadmill_run"),
    P(J("ランニングマシンで運動します。", "ランニングマシンで うんどうします。", "ranningu mashin de undou shimasu."), J("ランニングマシンで運動する。", "ランニングマシンで うんどうする。", "ranningu mashin de undou suru."), "Aku olahraga di treadmill.", "I exercise on the treadmill.", "treadmill_run"),
    P(J("ランニングマシンの速度を上げます。", "ランニングマシンの そくどを あげます。", "ranningu mashin no sokudo o agemasu."), J("ランニングマシンの速度を上げる。", "ランニングマシンの そくどを あげる。", "ranningu mashin no sokudo o ageru."), "Aku naikkan kecepatan treadmill.", "I speed up the treadmill.", "treadmill_run"),
    P(J("ランニングマシンを止めて降ります。", "ランニングマシンを とめて おります。", "ranningu mashin o tomete orimasu."), J("ランニングマシンを止めて降りる。", "ランニングマシンを とめて おりる。", "ranningu mashin o tomete oriru."), "Aku hentikan lalu turun dari treadmill.", "I stop and get off the treadmill.", "sit_stand")]),
  O("projector", "basement", "📽️", "N5+", J("プロジェクター", "プロジェクター", "purojekutaa"), "proyektor", "projector", [
    P(J("プロジェクターで映画を見ます。", "プロジェクターで えいがを みます。", "purojekutaa de eiga o mimasu."), J("プロジェクターで映画を見る。", "プロジェクターで えいがを みる。", "purojekutaa de eiga o miru."), "Aku nonton film pakai proyektor.", "I watch a movie with the projector.", "projector_on"),
    P(J("プロジェクターをつけます。", "プロジェクターを つけます。", "purojekutaa o tsukemasu."), J("プロジェクターをつける。", "プロジェクターを つける。", "purojekutaa o tsukeru."), "Aku nyalakan proyektor.", "I turn on the projector.", "projector_on"),
    P(J("プロジェクターのピントを合わせます。", "プロジェクターの ピントを あわせます。", "purojekutaa no pinto o awasemasu."), J("プロジェクターのピントを合わせる。", "プロジェクターの ピントを あわせる。", "purojekutaa no pinto o awaseru."), "Aku atur fokus proyektor.", "I adjust the projector focus.", "projector_on"),
    P(J("プロジェクターを消します。", "プロジェクターを けします。", "purojekutaa o keshimasu."), J("プロジェクターを消す。", "プロジェクターを けす。", "purojekutaa o kesu."), "Aku matikan proyektor.", "I turn off the projector.", "projector_off")]),
  O("freezer", "basement", "🧊", "N5+", J("冷凍庫", "れいとうこ", "reitouko"), "lemari es beku", "freezer", [
    P(J("冷凍庫を開けます。", "れいとうこを あけます。", "reitouko o akemasu."), J("冷凍庫を開ける。", "れいとうこを あける。", "reitouko o akeru."), "Aku buka freezer.", "I open the freezer.", "freezer_open"),
    P(J("冷凍庫からアイスを出します。", "れいとうこから アイスを だします。", "reitouko kara aisu o dashimasu."), J("冷凍庫からアイスを出す。", "れいとうこから アイスを だす。", "reitouko kara aisu o dasu."), "Aku ambil es krim dari freezer.", "I take ice cream out of the freezer.", "freezer_open"),
    P(J("冷凍庫に肉を入れます。", "れいとうこに にくを いれます。", "reitouko ni niku o iremasu."), J("冷凍庫に肉を入れる。", "れいとうこに にくを いれる。", "reitouko ni niku o ireru."), "Aku masukkan daging ke lemari es beku.", "I put meat into the freezer.", "freezer_open"),
    P(J("冷凍庫をしっかり閉めます。", "れいとうこを しっかり しめます。", "reitouko o shikkari shimemasu."), J("冷凍庫をしっかり閉める。", "れいとうこを しっかり しめる。", "reitouko o shikkari shimeru."), "Aku tutup rapat lemari es beku.", "I close the freezer tightly.", "freezer_close")]),
  O("water_heater", "basement", "🔥", "N5+", J("給湯器", "きゅうとうき", "kyuutouki"), "pemanas air", "water heater", [
    P(J("給湯器でお湯を沸かします。", "きゅうとうきで おゆを わかします。", "kyuutouki de oyu o wakashimasu."), J("給湯器でお湯を沸かす。", "きゅうとうきで おゆを わかす。", "kyuutouki de oyu o wakasu."), "Aku panaskan air pakai pemanas air.", "I heat water with the water heater.", "heater_on"),
    P(J("給湯器をつけます。", "きゅうとうきを つけます。", "kyuutouki o tsukemasu."), J("給湯器をつける。", "きゅうとうきを つける。", "kyuutouki o tsukeru."), "Aku nyalakan pemanas air.", "I turn on the water heater.", "heater_on"),
    P(J("給湯器の温度を確認します。", "きゅうとうきの おんどを かくにんします。", "kyuutouki no ondo o kakunin shimasu."), J("給湯器の温度を確認する。", "きゅうとうきの おんどを かくにんする。", "kyuutouki no ondo o kakunin suru."), "Aku cek suhu pemanas air.", "I check the water heater temperature.", "check_look"),
    P(J("給湯器を消します。", "きゅうとうきを けします。", "kyuutouki o keshimasu."), J("給湯器を消す。", "きゅうとうきを けす。", "kyuutouki o kesu."), "Aku matikan pemanas air.", "I turn off the water heater.", "heater_off")]),
  O("flashlight", "basement", "🔦", "N5+", J("懐中電灯", "かいちゅうでんとう", "kaichuu dentou"), "senter", "flashlight", [
    P(J("懐中電灯をつけます。", "かいちゅうでんとうを つけます。", "kaichuu dentou o tsukemasu."), J("懐中電灯をつける。", "かいちゅうでんとうを つける。", "kaichuu dentou o tsukeru."), "Aku nyalakan senter.", "I turn on the flashlight.", "flashlight_on"),
    P(J("懐中電灯で暗いところを照らします。", "かいちゅうでんとうで くらい ところを てらします。", "kaichuu dentou de kurai tokoro o terashimasu."), J("懐中電灯で暗いところを照らす。", "かいちゅうでんとうで くらい ところを てらす。", "kaichuu dentou de kurai tokoro o terasu."), "Aku sorot tempat gelap pakai senter.", "I light up the dark corner with the flashlight.", "flashlight_on"),
    P(J("懐中電灯の電池を確認します。", "かいちゅうでんとうの でんちを かくにんします。", "kaichuudentou no denchi o kakunin shimasu."), J("懐中電灯の電池を確認する。", "かいちゅうでんとうの でんちを かくにんする。", "kaichuudentou no denchi o kakunin suru."), "Aku cek baterai senter.", "I check the flashlight batteries.", "check_look"),
    P(J("懐中電灯を消して戻します。", "かいちゅうでんとうを けして もどします。", "kaichuudentou o keshite modoshimasu."), J("懐中電灯を消して戻す。", "かいちゅうでんとうを けして もどす。", "kaichuudentou o keshite modosu."), "Aku matikan lalu simpan senter.", "I turn off the flashlight and put it back.", "flashlight_off")]),
  // ===== 空間單字（房間名稱；isRoomWord：不進入「找物品測驗」，點選時鏡頭飛到該空間）=====
  O("microwave", "kitchen", "📻", "N5+", J("電子レンジ", "でんしレンジ", "denshi renji"), "microwave", "microwave", [
    P(J("電子レンジを開けます。", "でんしレンジを あけます。", "denshi renji o akemasu."), J("電子レンジを開ける。", "でんしレンジを あける。", "denshi renji o akeru."), "Aku buka microwave.", "I open the microwave.", "microwave_open"),
    P(J("電子レンジで温めます。", "でんしレンジで あたためます。", "denshi renji de atatamemasu."), J("電子レンジで温める。", "でんしレンジで あたためる。", "denshi renji de atatameru."), "Aku panaskan makanan di microwave.", "I heat food in the microwave.", "microwave_heat"),
    P(J("電子レンジから料理を出します。", "でんしレンジから りょうりを だします。", "denshi renji kara ryouri o dashimasu."), J("電子レンジから料理を出す。", "でんしレンジから りょうりを だす。", "denshi renji kara ryouri o dasu."), "Aku keluarkan makanan dari microwave.", "I take the food out of the microwave.", "microwave_open"),
    P(J("電子レンジの中を拭きます。", "でんしレンジの なかを ふきます。", "denshi renji no naka o fukimasu."), J("電子レンジの中を拭く。", "でんしレンジの なかを ふく。", "denshi renji no naka o fuku."), "Aku lap bagian dalam microwave.", "I wipe the inside of the microwave.", "wipe_clean")]),
  O("rice_cooker", "kitchen", "🍚", "N5+", J("炊飯器", "すいはんき", "suihanki"), "penanak nasi", "rice cooker", [
    P(J("炊飯器にお米を入れます。", "すいはんきに おこめを いれます。", "suihanki ni okome o iremasu."), J("炊飯器にお米を入れる。", "すいはんきに おこめを いれる。", "suihanki ni okome o ireru."), "Aku masukkan beras ke penanak nasi.", "I put rice into the rice cooker.", "cook_rice"),
    P(J("炊飯器でご飯を炊きます。", "すいはんきで ごはんを たきます。", "suihanki de gohan o takimasu."), J("炊飯器でご飯を炊く。", "すいはんきで ごはんを たく。", "suihanki de gohan o taku."), "Aku masak nasi dengan penanak nasi.", "I cook rice in the rice cooker.", "cook_rice"),
    P(J("炊飯器のふたを開けます。", "すいはんきの ふたを あけます。", "suihanki no futa o akemasu."), J("炊飯器のふたを開ける。", "すいはんきの ふたを あける。", "suihanki no futa o akeru."), "Aku buka tutup penanak nasi.", "I open the lid of the rice cooker.", "cook_rice"),
    P(J("炊飯器のスイッチを切ります。", "すいはんきの スイッチを きります。", "suihanki no suicchi o kirimasu."), J("炊飯器のスイッチを切る。", "すいはんきの スイッチを きる。", "suihanki no suicchi o kiru."), "Aku matikan sakelar penanak nasi.", "I turn off the rice cooker.", "stove_off")]),
  O("kettle", "kitchen", "🫖", "N5+", J("やかん", "やかん", "yakan"), "ketel", "kettle", [
    P(J("やかんに水を入れます。", "やかんに みずを いれます。", "yakan ni mizu o iremasu."), J("やかんに水を入れる。", "やかんに みずを いれる。", "yakan ni mizu o ireru."), "Aku isi ketel dengan air.", "I fill the kettle with water.", "boil_kettle"),
    P(J("やかんでお湯を沸かします。", "やかんで おゆを わかします。", "yakan de oyu o wakashimasu."), J("やかんでお湯を沸かす。", "やかんで おゆを わかす。", "yakan de oyu o wakasu."), "Aku rebus air pakai ketel.", "I boil water in the kettle.", "boil_kettle"),
    P(J("やかんからお湯を注ぎます。", "やかんから おゆを そそぎます。", "yakan kara oyu o sosogimasu."), J("やかんからお湯を注ぐ。", "やかんから おゆを そそぐ。", "yakan kara oyu o sosogu."), "Aku tuang air panas dari ketel.", "I pour hot water from the kettle.", "boil_kettle"),
    P(J("やかんを元の場所に置きます。", "やかんを もとの ばしょに おきます。", "yakan o moto no basho ni okimasu."), J("やかんを元の場所に置く。", "やかんを もとの ばしょに おく。", "yakan o moto no basho ni oku."), "Aku taruh ketel kembali ke tempatnya.", "I put the kettle back in its place.", "put_away")]),
  O("bowl", "kitchen", "🥣", "N5", J("茶碗", "ちゃわん", "chawan"), "mangkuk", "bowl", [
    P(J("棚から茶碗を出します。", "たなから ちゃわんを だします。", "tana kara chawan o dashimasu."), J("棚から茶碗を出す。", "たなから ちゃわんを だす。", "tana kara chawan o dasu."), "Aku ambil mangkuk dari rak.", "I take a bowl out of the cabinet.", "put_away"),
    P(J("茶碗にご飯をよそいます。", "ちゃわんに ごはんを よそいます。", "chawan ni gohan o yosoimasu."), J("茶碗にご飯をよそう。", "ちゃわんに ごはんを よそう。", "chawan ni gohan o yosou."), "Aku isi mangkuk dengan nasi.", "I scoop rice into the bowl.", "cook_rice"),
    P(J("茶碗を持って食べます。", "ちゃわんを もって たべます。", "chawan o motte tabemasu."), J("茶碗を持って食べる。", "ちゃわんを もって たべる。", "chawan o motte taberu."), "Aku makan sambil pegang mangkuk.", "I hold the bowl and eat.", "drink"),
    P(J("食べた後で茶碗を洗います。", "たべた あとで ちゃわんを あらいます。", "tabeta ato de chawan o araimasu."), J("食べた後で茶碗を洗う。", "たべた あとで ちゃわんを あらう。", "tabeta ato de chawan o arau."), "Setelah makan aku cuci mangkuk.", "I wash the bowl after eating.", "wash_soap")]),
  O("chopsticks", "kitchen", "🥢", "N5", J("箸", "はし", "hashi"), "sumpit", "chopsticks", [
    P(J("テーブルに箸を並べます。", "テーブルに はしを ならべます。", "teeburu ni hashi o narabemasu."), J("テーブルに箸を並べる。", "テーブルに はしを ならべる。", "teeburu ni hashi o naraberu."), "Aku susun sumpit di atas meja.", "I set the chopsticks on the table.", "put_away"),
    P(J("箸でご飯を食べます。", "はしで ごはんを たべます。", "hashi de gohan o tabemasu."), J("箸でご飯を食べる。", "はしで ごはんを たべる。", "hashi de gohan o taberu."), "Aku makan nasi pakai sumpit.", "I eat rice with chopsticks.", "drink"),
    P(J("食後に箸を洗います。", "しょくごに はしを あらいます。", "shokugo ni hashi o araimasu."), J("食後に箸を洗う。", "しょくごに はしを あらう。", "shokugo ni hashi o arau."), "Setelah makan aku cuci sumpit.", "I wash the chopsticks after the meal.", "wash_soap"),
    P(J("乾いた箸を片付けます。", "かわいた はしを かたづけます。", "kawaita hashi o katazukemasu."), J("乾いた箸を片付ける。", "かわいた はしを かたづける。", "kawaita hashi o katazukeru."), "Aku simpan sumpit yang sudah kering.", "I put away the dry chopsticks.", "put_away")]),
  O("knife", "kitchen", "🔪", "N5+", J("包丁", "ほうちょう", "houchou"), "pisau", "kitchen knife", [
    P(J("料理の前に包丁を出します。", "りょうりの まえに ほうちょうを だします。", "ryouri no mae ni houchou o dashimasu."), J("料理の前に包丁を出す。", "りょうりの まえに ほうちょうを だす。", "ryouri no mae ni houchou o dasu."), "Sebelum masak aku ambil pisau.", "I take out the kitchen knife before cooking.", "put_away"),
    P(J("包丁で野菜を切ります。", "ほうちょうで やさいを きります。", "houchou de yasai o kirimasu."), J("包丁で野菜を切る。", "ほうちょうで やさいを きる。", "houchou de yasai o kiru."), "Aku potong sayur pakai pisau.", "I cut vegetables with the kitchen knife.", "chop_board"),
    P(J("使った包丁を洗います。", "つかった ほうちょうを あらいます。", "tsukatta houchou o araimasu."), J("使った包丁を洗う。", "つかった ほうちょうを あらう。", "tsukatta houchou o arau."), "Aku cuci pisau yang sudah dipakai.", "I wash the used kitchen knife.", "wash_soap"),
    P(J("包丁を安全な場所にしまいます。", "ほうちょうを あんぜんな ばしょに しまいます。", "houchou o anzen na basho ni shimaimasu."), J("包丁を安全な場所にしまう。", "ほうちょうを あんぜんな ばしょに しまう。", "houchou o anzen na basho ni shimau."), "Aku simpan pisau di tempat aman.", "I put the kitchen knife away safely.", "put_away")]),
  O("cutting_board", "kitchen", "🪵", "N5+", J("まな板", "まないた", "manaita"), "talenan", "cutting board", [
    P(J("キッチンにまな板を置きます。", "キッチンに まないたを おきます。", "kicchin ni manaita o okimasu."), J("キッチンにまな板を置く。", "キッチンに まないたを おく。", "kicchin ni manaita o oku."), "Aku taruh talenan di dapur.", "I place the cutting board in the kitchen.", "put_away"),
    P(J("まな板の上で肉を切ります。", "まないたの うえで にくを きります。", "manaita no ue de niku o kirimasu."), J("まな板の上で肉を切る。", "まないたの うえで にくを きる。", "manaita no ue de niku o kiru."), "Aku potong daging di atas talenan.", "I cut meat on the cutting board.", "chop_board"),
    P(J("まな板を洗剤で洗います。", "まないたを せんざいで あらいます。", "manaita o senzai de araimasu."), J("まな板を洗剤で洗う。", "まないたを せんざいで あらう。", "manaita o senzai de arau."), "Aku cuci talenan pakai sabun cuci.", "I wash the cutting board with soap.", "wipe_clean"),
    P(J("まな板を立てて乾かします。", "まないたを たてて かわかします。", "manaita o tatete kawakashimasu."), J("まな板を立てて乾かす。", "まないたを たてて かわかす。", "manaita o tatete kawakasu."), "Aku berdirikan talenan biar kering.", "I stand the cutting board up to dry.", "put_away")]),
  O("remote", "living", "📱", "N5+", J("リモコン", "リモコン", "rimokon"), "remot", "remote control", [
    P(J("テーブルからリモコンを取ります。", "テーブルから リモコンを とります。", "teeburu kara rimokon o torimasu."), J("テーブルからリモコンを取る。", "テーブルから リモコンを とる。", "teeburu kara rimokon o toru."), "Aku ambil remot dari meja.", "I pick up the remote control from the table.", "use_remote"),
    P(J("リモコンでテレビをつけます。", "リモコンで テレビを つけます。", "rimokon de terebi o tsukemasu."), J("リモコンでテレビをつける。", "リモコンで テレビを つける。", "rimokon de terebi o tsukeru."), "Aku nyalakan TV pakai remot.", "I turn on the TV with the remote control.", "use_remote"),
    P(J("リモコンで音量を下げます。", "リモコンで おんりょうを さげます。", "rimokon de onryou o sagemasu."), J("リモコンで音量を下げる。", "リモコンで おんりょうを さげる。", "rimokon de onryou o sageru."), "Aku kecilkan suara pakai remot.", "I lower the volume with the remote control.", "use_remote"),
    P(J("使い終わったらリモコンを戻します。", "つかいおわったら リモコンを もどします。", "tsukaiowattara rimokon o modoshimasu."), J("使い終わったらリモコンを戻す。", "つかいおわったら リモコンを もどす。", "tsukaiowattara rimokon o modosu."), "Setelah selesai aku kembalikan remot.", "I put the remote control back when done.", "put_away")]),
  O("trash_can", "living", "🗑️", "N5+", J("ゴミ箱", "ごみばこ", "gomibako"), "tempat sampah", "trash can", [
    P(J("ゴミ箱のふたを開けます。", "ごみばこの ふたを あけます。", "gomibako no futa o akemasu."), J("ゴミ箱のふたを開ける。", "ごみばこの ふたを あける。", "gomibako no futa o akeru."), "Aku buka tutup tempat sampah.", "I open the lid of the trash can.", "toss_trash"),
    P(J("ゴミ箱にゴミを捨てます。", "ごみばこに ごみを すてます。", "gomibako ni gomi o sutemasu."), J("ゴミ箱にゴミを捨てる。", "ごみばこに ごみを すてる。", "gomibako ni gomi o suteru."), "Aku buang sampah ke tempat sampah.", "I throw trash into the trash can.", "toss_trash"),
    P(J("ゴミ箱がいっぱいになったら袋を替えます。", "ごみばこが いっぱいに なったら ふくろを かえます。", "gomibako ga ippai ni nattara fukuro o kaemasu."), J("ゴミ箱がいっぱいになったら袋を替える。", "ごみばこが いっぱいに なったら ふくろを かえる。", "gomibako ga ippai ni nattara fukuro o kaeru."), "Kalau tempat sampah penuh aku ganti kantongnya.", "I change the bag when the trash can is full.", "put_away"),
    P(J("ゴミ箱をきれいに拭きます。", "ごみばこを きれいに ふきます。", "gomibako o kirei ni fukimasu."), J("ゴミ箱をきれいに拭く。", "ごみばこを きれいに ふく。", "gomibako o kirei ni fuku."), "Aku lap tempat sampah sampai bersih.", "I wipe the trash can clean.", "wipe_clean")]),
  O("tissue_box", "living", "🧻", "N5+", J("ティッシュ", "ティッシュ", "tisshu"), "tisu", "tissues", [
    P(J("箱からティッシュを一枚取ります。", "はこから ティッシュを いちまい とります。", "hako kara tisshu o ichimai torimasu."), J("箱からティッシュを一枚取る。", "はこから ティッシュを いちまい とる。", "hako kara tisshu o ichimai toru."), "Aku ambil selembar tisu dari kotak.", "I pull a sheet of tissues from the box.", "pull_tissue"),
    P(J("ティッシュでテーブルを拭きます。", "ティッシュで テーブルを ふきます。", "tisshu de teeburu o fukimasu."), J("ティッシュでテーブルを拭く。", "ティッシュで テーブルを ふく。", "tisshu de teeburu o fuku."), "Aku lap meja pakai tisu.", "I wipe the table with tissues.", "wipe_clean"),
    P(J("使ったティッシュを捨てます。", "つかった ティッシュを すてます。", "tsukatta tisshu o sutemasu."), J("使ったティッシュを捨てる。", "つかった ティッシュを すてる。", "tsukatta tisshu o suteru."), "Aku buang tisu yang sudah dipakai.", "I throw away the used tissues.", "toss_trash"),
    P(J("新しいティッシュを出します。", "あたらしい ティッシュを だします。", "atarashii tisshu o dashimasu."), J("新しいティッシュを出す。", "あたらしい ティッシュを だす。", "atarashii tisshu o dasu."), "Aku keluarkan kotak tisu baru.", "I put out a new box of tissues.", "put_away")]),
  O("rug", "living", "🧶", "N5+", J("カーペット", "カーペット", "kaapetto"), "karpet", "rug", [
    P(J("リビングにカーペットを敷きます。", "リビングに カーペットを しきます。", "ribingu ni kaapetto o shikimasu."), J("リビングにカーペットを敷く。", "リビングに カーペットを しく。", "ribingu ni kaapetto o shiku."), "Aku gelar karpet di ruang tamu.", "I lay the rug in the living room.", "make_bed"),
    P(J("カーペットの上に座ります。", "カーペットの うえに すわります。", "kaapetto no ue ni suwarimasu."), J("カーペットの上に座る。", "カーペットの うえに すわる。", "kaapetto no ue ni suwaru."), "Aku duduk di atas karpet.", "I sit on the rug.", "sit"),
    P(J("カーペットに掃除機をかけます。", "カーペットに そうじきを かけます。", "kaapetto ni soujiki o kakemasu."), J("カーペットに掃除機をかける。", "カーペットに そうじきを かける。", "kaapetto ni soujiki o kakeru."), "Aku bersihkan karpet pakai penyedot debu.", "I vacuum the rug.", "vacuum_run"),
    P(J("カーペットのゴミを取ります。", "カーペットの ごみを とります。", "kaapetto no gomi o torimasu."), J("カーペットのゴミを取る。", "カーペットの ごみを とる。", "kaapetto no gomi o toru."), "Aku bersihkan kotoran di karpet.", "I pick dust off the rug.", "wipe_clean")]),
  O("outlet", "living", "🔌", "N5+", J("コンセント", "コンセント", "konsento"), "stopkontak", "power outlet", [
    P(J("壁のコンセントを探します。", "かべの コンセントを さがします。", "kabe no konsento o sagashimasu."), J("壁のコンセントを探す。", "かべの コンセントを さがす。", "kabe no konsento o sagasu."), "Aku cari stopkontak di dinding.", "I look for a power outlet on the wall.", "check_look"),
    P(J("コンセントに充電器を差します。", "コンセントに じゅうでんきを さします。", "konsento ni juudenki o sashimasu."), J("コンセントに充電器を差す。", "コンセントに じゅうでんきを さす。", "konsento ni juudenki o sasu."), "Aku colokkan pengisi daya ke stopkontak.", "I plug the charger into the power outlet.", "plug_outlet"),
    P(J("充電が終わったらコンセントを抜きます。", "じゅうでんが おわったら コンセントを ぬきます。", "juuden ga owattara konsento o nukimasu."), J("充電が終わったらコンセントを抜く。", "じゅうでんが おわったら コンセントを ぬく。", "juuden ga owattara konsento o nuku."), "Setelah penuh aku cabut dari stopkontak.", "I unplug it from the power outlet when charged.", "plug_outlet"),
    P(J("出かける前にコンセントを確認します。", "でかける まえに コンセントを かくにんします。", "dekakeru mae ni konsento o kakunin shimasu."), J("出かける前にコンセントを確認する。", "でかける まえに コンセントを かくにんする。", "dekakeru mae ni konsento o kakunin suru."), "Sebelum pergi aku cek stopkontak.", "I check the power outlet before going out.", "check_look")]),
  O("hair_dryer", "bathroom", "💨", "N5+", J("ドライヤー", "ドライヤー", "doraiyaa"), "pengering rambut", "hair dryer", [
    P(J("ドライヤーのスイッチを入れます。", "ドライヤーの スイッチを いれます。", "doraiyaa no suicchi o iremasu."), J("ドライヤーのスイッチを入れる。", "ドライヤーの スイッチを いれる。", "doraiyaa no suicchi o ireru."), "Aku nyalakan pengering rambut.", "I turn on the hair dryer.", "blow_dry"),
    P(J("ドライヤーで髪を乾かします。", "ドライヤーで かみを かわかします。", "doraiyaa de kami o kawakashimasu."), J("ドライヤーで髪を乾かす。", "ドライヤーで かみを かわかす。", "doraiyaa de kami o kawakasu."), "Aku keringkan rambut pakai pengering rambut.", "I dry my hair with the hair dryer.", "blow_dry"),
    P(J("ドライヤーを消します。", "ドライヤーを けします。", "doraiyaa o keshimasu."), J("ドライヤーを消す。", "ドライヤーを けす。", "doraiyaa o kesu."), "Aku matikan pengering rambut.", "I turn off the hair dryer.", "fan_off"),
    P(J("ドライヤーを元の場所に片付けます。", "ドライヤーを もとの ばしょに かたづけます。", "doraiyaa o moto no basho ni katazukemasu."), J("ドライヤーを元の場所に片付ける。", "ドライヤーを もとの ばしょに かたづける。", "doraiyaa o moto no basho ni katazukeru."), "Aku simpan pengering rambut ke tempatnya.", "I put the hair dryer back in its place.", "put_away")]),
  O("shampoo", "bathroom", "🧴", "N5+", J("シャンプー", "シャンプー", "shanpuu"), "sampo", "shampoo", [
    P(J("シャンプーを手に取ります。", "シャンプーを てに とります。", "shanpuu o te ni torimasu."), J("シャンプーを手に取る。", "シャンプーを てに とる。", "shanpuu o te ni toru."), "Aku tuang sampo ke tangan.", "I pump shampoo into my hand.", "wash_soap"),
    P(J("シャンプーで頭を洗います。", "シャンプーで あたまを あらいます。", "shanpuu de atama o araimasu."), J("シャンプーで頭を洗う。", "シャンプーで あたまを あらう。", "shanpuu de atama o arau."), "Aku keramas pakai sampo.", "I wash my hair with shampoo.", "wash_soap"),
    P(J("シャワーでシャンプーを流します。", "シャワーで シャンプーを ながします。", "shawaa de shanpuu o nagashimasu."), J("シャワーでシャンプーを流す。", "シャワーで シャンプーを ながす。", "shawaa de shanpuu o nagasu."), "Aku bilas sampo pakai shower.", "I rinse out the shampoo in the shower.", "shower_on"),
    P(J("シャンプーを棚に戻します。", "シャンプーを たなに もどします。", "shanpuu o tana ni modoshimasu."), J("シャンプーを棚に戻す。", "シャンプーを たなに もどす。", "shanpuu o tana ni modosu."), "Aku taruh sampo kembali ke rak.", "I put the shampoo back on the shelf.", "put_away")]),
  O("soap", "bathroom", "🧼", "N5", J("石鹸", "せっけん", "sekken"), "sabun", "soap", [
    P(J("石鹸を手に取ります。", "せっけんを てに とります。", "sekken o te ni torimasu."), J("石鹸を手に取る。", "せっけんを てに とる。", "sekken o te ni toru."), "Aku ambil sabun di tangan.", "I pick up the soap.", "wash_soap"),
    P(J("石鹸で手をよく洗います。", "せっけんで てを よく あらいます。", "sekken de te o yoku araimasu."), J("石鹸で手をよく洗う。", "せっけんで てを よく あらう。", "sekken de te o yoku arau."), "Aku cuci tangan bersih pakai sabun.", "I wash my hands thoroughly with soap.", "wash_soap"),
    P(J("水で石鹸の泡を流します。", "みずで せっけんの あわを ながします。", "mizu de sekken no awa o nagashimasu."), J("水で石鹸の泡を流す。", "みずで せっけんの あわを ながす。", "mizu de sekken no awa o nagasu."), "Aku bilas busa sabun dengan air.", "I rinse the soap lather off with water.", "wash_soap"),
    P(J("石鹸を元の皿に置きます。", "せっけんを もとの さら に おきます。", "sekken o moto no sara ni okimasu."), J("石鹸を元の皿に置く。", "せっけんを もとの さら に おく。", "sekken o moto no sara ni oku."), "Aku taruh sabun kembali ke tempatnya.", "I put the soap back on the dish.", "put_away")]),
  O("scale", "bathroom", "⚖️", "N5+", J("体重計", "たいじゅうけい", "taijuukei"), "timbangan", "scale", [
    P(J("朝、体重計を出します。", "あさ、たいじゅうけいを だします。", "asa, taijuukei o dashimasu."), J("朝、体重計を出す。", "あさ、たいじゅうけいを だす。", "asa, taijuukei o dasu."), "Pagi-pagi aku keluarkan timbangan.", "I take out the scale in the morning.", "put_away"),
    P(J("体重計に乗ります。", "たいじゅうけいに のります。", "taijuukei ni norimasu."), J("体重計に乗る。", "たいじゅうけいに のる。", "taijuukei ni noru."), "Aku naik ke atas timbangan.", "I step on the scale.", "step_scale"),
    P(J("体重計の数字を見ます。", "たいじゅうけいの すうじを みます。", "taijuukei no suuji o mimasu."), J("体重計の数字を見る。", "たいじゅうけいの すうじを みる。", "taijuukei no suuji o miru."), "Aku lihat angka di timbangan.", "I check the number on the scale.", "step_scale"),
    P(J("測ったら体重計を片付けます。", "はかったら たいじゅうけいを かたづけます。", "hakattara taijuukei o katazukemasu."), J("測ったら体重計を片付ける。", "はかったら たいじゅうけいを かたづける。", "hakattara taijuukei o katazukeru."), "Setelah menimbang aku simpan timbangan.", "I put the scale away after weighing.", "put_away")]),
  O("blanket", "master_bedroom", "🛏️", "N5", J("布団", "ふとん", "futon"), "selimut", "blanket", [
    P(J("寝る前に布団を広げます。", "ねる まえに ふとんを ひろげます。", "neru mae ni futon o hirogemasu."), J("寝る前に布団を広げる。", "ねる まえに ふとんを ひろげる。", "neru mae ni futon o hirogeru."), "Sebelum tidur aku bentangkan selimut.", "I spread out the blanket before bed.", "make_bed"),
    P(J("寒いので布団をかけます。", "さむいので ふとんを かけます。", "samui node futon o kakemasu."), J("寒いので布団をかける。", "さむいので ふとんを かける。", "samui node futon o kakeru."), "Karena dingin aku pakai selimut.", "I pull the blanket over me because it's cold.", "sleep"),
    P(J("朝起きたら布団をたたみます。", "あさ おきたら ふとんを たたみます。", "asa okitara futon o tatamimasu."), J("朝起きたら布団をたたむ。", "あさ おきたら ふとんを たたむ。", "asa okitara futon o tatamu."), "Bangun pagi aku lipat selimut.", "I fold the blanket when I wake up.", "make_bed"),
    P(J("晴れた日に布団を干します。", "はれた ひに ふとんを ほします。", "hareta hi ni futon o hoshimasu."), J("晴れた日に布団を干す。", "晴れた ひに ふとんを ほす。", "hareta hi ni futon o hosu."), "Saat hari cerah aku jemur selimut.", "I air out the blanket on sunny days.", "make_bed")]),
  O("alarm_clock", "master_bedroom", "⏰", "N5+", J("目覚まし時計", "めざましどけい", "mezamashidokei"), "jam weker", "alarm clock", [
    P(J("寝る前に目覚まし時計をセットします。", "ねる まえに めざましどけいを セットします。", "neru mae ni mezamashidokei o setto shimasu."), J("寝る前に目覚まし時計をセットする。", "ねる まえに めざましどけいを セットする。", "neru mae ni mezamashidokei o setto suru."), "Sebelum tidur aku setel jam weker.", "I set the alarm clock before bed.", "ring_alarm"),
    P(J("朝六時に目覚まし時計が鳴ります。", "あさ ろくじに めざましどけいが なります。", "asa rokuji ni mezamashidokei ga narimasu."), J("朝六時に目覚まし時計が鳴る。", "あさ ろくじに めざましどけいが なる。", "asa rokuji ni mezamashidokei ga naru."), "Jam enam pagi jam weker berbunyi.", "The alarm clock rings at six in the morning.", "ring_alarm"),
    P(J("手を伸ばして目覚まし時計を止めます。", "てを のばして めざましどけいを とめます。", "te o nobashite mezamashidokei o tomemasu."), J("手を伸ばして目覚まし時計を止める。", "てを のばして めざましどけいを とめる。", "te o nobashite mezamashidokei o tomeru."), "Aku ulurkan tangan untuk matikan jam weker.", "I reach out and stop the alarm clock.", "ring_alarm"),
    P(J("目覚まし時計で時間を確認します。", "めざましどけいで じかんを かくにんします。", "mezamashidokei de jikan o kakunin shimasu."), J("目覚まし時計で時間を確認する。", "めざましどけいで じかんを かくにんする。", "mezamashidokei de jikan o kakunin suru."), "Aku cek jam di jam weker.", "I check the time on the alarm clock.", "check_look")]),
  O("smartphone", "master_bedroom", "📲", "N5+", J("スマホ", "スマホ", "sumaho"), "ponsel", "smartphone", [
    P(J("朝、スマホを手に取ります。", "あさ、スマホを てに とります。", "asa, sumaho o te ni torimasu."), J("朝、スマホを手に取る。", "あさ、スマホを てに とる。", "asa, sumaho o te ni toru."), "Pagi-pagi aku ambil ponsel.", "I pick up my smartphone in the morning.", "use_phone"),
    P(J("スマホでメッセージを確認します。", "スマホで メッセージを かくにんします。", "sumaho de messeeji o kakunin shimasu."), J("スマホでメッセージを確認する。", "スマホで メッセージを かくにんする。", "sumaho de messeeji o kakunin suru."), "Aku cek pesan di ponsel.", "I check messages on my smartphone.", "use_phone"),
    P(J("夜、スマホを充電します。", "よる、スマホを じゅうでんします。", "yoru, sumaho o juuden shimasu."), J("夜、スマホを充電する。", "よる、スマホを じゅうでんする。", "yoru, sumaho o juuden suru."), "Malam hari aku isi daya ponsel.", "I charge my smartphone at night.", "use_phone"),
    P(J("寝る前にスマホを枕元に置きます。", "ねる まえに スマホを まくらもとに おきます。", "neru mae ni sumaho o makuramoto ni okimasu."), J("寝る前にスマホを枕元に置く。", "ねる まえに スマホを まくらもとに おく。", "neru mae ni sumaho o makuramoto ni oku."), "Sebelum tidur aku taruh ponsel di samping tempat tidur.", "I put my smartphone by the bed before sleeping.", "put_away")]),
  O("glasses", "master_bedroom", "👓", "N5", J("眼鏡", "めがね", "megane"), "kacamata", "glasses", [
    P(J("朝起きたら眼鏡をかけます。", "あさ おきたら めがねを かけます。", "asa okitara megane o kakemasu."), J("朝起きたら眼鏡をかける。", "あさ おきたら めがねを かける。", "asa okitara megane o kakeru."), "Bangun pagi aku pakai kacamata.", "I put on my glasses when I wake up.", "wear_glasses"),
    P(J("眼鏡をかけて本を読みます。", "めがねを かけて ほんを よみます。", "megane o kakete hon o yomimasu."), J("眼鏡をかけて本を読む。", "めがねを かけて ほんを よむ。", "megane o kakete hon o yomu."), "Aku baca buku sambil pakai kacamata.", "I wear my glasses to read a book.", "wear_glasses"),
    P(J("寝る前に眼鏡を外します。", "ねる まえに めがねを はずします。", "neru mae ni megane o hazushimasu."), J("寝る前に眼鏡を外す。", "ねる まえに めがねを はずす。", "neru mae ni megane o hazusu."), "Sebelum tidur aku lepas kacamata.", "I take off my glasses before bed.", "wear_glasses"),
    P(J("眼鏡を拭いて机に置きます。", "めがねを ふいて つくえに おきます。", "megane o fuite tsukue ni okimasu."), J("眼鏡を拭いて机に置く。", "めがねを ふいて つくえに おく。", "megane o fuite tsukue ni oku."), "Aku lap kacamata lalu taruh di meja.", "I wipe my glasses and set them on the desk.", "wipe_clean")]),
  O("mop", "storage", "🧹", "N5+", J("モップ", "モップ", "moppu"), "pel", "mop", [
    P(J("物置からモップを出します。", "ものおきから モップを だします。", "monooki kara moppu o dashimasu."), J("物置からモップを出す。", "ものおきから モップを だす。", "monooki kara moppu o dasu."), "Aku ambil pel dari gudang.", "I take the mop out of the storage room.", "mop_floor"),
    P(J("モップを水で濡らします。", "モップを みずで ぬらします。", "moppu o mizu de nurashimasu."), J("モップを水で濡らす。", "モップを みずで ぬらす。", "moppu o mizu de nurasu."), "Aku basahi pel dengan air.", "I wet the mop with water.", "mop_floor"),
    P(J("モップで床を拭きます。", "モップで ゆかを ふきます。", "moppu de yuka o fukimasu."), J("モップで床を拭く。", "モップで ゆかを ふく。", "moppu de yuka o fuku."), "Aku pel lantai pakai pel.", "I mop the floor with the mop.", "mop_floor"),
    P(J("使い終わったらモップを洗って乾かします。", "つかいおわったら モップを あらって かわかします。", "tsukaiowattara moppu o aratte kawakashimasu."), J("使い終わったらモップを洗って乾かす。", "つかいおわったら モップを あらって かわかす。", "tsukaiowattara moppu o aratte kawakasu."), "Setelah selesai aku cuci dan jemur pel.", "I rinse and dry the mop when finished.", "put_away")]),
  O("rag", "storage", "🧽", "N5+", J("雑巾", "ぞうきん", "zoukin"), "lap", "cleaning cloth", [
    P(J("雑巾を水で濡らして絞ります。", "ぞうきんを みずで ぬらして しぼります。", "zoukin o mizu de nurashite shiborimasu."), J("雑巾を水で濡らして絞る。", "ぞうきんを みずで ぬらして しぼる。", "zoukin o mizu de nurashite shiboru."), "Aku basahi dan peras lap dengan air.", "I wet and wring out the cleaning cloth.", "wipe_clean"),
    P(J("雑巾で棚を拭きます。", "ぞうきんで たなを ふきます。", "zoukin de tana o fukimasu."), J("雑巾で棚を拭く。", "ぞうきんで たなを ふく。", "zoukin de tana o fuku."), "Aku lap rak pakai lap.", "I wipe the shelf with the cleaning cloth.", "wipe_clean"),
    P(J("汚れた雑巾を洗います。", "よごれた ぞうきんを あらいます。", "yogoreta zoukin o araimasu."), J("汚れた雑巾を洗う。", "よごれた ぞうきんを あらう。", "yogoreta zoukin o arau."), "Aku cuci lap yang kotor.", "I wash the dirty cleaning cloth.", "wash_soap"),
    P(J("雑巾を干して乾かします。", "ぞうきんを ほして かわかします。", "zoukin o hoshite kawakashimasu."), J("雑巾を干して乾かす。", "ぞうきんを ほして かわかす。", "zoukin o hoshite kawakasu."), "Aku jemur lap sampai kering.", "I hang the cleaning cloth to dry.", "put_away")]),
  O("scissors", "storage", "✂️", "N5", J("はさみ", "はさみ", "hasami"), "gunting", "scissors", [
    P(J("棚からはさみを取ります。", "たなから はさみを とります。", "tana kara hasami o torimasu."), J("棚からはさみを取る。", "たなから はさみを とる。", "tana kara hasami o toru."), "Aku ambil gunting dari rak.", "I take the scissors from the shelf.", "cut_scissors"),
    P(J("はさみで紙を切ります。", "はさみで かみを きります。", "hasami de kami o kirimasu."), J("はさみで紙を切る。", "はさみで かみを きる。", "hasami de kami o kiru."), "Aku potong kertas pakai gunting.", "I cut paper with the scissors.", "cut_scissors"),
    P(J("はさみで箱のテープを切ります。", "はさみで はこの テープを きります。", "hasami de hako no teepu o kirimasu."), J("はさみで箱のテープを切る。", "はさみで はこの テープを きる。", "hasami de hako no teepu o kiru."), "Aku potong selotip kotak pakai gunting.", "I cut the box tape with the scissors.", "cut_scissors"),
    P(J("使い終わったらはさみを元の場所に戻します。", "つかいおわったら はさみを もとの ばしょに もどします。", "tsukaiowattara hasami o moto no basho ni modoshimasu."), J("使い終わったらはさみを元の場所に戻す。", "つかいおわったら はさみを もとの ばしょに もどす。", "tsukaiowattara hasami o moto no basho ni modosu."), "Setelah selesai aku kembalikan gunting ke tempatnya.", "I put the scissors back when I'm done.", "put_away")]),
  O("doorbell", "entrance", "🔔", "N5+", J("インターホン", "インターホン", "intaahon"), "bel pintu", "doorbell", [
    P(J("玄関のインターホンが鳴ります。", "げんかんの インターホンが なります。", "genkan no intaahon ga narimasu."), J("玄関のインターホンが鳴る。", "げんかんの インターホンが なる。", "genkan no intaahon ga naru."), "Bel pintu di pintu masuk berbunyi.", "The doorbell rings at the entrance.", "ring_doorbell"),
    P(J("インターホンの画面を確認します。", "インターホンの がめんを かくにんします。", "intaahon no gamen o kakunin shimasu."), J("インターホンの画面を確認する。", "インターホンの がめんを かくにんする。", "intaahon no gamen o kakunin suru."), "Aku cek layar bel pintu.", "I check the doorbell screen.", "check_look"),
    P(J("インターホンに出ます。", "インターホンに でます。", "intaahon ni demasu."), J("インターホンに出る。", "インターホンに でる。", "intaahon ni deru."), "Aku jawab bel pintu.", "I answer the doorbell.", "ring_doorbell"),
    P(J("インターホンで話してからドアを開けます。", "インターホンで はなしてから ドアを あけます。", "intaahon de hanashite kara doa o akemasu."), J("インターホンで話してからドアを開ける。", "インターホンで はなしてから ドアを あける。", "intaahon de hanashite kara doa o akeru."), "Setelah bicara lewat bel pintu aku buka pintu.", "I speak on the doorbell and then open the door.", "open_door")]),
  O("traffic_light", "street", "🚦", "N5", J("信号", "しんごう", "shingou"), "lampu lalu lintas", "traffic light", [
    P(J("前の信号が赤になります。", "まえの しんごうが あかに なります。", "mae no shingou ga aka ni narimasu."), J("前の信号が赤になる。", "まえの しんごうが あかに なる。", "mae no shingou ga aka ni naru."), "Lampu lalu lintas di depan jadi merah.", "The traffic light ahead turns red.", "traffic_signal"),
    P(J("信号の前で少し待ちます。", "しんごうの まえで すこし まちます。", "shingou no mae de sukoshi machimasu."), J("信号の前で少し待つ。", "しんごうの まえで すこし まつ。", "shingou no mae de sukoshi matsu."), "Aku tunggu sebentar di depan lampu lalu lintas.", "I wait a moment at the traffic light.", "traffic_signal"),
    P(J("信号が青に変わりました。", "しんごうが あおに かわりました。", "shingou ga ao ni kawarimashita."), J("信号が青に変わった。", "しんごうが あおに かわった。", "shingou ga ao ni kawatta."), "Lampu lalu lintas sudah berubah jadi hijau.", "The traffic light turned green.", "traffic_signal"),
    P(J("信号を見て道を渡ります。", "しんごうを みて みちを わたります。", "shingou o mite michi o watarimasu."), J("信号を見て道を渡る。", "しんごうを みて みちを わたる。", "shingou o mite michi o wataru."), "Aku lihat lampu lalu lintas lalu menyeberang jalan.", "I watch the traffic light and cross the street.", "cross_road")]),
  O("crosswalk", "street", "🚸", "N5+", J("横断歩道", "おうだんほどう", "oudanhodou"), "zebra cross", "crosswalk", [
    P(J("横断歩道の前で止まります。", "おうだんほどうの まえで とまります。", "oudanhodou no mae de tomarimasu."), J("横断歩道の前で止まる。", "おうだんほどうの まえで とまる。", "oudanhodou no mae de tomaru."), "Aku berhenti di depan zebra cross.", "I stop in front of the crosswalk.", "check_look"),
    P(J("横断歩道で右と左を見ます。", "おうだんほどうで みぎと ひだりを みます。", "oudanhodou de migi to hidari o mimasu."), J("横断歩道で右と左を見る。", "おうだんほどうで みぎと ひだりを みる。", "oudanhodou de migi to hidari o miru."), "Di zebra cross aku lihat kanan dan kiri.", "I look right and left at the crosswalk.", "check_look"),
    P(J("車が止まったら横断歩道を渡ります。", "くるまが とまったら おうだんほどうを わたります。", "kuruma ga tomattara oudanhodou o watarimasu."), J("車が止まったら横断歩道を渡る。", "くるまが とまったら おうだんほどうを わたる。", "kuruma ga tomattara oudanhodou o wataru."), "Setelah mobil berhenti aku menyeberang di zebra cross.", "I cross the crosswalk once the cars stop.", "cross_road"),
    P(J("横断歩道を渡って向かい側へ行きます。", "おうだんほどうを わたって むかいがわへ いきます。", "oudanhodou o watatte mukaigawa e ikimasu."), J("横断歩道を渡って向かい側へ行く。", "おうだんほどうを わたって むかいがわへ いく。", "oudanhodou o watatte mukaigawa e iku."), "Aku lewati zebra cross ke seberang jalan.", "I use the crosswalk to get across the street.", "cross_road")]),
  O("sidewalk", "street", "🚶", "N5+", J("歩道", "ほどう", "hodou"), "trotoar", "sidewalk", [
    P(J("家の前の歩道に出ます。", "いえの まえの ほどうに でます。", "ie no mae no hodou ni demasu."), J("家の前の歩道に出る。", "いえの まえの ほどうに でる。", "ie no mae no hodou ni deru."), "Aku keluar ke trotoar depan rumah.", "I step out onto the sidewalk in front of the house.", "walk_sidewalk"),
    P(J("歩道をゆっくり歩きます。", "ほどうを ゆっくり あるきます。", "hodou o yukkuri arukimasu."), J("歩道をゆっくり歩く。", "ほどうを ゆっくり あるく。", "hodou o yukkuri aruku."), "Aku jalan pelan-pelan di trotoar.", "I walk slowly along the sidewalk.", "walk_sidewalk"),
    P(J("自転車に気をつけて歩道を進みます。", "じてんしゃに きをつけて ほどうを すすみます。", "jitensha ni ki o tsukete hodou o susumimasu."), J("自転車に気をつけて歩道を進む。", "じてんしゃに きをつけて ほどうを すすむ。", "jitensha ni ki o tsukete hodou o susumu."), "Aku jalan di trotoar sambil hati-hati dengan sepeda.", "I watch out for bicycles as I go along the sidewalk.", "walk_sidewalk"),
    P(J("角まで歩道を歩いて帰ります。", "かどまで ほどうを あるいて かえります。", "kado made hodou o aruite kaerimasu."), J("角まで歩道を歩いて帰る。", "かどまで ほどうを あるいて かえる。", "kado made hodou o aruite kaeru."), "Aku jalan kaki di trotoar sampai sudut lalu pulang.", "I walk along the sidewalk to the corner and head home.", "walk_sidewalk")]),
  O("street_lamp", "street", "💡", "N5+", J("街灯", "がいとう", "gaitou"), "lampu jalan", "street lamp", [
    P(J("夕方になると街灯がつきます。", "ゆうがたに なると がいとうが つきます。", "yuugata ni naru to gaitou ga tsukimasu."), J("夕方になると街灯がつく。", "ゆうがたに なると がいとうが つく。", "yuugata ni naru to gaitou ga tsuku."), "Saat sore hari lampu jalan menyala.", "The street lamp turns on in the evening.", "lamp_glow"),
    P(J("街灯が歩道を明るく照らします。", "がいとうが ほどうを あかるく てらします。", "gaitou ga hodou o akaruku terashimasu."), J("街灯が歩道を明るく照らす。", "がいとうが ほどうを あかるく てらす。", "gaitou ga hodou o akaruku terasu."), "Lampu jalan menerangi trotoar dengan terang.", "The street lamp lights up the sidewalk brightly.", "lamp_glow"),
    P(J("夜は街灯の下を歩きます。", "よるは がいとうの したを あるきます。", "yoru wa gaitou no shita o arukimasu."), J("夜は街灯の下を歩く。", "よるは がいとうの したを あるく。", "yoru wa gaitou no shita o aruku."), "Malam hari aku berjalan di bawah lampu jalan.", "At night I walk under the street lamp.", "walk_sidewalk"),
    P(J("朝になると街灯が消えます。", "あさに なると がいとうが きえます。", "asa ni naru to gaitou ga kiemasu."), J("朝になると街灯が消える。", "あさに なると がいとうが きえる。", "asa ni naru to gaitou ga kieru."), "Saat pagi hari lampu jalan mati.", "The street lamp turns off in the morning.", "check_look")]),
  O("bus_stop", "street", "🚏", "N5", J("バス停", "バスてい", "basutei"), "halte bus", "bus stop", [
    P(J("家の近くのバス停まで歩きます。", "いえの ちかくの バスていまで あるきます。", "ie no chikaku no basutei made arukimasu."), J("家の近くのバス停まで歩く。", "いえの ちかくの バスていまで あるく。", "ie no chikaku no basutei made aruku."), "Aku jalan ke halte bus dekat rumah.", "I walk to the bus stop near my house.", "wait_bus"),
    P(J("バス停で時刻表を見ます。", "バスていで じこくひょうを みます。", "basutei de jikokuhyou o mimasu."), J("バス停で時刻表を見る。", "バスていで じこくひょうを みる。", "basutei de jikokuhyou o miru."), "Aku lihat jadwal di halte bus.", "I check the timetable at the bus stop.", "check_look"),
    P(J("バス停のベンチでバスを待ちます。", "バスていの ベンチで バスを まちます。", "basutei no benchi de basu o machimasu."), J("バス停のベンチでバスを待つ。", "バスていの ベンチで バスを まつ。", "basutei no benchi de basu o matsu."), "Aku tunggu bus di bangku halte bus.", "I wait for the bus on the bench at the bus stop.", "wait_bus"),
    P(J("バスが来たらバス停から乗ります。", "バスが きたら バスていから のります。", "basu ga kitara basutei kara norimasu."), J("バスが来たらバス停から乗る。", "バスが きたら バスていから のる。", "basu ga kitara basutei kara noru."), "Kalau bus datang aku naik dari halte bus.", "When the bus arrives, I board from the bus stop.", "wait_bus")]),
  O("vending_machine", "street", "🥤", "N5+", J("自動販売機", "じどうはんばいき", "jidouhanbaiki"), "mesin penjual otomatis", "vending machine", [
    P(J("喉が渇いたので自動販売機に行きます。", "のどが かわいたので じどうはんばいきに いきます。", "nodo ga kawaita node jidouhanbaiki ni ikimasu."), J("喉が渇いたので自動販売機に行く。", "のどが かわいたので じどうはんばいきに いく。", "nodo ga kawaita node jidouhanbaiki ni iku."), "Karena haus aku pergi ke mesin penjual otomatis.", "I'm thirsty, so I go to the vending machine.", "buy_vending"),
    P(J("自動販売機にお金を入れます。", "じどうはんばいきに おかねを いれます。", "jidouhanbaiki ni okane o iremasu."), J("自動販売機にお金を入れる。", "じどうはんばいきに おかねを いれる。", "jidouhanbaiki ni okane o ireru."), "Aku masukkan uang ke mesin penjual otomatis.", "I put money into the vending machine.", "buy_vending"),
    P(J("自動販売機のボタンを押して飲み物を買います。", "じどうはんばいきの ボタンを おして のみものを かいます。", "jidouhanbaiki no botan o oshite nomimono o kaimasu."), J("自動販売機のボタンを押して飲み物を買う。", "じどうはんばいきの ボタンを おして のみものを かう。", "jidouhanbaiki no botan o oshite nomimono o kau."), "Aku tekan tombol mesin penjual otomatis untuk beli minuman.", "I press a button on the vending machine to buy a drink.", "buy_vending"),
    P(J("自動販売機から冷たいお茶を取り出します。", "じどうはんばいきから つめたい おちゃを とりだします。", "jidouhanbaiki kara tsumetai ocha o toridashimasu."), J("自動販売機から冷たいお茶を取り出す。", "じどうはんばいきから つめたい おちゃを とりだす。", "jidouhanbaiki kara tsumetai ocha o toridasu."), "Aku ambil teh dingin dari mesin penjual otomatis.", "I take out a cold tea from the vending machine.", "buy_vending")]),
  O("garbage_truck", "street", "🚛", "N5+", J("ゴミ収集車", "ごみしゅうしゅうしゃ", "gomishuushuusha"), "truk sampah", "garbage truck", [
    P(J("遠くからゴミ収集車の音楽が聞こえます。", "とおくから ごみしゅうしゅうしゃの おんがくが きこえます。", "tooku kara gomishuushuusha no ongaku ga kikoemasu."), J("遠くからゴミ収集車の音楽が聞こえる。", "とおくから ごみしゅうしゅうしゃの おんがくが きこえる。", "tooku kara gomishuushuusha no ongaku ga kikoeru."), "Dari jauh terdengar musik truk sampah.", "I hear the garbage truck's music from afar.", "garbage_run"),
    P(J("急いで袋を持ってゴミ収集車に向かいます。", "いそいで ふくろを もって ごみしゅうしゅうしゃに むかいます。", "isoide fukuro o motte gomishuushuusha ni mukaimasu."), J("急いで袋を持ってゴミ収集車に向かう。", "いそいで ふくろを もって ごみしゅうしゅうしゃに むかう。", "isoide fukuro o motte gomishuushuusha ni mukau."), "Aku cepat bawa kantong menuju truk sampah.", "I hurry out with the bag toward the garbage truck.", "garbage_run"),
    P(J("ゴミ収集車にゴミを投げ入れます。", "ごみしゅうしゅうしゃに ごみを なげいれます。", "gomishuushuusha ni gomi o nageiremasu."), J("ゴミ収集車にゴミを投げ入れる。", "ごみしゅうしゅうしゃに ごみを なげいれる。", "gomishuushuusha ni gomi o nageireru."), "Aku buang sampah ke dalam truk sampah.", "I toss the trash bag into the garbage truck.", "garbage_run"),
    P(J("ゴミ収集車が次の通りへ走って行きます。", "ごみしゅうしゅうしゃが つぎの とおりへ はしって いきます。", "gomishuushuusha ga tsugi no toori e hashitte ikimasu."), J("ゴミ収集車が次の通りへ走って行く。", "ごみしゅうしゅうしゃが つぎの とおりへ はしって いく。", "gomishuushuusha ga tsugi no toori e hashitte iku."), "Truk sampah melaju ke jalan berikutnya.", "The garbage truck drives on to the next street.", "garbage_run")]),
  O("delivery_van", "street", "🚚", "N5+", J("宅配便", "たくはいびん", "takuhaibin"), "mobil paket", "delivery van", [
    P(J("家の前に宅配便の車が止まります。", "いえの まえに たくはいびんの くるまが とまります。", "ie no mae ni takuhaibin no kuruma ga tomarimasu."), J("家の前に宅配便の車が止まる。", "いえの まえに たくはいびんの くるまが とまる。", "ie no mae ni takuhaibin no kuruma ga tomaru."), "Mobil paket berhenti di depan rumah.", "The delivery van stops in front of the house.", "delivery_arrive"),
    P(J("宅配便の人が荷物を運んで来ます。", "たくはいびんの ひとが にもつを はこんで きます。", "takuhaibin no hito ga nimotsu o hakonde kimasu."), J("宅配便の人が荷物を運んで来る。", "たくはいびんの ひとが にもつを はこんで くる。", "takuhaibin no hito ga nimotsu o hakonde kuru."), "Kurir mobil paket membawa barang kiriman.", "The delivery van driver brings over the package.", "delivery_arrive"),
    P(J("玄関で宅配便の荷物を受け取ります。", "げんかんで たくはいびんの にもつを うけとります。", "genkan de takuhaibin no nimotsu o uketorimasu."), J("玄関で宅配便の荷物を受け取る。", "げんかんで たくはいびんの にもつを うけとる。", "genkan de takuhaibin no nimotsu o uketoru."), "Aku terima barang dari mobil paket di pintu masuk.", "I receive the package from the delivery van at the door.", "delivery_arrive"),
    P(J("お礼を言って宅配便を見送ります。", "おれいを いって たくはいびんを みおくります。", "orei o itte takuhaibin o miokurimasu."), J("お礼を言って宅配便を見送る。", "おれいを いって たくはいびんを みおくる。", "orei o itte takuhaibin o miokuru."), "Aku ucapkan terima kasih lalu melihat mobil paket pergi.", "I say thank you and see the delivery van off.", "delivery_arrive")]),
  O("convenience_store", "street", "🏪", "N5", J("コンビニ", "コンビニ", "konbini"), "minimarket", "convenience store", [
    P(J("道を渡って角のコンビニへ行きます。", "みちを わたって かどの コンビニへ いきます。", "michi o watatte kado no konbini e ikimasu."), J("道を渡って角のコンビニへ行く。", "みちを わたって かどの コンビニへ いく。", "michi o watatte kado no konbini e iku."), "Aku menyeberang jalan ke minimarket di sudut.", "I cross the street to the corner convenience store.", "visit_konbini"),
    P(J("コンビニで飲み物とお弁当を買います。", "コンビニで のみものと おべんとうを かいます。", "konbini de nomimono to obentou o kaimasu."), J("コンビニで飲み物とお弁当を買う。", "コンビニで のみものと おべんとうを かう。", "konbini de nomimono to obentou o kau."), "Aku beli minuman dan bekal di minimarket.", "I buy a drink and a bento at the convenience store.", "visit_konbini"),
    P(J("コンビニのレジで料金を払います。", "コンビニの レジで りょうきんを はらいます。", "konbini no reji de ryoukin o haraimasu."), J("コンビニのレジで料金を払う。", "コンビニの レジで りょうきんを はらう。", "konbini no reji de ryoukin o harau."), "Aku bayar tagihan di kasir minimarket.", "I pay the bill at the convenience store register.", "visit_konbini"),
    P(J("コンビニで荷物を受け取って帰ります。", "コンビニで にもつを うけとって かえります。", "konbini de nimotsu o uketotte kaerimasu."), J("コンビニで荷物を受け取って帰る。", "コンビニで にもつを うけとって かえる。", "konbini de nimotsu o uketotte kaeru."), "Aku ambil paket di minimarket lalu pulang.", "I pick up my parcel at the convenience store and head home.", "visit_konbini")]),
  O("intersection", "street", "🔀", "N5", J("交差点", "こうさてん", "kousaten"), "persimpangan", "intersection", [
    P(J("この道をまっすぐ交差点まで行きます。", "この みちを まっすぐ こうさてんまで いきます。", "kono michi o massugu kousaten made ikimasu."), J("この道をまっすぐ交差点まで行く。", "この みちを まっすぐ こうさてんまで いく。", "kono michi o massugu kousaten made iku."), "Jalan lurus di jalan ini sampai persimpangan.", "Go straight down this road to the intersection.", "give_directions"),
    P(J("次の交差点を右に曲がります。", "つぎの こうさてんを みぎに まがります。", "tsugi no kousaten o migi ni magarimasu."), J("次の交差点を右に曲がる。", "つぎの こうさてんを みぎに まがる。", "tsugi no kousaten o migi ni magaru."), "Belok kanan di persimpangan berikutnya.", "Turn right at the next intersection.", "give_directions"),
    P(J("交差点の向かい側にコンビニがあります。", "こうさてんの むかいがわに コンビニが あります。", "kousaten no mukaigawa ni konbini ga arimasu."), J("交差点の向かい側にコンビニがある。", "こうさてんの むかいがわに コンビニが ある。", "kousaten no mukaigawa ni konbini ga aru."), "Di seberang persimpangan ada minimarket.", "There is a convenience store across the intersection.", "give_directions"),
    P(J("交差点では車に気をつけて渡ります。", "こうさてんでは くるまに きをつけて わたります。", "kousaten de wa kuruma ni ki o tsukete watarimasu."), J("交差点では車に気をつけて渡る。", "こうさてんでは くるまに きをつけて わたる。", "kousaten de wa kuruma ni ki o tsukete wataru."), "Di persimpangan aku hati-hati dengan mobil saat menyeberang.", "I watch out for cars when crossing the intersection.", "cross_road")]),
  O("left_neighbor", "neighbors", "🏡", "N5+", J("左隣", "ひだりどなり", "hidaridonari"), "tetangga kiri", "left-side neighbor", [
    P(J("朝、左隣の人に挨拶します。", "あさ、ひだりどなりの ひとに あいさつします。", "asa, hidaridonari no hito ni aisatsu shimasu."), J("朝、左隣の人に挨拶する。", "あさ、ひだりどなりの ひとに あいさつする。", "asa, hidaridonari no hito ni aisatsu suru."), "Pagi hari aku menyapa tetangga kiri.", "I greet the left-side neighbor in the morning.", "greet_left"),
    P(J("左隣の人と今日の天気を話します。", "ひだりどなりの ひとと きょうの てんきを はなします。", "hidaridonari no hito to kyou no tenki o hanashimasu."), J("左隣の人と今日の天気を話す。", "ひだりどなりの ひとと きょうの てんきを はなす。", "hidaridonari no hito to kyou no tenki o hanasu."), "Aku ngobrol soal cuaca hari ini dengan tetangga kiri.", "I chat about today's weather with the left-side neighbor.", "greet_left"),
    P(J("左隣の家にお土産を届けます。", "ひだりどなりの いえに おみやげを とどけます。", "hidaridonari no ie ni omiyage o todokemasu."), J("左隣の家にお土産を届ける。", "ひだりどなりの いえに おみやげを とどける。", "hidaridonari no ie ni omiyage o todokeru."), "Aku antar oleh-oleh ke rumah tetangga kiri.", "I bring a souvenir to the left-side neighbor's house.", "greet_left"),
    P(J("雨が降りそうなので左隣に知らせます。", "あめが ふりそうなので ひだりどなりに しらせます。", "ame ga furisou na node hidaridonari ni shirasemasu."), J("雨が降りそうなので左隣に知らせる。", "あめが ふりそうなので ひだりどなりに しらせる。", "ame ga furisou na node hidaridonari ni shiraseru."), "Sepertinya mau hujan jadi aku kasih tahu tetangga kiri.", "It looks like rain, so I let the left-side neighbor know.", "greet_left")]),
  O("right_neighbor", "neighbors", "🏠", "N5+", J("右隣", "みぎどなり", "migidonari"), "tetangga kanan", "right-side neighbor", [
    P(J("右隣の人に宅配を預かってもらいます。", "みぎどなりの ひとに たくはいを あずかって もらいます。", "migidonari no hito ni takuhai o azukatte moraimasu."), J("右隣の人に宅配を預かってもらう。", "みぎどなりの ひとに たくはいを あずかって もらう。", "migidonari no hito ni takuhai o azukatte morau."), "Aku titip paket ke tetangga kanan.", "I ask the right-side neighbor to hold a delivery for me.", "greet_right"),
    P(J("夜、右隣の家へ荷物を取りに行きます。", "よる、みぎどなりの いえへ にもつを とりに いきます。", "yoru, migidonari no ie e nimotsu o tori ni ikimasu."), J("夜、右隣の家へ荷物を取りに行く。", "よる、みぎどなりの いえへ にもつを とりに いく。", "yoru, migidonari no ie e nimotsu o tori ni iku."), "Malamnya aku ke rumah tetangga kanan ambil paket.", "In the evening I go to the right-side neighbor's to pick up the parcel.", "greet_right"),
    P(J("右隣の人にお礼の果物を渡します。", "みぎどなりの ひとに おれいの くだものを わたします。", "migidonari no hito ni orei no kudamono o watashimasu."), J("右隣の人にお礼の果物を渡す。", "みぎどなりの ひとに おれいの くだものを わたす。", "migidonari no hito ni orei no kudamono o watasu."), "Aku kasih buah sebagai ucapan terima kasih ke tetangga kanan.", "I give fruit to the right-side neighbor as a thank-you.", "greet_right"),
    P(J("工事の前に右隣へ一言挨拶します。", "こうじの まえに みぎどなりへ ひとこと あいさつします。", "kouji no mae ni migidonari e hitokoto aisatsu shimasu."), J("工事の前に右隣へ一言挨拶する。", "こうじの まえに みぎどなりへ ひとこと あいさつする。", "kouji no mae ni migidonari e hitokoto aisatsu suru."), "Sebelum renovasi aku permisi dulu ke tetangga kanan.", "I give a polite heads-up to the right-side neighbor before renovations.", "greet_right")]),
  O("across_neighbor", "neighbors", "🏘️", "N5+", J("向かい", "むかい", "mukai"), "tetangga seberang", "neighbor across the street", [
    P(J("向かいの家の人に手を振ります。", "むかいの いえの ひとに てを ふります。", "mukai no ie no hito ni te o furimasu."), J("向かいの家の人に手を振る。", "むかいの いえの ひとに てを ふる。", "mukai no ie no hito ni te o furu."), "Aku melambaikan tangan ke tetangga seberang.", "I wave to the neighbor across the street.", "greet_across"),
    P(J("道を渡って向かいの家を訪ねます。", "みちを わたって むかいの いえを たずねます。", "michi o watatte mukai no ie o tazunemasu."), J("道を渡って向かいの家を訪ねる。", "みちを わたって むかいの いえを たずねる。", "michi o watatte mukai no ie o tazuneru."), "Aku menyeberang jalan untuk berkunjung ke tetangga seberang.", "I cross the road to visit the neighbor across the street.", "greet_across"),
    P(J("車のライトがついていると向かいに伝えます。", "くるまの ライトが ついていると むかいに つたえます。", "kuruma no raito ga tsuite iru to mukai ni tsutaemasu."), J("車のライトがついていると向かいに伝える。", "くるまの ライトが ついていると むかいに つたえる。", "kuruma no raito ga tsuite iru to mukai ni tsutaeru."), "Aku kasih tahu tetangga seberang kalau lampu mobilnya masih menyala.", "I tell the neighbor across the street their car lights are on.", "greet_across"),
    P(J("向かいの人とまたねと言って別れます。", "むかいの ひとと またねと いって わかれます。", "mukai no hito to mata ne to itte wakaremasu."), J("向かいの人とまたねと言って別れる。", "むかいの ひとと またねと いって わかれる。", "mukai no hito to mata ne to itte wakareru."), "Aku bilang sampai jumpa lalu berpisah dengan tetangga seberang.", "I say see you later to the neighbor across the street.", "greet_across")]),
  O("neighbor_dog", "neighbors", "🐕", "N5", J("犬", "いぬ", "inu"), "anjing", "neighbor's dog", [
    P(J("隣の犬が尻尾を振っています。", "となりの いぬが しっぽを ふっています。", "tonari no inu ga shippo o futte imasu."), J("隣の犬が尻尾を振っている。", "となりの いぬが しっぽを ふっている。", "tonari no inu ga shippo o futte iru."), "Anjing tetangga sedang menggoyangkan ekornya.", "The neighbor's dog is wagging its tail.", "pet_dog"),
    P(J("この犬を触ってもいいですか。", "この いぬを さわっても いいですか。", "kono inu o sawatte mo ii desu ka."), J("この犬を触ってもいい？", "この いぬを さわっても いい？", "kono inu o sawatte mo ii?"), "Boleh aku elus anjing ini?", "May I pet the neighbor's dog?", "pet_dog"),
    P(J("しゃがんで犬の頭を優しくなでます。", "しゃがんで いぬの あたまを やさしく なでます。", "shagande inu no atama o yasashiku nademasu."), J("しゃがんで犬の頭を優しくなでる。", "しゃがんで いぬの あたまを やさしく なでる。", "shagande inu no atama o yasashiku naderu."), "Aku berjongkok lalu mengelus kepala anjing dengan lembut.", "I crouch down and gently pet the neighbor's dog's head.", "pet_dog"),
    P(J("散歩に行く犬にバイバイします。", "さんぽに いく いぬに バイバイします。", "sanpo ni iku inu ni baibai shimasu."), J("散歩に行く犬にバイバイする。", "さんぽに いく いぬに バイバイする。", "sanpo ni iku inu ni baibai suru."), "Aku dadah-dadah ke anjing yang mau jalan-jalan.", "I wave goodbye to the neighbor's dog going for a walk.", "pet_dog")]),
  O("trash_station", "neighbors", "♻️", "N5+", J("ゴミ置き場", "ごみおきば", "gomiokiba"), "tempat sampah umum", "trash collection spot", [
    P(J("朝、ゴミを分別してゴミ置き場へ運びます。", "あさ、ごみを ぶんべつして ごみおきばへ はこびます。", "asa, gomi o bunbetsu shite gomiokiba e hakobimasu."), J("朝、ゴミを分別してゴミ置き場へ運ぶ。", "あさ、ごみを ぶんべつして ごみおきばへ はこぶ。", "asa, gomi o bunbetsu shite gomiokiba e hakobu."), "Pagi-pagi aku pilah sampah lalu bawa ke tempat sampah umum.", "In the morning I sort the trash and carry it to the trash collection spot.", "sort_trash"),
    P(J("ゴミ置き場に燃えるゴミを出します。", "ごみおきばに もえる ごみを だします。", "gomiokiba ni moeru gomi o dashimasu."), J("ゴミ置き場に燃えるゴミを出す。", "ごみおきばに もえる ごみを だす。", "gomiokiba ni moeru gomi o dasu."), "Aku taruh sampah yang bisa dibakar di tempat sampah umum.", "I put out the burnable trash at the trash collection spot.", "sort_trash"),
    P(J("ゴミ置き場の青いネットをかけます。", "ごみおきばの あおい ネットを かけます。", "gomiokiba no aoi netto o kakemasu."), J("ゴミ置き場の青いネットをかける。", "ごみおきばの あおい ネットを かける。", "gomiokiba no aoi netto o kakeru."), "Aku tutup jaring biru di tempat sampah umum.", "I pull the blue net over the trash collection spot.", "sort_trash"),
    P(J("みんなでゴミ置き場をきれいに保ちます。", "みんなで ごみおきばを きれいに たもちます。", "minna de gomiokiba o kirei ni tamochimasu."), J("みんなでゴミ置き場をきれいに保つ。", "みんなで ごみおきばを きれいに たもつ。", "minna de gomiokiba o kirei ni tamotsu."), "Kita semua menjaga tempat sampah umum tetap bersih.", "Everyone keeps the trash collection spot clean.", "wipe_clean")]),
  O("street_parking", "neighbors", "🅿️", "N5+", J("路上駐車", "ろじょうちゅうしゃ", "rojou chuusha"), "parkir pinggir jalan", "street parking", [
    P(J("ここは路上駐車してもいいか確認します。", "ここは ろじょうちゅうしゃ しても いいか かくにんします。", "koko wa rojou chuusha shite mo ii ka kakunin shimasu."), J("ここは路上駐車してもいいか確認する。", "ここは ろじょうちゅうしゃ しても いいか かくにんする。", "koko wa rojou chuusha shite mo ii ka kakunin suru."), "Aku cek dulu apakah boleh parkir pinggir jalan di sini.", "I check if street parking is allowed here.", "park_street"),
    P(J("通りの向かいに少しだけ路上駐車します。", "とおりの むかいに すこしだけ ろじょうちゅうしゃ します。", "toori no mukai ni sukoshi dake rojou chuusha shimasu."), J("通りの向かいに少しだけ路上駐車する。", "とおりの むかいに すこしだけ ろじょうちゅうしゃ する。", "toori no mukai ni sukoshi dake rojou chuusha suru."), "Aku parkir pinggir jalan sebentar di seberang jalan.", "I use the street parking across the road for a moment.", "park_street"),
    P(J("後ろの車に気をつけて路上駐車から出ます。", "うしろの くるまに きをつけて ろじょうちゅうしゃから でます。", "ushiro no kuruma ni ki o tsukete rojou chuusha kara demasu."), J("後ろの車に気をつけて路上駐車から出る。", "うしろの くるまに きをつけて ろじょうちゅうしゃから でる。", "ushiro no kuruma ni ki o tsukete rojou chuusha kara deru."), "Aku hati-hati dengan mobil di belakang saat keluar dari parkir pinggir jalan.", "I watch for cars behind me when pulling out of street parking.", "park_street"),
    P(J("邪魔にならないように路上駐車に気をつけます。", "じゃまに ならないように ろじょうちゅうしゃに きをつけます。", "jama ni naranai you ni rojou chuusha ni ki o tsukemasu."), J("邪魔にならないように路上駐車に気をつける。", "じゃまに ならないように ろじょうちゅうしゃに きをつける。", "jama ni naranai you ni rojou chuusha ni ki o tsukeru."), "Aku hati-hati soal parkir pinggir jalan biar tidak mengganggu.", "I am careful with street parking so I don't get in the way.", "park_street")]),
  R("room_parking", "parking", "🅿️", J("駐車場", "ちゅうしゃじょう", "chuushajou"), "tempat parkir", "parking lot", [
    T(P(J("駐車場に車を止めます。", "ちゅうしゃじょうに くるまを とめます。", "chuushajou ni kuruma o tomemasu."), J("駐車場に車を止める。", "ちゅうしゃじょうに くるまを とめる。", "chuushajou ni kuruma o tomeru."), "Aku parkir mobil di tempat parkir.", "I park the car in the parking lot.", "car_park"), "car"),
    T(P(J("駐車場から車を出します。", "ちゅうしゃじょうから くるまを だします。", "chuushajou kara kuruma o dashimasu."), J("駐車場から車を出す。", "ちゅうしゃじょうから くるまを だす。", "chuushajou kara kuruma o dasu."), "Aku keluarin mobil dari tempat parkir.", "I pull the car out of the parking lot.", "car_drive"), "car"),
    P(J("駐車場が空いています。", "ちゅうしゃじょうが あいて います。", "chuushajou ga aite imasu."), J("駐車場が空いている。", "ちゅうしゃじょうが あいて いる。", "chuushajou ga aite iru."), "Tempat parkirnya kosong.", "The parking lot has open spots.", null),
    P(J("駐車場をきれいに掃きます。", "ちゅうしゃじょうを きれいに はきます。", "chuushajou o kirei ni hakimasu."), J("駐車場をきれいに掃く。", "ちゅうしゃじょうを きれいに はく。", "chuushajou o kirei ni haku."), "Aku sapu tempat parkir sampai bersih.", "I sweep the parking lot clean.", null)]),
  R("room_garden", "garden", "🌷", J("庭", "にわ", "niwa"), "halaman depan", "front yard", [
    T(P(J("庭の花に水をやります。", "にわの はなに みずを やります。", "niwa no hana ni mizu o yarimasu."), J("庭の花に水をやる。", "にわの はなに みずを やる。", "niwa no hana ni mizu o yaru."), "Aku siram bunga di halaman depan.", "I water the flowers in the front yard.", "water_flowers"), "flower"),
    P(J("庭で休みます。", "にわで やすみます。", "niwa de yasumimasu."), J("庭で休む。", "にわで やすむ。", "niwa de yasumu."), "Aku santai di halaman depan.", "I relax in the front yard.", null),
    P(J("庭を掃除します。", "にわを そうじします。", "niwa o souji shimasu."), J("庭を掃除する。", "にわを そうじする。", "niwa o souji suru."), "Aku bersihkan halaman depan.", "I clean the front yard.", null),
    P(J("庭から家に入ります。", "にわから いえに はいります。", "niwa kara ie ni hairimasu."), J("庭から家に入る。", "にわから いえに はいる。", "niwa kara ie ni hairu."), "Aku masuk rumah dari halaman depan.", "I go inside from the front yard.", null)]),
  R("room_basement", "basement", "🔦", J("地下室", "ちかしつ", "chikashitsu"), "ruang bawah tanah", "basement", [
    P(J("地下室に入ります。", "ちかしつに はいります。", "chikashitsu ni hairimasu."), J("地下室に入る。", "ちかしつに はいる。", "chikashitsu ni hairu."), "Aku masuk ke ruang bawah tanah.", "I go into the basement.", null),
    P(J("地下室を片付けます。", "ちかしつを かたづけます。", "chikashitsu o katazukemasu."), J("地下室を片付ける。", "ちかしつを かたづける。", "chikashitsu o katazukeru."), "Aku beresin ruang bawah tanah.", "I tidy up the basement.", null),
    P(J("地下室の電気をつけます。", "ちかしつの でんきを つけます。", "chikashitsu no denki o tsukemasu."), J("地下室の電気をつける。", "ちかしつの でんきを つける。", "chikashitsu no denki o tsukeru."), "Aku nyalakan lampu ruang bawah tanah.", "I turn on the basement light.", null),
    P(J("地下室から出ます。", "ちかしつから でます。", "chikashitsu kara demasu."), J("地下室から出る。", "ちかしつから でる。", "chikashitsu kara deru."), "Aku keluar dari ruang bawah tanah.", "I leave the basement.", null)]),
  R("room_entrance", "entrance", "🚪", J("玄関", "げんかん", "genkan"), "pintu masuk", "entrance", [
    T(P(J("玄関で靴を脱ぎます。", "げんかんで くつを ぬぎます。", "genkan de kutsu o nugimasu."), J("玄関で靴を脱ぐ。", "げんかんで くつを ぬぐ。", "genkan de kutsu o nugu."), "Aku lepas sepatu di pintu masuk.", "I take off my shoes at the entrance.", "take_off_shoes"), "shoes"),
    P(J("玄関の電気をつけます。", "げんかんの でんきを つけます。", "genkan no denki o tsukemasu."), J("玄関の電気をつける。", "げんかんの でんきを つける。", "genkan no denki o tsukeru."), "Aku nyalakan lampu di pintu masuk.", "I turn on the light at the entrance.", null),
    P(J("玄関の鍵をかけます。", "げんかんの かぎを かけます。", "genkan no kagi o kakemasu."), J("玄関の鍵をかける。", "げんかんの かぎを かける。", "genkan no kagi o kakeru."), "Aku kunci pintu masuk.", "I lock the entrance.", null),
    P(J("玄関を掃きます。", "げんかんを はきます。", "genkan o hakimasu."), J("玄関を掃く。", "げんかんを はく。", "genkan o haku."), "Aku sapu pintu masuk.", "I sweep the entrance.", null)]),
  R("room_living", "living", "🛋️", J("リビング", "リビング", "ribingu"), "ruang tamu", "living room", [
    T(P(J("リビングでテレビを見ます。", "リビングで テレビを みます。", "ribingu de terebi o mimasu."), J("リビングでテレビを見る。", "リビングで テレビを みる。", "ribingu de terebi o miru."), "Aku nonton TV di ruang tamu.", "I watch TV in the living room.", "tv_on"), "tv"),
    P(J("リビングを掃除します。", "リビングを そうじします。", "ribingu o souji shimasu."), J("リビングを掃除する。", "リビングを そうじする。", "ribingu o souji suru."), "Aku bersihkan ruang tamu.", "I clean the living room.", null),
    P(J("リビングで家族と話します。", "リビングで かぞくと はなします。", "ribingu de kazoku to hanashimasu."), J("リビングで家族と話す。", "リビングで かぞくと はなす。", "ribingu de kazoku to hanasu."), "Aku ngobrol dengan keluarga di ruang tamu.", "I chat with my family in the living room.", null),
    P(J("リビングの電気を消します。", "リビングの でんきを けします。", "ribingu no denki o keshimasu."), J("リビングの電気を消す。", "リビングの でんきを けす。", "ribingu no denki o kesu."), "Aku matikan lampu ruang tamu.", "I turn off the living room light.", null)]),
  R("room_kitchen", "kitchen", "🍳", J("台所", "だいどころ", "daidokoro"), "dapur", "kitchen", [
    T(P(J("台所で夕ご飯を作ります。", "だいどころで ゆうごはんを つくります。", "daidokoro de yuugohan o tsukurimasu."), J("台所で夕ご飯を作る。", "だいどころで ゆうごはんを つくる。", "daidokoro de yuugohan o tsukuru."), "Aku masak makan malam di dapur.", "I make dinner in the kitchen.", "stove_on"), "stove"),
    P(J("台所を片付けます。", "だいどころを かたづけます。", "daidokoro o katazukemasu."), J("台所を片付ける。", "だいどころを かたづける。", "daidokoro o katazukeru."), "Aku beresin dapur.", "I tidy up the kitchen.", null),
    P(J("台所で食器を洗います。", "だいどころで しょっきを あらいます。", "daidokoro de shokki o araimasu."), J("台所で食器を洗う。", "だいどころで しょっきを あらう。", "daidokoro de shokki o arau."), "Aku cuci piring di dapur.", "I wash the dishes in the kitchen.", null),
    P(J("台所の電気を消します。", "だいどころの でんきを けします。", "daidokoro no denki o keshimasu."), J("台所の電気を消す。", "だいどころの でんきを けす。", "daidokoro no denki o kesu."), "Aku matikan lampu dapur.", "I turn off the kitchen light.", null)]),
  R("room_storage", "storage", "📦", J("物置", "ものおき", "monooki"), "gudang", "storage room", [
    P(J("物置に掃除機を入れます。", "ものおきに そうじきを いれます。", "monooki ni soujiki o iremasu."), J("物置に掃除機を入れる。", "ものおきに そうじきを いれる。", "monooki ni soujiki o ireru."), "Aku masukkan penyedot debu ke gudang.", "I put the vacuum cleaner in the storage room.", null),
    P(J("物置からはしごを出します。", "ものおきから はしごを だします。", "monooki kara hashigo o dashimasu."), J("物置からはしごを出す。", "ものおきから はしごを だす。", "monooki kara hashigo o dasu."), "Aku keluarin tangga lipat dari gudang.", "I take the ladder out of the storage room.", null),
    P(J("物置の中を整理します。", "ものおきの なかを せいりします。", "monooki no naka o seiri shimasu."), J("物置の中を整理する。", "ものおきの なかを せいりする。", "monooki no naka o seiri suru."), "Aku rapikan isi gudang.", "I organize the storage room.", null),
    P(J("物置のドアを閉めます。", "ものおきの ドアを しめます。", "monooki no doa o shimemasu."), J("物置のドアを閉める。", "ものおきの ドアを しめる。", "monooki no doa o shimeru."), "Aku tutup pintu gudang.", "I close the storage room door.", null)]),
  R("room_master_bedroom", "master_bedroom", "🛏️", J("寝室", "しんしつ", "shinshitsu"), "kamar tidur utama", "master bedroom", [
    T(P(J("寝室で寝ます。", "しんしつで ねます。", "shinshitsu de nemasu."), J("寝室で寝る。", "しんしつで ねる。", "shinshitsu de neru."), "Aku tidur di kamar tidur utama.", "I sleep in the master bedroom.", "sleep"), "bed"),
    P(J("寝室のカーテンを閉めます。", "しんしつの カーテンを しめます。", "shinshitsu no kaaten o shimemasu."), J("寝室のカーテンを閉める。", "しんしつの カーテンを しめる。", "shinshitsu no kaaten o shimeru."), "Aku tutup gorden kamar tidur utama.", "I close the master bedroom curtains.", null),
    P(J("寝室の電気を消します。", "しんしつの でんきを けします。", "shinshitsu no denki o keshimasu."), J("寝室の電気を消す。", "しんしつの でんきを けす。", "shinshitsu no denki o kesu."), "Aku matikan lampu kamar tidur utama.", "I turn off the master bedroom light.", null),
    P(J("寝室を掃除します。", "しんしつを そうじします。", "shinshitsu o souji shimasu."), J("寝室を掃除する。", "しんしつを そうじする。", "shinshitsu o souji suru."), "Aku bersihkan kamar tidur utama.", "I clean the master bedroom.", null)]),
  R("room_kids_room", "kids_room", "🧸", J("子ども部屋", "こどもべや", "kodomobeya"), "kamar anak", "kids' room", [
    T(P(J("子どもが子ども部屋で遊びます。", "こどもが こどもべやで あそびます。", "kodomo ga kodomobeya de asobimasu."), J("子どもが子ども部屋で遊ぶ。", "こどもが こどもべやで あそぶ。", "kodomo ga kodomobeya de asobu."), "Anak-anak main di kamar anak.", "The kids play in the kids' room.", "toys_hop"), "toys"),
    T(P(J("子ども部屋を片付けます。", "こどもべやを かたづけます。", "kodomobeya o katazukemasu."), J("子ども部屋を片付ける。", "こどもべやを かたづける。", "kodomobeya o katazukeru."), "Aku beresin kamar anak.", "I tidy up the kids' room.", "toys_tidy"), "toys"),
    P(J("子ども部屋で勉強します。", "こどもべやで べんきょうします。", "kodomobeya de benkyou shimasu."), J("子ども部屋で勉強する。", "こどもべやで べんきょうする。", "kodomobeya de benkyou suru."), "Aku belajar di kamar anak.", "I study in the kids' room.", null),
    P(J("子ども部屋の窓を開けます。", "こどもべやの まどを あけます。", "kodomobeya no mado o akemasu."), J("子ども部屋の窓を開ける。", "こどもべやの まどを あける。", "kodomobeya no mado o akeru."), "Aku buka jendela kamar anak.", "I open the kids' room window.", null)]),
  R("room_laundry", "laundry", "🫧", J("洗濯室", "せんたくしつ", "sentakushitsu"), "ruang cuci", "laundry room", [
    T(P(J("洗濯室で洗濯をします。", "せんたくしつで せんたくを します。", "sentakushitsu de sentaku o shimasu."), J("洗濯室で洗濯をする。", "せんたくしつで せんたくを する。", "sentakushitsu de sentaku o suru."), "Aku cuci baju di ruang cuci.", "I do the laundry in the laundry room.", "wash_clothes"), "washing_machine"),
    P(J("洗濯室で服をたたみます。", "せんたくしつで ふくを たたみます。", "sentakushitsu de fuku o tatamimasu."), J("洗濯室で服をたたむ。", "せんたくしつで ふくを たたむ。", "sentakushitsu de fuku o tatamu."), "Aku lipat baju di ruang cuci.", "I fold clothes in the laundry room.", null),
    P(J("洗濯室に洗濯かごを運びます。", "せんたくしつに せんたくかごを はこびます。", "sentakushitsu ni sentakukago o hakobimasu."), J("洗濯室に洗濯かごを運ぶ。", "せんたくしつに せんたくかごを はこぶ。", "sentakushitsu ni sentakukago o hakobu."), "Aku bawa keranjang cucian ke ruang cuci.", "I carry the laundry basket to the laundry room.", null),
    P(J("洗濯室を片付けます。", "せんたくしつを かたづけます。", "sentakushitsu o katazukemasu."), J("洗濯室を片付ける。", "せんたくしつを かたづける。", "sentakushitsu o katazukeru."), "Aku rapikan ruang cuci.", "I tidy up the laundry room.", null)]),
  R("room_balcony", "balcony", "🧺", J("ベランダ", "ベランダ", "beranda"), "balkon", "balcony", [
    T(P(J("ベランダで服を干します。", "ベランダで ふくを ほします。", "beranda de fuku o hoshimasu."), J("ベランダで服を干す。", "ベランダで ふくを ほす。", "beranda de fuku o hosu."), "Aku jemur baju di balkon.", "I hang clothes on the balcony.", "hang_clothes"), "clothesline"),
    P(J("ベランダに出ます。", "ベランダに でます。", "beranda ni demasu."), J("ベランダに出る。", "ベランダに でる。", "beranda ni deru."), "Aku keluar ke balkon.", "I step out onto the balcony.", null),
    P(J("ベランダで風にあたります。", "ベランダで かぜに あたります。", "beranda de kaze ni atarimasu."), J("ベランダで風にあたる。", "ベランダで かぜに あたる。", "beranda de kaze ni ataru."), "Aku cari angin di balkon.", "I get some fresh air on the balcony.", null),
    P(J("ベランダから洗濯物を取り込みます。", "ベランダから せんたくものを とりこみます。", "beranda kara sentakumono o torikomimasu."), J("ベランダから洗濯物を取り込む。", "ベランダから せんたくものを とりこむ。", "beranda kara sentakumono o torikomu."), "Aku angkat jemuran dari balkon.", "I bring the laundry in from the balcony.", null)]),
  R("room_altar_room", "altar_room", "🪷", J("仏間", "ぶつま", "butsuma"), "ruang altar", "altar room", [
    T(P(J("仏間で手を合わせます。", "ぶつまで てを あわせます。", "butsuma de te o awasemasu."), J("仏間で手を合わせる。", "ぶつまで てを あわせる。", "butsuma de te o awaseru."), "Aku berdoa di ruang altar.", "I pray in the altar room.", "pray"), "altar_table"),
    P(J("仏間を掃除します。", "ぶつまを そうじします。", "butsuma o souji shimasu."), J("仏間を掃除する。", "ぶつまを そうじする。", "butsuma o souji suru."), "Aku bersihkan ruang altar.", "I clean the altar room.", null),
    P(J("仏間にお供え物を置きます。", "ぶつまに おそなえものを おきます。", "butsuma ni osonaemono o okimasu."), J("仏間にお供え物を置く。", "ぶつまに おそなえものを おく。", "butsuma ni osonaemono o oku."), "Aku taruh sesajen di ruang altar.", "I place offerings in the altar room.", null),
    P(J("仏間の窓を開けて換気します。", "ぶつまの まどを あけて かんきします。", "butsuma no mado o akete kanki shimasu."), J("仏間の窓を開けて換気する。", "ぶつまの まどを あけて かんきする。", "butsuma no mado o akete kanki suru."), "Aku buka jendela untuk ganti udara ruang altar.", "I open the window to air out the altar room.", null)]),
  R("room_third_floor", "third_floor", "3️⃣", J("三階", "さんがい", "sangai"), "lantai tiga", "third floor", [
    T(P(J("階段で三階に上ります。", "かいだんで さんがいに のぼります。", "kaidan de sangai ni noborimasu."), J("階段で三階に上る。", "かいだんで さんがいに のぼる。", "kaidan de sangai ni noboru."), "Aku naik tangga ke lantai tiga.", "I walk up to the third floor.", "climb_stairs"), "stairs"),
    T(P(J("三階でギターを弾きます。", "さんがいで ギターを ひきます。", "sangai de gitaa o hikimasu."), J("三階でギターを弾く。", "さんがいで ギターを ひく。", "sangai de gitaa o hiku."), "Aku main gitar di lantai tiga.", "I play the guitar on the third floor.", "play_guitar"), "guitar"),
    P(J("三階で本を読みます。", "さんがいで ほんを よみます。", "sangai de hon o yomimasu."), J("三階で本を読む。", "さんがいで ほんを よむ。", "sangai de hon o yomu."), "Aku baca buku di lantai tiga.", "I read a book on the third floor.", null),
    P(J("三階から二階へ降ります。", "さんがいから にかいへ おります。", "sangai kara nikai e orimasu."), J("三階から二階へ降りる。", "さんがいから にかいへ おりる。", "sangai kara nikai e oriru."), "Aku turun dari lantai tiga ke lantai dua.", "I go down from the third floor to the second floor.", null)]),
  R("room_street", "street", "🛣️", J("通り", "とおり", "toori"), "jalan", "street", [
    T(P(J("家の前の通りに出ます。", "いえの まえの とおりに でます。", "ie no mae no toori ni demasu."), J("家の前の通りに出る。", "いえの まえの とおりに でる。", "ie no mae no toori ni deru."), "Aku keluar ke jalan depan rumah.", "I step out onto the street in front of the house.", "walk_sidewalk"), "sidewalk"),
    P(J("この通りは静かで歩きやすいです。", "この とおりは しずかで あるきやすいです。", "kono toori wa shizuka de arukiyasui desu."), J("この通りは静かで歩きやすい。", "この とおりは しずかで あるきやすい。", "kono toori wa shizuka de arukiyasui."), "Jalan ini tenang dan nyaman untuk jalan kaki.", "This street is quiet and easy to walk on.", null),
    T(P(J("通りを渡ってコンビニへ行きます。", "とおりを わたって コンビニへ いきます。", "toori o watatte konbini e ikimasu."), J("通りを渡ってコンビニへ行く。", "とおりを わたって コンビニへ いく。", "toori o watatte konbini e iku."), "Aku menyeberang jalan ke minimarket.", "I cross the street to the convenience store.", "cross_road"), "crosswalk"),
    P(J("夕方、通りを散歩して帰ります。", "ゆうがた、とおりを さんぽして かえります。", "yuugata, toori o sanpo shite kaerimasu."), J("夕方、通りを散歩して帰る。", "ゆうがた、とおりを さんぽして かえる。", "yuugata, toori o sanpo shite kaeru."), "Sore hari aku jalan santai di jalan lalu pulang.", "In the evening I stroll along the street and head home.", null)]),
  R("room_neighbors", "neighbors", "🏘️", J("近所", "きんじょ", "kinjo"), "lingkungan sekitar", "neighborhood", [
    T(P(J("朝、近所を少し散歩します。", "あさ、きんじょを すこし さんぽします。", "asa, kinjo o sukoshi sanpo shimasu."), J("朝、近所を少し散歩する。", "あさ、きんじょを すこし さんぽする。", "asa, kinjo o sukoshi sanpo suru."), "Pagi hari aku jalan-jalan sebentar di lingkungan sekitar.", "I take a short walk around the neighborhood in the morning.", "greet_left"), "left_neighbor"),
    T(P(J("近所の人と笑顔で挨拶します。", "きんじょの ひとと えがおで あいさつします。", "kinjo no hito to egao de aisatsu shimasu."), J("近所の人と笑顔で挨拶する。", "きんじょの ひとと えがおで あいさつする。", "kinjo no hito to egao de aisatsu suru."), "Aku menyapa orang-orang di lingkungan sekitar dengan senyum.", "I greet people in the neighborhood with a smile.", "greet_right"), "right_neighbor"),
    P(J("近所のみんなで助け合います。", "きんじょの みんなで たすけあいます。", "kinjo no minna de tasukeaimasu."), J("近所のみんなで助け合う。", "きんじょの みんなで たすけあう。", "kinjo no minna de tasukeau."), "Semua orang di lingkungan sekitar saling membantu.", "Everyone in the neighborhood helps each other out.", null),
    P(J("この近所は静かで住みやすいです。", "この きんじょは しずかで すみやすいです。", "kono kinjo wa shizuka de sumiyasui desu."), J("この近所は静かで住みやすい。", "この きんじょは しずかで すみやすい。", "kono kinjo wa shizuka de sumiyasui."), "Lingkungan sekitar ini tenang dan nyaman ditinggali.", "This neighborhood is quiet and comfortable to live in.", null)]),
];
export const OBJ = Object.fromEntries(OBJECTS.map((o) => [o.id, o]));
