// 情境對話：每個房間 2 段，A＝女聲、B＝男聲。objects 連到 3D 物品。
const J = (text, reading, romaji) => ({ text, reading, romaji });
const L = (who, zh, ja, id, en) => ({ who, zh, ja, id: { text: id }, en: { text: en } });
export const DIALOGUES = [
  { id: "entrance_1", room: "entrance", title: "回家打招呼", objects: ["door", "shoes", "shoe_rack"], lines: [
    L("A", "我回來了。", J("ただいま。", "ただいま。", "tadaima."), "Aku pulang!", "I'm home!"),
    L("B", "歡迎回來。", J("おかえりなさい。", "おかえりなさい。", "okaerinasai."), "Eh, sudah pulang!", "Welcome back!"),
    L("B", "請把鞋子放進鞋櫃。", J("靴は靴箱に入れてください。", "くつは くつばこに いれて ください。", "kutsu wa kutsubako ni irete kudasai."), "Sepatunya taruh di rak sepatu, ya.", "Put your shoes in the shoe rack, please."),
    L("A", "好，知道了。", J("はい、わかりました。", "はい、わかりました。", "hai, wakarimashita."), "Oke, siap.", "Okay, got it.")] },
  { id: "entrance_2", room: "entrance", title: "出門前", objects: ["keys", "umbrella", "door"], lines: [
    L("A", "我出門了。", J("いってきます。", "いってきます。", "ittekimasu."), "Aku berangkat dulu, ya.", "I'm heading out!"),
    L("B", "鑰匙和雨傘帶了嗎？", J("鍵と傘を持ちましたか。", "かぎと かさを もちましたか。", "kagi to kasa o mochimashita ka."), "Kunci sama payung sudah dibawa?", "Have you got your keys and umbrella?"),
    L("A", "啊，忘了帶傘。", J("あ、傘を忘れました。", "あ、かさを わすれました。", "a, kasa o wasuremashita."), "Aduh, payungnya lupa.", "Oh, I forgot my umbrella."),
    L("B", "今天會下雨喔。路上小心。", J("今日は雨ですよ。いってらっしゃい。", "きょうは あめですよ。いってらっしゃい。", "kyou wa ame desu yo. itterasshai."), "Hari ini hujan, lho. Hati-hati di jalan!", "It's going to rain today. Take care!")] },
  { id: "living_1", room: "living", title: "客廳休息", objects: ["sofa", "tv"], lines: [
    L("A", "請坐沙發。", J("どうぞ、ソファに座ってください。", "どうぞ、ソファに すわって ください。", "douzo, sofa ni suwatte kudasai."), "Silakan duduk di sofa.", "Come in, have a seat on the sofa."),
    L("B", "謝謝。", J("ありがとうございます。", "ありがとうございます。", "arigatou gozaimasu."), "Terima kasih.", "Thank you."),
    L("A", "要看電視嗎？", J("テレビを見ますか。", "テレビを みますか。", "terebi o mimasu ka."), "Mau nonton TV?", "Do you want to watch TV?"),
    L("B", "好，我想看。", J("はい、見たいです。", "はい、みたいです。", "hai, mitai desu."), "Iya, mau.", "Sure, I'd love to.")] },
  { id: "living_2", room: "living", title: "問時間與開燈", objects: ["clock", "lamp", "window"], lines: [
    L("A", "現在幾點了？", J("今何時ですか。", "いま なんじですか。", "ima nanji desu ka."), "Sekarang jam berapa?", "What time is it now?"),
    L("B", "六點半。", J("六時半です。", "ろくじはんです。", "rokuji han desu."), "Jam setengah tujuh.", "It's six thirty."),
    L("A", "有點暗耶。", J("ちょっと暗いですね。", "ちょっと くらいですね。", "chotto kurai desu ne."), "Agak gelap, ya.", "It's a bit dark in here."),
    L("B", "我來開電燈。", J("電気をつけますね。", "でんきを つけますね。", "denki o tsukemasu ne."), "Aku nyalakan lampunya, ya.", "I'll turn on the light.")] },
  { id: "kitchen_1", room: "kitchen", title: "找吃的", objects: ["fridge", "apple"], lines: [
    L("A", "肚子餓了。", J("おなかがすきました。", "おなかが すきました。", "onaka ga sukimashita."), "Aku lapar.", "I'm hungry."),
    L("B", "要吃點什麼嗎？", J("何か食べますか。", "なにか たべますか。", "nanika tabemasu ka."), "Mau makan sesuatu?", "Want something to eat?"),
    L("A", "冰箱裡有蘋果嗎？", J("冷蔵庫にりんごがありますか。", "れいぞうこに りんごが ありますか。", "reizouko ni ringo ga arimasu ka."), "Di kulkas ada apel?", "Are there any apples in the fridge?"),
    L("B", "有喔，請吃。", J("はい、ありますよ。どうぞ。", "はい、ありますよ。どうぞ。", "hai, arimasu yo. douzo."), "Ada, kok. Silakan.", "Yes, there are. Help yourself!")] },
  { id: "kitchen_2", room: "kitchen", title: "喝水與做菜", objects: ["cup", "pot", "stove"], lines: [
    L("A", "不好意思，請給我一杯水。", J("すみません、水を一杯ください。", "すみません、みずを いっぱい ください。", "sumimasen, mizu o ippai kudasai."), "Permisi, minta segelas air.", "Excuse me, could I have a glass of water?"),
    L("B", "來，請用。杯子是這個。", J("はい、どうぞ。コップはこれです。", "はい、どうぞ。コップは これです。", "hai, douzo. koppu wa kore desu."), "Ini, silakan. Gelasnya yang ini.", "Here you go. Here's a cup."),
    L("A", "晚餐吃什麼？", J("晩ごはんは何ですか。", "ばんごはんは なんですか。", "bangohan wa nan desu ka."), "Makan malamnya apa?", "What's for dinner?"),
    L("B", "咖哩。鍋子在瓦斯爐上喔。", J("カレーです。鍋はコンロの上ですよ。", "カレーです。なべは コンロの うえですよ。", "karee desu. nabe wa konro no ue desu yo."), "Kari. Pancinya di atas kompor.", "Curry. The pot's on the stove.")] },
  { id: "bedroom_1", room: "bedroom", title: "讀書用電腦", objects: ["desk", "book", "computer"], lines: [
    L("A", "你在書桌前看書嗎？", J("机で本を読んでいますか。", "つくえで ほんを よんで いますか。", "tsukue de hon o yonde imasu ka."), "Kamu lagi baca buku di meja?", "Are you reading at your desk?"),
    L("B", "不是，我在用電腦。", J("いいえ、パソコンを使っています。", "いいえ、パソコンを つかって います。", "iie, pasokon o tsukatte imasu."), "Nggak, aku lagi pakai komputer.", "No, I'm using the computer."),
    L("A", "是功課嗎？", J("宿題ですか。", "しゅくだいですか。", "shukudai desu ka."), "Lagi ngerjain PR?", "Is it homework?"),
    L("B", "對，明天要交。", J("はい、明日までです。", "はい、あしたまでです。", "hai, ashita made desu."), "Iya, harus selesai besok.", "Yeah, it's due tomorrow.")] },
  { id: "bedroom_2", room: "bedroom", title: "準備睡覺", objects: ["bed", "pillow"], lines: [
    L("A", "已經十一點了喔。", J("もう十一時ですよ。", "もう じゅういちじですよ。", "mou juuichiji desu yo."), "Sudah jam sebelas, lho.", "It's already eleven."),
    L("B", "對耶，我要睡了。", J("そうですね。もう寝ます。", "そうですね。もう ねます。", "sou desu ne. mou nemasu."), "Iya, aku tidur sekarang.", "You're right. I'm going to bed."),
    L("A", "枕頭在床上喔。", J("枕はベッドの上にありますよ。", "まくらは ベッドの うえに ありますよ。", "makura wa beddo no ue ni arimasu yo."), "Bantalnya ada di atas tempat tidur.", "Your pillow's on the bed."),
    L("B", "謝謝，晚安。", J("ありがとう。おやすみなさい。", "ありがとう。おやすみなさい。", "arigatou. oyasuminasai."), "Makasih. Selamat tidur.", "Thanks. Good night!")] },
  { id: "bathroom_1", room: "bathroom", title: "問廁所位置", objects: ["toilet", "washbasin", "towel"], lines: [
    L("A", "請問廁所在哪裡？", J("すみません、トイレはどこですか。", "すみません、トイレは どこですか。", "sumimasen, toire wa doko desu ka."), "Permisi, toiletnya di mana?", "Excuse me, where's the bathroom?"),
    L("B", "在那邊。", J("あそこです。", "あそこです。", "asoko desu."), "Di sana.", "It's over there."),
    L("A", "謝謝。", J("ありがとうございます。", "ありがとうございます。", "arigatou gozaimasu."), "Terima kasih.", "Thank you."),
    L("B", "洗手台上有毛巾喔。", J("タオルは洗面台の上にありますよ。", "タオルは せんめんだいの うえに ありますよ。", "taoru wa senmendai no ue ni arimasu yo."), "Handuknya ada di atas wastafel.", "There's a towel by the washbasin.")] },
  { id: "bathroom_2", room: "bathroom", title: "刷牙洗澡", objects: ["toothbrush", "shower", "washbasin"], lines: [
    L("A", "我現在要刷牙和淋浴。", J("今から歯を磨いて、シャワーを浴びます。", "いまから はを みがいて、シャワーを あびます。", "ima kara ha o migaite, shawaa o abimasu."), "Aku mau sikat gigi terus mandi.", "I'm going to brush my teeth and take a shower."),
    L("B", "好。", J("わかりました。", "わかりました。", "wakarimashita."), "Oke.", "Okay."),
    L("A", "我的牙刷在哪裡？", J("私の歯ブラシはどこですか。", "わたしの はブラシは どこですか。", "watashi no haburashi wa doko desu ka."), "Sikat gigiku di mana?", "Where's my toothbrush?"),
    L("B", "在洗手台上的杯子裡。", J("洗面台の上のコップの中です。", "せんめんだいの うえの コップの なかです。", "senmendai no ue no koppu no naka desu."), "Di dalam gelas di atas wastafel.", "It's in the cup on the washbasin.")] },
];
