/* ゼロから5言語：フレーズデータ
   1行 = 同じ日本語を5言語で。zh=簡体字+拼音 / tw=台湾語(台語)の漢字+台羅(Tâi-lô)
   note は言語ごとの補足（男女で形が変わる など） */
window.PG_LANGS = [
  { id:"en", name:"英語",   short:"EN", flag:"🇺🇸", pet:"🗽", color:"#5ec8ff", ex:["問題ないよ","No problem."], tts:"en-US", sr:"en-US" },
  { id:"zh", name:"中国語", short:"中", flag:"🇨🇳", pet:"🐼", color:"#ff7a93", ex:["問題ないよ","没问题。","méi wèntí"], tts:"zh-CN", sr:"zh-CN" },
  { id:"tw", name:"台湾語", short:"台", flag:"🇹🇼", pet:"🧋", color:"#3cc4a6", ex:["問題ないよ","無問題。","Bô būn-tê."], tts:null,    sr:null },
  { id:"es", name:"スペイン語", short:"ES", flag:"🇪🇸", pet:"🌞", color:"#ffa630", ex:["問題ないよ","No pasa nada."], tts:"es-ES", sr:"es-ES" },
  { id:"ko", name:"韓国語", short:"韓", flag:"🇰🇷", pet:"🐯", color:"#b07cff", ex:["問題ないよ","괜찮아요.","gwaenchanayo"], tts:"ko-KR", sr:"ko-KR" },
  { id:"de", name:"ドイツ語", short:"DE", flag:"🇩🇪", pet:"🥨", color:"#7b8cff", ex:["問題ないよ","Kein Problem."], tts:"de-DE", sr:"de-DE" }
];

window.PG_UNITS = [
  { id:"g", title:"あいさつ", icon:"👋" },
  { id:"s", title:"自己紹介", icon:"🙂" },
  { id:"h", title:"困ったとき", icon:"🆘" },
  { id:"f", title:"食事・買い物", icon:"🍜" },
  { id:"e", title:"気持ち・日常", icon:"💬" },
  { id:"n", title:"数字・時間", icon:"🔢" }
];

/* t: [本文, 読み(中・台のみ)] */
window.PG_PHRASES = [
  // あいさつ
  { id:"g1", u:"g", ja:"こんにちは", en:["Hello."], zh:["你好。","nǐ hǎo"], tw:["你好。","Lí hó."], es:["Hola."], de:["Hallo."], ko:["안녕하세요.","annyeonghaseyo"] },
  { id:"g2", u:"g", ja:"おはようございます", en:["Good morning."], zh:["早上好。","zǎoshang hǎo"], tw:["敖早。","Gâu-tsá."], es:["Buenos días."], de:["Guten Morgen."], ko:["좋은 아침이에요.","joeun achimieyo"] },
  { id:"g3", u:"g", ja:"ありがとう", en:["Thank you."], zh:["谢谢。","xièxie"], tw:["多謝。","To-siā."], es:["Gracias."], de:["Danke."], ko:["감사합니다.","gamsahamnida"] },
  { id:"g4", u:"g", ja:"どういたしまして", en:["You're welcome."], zh:["不客气。","bú kèqi"], tw:["免客氣。","Bián khè-khì."], es:["De nada."], de:["Bitte schön."], ko:["천만에요.","cheonmaneyo"] },
  { id:"g5", u:"g", ja:"すみません（ごめんなさい）", en:["I'm sorry."], zh:["不好意思。","bù hǎoyìsi"], tw:["歹勢。","Pháinn-sè."], es:["Perdón."], de:["Entschuldigung."], ko:["죄송합니다.","joesonghamnida"] },
  { id:"g6", u:"g", ja:"さようなら", en:["Goodbye."], zh:["再见。","zàijiàn"], tw:["再會。","Tsài-huē."], es:["Adiós."], de:["Tschüss."], ko:["안녕히 계세요.","annyeonghi gyeseyo"] , note:{ ko:"自分が去るとき。残る人に言うなら 안녕히 가세요（annyeonghi gaseyo）" }},
  { id:"g7", u:"g", ja:"はい、そうです", en:["Yes, that's right."], zh:["对，是的。","duì, shì de"], tw:["著，是按呢。","Tio̍h, sī án-ne."], es:["Sí, así es."], de:["Ja, genau."], ko:["네, 맞아요.","ne, majayo"] },
  { id:"g8", u:"g", ja:"いいえ、違います", en:["No, that's not right."], zh:["不，不是。","bù, bú shì"], tw:["毋是。","M̄-sī."], es:["No, no es así."], de:["Nein, das stimmt nicht."], ko:["아니요, 아니에요.","aniyo, anieyo"] },
  { id:"g9", u:"g", ja:"大丈夫です", en:["It's okay."], zh:["没关系。","méi guānxi"], tw:["無要緊。","Bô-iàu-kín."], es:["Está bien."], de:["Kein Problem."], ko:["괜찮아요.","gwaenchanayo"] },
  { id:"g10", u:"g", ja:"ご飯食べた？（あいさつ）", en:["Have you eaten yet?"], zh:["你吃饭了吗？","nǐ chīfàn le ma"], tw:["食飽未？","Tsia̍h-pá--buē?"], es:["¿Ya comiste?"], de:["Hast du schon gegessen?"], ko:["밥 먹었어요?","bap meogeosseoyo?"],
    note:{ ko:"韓国でもよく使うあいさつ", tw:"台湾では定番のあいさつ。「食飽矣（Tsia̍h-pá--ah. 食べたよ）」と返す" } },

  // 自己紹介
  { id:"s1", u:"s", ja:"はじめまして", en:["Nice to meet you."], zh:["很高兴认识你。","hěn gāoxìng rènshi nǐ"], tw:["真歡喜熟似你。","Tsin huann-hí si̍k-sāi lí."], es:["Mucho gusto."], de:["Freut mich."], ko:["처음 뵙겠습니다.","cheoeum boepgetseumnida"] },
  { id:"s2", u:"s", ja:"お名前は？", en:["What's your name?"], zh:["你叫什么名字？","nǐ jiào shénme míngzi"], tw:["你叫啥物名？","Lí kiò siánn-mih miâ?"], es:["¿Cómo te llamas?"], de:["Wie heißt du?"], ko:["이름이 뭐예요?","ireumi mwoyeyo?"] },
  { id:"s3", u:"s", ja:"私の名前は＿＿です", en:["My name is ___."], zh:["我叫＿＿。","wǒ jiào ___"], tw:["我叫做＿＿。","Guá kiò-tsò ___."], es:["Me llamo ___."], de:["Ich heiße ___."], ko:["제 이름은 ＿＿예요.","je ireumeun ___yeyo"],
    note:{ ko:"名前がパッチム（子音）で終わるなら 이에요", all:"＿＿に自分の名前を入れて言う" } },
  { id:"s4", u:"s", ja:"日本人です", en:["I'm Japanese."], zh:["我是日本人。","wǒ shì Rìběnrén"], tw:["我是日本人。","Guá sī Ji̍t-pún-lâng."], es:["Soy japonés."], de:["Ich bin Japaner."], ko:["일본 사람이에요.","ilbon saramieyo"],
    note:{ es:"女性なら japonesa", de:"女性なら Japanerin" } },
  { id:"s5", u:"s", ja:"日本から来ました", en:["I'm from Japan."], zh:["我来自日本。","wǒ láizì Rìběn"], tw:["我對日本來的。","Guá uì Ji̍t-pún lâi--ê."], es:["Soy de Japón."], de:["Ich komme aus Japan."], ko:["일본에서 왔어요.","ilboneseo wasseoyo"] },
  { id:"s6", u:"s", ja:"どこから来たの？", en:["Where are you from?"], zh:["你是哪里人？","nǐ shì nǎlǐ rén"], tw:["你是佗位的人？","Lí sī tó-uī ê lâng?"], es:["¿De dónde eres?"], de:["Woher kommst du?"], ko:["어디에서 왔어요?","eodieseo wasseoyo?"] },
  { id:"s7", u:"s", ja:"私は医者です", en:["I'm a doctor."], zh:["我是医生。","wǒ shì yīshēng"], tw:["我是醫生。","Guá sī i-sing."], es:["Soy médico."], de:["Ich bin Arzt."], ko:["저는 의사예요.","jeoneun uisayeyo"],
    note:{ es:"女性なら médica", de:"女性なら Ärztin" } },
  { id:"s8", u:"s", ja:"（この言葉）を勉強しています", en:["I'm learning English."], zh:["我在学中文。","wǒ zài xué Zhōngwén"], tw:["我咧學台語。","Guá teh o̍h Tâi-gí."], es:["Estoy aprendiendo español."], de:["Ich lerne Deutsch."], ko:["한국어를 공부하고 있어요.","hangugeoreul gongbuhago isseoyo"] },
  { id:"s9", u:"s", ja:"少しだけ話せます", en:["I can speak a little."], zh:["我会说一点儿。","wǒ huì shuō yìdiǎnr"], tw:["我會曉講一屑仔。","Guá ē-hiáu kóng tsi̍t-sut-á."], es:["Hablo un poco."], de:["Ich spreche ein bisschen."], ko:["조금 할 수 있어요.","jogeum hal su isseoyo"] },

  // 困ったとき
  { id:"h1", u:"h", ja:"わかりません（聞き取れない）", en:["Sorry, I don't understand."], zh:["我听不懂。","wǒ tīng bu dǒng"], tw:["我聽無。","Guá thiann-bô."], es:["No entiendo."], de:["Ich verstehe nicht."], ko:["못 알아들었어요.","mot aradeureosseoyo"] },
  { id:"h2", u:"h", ja:"もう一度言ってください", en:["Could you say that again?"], zh:["请再说一遍。","qǐng zài shuō yí biàn"], tw:["請閣講一擺。","Tshiánn koh kóng tsi̍t-pái."], es:["¿Puede repetir, por favor?"], de:["Noch einmal, bitte."], ko:["다시 한번 말해 주세요.","dasi hanbeon malhae juseyo"] },
  { id:"h3", u:"h", ja:"ゆっくり話してください", en:["Please speak slowly."], zh:["请说慢一点儿。","qǐng shuō màn yìdiǎnr"], tw:["請講較慢咧。","Tshiánn kóng khah bān--leh."], es:["Más despacio, por favor."], de:["Bitte langsamer."], ko:["천천히 말해 주세요.","cheoncheonhi malhae juseyo"] },
  { id:"h4", u:"h", ja:"トイレはどこですか？", en:["Where is the restroom?"], zh:["洗手间在哪里？","xǐshǒujiān zài nǎlǐ"], tw:["便所佇佗位？","Piān-sóo tī tó-uī?"], es:["¿Dónde está el baño?"], de:["Wo ist die Toilette?"], ko:["화장실이 어디예요?","hwajangsiri eodiyeyo?"] },
  { id:"h5", u:"h", ja:"これは何ですか？", en:["What is this?"], zh:["这是什么？","zhè shì shénme"], tw:["這是啥物？","Tse sī siánn-mih?"], es:["¿Qué es esto?"], de:["Was ist das?"], ko:["이게 뭐예요?","ige mwoyeyo?"] },
  { id:"h6", u:"h", ja:"これは（この言葉）で何と言いますか？", en:["How do you say this in English?"], zh:["这个用中文怎么说？","zhège yòng Zhōngwén zěnme shuō"], tw:["這台語按怎講？","Tse Tâi-gí án-tsuánn kóng?"], es:["¿Cómo se dice esto en español?"], de:["Wie sagt man das auf Deutsch?"], ko:["이건 한국어로 뭐라고 해요?","igeon hangugeoro mworago haeyo?"] },
  { id:"h7", u:"h", ja:"日本語を話せますか？", en:["Do you speak Japanese?"], zh:["你会说日语吗？","nǐ huì shuō Rìyǔ ma"], tw:["你會曉講日語無？","Lí ē-hiáu kóng Ji̍t-gí--bô?"], es:["¿Hablas japonés?"], de:["Sprichst du Japanisch?"], ko:["일본어 할 수 있어요?","ilboneo hal su isseoyo?"] },
  { id:"h8", u:"h", ja:"手伝ってください", en:["Could you help me?"], zh:["请帮帮我。","qǐng bāngbang wǒ"], tw:["請共我鬥相共。","Tshiánn kā guá tàu-sann-kāng."], es:["¿Me puede ayudar?"], de:["Können Sie mir helfen?"], ko:["좀 도와주세요.","jom dowajuseyo"] },

  // 食事・買い物
  { id:"f1", u:"f", ja:"これをください", en:["I'll have this, please."], zh:["我要这个。","wǒ yào zhège"], tw:["我欲這个。","Guá beh tsit-ê."], es:["Quiero esto, por favor."], de:["Ich nehme das hier, bitte."], ko:["이거 주세요.","igeo juseyo"] },
  { id:"f2", u:"f", ja:"いくらですか？", en:["How much is it?"], zh:["多少钱？","duōshao qián"], tw:["偌濟錢？","Guā-tsē tsînn?"], es:["¿Cuánto cuesta?"], de:["Wie viel kostet das?"], ko:["얼마예요?","eolmayeyo?"] },
  { id:"f3", u:"f", ja:"おいしい！", en:["It's delicious!"], zh:["很好吃！","hěn hǎochī"], tw:["真好食！","Tsin hó-tsia̍h!"], es:["¡Está delicioso!"], de:["Das ist lecker!"], ko:["맛있어요!","masisseoyo!"] },
  { id:"f4", u:"f", ja:"お水をください", en:["Can I have some water, please?"], zh:["请给我一杯水。","qǐng gěi wǒ yì bēi shuǐ"], tw:["請予我一杯水。","Tshiánn hōo guá tsi̍t pue tsuí."], es:["Agua, por favor."], de:["Ein Wasser, bitte."], ko:["물 좀 주세요.","mul jom juseyo"] },
  { id:"f5", u:"f", ja:"メニューをください", en:["Can I see the menu?"], zh:["请给我菜单。","qǐng gěi wǒ càidān"], tw:["請予我菜單。","Tshiánn hōo guá tshài-tuann."], es:["La carta, por favor."], de:["Die Speisekarte, bitte."], ko:["메뉴판 주세요.","menyupan juseyo"] },
  { id:"f6", u:"f", ja:"お会計をお願いします", en:["Check, please."], zh:["买单。","mǎidān"], tw:["我欲算數。","Guá beh sǹg-siàu."], es:["La cuenta, por favor."], de:["Die Rechnung, bitte."], ko:["계산해 주세요.","gyesanhae juseyo"] },
  { id:"f7", u:"f", ja:"乾杯！", en:["Cheers!"], zh:["干杯！","gānbēi"], tw:["乾杯！","Kan-poe!"], es:["¡Salud!"], de:["Prost!"], ko:["건배!","geonbae!"] },
  { id:"f8", u:"f", ja:"お腹すいた", en:["I'm hungry."], zh:["我饿了。","wǒ è le"], tw:["我腹肚枵矣。","Guá pak-tóo iau--ah."], es:["Tengo hambre."], de:["Ich habe Hunger."], ko:["배고파요.","baegopayo"] },

  // 気持ち・日常
  { id:"e1", u:"e", ja:"楽しい！", en:["This is fun!"], zh:["真好玩！","zhēn hǎowán"], tw:["真心適！","Tsin sim-sik!"], es:["¡Qué divertido!"], de:["Das macht Spaß!"], ko:["재미있어요!","jaemiisseoyo!"] },
  { id:"e2", u:"e", ja:"疲れた", en:["I'm tired."], zh:["我累了。","wǒ lèi le"], tw:["我真忝。","Guá tsin thiám."], es:["Estoy cansado."], de:["Ich bin müde."], ko:["피곤해요.","pigonhaeyo"],
    note:{ es:"女性なら cansada" } },
  { id:"e3", u:"e", ja:"これ好き", en:["I like this."], zh:["我很喜欢这个。","wǒ hěn xǐhuan zhège"], tw:["我真佮意這个。","Guá tsin kah-ì tsit-ê."], es:["Me gusta esto."], de:["Das gefällt mir."], ko:["이거 좋아요.","igeo joayo"] },
  { id:"e4", u:"e", ja:"いいね！", en:["Sounds good!"], zh:["太好了！","tài hǎo le"], tw:["真好！","Tsin hó!"], es:["¡Qué bien!"], de:["Super!"], ko:["좋아요!","joayo!"] },
  { id:"e5", u:"e", ja:"本当に？", en:["Really?"], zh:["真的吗？","zhēn de ma"], tw:["敢有影？","Kám ū-iánn?"], es:["¿En serio?"], de:["Wirklich?"], ko:["진짜요?","jinjjayo?"] },
  { id:"e6", u:"e", ja:"今日は暑いね", en:["It's hot today."], zh:["今天很热。","jīntiān hěn rè"], tw:["今仔日真熱。","Kin-á-ji̍t tsin jua̍h."], es:["Hoy hace calor."], de:["Heute ist es heiß."], ko:["오늘 덥네요.","oneul deomneyo"] },
  { id:"e7", u:"e", ja:"また明日", en:["See you tomorrow."], zh:["明天见。","míngtiān jiàn"], tw:["明仔載見。","Bîn-á-tsài kìnn."], es:["Hasta mañana."], de:["Bis morgen."], ko:["내일 봐요.","naeil bwayo"] },
  { id:"e8", u:"e", ja:"おやすみなさい", en:["Good night."], zh:["晚安。","wǎn'ān"], tw:["暗安。","Àm-an."], es:["Buenas noches."], de:["Gute Nacht."], ko:["안녕히 주무세요.","annyeonghi jumuseyo"] },

  // 数字・時間
  { id:"n1", u:"n", ja:"1・2・3・4・5", en:["One, two, three, four, five."], zh:["一、二、三、四、五","yī, èr, sān, sì, wǔ"], tw:["一、二、三、四、五","tsi̍t, nn̄g, sann, sì, gōo"], es:["Uno, dos, tres, cuatro, cinco."], de:["Eins, zwei, drei, vier, fünf."], ko:["하나, 둘, 셋, 넷, 다섯","hana, dul, set, net, daseot"],
    note:{ ko:"数字は2系統。これは固有語（物を数える・時刻の「時」）。値段や日付は漢字語 일 il・이 i・삼 sam…", zh:"数えるときの「2」は èr、ものの数は 两 liǎng（两个）", tw:"これは物の数え方。番号を読むときは 一 it・二 jī…と読み方が変わる" } },
  { id:"n2", u:"n", ja:"6・7・8・9・10", en:["Six, seven, eight, nine, ten."], zh:["六、七、八、九、十","liù, qī, bā, jiǔ, shí"], tw:["六、七、八、九、十","la̍k, tshit, peh, káu, tsa̍p"], es:["Seis, siete, ocho, nueve, diez."], de:["Sechs, sieben, acht, neun, zehn."], ko:["여섯, 일곱, 여덟, 아홉, 열","yeoseot, ilgop, yeodeol, ahop, yeol"] },
  { id:"n3", u:"n", ja:"今、何時？", en:["What time is it?"], zh:["现在几点？","xiànzài jǐ diǎn"], tw:["這馬幾點？","Tsit-má kuí tiám?"], es:["¿Qué hora es?"], de:["Wie spät ist es?"], ko:["지금 몇 시예요?","jigeum myeot siyeyo?"] },
  { id:"n4", u:"n", ja:"今日", en:["today"], zh:["今天","jīntiān"], tw:["今仔日","kin-á-ji̍t"], es:["hoy"], de:["heute"], ko:["오늘","oneul"] },
  { id:"n5", u:"n", ja:"明日", en:["tomorrow"], zh:["明天","míngtiān"], tw:["明仔載","bîn-á-tsài"], es:["mañana"], de:["morgen"], ko:["내일","naeil"] }
];

/* 発音のきほん（言語ごと）。say はタップで読み上げる例 */
window.PG_SOUNDS = {
  en: { lead:"英語はカタカナとの違いを知るのが近道。完璧より「通じる」が目標。",
    items:[
      { h:"強く・弱くのリズム", p:"大事な語を強く長く、それ以外は弱く短く。日本語のように全部を同じ強さで言わない。", say:["I WANT to GO HOME."] },
      { h:"L と R", p:"L は舌先を上の歯ぐきにつける。R は舌をどこにもつけず、少し奥に引く。", say:["light","right","glass","grass"] },
      { h:"TH", p:"舌先を上の歯に軽く当てて息を出す。「ス」「ズ」で代用しない。", say:["think","this","thank you"] },
      { h:"音がつながる", p:"単語の終わりの子音と次の母音はつなげて言う。", say:["Check it out.","Can I have some water?"] }
    ]},
  zh: { lead:"中国語は声調（音の高さの動き）で意味が変わる。最初の1〜2週間は声調にいちばん時間を使う価値がある。",
    items:[
      { h:"4つの声調", p:"1声：高く平ら ／ 2声：下から上へ ／ 3声：低く抑える ／ 4声：上から一気に下げる。", say:["妈","麻","马","骂"] },
      { h:"3声が続くと", p:"3声＋3声は、前が2声に変わる（你好 nǐ hǎo → ní hǎo のように聞こえる）。", say:["你好","很好"] },
      { h:"そり舌音 zh ch sh r", p:"舌先を少し上に反らせて言う。z c s（舌は平ら）と区別する。", say:["知道","吃饭","是","日本"] },
      { h:"ü と x q j", p:"ü は「イ」の口で「ウ」。x q j の後の u は ü の音。", say:["绿","去","学"] }
    ]},
  tw: { lead:"台湾語（台語）はブラウザの読み上げ音声がないため、このアプリでは文字と台羅（ローマ字）で覚えます。音は下の辞典やYouTubeで耳から入れて、まねて声に出すのがおすすめ。",
    items:[
      { h:"声調が7つ", p:"台羅は記号で声調を表す：a（1声）á（2）à（3）ah（4）â（5）ā（7）a̍h（8）。", say:[] },
      { h:"変調（後ろ以外は調子が変わる）", p:"ことばの最後の音節以外は声調が決まった形に変わる。例：好食 hó-tsia̍h の hó は変調して読む。最初は「最後の音節だけ本来の声調」と覚える。", say:[] },
      { h:"鼻にかかる音 nn", p:"台羅の nn は前の母音を鼻に抜く印（例：sann 三、tsînn 錢）。", say:[] },
      { h:"ts / tsh / ph / th / kh", p:"h が付くと息を強く出す（有気音）。ts は「ツ」、tsh は息の強い「ツ」。", say:[] }
    ],
    links:[ { t:"教育部 臺灣台語常用詞辭典（音声あり）", u:"https://sutian.moe.edu.tw/" } ] },
  es: { lead:"スペイン語はほぼローマ字読みでOK。日本人にとって発音のハードルが低い言語。",
    items:[
      { h:"アクセントの位置", p:"母音・n・s で終わる語は後ろから2番目、それ以外は最後を強く。例外はアクセント記号（á）が付く。", say:["hola","español","japonés"] },
      { h:"r と rr", p:"r は舌を1回はじく（日本語のラ行に近い）。rr と語頭の r は舌を震わせる巻き舌。", say:["pero","perro","Roma"] },
      { h:"j と g", p:"j は喉の奥の強い「ハ」。ge, gi も同じ音。", say:["Japón","gente"] },
      { h:"ll と ñ", p:"ll はおおむね「ジャ／ヤ」、ñ は「ニャ」。", say:["me llamo","mañana","España"] }
    ]},
  ko: { lead:"韓国語は語順・助詞が日本語とほぼ同じで、漢字語も似た音が多い。文字（ハングル）は子音＋母音の組み合わせなので、仕組みがわかれば数日で読めるようになる。",
    items:[
      { h:"ハングルは組み合わせ文字", p:"ㄱ(k)＋ㅏ(a)＝가(ka)。子音と母音のパーツの組み合わせで1文字になる。", say:["가","나","다","마"] },
      { h:"平音・激音・濃音", p:"同じ「カ」でも3種類：가（やわらかい）・카（息を強く出す）・까（息を止めて詰まる）。", say:["가","카","까"] },
      { h:"パッチム（下の子音）", p:"文字の下につく子音。밥（パプ）の最後の p は口を閉じたまま止める。", say:["밥","맛","산"] },
      { h:"音がつながる（連音化）", p:"パッチムの次が母音だと、つなげて読む：먹어요→머거요、한국어→한구거。", say:["먹어요","한국어","음악"] }
    ]},
  de: { lead:"ドイツ語も書いたとおりに読む規則がはっきりしていて、ルールを覚えれば初めての単語も読める。",
    items:[
      { h:"ä ö ü", p:"ä は「エ」、ö は「エ」の口で「オ」、ü は「イ」の口で「ウ」。", say:["Käse","schön","müde"] },
      { h:"ei と ie", p:"ei は「アイ」、ie は「イー」。逆にしない。", say:["drei","Bier","Wien"] },
      { h:"ch", p:"a o u の後は喉の奥の「ハ」、それ以外は「ヒ」に近い音。", say:["acht","ich","Milch"] },
      { h:"語末の b d g", p:"語末では p t k の音になる（Tag はターク）。w は「ヴ」、v は「フ」、z は「ツ」。", say:["Tag","Abend","Wasser","zehn"] }
    ]}
};

/* しくみ（ロジック）：ユニットのフレーズを全部「聞いて覚え始めた」あとに開く。音が先、理屈はあと */
window.PG_LOGIC = {
  zh:{
    g:["你好＝你（あなた）＋好（よい）。漢字1字ずつに意味があるので、分けて見ると覚えやすい。","「不」は否定。後ろが4声だと bú に変わる（不客气 bú kèqi、不是 bú shì）。","再见＝再（また）＋见（会う）。"],
    s:["「A 是 B」＝AはBです。動詞は主語で形が変わらない（我是／你是／他是 すべて同じ）。","語順は英語と同じ「主語→動詞→目的語」（我学中文＝私は中国語を学ぶ）。","疑問文は文末に「吗」を付けるだけ。聞きたい所に「什么（なに）」「哪里（どこ）」を置く方法もある（你叫什么名字？）。"],
    h:["「请」＋動詞＝〜してください（请再说一遍）。","「在」＝〜にある・いる（洗手间在哪里？）。","听不懂＝听（聞く）＋不＋懂（わかる）：聞いてもわからない。動詞＋不＋結果で「〜しても…できない」。"],
    f:["「要」＝欲しい・〜にする（我要这个）。「给我」＝私にください。","数＋量詞＋名詞：一杯水（1杯の水）。中国語は数えるときに量詞が必ず入る。","形容詞の前にはふつう「很」を置く（很好吃）。「とても」の意味は弱い。"],
    e:["文末の「了」＝状態が変わった（饿了＝お腹がすいた、累了＝疲れた）。","「太〜了」＝すごく〜（太好了！）。「真〜」＝本当に〜（真好玩）。","時を表す語（今天・明天）は動詞より前に置く。"],
    n:["11以降は組み合わせるだけ：十一＝11、二十＝20、二十五＝25。","「几」＝いくつ（几点？＝何時？）。小さい数を聞くときに使う。","ものの数の「2」は 两 liǎng（两个人＝2人）。"]
  },
  tw:{
    g:["中国語と同じ漢字でも、読み方も言い回しも別の言葉。多謝・歹勢・再會など日常語は台湾語独自。","否定は3つを使い分ける：毋 m̄（〜ではない）、無 bô（ない）、袂 bē（〜できない）。毋是＝違う、無要緊＝大丈夫。","食飽未？の「未 buē」は「もう〜した？」の疑問。"],
    s:["「是 sī」＝です（我是日本人）。","疑問は文末に「--無 bô」を付ける（你會曉講日語無？）。","「啥物 siánn-mih」＝なに、「佗位 tó-uī」＝どこ。"],
    h:["「請 tshiánn」＋動詞＝〜してください。","「佇 tī」＝〜にいる・ある（便所佇佗位？）。","聽無＝聞いてもわからない（動詞＋無＝〜しても得られない）。「閣 koh」＝また。"],
    f:["「欲 beh」＝欲しい・〜するつもり（我欲這个）。","「予 hōo」＝あげる・くれる（請予我水＝水をください）。","「真 tsin」＋形容詞＝とても〜（真好食）。"],
    e:["文末の「矣 --ah」＝〜した・〜になった（腹肚枵矣＝お腹すいた）。中国語の「了」に近い。","文頭の「敢 kám」＝〜なの？（敢有影？＝本当？）。","今仔日（今日）・明仔載（明日）の「仔 á」は台湾語によく出る小さな語。"],
    n:["数え方が2系統ある：物を数える tsi̍t, nn̄g, sann…と、番号や日付の it, jī, sam…。","「幾 kuí」＝いくつ（幾點？＝何時？）。","「這馬 tsit-má」＝今。"]
  },
  es:{
    g:["疑問・感嘆の文は最初にも逆さの記号を付ける（¿…?　¡…!）。","Buenos días は直訳「良い日々」。あいさつは複数形が多い（Buenas noches）。","Gracias → De nada（直訳：何でもない）がセット。"],
    s:["動詞は主語で形が変わる：soy（私は〜だ）／eres（君は）／es（彼・あなたは）。","主語の yo（私）はふつう省く。動詞の形で誰のことか分かるから。","男女で語尾が変わる：japonés／japonesa、médico／médica。"],
    h:["「〜です」が2つある：ser＝性質・正体（¿Qué es esto?）、estar＝場所・状態（¿Dónde está el baño?）。","最後に por favor を付ければ丁寧なお願いになる。","¿Puede…?＝〜していただけますか（puede＋動詞の原形）。"],
    f:["Quiero＝欲しい（querer）。Quiero esto＝これが欲しい。","名詞には性別がある：la cuenta, la carta（女性）／el baño（男性）。","¿Cuánto cuesta?＝いくら？ cuánto＝どれだけ。"],
    e:["Tengo hambre＝直訳「空腹を持っている」。tener＋名詞で状態を言う（ドイツ語も同じ発想）。","Estoy cansado＝estar＋形容詞で一時的な状態。","Me gusta＝直訳「私に気に入る」。好きなものが主語になる（ドイツ語の Das gefällt mir と同じ形）。"],
    n:["mañana は「明日」と「朝」の両方の意味。","時刻は ser を使う：Es la una（1時）、Son las dos（2時）。","uno は男性名詞の前で un になる（un café）。"]
  },
  ko:{
    g:["文末が「〜요」だと丁寧でやわらかい（해요体）。「〜니다」はさらにかしこまった言い方（감사합니다）。","안녕하세요＝直訳「安寧でいらっしゃいますか」。안녕（安寧）は漢字語。","네＝はい、아니요＝いいえ。"],
    s:["語順は日本語とほぼ同じ：저는（私は）의사（医者）예요（です）。","助詞も日本語と対応する：는/은＝は、를/을＝を、에서＝で・から。","「〜です」は 예요／이에요。前の語がパッチムで終わると 이에요（사람이에요）。"],
    h:["〜해 주세요＝〜してください（다시 말해 주세요）。","어디＝どこ、뭐＝なに。","漢字語は日本語に似た音が多い：화장실（化粧室）、한국어（韓国語）、일본（日本）。"],
    f:["〜 주세요＝〜ください（이거 주세요、물 주세요）。","얼마＝いくら。","있어요＝あります／います。맛있어요は直訳「味がある」＝おいしい。"],
    e:["形容詞もそのまま「〜です」になる：피곤해요（疲れています）、좋아요（いいです）。","文末の 〜네요＝〜ですね（その場で気づいた感じ）：덥네요。","진짜＝本当。くだけた会話でよく使う。"],
    n:["数字が2系統：固有語（하나・둘・셋…物の数、時刻の「時」）と漢字語（일・이・삼…値段・分・日付）。","몇＝いくつ・何（몇 시＝何時）。","日本語の「一、二、三」と漢字語の「일、이、삼」は音が似ている。"]
  },
  de:{
    g:["名詞は文の途中でも大文字で始める（Morgen, Nacht）。","Guten Morgen の guten は gut（良い）が変化した形。形容詞は後ろの名詞に合わせて語尾が変わる。","Tschüss は親しい相手、Auf Wiedersehen は丁寧なさようなら。"],
    s:["動詞は主語で変わる：ich bin／du bist／Sie sind、ich heiße／du heißt。","動詞はいつも文の2番目に来る（Woher kommst du? も kommst が2番目）。","疑問詞：Wie（どう）・Woher（どこから）・Was（何）・Wo（どこ）。"],
    h:["「あなた」は2つ：親しい相手は du、丁寧には Sie（大文字）。","Können Sie mir helfen?＝〜していただけますか。動詞の原形（helfen）は文の最後。","否定は nicht（Ich verstehe nicht）。"],
    f:["名詞には3つの性がある：der（男性）・die（女性）・das（中性）。die Rechnung, die Speisekarte, das Wasser。","Ich nehme…＝〜にします。注文の定番。","Wie viel kostet das?＝いくら？"],
    e:["Ich bin müde＝sein＋形容詞。","Ich habe Hunger＝直訳「空腹を持っている」（スペイン語の Tengo hambre と同じ発想）。","Das gefällt mir＝直訳「それが私に気に入る」（スペイン語の Me gusta と同じ形）。"],
    n:["13〜19は「数＋zehn」：dreizehn（13）。21以上は一の位が先：einundzwanzig（1と20）。","Bis morgen：bis＝〜まで。","Wie spät ist es?＝直訳「どれくらい遅い？」で時刻を聞く。"]
  }
};

/* 今日の会話：短い会話を耳から。lines は [話し手, 日本語, {言語:[本文,読み]}] */
window.PG_CONVOS = [
 { id:"c1", title:"あいさつ", lines:[
  ["A","こんにちは！",{zh:["你好！","nǐ hǎo!"],tw:["你好！","Lí hó!"],es:["¡Hola!"],de:["Hallo!"],ko:["안녕하세요!","annyeonghaseyo!"]}],
  ["B","こんにちは！ご飯食べた？",{zh:["你好！你吃饭了吗？","nǐ hǎo! nǐ chīfàn le ma?"],tw:["你好！食飽未？","Lí hó! Tsia̍h-pá--buē?"],es:["¡Hola! ¿Ya comiste?"],de:["Hallo! Hast du schon gegessen?"],ko:["안녕하세요! 밥 먹었어요?","annyeonghaseyo! bap meogeosseoyo?"]}],
  ["A","うん、食べたよ。ありがとう。",{zh:["吃了，谢谢。","chī le, xièxie."],tw:["食飽矣，多謝。","Tsia̍h-pá--ah, to-siā."],es:["Sí, ya comí. Gracias."],de:["Ja, schon. Danke."],ko:["네, 먹었어요. 고마워요.","ne, meogeosseoyo. gomawoyo."]}],
  ["B","じゃあ、また明日！",{zh:["那明天见！","nà míngtiān jiàn!"],tw:["按呢明仔載見！","Án-ne bîn-á-tsài kìnn!"],es:["¡Bueno, hasta mañana!"],de:["Gut, bis morgen!"],ko:["그럼 내일 봐요!","geureom naeil bwayo!"]}]
 ]},
 { id:"c2", title:"はじめまして", lines:[
  ["A","はじめまして。お名前は？",{zh:["很高兴认识你。你叫什么名字？","hěn gāoxìng rènshi nǐ. nǐ jiào shénme míngzi?"],tw:["真歡喜熟似你。你叫啥物名？","Tsin huann-hí si̍k-sāi lí. Lí kiò siánn-mih miâ?"],es:["Mucho gusto. ¿Cómo te llamas?"],de:["Freut mich. Wie heißt du?"],ko:["처음 뵙겠습니다. 이름이 뭐예요?","cheoeum boepgetseumnida. ireumi mwoyeyo?"]}],
  ["B","ケンです。日本から来ました。",{zh:["我叫健。我来自日本。","wǒ jiào Jiàn. wǒ láizì Rìběn."],tw:["我叫做健。我對日本來的。","Guá kiò-tsò Kiān. Guá uì Ji̍t-pún lâi--ê."],es:["Me llamo Ken. Soy de Japón."],de:["Ich heiße Ken. Ich komme aus Japan."],ko:["켄이에요. 일본에서 왔어요.","kenieyo. ilboneseo wasseoyo."]}],
  ["A","（この言葉）が話せるんですね！",{zh:["你会说中文啊！","nǐ huì shuō Zhōngwén a!"],tw:["你會曉講台語！","Lí ē-hiáu kóng Tâi-gí!"],es:["¡Hablas español!"],de:["Du sprichst ja Deutsch!"],ko:["한국어를 잘하시네요!","hangugeoreul jalhasineyo!"]}],
  ["B","少しだけです。いま勉強しています。",{zh:["只会一点儿。我正在学。","zhǐ huì yìdiǎnr. wǒ zhèngzài xué."],tw:["一屑仔爾爾，我咧學。","Tsi̍t-sut-á niā-niā, guá teh o̍h."],es:["Solo un poco. Estoy aprendiendo."],de:["Nur ein bisschen. Ich lerne gerade."],ko:["조금만요. 지금 배우고 있어요.","jogeummanyo. jigeum baeugo isseoyo."]}]
 ]},
 { id:"c3", title:"トイレはどこ？", lines:[
  ["A","すみません、トイレはどこですか？",{zh:["不好意思，洗手间在哪里？","bù hǎoyìsi, xǐshǒujiān zài nǎlǐ?"],tw:["歹勢，便所佇佗位？","Pháinn-sè, piān-sóo tī tó-uī?"],es:["Perdón, ¿dónde está el baño?"],de:["Entschuldigung, wo ist die Toilette?"],ko:["저기요, 화장실이 어디예요?","jeogiyo, hwajangsiri eodiyeyo?"]}],
  ["B","上の階です。",{zh:["在楼上。","zài lóushàng."],tw:["佇樓頂。","Tī lâu-tíng."],es:["Arriba."],de:["Oben."],ko:["위층이에요.","wicheungieyo."]}],
  ["A","すみません、もう一度お願いします。",{zh:["不好意思，请再说一遍。","bù hǎoyìsi, qǐng zài shuō yí biàn."],tw:["歹勢，請閣講一擺。","Pháinn-sè, tshiánn koh kóng tsi̍t-pái."],es:["Perdón, ¿puede repetir?"],de:["Entschuldigung, noch einmal, bitte."],ko:["죄송해요, 다시 한번 말해 주세요.","joesonghaeyo, dasi hanbeon malhae juseyo."]}],
  ["B","上の階、です。",{zh:["楼上。","lóushàng."],tw:["樓頂。","Lâu-tíng."],es:["Arriba."],de:["Oben."],ko:["위층이요.","wicheungiyo."]}],
  ["A","ありがとう！",{zh:["谢谢！","xièxie!"],tw:["多謝！","To-siā!"],es:["¡Gracias!"],de:["Danke!"],ko:["감사합니다!","gamsahamnida!"]}]
 ]},
 { id:"c4", title:"レストランで", lines:[
  ["A","すみません、メニューをください。",{zh:["服务员，请给我菜单。","fúwùyuán, qǐng gěi wǒ càidān."],tw:["頭家，請予我菜單。","Thâu-ke, tshiánn hōo guá tshài-tuann."],es:["Perdón, la carta, por favor."],de:["Entschuldigung, die Speisekarte, bitte."],ko:["저기요, 메뉴판 주세요.","jeogiyo, menyupan juseyo."]}],
  ["B","どうぞ。",{zh:["给您。","gěi nín."],tw:["來，予你。","Lâi, hōo lí."],es:["Aquí tiene."],de:["Bitte schön."],ko:["여기 있어요.","yeogi isseoyo."]}],
  ["A","これをください。あと、お水も。",{zh:["我要这个，还要一杯水。","wǒ yào zhège, hái yào yì bēi shuǐ."],tw:["我欲這个，閣一杯水。","Guá beh tsit-ê, koh tsi̍t pue tsuí."],es:["Quiero esto. Y agua, por favor."],de:["Ich nehme das hier. Und ein Wasser, bitte."],ko:["이거 주세요. 물도 주세요.","igeo juseyo. muldo juseyo."]}],
  ["B","はい。",{zh:["好的。","hǎo de."],tw:["好。","Hó."],es:["Muy bien."],de:["Gern."],ko:["네.","ne."]}],
  ["A","おいしい！お会計お願いします。",{zh:["很好吃！买单。","hěn hǎochī! mǎidān."],tw:["真好食！我欲算數。","Tsin hó-tsia̍h! Guá beh sǹg-siàu."],es:["¡Está delicioso! La cuenta, por favor."],de:["Das ist lecker! Die Rechnung, bitte."],ko:["맛있어요! 계산해 주세요.","masisseoyo! gyesanhae juseyo."]}]
 ]},
 { id:"c5", title:"暑い日に", lines:[
  ["A","今日は暑いね。",{zh:["今天很热啊。","jīntiān hěn rè a."],tw:["今仔日真熱喔。","Kin-á-ji̍t tsin jua̍h--ooh."],es:["Hoy hace calor, ¿eh?"],de:["Heute ist es heiß, oder?"],ko:["오늘 덥네요.","oneul deomneyo."]}],
  ["B","本当に！疲れた。",{zh:["真的！我累了。","zhēn de! wǒ lèi le."],tw:["有影！我真忝。","Ū-iánn! Guá tsin thiám."],es:["¡En serio! Estoy cansado."],de:["Wirklich! Ich bin müde."],ko:["진짜요! 피곤해요.","jinjjayo! pigonhaeyo."]}],
  ["A","お腹すいた？",{zh:["你饿了吗？","nǐ è le ma?"],tw:["你腹肚枵矣無？","Lí pak-tóo iau--ah--bô?"],es:["¿Tienes hambre?"],de:["Hast du Hunger?"],ko:["배고파요?","baegopayo?"]}],
  ["B","うん、お腹すいた！",{zh:["嗯，我饿了！","ńg, wǒ è le!"],tw:["著，我枵矣！","Tio̍h, guá iau--ah!"],es:["¡Sí, tengo hambre!"],de:["Ja, ich habe Hunger!"],ko:["네, 배고파요!","ne, baegopayo!"]}],
  ["A","いいね、食べに行こう！",{zh:["太好了，我们去吃饭吧！","tài hǎo le, wǒmen qù chīfàn ba!"],tw:["好啊，咱來去食飯！","Hó--ah, lán lâi-khì tsia̍h-pn̄g!"],es:["¡Qué bien, vamos a comer!"],de:["Super, lass uns essen gehen!"],ko:["좋아요, 밥 먹으러 가요!","joayo, bap meogeureo gayo!"]}]
 ]},
 { id:"c6", title:"お店で", lines:[
  ["A","これは何ですか？",{zh:["这是什么？","zhè shì shénme?"],tw:["這是啥物？","Tse sī siánn-mih?"],es:["¿Qué es esto?"],de:["Was ist das?"],ko:["이게 뭐예요?","ige mwoyeyo?"]}],
  ["B","お茶です。",{zh:["这是茶。","zhè shì chá."],tw:["這是茶。","Tse sī tê."],es:["Es té."],de:["Das ist Tee."],ko:["차예요.","chayeyo."]}],
  ["A","いくらですか？",{zh:["多少钱？","duōshao qián?"],tw:["偌濟錢？","Guā-tsē tsînn?"],es:["¿Cuánto cuesta?"],de:["Wie viel kostet das?"],ko:["얼마예요?","eolmayeyo?"]}],
  ["B","10です。（10元／10ユーロ／1万ウォン）",{zh:["十块。","shí kuài."],tw:["十箍。","Tsa̍p khoo."],es:["Diez euros."],de:["Zehn Euro."],ko:["만 원이에요.","man wonieyo."]}],
  ["A","じゃあ、これをください。",{zh:["那我要这个。","nà wǒ yào zhège."],tw:["按呢我欲這个。","Án-ne guá beh tsit-ê."],es:["Entonces, quiero esto."],de:["Dann nehme ich das."],ko:["그럼 이거 주세요.","geureom igeo juseyo."]}]
 ]}
];

/* 今日の動画：YouTube検索のおまかせ。動画IDは時間がたつと消えるので「検索ことば」で持つ。
   ch＝定番の学習チャンネル名（検索に混ぜる）。kw＝会話の場面ごとの言い方 */
window.PG_VIDEO = {
  kw:{ c1:["あいさつ","greetings"], c2:["自己紹介","introduce yourself"], c3:["道をたずねる","asking for directions"], c4:["レストラン","at a restaurant"], c5:["日常会話","small talk"], c6:["買い物","shopping"] },
  zh:{ en:"Chinese", ja:"中国語", ch:["Mandarin Corner","Easy Mandarin","ChinesePod"], extra:{ sound:["中国語 声調 練習 初心者","Mandarin tones practice beginner"], logic:["中国語 文法 初心者 わかりやすく"] } },
  tw:{ en:"Taiwanese Hokkien", ja:"台湾語", ch:["台語 教學","台語 會話"], extra:{ sound:["台語 聲調 變調 教學","台湾語 発音 入門"], logic:["台湾語 入門 文法"] } },
  es:{ en:"Spanish", ja:"スペイン語", ch:["Dreaming Spanish","Easy Spanish"], extra:{ sound:["スペイン語 発音 初心者","Spanish pronunciation beginner"], logic:["スペイン語 文法 初心者 ser estar"] } },
  de:{ en:"German", ja:"ドイツ語", ch:["Easy German","Nicos Weg"], extra:{ sound:["ドイツ語 発音 初心者","German pronunciation umlaut beginner"], logic:["ドイツ語 文法 初心者 わかりやすく"] } },
  ko:{ en:"Korean", ja:"韓国語", ch:["Talk To Me In Korean","韓国語 聞き流し 初心者"], extra:{ sound:["ハングル 読み方 初心者","Korean pronunciation batchim"], logic:["韓国語 文法 初心者 わかりやすく"] } }
};

/* 放置サバイバル：街に放り出されて、聞こえた言葉と状況から推測して用事を済ませる
   step: {t:"hear", who, say, ja, q, opts:[日本語], a} … 文字なしで聞いて意味を推測
         {t:"say", ja(状況), opts:[[本文,日本語]], a} … 返事を音だけで選んで、声に出す */
window.PG_SURVIVE = {
  de:{ city:"ベルリン", icon:"🇩🇪", missions:[
    { id:"de1", title:"空港から電車へ", scene:"ベルリンの空港駅。券売機の前で固まっていたら、駅員さんが話しかけてきた。", steps:[
      {t:"hear", who:"駅員", say:"Hallo! Kann ich Ihnen helfen?", ja:"こんにちは！お手伝いしましょうか？", q:"何て言われた？", opts:["手伝いましょうか？","切符を見せてください","ここは禁煙です"], a:0},
      {t:"say", ja:"「はい、お願いします。中央駅まで1枚」と言いたい", opts:[["Ja, bitte. Ein Ticket zum Hauptbahnhof.","はい、お願いします。中央駅まで1枚"],["Nein, danke. Ich bin müde.","いいえ結構です。疲れています"],["Wo ist die Toilette?","トイレはどこですか？"]], a:0},
      {t:"hear", who:"駅員", say:"Das macht vier Euro.", ja:"4ユーロです。", q:"いくら？", opts:["4ユーロ","14ユーロ","40ユーロ"], a:0},
      {t:"hear", who:"駅員", say:"Gleis zwei. Gute Reise!", ja:"2番線です。よい旅を！", q:"何番線？", opts:["1番線","2番線","3番線"], a:1},
      {t:"say", ja:"お礼を言って去る", opts:[["Danke schön! Tschüss!","ありがとう！さよなら！"],["Prost!","乾杯！"],["Ich habe Hunger.","お腹すいた"]], a:0}
    ]},
    { id:"de2", title:"ホテルにチェックイン", scene:"夜、ホテルのフロント。スタッフがにこっとこちらを見た。", steps:[
      {t:"hear", who:"フロント", say:"Guten Abend! Haben Sie eine Reservierung?", ja:"こんばんは！ご予約はありますか？", q:"何を聞かれた？", opts:["予約はありますか？","パスポートはどこ？","朝ごはんは食べた？"], a:0},
      {t:"say", ja:"「はい。名前はケンです」と答える", opts:[["Ja. Mein Name ist Ken.","はい。名前はケンです"],["Nein, das stimmt nicht.","いいえ、違います"],["Bis morgen!","また明日！"]], a:0},
      {t:"hear", who:"フロント", say:"Zimmer vierzehn, im dritten Stock.", ja:"14号室、3階です。", q:"部屋番号は？", opts:["4号室","14号室","40号室"], a:1},
      {t:"hear", who:"フロント", say:"Frühstück gibt es ab sieben Uhr.", ja:"朝食は7時からです。", q:"朝ごはんは何時から？", opts:["6時","7時","8時"], a:1},
      {t:"say", ja:"「わかりました、ありがとう。おやすみなさい」", opts:[["Alles klar, danke. Gute Nacht!","わかりました、ありがとう。おやすみ！"],["Guten Morgen!","おはよう！"],["Noch einmal, bitte.","もう一度お願いします"]], a:0}
    ]},
    { id:"de3", title:"屋台でカリーヴルスト", scene:"街角の屋台。いい匂い。おじさんがこっちを見ている。", steps:[
      {t:"hear", who:"屋台のおじさん", say:"Was möchten Sie?", ja:"何にしますか？", q:"何て言われた？", opts:["何にする？","どこから来たの？","お金ある？"], a:0},
      {t:"say", ja:"カリーヴルストを1つ頼む", opts:[["Eine Currywurst, bitte.","カリーヴルストを1つ"],["Die Rechnung, bitte.","お会計を"],["Ich bin Arzt.","私は医者です"]], a:0},
      {t:"hear", who:"屋台のおじさん", say:"Mit Pommes?", ja:"ポテトもつける？", q:"何を聞かれた？", opts:["ポテトもつける？","ここで食べる？","辛くする？"], a:0},
      {t:"say", ja:"「はい、ぜひ」", opts:[["Ja, gern!","はい、ぜひ！"],["Nein, Entschuldigung.","いいえ、すみません"],["Wie heißt du?","名前は？"]], a:0},
      {t:"hear", who:"屋台のおじさん", say:"Sechs Euro fünfzig.", ja:"6ユーロ50です。", q:"いくら？", opts:["5ユーロ60","6ユーロ50","16ユーロ"], a:1},
      {t:"say", ja:"食べてひとこと", opts:[["Das ist lecker!","おいしい！"],["Das ist teuer!","高い！"],["Ich verstehe nicht.","わかりません"]], a:0}
    ]}
  ]}
};
