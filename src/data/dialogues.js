// 情境對話：每個房間 2 段，A＝女聲、B＝男聲。objects 連到 3D 物品。
const J = (text, reading, romaji) => ({ text, reading, romaji });
const L = (who, ja, id, en) => ({ who, ja, id: { text: id }, en: { text: en } });
export const DIALOGUES = [
  { id: "garden_1", room: "garden", title: "庭院澆花", objects: ["flower", "watering_can", "tree"], lines: [
    L("A", J("きれいな花ですね。", "きれいな はなですね。", "kirei na hana desu ne."), "Bunganya cantik, ya.", "What pretty flowers!"),
    L("B", J("毎朝水をやります。", "まいあさ みずを やります。", "maiasa mizu o yarimasu."), "Aku siram setiap pagi.", "I water them every morning."),
    L("A", J("じょうろはどこですか。", "じょうろは どこですか。", "jouro wa doko desu ka."), "Penyiramnya di mana?", "Where's the watering can?"),
    L("B", J("木の下にありますよ。", "きの したに ありますよ。", "ki no shita ni arimasu yo."), "Ada di bawah pohon.", "It's under the tree.")] },
  { id: "garden_2", room: "garden", title: "騎腳踏車出門", objects: ["bicycle", "mailbox", "bench"], lines: [
    L("A", J("自転車で出かけますか。", "じてんしゃで でかけますか。", "jitensha de dekakemasu ka."), "Mau pergi naik sepeda?", "Are you going out on your bike?"),
    L("B", J("はい、駅まで行きます。", "はい、えきまで いきます。", "hai, eki made ikimasu."), "Iya, ke stasiun.", "Yeah, I'm going to the station."),
    L("A", J("ポストに手紙がありますよ。", "ポストに てがみが ありますよ。", "posuto ni tegami ga arimasu yo."), "Ada surat di kotak surat.", "There's a letter in the mailbox."),
    L("B", J("ありがとう。ベンチで読みます。", "ありがとう。ベンチで よみます。", "arigatou. benchi de yomimasu."), "Makasih. Aku baca di bangku.", "Thanks. I'll read it on the bench.")] },
  { id: "balcony_1", room: "balcony", title: "洗衣曬衣", objects: ["washing_machine", "clothesline", "clothes"], lines: [
    L("A", J("今日はいい天気ですね。", "きょうは いい てんきですね。", "kyou wa ii tenki desu ne."), "Hari ini cerah, ya.", "Nice weather today, isn't it?"),
    L("B", J("洗濯をしましょう。", "せんたくを しましょう。", "sentaku o shimashou."), "Ayo cuci baju.", "Let's do the laundry."),
    L("A", J("洗濯機はもう終わりました。", "せんたくきは もう おわりました。", "sentakuki wa mou owarimashita."), "Mesin cucinya sudah selesai.", "The washing machine's already done."),
    L("B", J("じゃあ、服を干します。", "じゃあ、ふくを ほします。", "jaa, fuku o hoshimasu."), "Oke, aku jemur bajunya.", "Okay, I'll hang the clothes out.")] },
  { id: "balcony_2", room: "balcony", title: "陽台喝茶", objects: ["slippers", "balcony_chair", "potted_plant"], lines: [
    L("A", J("スリッパを履いてください。", "スリッパを はいて ください。", "surippa o haite kudasai."), "Pakai sandalnya, ya.", "Please put on the slippers."),
    L("B", J("はい。ベランダは気持ちがいいですね。", "はい。ベランダは きもちが いいですね。", "hai. beranda wa kimochi ga ii desu ne."), "Oke. Balkonnya enak, ya.", "Sure. It's really nice out on the balcony."),
    L("A", J("椅子に座って、お茶を飲みましょう。", "いすに すわって、おちゃを のみましょう。", "isu ni suwatte, ocha o nomimashou."), "Ayo duduk dan minum teh.", "Let's sit down and have some tea."),
    L("B", J("この鉢植え、きれいですね。", "この はちうえ、きれいですね。", "kono hachiue, kirei desu ne."), "Tanaman pot ini cantik, ya.", "This potted plant is lovely.")] },
  { id: "third_1", room: "third_floor", title: "好熱開冷氣", objects: ["air_conditioner", "fan", "curtain"], lines: [
    L("A", J("暑いですね。", "あついですね。", "atsui desu ne."), "Panas, ya.", "It's hot, isn't it?"),
    L("B", J("エアコンをつけましょうか。", "エアコンを つけましょうか。", "eakon o tsukemashou ka."), "Mau aku nyalakan AC?", "Shall I turn on the AC?"),
    L("A", J("いいえ、扇風機でいいです。", "いいえ、せんぷうきで いいです。", "iie, senpuuki de ii desu."), "Nggak usah, kipas angin aja.", "No, the fan is fine."),
    L("B", J("じゃあ、カーテンも閉めますね。", "じゃあ、カーテンも しめますね。", "jaa, kaaten mo shimemasu ne."), "Oke, gordennya juga aku tutup.", "Okay, I'll close the curtains too.")] },
  { id: "third_2", room: "third_floor", title: "準備去旅行", objects: ["suitcase", "guitar", "stairs"], lines: [
    L("A", J("スーツケースはどこですか。", "スーツケースは どこですか。", "suutsukeesu wa doko desu ka."), "Kopernya di mana?", "Where's the suitcase?"),
    L("B", J("三階にありますよ。", "さんがいに ありますよ。", "sangai ni arimasu yo."), "Ada di lantai tiga.", "It's on the third floor."),
    L("A", J("ギターも持って行きますか。", "ギターも もって いきますか。", "gitaa mo motte ikimasu ka."), "Gitarnya dibawa juga?", "Are you taking the guitar too?"),
    L("B", J("はい、旅行で弾きたいです。", "はい、りょこうで ひきたいです。", "hai, ryokou de hikitai desu."), "Iya, aku mau main gitar waktu liburan.", "Yes, I want to play it on the trip.")] },
  { id: "entrance_1", room: "entrance", title: "回家打招呼", objects: ["door", "shoes", "shoe_rack"], lines: [
    L("A", J("ただいま。", "ただいま。", "tadaima."), "Aku pulang!", "I'm home!"),
    L("B", J("おかえりなさい。", "おかえりなさい。", "okaerinasai."), "Eh, sudah pulang!", "Welcome back!"),
    L("B", J("靴は靴箱に入れてください。", "くつは くつばこに いれて ください。", "kutsu wa kutsubako ni irete kudasai."), "Sepatunya taruh di rak sepatu, ya.", "Put your shoes in the shoe rack, please."),
    L("A", J("はい、わかりました。", "はい、わかりました。", "hai, wakarimashita."), "Oke, siap.", "Okay, got it.")] },
  { id: "entrance_2", room: "entrance", title: "出門前", objects: ["keys", "umbrella", "door"], lines: [
    L("A", J("いってきます。", "いってきます。", "ittekimasu."), "Aku berangkat dulu, ya.", "I'm heading out!"),
    L("B", J("鍵と傘を持ちましたか。", "かぎと かさを もちましたか。", "kagi to kasa o mochimashita ka."), "Kunci sama payung sudah dibawa?", "Have you got your keys and umbrella?"),
    L("A", J("あ、傘を忘れました。", "あ、かさを わすれました。", "a, kasa o wasuremashita."), "Aduh, payungnya lupa.", "Oh, I forgot my umbrella."),
    L("B", J("今日は雨ですよ。いってらっしゃい。", "きょうは あめですよ。いってらっしゃい。", "kyou wa ame desu yo. itterasshai."), "Hari ini hujan, lho. Hati-hati di jalan!", "It's going to rain today. Take care!")] },
  { id: "living_1", room: "living", title: "客廳休息", objects: ["sofa", "tv"], lines: [
    L("A", J("どうぞ、ソファに座ってください。", "どうぞ、ソファに すわって ください。", "douzo, sofa ni suwatte kudasai."), "Silakan duduk di sofa.", "Come in, have a seat on the sofa."),
    L("B", J("ありがとうございます。", "ありがとうございます。", "arigatou gozaimasu."), "Terima kasih.", "Thank you."),
    L("A", J("テレビを見ますか。", "テレビを みますか。", "terebi o mimasu ka."), "Mau nonton TV?", "Do you want to watch TV?"),
    L("B", J("はい、見たいです。", "はい、みたいです。", "hai, mitai desu."), "Iya, mau.", "Sure, I'd love to.")] },
  { id: "living_2", room: "living", title: "問時間與開燈", objects: ["clock", "lamp", "window"], lines: [
    L("A", J("今何時ですか。", "いま なんじですか。", "ima nanji desu ka."), "Sekarang jam berapa?", "What time is it now?"),
    L("B", J("六時半です。", "ろくじはんです。", "rokuji han desu."), "Jam setengah tujuh.", "It's six thirty."),
    L("A", J("ちょっと暗いですね。", "ちょっと くらいですね。", "chotto kurai desu ne."), "Agak gelap, ya.", "It's a bit dark in here."),
    L("B", J("電気をつけますね。", "でんきを つけますね。", "denki o tsukemasu ne."), "Aku nyalakan lampunya, ya.", "I'll turn on the light.")] },
  { id: "kitchen_1", room: "kitchen", title: "找吃的", objects: ["fridge", "apple"], lines: [
    L("A", J("おなかがすきました。", "おなかが すきました。", "onaka ga sukimashita."), "Aku lapar.", "I'm hungry."),
    L("B", J("何か食べますか。", "なにか たべますか。", "nanika tabemasu ka."), "Mau makan sesuatu?", "Want something to eat?"),
    L("A", J("冷蔵庫にりんごがありますか。", "れいぞうこに りんごが ありますか。", "reizouko ni ringo ga arimasu ka."), "Di kulkas ada apel?", "Are there any apples in the fridge?"),
    L("B", J("はい、ありますよ。どうぞ。", "はい、ありますよ。どうぞ。", "hai, arimasu yo. douzo."), "Ada, kok. Silakan.", "Yes, there are. Help yourself!")] },
  { id: "kitchen_2", room: "kitchen", title: "喝水與做菜", objects: ["cup", "pot", "stove"], lines: [
    L("A", J("すみません、水を一杯ください。", "すみません、みずを いっぱい ください。", "sumimasen, mizu o ippai kudasai."), "Permisi, minta segelas air.", "Excuse me, could I have a glass of water?"),
    L("B", J("はい、どうぞ。コップはこれです。", "はい、どうぞ。コップは これです。", "hai, douzo. koppu wa kore desu."), "Ini, silakan. Gelasnya yang ini.", "Here you go. Here's a cup."),
    L("A", J("晩ごはんは何ですか。", "ばんごはんは なんですか。", "bangohan wa nan desu ka."), "Makan malamnya apa?", "What's for dinner?"),
    L("B", J("カレーです。鍋はコンロの上ですよ。", "カレーです。なべは コンロの うえですよ。", "karee desu. nabe wa konro no ue desu yo."), "Kari. Pancinya di atas kompor.", "Curry. The pot's on the stove.")] },
  { id: "bedroom_1", room: "master_bedroom", title: "讀書用電腦", objects: ["desk", "book", "computer"], lines: [
    L("A", J("机で本を読んでいますか。", "つくえで ほんを よんで いますか。", "tsukue de hon o yonde imasu ka."), "Kamu lagi baca buku di meja?", "Are you reading at your desk?"),
    L("B", J("いいえ、パソコンを使っています。", "いいえ、パソコンを つかって います。", "iie, pasokon o tsukatte imasu."), "Nggak, aku lagi pakai komputer.", "No, I'm using the computer."),
    L("A", J("宿題ですか。", "しゅくだいですか。", "shukudai desu ka."), "Lagi ngerjain PR?", "Is it homework?"),
    L("B", J("はい、明日までです。", "はい、あしたまでです。", "hai, ashita made desu."), "Iya, harus selesai besok.", "Yeah, it's due tomorrow.")] },
  { id: "bedroom_2", room: "master_bedroom", title: "準備睡覺", objects: ["bed", "pillow"], lines: [
    L("A", J("もう十一時ですよ。", "もう じゅういちじですよ。", "mou juuichiji desu yo."), "Sudah jam sebelas, lho.", "It's already eleven."),
    L("B", J("そうですね。もう寝ます。", "そうですね。もう ねます。", "sou desu ne. mou nemasu."), "Iya, aku tidur sekarang.", "You're right. I'm going to bed."),
    L("A", J("枕はベッドの上にありますよ。", "まくらは ベッドの うえに ありますよ。", "makura wa beddo no ue ni arimasu yo."), "Bantalnya ada di atas tempat tidur.", "Your pillow's on the bed."),
    L("B", J("ありがとう。おやすみなさい。", "ありがとう。おやすみなさい。", "arigatou. oyasuminasai."), "Makasih. Selamat tidur.", "Thanks. Good night!")] },
  { id: "bathroom_1", room: "bathroom", title: "問廁所位置", objects: ["toilet", "washbasin", "towel"], lines: [
    L("A", J("すみません、トイレはどこですか。", "すみません、トイレは どこですか。", "sumimasen, toire wa doko desu ka."), "Permisi, toiletnya di mana?", "Excuse me, where's the bathroom?"),
    L("B", J("あそこです。", "あそこです。", "asoko desu."), "Di sana.", "It's over there."),
    L("A", J("ありがとうございます。", "ありがとうございます。", "arigatou gozaimasu."), "Terima kasih.", "Thank you."),
    L("B", J("タオルは洗面台の上にありますよ。", "タオルは せんめんだいの うえに ありますよ。", "taoru wa senmendai no ue ni arimasu yo."), "Handuknya ada di atas wastafel.", "There's a towel by the washbasin.")] },
  { id: "bathroom_2", room: "bathroom", title: "刷牙洗澡", objects: ["toothbrush", "shower", "washbasin"], lines: [
    L("A", J("今から歯を磨いて、シャワーを浴びます。", "いまから はを みがいて、シャワーを あびます。", "ima kara ha o migaite, shawaa o abimasu."), "Aku mau sikat gigi terus mandi.", "I'm going to brush my teeth and take a shower."),
    L("B", J("わかりました。", "わかりました。", "wakarimashita."), "Oke.", "Okay."),
    L("A", J("私の歯ブラシはどこですか。", "わたしの はブラシは どこですか。", "watashi no haburashi wa doko desu ka."), "Sikat gigiku di mana?", "Where's my toothbrush?"),
    L("B", J("洗面台の上のコップの中です。", "せんめんだいの うえの コップの なかです。", "senmendai no ue no koppu no naka desu."), "Di dalam gelas di atas wastafel.", "It's in the cup on the washbasin.")] },
  { id: "parking_1", room: "parking", title: "停車入庫", objects: ["car","garage_gate","tire"], lines: [
    L("A", J("ガレージを開けてください。", "ガレージを あけて ください。", "gareeji o akete kudasai."), "Tolong buka garasi.", "Please open the garage gate."),
    L("B", J("はい、今開けます。", "はい、いま あけます。", "hai, ima akemasu."), "Oke, aku buka sekarang.", "Sure, opening it now."),
    L("A", J("車をここに止めますね。", "くるまを ここに とめますね。", "kuruma o koko ni tomemasu ne."), "Aku parkir mobil di sini, ya.", "I'll park the car here."),
    L("B", J("タイヤに気をつけてください。", "タイヤに きを つけて ください。", "taiya ni ki o tsukete kudasai."), "Hati-hati dengan bannya.", "Watch the tires.")] },
  { id: "parking_2", room: "parking", title: "騎機車出門", objects: ["scooter","helmet"], lines: [
    L("A", J("バイクで行きますか。", "バイクで いきますか。", "baiku de ikimasu ka."), "Mau naik motor?", "Are you going by scooter?"),
    L("B", J("はい、会社まで行きます。", "はい、かいしゃまで いきます。", "hai, kaisha made ikimasu."), "Iya, ke kantor.", "Yes, I'm going to work."),
    L("A", J("ヘルメットをかぶってくださいね。", "ヘルメットを かぶって くださいね。", "herumetto o kabutte kudasai ne."), "Pakai helm, ya.", "Please wear your helmet."),
    L("B", J("はい、もうかぶりました。", "はい、もう かぶりました。", "hai, mou kaburimashita."), "Iya, sudah pakai.", "Yes, I already have it on.")] },
  { id: "storage_1", room: "storage", title: "大掃除", objects: ["vacuum","broom","cardboard_box"], lines: [
    L("A", J("今日は大掃除をしましょう。", "きょうは おおそうじを しましょう。", "kyou wa oosouji o shimashou."), "Hari ini kita bersih-bersih besar, yuk.", "Let's do a big cleanup today."),
    L("B", J("掃除機はどこですか。", "そうじきは どこですか。", "soujiki wa doko desu ka."), "Penyedot debunya di mana?", "Where's the vacuum?"),
    L("A", J("物置にありますよ。", "ものおきに ありますよ。", "monooki ni arimasu yo."), "Ada di gudang.", "It's in the storage room."),
    L("B", J("じゃあ、ほうきも持ってきます。", "じゃあ、ほうきも もって きます。", "jaa, houki mo motte kimasu."), "Kalau begitu, aku bawa sapu juga.", "Then I'll bring the broom too.")] },
  { id: "storage_2", room: "storage", title: "修理電燈", objects: ["toolbox","ladder"], lines: [
    L("A", J("電気がつきません。", "でんきが つきません。", "denki ga tsukimasen."), "Lampunya tidak menyala.", "The light won't turn on."),
    L("B", J("はしごを持ってきますね。", "はしごを もって きますね。", "hashigo o motte kimasu ne."), "Aku ambil tangga lipat, ya.", "I'll get the ladder."),
    L("A", J("工具箱もお願いします。", "こうぐばこも おねがいします。", "kougubako mo onegai shimasu."), "Kotak perkakasnya juga, ya.", "The toolbox too, please."),
    L("B", J("はい、すぐ直しますよ。", "はい、すぐ なおしますよ。", "hai, sugu naoshimasu yo."), "Oke, aku perbaiki sekarang.", "Okay, I'll fix it right away.")] },
  { id: "elevator_1", room: "elevator", title: "搭電梯上三樓", objects: ["elevator_button","elevator_car"], lines: [
    L("A", J("エレベーターで上がりましょう。", "エレベーターで あがりましょう。", "erebeetaa de agarimashou."), "Ayo naik lift.", "Let's take the elevator up."),
    L("B", J("何階ですか。", "なんがいですか。", "nangai desu ka."), "Lantai berapa?", "Which floor?"),
    L("A", J("三階をお願いします。", "さんがいを おねがいします。", "sangai o onegai shimasu."), "Lantai tiga, ya.", "Third floor, please."),
    L("B", J("はい、ボタンを押しました。", "はい、ボタンを おしました。", "hai, botan o oshimashita."), "Oke, sudah aku tekan.", "Okay, I pressed the button.")] },
  { id: "kids_1", room: "kids_room", title: "整理玩具", objects: ["toys","plush_toy","bunk_bed"], lines: [
    L("A", J("おもちゃを片付けてね。", "おもちゃを かたづけてね。", "omocha o katazukete ne."), "Beresin mainannya, ya.", "Put your toys away, okay?"),
    L("B", J("はーい。くまはどこに置きますか。", "はーい。くまは どこに おきますか。", "haai. kuma wa doko ni okimasu ka."), "Iya. Bonekanya taruh di mana?", "Okay! Where should I put the bear?"),
    L("A", J("ベッドの上に置いてください。", "ベッドの うえに おいて ください。", "beddo no ue ni oite kudasai."), "Taruh di atas tempat tidur.", "Put it on the bed."),
    L("B", J("上のベッドで一緒に寝ます。", "うえの ベッドで いっしょに ねます。", "ue no beddo de issho ni nemasu."), "Aku tidur bareng dia di kasur atas.", "I'll sleep with it on the top bunk.")] },
  { id: "kids_2", room: "kids_room", title: "準備上學", objects: ["backpack","globe"], lines: [
    L("A", J("明日の準備はできましたか。", "あしたの じゅんびは できましたか。", "ashita no junbi wa dekimashita ka."), "Sudah siap untuk besok?", "Are you ready for tomorrow?"),
    L("B", J("はい、かばんに教科書を入れました。", "はい、かばんに きょうかしょを いれました。", "hai, kaban ni kyoukasho o iremashita."), "Sudah, buku pelajaran sudah di tas.", "Yes, I put my textbooks in my bag."),
    L("A", J("宿題は何ですか。", "しゅくだいは なんですか。", "shukudai wa nan desu ka."), "PR-nya apa?", "What's your homework?"),
    L("B", J("地球儀で国を調べます。", "ちきゅうぎで くにを しらべます。", "chikyuugi de kuni o shirabemasu."), "Aku cari negara di bola dunia.", "I'm looking up countries on the globe.")] },
  { id: "laundry_1", room: "laundry", title: "洗衣服", objects: ["washing_machine","detergent","laundry_basket"], lines: [
    L("A", J("洗濯をお願いできますか。", "せんたくを おねがい できますか。", "sentaku o onegai dekimasu ka."), "Bisa tolong cuci baju?", "Could you do the laundry?"),
    L("B", J("いいですよ。洗剤はどこですか。", "いいですよ。せんざいは どこですか。", "ii desu yo. senzai wa doko desu ka."), "Boleh. Deterjennya di mana?", "Sure. Where's the detergent?"),
    L("A", J("洗濯機の上にあります。", "せんたくきの うえに あります。", "sentakuki no ue ni arimasu."), "Ada di atas mesin cuci.", "It's on top of the washing machine."),
    L("B", J("かごの服を全部洗いますね。", "かごの ふくを ぜんぶ あらいますね。", "kago no fuku o zenbu araimasu ne."), "Semua baju di keranjang aku cuci, ya.", "I'll wash everything in the basket.")] },
  { id: "laundry_2", room: "laundry", title: "烘衣和燙衣", objects: ["dryer","iron"], lines: [
    L("A", J("雨ですね。服が乾きません。", "あめですね。ふくが かわきません。", "ame desu ne. fuku ga kawakimasen."), "Hujan, ya. Bajunya tidak kering.", "It's raining. The clothes won't dry."),
    L("B", J("乾燥機を使いましょう。", "かんそうきを つかいましょう。", "kansouki o tsukaimashou."), "Pakai mesin pengering saja.", "Let's use the dryer."),
    L("A", J("シャツにアイロンもかけます。", "シャツに アイロンも かけます。", "shatsu ni airon mo kakemasu."), "Kemejanya juga aku setrika.", "I'll iron the shirts too."),
    L("B", J("熱いから気をつけてね。", "あついから きを つけてね。", "atsui kara ki o tsukete ne."), "Panas, hati-hati, ya.", "It's hot, so be careful.")] },
  { id: "altar_1", room: "altar_room", title: "早上上香", objects: ["incense","incense_burner","altar_table"], lines: [
    L("A", J("毎朝お線香をあげます。", "まいあさ おせんこうを あげます。", "maiasa osenkou o agemasu."), "Setiap pagi aku menyalakan dupa.", "I offer incense every morning."),
    L("B", J("いいにおいですね。", "いい においですね。", "ii nioi desu ne."), "Wanginya enak, ya.", "It smells nice."),
    L("A", J("一緒に手を合わせましょう。", "いっしょに てを あわせましょう。", "issho ni te o awasemashou."), "Ayo berdoa bersama.", "Let's pray together."),
    L("B", J("はい、家族の健康をお願いします。", "はい、かぞくの けんこうを おねがいします。", "hai, kazoku no kenkou o onegai shimasu."), "Iya, semoga keluarga sehat.", "Yes, I'll pray for my family's health.")] },
  { id: "altar_2", room: "altar_room", title: "拜拜供水果", objects: ["offering_fruit","candle"], lines: [
    L("A", J("果物を買ってきました。", "くだものを かって きました。", "kudamono o katte kimashita."), "Aku sudah beli buah.", "I bought some fruit."),
    L("B", J("じゃあ、お供えしましょう。", "じゃあ、おそなえ しましょう。", "jaa, osonae shimashou."), "Kalau begitu, kita persembahkan.", "Then let's offer it."),
    L("A", J("ろうそくもつけますか。", "ろうそくも つけますか。", "rousoku mo tsukemasu ka."), "Lilinnya juga dinyalakan?", "Should I light the candles too?"),
    L("B", J("はい、火に気をつけてください。", "はい、ひに きを つけて ください。", "hai, hi ni ki o tsukete kudasai."), "Iya, hati-hati dengan apinya.", "Yes, please be careful with the flame.")] },
  { id: "basement_1", room: "basement", title: "地下室好潮濕", objects: ["dehumidifier", "flashlight", "water_heater"], lines: [
    L("A", J("地下室は暗いですね。", "ちかしつは くらいですね。", "chikashitsu wa kurai desu ne."), "Ruang bawah tanah gelap, ya.", "The basement is dark."),
    L("B", J("懐中電灯をどうぞ。", "かいちゅうでんとうを どうぞ。", "kaichuu dentou o douzo."), "Ini senternya.", "Here's a flashlight."),
    L("A", J("ちょっと湿気が多いですね。", "ちょっと しっけが おおいですね。", "chotto shikke ga ooi desu ne."), "Agak lembap, ya.", "It's a bit humid."),
    L("B", J("除湿機をつけましょう。", "じょしつきを つけましょう。", "joshitsuki o tsukemashou."), "Ayo nyalakan alat pengering udara.", "Let's turn on the dehumidifier.")] },
  { id: "basement_2", room: "basement", title: "運動完看電影", objects: ["treadmill", "projector", "freezer"], lines: [
    L("A", J("三十分走りました。", "さんじゅっぷん はしりました。", "sanjuppun hashirimashita."), "Aku sudah lari tiga puluh menit.", "I ran for thirty minutes."),
    L("B", J("すごいですね。映画を見ませんか。", "すごいですね。えいがを みませんか。", "sugoi desu ne. eiga o mimasen ka."), "Hebat. Mau nonton film?", "Great job! Want to watch a movie?"),
    L("A", J("いいですね。アイスもありますか。", "いいですね。アイスも ありますか。", "ii desu ne. aisu mo arimasu ka."), "Boleh. Ada es krim juga?", "Sounds good. Is there ice cream too?"),
    L("B", J("冷凍庫にありますよ。", "れいとうこに ありますよ。", "reitouko ni arimasu yo."), "Ada di freezer.", "There's some in the freezer.")] },
  { id: "neighbors_1", room: "neighbors", title: "跟左鄰居打招呼送伴手禮", objects: ["left_neighbor","across_neighbor","neighbor_dog"], lines: [
    L("A", J("おはようございます。今日もいい天気ですね。", "おはようございます。きょうも いい てんきですね。", "ohayou gozaimasu. kyou mo ii tenki desu ne."), "Selamat pagi. Hari ini cuacanya cerah lagi, ya.", "Good morning! Nice weather again today, isn't it?"),
    L("B", J("おはようございます。お出かけですか。", "おはようございます。おでかけですか。", "ohayou gozaimasu. odekake desu ka."), "Selamat pagi. Mau pergi keluar?", "Good morning! Are you heading out?"),
    L("A", J("はい、その前に旅行のお土産をどうぞ。", "はい、その まえに りょこうの おみやげを どうぞ。", "hai, sono mae ni ryokou no omiyage o douzo."), "Iya, sebelum itu ini ada oleh-oleh dari perjalanan.", "Yes, but first here's a souvenir from our trip."),
    L("B", J("わあ、ありがとうございます。犬も喜んでいますよ。", "わあ、ありがとうございます。いぬも よろこんでいますよ。", "waa, arigatou gozaimasu. inu mo yorokonde imasu yo."), "Wah, terima kasih banyak. Anjingku juga senang, tuh.", "Oh, thank you so much! Even the dog is happy!"),
    L("A", J("可愛いですね。またあとでお話ししましょう。", "かわいいですね。また あとで おはなししましょう。", "kawaii desu ne. mata ato de ohanashi shimashou."), "Lucu banget. Nanti kita ngobrol lagi, ya.", "So cute! Let's chat again later.")] },
  { id: "neighbors_2", room: "neighbors", title: "請右鄰居代收包裹＆提醒下雨", objects: ["right_neighbor","delivery_van","trash_station"], lines: [
    L("A", J("すみません、今日宅配便が来るのですが、預かってもらえますか。", "すみません、きょう たくはいびんが くるのですが、あずかって もらえますか。", "sumimasen, kyou takuhaibin ga kuru no desu ga, azukatte moraemasu ka."), "Maaf, hari ini ada paket datang, boleh titip di rumah kamu?", "Excuse me, a delivery is coming today—could you hold it for me?"),
    L("B", J("いいですよ。夜になったら取りに来てくださいね。", "いいですよ。よるに なったら とりに きてくださいね。", "ii desu yo. yoru ni nattara tori ni kite kudasai ne."), "Boleh kok. Nanti malam ambil saja ke sini, ya.", "Of course! Just come pick it up tonight."),
    L("A", J("助かります！あ、空が暗いですね。雨が降りそうです。", "たすかります！あ、そらが くらいですね。あめが ふりそうです。", "tasukarimasu! a, sora ga kurai desu ne. ame ga furisou desu."), "Terbantu banget! Eh, langitnya gelap. Sepertinya mau hujan.", "That's a huge help! Oh, the sky looks dark—it might rain."),
    L("B", J("本当だ！ベランダの洗濯物を取り込みますね。", "ほんとうだ！ベランダの せんたくものを とりこみますね。", "hontou da! beranda no sentakumono o torikomimasu ne."), "Beneran! Aku angkat jemuran di balkon dulu, ya.", "You're right! I'll bring the laundry in from the balcony."),
    L("A", J("ありがとうございます。よろしくお願いします。", "ありがとうございます。よろしく おねがいします。", "arigatou gozaimasu. yoroshiku onegaishimasu."), "Terima kasih banyak. Titip ya.", "Thank you so much! I really appreciate it.")] },
  { id: "street_1", room: "street", title: "在十字路口問路去超商與公車站", objects: ["intersection","traffic_light","crosswalk","convenience_store","bus_stop"], lines: [
    L("A", J("すみません、近くにコンビニはありますか。", "すみません、ちかくに コンビニは ありますか。", "sumimasen, chikaku ni konbini wa arimasu ka."), "Permisi, apakah ada minimarket di dekat sini?", "Excuse me, is there a convenience store nearby?"),
    L("B", J("はい、この道をまっすぐ行って、次の交差点の向かい側です。", "はい、この みちを まっすぐ いって、つぎの こうさてんの むかいがわです。", "hai, kono michi o massugu itte, tsugi no kousaten no mukaigawa desu."), "Ada, jalan lurus saja di jalan ini, lalu di seberang persimpangan berikutnya.", "Yes—go straight down this street, and it's across the next intersection."),
    L("A", J("横断歩道を渡るんですね。バス停はどこですか。", "おうだんほどうを わたるんですね。バスていは どこですか。", "oudanhodou o wataru n desu ne. basutei wa doko desu ka."), "Berarti menyeberang zebra cross, ya. Kalau halte bus di mana?", "So I cross at the crosswalk. Where is the bus stop?"),
    L("B", J("バス停はこの歩道を左へ少し行ったところです。", "バスていは この ほどうを ひだりへ すこし いった ところです。", "basutei wa kono hodou o hidari e sukoshi itta tokoro desu."), "Halte bus tinggal jalan sedikit ke kiri di trotoar ini.", "The bus stop is just a short walk to the left along this sidewalk.")] },
  { id: "town_1", room: "town", title: "在超市買飲料零食並結帳", objects: ["supermarket","park","bank_atm"], lines: [
    L("A", J("いらっしゃいませ。ローソンへようこそ。", "いらっしゃいませ。ろーそんへ ようこそ。", "irasshaimase. rooson e youkoso."), "Selamat datang di Indomaret.", "Welcome to the supermarket."),
    L("B", J("このお茶とおにぎりを一つずつください。", "この おちゃと おにぎりを ひとつずつ ください。", "kono ocha to onigiri o hitotsuzutsu kudasai."), "Aku mau teh ini dan satu roti, ya.", "I'd like this tea and one snack, please."),
    L("A", J("袋はご入用ですか。カードも使えますよ。", "ふくろは ごいりようですか。かーども つかえますよ。", "fukuro wa goiriyou desu ka. kaado mo tsukaemasu yo."), "Perlu kantong belanja? Bisa bayar pakai kartu juga.", "Would you like a bag? We also take cards."),
    L("B", J("はい、一枚お願いします。カードで払います。", "はい、いちまい おねがいします。かーどで はらいます。", "hai, ichimai onegai shimasu. kaado de haraimasu."), "Iya, satu kantong ya. Aku bayar pakai kartu.", "Yes, one bag please. I'll pay by card.")] },
  { id: "town_2", room: "town", title: "在咖啡廳點餐＆順路買麵包", objects: ["cafe","bakery"], lines: [
    L("A", J("こんにちは。カフェで少し休んでいきますか。", "こんにちは。かふぇで すこし やすんで いきますか。", "konnichiwa. kafe de sukoshi yasunde ikimasu ka."), "Halo, mau istirahat sebentar di kafe?", "Hello! Would you like to rest for a bit at the cafe?"),
    L("B", J("はい、アイスコーヒーを一つお願いします。", "はい、あいすこーひーを ひとつ おねがいします。", "hai, aisu koohii o hitotsu onegai shimasu."), "Iya, aku pesan satu es kopi, ya.", "Yes, one iced coffee, please."),
    L("A", J("お待たせしました。隣のパン屋のパンもおいしいですよ。", "おまたせしました。となりの ぱんやの ぱんも おいしいですよ。", "omatase shimashita. tonari no panya no pan mo oishii desu yo."), "Ini pesanannya. Roti di toko roti sebelah juga enak, lho.", "Here you go. The bread at the bakery next door is great too!"),
    L("B", J("ありがとう。帰りにパン屋へ寄って買います。", "ありがとう。かえりに ぱんやへ よって かいます。", "arigatou. kaeri ni panya e yotte kaimasu."), "Makasih! Nanti pulangnya aku mampir beli di toko roti.", "Thanks! I'll stop by the bakery on my way home.")] },
  { id: "town_3", room: "town", title: "看完診領藥後去車站搭車", objects: ["clinic","pharmacy","station","post_office"], lines: [
    L("A", J("病院の診察は終わりましたか。体調はどうですか。", "びょういんの しんさつは おわりましたか。たいちょうは どうですか。", "byouin no shinsatsu wa owarimashita ka. taichou wa dou desu ka."), "Sudah selesai periksa di klinik? Badan kamu gimana?", "Did you finish your checkup at the clinic? How are you feeling?"),
    L("B", J("はい、処方箋をもらったので隣の薬局へ行きます。", "はい、しょほうせんを もらったので となりの やっきょくへ いきます。", "hai, shohousen o moratta node tonari no yakkyoku e ikimasu."), "Sudah, aku dapat resep jadi mau ke apotek sebelah.", "Yes, I got a prescription so I'm heading to the pharmacy next door."),
    L("A", J("薬を受け取ったら、駅から電車で帰りますか。", "くすりを うけとったら、えきから でんしゃで かえりますか。", "kusuri o uketottara, eki kara densha de kaerimasu ka."), "Habis ambil obat, kamu pulang naik kereta dari stasiun?", "After you pick up your medicine, are you taking the train from the station?"),
    L("B", J("ええ、郵便局にも少し寄ってから駅へ行きます。", "ええ、ゆうびんきょくにも すこし よってから えきへ いきます。", "ee, yuubinkyoku ni mo sukoshi yotte kara eki e ikimasu."), "Iya, aku mampir sebentar ke kantor pos dulu baru ke stasiun.", "Yes, I'll stop by the post office briefly and then head to the station.")] },
  // ===== 🍜 餐廳 =====
  { id: "rest_entrance_1", room: "rest_entrance", title: "到餐廳候位入座", objects: ["waiting_list", "waiting_bench", "hand_sanitizer"], lines: [
    L("A", J("いらっしゃいませ。何名様ですか。", "いらっしゃいませ。なんめいさまですか。", "irasshaimase. nanmeisama desu ka."), "Selamat datang. Berapa orang?", "Welcome! How many people?"),
    L("B", J("二人です。今、入れますか。", "ふたりです。いま、はいれますか。", "futari desu. ima, hairemasu ka."), "Dua orang. Sekarang bisa masuk?", "Two. Can we get a table now?"),
    L("A", J("少し待ちますので、ウェイティングリストに名前を書いてください。", "すこし まちますので、うぇいてぃんぐりすとに なまえを かいて ください。", "sukoshi machimasu node, ueitingu risuto ni namae o kaite kudasai."), "Agak tunggu sebentar, tolong tulis nama di daftar tunggu.", "There's a short wait, so please write your name on the waiting list."),
    L("B", J("はい。待合ベンチに座って待ちます。", "はい。まちあいベンチに すわって まちます。", "hai. machiai benchi ni suwatte machimasu."), "Baik. Aku duduk di bangku tunggu sambil menunggu.", "Sure. We'll sit on the waiting bench and wait.")] },
  { id: "rest_dining_1", room: "rest_dining", title: "看菜單用平板點餐", objects: ["rest_menu", "order_tablet", "water_glass"], lines: [
    L("A", J("メニューを見ましょう。何にしますか。", "メニューを みましょう。なにに しますか。", "menyuu o mimashou. nani ni shimasu ka."), "Ayo lihat menu. Kamu mau pesan apa?", "Let's look at the menu. What would you like?"),
    L("B", J("ラーメンと餃子にします。注文タブレットで頼みましょう。", "ラーメンと ぎょうざに します。ちゅうもんタブレットで たのみましょう。", "raamen to gyouza ni shimasu. chuumon taburetto de tanomimashou."), "Aku mau ramen dan gyoza. Ayo pesan pakai tablet pesanan.", "I'll have ramen and gyoza. Let's order on the order tablet."),
    L("A", J("いいですね。飲み物はどうしますか。", "いいですね。のみものは どう しますか。", "ii desu ne. nomimono wa dou shimasu ka."), "Boleh. Kalau minumannya gimana?", "Sounds good. What about drinks?"),
    L("B", J("コップの水でいいです。じゃあ、注文を送りますね。", "コップの みずで いいです。じゃあ、ちゅうもんを おくりますね。", "koppu no mizu de ii desu. jaa, chuumon o okurimasu ne."), "Air di gelas saja cukup. Kalau begitu, aku kirim pesanannya, ya.", "Water in a glass is fine. Okay, I'll send the order.")] },
  { id: "rest_food_1", room: "rest_food", title: "用餐、續水與調味", objects: ["ramen_bowl", "soup_spoon", "side_dish", "takeout_box"], lines: [
    L("A", J("ラーメン、おいしそうですね。れんげでスープを飲んでみます。", "ラーメン、おいしそうですね。れんげで スープを のんで みます。", "raamen, oishisou desu ne. renge de suupu o nonde mimasu."), "Ramennya kelihatan enak, ya. Aku coba minum kuahnya pakai sendok bebek.", "The ramen looks delicious. I'll try the soup with the soup spoon."),
    L("B", J("本当においしいです。小皿の餃子も食べてください。", "ほんとうに おいしいです。こざらの ぎょうざも たべて ください。", "hontou ni oishii desu. kozara no gyouza mo tabete kudasai."), "Benar-benar enak. Coba juga gyoza di piring kecil.", "It's really good. Please try the gyoza on the small plate, too."),
    L("A", J("すみません、お水をもう一杯いただけますか。", "すみません、おみずを もう いっぱい いただけますか。", "sumimasen, omizu o mou ippai itadakemasu ka."), "Permisi, boleh minta air satu gelas lagi?", "Excuse me, could I have another glass of water?"),
    L("B", J("ラーメンが残ったので、持ち帰り用の箱に入れてもらいましょう。", "ラーメンが のこったので、もちかえりようの はこに いれて もらいましょう。", "raamen ga nokotta node, mochikaeriyou no hako ni irete moraimashou."), "Ramennya masih sisa, jadi ayo minta dimasukkan ke kotak bawa pulang.", "We have some ramen left, so let's ask for a takeout box.")] },
  { id: "rest_counter_1", room: "rest_counter", title: "坐吧台和店員聊天", objects: ["bar_stool", "open_kitchen", "hot_towel", "water_pitcher"], lines: [
    L("A", J("カウンターの椅子、空いていますか。", "カウンターの いす、あいて いますか。", "kauntaa no isu, aite imasu ka."), "Kursi bar ini kosong?", "Is this bar stool free?"),
    L("B", J("はい、どうぞ。おしぼりをどうぞ。", "はい、どうぞ。おしぼりを どうぞ。", "hai, douzo. oshibori o douzo."), "Iya, silakan. Ini handuk hangatnya.", "Yes, go ahead. Here's a hot towel."),
    L("A", J("ありがとうございます。厨房でラーメンを作るのを見るのが好きです。", "ありがとうございます。ちゅうぼうで ラーメンを つくるのを みるのが すきです。", "arigatou gozaimasu. chuubou de raamen o tsukuru no o miru no ga suki desu."), "Terima kasih. Aku suka lihat koki bikin ramen di dapur.", "Thank you. I like watching the ramen being made in the kitchen."),
    L("B", J("水はカウンターの水差しからご自由にどうぞ。", "みずは カウンターの みずさしから ごじゆうに どうぞ。", "mizu wa kauntaa no mizusashi kara gojiyuu ni douzo."), "Air silakan ambil sendiri dari teko air di konter.", "Please help yourself to water from the pitcher on the counter.")] },
  { id: "rest_checkout_1", room: "rest_checkout", title: "結帳、刷卡、外帶與洗手間", objects: ["bill_folder", "rest_cash_register", "card_terminal", "rest_receipt", "restroom_sink"], lines: [
    L("A", J("すみません、お会計をお願いします。伝票入れを持ってきました。", "すみません、おかいけいを おねがいします。でんぴょういれを もって きました。", "sumimasen, okaikei o onegai shimasu. denpyou ire o motte kimashita."), "Permisi, aku mau bayar. Aku bawa map tagihannya.", "Excuse me, I'd like to pay. I brought the bill folder."),
    L("B", J("ありがとうございます。千二百八十円です。カードで払いますか。", "ありがとうございます。せんにひゃくはちじゅうえんです。カードで はらいますか。", "arigatou gozaimasu. sennihyakuhachijuu en desu. kaado de haraimasu ka."), "Terima kasih. Totalnya seribu dua ratus delapan puluh yen. Mau bayar pakai kartu?", "Thank you. That's 1,280 yen. Would you like to pay by card?"),
    L("A", J("はい、カード端末で払います。レシートもください。トイレはどこですか。", "はい、カードたんまつで はらいます。レシートも ください。トイレは どこですか。", "hai, kaado tanmatsu de haraimasu. reshiito mo kudasai. toire wa doko desu ka."), "Iya, aku bayar pakai mesin kartu. Tolong struknya juga. Toiletnya di mana?", "Yes, I'll pay with the card terminal. A receipt too, please. Where's the restroom?"),
    L("B", J("トイレはこの奥です。洗面所の洗面台で手を洗えます。お持ち帰りもこちらです。", "トイレは この おくです。せんめんじょの せんめんだいで てを あらえます。おもちかえりも こちらです。", "toire wa kono oku desu. senmenjo no senmendai de te o araemasu. omochikaeri mo kochira desu."), "Toiletnya di ujung sini. Kamu bisa cuci tangan di wastafel toilet. Bawa pulangnya juga di sini.", "The restroom is at the back here. You can wash your hands at the restroom sink. Takeout is here too.")] },
  { id: "kura_checkin_1", room: "kura_checkout", title: "入店報到拿座位號碼單", objects: ["checkin_kiosk", "booth_seat"], lines: [
    L("A", J("すみません、二人です。受付機で番号を取ります。", "すみません、ふたりです。うけつけきで ばんごうを とります。", "sumimasen, futari desu. uketsukeki de bangou o torimasu."), "Permisi, kami berdua. Aku ambil nomor di mesin antrean.", "Excuse me, two people. I'll take a number at the check-in kiosk."),
    L("B", J("はい、受付機の画面で人数を選んでください。", "はい、うけつけきの がめんで にんずうを えらんで ください。", "hai, uketsukeki no gamen de ninzuu o erande kudasai."), "Baik, pilih jumlah orang di layar mesin antrean.", "Sure, please choose the number of people on the check-in kiosk screen."),
    L("A", J("番号は何番ですか。どれくらい待ちますか。", "ばんごうは なんばんですか。どれくらい まちますか。", "bangou wa nanban desu ka. dorekurai machimasu ka."), "Nomornya berapa? Kira-kira berapa lama nunggunya?", "What's my number? About how long is the wait?"),
    L("B", J("十二番です。少しお待ちください。呼ばれたらボックス席へどうぞ。", "じゅうにばんです。すこし おまち ください。よばれたら ボックスせきへ どうぞ。", "juuniban desu. sukoshi omachi kudasai. yobaretara bokkusu seki e douzo."), "Nomor dua belas. Tunggu sebentar, ya. Kalau dipanggil, silakan ke kursi booth.", "Number twelve. Please wait a little. When you're called, please go to a booth seat.")] },
  { id: "kura_belt_1", room: "kura_belt", title: "拿迴轉壽司・用螢幕加點・泡熱抹茶", objects: ["conveyor_belt", "sushi_cover", "touch_screen", "hot_water_tap", "matcha_powder"], lines: [
    L("A", J("回転レーンの寿司カバーを開けて、この寿司皿を取ろう。", "かいてんレーンの すしカバーを あけて、この すしざらを とろう。", "kaiten reen no sushi kabaa o akete, kono sushizara o torou."), "Aku buka penutup sushi di ban berjalan, lalu ambil piring sushi ini.", "I'll open the sushi cover on the conveyor belt and take this sushi plate."),
    L("B", J("いいね。サーモンが食べたいから、タッチパネルで注文しよう。", "いいね。サーモンが たべたいから、タッチパネルで ちゅうもん しよう。", "ii ne. saamon ga tabetai kara, tatchi paneru de chuumon shiyou."), "Bagus. Aku mau makan salmon, jadi aku pesan di layar sentuh.", "Nice. I want salmon, so I'll order it on the touch screen."),
    L("A", J("お湯の蛇口でお湯を出して、粉末緑茶をいれよう。", "おゆの じゃぐちで おゆを だして、ふんまつりょくちゃを いれよう。", "oyu no jaguchi de oyu o dashite, funmatsu ryokucha o ireyou."), "Aku keluarin air panas dari keran air panas, lalu seduh bubuk teh hijau.", "I'll get hot water from the hot water tap and make powdered green tea."),
    L("B", J("うん、熱い抹茶、おいしいね。醤油も取って。", "うん、あつい まっちゃ、おいしいね。しょうゆも とって。", "un, atsui matcha, oishii ne. shouyu mo totte."), "Iya, matcha panasnya enak. Tolong ambilkan kecap asin juga.", "Yeah, hot matcha is delicious. Pass the soy sauce too.")] },
  { id: "kura_pay_1", room: "kura_table", title: "投 5 個盤子抽扭蛋＋自助結帳", objects: ["plate_slot", "gachapon", "self_checkout"], lines: [
    L("A", J("皿投入口に皿を五枚入れたら、ビッくらポンができます。", "さらとうにゅうぐちに さらを ごまい いれたら、びっくらポンが できます。", "sara tounyuuguchi ni sara o gomai iretara, bikkura pon ga dekimasu."), "Kalau aku masukin lima piring ke lubang piring, aku bisa main mesin gacha.", "If I put five plates into the plate slot, I can play the gacha machine."),
    L("B", J("やった、当たり！かわいいおもちゃだね。", "やった、あたり！かわいい おもちゃだね。", "yatta, atari! kawaii omocha da ne."), "Asyik, menang! Mainannya lucu, ya.", "Yay, I won! What a cute toy."),
    L("A", J("ごちそうさま。セルフレジで払いましょう。", "ごちそうさま。セルフレジで はらいましょう。", "gochisousama. serufu reji de haraimashou."), "Makasih makanannya. Ayo bayar di kasir mandiri.", "Thanks for the meal. Let's pay at the self-checkout."),
    L("B", J("はい、セルフレジに皿の数が出ています。カードで払います。", "はい、セルフレジに さらの かずが でています。カードで はらいます。", "hai, serufu reji ni sara no kazu ga dete imasu. kaado de haraimasu."), "Iya, jumlah piringnya muncul di kasir mandiri. Aku bayar pakai kartu.", "Yes, the plate count is showing on the self-checkout. I'll pay by card.")] },
  { id: "sukiya_order_1", room: "sukiya_counter", title: "坐吧台用平板點牛丼大盛＋味噌湯溫泉蛋套餐", objects: ["u_counter", "sukiya_tablet", "gyudon_bowl", "miso_soup", "onsen_egg"], lines: [
    L("A", J("いらっしゃいませ。U字カウンターのお好きな席へどうぞ。", "いらっしゃいませ。ユーじカウンターの おすきな せきへ どうぞ。", "irasshaimase. yuu ji kauntaa no osuki na seki e douzo."), "Selamat datang. Silakan duduk di kursi konter berbentuk U yang kamu suka.", "Welcome. Please take any seat you like at the U-shaped counter."),
    L("B", J("ありがとうございます。注文タブレットで牛丼の大盛を頼みます。", "ありがとうございます。ちゅうもんタブレットで ぎゅうどんの おおもりを たのみます。", "arigatou gozaimasu. chuumon taburetto de gyuudon no oomori o tanomimasu."), "Terima kasih. Aku pesan gyudon porsi besar di tablet pesanan.", "Thank you. I'll order a large gyudon on the order tablet."),
    L("A", J("味噌汁と温玉のセットにもできますよ。", "みそしると おんたまの セットにも できますよ。", "misoshiru to ontama no setto ni mo dekimasu yo."), "Bisa juga jadi paket dengan sup miso dan telur setengah matang.", "You can also make it a set with miso soup and a soft-boiled egg."),
    L("B", J("はい、そのセットでお願いします。", "はい、その セットで おねがいします。", "hai, sono setto de onegai shimasu."), "Iya, aku mau paket itu.", "Yes, that set, please.")] },
  { id: "sukiya_cond_1", room: "sukiya_condiments", title: "加紅薑與七味粉・倒冰麥茶", objects: ["red_ginger", "shichimi", "cold_tea_pitcher"], lines: [
    L("A", J("牛丼に紅しょうがをのせてもいい？", "ぎゅうどんに べにしょうがを のせても いい？", "gyuudon ni benishouga o nosete mo ii?"), "Boleh aku taruh jahe merah di atas gyudon?", "Can I put red ginger on the gyudon?"),
    L("B", J("もちろん。七味唐辛子も少し振るとおいしいよ。", "もちろん。しちみとうがらしも すこし ふると おいしいよ。", "mochiron. shichimi tougarashi mo sukoshi furu to oishii yo."), "Tentu. Kalau ditabur sedikit bubuk cabai shichimi juga enak.", "Of course. It's tasty if you sprinkle a little shichimi pepper too."),
    L("A", J("麦茶ポットから冷たい麦茶を注ぐね。", "むぎちゃポットから つめたい むぎちゃを そそぐね。", "mugicha potto kara tsumetai mugicha o sosogu ne."), "Aku tuangin teh jelai dingin dari teko teh jelai, ya.", "I'll pour cold barley tea from the barley tea pitcher."),
    L("B", J("ありがとう。箸・スプーン入れからスプーンも取って。", "ありがとう。はし・スプーンいれから スプーンも とって。", "arigatou. hashi supuun ire kara supuun mo totte."), "Makasih. Tolong ambil sendok dari tempat sumpit dan sendok juga.", "Thanks. Please grab a spoon from the chopstick and spoon holder too.")] },
  { id: "sukiya_pay_1", room: "sukiya_takeout", title: "外帶點餐或自助精算機結帳", objects: ["takeout_kiosk", "takeout_bag", "sukiya_pay_machine", "tray_return"], lines: [
    L("A", J("テイクアウト注文機で牛丼を注文しました。", "テイクアウトちゅうもんきで ぎゅうどんを ちゅうもん しました。", "teikuauto chuumonki de gyuudon o chuumon shimashita."), "Aku sudah pesan gyudon di mesin pesan bawa pulang.", "I ordered gyudon at the takeout order machine."),
    L("B", J("ありがとうございます。テイクアウト袋はこちらです。", "ありがとうございます。テイクアウトぶくろは こちらです。", "arigatou gozaimasu. teikuauto bukuro wa kochira desu."), "Terima kasih. Kantong bawa pulangnya di sini.", "Thank you. Your takeout bag is here."),
    L("A", J("店内で食べた分は、精算機で払いますか。", "てんないで たべた ぶんは、せいさんきで はらいますか。", "tennai de tabeta bun wa, seisanki de haraimasu ka."), "Kalau yang dimakan di sini, bayarnya di mesin pembayaran?", "For what I ate inside, do I pay at the payment machine?"),
    L("B", J("はい、精算機で払ってください。お盆は返却口へお願いします。", "はい、せいさんきで はらって ください。おぼんは へんきゃくぐちへ おねがいします。", "hai, seisanki de haratte kudasai. obon wa henkyakuguchi e onegai shimasu."), "Iya, silakan bayar di mesin pembayaran. Tolong taruh nampannya di tempat pengembalian nampan.", "Yes, please pay at the payment machine. Please put the tray in the tray return.")] },

  { id: "ichiran_ticket_1", room: "ichiran_entry", title: "買食券・看空席板・勾選口味單", objects: ["ichiran_ticket_machine", "seat_board", "solo_booth", "order_sheet"], lines: [
    L("A", J("いらっしゃいませ。まず食券機で食券を買ってください。", "いらっしゃいませ。まず しょっけんきで しょっけんを かって ください。", "irasshaimase. mazu shokkenki de shokken o katte kudasai."), "Selamat datang. Silakan beli tiket dulu di mesin tiket.", "Welcome. Please buy a ticket at the ticket machine first."),
    L("B", J("はい、食券機でラーメンと替玉の食券を買います。空席案内板はどこですか。", "はい、しょっけんきで ラーメンと かえだまの しょっけんを かいます。くうせきあんないばんは どこですか。", "hai, shokkenki de raamen to kaedama no shokken o kaimasu. kuuseki annaiban wa doko desu ka."), "Iya, aku beli tiket ramen dan tambah mi di mesin tiket. Papan kursi kosongnya di mana?", "Yes, I'll buy tickets for ramen and extra noodles at the ticket machine. Where is the seat board?"),
    L("A", J("空席案内板はそこの壁です。緑の空の席へどうぞ。", "くうせきあんないばんは そこの かべです。みどりの くうの せきへ どうぞ。", "kuuseki annaiban wa soko no kabe desu. midori no kuu no seki e douzo."), "Papan kursi kosong ada di dinding itu. Silakan ke kursi yang tandanya hijau, kosong.", "The seat board is on that wall. Please take a seat marked green for empty."),
    L("B", J("ありがとうございます。味集中カウンターでオーダー用紙に丸をつけます。", "ありがとうございます。あじしゅうちゅうカウンターで オーダーようしに まるを つけます。", "arigatou gozaimasu. aji shuuchuu kauntaa de oodaa youshi ni maru o tsukemasu."), "Terima kasih. Aku lingkari pilihan di kertas pesanan di konter konsentrasi rasa.", "Thank you. I'll circle my choices on the order sheet at the flavor concentration counter.")] },
  { id: "ichiran_meal_1", room: "ichiran_meal", title: "竹簾上菜・加點替玉・倒冰水", objects: ["bamboo_blind", "tonkotsu_ramen", "kaedama_plate", "ichiran_call_btn", "water_faucet"], lines: [
    L("A", J("お待たせしました。すだれの向こうからとんこつラーメンをどうぞ。", "おまたせ しました。すだれの むこうから とんこつラーメンを どうぞ。", "omatase shimashita. sudare no mukou kara tonkotsu raamen o douzo."), "Maaf sudah menunggu. Silakan ramen tonkotsu dari balik tirai bambu.", "Sorry to keep you waiting. Here is your tonkotsu ramen from behind the bamboo blind."),
    L("B", J("ありがとうございます。おいしいです。替玉をお願いしたいです。", "ありがとうございます。おいしいです。かえだまを おねがい したいです。", "arigatou gozaimasu. oishii desu. kaedama o onegai shitai desu."), "Terima kasih. Enak sekali. Aku mau minta tambah mi.", "Thank you. It's delicious. I'd like to ask for extra noodles."),
    L("A", J("替玉プレートに食券をのせて、呼び出しボタンを押してください。", "かえだまプレートに しょっけんを のせて、よびだしボタンを おして ください。", "kaedama pureeto ni shokken o nosete, yobidashi botan o oshite kudasai."), "Taruh tiket di piring tambah mi, lalu tekan tombol panggil.", "Please put the ticket on the extra noodle plate and press the call button."),
    L("B", J("はい。冷水蛇口で冷たい水も注ぎます。", "はい。れいすいじゃぐちで つめたい みずも そそぎます。", "hai. reisui jaguchi de tsumetai mizu mo sosogimasu."), "Iya. Aku tuang air dingin juga dari keran air dingin.", "Okay. I'll pour some cold water from the cold water tap too.")] },
  { id: "izakaya_toast_1", room: "izakaya_drinks", title: "乾杯點生啤・Highball 與毛豆小菜", objects: ["red_lantern", "izakaya_tablet", "draft_beer", "highball_glass", "edamame_bowl"], lines: [
    L("A", J("いらっしゃいませ。赤提灯の下からどうぞ。何名様ですか。", "いらっしゃいませ。あかちょうちんの したから どうぞ。なんめいさまですか。", "irasshaimase. aka chouchin no shita kara douzo. nanmei sama desu ka."), "Selamat datang. Silakan lewat bawah lentera merah. Berapa orang?", "Welcome. Please come in under the red lantern. How many people?"),
    L("B", J("二人です。注文タブレットで生ビールとハイボールを頼みます。", "ふたりです。ちゅうもんタブレットで なまビールと ハイボールを たのみます。", "futari desu. chuumon taburetto de nama biiru to haibooru o tanomimasu."), "Dua orang. Kami pesan bir draft dan highball di tablet pesanan.", "Two people. We'll order draft beer and a highball on the order tablet."),
    L("A", J("かしこまりました。お通しの枝豆もすぐお持ちします。", "かしこまりました。おとおしの えだまめも すぐ おもち します。", "kashikomarimashita. otooshi no edamame mo sugu omochi shimasu."), "Baik. Edamame pembukanya juga segera aku antar.", "Certainly. I'll bring the edamame starter right away."),
    L("B", J("ありがとう。じゃあ、生ビールで乾杯しよう。", "ありがとう。じゃあ、なまビールで かんぱい しよう。", "arigatou. jaa, nama biiru de kanpai shiyou."), "Makasih. Kalau begitu, ayo bersulang dengan bir draft.", "Thanks. Then let's toast with draft beer.")] },
  { id: "izakaya_bill_1", room: "izakaya_food", title: "點串燒・分裝小盤・算帳拆帳 割り勘", objects: ["yakitori_skewers", "sharing_plate", "skewer_cup", "izakaya_bill", "charcoal_grill"], lines: [
    L("A", J("炭火焼き台で焼いた焼き鳥です。ねぎまと、ももです。", "すみびやきだいで やいた やきとりです。ねぎまと、ももです。", "sumibi yakidai de yaita yakitori desu. negima to, momo desu."), "Ini sate ayam yang dipanggang di pemanggang arang. Negima dan paha ayam.", "Here is yakitori grilled on the charcoal grill. Negima and thigh."),
    L("B", J("ありがとう。取り皿に焼き鳥を分けよう。食べた串は串入れに入れてね。", "ありがとう。とりざらに やきとりを わけよう。たべた くしは くしいれに いれて ね。", "arigatou. torizara ni yakitori o wakeyou. tabeta kushi wa kushi ire ni irete ne."), "Makasih. Ayo bagi sate ayam ke piring kecil. Tusuk yang sudah dimakan taruh di tempat tusuk sate, ya.", "Thanks. Let's share the yakitori onto the sharing plates. Put the finished skewers in the skewer cup."),
    L("A", J("ごちそうさまでした。伝票を持って、レジで払いましょう。", "ごちそうさまでした。でんぴょうを もって、レジで はらいましょう。", "gochisousama deshita. denpyou o motte, reji de haraimashou."), "Terima kasih atas makanannya. Ayo bawa bon tagihan dan bayar di kasir.", "Thanks for the meal. Let's take the bill slip and pay at the register."),
    L("B", J("うん、伝票を見て割り勘にしよう。一人千六百二十円だね。", "うん、でんぴょうを みて わりかんに しよう。ひとり せんろっぴゃくにじゅうえんだね。", "un, denpyou o mite warikan ni shiyou. hitori senroppyaku nijuu en da ne."), "Iya, ayo lihat bon tagihan lalu patungan. Satu orang seribu enam ratus dua puluh yen, ya.", "Yeah, let's look at the bill slip and split it. That's 1,620 yen each.")] },
  { id: "yakiniku_order_1", room: "yakiniku_grill", title: "點燒肉套餐・用夾子烤肉沾醬", objects: ["yakiniku_tablet", "grill_net", "yakiniku_tongs", "meat_platter", "sauce_dish"], lines: [
    L("A", J("いらっしゃいませ。ご注文はテーブルの注文パネルでどうぞ。", "いらっしゃいませ。ごちゅうもんは テーブルの ちゅうもんパネルで どうぞ。", "irasshaimase. gochuumon wa teeburu no chuumon paneru de douzo."), "Selamat datang. Silakan pesan lewat panel pesanan di meja.", "Welcome. Please order on the order panel at your table."),
    L("B", J("はい、注文パネルで焼肉セットを注文します。", "はい、ちゅうもんパネルで やきにくセットを ちゅうもん します。", "hai, chuumon paneru de yakiniku setto o chuumon shimasu."), "Iya, aku pesan paket yakiniku di panel pesanan.", "Okay, I'll order the yakiniku set on the order panel."),
    L("A", J("お待たせしました。肉の盛り合わせです。焼き網の上でトングを使って焼いてください。", "おまたせ しました。にくの もりあわせです。やきあみの うえで トングを つかって やいて ください。", "omatase shimashita. niku no moriawase desu. yakiami no ue de tongu o tsukatte yaite kudasai."), "Maaf menunggu. Ini daging campur. Silakan panggang di atas jaring panggang pakai penjepit.", "Sorry for the wait. Here's the meat platter. Please grill it on the grill grate using the tongs."),
    L("B", J("ありがとう。焼けた肉はタレ皿のタレにつけて食べます。", "ありがとう。やけた にくは タレざらの タレに つけて たべます。", "arigatou. yaketa niku wa tare zara no tare ni tsukete tabemasu."), "Makasih. Daging yang sudah matang aku celupkan ke saus di piring saus lalu aku makan.", "Thanks. I'll dip the grilled meat in the sauce on the sauce dish and eat it."),
  ] },
  { id: "yakiniku_checkout_1", room: "yakiniku_service", title: "請店員換烤網・加點白飯生菜・拿紙圍裙結帳", objects: ["grill_net", "rice_kimchi", "lettuce_wrap", "paper_apron", "yakiniku_checkout"], lines: [
    L("B", J("すみません、焼き網を交換してください。", "すみません、やきあみを こうかん して ください。", "sumimasen, yakiami o koukan shite kudasai."), "Permisi, tolong ganti jaring panggangnya.", "Excuse me, could you change the grill grate, please?"),
    L("A", J("はい、新しい焼き網に替えます。ほかにご注文はありますか。", "はい、あたらしい やきあみに かえます。ほかに ごちゅうもんは ありますか。", "hai, atarashii yakiami ni kaemasu. hoka ni gochuumon wa arimasu ka."), "Baik, aku ganti dengan jaring panggang baru. Ada pesanan lain?", "Sure, I'll switch it for a new grill grate. Would you like anything else?"),
    L("B", J("ご飯・キムチとサンチュを追加してください。", "ごはん・キムチと サンチュを ついか して ください。", "gohan kimuchi to sanchu o tsuika shite kudasai."), "Tolong tambah nasi dan kimchi serta selada ssam.", "Please add rice and kimchi, and some lettuce wraps."),
    L("A", J("かしこまりました。お帰りの際は、紙エプロンをはずして、お会計レジでお支払いください。", "かしこまりました。おかえりの さいは、かみエプロンを はずして、おかいけいレジで おしはらい ください。", "kashikomarimashita. okaeri no sai wa, kami epuron o hazushite, okaikei reji de oshiharai kudasai."), "Baik. Saat pulang, silakan lepas celemek kertas dan bayar di kasir pembayaran.", "Certainly. When you leave, please take off your paper apron and pay at the checkout register."),
  ] },
  { id: "famires_seat_1", room: "famires_seat", title: "候位入座・點鐵板漢堡排＋飲料吧", objects: ["famires_waiting", "famires_bell", "hamburg_steak", "drink_bar"], lines: [
    L("A", J("いらっしゃいませ。入口の受付タブレットで人数を入力してください。", "いらっしゃいませ。いりぐちの うけつけタブレットで にんずうを にゅうりょく して ください。", "irasshaimase. iriguchi no uketsuke taburetto de ninzuu o nyuuryoku shite kudasai."), "Selamat datang. Silakan masukkan jumlah orang di tablet antrean di pintu masuk.", "Welcome. Please enter the number of people on the check-in tablet by the entrance."),
    L("B", J("はい、二人です。受付タブレットから順番待ちの紙を取ります。", "はい、ふたりです。うけつけタブレットから じゅんばんまちの かみを とります。", "hai, futari desu. uketsuke taburetto kara junbanmachi no kami o torimasu."), "Iya, dua orang. Aku ambil kertas nomor antrean dari tablet antrean.", "Sure, two people. I'll take the waiting ticket from the check-in tablet."),
    L("A", J("お席にご案内します。ご注文はテーブルの呼び出しベルを押してください。", "おせきに ごあんない します。ごちゅうもんは テーブルの よびだしベルを おして ください。", "oseki ni goannai shimasu. gochuumon wa teeburu no yobidashi beru o oshite kudasai."), "Aku antar ke meja. Untuk memesan, silakan tekan bel panggil di meja.", "Let me show you to your table. To order, please press the call button on the table."),
    L("B", J("ハンバーグとドリンクバーをお願いします。ドリンクバーでジュースを入れます。", "ハンバーグと ドリンクバーを おねがい します。ドリンクバーで ジュースを いれます。", "hanbaagu to dorinku baa o onegai shimasu. dorinku baa de juusu o iremasu."), "Aku mau hamburg steak dan bar minuman. Aku akan isi jus di bar minuman.", "I'd like the hamburg steak and the drink bar. I'll get juice at the drink bar."),
  ] },
  { id: "famires_robot_1", room: "famires_food", title: "貓型送餐機器人送餐・去飲料吧裝咖啡與湯・加點聖代結帳", objects: ["delivery_robot", "coffee_machine", "soup_bar", "parfait_glass", "famires_register"], lines: [
    L("A", J("配膳ロボットがハンバーグをお持ちしました。トレーからお取りください。", "はいぜんロボットが ハンバーグを おもち しました。トレーから おとり ください。", "haizen robotto ga hanbaagu o omochi shimashita. toree kara otori kudasai."), "Robot pengantar sudah membawa hamburg steak. Silakan ambil dari nampannya.", "The delivery robot has brought your hamburg steak. Please take it from the tray."),
    L("B", J("ありがとう。あとでドリンクバーのコーヒーマシンでコーヒーを入れて、スープバーでスープも入れます。", "ありがとう。あとで ドリンクバーの コーヒーマシンで コーヒーを いれて、スープバーで スープも いれます。", "arigatou. ato de dorinku baa no koohii mashin de koohii o irete, suupu baa de suupu mo iremasu."), "Makasih. Nanti aku buat kopi di mesin kopi bar minuman, dan ambil sup juga di bar sup.", "Thanks. Later I'll make coffee with the coffee machine at the drink bar, and get soup at the soup bar too."),
    L("A", J("デザートにパフェはいかがですか。", "デザートに パフェは いかがですか。", "dezaato ni pafe wa ikaga desu ka."), "Mau pesan parfait untuk pencuci mulut?", "Would you like a parfait for dessert?"),
    L("B", J("はい、パフェを一つお願いします。食べ終わったら、伝票を持ってレジで払います。", "はい、パフェを ひとつ おねがい します。たべおわったら、でんぴょうを もって レジで はらいます。", "hai, pafe o hitotsu onegai shimasu. tabeowattara, denpyou o motte reji de haraimasu."), "Iya, aku mau satu parfait. Setelah selesai makan, aku bawa bon tagihan dan bayar di kasir.", "Yes, one parfait, please. When we're done eating, I'll take the bill and pay at the register."),
  ] },
  { id: "marugame_order_1", room: "marugame_line", title: "拿托盤・點烏龍麵・夾天婦羅與飯糰", objects: ["tray_rail", "udon_bowl", "tempura_shelf", "onigiri_shelf", "noodle_vat"], lines: [
    L("A", J("いらっしゃいませ。トレーを取って、うどんを注文してください。", "いらっしゃいませ。トレーを とって、うどんを ちゅうもん して ください。", "irasshaimase. toree o totte, udon o chuumon shite kudasai."), "Selamat datang. Silakan ambil nampan dan pesan udon.", "Welcome. Please take a tray and order your udon."),
    L("B", J("はい、かけうどんを一つお願いします。大釜でゆでたうどんですね。", "はい、かけうどんを ひとつ おねがい します。おおがまで ゆでた うどんです ね。", "hai, kake udon o hitotsu onegai shimasu. oogama de yudeta udon desu ne."), "Iya, aku mau satu kake udon. Ini udon yang direbus di panci besar, ya?", "Yes, one kake udon, please. It's udon boiled in the big pot, right?"),
    L("A", J("はい、打ちたてです。天ぷらはいかがですか。", "はい、うちたてです。てんぷらは いかがですか。", "hai, uchitate desu. tenpura wa ikaga desu ka."), "Iya, baru saja dibuat. Mau tempura juga?", "Yes, it's freshly made. Would you like some tempura?"),
    L("B", J("えびの天ぷらを一つと、おにぎりを一つください。トングで天ぷらを取ります。", "えびの てんぷらを ひとつと、おにぎりを ひとつ ください。トングで てんぷらを とります。", "ebi no tenpura o hitotsu to, onigiri o hitotsu kudasai. tongu de tenpura o torimasu."), "Aku mau satu tempura udang dan satu onigiri. Aku ambil tempuranya pakai penjepit.", "One shrimp tempura and one rice ball, please. I'll take the tempura with the tongs."),
  ] },
  { id: "marugame_seat_1", room: "marugame_seat", title: "結帳・藥味角加蔥與天婦羅碎・用餐後歸還托盤", objects: ["marugame_register", "yakumi_corner", "negi_tub", "tenkasu_tub", "marugame_return"], lines: [
    L("B", J("レジで払います。いくらですか。", "レジで はらいます。いくらですか。", "reji de haraimasu. ikura desu ka."), "Aku bayar di kasir. Berapa harganya?", "I'll pay at the register. How much is it?"),
    L("A", J("七百八十円です。薬味コーナーのねぎと天かすは無料ですよ。", "ななひゃく はちじゅうえんです。やくみコーナーの ねぎと てんかすは むりょうです よ。", "nanahyaku hachijuu en desu. yakumi koonaa no negi to tenkasu wa muryou desu yo."), "Tujuh ratus delapan puluh yen. Daun bawang dan remah tempura di pojok bumbu gratis, lho.", "That's 780 yen. The green onions and tempura bits at the condiment station are free."),
    L("B", J("ありがとう。ねぎと天かすをうどんにのせて、席で食べます。", "ありがとう。ねぎと てんかすを うどんに のせて、せきで たべます。", "arigatou. negi to tenkasu o udon ni nosete, seki de tabemasu."), "Makasih. Aku taruh daun bawang dan remah tempura di udon, lalu makan di tempat duduk.", "Thanks. I'll put green onions and tempura bits on the udon and eat at my seat."),
    L("A", J("食べ終わったら、トレーを返却口に返してください。", "たべおわったら、トレーを へんきゃくぐちに かえして ください。", "tabeowattara, toree o henkyakuguchi ni kaeshite kudasai."), "Setelah selesai makan, tolong kembalikan nampan ke tempat pengembalian nampan.", "When you're done eating, please return your tray to the tray return."),
  ] },
  { id: "komeda_morning_1", room: "komeda_food", title: "紅沙發入座・點早餐套餐與綜合咖啡・小倉紅豆抹吐司", objects: ["komeda_booth", "morning_set", "blend_coffee", "ogura_an", "komeda_bell"], lines: [
    L("A", J("いらっしゃいませ。あちらの赤いソファのボックス席へどうぞ。", "いらっしゃいませ。あちらの あかい ソファの ボックスせきへ どうぞ。", "irasshaimase. achira no akai sofa no bokkusu seki e douzo."), "Selamat datang. Silakan ke kursi booth dengan sofa merah di sana.", "Welcome. Please take the booth seat with the red sofa over there."),
    L("B", J("ありがとう。モーニングとブレンドコーヒーをお願いします。", "ありがとう。モーニングと ブレンドコーヒーを おねがい します。", "arigatou. mooningu to burendo koohii o onegai shimasu."), "Makasih. Aku mau paket sarapan dan kopi blend.", "Thanks. The morning set and a blend coffee, please."),
    L("A", J("モーニングにはトーストとゆで卵、小倉あんがつきます。", "モーニングには トーストと ゆでたまご、おぐらあんが つきます。", "mooningu ni wa toosuto to yudetamago, ogura an ga tsukimasu."), "Paket sarapan dapat roti panggang, telur rebus, dan selai kacang merah.", "The morning set comes with toast, a boiled egg, and red bean paste."),
    L("B", J("小倉あんをトーストにぬって食べます。何かあれば呼び出しベルを押しますね。", "おぐらあんを トーストに ぬって たべます。なにか あれば よびだしベルを おします ね。", "ogura an o toosuto ni nutte tabemasu. nanika areba yobidashi beru o oshimasu ne."), "Aku oleskan selai kacang merah di roti panggang lalu makan. Kalau perlu apa-apa, aku tekan bel panggil, ya.", "I'll spread the red bean paste on the toast and eat it. If I need anything, I'll press the call button."),
  ] },
  { id: "komeda_dessert_1", room: "komeda_service", title: "點招牌甜點シロノワール與冰咖啡・看雜誌・結帳", objects: ["shiro_noir", "iced_coffee", "magazine_rack", "komeda_counter", "komeda_register"], lines: [
    L("B", J("デザートにシロノワールと、アイスコーヒーをお願いします。", "デザートに シロノワールと、アイスコーヒーを おねがい します。", "dezaato ni shiro nowaaru to, aisu koohii o onegai shimasu."), "Untuk pencuci mulut, aku mau Shiro Noir dan kopi es.", "For dessert, a Shiro-Noir and an iced coffee, please."),
    L("A", J("かしこまりました。アイスコーヒーは銀のジョッキでお持ちします。カウンターで淹れたてです。", "かしこまりました。アイスコーヒーは ぎんの ジョッキで おもち します。カウンターで いれたてです。", "kashikomarimashita. aisu koohii wa gin no jokki de omochi shimasu. kauntaa de iretate desu."), "Baik. Kopi esnya aku antar dalam cangkir logam perak. Baru diseduh di konter.", "Certainly. I'll bring the iced coffee in a silver metal mug. It's freshly brewed at the counter."),
    L("B", J("ありがとう。待っている間に、雑誌ラックの雑誌を読みます。", "ありがとう。まって いる あいだに、ざっしラックの ざっしを よみます。", "arigatou. matte iru aida ni, zasshi rakku no zasshi o yomimasu."), "Makasih. Sambil menunggu, aku baca majalah dari rak majalah.", "Thanks. While I wait, I'll read a magazine from the magazine rack."),
    L("A", J("お会計はレジでお願いします。伝票をお持ちください。", "おかいけいは レジで おねがい します。でんぴょうを おもち ください。", "okaikei wa reji de onegai shimasu. denpyou o omochi kudasai."), "Untuk pembayaran, silakan ke kasir. Tolong bawa bon tagihannya.", "Please pay at the register. Please bring your bill."),
  ] },
  { id: "lawson_checkout_1", room: "lawson_counter", title: "LAWSON 結帳・微波加熱便當・要不要塑膠袋", objects: ["lawson_bento", "lawson_register", "lawson_microwave", "lawson_bag"], lines: [
    L("A", J("いらっしゃいませ。お弁当は温めますか。", "いらっしゃいませ。おべんとうは あたためますか。", "irasshaimase. obentou wa atatamemasu ka."), "Selamat datang. Bentonya mau dihangatkan?", "Welcome. Would you like your bento heated?"),
    L("B", J("はい、電子レンジでお願いします。", "はい、でんしレンジで おねがい します。", "hai, denshi renji de onegai shimasu."), "Iya, tolong pakai microwave.", "Yes, in the microwave, please."),
    L("A", J("レジ袋はご利用ですか。", "レジぶくろは ごりようですか。", "reji bukuro wa goriyou desu ka."), "Mau pakai kantong plastik?", "Would you like a plastic bag?"),
    L("B", J("はい、一枚ください。支払いは電子マネーでします。", "はい、いちまい ください。しはらいは でんしマネーで します。", "hai, ichimai kudasai. shiharai wa denshi manee de shimasu."), "Iya, satu, ya. Aku bayar pakai uang elektronik.", "Yes, one, please. I'll pay with e-money.")] },
  { id: "lawson_service_1", room: "lawson_entry", title: "LAWSON ATM 領錢・影印機影印文件・咖啡機與炸雞君", objects: ["lawson_atm", "lawson_copier", "lawson_coffee", "lawson_karaage"], lines: [
    L("B", J("すみません、ATMとコピー機はどこですか。", "すみません、エーティーエムと コピーきは どこですか。", "sumimasen, eetiiemu to kopii ki wa doko desu ka."), "Permisi, ATM dan mesin fotokopi di mana?", "Excuse me, where are the ATM and the copier?"),
    L("A", J("入口の右側にあります。ATMでお金をおろしてから、コピー機でコピーできますよ。", "いりぐちの みぎがわに あります。エーティーエムで おかねを おろしてから、コピーきで コピーできますよ。", "iriguchi no migigawa ni arimasu. eetiiemu de okane o oroshite kara, kopii ki de kopii dekimasu yo."), "Ada di sebelah kanan pintu masuk. Setelah tarik uang di ATM, kamu bisa fotokopi di mesin fotokopi.", "They're on the right side of the entrance. After you withdraw money at the ATM, you can make copies at the copier."),
    L("B", J("ありがとう。それから、コーヒーマシンでコーヒーを買いたいです。", "ありがとう。それから、コーヒーマシンで コーヒーを かいたいです。", "arigatou. sorekara, koohii mashin de koohii o kaitai desu."), "Makasih. Terus, aku mau beli kopi di mesin kopi.", "Thanks. Also, I'd like to buy a coffee from the coffee machine."),
    L("A", J("コーヒーマシンはレジの横です。からあげクンもいかがですか。", "コーヒーマシンは レジの よこです。からあげクンも いかがですか。", "koohii mashin wa reji no yoko desu. karaage kun mo ikaga desu ka."), "Mesin kopinya di samping kasir. Mau Karaage Kun juga?", "The coffee machine is next to the register. Would you like some Karaage Kun too?")] },
  { id: "seven_hot_1", room: "seven_hot", title: "7-Eleven 買關東煮與肉包・順便做一杯 Seven Cafe", objects: ["seven_oden", "seven_nikuman", "seven_fried", "seven_cafe"], lines: [
    L("A", J("いらっしゃいませ。", "いらっしゃいませ。", "irasshaimase."), "Selamat datang.", "Welcome."),
    L("B", J("おでんをください。大根と卵をお願いします。", "おでんを ください。だいこんと たまごを おねがい します。", "oden o kudasai. daikon to tamago o onegai shimasu."), "Aku mau oden. Tolong lobak dan telur.", "Oden, please. Daikon and egg, please."),
    L("A", J("かしこまりました。肉まんもいかがですか。", "かしこまりました。にくまんも いかがですか。", "kashikomarimashita. nikuman mo ikaga desu ka."), "Baik. Mau bakpao daging juga?", "Certainly. Would you like a steamed pork bun too?"),
    L("B", J("はい、肉まんを一つください。それから、セブンカフェでコーヒーをいれます。", "はい、にくまんを ひとつ ください。それから、セブンカフェで コーヒーを いれます。", "hai, nikuman o hitotsu kudasai. sorekara, sebun kafe de koohii o iremasu."), "Iya, satu bakpao daging. Terus, aku mau bikin kopi di Seven Cafe.", "Yes, one steamed pork bun, please. And I'll make a coffee at the Seven Cafe machine.")] },
  { id: "seven_checkout_1", room: "seven_checkout", title: "7-Eleven 結帳・微波加熱・電子支付・出口分類垃圾桶", objects: ["seven_sandwich", "seven_register", "seven_microwave", "seven_emoney", "seven_trash"], lines: [
    L("B", J("このサンドイッチとペットボトルをお願いします。弁当は電子レンジで温めてもらえますか。", "この サンドイッチと ペットボトルを おねがい します。べんとうは でんしレンジで あたためて もらえますか。", "kono sandoicchi to petto botoru o onegai shimasu. bentou wa denshi renji de atatamete moraemasu ka."), "Aku mau roti lapis ini dan botol plastik ini. Bentonya bisa dihangatkan di microwave?", "This sandwich and this plastic bottle, please. Could you heat the bento in the microwave?"),
    L("A", J("はい、温めますね。お支払いはどうされますか。", "はい、あたためますね。おしはらいは どう されますか。", "hai, atatamemasu ne. oshiharai wa dou saremasu ka."), "Iya, aku hangatkan, ya. Mau bayar pakai apa?", "Sure, I'll heat it. How would you like to pay?"),
    L("B", J("電子マネーで払います。", "でんしマネーで はらいます。", "denshi manee de haraimasu."), "Aku bayar pakai uang elektronik.", "I'll pay with e-money."),
    L("A", J("ありがとうございました。ごみは出口の近くのゴミ箱にお捨てください。", "ありがとうございました。ごみは でぐちの ちかくの ごみばこに おすて ください。", "arigatou gozaimashita. gomi wa deguchi no chikaku no gomibako ni osute kudasai."), "Terima kasih. Tolong buang sampah di tempat sampah dekat pintu keluar.", "Thank you very much. Please put your trash in the trash bins near the exit.")] },
  { id: "indomaret_checkout_1", room: "indo_checkout", title: "Indomaret 結帳・QRIS 付款・要不要購物袋・順便儲值手機", objects: ["indo_register", "indo_qris", "indo_bag", "indo_pulsa"], lines: [
    L("A", J("いらっしゃいませ。お会計は三万二千五百ルピアです。", "いらっしゃいませ。おかいけいは さんまん にせん ごひゃく ルピアです。", "irasshaimase. okaikei wa sanman nisen gohyaku rupia desu."), "Selamat datang. Totalnya tiga puluh dua ribu lima ratus rupiah.", "Welcome. Your total is thirty-two thousand five hundred rupiah."),
    L("B", J("QR決済で払ってもいいですか。", "キューアールけっさいで はらっても いいですか。", "kyuu aaru kessai de haratte mo ii desu ka."), "Boleh bayar pakai QRIS?", "Can I pay with QRIS?"),
    L("A", J("はい、こちらのQRコードを読み取ってください。エコバッグは使いますか。", "はい、こちらの キューアールコードを よみとって ください。エコバッグは つかいますか。", "hai, kochira no kyuu aaru koodo o yomiotte kudasai. eko baggu wa tsukaimasu ka."), "Boleh, silakan scan kode QR ini. Mau pakai tas belanja?", "Yes, please scan this QR code. Would you like a shopping bag?"),
    L("B", J("はい、エコバッグを一枚ください。それから、携帯の料金もチャージしたいです。", "はい、エコバッグを いちまい ください。それから、けいたいの りょうきんも チャージしたいです。", "hai, eko baggu o ichimai kudasai. sorekara, keitai no ryoukin mo chaaji shitai desu."), "Iya, tas belanja satu, ya. Terus, aku juga mau isi pulsa.", "Yes, one shopping bag, please. Also, I'd like to top up my phone credit.")] },
  { id: "indomaret_coffee_1", room: "indo_entry", title: "Point Coffee 點冰咖啡・拿泡麵與冰茶・買一桶水", objects: ["indo_coffee", "indo_noodle", "indo_chiller", "indo_galon"], lines: [
    L("B", J("すみません、ポイントコーヒーでアイスコーヒーを一つください。砂糖は少なめでお願いします。", "すみません、ポイントコーヒーで アイスコーヒーを ひとつ ください。さとうは すくなめで おねがい します。", "sumimasen, pointo koohii de aisu koohii o hitotsu kudasai. satou wa sukuname de onegai shimasu."), "Permisi, aku mau pesan es kopi satu di Point Coffee. Gulanya sedikit aja, ya.", "Excuse me, one iced coffee at Point Coffee, please. Less sugar, please."),
    L("A", J("かしこまりました。少々お待ちください。", "かしこまりました。しょうしょう おまち ください。", "kashikomarimashita. shoushou omachi kudasai."), "Baik, tunggu sebentar, ya.", "Certainly. Please wait a moment."),
    L("B", J("待っている間に、インスタント麺と冷たい飲み物のお茶を取ってきます。", "まって いる あいだに、インスタントめんと つめたい のみものの おちゃを とって きます。", "matte iru aida ni, insutanto men to tsumetai nomimono no ocha o totte kimasu."), "Sambil nunggu, aku ambil mi instan sama teh botol dari kulkas minuman dingin dulu.", "While I wait, I'll go grab some instant noodles and a tea from the cold drinks."),
    L("A", J("はい、どうぞ。ガロン水もいかがですか。入口の横にありますよ。", "はい、どうぞ。ガロンすいも いかがですか。いりぐちの よこに ありますよ。", "hai, douzo. garon sui mo ikaga desu ka. iriguchi no yoko ni arimasu yo."), "Silakan. Mau beli galon air juga? Ada di samping pintu masuk.", "Sure, go ahead. Would you like a water gallon too? They're next to the entrance.")] },

  { id: "matsukiyo_medicine_1", room: "mk_medicine", title: "松本清 薬カウンターで風邪薬を相談・目薬とビタミンを選ぶ", objects: ["mk_pharmacy", "mk_cold_med", "mk_eyedrops", "mk_vitamins"], lines: [
    L("B", J("すみません、風邪薬がほしいんですが。", "すみません、かぜぐすりが ほしいんですが。", "sumimasen, kazegusuri ga hoshiin desu ga."), "Permisi, aku mau cari obat flu.", "Excuse me, I'm looking for some cold medicine."),
    L("A", J("かしこまりました。薬カウンターで薬剤師にご相談ください。", "かしこまりました。やくカウンターで やくざいしに ごそうだん ください。", "kashikomarimashita. kusuri kauntaa de yakuzaishi ni gosoudan kudasai."), "Baik, silakan konsultasi sama apoteker di konter obat.", "Certainly. Please talk to the pharmacist at the pharmacy counter."),
    L("B", J("ありがとうございます。目薬とビタミンも買いたいです。", "ありがとうございます。めぐすりと ビタミンも かいたいです。", "arigatou gozaimasu. megusuri to bitamin mo kaitai desu."), "Makasih. Aku juga mau beli obat tetes mata sama vitamin.", "Thank you. I'd also like to buy eye drops and vitamins."),
    L("A", J("目薬はこちらの小さいスタンド、ビタミンは奥の棚にありますよ。", "めぐすりは こちらの ちいさい スタンド、ビタミンは おくの たなに ありますよ。", "megusuri wa kochira no chiisai sutando, bitamin wa oku no tana ni arimasu yo."), "Obat tetes mata ada di rak kecil ini, vitamin ada di rak belakang.", "The eye drops are on this small stand, and the vitamins are on the shelf at the back.")] },
  { id: "matsukiyo_taxfree_1", room: "mk_taxfree", title: "松本清 化粧品・パック・日焼け止めを買い物かごへ・免税レジでパスポートとクーポン・免税袋", objects: ["mk_basket", "mk_cosmetics", "mk_facemask", "mk_sunscreen", "mk_taxfree_reg", "mk_passport", "mk_coupon", "mk_sealed_bag"], lines: [
    L("B", J("買い物かごに化粧品とパック、日焼け止めを入れました。免税できますか。", "かいものかごに けしょうひんと パック、ひやけどめを いれました。めんぜい できますか。", "kaimono kago ni keshouhin to pakku, hiyakedome o iremashita. menzei dekimasu ka."), "Aku udah masukin kosmetik, masker wajah, sama tabir surya ke keranjang belanja. Bisa bebas pajak?", "I've put cosmetics, face masks, and sunscreen in my shopping basket. Can I get tax-free?"),
    L("A", J("はい、免税レジへどうぞ。パスポートを見せてください。", "はい、めんぜいレジへ どうぞ。パスポートを みせて ください。", "hai, menzei reji e douzo. pasupooto o misete kudasai."), "Bisa, silakan ke kasir bebas pajak. Tolong tunjukin paspornya.", "Yes, please come to the tax-free counter. Please show me your passport."),
    L("B", J("はい、パスポートです。このクーポンも使えますか。", "はい、パスポートです。この クーポンも つかえますか。", "hai, pasupooto desu. kono kuupon mo tsukaemasu ka."), "Ini pasporku. Kupon ini bisa dipakai juga?", "Here is my passport. Can I use this coupon too?"),
    L("A", J("はい、使えます。商品は免税袋に入れて密封しますね。出国まで開けないでください。", "はい、つかえます。しょうひんは めんぜいぶくろに いれて みっぷう しますね。しゅっこくまで あけないで ください。", "hai, tsukaemasu. shouhin wa menzei bukuro ni irete mippuu shimasu ne. shukkoku made akanaide kudasai."), "Bisa. Barangnya aku masukin ke kantong bebas pajak lalu aku segel, ya. Jangan dibuka sampai kamu keluar dari Jepang.", "Yes, you can. I'll put the items in a tax-free bag and seal it. Please don't open it until you leave the country.")] },
  { id: "apparel_display_1", room: "ap_display", title: "UNIQLO マネキンの服・ハンガーラック・サイズ棚でMサイズ・値札を確認", objects: ["ap_mannequin", "ap_rack", "ap_size_table", "ap_price_tag"], lines: [
    L("B", J("すみません、マネキンと同じジャケットはどこにありますか。", "すみません、マネキンと おなじ ジャケットは どこに ありますか。", "sumimasen, manekin to onaji jaketto wa doko ni arimasu ka."), "Permisi, jaket yang sama kayak di manekin ada di mana?", "Excuse me, where is the same jacket as the one on the mannequin?"),
    L("A", J("あちらのハンガーラックにあります。Tシャツはサイズ棚にありますよ。", "あちらの ハンガーラックに あります。ティーシャツは サイズだなに ありますよ。", "achira no hangaa rakku ni arimasu. tiishatsu wa saizu dana ni arimasu yo."), "Ada di rak baju sebelah sana. Kaosnya ada di rak ukuran.", "It's on the clothing rack over there. The T-shirts are on the size table."),
    L("B", J("ありがとうございます。Mサイズはありますか。値札はいくらですか。", "ありがとうございます。エムサイズは ありますか。ねふだは いくらですか。", "arigatou gozaimasu. emu saizu wa arimasu ka. nefuda wa ikura desu ka."), "Makasih. Ada ukuran M? Label harganya berapa?", "Thank you. Do you have a size M? What does the price tag say?"),
    L("A", J("はい、あります。値札は千九百九十円です。試着室で試着できますよ。", "はい、あります。ねふだは せん きゅうひゃく きゅうじゅう えんです。しちゃくしつで しちゃく できますよ。", "hai, arimasu. nefuda wa sen kyuuhyaku kyuujuu en desu. shichakushitsu de shichaku dekimasu yo."), "Ada. Label harganya seribu sembilan ratus sembilan puluh yen. Kamu bisa coba pakai di ruang pas.", "Yes, we do. The price tag says 1,990 yen. You can try it on in the fitting room.")] },
  { id: "apparel_fitting_1", room: "ap_fitting", title: "UNIQLO 試着室・姿見・試着ベンチ・裾上げ・セルフレジでクレジットカード・レシートと紙袋", objects: ["ap_fitting_room", "ap_mirror", "ap_bench", "ap_hemming", "ap_self_reg", "ap_card", "ap_receipt", "ap_paper_bag"], lines: [
    L("B", J("試着室で着てみて、姿見で確かめました。このジーンズの裾上げをお願いできますか。", "しちゃくしつで きて みて、すがたみで たしかめました。この ジーンズの すそあげを おねがい できますか。", "shichakushitsu de kite mite, sugatami de tashikamemashita. kono jiinzu no susoage o onegai dekimasu ka."), "Aku udah coba pakai di ruang pas dan cek di cermin besar. Bisa minta potong celana jeans ini?", "I tried it on in the fitting room and checked it in the full-length mirror. Could you do the hemming service on these jeans?"),
    L("A", J("かしこまりました。三十分かかりますので、試着ベンチでお待ちください。", "かしこまりました。さんじゅっぷん かかりますので、しちゃくベンチで おまち ください。", "kashikomarimashita. sanjuppun kakarimasu node, shichaku benchi de omachi kudasai."), "Baik. Butuh tiga puluh menit, jadi tolong tunggu di bangku coba, ya.", "Certainly. It takes thirty minutes, so please wait on the trying bench."),
    L("B", J("わかりました。会計はセルフレジでクレジットカードで払えますか。", "わかりました。かいけいは セルフレジで クレジットカードで はらえますか。", "wakarimashita. kaikei wa serufu reji de kurejitto kaado de haraemasu ka."), "Oke. Aku bisa bayar pakai kartu kredit di kasir mandiri?", "Okay. Can I pay by credit card at the self-checkout?"),
    L("A", J("はい、払えます。レシートをお受け取りください。紙袋もどうぞ。", "はい、はらえます。レシートを おうけとり ください。かみぶくろも どうぞ。", "hai, haraemasu. reshiito o ouketori kudasai. kamibukuro mo douzo."), "Bisa. Silakan ambil struknya. Tas kertasnya juga, silakan.", "Yes, you can. Please take your receipt. Here's a paper bag too.")] },
  { id: "station_ticket_1", room: "tr_ticket", title: "JR 駅 券売機でICカードにチャージ・改札機を通る・駅員室で聞く", objects: ["tr_ticket_machine", "tr_ic_card", "tr_gate", "tr_staff"], lines: [
    L("B", J("すみません、ICカードに千円チャージしたいです。", "すみません、アイシーカードに せんえん チャージ したいです。", "sumimasen, aishii kaado ni sen en chaaji shitai desu."), "Permisi, aku mau isi saldo kartu IC seribu yen.", "Excuse me, I'd like to top up my IC card with one thousand yen."),
    L("A", J("あちらの券売機でできますよ。お金を入れて、ICカードを置いてください。", "あちらの けんばいきで できますよ。おかねを いれて、アイシーカードを おいて ください。", "achira no kenbaiki de dekimasu yo. okane o irete, aishii kaado o oite kudasai."), "Bisa di mesin tiket sebelah sana. Masukkan uangnya, lalu taruh kartu IC-nya.", "You can do it at the ticket machine over there. Put in the money and place your IC card on it."),
    L("B", J("ありがとうございます。改札機はICカードをタッチすればいいですか。", "ありがとうございます。かいさつきは アイシーカードを タッチ すれば いいですか。", "arigatou gozaimasu. kaisatsuki wa aishii kaado o tacchi sureba ii desu ka."), "Makasih. Di gerbang tiket cukup tempel kartu IC, ya?", "Thank you. Do I just tap my IC card on the ticket gate?"),
    L("A", J("はい、そうです。わからないときは、駅員室で聞いてくださいね。", "はい、そうです。わからない ときは、えきいんしつで きいて くださいね。", "hai, sou desu. wakaranai toki wa, ekiinshitsu de kiite kudasai ne."), "Iya, betul. Kalau nggak tahu, tanya aja di ruang petugas stasiun.", "Yes, that's right. If you're not sure, please ask at the station office.")] },
  { id: "station_platform_1", room: "tr_platform", title: "JR 駅 発車案内・のりかえ案内で山手線のホーム・コインロッカー・点字ブロック・ホームドア・優先席", objects: ["tr_departure", "tr_transfer", "tr_locker", "tr_tactile", "tr_screen_door", "tr_train", "tr_priority", "tr_bench"], lines: [
    L("B", J("すみません、山手線のホームはどこですか。のりかえ案内を見てもよくわかりません。", "すみません、やまのてせんの ホームは どこですか。のりかえあんないを みても よく わかりません。", "sumimasen, yamanotesen no hoomu wa doko desu ka. norikae annai o mite mo yoku wakarimasen."), "Permisi, peron jalur Yamanote di mana? Aku sudah lihat papan transit, tapi masih kurang jelas.", "Excuse me, where is the Yamanote Line platform? I looked at the transfer sign, but I still don't quite get it."),
    L("A", J("発車案内にホームの番号が出ていますよ。その前に、コインロッカーに荷物を入れますか。", "はっしゃあんないに ホームの ばんごうが でて いますよ。その まえに、コインロッカーに にもつを いれますか。", "hassha annai ni hoomu no bangou ga dete imasu yo. sono mae ni, koin rokkaa ni nimotsu o iremasu ka."), "Nomor peronnya ada di papan keberangkatan. Sebelum itu, mau taruh barang di loker koin?", "The platform number is on the departure board. Before that, do you want to put your luggage in a coin locker?"),
    L("B", J("いいえ、大丈夫です。ホームでは点字ブロックの内側で待てばいいですか。", "いいえ、だいじょうぶです。ホームでは てんじブロックの うちがわで まてば いいですか。", "iie, daijoubu desu. hoomu de wa tenji burokku no uchigawa de mateba ii desu ka."), "Nggak usah, makasih. Di peron aku tunggu di sisi dalam ubin kuning, ya?", "No, I'm fine. On the platform, should I wait behind the tactile paving?"),
    L("A", J("はい、ホームドアが開くまで待ってください。電車の中の優先席は、必要な人にゆずってくださいね。ベンチで少し休んでもいいですよ。", "はい、ホームドアが ひらくまで まって ください。でんしゃの なかの ゆうせんせきは、ひつような ひとに ゆずって くださいね。ベンチで すこし やすんで も いいですよ。", "hai, hoomu doa ga hiraku made matte kudasai. densha no naka no yuusenseki wa, hitsuyou na hito ni yuzutte kudasai ne. benchi de sukoshi yasunde mo ii desu yo."), "Iya, tunggu sampai pintu peron terbuka. Kursi prioritas di dalam kereta tolong dikasih ke orang yang butuh, ya. Kamu juga boleh istirahat sebentar di bangku.", "Yes, please wait until the platform doors open. Please give up the priority seats on the train to people who need them. You can also rest a bit on the bench.")] },
  { id: "airport_checkin_1", room: "ar_checkin", title: "空港 チェックインカウンターで窓側の席・手荷物カウンターでスーツケース・搭乗券とパスポート", objects: ["ar_checkin", "ar_baggage", "ar_boarding_pass", "ar_passport"], lines: [
    L("A", J("こんにちは。パスポートを見せてください。", "こんにちは。パスポートを みせて ください。", "konnichiwa. pasupooto o misete kudasai."), "Halo. Tolong tunjukkan paspornya.", "Hello. Please show me your passport."),
    L("B", J("はい、これです。チェックインカウンターで窓側の席をお願いできますか。", "はい、これです。チェックインカウンターで まどがわの せきを おねがい できますか。", "hai, kore desu. chekkuin kauntaa de madogawa no seki o onegai dekimasu ka."), "Ini. Bisa minta kursi dekat jendela di konter check-in?", "Yes, here it is. Could I ask for a window seat at the check-in counter?"),
    L("A", J("はい、窓側の席にしますね。スーツケースは手荷物カウンターで預けてください。", "はい、まどがわの せきに しますね。スーツケースは てにもつカウンターで あずけて ください。", "hai, madogawa no seki ni shimasu ne. suutsukeesu wa tenimotsu kauntaa de azukete kudasai."), "Baik, aku kasih kursi dekat jendela. Kopernya tolong dititipkan di konter bagasi.", "Sure, I'll give you a window seat. Please check your suitcase at the baggage drop."),
    L("B", J("わかりました。搭乗券はここで受け取れますか。", "わかりました。とうじょうけんは ここで うけとれますか。", "wakarimashita. toujouken wa koko de uketoremasu ka."), "Oke. Boarding pass-nya bisa diambil di sini?", "Got it. Can I get my boarding pass here?"),
    L("A", J("はい、こちらが搭乗券です。搭乗口は十二番です。", "はい、こちらが とうじょうけんです。とうじょうぐちは じゅうにばんです。", "hai, kochira ga toujouken desu. toujouguchi wa juuniban desu."), "Ini boarding pass-nya. Gerbangnya nomor dua belas.", "Yes, here is your boarding pass. Your departure gate is number twelve.")] },
  { id: "airport_gate_1", room: "ar_arrival", title: "空港 保安検査・出国審査のあと搭乗口・待合席・到着後の手荷物受取と税関・空港バス", objects: ["ar_security", "ar_immigration", "ar_gate", "ar_seat", "ar_carousel", "ar_customs", "ar_kiosk", "ar_bus"], lines: [
    L("B", J("すみません、十二番の搭乗口はどこですか。保安検査と出国審査はもう終わりました。", "すみません、じゅうにばんの とうじょうぐちは どこですか。ほあんけんさと しゅっこくしんさは もう おわりました。", "sumimasen, juuniban no toujouguchi wa doko desu ka. hoan kensa to shukkoku shinsa wa mou owarimashita."), "Permisi, gerbang nomor dua belas di mana? Pemeriksaan keamanan dan imigrasi sudah selesai.", "Excuse me, where is departure gate twelve? I've already finished the security check and immigration."),
    L("A", J("まっすぐ行って右です。搭乗まで時間があるので、待合席で待ってください。", "まっすぐ いって みぎです。とうじょうまで じかんが あるので、まちあいせきで まって ください。", "massugu itte migi desu. toujou made jikan ga aru node, machiaiseki de matte kudasai."), "Jalan lurus lalu ke kanan. Masih ada waktu sebelum boarding, jadi tunggu di kursi tunggu, ya.", "Go straight and turn right. There's still time before boarding, so please wait in the gate seats."),
    L("B", J("ありがとうございます。帰りに着いたら、手荷物受取と税関はどこですか。", "ありがとうございます。かえりに ついたら、てにもつうけとりと ぜいかんは どこですか。", "arigatou gozaimasu. kaeri ni tsuitara, tenimotsu uketori to zeikan wa doko desu ka."), "Makasih. Kalau nanti pulang dan sudah mendarat, pengambilan bagasi dan bea cukai di mana?", "Thank you. When I arrive back, where are baggage claim and customs?"),
    L("A", J("到着ロビーの案内所で聞いてください。空港バスの乗り場もそこでわかりますよ。", "とうちゃくロビーの あんないじょで きいて ください。くうこうバスの のりばも そこで わかりますよ。", "touchaku robii no annaijo de kiite kudasai. kuukou basu no noriba mo soko de wakarimasu yo."), "Tanya aja di pusat informasi di lobi kedatangan. Tempat naik bus bandara juga bisa kamu tahu di sana.", "Please ask at the information desk in the arrival lobby. You can also find out where the airport bus stop is there.")] },
];
