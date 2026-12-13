// 情境對話：每個房間 2 段，A＝女聲、B＝男聲。objects 連到 3D 物品。
const J = (text, reading, romaji) => ({ text, reading, romaji });
const L = (who, ja, id, en) => ({ who, ja, id: { text: id }, en: { text: en } });
export const DIALOGUES = [
  { id: "garden_1", room: "garden", title: "庭院澆花", objects: ["flower", "watering_can", "tree"], lines: [
    L("A", J("きれいな花ですね。", "きれいな はなですね。", "kirei na hana desu ne."), "Bunganya cantik, ya.", "What pretty flowers!"),
    L("B", J("毎朝水をやります。", "まいあさ みずを やります。", "maiasa mizu o yarimasu."), "Saya siram setiap pagi.", "I water them every morning."),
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
  { id: "bedroom_1", room: "bedroom", title: "讀書用電腦", objects: ["desk", "book", "computer"], lines: [
    L("A", J("机で本を読んでいますか。", "つくえで ほんを よんで いますか。", "tsukue de hon o yonde imasu ka."), "Kamu lagi baca buku di meja?", "Are you reading at your desk?"),
    L("B", J("いいえ、パソコンを使っています。", "いいえ、パソコンを つかって います。", "iie, pasokon o tsukatte imasu."), "Nggak, aku lagi pakai komputer.", "No, I'm using the computer."),
    L("A", J("宿題ですか。", "しゅくだいですか。", "shukudai desu ka."), "Lagi ngerjain PR?", "Is it homework?"),
    L("B", J("はい、明日までです。", "はい、あしたまでです。", "hai, ashita made desu."), "Iya, harus selesai besok.", "Yeah, it's due tomorrow.")] },
  { id: "bedroom_2", room: "bedroom", title: "準備睡覺", objects: ["bed", "pillow"], lines: [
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
];
