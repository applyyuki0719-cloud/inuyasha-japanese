const quotesData = [
  {
    character: "犬夜叉",
    jpHtml: "<ruby>俺<rt>おれ</rt></ruby>は<ruby>半妖<rt>はんよう</rt></ruby>だ！どんな<ruby>生<rt>い</rt></ruby>き<ruby>物<rt>もの</rt></ruby>よりも<ruby>自分勝手<rt>じぶんかって</rt></ruby>で<ruby>欲張<rt>よくば</rt></ruby>りだ――<ruby>人間<rt>にんげん</rt></ruby>ってそういうもんだろう？<ruby>俺<rt>おれ</rt></ruby>には<ruby>人間<rt>にんげん</rt></ruby>の<ruby>血<rt>ち</rt></ruby>が<ruby>流<rt>なが</rt></ruby>れているから、あきらめが<ruby>悪<rt>わる</rt></ruby>いんだ！",
    zh: "我是半妖！比任何生物都更自我、貪婪——人類就是這樣吧？正因為我體內流著人類的血，所以我才不會輕易放棄！",
    funPoint: "自稱用粗獷的「俺（おれ）」；「あきらめが悪い」字面是「放棄得很差」，在日文中反而是「不輕易認輸、不死心」的道地慣用語！",
    vocab: [
      { word: "半妖", reading: "はんよう", meaning: "半妖" },
      { word: "自分勝手", reading: "じぶんかって", meaning: "自我中心、任性" },
      { word: "欲張り", reading: "よくばり", meaning: "貪心、貪婪" },
      { word: "諦めが悪い", reading: "あきらめがわるい", meaning: "不死心、不輕易放棄" }
    ],
    quiz: {
      question: "犬夜叉台詞中的「あきらめが悪い」是什麼意思？",
      options: ["運氣很差、很容易失敗", "不死心、不會輕易放棄", "性格很猶豫不決"],
      answerIndex: 1,
      explanation: "「諦め（放棄）」加上「悪い」，在日文慣用語中是指「不肯輕易罷休、不認輸」。"
    }
  },
  {
    character: "犬夜叉",
    jpHtml: "<ruby>妖怪<rt>ようかい</rt></ruby>でも<ruby>人間<rt>にんげん</rt></ruby>でもねえ、どっちにも<ruby>許<rt>ゆる</rt></ruby>されねえから、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>で<ruby>居場所<rt>いばしょ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>るしかねえと<ruby>思<rt>おも</rt></ruby>ってた……",
    zh: "因為我既不是妖怪也不是人類，兩邊都不容許我，所以我以為只能靠自己的力量開創容身之處……",
    funPoint: "「ねえ」是標準日語「ない（沒有/不）」的男子漢口語音變（ai → ee），展現野性不拘小節的說話風格。",
    vocab: [
      { word: "許される", reading: "ゆるされる", meaning: "被允許、被接納" },
      { word: "居場所", reading: "いばしょ", meaning: "容身之處" },
      { word: "～しかない", reading: "～しかない", meaning: "只能……、別無他法" }
    ],
    quiz: {
      question: "犬夜叉口語中常說的「～ねえ」，原本的標準日語寫法是什麼？",
      options: ["～ない", "～ぬ", "～ねば"],
      answerIndex: 0,
      explanation: "日文男性粗獷口語中，常把母音「ai」連音變成「ee」，所以「ない」會變成「ねえ」。"
    }
  },
  {
    character: "犬夜叉",
    jpHtml: "<ruby>人間<rt>にんげん</rt></ruby>ってのは、<ruby>守<rt>まも</rt></ruby>りたいもんができたとき、<ruby>本当<rt>ほんとう</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>が<ruby>出<rt>で</rt></ruby>るもんだ！",
    zh: "人類只要有了想要守護的東西，力量就會倍增！",
    funPoint: "「ってのは」是「というのは」的口語縮寫，「もん」則是「もの（東西/事物）」的口語化。",
    vocab: [
      { word: "守る", reading: "まもる", meaning: "守護、保護" },
      { word: "力が出る", reading: "ちからがでる", meaning: "湧出力量" }
    ],
    quiz: {
      question: "台詞中的「守りたいもん」裡，「もん」是哪個字的口語變形？",
      options: ["門（もん）", "物（もの）", "問題（もんだい）"],
      answerIndex: 1,
      explanation: "在口語中，名詞「もの（東西、事物）」常簡化為「もん」。"
    }
  },
  {
    character: "日暮籬",
    jpHtml: "<ruby>犬夜叉<rt>いぬやしゃ</rt></ruby>、おすわり！",
    zh: "犬夜叉，坐下！",
    funPoint: "「おすわり」原本是教小孩「坐好」或訓練狗狗「坐下」的幼兒語，阿籬用來制服暴躁的半妖，產生極大反差喜感！",
    vocab: [
      { word: "お座り", reading: "おすわり", meaning: "坐下（幼兒語/對寵物指令）" },
      { word: "言霊", reading: "ことだま", meaning: "言靈" }
    ],
    quiz: {
      question: "日暮籬喊出的「おすわり！」，在日常日語中原本是用在什麼場合？",
      options: ["武士切腹前的儀式用語", "對小孩子或狗狗說「坐好/坐下」", "在高級餐廳請客人入座的敬語"],
      answerIndex: 1,
      explanation: "「おすわり」是帶有親切感的幼兒語或寵物指令，用來制伏半妖犬夜叉形成了反差萌！"
    }
  },
  {
    character: "彌勒",
    jpHtml: "<ruby>私<rt>わたし</rt></ruby>の<ruby>子<rt>こ</rt></ruby>を<ruby>産<rt>う</rt></ruby>んでくださいませんか？",
    zh: "你可以為我生孩子嗎？",
    funPoint: "文法用了極度禮貌的「～てくださいませんか（能否請您為我……呢？）」，正經八百講大膽台詞的敬語反差正是彌勒的搞笑精髓。",
    vocab: [
      { word: "産む", reading: "うむ", meaning: "生育、生下" },
      { word: "～てくださいませんか", reading: "～てくださいませんか", meaning: "能否請您……嗎？（禮貌請求）" }
    ],
    quiz: {
      question: "彌勒在搭訕時總是用「～てくださいませんか」，這展現了他說話的什麼特色？",
      options: ["用極度禮貌的敬語講出大膽的要求", "使用戰國時代粗魯的方言", "完全不使用助詞的電報式日語"],
      answerIndex: 0,
      explanation: "「～てくださいませんか」是非常客氣的請求句型，搭配「幫我生孩子」產生強烈的喜劇反差。"
    }
  },
  {
    character: "珊瑚",
    jpHtml: "もう、<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>人<rt>ひと</rt></ruby>を<ruby>誰一人<rt>だれひとり</rt></ruby><ruby>失<rt>うしな</rt></ruby>いたくないんだ。",
    zh: "我只是不想再失去任何重要的人了。",
    funPoint: "「誰一人（だれひとり）」後面搭配否定形「～たくない」，構成「連任何一個人都（不）……」的強調語氣。",
    vocab: [
      { word: "大切な人", reading: "たいせつなひと", meaning: "重要的人" },
      { word: "誰一人", reading: "だれひとり", meaning: "（後接否定）連一個人都沒有" },
      { word: "失う", reading: "うしなう", meaning: "失去、喪失" }
    ],
    quiz: {
      question: "日文中的「誰一人（だれひとり）」後面通常要接什麼樣的句子？",
      options: ["否定句（如：～ない）", "過去完成式（如：～たばかり）", "命令句（如：～しろ）"],
      answerIndex: 0,
      explanation: "「誰一人＋否定」是固定搭配，意思是「連半個人都（不）……」。"
    }
  },
  {
    character: "七寶",
    jpHtml: "もう<ruby>泣<rt>な</rt></ruby>くな、<ruby>男<rt>おとこ</rt></ruby>はどんな<ruby>時<rt>とき</rt></ruby>でも<ruby>人前<rt>ひとまえ</rt></ruby>で<ruby>涙<rt>なみだ</rt></ruby>を<ruby>見<rt>み</rt></ruby>せるもんじゃないぞ。",
    zh: "不要再哭了，男子漢無論在什麼時候都不要讓別人看到眼淚。",
    funPoint: "句尾的「～もんじゃないぞ（不應該……喔）」帶有老氣橫秋的勸誡語氣，與小狐妖可愛的外表形成有趣對比。",
    vocab: [
      { word: "泣くな", reading: "なくな", meaning: "別哭（動詞原形＋な＝禁止）" },
      { word: "人前", reading: "ひとまえ", meaning: "眾人面前" },
      { word: "涙を見せる", reading: "なみだをみせる", meaning: "落淚、讓人看見眼淚" }
    ],
    quiz: {
      question: "動詞原形後面直接加上「な」（如：泣くな），在日文中代表什麼語氣？",
      options: ["溫柔的邀請", "強烈的禁止（不要……！）", "疑問與猜測"],
      answerIndex: 1,
      explanation: "「動詞字典形＋な」是禁止形，意思是「不准……、別……」。"
    }
  },
  {
    character: "桔梗",
    jpHtml: "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>命<rt>いのち</rt></ruby>を<ruby>惜<rt>お</rt></ruby>しんで<ruby>流<rt>なが</rt></ruby>す<ruby>涙<rt>なみだ</rt></ruby>は<ruby>恥<rt>は</rt></ruby>ずかしくはない。",
    zh: "因為珍惜自己的生命而流淚並不可恥。",
    funPoint: "在「恥ずかしくない」中間插入助詞「は」，能起到「強調否定、溫柔卻堅定地安慰對方」的語感。",
    vocab: [
      { word: "命を惜しむ", reading: "いのちをおしむ", meaning: "愛惜生命" },
      { word: "涙を流す", reading: "なみだをながす", meaning: "流淚" },
      { word: "恥ずかしい", reading: "はずかしい", meaning: "害羞的、可恥的" }
    ],
    quiz: {
      question: "在「恥ずかしくない」中間加入「は」變成「恥ずかしくはない」，有什麼作用？",
      options: ["變成疑問句", "加強否定的語氣，顯得更堅定", "變成過去式"],
      answerIndex: 1,
      explanation: "在「～くない」之間插入助詞「は」，可以強調否定的立場。"
    }
  },
  {
    character: "桔梗",
    jpHtml: "<ruby>一度<rt>いちど</rt></ruby><ruby>切<rt>き</rt></ruby>れた<ruby>運命<rt>うんめい</rt></ruby>の<ruby>赤<rt>あか</rt></ruby>い<ruby>糸<rt>いと</rt></ruby>は、<ruby>二度<rt>にど</rt></ruby>とつながらない。<ruby>お前<rt>おまえ</rt></ruby>の<ruby>命<rt>いのち</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>のものだ、<ruby>誰<rt>だれ</rt></ruby>にも<ruby>渡<rt>わた</rt></ruby>さん。",
    zh: "命運的紅線一旦斷了，就再也接不上了。你的命是我的，我不會交給任何人的。",
    funPoint: "句尾用「渡さん（不交出）」而非現代口語的「渡さない」，「～ん」是古語助動詞「ぬ」的音變，展現巫女的威嚴氣場。",
    vocab: [
      { word: "赤い糸", reading: "あかいいと", meaning: "紅線（姻緣線）" },
      { word: "二度と～ない", reading: "にどと～ない", meaning: "再也不……" },
      { word: "渡さん", reading: "わたさん", meaning: "不交出（＝渡さない）" }
    ],
    quiz: {
      question: "桔梗說的「誰にも渡さん」中，字尾的「～ん」相當於現代日語的哪個表現？",
      options: ["～ます", "～ない（否定）", "～たい（想）"],
      answerIndex: 1,
      explanation: "古風或威嚴角色常將動詞否定「～ない」說成「～ぬ」或「～ん」。"
    }
  },
  {
    character: "桔梗",
    jpHtml: "<ruby>愚<rt>おろ</rt></ruby>かだったな、<ruby>一瞬<rt>いっしゅん</rt></ruby>でも<ruby>お前<rt>おまえ</rt></ruby>と<ruby>共<rt>とも</rt></ruby>に<ruby>生<rt>い</rt></ruby>きたいと<ruby>思<rt>おも</rt></ruby>ってしまった。",
    zh: "是我太愚蠢了，雖然只有一瞬間，我竟然想和你廝守一生。",
    funPoint: "「～てしまった」在這裡表達「無可挽回的遺憾與懊悔（竟然動了真心）」，刻畫出悲劇感。",
    vocab: [
      { word: "愚か", reading: "おろか", meaning: "愚蠢、傻" },
      { word: "一瞬", reading: "いっしゅん", meaning: "一瞬間" },
      { word: "共に生きる", reading: "ともにいきる", meaning: "共同生活、廝守一生" }
    ],
    quiz: {
      question: "桔梗說「思ってしまった」時，文型「～てしまう」在這裡傳達出什麼情緒？",
      options: ["順利完成任務的成就感", "無奈、懊悔或無法控制的心情", "對未來的計畫與期待"],
      answerIndex: 1,
      explanation: "「～てしまう」在情感表現上常用來表達「不自覺地……、竟然……（帶有懊悔或無奈）」。"
    }
  },
  {
    character: "桔梗",
    jpHtml: "<ruby>私<rt>わたし</rt></ruby>の<ruby>心<rt>こころ</rt></ruby>は<ruby>自由<rt>じゆう</rt></ruby>だ……<ruby>愛<rt>あい</rt></ruby>することも、<ruby>憎<rt>にく</rt></ruby>むことも……",
    zh: "我的心是自由的……愛也好，恨也好……",
    funPoint: "用助詞「も……も（……也好，……也好）」並列「愛する」與「憎む」，展現出桔梗徹底解放自我的灑脫。",
    vocab: [
      { word: "心", reading: "こころ", meaning: "心、內心" },
      { word: "愛する", reading: "あいする", meaning: "愛、愛慕" },
      { word: "憎む", reading: "にくむ", meaning: "憎恨、怨恨" }
    ],
    quiz: {
      question: "句型「～ことも、～ことも」在日文中代表什麼意思？",
      options: ["既不……也不……", "……也好，……也好（並列舉例）", "因為……所以……"],
      answerIndex: 1,
      explanation: "助詞「も」重複使用時表示並列，「AもBも」就是「A也好、B也好」的意思。"
    }
  },
  {
    character: "殺生丸",
    jpHtml: "りんの<ruby>命<rt>いのち</rt></ruby>と<ruby>引<rt>ひ</rt></ruby>き<ruby>換<rt>か</rt></ruby>えにする<ruby>物<rt>もの</rt></ruby>など、<ruby>始<rt>はじ</rt></ruby>めから<ruby>存在<rt>そんざい</rt></ruby>せん。",
    zh: "用玲的生命作為代價的東西，根本就不存在。",
    funPoint: "「～と引き換えに」是「作為……的交換代價」，搭配古風否定「存在せん（＝存在しない）」，展現大妖怪的霸氣與深情。",
    vocab: [
      { word: "引き換えに", reading: "ひきかえに", meaning: "作為……的交換、以……為代價" },
      { word: "始めから", reading: "はじめから", meaning: "從一開始就、根本" },
      { word: "存在せん", reading: "そんざいせん", meaning: "不存在（＝存在しない）" }
    ],
    quiz: {
      question: "殺生丸台詞中的「～と引き換えに」是什麼意思？",
      options: ["與……一起前進", "作為……的交換代價", "向……道別"],
      answerIndex: 1,
      explanation: "「Aと引き換えにB」就是「用A換取B、以A為代價」。"
    }
  },
  {
    character: "奈落",
    jpHtml: "<ruby>私<rt>わたし</rt></ruby>の<ruby>本当<rt>ほんとう</rt></ruby>の<ruby>望<rt>のぞ</rt></ruby>みは、ただ<ruby>桔梗<rt>ききょう</rt></ruby>の<ruby>心<rt>こころ</rt></ruby>を<ruby>手<rt>て</rt></ruby>に<ruby>入<rt>い</rt></ruby>れることだけだった……",
    zh: "我真正的願望，只不過是為了得到桔梗的心而已……",
    funPoint: "「手に入れる（放入手中＝獲得）」搭配「ただ～だけ（只不過……而已）」，將執念化為悲劇的收尾。",
    vocab: [
      { word: "望み", reading: "のぞみ", meaning: "願望、期望" },
      { word: "手に入れる", reading: "てにいれる", meaning: "得到、入手" }
    ],
    quiz: {
      question: "慣用語「手に入れる（てにいれる）」的正確意思是？",
      options: ["把手伸進口袋", "獲得、得到", "親手製作"],
      answerIndex: 1,
      explanation: "「手に入れる」字面是放進手裡，引申為「取得、獲得」。"
    }
  },
  {
    character: "神樂",
    jpHtml: "<ruby>私<rt>わたし</rt></ruby>は<ruby>風<rt>かぜ</rt></ruby>だ、<ruby>自由<rt>じゆう</rt></ruby>な<ruby>風<rt>かぜ</rt></ruby>だ。",
    zh: "我是風，自由的風。",
    funPoint: "神樂使用「私（わたし）＋だ」的斷定語氣（一般女性口語較少直接用だ結尾），凸顯她帥氣、渴望自由的靈魂。",
    vocab: [
      { word: "風", reading: "かぜ", meaning: "風" },
      { word: "自由な", reading: "じゆうな", meaning: "自由的（な形容詞）" }
    ],
    quiz: {
      question: "神樂在「私は風だ」中直接用「だ」結尾，展現出什麼樣的語感？",
      options: ["灑脫、帥氣且堅定的自我宣告", "怯生生、沒有自信的語氣", "對長輩說話的最高敬語"],
      answerIndex: 0,
      explanation: "「名詞＋だ」是直接斷定的語氣，女性角色使用時通常帶有帥氣、果斷的色彩。"
    }
  },
  {
    character: "神無",
