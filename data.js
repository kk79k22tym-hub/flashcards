// Flashcards database: original cards preserved; new study batch split by type; consolidated related daily actions.
const rawDatabase = [
  {
    "id": "v_be",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "be",
    "japanese": "〜である／いる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "〜である／いる",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "be",
        "example": "I want to be honest.",
        "exampleJa": "正直でいたいです。"
      },
      {
        "label": "現在形",
        "formName": "am / is / are",
        "example": "She is at home.",
        "exampleJa": "彼女は家にいます。"
      },
      {
        "label": "過去形",
        "formName": "was / were",
        "example": "We were tired yesterday.",
        "exampleJa": "私たちは昨日疲れていました。"
      },
      {
        "label": "過去分詞",
        "formName": "been",
        "example": "I have been busy all day.",
        "exampleJa": "今日はずっと忙しいです。"
      },
      {
        "label": "ing形",
        "formName": "being",
        "example": "He is being very quiet.",
        "exampleJa": "彼は（今）とても静かにしています。",
        "needsHint": true
      }
    ],
    "changeType": "不規則変化<br>be → was / were → been",
    "beginnerTip": "主語や時制によって形が大きく変わる基本動詞。being は一時的な振る舞いを表すことがある。He is being very quiet. は普段の性格ではなく、そのとき静かにしている様子を表す。",
    "searchKeywords": "be 〜である／いる 〜である／いる"
  },
  {
    "id": "v_have",
    "type": "expression",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "have + 名詞（句）",
    "japanese": "持っている／ある／食べる・飲む",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "持っている／ある",
        "category": "基本動詞"
      },
      {
        "pos": "動詞",
        "meaning": "食べる・飲む",
        "category": "基本動詞",
        "example": "Let's have lunch.",
        "exampleJa": "お昼を食べよう。"
      },
      {
        "pos": "動詞",
        "meaning": "ある（考え・質問・時間など）",
        "category": "基本動詞",
        "example": "I have an idea.",
        "exampleJa": "考えがある。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "have + 名詞（句）",
        "example": "I have a car.",
        "exampleJa": "車を持っています。"
      },
      {
        "label": "三人称単数現在",
        "formName": "has + 名詞",
        "example": "She has a dog.",
        "exampleJa": "彼女は犬を飼っています。"
      },
      {
        "label": "過去形",
        "formName": "had + 名詞",
        "example": "I had a car.",
        "exampleJa": "車を持っていました。"
      }
    ],
    "changeType": "不規則 A-B-B<br>have → had → had",
    "beginnerTip": "have + 名詞句は、物を持つだけでなく、質問・考え・時間などが「ある」ことも表す。a car / an idea / some free time など、名詞の前の冠詞や数量表現も一緒に使う。",
    "searchKeywords": "have 持っている／ある 持っている／ある 基本動詞 have + 名詞 had + 名詞 have an idea have a question have some free time"
  },
  {
    "id": "v_do",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "do",
    "japanese": "する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "する",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "do",
        "example": "I do my homework at night.",
        "exampleJa": "夜に宿題をします。"
      },
      {
        "label": "三人称単数現在",
        "formName": "does",
        "example": "He does the dishes.",
        "exampleJa": "彼は皿洗いをします。"
      },
      {
        "label": "過去形",
        "formName": "did",
        "example": "I did my best.",
        "exampleJa": "ベストを尽くしました。"
      },
      {
        "label": "過去分詞",
        "formName": "done",
        "example": "I have done it already.",
        "exampleJa": "もうそれをやりました。"
      },
      {
        "label": "ing形",
        "formName": "doing",
        "example": "What are you doing?",
        "exampleJa": "何をしているの？"
      }
    ],
    "changeType": "不規則 A-B-C<br>do → did → done",
    "beginnerTip": "do は「する」という動詞。do my homework（宿題をする）、do my best（最善を尽くす）などの組み合わせで使う。",
    "searchKeywords": "do する する"
  },
  {
    "id": "v_go",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "移動",
    "english": "go",
    "japanese": "行く",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "行く",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "go",
        "example": "I go there often.",
        "exampleJa": "そこによく行きます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "goes",
        "example": "She goes to work by train.",
        "exampleJa": "彼女は電車で仕事に行きます。"
      },
      {
        "label": "過去形",
        "formName": "went",
        "example": "We went home early.",
        "exampleJa": "私たちは早く家に帰りました。"
      },
      {
        "label": "過去分詞",
        "formName": "gone",
        "example": "He has gone outside.",
        "exampleJa": "彼は外に出ました。（今はここにいません）"
      },
      {
        "label": "ing形",
        "formName": "going",
        "example": "I'm going home now.",
        "exampleJa": "今家に帰るところです。"
      }
    ],
    "changeType": "不規則 A-B-C<br>go → went → gone",
    "searchKeywords": "go 行く 行く",
    "beginnerTip": "has gone は、行った結果が現在の状況につながる表現。通常は、行った先からまだ戻っていないニュアンスがある。"
  },
  {
    "id": "v_come",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "移動",
    "english": "come",
    "japanese": "来る",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "来る",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "come",
        "example": "Come here, please.",
        "exampleJa": "ここに来てください。"
      },
      {
        "label": "三人称単数現在",
        "formName": "comes",
        "example": "He comes here every week.",
        "exampleJa": "彼は毎週ここに来ます。"
      },
      {
        "label": "過去形",
        "formName": "came",
        "example": "She came early.",
        "exampleJa": "彼女は早く来ました。"
      },
      {
        "label": "過去分詞",
        "formName": "come",
        "example": "They have come back.",
        "exampleJa": "彼らは戻ってきました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "coming",
        "example": "I'm coming now.",
        "exampleJa": "今行きます。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-A<br>come → came → come",
    "beginnerTip": "話し手か相手のいる場所へ向かう動きに使う。I'm coming. は「（相手のところへ）今行く」の意味。",
    "searchKeywords": "come 来る 来る"
  },
  {
    "id": "v_get",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "get",
    "japanese": "得る／手に入れる／〜になる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "得る／手に入れる／〜になる",
        "category": "基本動詞"
      },
      {
        "pos": "動詞",
        "meaning": "分かる（I get it.）",
        "category": "理解",
        "example": "I get it.",
        "exampleJa": "分かった。"
      },
      {
        "pos": "動詞",
        "meaning": "着く",
        "category": "移動",
        "example": "I got home at nine.",
        "exampleJa": "9時に家に着きました。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "get",
        "example": "I get a lot of messages.",
        "exampleJa": "たくさんメッセージが来ます。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "gets",
        "example": "It gets cold at night.",
        "exampleJa": "夜は寒くなります。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "got",
        "example": "I got a new phone.",
        "exampleJa": "新しいスマホを手に入れました。"
      },
      {
        "label": "過去分詞",
        "formName": "gotten",
        "example": "I have gotten better at English.",
        "exampleJa": "英語が上達しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "getting",
        "example": "It is getting late.",
        "exampleJa": "遅い時間になってきました。"
      }
    ],
    "changeType": "不規則 A-B-C（米語）<br>get → got → gotten",
    "beginnerTip": "get は「得る・手に入れる」だけでなく、「理解する」「〜になる」「到着する」など、後ろに続く言葉によって意味が変わる。アメリカ英語の過去分詞は基本的に gotten。",
    "searchKeywords": "get 得る／手に入れる／〜になる 得る／手に入れる／〜になる 分かる（I get it.） 着く"
  },
  {
    "id": "v_make",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "make",
    "japanese": "作る／〜にする",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "作る／〜にする",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "make",
        "example": "I make coffee every morning.",
        "exampleJa": "毎朝コーヒーを作ります。"
      },
      {
        "label": "三人称単数現在",
        "formName": "makes",
        "example": "This music makes me happy.",
        "exampleJa": "この音楽を聴くと幸せな気分になります。"
      },
      {
        "label": "過去形",
        "formName": "made",
        "example": "I made dinner.",
        "exampleJa": "夕食を作りました。"
      },
      {
        "label": "過去分詞",
        "formName": "made",
        "example": "She has made a mistake.",
        "exampleJa": "彼女は間違いをしました。"
      },
      {
        "label": "ing形",
        "formName": "making",
        "example": "He is making lunch.",
        "exampleJa": "彼は昼食を作っています。"
      }
    ],
    "changeType": "不規則 A-B-B<br>make → made → made",
    "searchKeywords": "make 作る／〜にする 作る／〜にする"
  },
  {
    "id": "v_take",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "take",
    "japanese": "取る／持っていく／連れていく",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "取る／持っていく／連れていく",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "take",
        "example": "Take this with you.",
        "exampleJa": "これを持っていって。"
      },
      {
        "label": "三人称単数現在",
        "formName": "takes",
        "example": "It takes ten minutes.",
        "exampleJa": "10分かかります。"
      },
      {
        "label": "過去形",
        "formName": "took",
        "example": "I took a taxi.",
        "exampleJa": "タクシーに乗りました。"
      },
      {
        "label": "過去分詞",
        "formName": "taken",
        "example": "I have taken many photos.",
        "exampleJa": "たくさん写真を撮りました。"
      },
      {
        "label": "ing形",
        "formName": "taking",
        "example": "She is taking a shower.",
        "exampleJa": "彼女はシャワーを浴びています。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-C<br>take → took → taken",
    "beginnerTip": "take は移動の基準となる場所から離れる方向へ「持っていく」、bring はその場所へ向かって「持ってくる」というイメージ。例：I’ll bring some snacks.（お菓子を持っていくよ）相手のいる場所へ持参する場合は bring を使うことがある。",
    "searchKeywords": "take 取る／持っていく／連れていく 取る／持っていく／連れていく",
    "usageTags": [
      "持っていく",
      "移動"
    ]
  },
  {
    "id": "v_give",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "give",
    "japanese": "与える／渡す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "与える／渡す",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "give",
        "example": "Give me a minute.",
        "exampleJa": "1分ください／少し待ってください。"
      },
      {
        "label": "三人称単数現在",
        "formName": "gives",
        "example": "She gives good advice.",
        "exampleJa": "彼女は良い助言をくれます。"
      },
      {
        "label": "過去形",
        "formName": "gave",
        "example": "He gave me a gift.",
        "exampleJa": "彼は私にプレゼントをくれました。"
      },
      {
        "label": "過去分詞",
        "formName": "given",
        "example": "I have given him the key.",
        "exampleJa": "彼に鍵を渡しました。"
      },
      {
        "label": "ing形",
        "formName": "giving",
        "example": "They are giving away free samples.",
        "exampleJa": "無料サンプルを配っています。"
      }
    ],
    "changeType": "不規則 A-B-C<br>give → gave → given",
    "searchKeywords": "give 与える／渡す 与える／渡す"
  },
  {
    "id": "v_know",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "know",
    "japanese": "知っている／分かっている",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "知っている／分かっている",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "know",
        "example": "I know the answer.",
        "exampleJa": "答えを知っています。"
      },
      {
        "label": "三人称単数現在",
        "formName": "knows",
        "example": "She knows my name.",
        "exampleJa": "彼女は私の名前を知っています。"
      },
      {
        "label": "過去形",
        "formName": "knew",
        "example": "I knew that already.",
        "exampleJa": "それはすでに知っていました。"
      },
      {
        "label": "過去分詞",
        "formName": "known",
        "example": "I have known her for years.",
        "exampleJa": "彼女とは何年も前からの知り合いです。"
      },
      {
        "label": "ing形",
        "formName": "knowing",
        "example": "Knowing the truth helped me.",
        "exampleJa": "真実を知っていたことが助けになりました。"
      }
    ],
    "changeType": "不規則 A-B-C<br>know → knew → known",
    "beginnerTip": "「知る」より「知っている」という状態を表すことが多い動詞。know は知識として知っていること、understand は内容や気持ちが分かること。",
    "searchKeywords": "know 知っている／分かっている 知っている／分かっている"
  },
  {
    "id": "v_think",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "思考",
    "english": "think",
    "japanese": "思う／考える",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "思う／考える",
        "category": "思考"
      },
      {
        "pos": "動詞",
        "meaning": "〜だと思う／たぶん（文末の I think）",
        "category": "会話",
        "example": "She's busy, I think.",
        "exampleJa": "彼女は忙しいと思います。（たぶん）"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "think",
        "example": "I think you are right.",
        "exampleJa": "あなたが正しいと思います。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "thinks",
        "example": "He thinks too much.",
        "exampleJa": "彼は考えすぎます。"
      },
      {
        "label": "過去形",
        "formName": "thought",
        "example": "I thought it was easy.",
        "exampleJa": "簡単だと思っていました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "thought",
        "example": "I have thought about it.",
        "exampleJa": "それについて考えました。"
      },
      {
        "label": "ing形",
        "formName": "thinking",
        "example": "I'm thinking about lunch.",
        "exampleJa": "昼食のことを考えています。"
      }
    ],
    "changeType": "不規則 A-B-B<br>think → thought → thought",
    "searchKeywords": "think 思う／考える 思う／考える 〜だと思う／たぶん（文末の I think）",
    "beginnerTip": "think は自分の考え・意見・推測を伝える。文末の I think は断定を避け、自分の推測であることを付け加える。「たぶん」に近いニュアンスになる。I guess ははっきりしない推測や控えめな受け入れにも使い、自信がなさそうに聞こえる場合がある。"
  },
  {
    "id": "v_want",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "希望",
    "english": "want",
    "japanese": "欲しい／望む",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "欲しい／望む",
        "category": "希望"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "want",
        "example": "I want a new bag.",
        "exampleJa": "新しいバッグが欲しいです。"
      },
      {
        "label": "三人称単数現在",
        "formName": "wants",
        "example": "She wants more time.",
        "exampleJa": "彼女はもっと時間が欲しいです。"
      },
      {
        "label": "過去形",
        "formName": "wanted",
        "example": "I wanted that jacket.",
        "exampleJa": "あのジャケットが欲しかったです。"
      },
      {
        "label": "過去分詞",
        "formName": "wanted",
        "example": "I have always wanted this.",
        "exampleJa": "ずっとこれが欲しかったです。"
      },
      {
        "label": "ing形",
        "formName": "wanting",
        "example": "Wanting more is natural.",
        "exampleJa": "もっと欲しいと思うのは自然です。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>want → wanted → wanted",
    "beginnerTip": "want to + 動詞（原形）は別の表現カードで学ぶ。",
    "searchKeywords": "want 欲しい／望む 欲しい／望む"
  },
  {
    "id": "v_need",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "必要",
    "english": "need",
    "japanese": "必要とする／必要／必要なもの",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "必要とする",
        "category": "必要"
      },
      {
        "pos": "名詞",
        "meaning": "必要／必要なもの",
        "category": "必要",
        "example": "There is no need to hurry.",
        "exampleJa": "急ぐ必要はありません。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "need",
        "example": "I need some water.",
        "exampleJa": "水が必要です。"
      },
      {
        "label": "三人称単数現在",
        "formName": "needs",
        "example": "This needs more time.",
        "exampleJa": "これにはもっと時間が必要です。"
      },
      {
        "label": "過去形",
        "formName": "needed",
        "example": "I needed some help.",
        "exampleJa": "助けが必要でした。"
      },
      {
        "label": "過去分詞",
        "formName": "needed",
        "example": "We have needed this for a long time.",
        "exampleJa": "これは長い間ずっと必要なものです。"
      },
      {
        "label": "ing形",
        "formName": "needing",
        "example": "Needing help is normal.",
        "exampleJa": "助けを必要とするのは普通のことです。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>need → needed → needed",
    "beginnerTip": "need to + 動詞（原形）は別の表現カードで学ぶ。need は動詞では「必要とする」、名詞では「必要・必要なもの」を表す。名詞の単数形では a need と使う場合もあるが、no need のように冠詞を付けない表現もある。",
    "searchKeywords": "need 必要とする／必要／必要なもの 必要とする 必要／必要なもの"
  },
  {
    "id": "v_like",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "前置詞"
    ],
    "category": "感情",
    "english": "like",
    "japanese": "好きである／好む／気に入る／〜のような",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "好きである／好む／気に入る",
        "category": "感情"
      },
      {
        "pos": "前置詞",
        "meaning": "〜のような",
        "category": "比較",
        "example": "It looks like rain.",
        "exampleJa": "雨が降りそうです。"
      },
      {
        "pos": "動詞",
        "meaning": "これ、いい感じ／気に入ってきた（進行形の口語）",
        "category": "口語",
        "example": "I'm liking this.",
        "exampleJa": "これ、いい感じ／気に入ってきた。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "like",
        "example": "I like this song.",
        "exampleJa": "この曲が好きです。"
      },
      {
        "label": "三人称単数現在",
        "formName": "likes",
        "example": "He likes cats.",
        "exampleJa": "彼は猫が好きです。"
      },
      {
        "label": "過去形",
        "formName": "liked",
        "example": "I liked the movie.",
        "exampleJa": "その映画が好きでした／気に入りました。"
      },
      {
        "label": "過去分詞",
        "formName": "liked",
        "example": "I have always liked this place.",
        "exampleJa": "ずっとこの場所が好きです。"
      },
      {
        "label": "ing形",
        "formName": "liking",
        "example": "There is nothing wrong with liking it.",
        "exampleJa": "それを好きでも何も悪くありません。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>like → liked → liked",
    "beginnerTip": "動詞の like は通常、進行形にしない。liked は過去の時点で好きだったことを表す。映画を観た後など、終わった体験への感想では「気に入った」とも訳せる。今も好きかどうかは過去形だけでは分からない。",
    "searchKeywords": "like 好きである／好む／気に入る／〜のような 好きである／好む／気に入る 〜のような これ、いい感じ／気に入ってきた（進行形の口語）"
  },
  {
    "id": "v_love",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "感情",
    "english": "love",
    "japanese": "大好きだ／愛する／愛／愛情",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "大好きだ／愛する",
        "category": "感情"
      },
      {
        "pos": "名詞",
        "meaning": "愛／愛情",
        "category": "感情",
        "example": "She has a lot of love for her family.",
        "exampleJa": "彼女は家族への愛情が深いです。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "love",
        "example": "I love this place.",
        "exampleJa": "この場所が大好きです。"
      },
      {
        "label": "三人称単数現在",
        "formName": "loves",
        "example": "She loves animals.",
        "exampleJa": "彼女は動物が大好きです。"
      },
      {
        "label": "過去形",
        "formName": "loved",
        "example": "I loved that book.",
        "exampleJa": "その本が大好きでした。"
      },
      {
        "label": "過去分詞",
        "formName": "loved",
        "example": "He has loved music since childhood.",
        "exampleJa": "彼は子どもの頃から音楽を愛しています。"
      },
      {
        "label": "ing形",
        "formName": "loving",
        "example": "Loving someone can be difficult.",
        "exampleJa": "誰かを愛することは難しいこともあります。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>love → loved → loved",
    "searchKeywords": "love 大好きだ／愛する／愛／愛情 大好きだ／愛する 愛／愛情",
    "beginnerTip": "love は人だけでなく、物・食べ物・場所などにも使える。名詞では「愛・愛情」を表し、通常は数えられない名詞として使う。"
  },
  {
    "id": "v_see",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "知覚",
    "english": "see",
    "japanese": "見る／会う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "見る／会う",
        "category": "知覚"
      },
      {
        "pos": "動詞",
        "meaning": "分かる（I see.）",
        "category": "理解",
        "example": "Oh, I see.",
        "exampleJa": "ああ、なるほど。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "see",
        "example": "I can see the mountains.",
        "exampleJa": "山が見えます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "sees",
        "example": "She sees her friend every week.",
        "exampleJa": "彼女は毎週友達に会います。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "saw",
        "example": "I saw him yesterday.",
        "exampleJa": "昨日彼を見ました／彼に会いました。"
      },
      {
        "label": "過去分詞",
        "formName": "seen",
        "example": "I have seen this movie.",
        "exampleJa": "この映画を見たことがあります。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "seeing",
        "example": "I'm seeing my friend tomorrow.",
        "exampleJa": "明日友達に会う予定です。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-C<br>see → saw → seen",
    "beginnerTip": "see は自然に目に入ること、look at は意識して目を向けること、watch は一定時間注意を向けて見ること。人に会う場合、see は顔を合わせたり会って過ごしたりすること、meet は初対面や待ち合わせなど、出会う・会う行為に焦点がある。",
    "searchKeywords": "see 見る／会う 見る／会う 分かる（I see.）",
    "usageTags": [
      "自然に目に入る",
      "知覚"
    ]
  },
  {
    "id": "v_look",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "知覚",
    "english": "look",
    "japanese": "見る／目を向ける／〜に見える／見た目／表情",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "見る／目を向ける",
        "category": "知覚"
      },
      {
        "pos": "動詞",
        "meaning": "〜に見える",
        "category": "知覚",
        "example": "She looks happy.",
        "exampleJa": "彼女は幸せそうに見えます。"
      },
      {
        "pos": "名詞",
        "meaning": "見た目／表情",
        "category": "外見",
        "example": "I like this look.",
        "exampleJa": "この見た目が好きです。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "look",
        "example": "Look at this.",
        "exampleJa": "これを見て。"
      },
      {
        "label": "三人称単数現在",
        "formName": "looks",
        "example": "She looks at the sky every morning.",
        "exampleJa": "彼女は毎朝空を見ます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "looked",
        "example": "I looked outside.",
        "exampleJa": "外を見ました。"
      },
      {
        "label": "過去分詞",
        "formName": "looked",
        "example": "I have looked everywhere.",
        "exampleJa": "あちこち見て回りました／探しました。"
      },
      {
        "label": "ing形",
        "formName": "looking",
        "example": "What are you looking at?",
        "exampleJa": "何を見ているの？"
      }
    ],
    "changeType": "規則変化 (-ed)<br>look → looked → looked",
    "searchKeywords": "look 見る／目を向ける／〜に見える／見た目／表情 見る／目を向ける 〜に見える 見た目／表情",
    "usageTags": [
      "目を向ける",
      "見た目"
    ],
    "beginnerTip": "look は意識して目を向ける動作。見る対象を続ける場合は look at + 対象 が基本。look + 形容詞 では「〜に見える」という意味になる。"
  },
  {
    "id": "v_watch",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "知覚",
    "english": "watch",
    "japanese": "じっと見る／視聴する／腕時計",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "じっと見る／視聴する",
        "category": "知覚"
      },
      {
        "pos": "名詞",
        "meaning": "腕時計",
        "category": "持ち物",
        "example": "My watch stopped.",
        "exampleJa": "腕時計が止まりました。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "watch",
        "example": "I watch videos at night.",
        "exampleJa": "夜に動画を見ます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "watches",
        "example": "He watches TV after dinner.",
        "exampleJa": "彼は夕食後にテレビを見ます。"
      },
      {
        "label": "過去形",
        "formName": "watched",
        "example": "We watched the game.",
        "exampleJa": "試合を見ました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "watched",
        "example": "I have watched it twice.",
        "exampleJa": "それを2回見ました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "watching",
        "example": "She is watching the kids.",
        "exampleJa": "彼女は子どもたちを見ています。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>watch → watched → watched",
    "searchKeywords": "watch じっと見る／視聴する／腕時計 じっと見る／視聴する 腕時計",
    "usageTags": [
      "動きを見る",
      "視聴"
    ],
    "beginnerTip": "watch はテレビ・動画・試合など、動くものをある程度続けて見るときに使う。see は自然に目に入る、look は目を向ける動作。 名詞として使う場合、数えられる単数形なら a / an を付ける。動詞・形容詞などの用法では不要。"
  },
  {
    "id": "v_hear",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "知覚",
    "english": "hear",
    "japanese": "聞こえる／耳にする",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "聞こえる／耳にする",
        "category": "知覚"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "hear",
        "example": "I can hear music.",
        "exampleJa": "音楽が聞こえます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "hears",
        "example": "She hears everything.",
        "exampleJa": "彼女には全部聞こえます。"
      },
      {
        "label": "過去形",
        "formName": "heard",
        "example": "I heard a strange noise.",
        "exampleJa": "変な音を聞きました。"
      },
      {
        "label": "過去分詞",
        "formName": "heard",
        "example": "I have heard that story.",
        "exampleJa": "その話は聞いたことがあります。"
      },
      {
        "label": "ing形",
        "formName": "hearing",
        "example": "Hearing your voice made me happy.",
        "exampleJa": "あなたの声を聞いて嬉しくなりました。"
      }
    ],
    "changeType": "不規則 A-B-B<br>hear → heard → heard",
    "beginnerTip": "hear は音が自然に耳に入ること、listen は意識して耳を傾けること。",
    "searchKeywords": "hear 聞こえる／耳にする 聞こえる／耳にする",
    "usageTags": [
      "自然に聞こえる",
      "知覚"
    ]
  },
  {
    "id": "v_listen",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "知覚",
    "english": "listen",
    "japanese": "聞く／耳を傾ける",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "聞く／耳を傾ける",
        "category": "知覚"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "listen",
        "example": "Listen to me.",
        "exampleJa": "私の話を聞いて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "listens",
        "example": "He listens carefully.",
        "exampleJa": "彼は注意深く聞きます。"
      },
      {
        "label": "過去形",
        "formName": "listened",
        "example": "I listened to the song.",
        "exampleJa": "その曲を聴きました。"
      },
      {
        "label": "過去分詞",
        "formName": "listened",
        "example": "I have listened to it many times.",
        "exampleJa": "何度もそれを聴きました。"
      },
      {
        "label": "ing形",
        "formName": "listening",
        "example": "I'm listening to music.",
        "exampleJa": "音楽を聴いています。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>listen → listened → listened",
    "beginnerTip": "listen は注意して聞く動作。対象を置くときは通常 listen to を使う。hear は自然に聞こえること。",
    "searchKeywords": "listen 聞く／耳を傾ける 聞く／耳を傾ける",
    "usageTags": [
      "意識して聞く",
      "会話・音楽"
    ]
  },
  {
    "id": "v_say",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "say",
    "japanese": "言う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "言う",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "say",
        "example": "Say it again.",
        "exampleJa": "もう一度言って。"
      },
      {
        "label": "三人称単数現在",
        "formName": "says",
        "example": "She says hello every morning.",
        "exampleJa": "彼女は毎朝挨拶します。"
      },
      {
        "label": "過去形",
        "formName": "said",
        "example": "He said no.",
        "exampleJa": "彼は嫌だと言いました。"
      },
      {
        "label": "過去分詞",
        "formName": "said",
        "example": "I have said enough.",
        "exampleJa": "もう十分言いました／もう言うべきことは言った。"
      },
      {
        "label": "ing形",
        "formName": "saying",
        "example": "What are you saying?",
        "exampleJa": "何を言ってるの？"
      }
    ],
    "changeType": "不規則 A-B-B<br>say → said → said",
    "beginnerTip": "say は「何を言ったか」という言葉の内容に焦点がある。say hello（挨拶する）、say no（断る）など。",
    "searchKeywords": "say 言う 言う",
    "usageTags": [
      "言う内容",
      "発言"
    ]
  },
  {
    "id": "v_tell",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "tell",
    "japanese": "伝える／教える",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "伝える／教える",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "tell",
        "example": "Tell me the truth.",
        "exampleJa": "本当のことを教えて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "tells",
        "example": "He tells funny stories.",
        "exampleJa": "彼は面白い話をします。"
      },
      {
        "label": "過去形",
        "formName": "told",
        "example": "She told me everything.",
        "exampleJa": "彼女は全部話してくれました。"
      },
      {
        "label": "過去分詞",
        "formName": "told",
        "example": "I have told you before.",
        "exampleJa": "前にも言いました。"
      },
      {
        "label": "ing形",
        "formName": "telling",
        "example": "I'm telling the truth.",
        "exampleJa": "本当のことを言っています。"
      }
    ],
    "changeType": "不規則 A-B-B<br>tell → told → told",
    "searchKeywords": "tell 伝える／教える 伝える／教える",
    "usageTags": [
      "人に伝える",
      "情報"
    ],
    "beginnerTip": "tell は「誰に何を伝えるか」に焦点がある。tell me（私に教える）、tell her the truth（彼女に本当のことを伝える）など。通常は伝える相手を伴う。"
  },
  {
    "id": "v_speak",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "speak",
    "japanese": "話す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "話す",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "speak",
        "example": "I speak English with my friends.",
        "exampleJa": "友達とは英語で話します。"
      },
      {
        "label": "三人称単数現在",
        "formName": "speaks",
        "example": "She speaks Japanese.",
        "exampleJa": "彼女は日本語を話します。"
      },
      {
        "label": "過去形",
        "formName": "spoke",
        "example": "We spoke yesterday.",
        "exampleJa": "昨日話しました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "spoken",
        "example": "I have spoken to him.",
        "exampleJa": "彼と話しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "speaking",
        "example": "Who is speaking?",
        "exampleJa": "誰が話しているの？",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-C<br>speak → spoke → spoken",
    "beginnerTip": "speak は話す行為や、言語を話す能力に焦点がある。speak English（英語を話す）、speak slowly（ゆっくり話す）など。人に話しかける場合にも使う。",
    "searchKeywords": "speak 話す 話す",
    "usageTags": [
      "言語",
      "やや改まった会話"
    ]
  },
  {
    "id": "v_talk",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "会話",
    "english": "talk",
    "japanese": "話す／会話する／話／会話",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "話す／会話する",
        "category": "会話"
      },
      {
        "pos": "名詞",
        "meaning": "話／会話",
        "category": "会話",
        "example": "We had a long talk.",
        "exampleJa": "私たちは長く話をしました。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "talk",
        "example": "Can we talk?",
        "exampleJa": "話せる？",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "talks",
        "example": "He talks a lot.",
        "exampleJa": "彼はよく話します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "talked",
        "example": "We talked for hours.",
        "exampleJa": "何時間も話しました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "talked",
        "example": "I have talked to her.",
        "exampleJa": "彼女と話しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "talking",
        "example": "They are talking outside.",
        "exampleJa": "彼らは外で話しています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>talk → talked → talked",
    "searchKeywords": "talk 話す／会話する／話／会話 話す／会話する 話／会話",
    "usageTags": [
      "会話",
      "やり取り"
    ],
    "beginnerTip": "talk は会話や話し合いに焦点がある。talk to a friend（友達と話す）、talk about travel（旅行について話す）など。"
  },
  {
    "id": "v_ask",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "ask",
    "japanese": "尋ねる／頼む",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "尋ねる／頼む",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "ask",
        "example": "Ask me anything.",
        "exampleJa": "何でも聞いて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "asks",
        "example": "She asks good questions.",
        "exampleJa": "彼女は良い質問をします。"
      },
      {
        "label": "過去形",
        "formName": "asked",
        "example": "I asked him his name.",
        "exampleJa": "彼に名前を尋ねました。"
      },
      {
        "label": "過去分詞",
        "formName": "asked",
        "example": "I've asked that before.",
        "exampleJa": "それは前にも聞いたことがあります。"
      },
      {
        "label": "ing形",
        "formName": "asking",
        "example": "I'm asking for help.",
        "exampleJa": "助けを求めています。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>ask → asked → asked",
    "searchKeywords": "ask 尋ねる／頼む 尋ねる／頼む"
  },
  {
    "id": "v_find",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "発見",
    "english": "find",
    "japanese": "見つける／分かる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "見つける／分かる",
        "category": "発見"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "find",
        "example": "I cannot find my key.",
        "exampleJa": "鍵が見つかりません。"
      },
      {
        "label": "三人称単数現在",
        "formName": "finds",
        "example": "She finds good restaurants.",
        "exampleJa": "彼女は良いレストランを見つけます。"
      },
      {
        "label": "過去形",
        "formName": "found",
        "example": "I found my phone.",
        "exampleJa": "スマホを見つけました。"
      },
      {
        "label": "過去分詞",
        "formName": "found",
        "example": "We have found the answer.",
        "exampleJa": "答えを見つけました。"
      },
      {
        "label": "ing形",
        "formName": "finding",
        "example": "Finding it was difficult.",
        "exampleJa": "それを見つけるのは難しかったです。"
      }
    ],
    "changeType": "不規則 A-B-B<br>find → found → found",
    "searchKeywords": "find 見つける／分かる 見つける／分かる",
    "beginnerTip": "find は探した結果「見つける」。探している最中の動作は look for 。"
  },
  {
    "id": "v_use",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常生活",
    "english": "use",
    "japanese": "使う（利用する）",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "使う（利用する）",
        "category": "日常生活"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "use",
        "example": "I use this app every day.",
        "exampleJa": "このアプリを毎日使います。"
      },
      {
        "label": "三人称単数現在",
        "formName": "uses",
        "example": "She uses a laptop.",
        "exampleJa": "彼女はノートパソコンを使います。"
      },
      {
        "label": "過去形",
        "formName": "used",
        "example": "I used your pen.",
        "exampleJa": "あなたのペンを使いました。"
      },
      {
        "label": "過去分詞",
        "formName": "used",
        "example": "I have used this before.",
        "exampleJa": "これは以前使ったことがあります。"
      },
      {
        "label": "ing形",
        "formName": "using",
        "example": "He is using my phone.",
        "exampleJa": "彼は私のスマホを使っています。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>use → used → used",
    "searchKeywords": "use 使う（利用する） 使う（利用する）"
  },
  {
    "id": "v_work",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "仕事",
    "english": "work",
    "japanese": "働く／機能する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "働く／機能する",
        "category": "仕事"
      },
      {
        "pos": "名詞",
        "meaning": "仕事／作業",
        "category": "仕事",
        "example": "I have a lot of work today.",
        "exampleJa": "今日は仕事がたくさんあります。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "work",
        "example": "I work from home.",
        "exampleJa": "在宅で働いています。"
      },
      {
        "label": "三人称単数現在",
        "formName": "works",
        "example": "This button works.",
        "exampleJa": "このボタンは動きます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "worked",
        "example": "I worked yesterday.",
        "exampleJa": "昨日働きました。"
      },
      {
        "label": "過去分詞",
        "formName": "worked",
        "example": "I have worked here for a year.",
        "exampleJa": "ここで1年間働いています。"
      },
      {
        "label": "ing形",
        "formName": "working",
        "example": "I'm working now.",
        "exampleJa": "今仕事中です。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>work → worked → worked",
    "searchKeywords": "work 働く／機能する 働く／機能する 仕事／作業",
    "beginnerTip": "仕事をすること・仕事の量。仕事という活動そのものを指す。"
  },
  {
    "id": "v_live",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "生活",
    "english": "live",
    "japanese": "住む／生きる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "住む／生きる",
        "category": "生活"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "live",
        "example": "I live in Japan.",
        "exampleJa": "日本に住んでいます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "lives",
        "example": "She lives alone.",
        "exampleJa": "彼女は一人暮らしです。"
      },
      {
        "label": "過去形",
        "formName": "lived",
        "example": "I lived there before.",
        "exampleJa": "以前そこに住んでいました。"
      },
      {
        "label": "過去分詞",
        "formName": "lived",
        "example": "I have lived here for years.",
        "exampleJa": "ここに何年も住んでいます。"
      },
      {
        "label": "ing形",
        "formName": "living",
        "example": "He is living in Canada now.",
        "exampleJa": "彼は今カナダに住んでいます。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>live → lived → lived",
    "searchKeywords": "live 住む／生きる 住む／生きる",
    "beginnerTip": "live＝生活の拠点として住む。stay＝一時的に泊まる・滞在する。"
  },
  {
    "id": "v_eat",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "食事",
    "english": "eat",
    "japanese": "食べる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "食べる",
        "category": "食事"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "eat",
        "example": "I eat breakfast at home.",
        "exampleJa": "家で朝食を食べます。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "eats",
        "example": "He eats quickly.",
        "exampleJa": "彼は食べるのが速いです。"
      },
      {
        "label": "過去形",
        "formName": "ate",
        "example": "I ate too much.",
        "exampleJa": "食べすぎました。"
      },
      {
        "label": "過去分詞",
        "formName": "eaten",
        "example": "I have eaten already.",
        "exampleJa": "もう食べました。"
      },
      {
        "label": "ing形",
        "formName": "eating",
        "example": "We are eating now.",
        "exampleJa": "今食べています。"
      }
    ],
    "changeType": "不規則 A-B-C<br>eat → ate → eaten",
    "searchKeywords": "eat 食べる 食べる"
  },
  {
    "id": "v_drink",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "食事",
    "english": "drink",
    "japanese": "飲む／飲み物",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "飲む",
        "category": "食事"
      },
      {
        "pos": "名詞",
        "meaning": "飲み物",
        "category": "食事",
        "example": "Would you like a drink?",
        "exampleJa": "飲み物はいかがですか？"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "drink",
        "example": "I drink water every morning.",
        "exampleJa": "毎朝水を飲みます。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "drinks",
        "example": "She drinks coffee.",
        "exampleJa": "彼女はコーヒーを飲みます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "drank",
        "example": "I drank some tea.",
        "exampleJa": "お茶を飲みました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "drunk",
        "example": "I have drunk enough water.",
        "exampleJa": "十分水を飲みました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "drinking",
        "example": "He is drinking juice.",
        "exampleJa": "彼はジュースを飲んでいます。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-C<br>drink → drank → drunk",
    "searchKeywords": "drink 飲む／飲み物 飲む 飲み物",
    "beginnerTip": "drink は「飲む」という動詞のほか、「飲み物」という名詞でも使う。a drink＝飲み物1杯・1つ。文脈によってはお酒を指すこともある。"
  },
  {
    "id": "v_buy",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "買い物",
    "english": "buy",
    "japanese": "買う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "買う",
        "category": "買い物"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "buy",
        "example": "I buy groceries here.",
        "exampleJa": "ここで食料品を買います。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "buys",
        "example": "She buys fresh bread.",
        "exampleJa": "彼女は新鮮なパンを買います。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "bought",
        "example": "I bought a ticket.",
        "exampleJa": "チケットを買いました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "bought",
        "example": "I have bought everything.",
        "exampleJa": "必要なものは全部買いました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "buying",
        "example": "He is buying a gift.",
        "exampleJa": "彼はプレゼントを買っています。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-B<br>buy → bought → bought",
    "searchKeywords": "buy 買う 買う"
  },
  {
    "id": "v_pay",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "買い物",
    "english": "pay",
    "japanese": "支払う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "支払う",
        "category": "買い物"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "pay",
        "example": "Can I pay by card?",
        "exampleJa": "カードで払えますか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "pays",
        "example": "He pays the bill.",
        "exampleJa": "彼が会計を払います。"
      },
      {
        "label": "過去形",
        "formName": "paid",
        "example": "I paid in cash.",
        "exampleJa": "現金で払いました。"
      },
      {
        "label": "過去分詞",
        "formName": "paid",
        "example": "I have already paid.",
        "exampleJa": "もう支払いました。"
      },
      {
        "label": "ing形",
        "formName": "paying",
        "example": "She is paying now.",
        "exampleJa": "彼女は今支払っています。"
      }
    ],
    "changeType": "不規則 A-B-B<br>pay → paid → paid",
    "searchKeywords": "pay 支払う 支払う"
  },
  {
    "id": "v_wait",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常生活",
    "english": "wait",
    "japanese": "待つ",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "待つ",
        "category": "日常生活"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "wait",
        "example": "Wait here, please.",
        "exampleJa": "ここで待ってください。"
      },
      {
        "label": "三人称単数現在",
        "formName": "waits",
        "example": "She waits for the bus.",
        "exampleJa": "彼女はバスを待ちます。"
      },
      {
        "label": "過去形",
        "formName": "waited",
        "example": "I waited for an hour.",
        "exampleJa": "1時間待ちました。"
      },
      {
        "label": "過去分詞",
        "formName": "waited",
        "example": "We have waited long enough.",
        "exampleJa": "もう十分待ちました。"
      },
      {
        "label": "ing形",
        "formName": "waiting",
        "example": "I'm waiting outside.",
        "exampleJa": "外で待っています。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>wait → waited → waited",
    "beginnerTip": "人や物を待つときは wait for をよく使う。",
    "searchKeywords": "wait 待つ 待つ"
  },
  {
    "id": "v_help",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "人間関係",
    "english": "help",
    "japanese": "助ける／手伝う／助け／手伝い",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "助ける／手伝う",
        "category": "人間関係"
      },
      {
        "pos": "名詞",
        "meaning": "助け／手伝い",
        "category": "人間関係",
        "example": "I need your help.",
        "exampleJa": "あなたの助けが必要です。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "help",
        "example": "Can you help me?",
        "exampleJa": "手伝ってくれる？"
      },
      {
        "label": "三人称単数現在",
        "formName": "helps",
        "example": "This helps a lot.",
        "exampleJa": "これはとても役立ちます。"
      },
      {
        "label": "過去形",
        "formName": "helped",
        "example": "She helped me yesterday.",
        "exampleJa": "彼女は昨日手伝ってくれました。"
      },
      {
        "label": "過去分詞",
        "formName": "helped",
        "example": "You have helped me a lot.",
        "exampleJa": "たくさん助けてもらいました。"
      },
      {
        "label": "ing形",
        "formName": "helping",
        "example": "Thanks for helping me.",
        "exampleJa": "手伝ってくれてありがとう。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>help → helped → helped",
    "searchKeywords": "help 助ける／手伝う／助け／手伝い 助ける／手伝う 助け／手伝い",
    "beginnerTip": "「助け」は通常不可算。some help（手助け）。"
  },
  {
    "id": "v_try",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "行動",
    "english": "try",
    "japanese": "試す／やってみる／試み／挑戦",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "試す／やってみる",
        "category": "行動"
      },
      {
        "pos": "名詞",
        "meaning": "試み／挑戦",
        "category": "行動",
        "example": "Give it a try.",
        "exampleJa": "試してみて。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "try",
        "example": "Try this one.",
        "exampleJa": "これを試してみて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "tries",
        "example": "She tries her best.",
        "exampleJa": "彼女はベストを尽くします。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "tried",
        "example": "I tried again.",
        "exampleJa": "もう一度やってみました。"
      },
      {
        "label": "過去分詞",
        "formName": "tried",
        "example": "I have tried that before.",
        "exampleJa": "それは前に試したことがあります。"
      },
      {
        "label": "ing形",
        "formName": "trying",
        "example": "I'm trying to understand.",
        "exampleJa": "理解しようとしています。"
      }
    ],
    "changeType": "規則変化 (y→ied)<br>try → tried → tried",
    "searchKeywords": "try 試す／やってみる／試み／挑戦 試す／やってみる 試み／挑戦"
  },
  {
    "id": "v_feel",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情",
    "english": "feel",
    "japanese": "感じる／〜な気がする",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "感じる／〜な気がする",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "feel",
        "example": "I feel better today.",
        "exampleJa": "今日は気分が良いです。"
      },
      {
        "label": "三人称単数現在",
        "formName": "feels",
        "example": "It feels strange.",
        "exampleJa": "変な感じがします。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "felt",
        "example": "I felt tired.",
        "exampleJa": "疲れていると感じました。"
      },
      {
        "label": "過去分詞",
        "formName": "felt",
        "example": "I have felt this before.",
        "exampleJa": "前にもこう感じたことがあります。"
      },
      {
        "label": "ing形",
        "formName": "feeling",
        "example": "How are you feeling?",
        "exampleJa": "調子はどう？",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-B<br>feel → felt → felt",
    "searchKeywords": "feel 感じる／〜な気がする 感じる／〜な気がする"
  },
  {
    "id": "v_remember",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "記憶",
    "english": "remember",
    "japanese": "覚えている／思い出す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "覚えている／思い出す",
        "category": "記憶"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "remember",
        "example": "I remember her name.",
        "exampleJa": "彼女の名前を覚えています。"
      },
      {
        "label": "三人称単数現在",
        "formName": "remembers",
        "example": "He remembers everything.",
        "exampleJa": "彼は全部覚えています。"
      },
      {
        "label": "過去形",
        "formName": "remembered",
        "example": "I remembered where I put my keys.",
        "exampleJa": "鍵をどこに置いたか思い出しました。"
      },
      {
        "label": "過去分詞",
        "formName": "remembered",
        "example": "I have just remembered her name.",
        "exampleJa": "彼女の名前をたった今思い出しました。"
      },
      {
        "label": "ing形",
        "formName": "remembering",
        "example": "I'm remembering more now.",
        "exampleJa": "今少しずつ思い出しています。",
        "lowFrequency": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>remember → remembered → remembered",
    "searchKeywords": "remember 覚えている／思い出す 覚えている／思い出す"
  },
  {
    "id": "v_forget",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "記憶",
    "english": "forget",
    "japanese": "忘れる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "忘れる",
        "category": "記憶"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "forget",
        "example": "Do not forget your bag.",
        "exampleJa": "バッグを忘れないで。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "forgets",
        "example": "He always forgets names.",
        "exampleJa": "彼はいつも名前を忘れます。"
      },
      {
        "label": "過去形",
        "formName": "forgot",
        "example": "I forgot my umbrella.",
        "exampleJa": "傘を忘れました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "forgotten",
        "example": "I have forgotten the address.",
        "exampleJa": "住所を忘れてしまいました。"
      },
      {
        "label": "ing形",
        "formName": "forgetting",
        "example": "I keep forgetting his name.",
        "exampleJa": "彼の名前を何度も忘れてしまいます。"
      }
    ],
    "changeType": "不規則 A-B-C<br>forget → forgot → forgotten",
    "searchKeywords": "forget 忘れる 忘れる"
  },
  {
    "id": "v_read",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "学習",
    "english": "read",
    "japanese": "読む",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "読む",
        "category": "学習"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "read",
        "example": "I read every night.",
        "exampleJa": "毎晩読みます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "reads",
        "example": "She reads comics in English.",
        "exampleJa": "彼女は英語で漫画を読みます。"
      },
      {
        "label": "過去形",
        "formName": "read",
        "speechText": "red",
        "example": "I read it yesterday.",
        "exampleJa": "昨日それを読みました。"
      },
      {
        "label": "過去分詞",
        "formName": "read",
        "speechText": "red",
        "example": "I have read that book.",
        "exampleJa": "その本を読んだことがあります。"
      },
      {
        "label": "ing形",
        "formName": "reading",
        "example": "I'm reading now.",
        "exampleJa": "今読んでいます。"
      }
    ],
    "changeType": "不規則（綴りは同じ・発音が変わる）<br>read → read → read",
    "searchKeywords": "read 読む 読む"
  },
  {
    "id": "n_person",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "人",
    "english": "a person",
    "japanese": "人",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "人",
        "category": "人"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "person",
        "example": "She's a nice person.",
        "exampleJa": "彼女はいい人です。"
      },
      {
        "label": "複数形",
        "formName": "people",
        "example": "Many people are here.",
        "exampleJa": "たくさんの人がここにいます。"
      }
    ],
    "changeType": "不規則複数形",
    "beginnerTip": "person＝1人、people＝2人以上。通常、person の複数形には people を使う。1人を表す場合は a person のように a を付ける。",
    "searchKeywords": "a person 人 人"
  },
  {
    "id": "n_time",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "時間",
    "english": "time",
    "japanese": "時間／回／機会",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "時間",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "time",
        "example": "I do not have much time.",
        "exampleJa": "あまり時間がありません。"
      },
      {
        "label": "複数形",
        "formName": "times",
        "example": "We met three times.",
        "exampleJa": "私たちは3回会いました。"
      }
    ],
    "changeType": "意味によって数え方が変わる",
    "searchKeywords": "time 時間／回／機会 時間"
  },
  {
    "id": "n_day",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "時間",
    "english": "a day",
    "japanese": "日／1日",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "日／1日",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "day",
        "example": "It was a long day.",
        "exampleJa": "長い1日でした。"
      },
      {
        "label": "複数形",
        "formName": "days",
        "example": "I stayed for three days.",
        "exampleJa": "3日間滞在しました。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "a day 日／1日 日／1日"
  },
  {
    "id": "n_year",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "時間",
    "english": "a year",
    "japanese": "年／1年間",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "年／1年間",
        "category": "時間"
      },
      {
        "pos": "名詞",
        "meaning": "〜歳（years old）",
        "category": "時間",
        "example": "My brother is ten years old.",
        "exampleJa": "弟は10歳です。"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "year",
        "example": "This year is busy.",
        "exampleJa": "今年は忙しいです。"
      },
      {
        "label": "複数形",
        "formName": "years",
        "example": "I lived there for two years.",
        "exampleJa": "そこに2年間住んでいました。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "a year 年／1年間 年／1年間 〜歳（years old）"
  },
  {
    "id": "n_place",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "場所",
    "english": "a place",
    "japanese": "場所",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "場所",
        "category": "場所"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "place",
        "example": "This is a nice place.",
        "exampleJa": "ここは素敵な場所です。"
      },
      {
        "label": "複数形",
        "formName": "places",
        "example": "I want to visit many places.",
        "exampleJa": "いろいろな場所を訪れたいです。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "a place 場所 場所"
  },
  {
    "id": "n_home",
    "type": "word",
    "partOfSpeech": [
      "名詞",
      "副詞"
    ],
    "category": "場所",
    "english": "home",
    "japanese": "家／家庭／家へ／家に",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "家／家庭",
        "category": "場所"
      },
      {
        "pos": "副詞",
        "meaning": "家へ／家に",
        "category": "移動",
        "example": "I'm going home.",
        "exampleJa": "家に帰ります。"
      }
    ],
    "forms": [
      {
        "label": "名詞",
        "formName": "home",
        "example": "My home is small.",
        "exampleJa": "私の家は小さいです。",
        "pos": "名詞"
      }
    ],
    "changeType": "品詞で使い方が変わる",
    "beginnerTip": "「家に帰る」は go home（to は不要）。「家にいる」は at home。",
    "searchKeywords": "home 家／家庭／家へ／家に 家／家庭 家へ／家に"
  },
  {
    "id": "n_food",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "食事",
    "english": "food",
    "japanese": "食べ物／食事",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "食べ物／食事",
        "category": "食事"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "food",
        "example": "The food is good.",
        "exampleJa": "食べ物がおいしいです。"
      },
      {
        "label": "複数形",
        "formName": "foods",
        "example": "I like trying different foods.",
        "exampleJa": "いろいろな種類の食べ物を試すのが好きです。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "food 食べ物／食事 食べ物／食事"
  },
  {
    "id": "n_job",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "仕事",
    "english": "a job",
    "japanese": "職業・仕事",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "職業・仕事",
        "category": "仕事"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "job",
        "example": "I like my job.",
        "exampleJa": "自分の仕事が好きです。"
      },
      {
        "label": "複数形",
        "formName": "jobs",
        "example": "There are many jobs here.",
        "exampleJa": "ここには多くの仕事があります。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "a job 職業・仕事 職業・仕事",
    "beginnerTip": "職業・仕事の役割。どんな仕事に就いているか、どんな仕事を担当しているかを表す。"
  },
  {
    "id": "n_language",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "学習",
    "english": "language",
    "japanese": "言語",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "言語",
        "category": "学習"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "language",
        "example": "English is a global language.",
        "exampleJa": "英語は世界的な言語です。"
      },
      {
        "label": "複数形",
        "formName": "languages",
        "example": "She speaks three languages.",
        "exampleJa": "彼女は3か国語を話します。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "language 言語 言語"
  },
  {
    "id": "n_thing",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "基本名詞",
    "english": "a thing",
    "japanese": "もの／こと",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "もの／こと",
        "category": "基本名詞"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "thing",
        "example": "That's a good thing.",
        "exampleJa": "それはいいことです。"
      },
      {
        "label": "複数形",
        "formName": "things",
        "example": "I have many things to do.",
        "exampleJa": "やることがたくさんあります。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "a thing もの／こと もの／こと"
  },
  {
    "id": "n_problem",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "日常生活",
    "english": "a problem",
    "japanese": "問題／困りごと",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "問題／困りごと",
        "category": "日常生活"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "problem",
        "example": "I have a problem.",
        "exampleJa": "困ったことがあります。"
      },
      {
        "label": "複数形",
        "formName": "problems",
        "example": "We can solve these problems.",
        "exampleJa": "これらの問題を解決できます。"
      }
    ],
    "changeType": "規則複数形 (-s)",
    "searchKeywords": "a problem 問題／困りごと 問題／困りごと"
  },
  {
    "id": "adj_good",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "評価",
    "english": "good",
    "japanese": "良い／上手な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "良い／上手な",
        "category": "評価"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "good",
        "example": "This restaurant is good.",
        "exampleJa": "このレストランは良いです。"
      },
      {
        "label": "比較級",
        "formName": "better",
        "example": "This one is better.",
        "exampleJa": "こちらの方が良いです。"
      },
      {
        "label": "最上級",
        "formName": "best",
        "example": "This is the best one.",
        "exampleJa": "これが一番良いです。"
      }
    ],
    "changeType": "不規則比較変化",
    "searchKeywords": "good 良い／上手な 良い／上手な"
  },
  {
    "id": "adj_bad",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "評価",
    "english": "bad",
    "japanese": "悪い／ひどい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "悪い／ひどい",
        "category": "評価"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "bad",
        "example": "The weather is bad.",
        "exampleJa": "天気が悪いです。"
      },
      {
        "label": "比較級",
        "formName": "worse",
        "example": "The weather is worse today.",
        "exampleJa": "今日は天気がさらに悪いです。"
      },
      {
        "label": "最上級",
        "formName": "worst",
        "example": "That was the worst day.",
        "exampleJa": "あれは最悪の日でした。"
      }
    ],
    "changeType": "不規則比較変化",
    "searchKeywords": "bad 悪い／ひどい 悪い／ひどい"
  },
  {
    "id": "adj_big",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "大きさ",
    "english": "big",
    "japanese": "大きい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "大きい",
        "category": "大きさ"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "big",
        "example": "The room is big.",
        "exampleJa": "部屋は大きいです。"
      },
      {
        "label": "比較級",
        "formName": "bigger",
        "example": "This room is bigger.",
        "exampleJa": "この部屋の方が大きいです。"
      },
      {
        "label": "最上級",
        "formName": "biggest",
        "example": "This is the biggest room.",
        "exampleJa": "これが一番大きな部屋です。"
      }
    ],
    "changeType": "g を重ねて -er / -est",
    "searchKeywords": "big 大きい 大きい"
  },
  {
    "id": "adj_small",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "大きさ",
    "english": "small",
    "japanese": "小さい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "小さい",
        "category": "大きさ"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "small",
        "example": "This bag is small.",
        "exampleJa": "このバッグは小さいです。"
      },
      {
        "label": "比較級",
        "formName": "smaller",
        "example": "This one is smaller.",
        "exampleJa": "こちらの方が小さいです。"
      },
      {
        "label": "最上級",
        "formName": "smallest",
        "example": "This is the smallest size.",
        "exampleJa": "これが一番小さいサイズです。"
      }
    ],
    "changeType": "規則比較変化 (-er / -est)",
    "searchKeywords": "small 小さい 小さい"
  },
  {
    "id": "adj_new",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "状態",
    "english": "new",
    "japanese": "新しい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "新しい",
        "category": "状態"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "new",
        "example": "This phone is new.",
        "exampleJa": "このスマホは新しいです。"
      },
      {
        "label": "比較級",
        "formName": "newer",
        "example": "This model is newer.",
        "exampleJa": "このモデルの方が新しいです。"
      },
      {
        "label": "最上級",
        "formName": "newest",
        "example": "This is the newest model.",
        "exampleJa": "これが最新モデルです。"
      }
    ],
    "changeType": "規則比較変化 (-er / -est)",
    "searchKeywords": "new 新しい 新しい"
  },
  {
    "id": "adj_old",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "状態",
    "english": "old",
    "japanese": "古い／年を取った",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "古い／年を取った",
        "category": "状態"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "old",
        "example": "This building is old.",
        "exampleJa": "この建物は古いです。"
      },
      {
        "label": "比較級",
        "formName": "older",
        "example": "My sister is older than me.",
        "exampleJa": "姉は私より年上です。"
      },
      {
        "label": "最上級",
        "formName": "oldest",
        "example": "He is the oldest person here.",
        "exampleJa": "彼がここで一番年上です。"
      }
    ],
    "changeType": "規則比較変化 (-er / -est)",
    "searchKeywords": "old 古い／年を取った 古い／年を取った"
  },
  {
    "id": "adj_happy",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "happy",
    "japanese": "幸せな／嬉しい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "幸せな／嬉しい",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "happy",
        "example": "I'm happy today.",
        "exampleJa": "今日は嬉しいです。"
      },
      {
        "label": "比較級",
        "formName": "happier",
        "example": "I feel happier now.",
        "exampleJa": "今はもっと幸せです。"
      },
      {
        "label": "最上級",
        "formName": "happiest",
        "example": "That was my happiest day.",
        "exampleJa": "あれが一番幸せな日でした。"
      }
    ],
    "changeType": "y→ier / iest",
    "searchKeywords": "happy 幸せな／嬉しい 幸せな／嬉しい",
    "beginnerTip": "happy＝嬉しい・幸せな気持ちや状態。glad＝何かに対して「嬉しい・よかった」と感じるときによく使う。意味が重なる場面も多い。"
  },
  {
    "id": "adj_sad",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "sad",
    "japanese": "悲しい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "悲しい",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "sad",
        "example": "I feel sad.",
        "exampleJa": "悲しいです。"
      },
      {
        "label": "比較級",
        "formName": "sadder",
        "example": "She looked sadder today.",
        "exampleJa": "彼女は今日はさらに悲しそうでした。"
      },
      {
        "label": "最上級",
        "formName": "saddest",
        "example": "It was the saddest scene.",
        "exampleJa": "一番悲しい場面でした。"
      }
    ],
    "changeType": "d を重ねて -er / -est",
    "searchKeywords": "sad 悲しい 悲しい"
  },
  {
    "id": "adj_tired",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "体調",
    "english": "tired",
    "japanese": "疲れた／眠い",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "疲れた／眠い",
        "category": "体調"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "tired",
        "example": "I'm tired.",
        "exampleJa": "疲れています。"
      },
      {
        "label": "比較級",
        "formName": "more tired",
        "example": "I'm more tired today.",
        "exampleJa": "今日はもっと疲れています。"
      },
      {
        "label": "最上級",
        "formName": "most tired",
        "example": "Of everyone, I was the most tired after the trip.",
        "exampleJa": "みんなの中で、旅行の後は私が一番疲れていました。"
      }
    ],
    "changeType": "more / most を使う",
    "searchKeywords": "tired 疲れた／眠い 疲れた／眠い"
  },
  {
    "id": "adj_busy",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "状態",
    "english": "busy",
    "japanese": "忙しい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "忙しい",
        "category": "状態"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "busy",
        "example": "I'm busy today.",
        "exampleJa": "今日は忙しいです。"
      },
      {
        "label": "比較級",
        "formName": "busier",
        "example": "This week is busier.",
        "exampleJa": "今週の方が忙しいです。"
      },
      {
        "label": "最上級",
        "formName": "busiest",
        "example": "Friday is my busiest day.",
        "exampleJa": "金曜日が一番忙しい日です。"
      }
    ],
    "changeType": "y→ier / iest",
    "searchKeywords": "busy 忙しい 忙しい"
  },
  {
    "id": "adj_free",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "時間",
    "english": "free",
    "japanese": "暇な／無料の／自由な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "暇な",
        "category": "時間"
      },
      {
        "pos": "形容詞",
        "meaning": "無料の",
        "category": "買い物",
        "example": "This ticket is free.",
        "exampleJa": "このチケットは無料です。"
      },
      {
        "pos": "形容詞",
        "meaning": "自由な",
        "category": "状態",
        "example": "You are free to choose.",
        "exampleJa": "自由に選んでいいです。"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "free",
        "example": "Are you free tomorrow?",
        "exampleJa": "明日暇ですか？"
      },
      {
        "label": "比較級",
        "formName": "freer",
        "lowFrequency": true
      },
      {
        "label": "最上級",
        "formName": "freest",
        "lowFrequency": true
      }
    ],
    "changeType": "規則比較変化（-r / -st）。freer / freest は主に「より／最も自由な」の比較。",
    "beginnerTip": "「暇な」の比較は freer より、more free time など別の言い方をすることが多い。",
    "searchKeywords": "free 暇な／無料の／自由な 暇な 無料の 自由な"
  },
  {
    "id": "adj_easy",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "評価",
    "english": "easy",
    "japanese": "簡単な／楽な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "簡単な／楽な",
        "category": "評価"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "easy",
        "example": "This is easy.",
        "exampleJa": "これは簡単です。"
      },
      {
        "label": "比較級",
        "formName": "easier",
        "example": "This way is easier.",
        "exampleJa": "この方法の方が簡単です。"
      },
      {
        "label": "最上級",
        "formName": "easiest",
        "example": "This is the easiest way.",
        "exampleJa": "これが一番簡単な方法です。"
      }
    ],
    "changeType": "y→ier / iest",
    "searchKeywords": "easy 簡単な／楽な 簡単な／楽な"
  },
  {
    "id": "adj_difficult",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "評価",
    "english": "difficult",
    "japanese": "難しい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "難しい",
        "category": "評価"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "difficult",
        "example": "This question is difficult.",
        "exampleJa": "この質問は難しいです。"
      },
      {
        "label": "比較級",
        "formName": "more difficult",
        "example": "This one is more difficult.",
        "exampleJa": "こちらの方が難しいです。"
      },
      {
        "label": "最上級",
        "formName": "most difficult",
        "example": "This was the most difficult part.",
        "exampleJa": "ここが一番難しい部分でした。"
      }
    ],
    "changeType": "more / most を使う",
    "searchKeywords": "difficult 難しい 難しい"
  },
  {
    "id": "adj_important",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "評価",
    "english": "important",
    "japanese": "重要な／大切な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "重要な／大切な",
        "category": "評価"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "important",
        "example": "This is important.",
        "exampleJa": "これは重要です。"
      },
      {
        "label": "比較級",
        "formName": "more important",
        "example": "Health is more important than money.",
        "exampleJa": "健康はお金より大切です。"
      },
      {
        "label": "最上級",
        "formName": "most important",
        "example": "This is the most important point.",
        "exampleJa": "ここが一番重要な点です。"
      }
    ],
    "changeType": "more / most を使う",
    "searchKeywords": "important 重要な／大切な 重要な／大切な"
  },
  {
    "id": "adj_interesting",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "interested / interesting",
    "japanese": "興味がある／興味深い",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "興味がある／興味深い",
        "category": "感情"
      }
    ],
    "forms": [],
    "searchKeywords": "interested / interesting 興味がある／興味深い 興味がある／興味深い",
    "emotionPair": [
      {
        "heading": "自身が感じる感情",
        "word": "interested",
        "meaning": "興味がある",
        "example": "I'm interested in different cultures.",
        "exampleJa": "私はさまざまな文化に興味があります。"
      },
      {
        "heading": "対象が他者に感じさせる感情",
        "word": "interesting",
        "meaning": "興味深い",
        "example": "Different cultures are interesting.",
        "exampleJa": "さまざまな文化は興味深いです。",
        "changeNote": "変化タイプ：interesting は比較変化あり（more / most）"
      }
    ],
    "changeType": "more / most を使う"
  },
  {
    "id": "adj_different",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "比較",
    "english": "different",
    "japanese": "違う／異なる",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "違う／異なる",
        "category": "比較"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "different",
        "example": "This one is different.",
        "exampleJa": "これは違います。"
      },
      {
        "label": "比較級",
        "formName": "more different",
        "example": "They're more different than I expected.",
        "exampleJa": "それらは思っていた以上に違います。",
        "lowFrequency": true
      },
      {
        "label": "最上級",
        "formName": "most different",
        "example": "This one is the most different.",
        "exampleJa": "これが一番違います。",
        "lowFrequency": true
      }
    ],
    "changeType": "比較変化はあるが、通常は原級を使う。",
    "searchKeywords": "different 違う／異なる 違う／異なる"
  },
  {
    "id": "adv_really",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "強調",
    "english": "really",
    "japanese": "本当に／とても",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "本当に／とても",
        "category": "強調"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "really",
        "example": "I really like this.",
        "exampleJa": "これが本当に好きです。",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "really は「本当に」「とても」の意味で気持ちを強める。Really? だけで「本当に？」と聞くこともできる。",
    "searchKeywords": "really 本当に／とても 本当に／とても",
    "changeType": "変化なし"
  },
  {
    "id": "adv_actually",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "会話",
    "english": "actually",
    "japanese": "実は／実際には",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "実は／実際には",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "actually",
        "example": "Actually, I don't know.",
        "exampleJa": "実は、分かりません。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "actually",
        "example": "Actually, I don't like coffee.",
        "exampleJa": "実は、コーヒーが好きじゃないんだ。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "actually",
        "example": "Actually, I'll have tea instead.",
        "exampleJa": "いや、やっぱり紅茶にします。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "actually",
        "example": "This is actually pretty good!",
        "exampleJa": "これ、意外とかなりおいしい！",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "actually は「実は」「実際には」という意味。相手の予想と違うことを伝えたり、前の発言を訂正したりするときに使う。文脈によって「やっぱり」「意外と」と訳すこともある。",
    "searchKeywords": "actually 実は／実際には 実は／実際には",
    "changeType": "変化なし"
  },
  {
    "id": "adv_probably",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "確信度",
    "english": "probably",
    "japanese": "たぶん／おそらく",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "たぶん／おそらく",
        "category": "確信度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "probably",
        "example": "I will probably go.",
        "exampleJa": "たぶん行きます。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "probably",
        "example": "Probably.",
        "exampleJa": "たぶんね。※質問への返答",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "maybe より「そうなる可能性が高い」という感じで使われることが多い。",
    "searchKeywords": "probably たぶん／おそらく たぶん／おそらく",
    "changeType": "変化なし"
  },
  {
    "id": "adv_definitely",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "確信度",
    "english": "definitely",
    "japanese": "絶対に／間違いなく／もちろん",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "絶対に／間違いなく／もちろん",
        "category": "確信度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "definitely",
        "example": "I'll definitely call you.",
        "exampleJa": "絶対に電話するね。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "definitely",
        "example": "Definitely!",
        "exampleJa": "絶対に！／もちろん！ ※質問や誘いへの返答",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "definitely は確信や意思を強調する。absolutely と意味は近いが、definitely は内容の確実さを伝えることが中心。",
    "searchKeywords": "definitely 絶対に／間違いなく／もちろん 絶対に／間違いなく／もちろん",
    "changeType": "変化なし"
  },
  {
    "id": "adv_absolutely",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "確信度",
    "english": "absolutely",
    "japanese": "絶対に／完全に／もちろん",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "絶対に／完全に／もちろん",
        "category": "確信度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "absolutely",
        "examples": [
          {
            "example": "You're absolutely right.",
            "exampleJa": "まったくそのとおりだよ！"
          },
          {
            "example": "I absolutely love this place!",
            "exampleJa": "ここが本当に大好き！"
          },
          {
            "example": "A: Can I join you? B: Absolutely!",
            "exampleJa": "A: 一緒に行ってもいい？ B: もちろん！"
          }
        ]
      }
    ],
    "searchKeywords": "absolutely 絶対に／完全に／もちろん 絶対に／完全に／もちろん",
    "changeType": "変化なし",
    "beginnerTip": "強い肯定や確信を表し、相手への同意や好きな気持ちなどを強調するときにも使う。definitely は「確実に・間違いなく」という確信を表すことが中心。"
  },
  {
    "id": "adv_usually",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "頻度",
    "english": "usually",
    "japanese": "普段は／たいてい",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "普段は／たいてい",
        "category": "頻度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "usually",
        "example": "I usually wake up early.",
        "exampleJa": "普段は早く起きます。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "usually",
        "example": "I'm usually busy on Mondays.",
        "exampleJa": "月曜日はたいてい忙しいです。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "usually",
        "example": "Usually.",
        "exampleJa": "たいていはね。※質問への返答",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "usually は「普段は・たいてい」という習慣や普段の状態を表す。一般動詞の前、be動詞の後ろに置くことが多い。",
    "searchKeywords": "usually 普段は／たいてい 普段は／たいてい",
    "changeType": "変化なし"
  },
  {
    "id": "adv_exactly",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "会話",
    "english": "exactly",
    "japanese": "正確に／まさに／その通り",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "正確に／まさに／その通り",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "exactly",
        "example": "That is exactly what I mean.",
        "exampleJa": "まさにそういう意味です。",
        "pos": "副詞",
        "needsHint": true
      },
      {
        "label": "基本用法",
        "formName": "exactly",
        "example": "Exactly!",
        "exampleJa": "その通り！ ※質問への返答",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "exactly",
        "example": "It's exactly 5 o'clock.",
        "exampleJa": "ちょうど5時です。",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "exactly は数字・時間・内容が「正確に一致する」ことを表す。",
    "searchKeywords": "exactly 正確に／まさに／その通り 正確に／まさに／その通り",
    "changeType": "変化なし"
  },
  {
    "id": "adv_maybe",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "確信度",
    "english": "maybe",
    "japanese": "もしかすると／ひょっとしたら",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "もしかすると／ひょっとしたら",
        "category": "確信度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "maybe",
        "example": "Maybe I will stay home.",
        "exampleJa": "もしかしたら家にいるかも。",
        "pos": "副詞",
        "needsHint": true
      },
      {
        "label": "基本用法",
        "formName": "maybe",
        "example": "Maybe.",
        "exampleJa": "そうかもね。／たぶんね。※質問への返答",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "probably より確信が弱い「もしかしたら」に近い使い方が多い。",
    "searchKeywords": "maybe もしかすると／ひょっとしたら もしかすると／ひょっとしたら",
    "changeType": "変化なし"
  },
  {
    "id": "adv_always",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "頻度",
    "english": "always",
    "japanese": "いつも／常に",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "いつも／常に",
        "category": "頻度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "always",
        "example": "She always helps me.",
        "exampleJa": "彼女はいつも助けてくれます。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "always",
        "example": "I'm always busy.",
        "exampleJa": "私はいつも忙しいです。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "always",
        "example": "I'll always remember this.",
        "exampleJa": "このことはずっと忘れないよ。",
        "pos": "副詞"
      }
    ],
    "searchKeywords": "always いつも／常に いつも／常に",
    "beginnerTip": "一般動詞の前、be動詞の後ろに置くことが多い。",
    "changeType": "変化なし"
  },
  {
    "id": "adv_sometimes",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "頻度",
    "english": "sometimes",
    "japanese": "ときどき",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "ときどき",
        "category": "頻度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "sometimes",
        "example": "I sometimes eat out.",
        "exampleJa": "ときどき外食します。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "sometimes",
        "example": "Sometimes I cook at home.",
        "exampleJa": "ときどき家で料理します。",
        "pos": "副詞"
      }
    ],
    "searchKeywords": "sometimes ときどき ときどき",
    "changeType": "変化なし"
  },
  {
    "id": "adv_never",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "頻度",
    "english": "never",
    "japanese": "決して〜ない／一度も〜ない",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "決して〜ない／一度も〜ない",
        "category": "頻度"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "never",
        "example": "I never drink coffee at night.",
        "exampleJa": "夜はコーヒーを飲みません。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "never",
        "example": "I'm never late.",
        "exampleJa": "私は決して遅刻しません。",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "never 自体に否定の意味があるため、通常 not と重ねません。",
    "searchKeywords": "never 決して〜ない／一度も〜ない 決して〜ない／一度も〜ない",
    "changeType": "変化なし"
  },
  {
    "id": "adv_already",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "already",
    "japanese": "すでに／もう",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "すでに／もう",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "already",
        "example": "I already ate.",
        "exampleJa": "もう食べました。",
        "pos": "副詞"
      },
      {
        "label": "基本用法",
        "formName": "already",
        "example": "Are you already home?",
        "exampleJa": "もう家にいるの？",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "already は「すでに・もう」という意味。予想より早く何かが終わったり、ある状態になっていたりするときには、驚きの気持ちを含むこともある。",
    "searchKeywords": "already すでに／もう すでに／もう",
    "changeType": "変化なし"
  },
  {
    "id": "adv_still",
    "type": "word",
    "partOfSpeech": [
      "副詞",
      "形容詞"
    ],
    "category": "時間・状態",
    "english": "still",
    "japanese": "まだ／今でも／じっとした／動かない／それでも",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "まだ／今でも",
        "category": "時間・状態"
      },
      {
        "pos": "形容詞",
        "meaning": "じっとした／動かない",
        "category": "状態",
        "example": "Stay still.",
        "exampleJa": "じっとしていて。"
      },
      {
        "pos": "副詞",
        "meaning": "それでも",
        "category": "時間・状態",
        "example": "Still, I want to try.",
        "exampleJa": "それでも、やってみたい。"
      }
    ],
    "forms": [
      {
        "label": "副詞",
        "formName": "still",
        "example": "I'm still tired.",
        "exampleJa": "まだ疲れています。",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "still は「まだ」という継続、「じっとした」という状態を表す。文頭では「それでも」という意味でも使う。",
    "searchKeywords": "still まだ／今でも／じっとした／動かない／それでも まだ／今でも じっとした／動かない それでも",
    "changeType": "変化なし"
  },
  {
    "id": "adv_now",
    "type": "word",
    "partOfSpeech": [
      "副詞",
      "名詞"
    ],
    "category": "時間",
    "english": "now",
    "japanese": "今／今すぐ／現在／今この時",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "今／今すぐ",
        "category": "時間"
      },
      {
        "pos": "名詞",
        "meaning": "現在／今この時",
        "category": "時間",
        "example": "Now is the time to start.",
        "exampleJa": "今こそ始める時です。"
      }
    ],
    "forms": [
      {
        "label": "副詞",
        "formName": "now",
        "example": "I have to go now.",
        "exampleJa": "今行かなければなりません。",
        "pos": "副詞"
      }
    ],
    "searchKeywords": "now 今／今すぐ／現在／今この時 今／今すぐ 現在／今この時",
    "changeType": "変化なし"
  },
  {
    "id": "adv_here",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "場所",
    "english": "here",
    "japanese": "ここに／ここで",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "ここに／ここで",
        "category": "場所"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "here",
        "example": "Come here.",
        "exampleJa": "ここに来て。",
        "pos": "副詞",
        "examples": [
          {
            "example": "Come here.",
            "exampleJa": "ここに来て。"
          },
          {
            "example": "I'm here.",
            "exampleJa": "ここにいるよ。"
          }
        ]
      }
    ],
    "searchKeywords": "here ここに／ここで ここに／ここで",
    "changeType": "変化なし"
  },
  {
    "id": "adv_there",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "場所",
    "english": "there",
    "japanese": "そこに／そこで",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "そこに／そこで",
        "category": "場所"
      }
    ],
    "forms": [
      {
        "label": "場所",
        "formName": "there",
        "example": "Put it there.",
        "exampleJa": "それをそこに置いて。",
        "pos": "副詞"
      }
    ],
    "beginnerTip": "there は「そこに・そこで」という場所を表し、here （ここに・ここで）と対になる。that は「それ・あれ」とものや内容を指す。",
    "searchKeywords": "there そこに／そこで そこに／そこで",
    "otherMeanings": [
      {
        "linkExpression": "exp_there_is_are",
        "formName": "There is / There are",
        "meaning": "〜がある／いる"
      }
    ],
    "changeType": "変化なし"
  },
  {
    "id": "exp_going_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "予定",
    "english": "be going to + 動詞（原形）",
    "japanese": "〜する予定／〜するつもり",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜する予定／〜するつもり",
        "category": "予定"
      },
      {
        "pos": "表現",
        "meaning": "〜しそうだ（予測）",
        "category": "予測",
        "example": "It's going to rain.",
        "exampleJa": "雨が降りそうです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "be going to + 動詞（原形）",
        "example": "I'm going to study tonight.",
        "exampleJa": "今夜勉強する予定です。"
      },
      {
        "label": "過去形",
        "formName": "was / were going to + 動詞（原形）",
        "example": "I was going to call you.",
        "exampleJa": "あなたに電話するつもりでした。"
      },
      {
        "label": "会話形",
        "formName": "gonna + 動詞（原形）",
        "example": "I'm gonna go now.",
        "exampleJa": "もう行くね。"
      }
    ],
    "example": "I'm going to study tonight.",
    "exampleJa": "今夜勉強する予定です。",
    "spokenForm": [
      "gonna"
    ],
    "searchKeywords": "be going to + 動詞（原形） 〜する予定／〜するつもり 〜する予定／〜するつもり 予定",
    "beginnerTip": "前から決めていた予定・つもりに使います（I'm going to study tonight.）。その場で決めたときは I'll を使います（I'll help you.）。今の状況から見て「そうなりそう」と言うときにも使います（It's going to rain.）。<br>I'm going to cry.（泣きそう）"
  },
  {
    "id": "exp_want_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "希望",
    "english": "want to + 動詞（原形）",
    "japanese": "〜したい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したい",
        "category": "希望"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "want to + 動詞（原形）",
        "example": "I want to visit America.",
        "exampleJa": "アメリカに行きたいです。"
      },
      {
        "label": "過去形",
        "formName": "wanted to + 動詞（原形）",
        "example": "I wanted to see you.",
        "exampleJa": "あなたに会いたかったです。"
      },
      {
        "label": "会話形",
        "formName": "wanna + 動詞（原形）",
        "example": "I wanna go home.",
        "exampleJa": "家に帰りたい。"
      }
    ],
    "example": "I want to visit America.",
    "exampleJa": "アメリカに行きたいです。",
    "spokenForm": [
      "wanna"
    ],
    "searchKeywords": "want to + 動詞（原形） 〜したい 〜したい 希望",
    "beginnerTip": "「〜したい」の普通の言い方。I'd like to + 動詞（原形）は、より丁寧な言い方。"
  },
  {
    "id": "exp_need_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "必要",
    "english": "need to + 動詞（原形）",
    "japanese": "〜する必要がある",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜する必要がある",
        "category": "必要"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "need to + 動詞（原形）",
        "example": "I need to study.",
        "exampleJa": "勉強する必要があります。"
      },
      {
        "label": "過去形",
        "formName": "needed to + 動詞（原形）",
        "example": "I needed to rest.",
        "exampleJa": "休む必要がありました。"
      }
    ],
    "example": "I need to study.",
    "exampleJa": "勉強する必要があります。",
    "searchKeywords": "need to + 動詞（原形） 〜する必要がある 〜する必要がある 必要",
    "beginnerTip": "自分の判断や状況から見て「必要がある」ときに使う。決まりや事情でやらなければならないときは have to 。"
  },
  {
    "id": "exp_have_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "義務",
    "english": "have to + 動詞（原形）",
    "japanese": "〜しなければならない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しなければならない",
        "category": "義務"
      },
      {
        "pos": "表現",
        "meaning": "〜しなくてもいい（don't have to）",
        "category": "義務",
        "example": "You don't have to come.",
        "exampleJa": "来なくても大丈夫です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "have to + 動詞（原形）",
        "example": "I have to work tomorrow.",
        "exampleJa": "明日は働かなければなりません。"
      },
      {
        "label": "三人称単数現在",
        "formName": "has to + 動詞（原形）",
        "example": "She has to leave early.",
        "exampleJa": "彼女は早く出なければなりません。"
      },
      {
        "label": "過去形",
        "formName": "had to + 動詞（原形）",
        "example": "I had to wait.",
        "exampleJa": "待たなければなりませんでした。"
      }
    ],
    "example": "I have to work tomorrow.",
    "exampleJa": "明日は働かなければなりません。",
    "searchKeywords": "have to + 動詞（原形） 〜しなければならない 〜しなければならない 義務",
    "beginnerTip": "事情や決まりで「やらなければならない」ときに使う。don't have to は「禁止」ではなく「〜しなくてもいい」の意味。自分に必要なときは need to、強い義務や強い推量（You must be tired.）は must を使う。"
  },
  {
    "id": "exp_be_able_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "可能",
    "english": "be able to + 動詞（原形）",
    "japanese": "〜することができる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜することができる",
        "category": "可能"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "be able to + 動詞（原形）",
        "example": "I want to be able to speak English.",
        "exampleJa": "英語を話せるようになりたいです。"
      },
      {
        "label": "過去形",
        "formName": "was / were able to + 動詞（原形）",
        "example": "I was able to finish it.",
        "exampleJa": "それを終えることができました。"
      }
    ],
    "example": "I'm able to work from home.",
    "exampleJa": "在宅で働くことができます。",
    "beginnerTip": "can と似ていますが、want to の後や未来・完了形など、can をそのまま置けない形でも使える。",
    "searchKeywords": "be able to + 動詞（原形） 〜することができる 〜することができる 可能"
  },
  {
    "id": "exp_have_you_ever",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "Have you ever + 動詞（過去分詞）?",
    "japanese": "今までに〜したことがありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "今までに〜したことがありますか？",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Have you ever + 動詞（過去分詞）?",
        "example": "Have you ever been to Korea?",
        "exampleJa": "韓国に行ったことがありますか？"
      }
    ],
    "example": "Have you ever been to Korea?",
    "exampleJa": "韓国に行ったことがありますか？",
    "beginnerTip": "ever は「今までに」という経験の範囲を強調する。",
    "searchKeywords": "Have you ever + 動詞（過去分詞）? 今までに〜したことがありますか？ 今までに〜したことがありますか？ 経験"
  },
  {
    "id": "exp_ive_never",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "I've never + 動詞（過去分詞）",
    "japanese": "一度も〜したことがない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "一度も〜したことがない",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I've never + 動詞（過去分詞）",
        "example": "I've never seen this before.",
        "exampleJa": "これを今まで一度も見たことがありません。"
      }
    ],
    "example": "I've never seen this before.",
    "exampleJa": "これを今まで一度も見たことがありません。",
    "beginnerTip": "never 自体に否定の意味があるので、not は通常付けない。",
    "searchKeywords": "I've never + 動詞（過去分詞） 一度も〜したことがない 一度も〜したことがない 経験"
  },
  {
    "id": "exp_a_lot_of",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "量",
    "english": "a lot of + 名詞",
    "japanese": "たくさんの〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たくさんの〜",
        "category": "量"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "a lot of + 名詞",
        "example": "I have a lot of friends.",
        "exampleJa": "友達がたくさんいます。"
      }
    ],
    "example": "I have a lot of friends.",
    "exampleJa": "友達がたくさんいます。",
    "beginnerTip": "数えられる名詞にも数えられない名詞にも使える。",
    "searchKeywords": "a lot of + 名詞 たくさんの〜 たくさんの〜 量"
  },
  {
    "id": "exp_kind_of",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "kind of",
    "japanese": "ちょっと／なんとなく／ある意味",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょっと／なんとなく／ある意味",
        "category": "会話"
      },
      {
        "pos": "表現",
        "meaning": "まあそんな感じ！／だいたいそんな感じ！",
        "example": "Kind of!",
        "exampleJa": "まあそんな感じ！"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "kind of",
        "example": "I'm kind of tired.",
        "exampleJa": "ちょっと疲れています。"
      },
      {
        "label": "会話形",
        "formName": "kinda",
        "example": "I'm kinda nervous.",
        "exampleJa": "ちょっと緊張しています。"
      }
    ],
    "example": "I'm kind of tired.",
    "exampleJa": "ちょっと疲れています。",
    "spokenForm": [
      "kinda"
    ],
    "searchKeywords": "kind of ちょっと／なんとなく／ある意味 ちょっと／なんとなく／ある意味 会話",
    "beginnerTip": "言い切りを避けて「ちょっと／なんとなく」とぼかす言い方。強さの目安：really（とても）＞ quite（かなり）＞ kind of（ちょっと）＞ a little（少し）。"
  },
  {
    "id": "exp_a_little",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "量",
    "english": "a little",
    "japanese": "少し／少しだけ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "少し／少しだけ",
        "category": "量"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "a little",
        "example": "I speak a little English.",
        "exampleJa": "英語を少し話します。"
      }
    ],
    "example": "I speak a little English.",
    "exampleJa": "英語を少し話します。",
    "beginnerTip": "a little は数えられないものや程度が「少し」あることを表す。強さの目安：really（とても）＞ quite（かなり）＞ kind of（ちょっと）＞ a little（少し）。",
    "searchKeywords": "a little 少し／少しだけ 少し／少しだけ 量"
  },
  {
    "id": "exp_of_course",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "of course",
    "japanese": "もちろん！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もちろん！（快く承諾する）",
        "category": "会話",
        "example": "A: Can you help me?\nB: Of course!",
        "exampleJa": "A: 手伝ってくれる？\nB: もちろん！"
      },
      {
        "pos": "表現",
        "meaning": "そっか、そりゃそうだよね（納得・気づき）",
        "category": "会話",
        "example": "A: She's tired. She worked all night.\nB: Oh, of course.",
        "exampleJa": "A: 彼女、徹夜で働いて疲れてるんだ。\nB: ああ、そっか。そりゃそうだよね。"
      },
      {
        "pos": "表現",
        "meaning": "当然でしょ！（強い確信）",
        "category": "会話",
        "example": "A: Do you love your family?\nB: Of course!",
        "exampleJa": "A: 家族のこと好き？\nB: もちろん！"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "of course",
        "example": "Can you help me? Of course!",
        "exampleJa": "手伝ってくれる？ もちろん！"
      }
    ],
    "example": "Of course!",
    "exampleJa": "もちろん！",
    "searchKeywords": "of course もちろん 快く承諾 納得 気づき そっか そりゃそうだよね 当然でしょ 会話",
    "beginnerTip": "「もちろん！」という快い承諾だけでなく、理由を聞いて「考えてみれば当然だ」と納得したときにも使う。言い方や状況によっては「当然でしょ！」と強く響くこともある。"
  },
  {
    "id": "exp_i_think",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "意見",
    "english": "I think + 文",
    "japanese": "〜だと思う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だと思う",
        "category": "意見"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I think + 文",
        "example": "I think this is good.",
        "exampleJa": "これは良いと思います。"
      },
      {
        "label": "過去形",
        "formName": "I thought + 文",
        "example": "I thought you were busy.",
        "exampleJa": "あなたは忙しいと思っていました。"
      }
    ],
    "example": "I think this is good.",
    "exampleJa": "これは良いと思います。",
    "searchKeywords": "I think + 文 〜だと思う 〜だと思う 意見"
  },
  {
    "id": "exp_i_dont_know",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "I don't know",
    "japanese": "分からない／知らない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "分からない／知らない",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I don't know",
        "example": "I don't know the answer.",
        "exampleJa": "答えが分かりません。"
      },
      {
        "label": "過去形",
        "formName": "I didn't know",
        "example": "I didn't know that.",
        "exampleJa": "それは知りませんでした。"
      }
    ],
    "example": "I don't know the answer.",
    "exampleJa": "答えが分かりません。",
    "beginnerTip": "「知らない」と「分からない」の両方でよく使う。",
    "searchKeywords": "I don't know 分からない／知らない 分からない／知らない 会話"
  },
  {
    "id": "exp_what_do_you_mean",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "What do you mean?",
    "japanese": "どういう意味？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どういう意味？",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What do you mean?",
        "example": "What do you mean by that?",
        "exampleJa": "それはどういう意味？"
      }
    ],
    "example": "What do you mean by that?",
    "exampleJa": "それはどういう意味？",
    "searchKeywords": "What do you mean? どういう意味？ どういう意味？ 会話"
  },
  {
    "id": "exp_can_i",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "許可",
    "english": "Can I + 動詞（原形）?",
    "japanese": "〜してもいいですか？／〜できますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜してもいいですか？／〜できますか？",
        "category": "許可"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Can I + 動詞（原形）?",
        "example": "Can I sit here?",
        "exampleJa": "ここに座ってもいいですか？"
      }
    ],
    "example": "Can I sit here?",
    "exampleJa": "ここに座ってもいいですか？",
    "beginnerTip": "許可を求めるときによく使う。",
    "searchKeywords": "Can I + 動詞（原形）? 〜してもいいですか？／〜できますか？ 〜してもいいですか？／〜できますか？ 許可"
  },
  {
    "id": "adj_fast",
    "type": "word",
    "partOfSpeech": [
      "形容詞",
      "副詞",
      "動詞",
      "名詞"
    ],
    "category": "速さ",
    "english": "fast",
    "japanese": "速い／速く",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "速い",
        "category": "速さ"
      },
      {
        "pos": "副詞",
        "meaning": "速く",
        "category": "速さ",
        "example": "He runs fast.",
        "exampleJa": "彼は速く走ります。"
      },
      {
        "pos": "動詞",
        "meaning": "断食する",
        "category": "食事",
        "example": "I fast once a week.",
        "exampleJa": "週に1回断食します。"
      },
      {
        "pos": "名詞",
        "meaning": "断食",
        "category": "食事",
        "example": "He went on a three-day fast.",
        "exampleJa": "彼は3日間断食しました。"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "fast",
        "example": "This train is fast.",
        "exampleJa": "この電車は速いです。"
      },
      {
        "label": "比較級",
        "formName": "faster",
        "example": "This one is faster.",
        "exampleJa": "こちらの方が速いです。"
      },
      {
        "label": "最上級",
        "formName": "fastest",
        "example": "This is the fastest route.",
        "exampleJa": "これが一番速いルートです。"
      }
    ],
    "changeType": "fast → faster → fastest",
    "beginnerTip": "fast は形容詞で「速い」、副詞で「速く」という意味。fastly という形にはせず、どちらも fast を使う。",
    "searchKeywords": "fast 速い／速く 速い 速く 断食する 断食"
  },
  {
    "id": "prep_into",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "方向",
    "english": "into",
    "japanese": "〜の中へ／〜の中に",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜の中へ／〜の中に",
        "category": "方向"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "into",
        "example": "She walked into the room.",
        "exampleJa": "彼女は部屋の中へ入りました。"
      }
    ],
    "searchKeywords": "into 〜の中へ／〜の中に 〜の中へ／〜の中に",
    "otherMeanings": [
      {
        "linkExpression": "exp_be_into",
        "formName": "be into ...",
        "meaning": "〜にハマっている／興味がある"
      }
    ],
    "changeType": "変化なし"
  },
  {
    "id": "v_put",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "put",
    "japanese": "置く／入れる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "置く／入れる",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "put",
        "example": "Put it here.",
        "exampleJa": "ここに置いて。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "puts",
        "example": "She puts her phone here.",
        "exampleJa": "彼女はここにスマホを置きます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "put",
        "example": "I put it on the table.",
        "exampleJa": "それをテーブルに置きました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "put",
        "example": "I've put my bag on the chair.",
        "exampleJa": "バッグを椅子の上に置きました。"
      },
      {
        "label": "ing形",
        "formName": "putting",
        "example": "I'm putting it in my bag.",
        "exampleJa": "バッグに入れているところです。"
      }
    ],
    "changeType": "不規則変化<br>put → put → put",
    "searchKeywords": "put 置く／入れる 置く／入れる",
    "otherMeanings": [
      {
        "pos": "表現",
        "meaning": "片付ける",
        "formName": "put away",
        "linkExpression": "exp_put_away"
      }
    ]
  },
  {
    "id": "v_keep",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "keep",
    "japanese": "保つ／続ける／取っておく",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "保つ／取っておく",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "keep",
        "example": "Keep this safe.",
        "exampleJa": "これを安全に保管して。"
      },
      {
        "label": "三人称単数現在",
        "formName": "keeps",
        "example": "She keeps her room clean.",
        "exampleJa": "彼女は部屋をきれいに保っています。"
      },
      {
        "label": "過去形",
        "formName": "kept",
        "example": "I kept the ticket.",
        "exampleJa": "チケットを取っておきました。"
      },
      {
        "label": "過去分詞",
        "formName": "kept",
        "example": "I have kept this for years.",
        "exampleJa": "これを何年も取ってあります。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "keeping",
        "example": "I'm keeping this ticket.",
        "exampleJa": "このチケットは取っておきます。"
      }
    ],
    "changeType": "不規則変化<br>keep → kept → kept",
    "searchKeywords": "keep 保つ／続ける／取っておく 保つ／取っておく",
    "otherMeanings": [
      {
        "linkExpression": "exp_keep_ing",
        "formName": "keep + 動詞(ing)",
        "meaning": "〜し続ける"
      }
    ]
  },
  {
    "id": "v_leave",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "移動",
    "english": "leave",
    "japanese": "去る／置いていく／残す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "去る／置いていく／残す",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "leave",
        "example": "I leave at eight.",
        "exampleJa": "8時に出ます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "leaves",
        "example": "She leaves early.",
        "exampleJa": "彼女は早く出ます。"
      },
      {
        "label": "過去形",
        "formName": "left",
        "example": "I left my phone at home.",
        "exampleJa": "スマホを家に置いてきました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "left",
        "example": "He has left already.",
        "exampleJa": "彼はもう出ました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "leaving",
        "example": "I'm leaving now.",
        "exampleJa": "今出るところです。",
        "needsHint": true
      }
    ],
    "changeType": "不規則変化<br>leave → left → left",
    "searchKeywords": "leave 去る／置いていく／残す 去る／置いていく／残す"
  },
  {
    "id": "v_mean",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "mean",
    "japanese": "意味する／意図する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "意味する／意図する",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "mean",
        "example": "What does this mean?",
        "exampleJa": "これはどういう意味？",
        "examples": [
          {
            "example": "What does this mean?",
            "exampleJa": "これはどういう意味？"
          },
          {
            "example": "What do you mean?",
            "exampleJa": "どういう意味？"
          }
        ]
      },
      {
        "label": "三人称単数現在",
        "formName": "means",
        "example": "It means the same thing.",
        "exampleJa": "同じ意味です。"
      },
      {
        "label": "過去形",
        "formName": "meant",
        "example": "I meant no harm.",
        "exampleJa": "悪気はありませんでした。"
      },
      {
        "label": "過去分詞",
        "formName": "meant",
        "example": "I have always meant to ask you.",
        "exampleJa": "ずっとあなたに聞こうと思っていました。"
      },
      {
        "label": "ing形",
        "formName": "meaning",
        "example": "I left without meaning to upset you.",
        "exampleJa": "あなたを傷つけるつもりはなく、その場を離れました。",
        "lowFrequency": true
      }
    ],
    "changeType": "不規則変化<br>mean → meant → meant",
    "searchKeywords": "mean 意味する／意図する 意味する／意図する"
  },
  {
    "id": "v_happen",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "出来事",
    "english": "happen",
    "japanese": "起こる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "起こる",
        "category": "出来事"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "happen",
        "example": "Things happen.",
        "exampleJa": "いろいろなことが起こります。"
      },
      {
        "label": "三人称単数現在",
        "formName": "happens",
        "example": "It happens sometimes.",
        "exampleJa": "そういうことは時々あります。"
      },
      {
        "label": "過去形",
        "formName": "happened",
        "example": "What happened?",
        "exampleJa": "何があったの？"
      },
      {
        "label": "過去分詞",
        "formName": "happened",
        "example": "This has happened before.",
        "exampleJa": "これは以前にも起きたことがあります。"
      },
      {
        "label": "ing形",
        "formName": "happening",
        "example": "What is happening?",
        "exampleJa": "何が起きているの？"
      }
    ],
    "changeType": "規則変化<br>happen → happened → happened",
    "searchKeywords": "happen 起こる 起こる"
  },
  {
    "id": "v_call",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "会話",
    "english": "call",
    "japanese": "呼ぶ／電話する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "呼ぶ／電話する",
        "category": "会話"
      },
      {
        "pos": "名詞",
        "meaning": "電話・通話",
        "category": "会話",
        "example": "Give me a call tonight.",
        "exampleJa": "今夜電話して。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "call",
        "example": "Call me later.",
        "exampleJa": "あとで電話して。"
      },
      {
        "label": "三人称単数現在",
        "formName": "calls",
        "example": "She calls me every day.",
        "exampleJa": "彼女は毎日私に電話します。"
      },
      {
        "label": "過去形",
        "formName": "called",
        "example": "I called her yesterday.",
        "exampleJa": "昨日彼女に電話しました。"
      },
      {
        "label": "過去分詞",
        "formName": "called",
        "example": "I have called twice.",
        "exampleJa": "2回電話しました。"
      },
      {
        "label": "ing形",
        "formName": "calling",
        "example": "I'm calling a taxi.",
        "exampleJa": "タクシーを呼んでいます。"
      }
    ],
    "changeType": "規則変化<br>call → called → called",
    "searchKeywords": "call 呼ぶ／電話する 呼ぶ／電話する 電話・通話",
    "beginnerTip": "名詞として使う場合、数えられる単数形なら a / an を付ける。動詞・形容詞などの用法では不要。",
    "otherMeanings": [
      {
        "pos": "名詞",
        "meaning": "電話・通話",
        "category": "会話",
        "example": "Give me a call tonight.",
        "exampleJa": "今夜電話して。"
      },
      {
        "linkExpression": "exp_give_a_call",
        "formName": "give + 人 + a call",
        "meaning": "人に電話する"
      }
    ]
  },
  {
    "id": "v_bring",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "移動",
    "english": "bring",
    "japanese": "持ってくる／持っていく／連れてくる／連れていく",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "持ってくる／持っていく／連れてくる／連れていく",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "bring",
        "example": "Bring your passport.",
        "exampleJa": "パスポートを持ってきて。",
        "examples": [
          {
            "example": "Bring your passport.",
            "exampleJa": "パスポートを持ってきて。"
          },
          {
            "example": "Can I bring my friend?",
            "exampleJa": "友達も連れて行っていい？"
          }
        ]
      },
      {
        "label": "三人称単数現在",
        "formName": "brings",
        "example": "She brings lunch.",
        "exampleJa": "彼女は昼食を持ってきます。"
      },
      {
        "label": "過去形",
        "formName": "brought",
        "example": "I brought a gift.",
        "exampleJa": "プレゼントを持ってきました。"
      },
      {
        "label": "過去分詞",
        "formName": "brought",
        "example": "I have brought everything.",
        "exampleJa": "全部持ってきました。"
      },
      {
        "label": "ing形",
        "formName": "bringing",
        "example": "I'm bringing some water.",
        "exampleJa": "水を持ってきます。"
      }
    ],
    "changeType": "不規則変化<br>bring → brought → brought",
    "searchKeywords": "bring 持ってくる／持っていく／連れてくる／連れていく 持ってくる／持っていく／連れてくる／連れていく",
    "usageTags": [
      "こちらへ持ってくる",
      "移動"
    ],
    "beginnerTip": "bring は話し手や聞き手がいる場所・集まる場所へ「持っていく／連れていく」。take は別の場所へ「持っていく／連れていく」。どこを基準に考えるかで使い分ける。"
  },
  {
    "id": "v_become",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "変化",
    "english": "become",
    "japanese": "〜になる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "〜になる",
        "category": "変化"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "become",
        "example": "It can become a problem.",
        "exampleJa": "問題になることがあります。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "becomes",
        "example": "It becomes easier.",
        "exampleJa": "簡単になります。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "became",
        "example": "It became dark.",
        "exampleJa": "暗くなりました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "become",
        "example": "She has become stronger.",
        "exampleJa": "彼女は強くなりました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "becoming",
        "example": "It is becoming popular.",
        "exampleJa": "人気が出てきています。",
        "needsHint": true
      }
    ],
    "changeType": "不規則変化<br>become → became → become",
    "searchKeywords": "become 〜になる 〜になる",
    "beginnerTip": "become と get はどちらも「〜になる」を表す。become は状態・立場・関係などの変化に幅広く使い、get は形容詞と組み合わせて状態の変化を表すことが多い。"
  },
  {
    "id": "v_start",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "start",
    "japanese": "始める／始まる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "始める／始まる",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "start",
        "example": "I start work at ten.",
        "exampleJa": "10時に仕事を始めます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "starts",
        "example": "The movie starts at seven.",
        "exampleJa": "映画は7時に始まります。"
      },
      {
        "label": "過去形",
        "formName": "started",
        "example": "It started yesterday.",
        "exampleJa": "昨日始まりました。"
      },
      {
        "label": "過去分詞",
        "formName": "started",
        "example": "I have started a new job.",
        "exampleJa": "新しい仕事を始めました。"
      },
      {
        "label": "ing形",
        "formName": "starting",
        "example": "It is starting to rain.",
        "exampleJa": "雨が降り始めています。"
      }
    ],
    "changeType": "規則変化<br>start → started → started",
    "searchKeywords": "start 始める／始まる 始める／始まる"
  },
  {
    "id": "v_stop",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "stop",
    "japanese": "止める／止まる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "止める／止まる",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "stop",
        "example": "Stop here.",
        "exampleJa": "ここで止まって。"
      },
      {
        "label": "三人称単数現在",
        "formName": "stops",
        "example": "The bus stops here.",
        "exampleJa": "バスはここに止まります。"
      },
      {
        "label": "過去形",
        "formName": "stopped",
        "example": "I stopped working.",
        "exampleJa": "仕事をやめました。"
      },
      {
        "label": "過去分詞",
        "formName": "stopped",
        "example": "It has stopped raining.",
        "exampleJa": "雨がやみました。"
      },
      {
        "label": "ing形",
        "formName": "stopping",
        "example": "We are stopping for lunch.",
        "exampleJa": "昼食のために止まるところです。"
      }
    ],
    "changeType": "p重ね + -ed / -ing<br>stop → stopped → stopped",
    "searchKeywords": "stop 止める／止まる 止める／止まる",
    "otherMeanings": [
      {
        "linkExpression": "exp_stop_ing",
        "formName": "stop + 動詞(ing)",
        "meaning": "〜するのをやめる"
      },
      {
        "linkExpression": "exp_stop_to",
        "formName": "stop to + 動詞(原形)",
        "meaning": "〜するために立ち止まる"
      }
    ]
  },
  {
    "id": "v_let",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "基本動詞",
    "english": "let",
    "japanese": "〜させてあげる／〜するのを許す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "〜させてあげる／〜するのを許す",
        "category": "基本動詞"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "let",
        "example": "Let me try.",
        "exampleJa": "私にやらせて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "lets",
        "example": "She lets me choose.",
        "exampleJa": "彼女は私に選ばせてくれます。"
      },
      {
        "label": "過去形",
        "formName": "let",
        "example": "He let me go.",
        "exampleJa": "彼は私を行かせてくれました。"
      },
      {
        "label": "過去分詞",
        "formName": "let",
        "example": "They have let us know.",
        "exampleJa": "彼らは私たちに知らせてくれました。"
      },
      {
        "label": "ing形",
        "formName": "letting",
        "example": "She is letting him decide.",
        "exampleJa": "彼女は彼に決めさせています。",
        "needsHint": true
      }
    ],
    "changeType": "不規則変化<br>let → let → let",
    "searchKeywords": "let 〜させてあげる／〜するのを許す 〜させてあげる／〜するのを許す",
    "beginnerTip": "let + 人 + 動詞(原形) で「人に〜させる／〜するのを許す」。",
    "otherMeanings": [
      {
        "linkExpression": "exp_let_know",
        "formName": "let + 人 + know",
        "meaning": "人に知らせる"
      }
    ]
  },
  {
    "id": "v_show",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "show",
    "japanese": "見せる／示す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "見せる／示す",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "show",
        "example": "Show me the picture.",
        "exampleJa": "写真を見せて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "shows",
        "example": "It shows the time.",
        "exampleJa": "それは時間を表示します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "showed",
        "example": "She showed me the way.",
        "exampleJa": "彼女は道を教えてくれました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "shown",
        "example": "I have shown you this before.",
        "exampleJa": "前にこれを見せたことがあります。"
      },
      {
        "label": "ing形",
        "formName": "showing",
        "example": "He is showing us around.",
        "exampleJa": "彼が案内してくれています。",
        "needsHint": true
      }
    ],
    "changeType": "不規則変化<br>show → showed → shown",
    "searchKeywords": "show 見せる／示す 見せる／示す",
    "otherMeanings": [
      {
        "linkExpression": "exp_show_around",
        "formName": "show + 人 + around",
        "meaning": "人を案内する"
      }
    ]
  },
  {
    "id": "v_move",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "移動",
    "english": "move",
    "japanese": "動く／動かす／引っ越す",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "動く／動かす／引っ越す",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "move",
        "example": "Move a little.",
        "exampleJa": "少し動いて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "moves",
        "example": "The train moves slowly.",
        "exampleJa": "その電車はゆっくり動きます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "moved",
        "example": "I moved last year.",
        "exampleJa": "去年引っ越しました。"
      },
      {
        "label": "過去分詞",
        "formName": "moved",
        "example": "We have moved the table.",
        "exampleJa": "テーブルを動かしました。"
      },
      {
        "label": "ing形",
        "formName": "moving",
        "example": "I'm moving next month.",
        "exampleJa": "来月引っ越します。"
      }
    ],
    "changeType": "規則変化<br>move → moved → moved",
    "searchKeywords": "move 動く／動かす／引っ越す 動く／動かす／引っ越す"
  },
  {
    "id": "v_turn",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "移動",
    "english": "turn",
    "japanese": "回す／曲がる／〜になる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "回す／曲がる／〜になる",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "turn",
        "example": "Turn left here.",
        "exampleJa": "ここで左に曲がって。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "turns",
        "example": "This road turns left.",
        "exampleJa": "この道は左に曲がっています。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "turned",
        "example": "The sky turned red.",
        "exampleJa": "空が赤くなりました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "turned",
        "example": "I've turned the chair around.",
        "exampleJa": "椅子の向きを変えました。"
      },
      {
        "label": "ing形",
        "formName": "turning",
        "example": "We are turning right here.",
        "exampleJa": "ここで右に曲がります。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化<br>turn → turned → turned",
    "searchKeywords": "turn 回す／曲がる／〜になる 回す／曲がる／〜になる",
    "otherMeanings": [
      {
        "linkExpression": "exp_turn_off",
        "formName": "turn off",
        "meaning": "電源・明かりを消す"
      }
    ]
  },
  {
    "id": "v_stay",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "旅行",
    "english": "stay",
    "japanese": "滞在する／〜のままでいる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "滞在する／〜のままでいる",
        "category": "旅行"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "stay",
        "example": "Stay here.",
        "exampleJa": "ここにいて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "stays",
        "example": "She stays here every summer.",
        "exampleJa": "彼女は毎年夏にここへ滞在します。"
      },
      {
        "label": "過去形",
        "formName": "stayed",
        "example": "We stayed for a week.",
        "exampleJa": "1週間滞在しました。"
      },
      {
        "label": "過去分詞",
        "formName": "stayed",
        "example": "I have stayed here before.",
        "exampleJa": "以前ここに泊まったことがあります。"
      },
      {
        "label": "ing形",
        "formName": "staying",
        "example": "I'm staying at a hotel.",
        "exampleJa": "ホテルに泊まっています。"
      }
    ],
    "changeType": "規則変化<br>stay → stayed → stayed",
    "searchKeywords": "stay 滞在する／〜のままでいる 滞在する／〜のままでいる",
    "beginnerTip": "stay は一時的に泊まる・滞在する・とどまること。live は生活の拠点として住むこと。"
  },
  {
    "id": "v_meet",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "人",
    "english": "meet",
    "japanese": "会う／初めて会う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "会う／初めて会う",
        "category": "人"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "meet",
        "example": "Nice to meet you.",
        "exampleJa": "はじめまして。"
      },
      {
        "label": "三人称単数現在",
        "formName": "meets",
        "example": "She meets clients online.",
        "exampleJa": "彼女はオンラインで顧客に会います。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "met",
        "example": "I met her yesterday.",
        "exampleJa": "昨日彼女に会いました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "met",
        "example": "We have met before.",
        "exampleJa": "以前会ったことがあります。"
      },
      {
        "label": "ing形",
        "formName": "meeting",
        "example": "I'm meeting a friend later.",
        "exampleJa": "あとで友人に会います。",
        "needsHint": true
      }
    ],
    "changeType": "不規則変化<br>meet → met → met",
    "searchKeywords": "meet 会う／初めて会う 会う／初めて会う"
  },
  {
    "id": "v_lose",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "lose",
    "japanese": "失う／なくす／負ける",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "失う／なくす／負ける",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "lose",
        "example": "Do not lose this.",
        "exampleJa": "これをなくさないで。"
      },
      {
        "label": "三人称単数現在",
        "formName": "loses",
        "example": "He loses things often.",
        "exampleJa": "彼はよく物をなくします。"
      },
      {
        "label": "過去形",
        "formName": "lost",
        "example": "I lost my key.",
        "exampleJa": "鍵をなくしました。"
      },
      {
        "label": "過去分詞",
        "formName": "lost",
        "example": "I've lost my keys.",
        "exampleJa": "鍵をなくしました。"
      },
      {
        "label": "ing形",
        "formName": "losing",
        "example": "We are losing the game.",
        "exampleJa": "試合で負けています。"
      }
    ],
    "changeType": "不規則変化<br>lose → lost → lost",
    "searchKeywords": "lose 失う／なくす／負ける 失う／なくす／負ける",
    "otherMeanings": [
      {
        "linkExpression": "exp_lose_track_of_time",
        "formName": "lose track of time",
        "meaning": "時間を忘れる／時間の感覚を失う"
      }
    ]
  },
  {
    "id": "v_win",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "win",
    "japanese": "勝つ／勝ち取る",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "勝つ／勝ち取る",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "win",
        "example": "I want to win.",
        "exampleJa": "勝ちたいです。"
      },
      {
        "label": "三人称単数現在",
        "formName": "wins",
        "example": "She wins often.",
        "exampleJa": "彼女はよく勝ちます。"
      },
      {
        "label": "過去形",
        "formName": "won",
        "example": "We won the game.",
        "exampleJa": "試合に勝ちました。"
      },
      {
        "label": "過去分詞",
        "formName": "won",
        "example": "He has won twice.",
        "exampleJa": "彼は2回勝っています。"
      },
      {
        "label": "ing形",
        "formName": "winning",
        "example": "They are winning.",
        "exampleJa": "彼らが勝っています。"
      }
    ],
    "changeType": "不規則変化<br>win → won → won",
    "searchKeywords": "win 勝つ／勝ち取る 勝つ／勝ち取る"
  },
  {
    "id": "v_understand",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "理解",
    "english": "understand",
    "japanese": "理解する／分かる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "理解する／分かる",
        "category": "理解"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "understand",
        "example": "I understand.",
        "exampleJa": "分かりました。",
        "needsHint": true,
        "examples": [
          {
            "example": "I understand.",
            "exampleJa": "分かりました。"
          },
          {
            "example": "I understand how you feel.",
            "exampleJa": "あなたの気持ちは分かるよ。"
          }
        ]
      },
      {
        "label": "三人称単数現在",
        "formName": "understands",
        "example": "She understands me.",
        "exampleJa": "彼女は私のことを理解してくれます。"
      },
      {
        "label": "過去形",
        "formName": "understood",
        "example": "I understood the question.",
        "exampleJa": "質問の意味が分かりました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "understood",
        "example": "I've finally understood what you meant.",
        "exampleJa": "やっとあなたの言いたかったことが分かりました。"
      },
      {
        "label": "ing形",
        "formName": "understanding",
        "example": "Understanding this takes time.",
        "exampleJa": "これを理解するには時間がかかります。"
      }
    ],
    "changeType": "不規則変化<br>understand → understood → understood",
    "searchKeywords": "understand 理解する／分かる 理解する／分かる",
    "beginnerTip": "understand は内容や相手の気持ちが分かること。know は知識として知っていること。"
  },
  {
    "id": "v_believe",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "考え",
    "english": "believe",
    "japanese": "信じる／〜と思う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "信じる／〜と思う",
        "category": "考え"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "believe",
        "example": "I believe you.",
        "exampleJa": "あなたを信じます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "believes",
        "example": "She believes in herself.",
        "exampleJa": "彼女は自分を信じています。"
      },
      {
        "label": "過去形",
        "formName": "believed",
        "example": "I believed it was true.",
        "exampleJa": "それが本当だと思っていました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "believed",
        "example": "I have always believed that.",
        "exampleJa": "ずっとそう信じてきました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "believing",
        "example": "Believing in yourself is important.",
        "exampleJa": "自分を信じることは大切です。"
      }
    ],
    "changeType": "規則変化<br>believe → believed → believed",
    "searchKeywords": "believe 信じる／〜と思う 信じる／〜と思う",
    "beginnerTip": "believe は「本当だと信じる・思う」、think は「〜と思う」、hope は「〜だといいなと願う」。",
    "otherMeanings": [
      {
        "linkExpression": "exp_believe_in_person",
        "formName": "believe in + 人",
        "meaning": "人の能力や可能性を信じる"
      }
    ]
  },
  {
    "id": "v_hope",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情",
    "english": "hope",
    "japanese": "望む／〜だといいと思う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "望む／〜だといいと思う",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "hope",
        "example": "I hope you are okay.",
        "exampleJa": "元気だといいな。"
      },
      {
        "label": "三人称単数現在",
        "formName": "hopes",
        "example": "She hopes to visit Japan.",
        "exampleJa": "彼女は日本を訪れたいと思っています。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "hoped",
        "example": "I hoped to see you.",
        "exampleJa": "あなたに会えたらいいと思っていました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "hoped",
        "example": "I have always hoped to visit.",
        "exampleJa": "ずっと訪れたいと思っていました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "hoping",
        "example": "I'm hoping to go next year.",
        "exampleJa": "来年行けたらと思っています。"
      }
    ],
    "changeType": "規則変化<br>hope → hoped → hoped",
    "searchKeywords": "hope 望む／〜だといいと思う 望む／〜だといいと思う",
    "beginnerTip": "hope は「そうなってほしい」という願いを表す。"
  },
  {
    "id": "v_guess",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "guess",
    "japanese": "推測する／〜かなと思う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "推測する／〜かなと思う",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "guess",
        "example": "I guess so.",
        "exampleJa": "そうかもね。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "guesses",
        "example": "He guesses the answer.",
        "exampleJa": "彼は答えを推測します。"
      },
      {
        "label": "過去形",
        "formName": "guessed",
        "example": "I guessed wrong.",
        "exampleJa": "予想が外れました。"
      },
      {
        "label": "過去分詞",
        "formName": "guessed",
        "example": "I've guessed the answer.",
        "exampleJa": "答えを推測しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "guessing",
        "example": "I'm just guessing.",
        "exampleJa": "ただの推測です。"
      }
    ],
    "changeType": "規則変化<br>guess → guessed → guessed",
    "searchKeywords": "guess 推測する／〜かなと思う 推測する／〜かなと思う 〜だと思う／〜じゃないかな（I guess）",
    "usageTags": [
      "控えめな意見",
      "推測"
    ],
    "beginnerTip": "I guess は、はっきり分からない中で推測するときに使う。I think より自信がなさそうに聞こえることがある。また、「まあ、そうかな」と控えめに受け入れる意味でも使う。確信度は話し方や文脈によって変わる。",
    "otherMeanings": [
      {
        "linkExpression": "exp_i_guess",
        "formName": "I guess ...",
        "meaning": "〜だと思う／〜かな"
      }
    ]
  },
  {
    "id": "v_seem",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "印象",
    "english": "seem",
    "japanese": "〜のように思える／見える",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "〜のように思える／見える",
        "category": "印象"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "seem",
        "example": "You seem tired.",
        "exampleJa": "疲れているようですね。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "seems",
        "example": "It seems fine.",
        "exampleJa": "問題なさそうです。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "seemed",
        "example": "It seemed strange.",
        "exampleJa": "変に思えました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "seemed",
        "example": "It has always seemed strange to me.",
        "exampleJa": "私にはずっと不思議に思えます。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "seeming",
        "lowFrequency": true
      }
    ],
    "changeType": "規則変化<br>seem → seemed → seemed",
    "searchKeywords": "seem 〜のように思える／見える 〜のように思える／見える",
    "usageTags": [
      "印象・推測",
      "状況から判断"
    ],
    "beginnerTip": "seem は見た目だけでなく、状況・話・雰囲気から「〜のようだ」と判断できる。look like は見た目の印象や外見の類似により重点がある。"
  },
  {
    "id": "v_sound",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "印象",
    "english": "sound",
    "japanese": "〜に聞こえる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "〜に聞こえる",
        "category": "印象"
      },
      {
        "pos": "名詞",
        "meaning": "音",
        "category": "知覚",
        "example": "I heard a strange sound.",
        "exampleJa": "変な音が聞こえた。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "sound",
        "example": "Does that sound good?",
        "exampleJa": "それでいい？"
      },
      {
        "label": "三人称単数現在",
        "formName": "sounds",
        "example": "It sounds strange.",
        "exampleJa": "なんか変だね。"
      },
      {
        "label": "過去形",
        "formName": "sounded",
        "example": "That sounded fun!",
        "exampleJa": "楽しそうだったね！"
      },
      {
        "label": "過去分詞",
        "formName": "sounded",
        "example": "That has always sounded strange to me.",
        "exampleJa": "それって前からずっと変だと思ってたんだ。"
      },
      {
        "label": "ing形",
        "formName": "sounding",
        "example": "You're sounding much better today.",
        "exampleJa": "今日は声がずいぶん元気そうだね。"
      }
    ],
    "beginnerTip": "sound + 形容詞 で「〜に聞こえる／〜そうだ」という印象を表す。実際に音が聞こえる場合だけでなく、話の内容や提案に対する印象にも使う。",
    "searchKeywords": "sound 〜に聞こえる 〜に聞こえる 音",
    "changeType": "規則変化<br>sound → sounded → sounded"
  },
  {
    "id": "v_mind",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "会話",
    "english": "mind",
    "japanese": "気にする／嫌がる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "気にする／嫌がる",
        "category": "会話"
      },
      {
        "pos": "名詞",
        "meaning": "心／考え",
        "category": "考え",
        "example": "I changed my mind.",
        "exampleJa": "気が変わったよ。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "mind",
        "example": "Do you mind if I sit here?",
        "exampleJa": "ここに座ってもいいですか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "minds",
        "example": "She minds the noise.",
        "exampleJa": "彼女はその騒音を気にしている。"
      },
      {
        "label": "過去形",
        "formName": "minded",
        "example": "I minded the noise last night.",
        "exampleJa": "昨夜はその騒音が気になった。"
      },
      {
        "label": "過去分詞",
        "formName": "minded",
        "example": "I've never minded being alone.",
        "exampleJa": "一人でいるのを嫌だと思ったことはないよ。"
      },
      {
        "label": "ing形",
        "formName": "minding",
        "example": "I'm just minding my own business.",
        "exampleJa": "私はただ自分のことをしているだけだよ。"
      }
    ],
    "beginnerTip": "Do you mind if I ...? (私が〜したら嫌ですか？)と尋ねることで、許可を求める表現になる。そのため、「いいですよ」と答える場合は No, not at all.（全然構わないよ）などと答える。",
    "searchKeywords": "mind 気にする／嫌がる 気にする／嫌がる 心／考え",
    "changeType": "規則変化<br>mind → minded → minded"
  },
  {
    "id": "v_matter",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "評価",
    "english": "matter",
    "japanese": "重要である／問題になる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "重要である／問題になる",
        "category": "評価"
      },
      {
        "pos": "名詞",
        "meaning": "問題／事柄",
        "category": "問題",
        "example": "What's the matter?",
        "exampleJa": "どうしたの？"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "matter",
        "example": "It doesn't matter.",
        "exampleJa": "問題ないよ／気にしないで"
      },
      {
        "label": "三人称単数現在",
        "formName": "matters",
        "example": "It matters to me.",
        "exampleJa": "私にとっては大切なことなんだ。"
      },
      {
        "label": "過去形",
        "formName": "mattered",
        "example": "Your opinion really mattered to me.",
        "exampleJa": "あなたの意見は私にとって本当に大切だったよ。"
      },
      {
        "label": "過去分詞",
        "formName": "mattered",
        "example": "It has always mattered to me.",
        "exampleJa": "私にとってずっと大切なことなんだ。"
      },
      {
        "label": "ing形",
        "formName": "mattering",
        "lowFrequency": true
      }
    ],
    "searchKeywords": "matter 重要である／問題になる 重要である／問題になる 問題／事柄",
    "changeType": "規則変化<br>matter → mattered → mattered"
  },
  {
    "id": "v_miss",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情",
    "english": "miss",
    "japanese": "逃す／乗り遅れる／恋しく思う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "逃す／乗り遅れる／恋しく思う",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "miss",
        "example": "I miss you.",
        "exampleJa": "会いたいよ。"
      },
      {
        "label": "三人称単数現在",
        "formName": "misses",
        "example": "She often misses the train.",
        "exampleJa": "彼女はよく電車に乗り遅れる。"
      },
      {
        "label": "過去形",
        "formName": "missed",
        "example": "I missed the bus.",
        "exampleJa": "バスに乗り遅れた。"
      },
      {
        "label": "過去分詞",
        "formName": "missed",
        "example": "I've missed this place!",
        "exampleJa": "ここが恋しかった！"
      },
      {
        "label": "ing形",
        "formName": "missing",
        "example": "I'm really missing my family right now.",
        "exampleJa": "今、家族にすごく会いたいんだ。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>miss → missed → missed",
    "searchKeywords": "miss 逃す／乗り遅れる／恋しく思う 逃す／乗り遅れる／恋しく思う"
  },
  {
    "id": "v_spend",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "時間・お金",
    "english": "spend",
    "japanese": "時間を過ごす・費やす／お金を使う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "時間を過ごす・費やす／お金を使う",
        "category": "時間・お金"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "spend",
        "example": "I spend a lot of time here.",
        "exampleJa": "ここで過ごす時間が多いんだ。"
      },
      {
        "label": "三人称単数現在",
        "formName": "spends",
        "example": "She spends too much money.",
        "exampleJa": "彼女はお金を使いすぎるんだ。"
      },
      {
        "label": "過去形",
        "formName": "spent",
        "example": "I spent the day at home.",
        "exampleJa": "一日中家で過ごしたよ。"
      },
      {
        "label": "過去分詞",
        "formName": "spent",
        "example": "I've spent a lot of time on this.",
        "exampleJa": "これにかなり時間をかけたよ。"
      },
      {
        "label": "ing形",
        "formName": "spending",
        "example": "I'm spending the weekend here.",
        "exampleJa": "今週末はここで過ごすよ。"
      }
    ],
    "changeType": "不規則変化<br>spend → spent → spent",
    "searchKeywords": "spend 時間を過ごす・費やす／お金を使う 時間を過ごす・費やす／お金を使う"
  },
  {
    "id": "v_choose",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "選択",
    "english": "choose",
    "japanese": "選ぶ",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "選ぶ",
        "category": "選択"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "choose",
        "example": "Choose one.",
        "exampleJa": "1つ選んで。"
      },
      {
        "label": "三人称単数現在",
        "formName": "chooses",
        "example": "She chooses carefully.",
        "exampleJa": "彼女は慎重に選ぶんだ。"
      },
      {
        "label": "過去形",
        "formName": "chose",
        "example": "I chose this one.",
        "exampleJa": "これを選んだよ。"
      },
      {
        "label": "過去分詞",
        "formName": "chosen",
        "example": "I've already chosen a hotel.",
        "exampleJa": "もうホテルは選んだよ。"
      },
      {
        "label": "ing形",
        "formName": "choosing",
        "example": "I'm choosing what to wear.",
        "exampleJa": "何を着るか選んでるところだよ。"
      }
    ],
    "changeType": "不規則変化<br>choose → chose → chosen",
    "searchKeywords": "choose 選ぶ 選ぶ",
    "beginnerTip": "choose は選択肢の中から「選ぶ」。decide は考えて「決める」。"
  },
  {
    "id": "v_decide",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "選択",
    "english": "decide",
    "japanese": "決める／決断する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "決める／決断する",
        "category": "選択"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "decide",
        "example": "I need to decide.",
        "exampleJa": "決めなきゃ。"
      },
      {
        "label": "三人称単数現在",
        "formName": "decides",
        "example": "She always decides where to eat.",
        "exampleJa": "どこで食べるかはいつも彼女が決めるんだ。"
      },
      {
        "label": "過去形",
        "formName": "decided",
        "example": "I decided to go.",
        "exampleJa": "行くことに決めたよ。"
      },
      {
        "label": "過去分詞",
        "formName": "decided",
        "example": "I've decided to stay.",
        "exampleJa": "残ることに決めたよ。"
      },
      {
        "label": "ing形",
        "formName": "deciding",
        "example": "I'm still deciding.",
        "exampleJa": "まだ決めてるところなんだ。"
      }
    ],
    "changeType": "規則変化<br>decide → decided → decided",
    "searchKeywords": "decide 決める／決断する 決める／決断する",
    "beginnerTip": "decide は「どうするか決める」、choose は「選択肢から選ぶ」という違いがある。"
  },
  {
    "id": "v_change",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "変化",
    "english": "change",
    "japanese": "変える／変わる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "変える／変わる",
        "category": "変化"
      },
      {
        "pos": "名詞",
        "meaning": "変化／変更",
        "category": "変化",
        "example": "I need a change.",
        "exampleJa": "何か変化が欲しいな。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "change",
        "example": "Things change.",
        "exampleJa": "物事は変わるものだよ。"
      },
      {
        "label": "三人称単数現在",
        "formName": "changes",
        "example": "The weather changes quickly.",
        "exampleJa": "天気はすぐ変わるんだ。"
      },
      {
        "label": "過去形",
        "formName": "changed",
        "example": "I changed my plans.",
        "exampleJa": "予定を変更したよ。"
      },
      {
        "label": "過去分詞",
        "formName": "changed",
        "example": "It's changed a lot.",
        "exampleJa": "ずいぶん変わったね。"
      },
      {
        "label": "ing形",
        "formName": "changing",
        "example": "Things are changing.",
        "exampleJa": "状況が変わってきているよ。"
      }
    ],
    "searchKeywords": "change 変える／変わる 変える／変わる 変化／変更",
    "changeType": "規則変化<br>change → changed → changed"
  },
  {
    "id": "v_follow",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "follow",
    "japanese": "ついていく／従う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "ついていく／従う",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "follow",
        "example": "Follow me.",
        "exampleJa": "ついてきて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "follows",
        "example": "He follows the rules.",
        "exampleJa": "彼はルールを守るんだ。"
      },
      {
        "label": "過去形",
        "formName": "followed",
        "example": "I followed your directions and found the place.",
        "exampleJa": "教えてもらった道順どおりに行ったら、場所が見つかったよ。"
      },
      {
        "label": "過去分詞",
        "formName": "followed",
        "example": "I've followed your advice, and it really helped.",
        "exampleJa": "アドバイスどおりにしてみたら、すごく役に立ったよ。"
      },
      {
        "label": "ing形",
        "formName": "following",
        "example": "I'm following the recipe.",
        "exampleJa": "レシピどおりに作ってるよ。"
      }
    ],
    "changeType": "規則変化<br>follow → followed → followed",
    "searchKeywords": "follow ついていく／従う ついていく／従う"
  },
  {
    "id": "v_hold",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "hold",
    "japanese": "持つ／保つ／開催する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "持つ／保つ／開催する",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "hold",
        "example": "Hold this.",
        "exampleJa": "これ持ってて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "holds",
        "example": "She holds the door open for everyone.",
        "exampleJa": "彼女はみんなのためにドアを開けておいてくれるんだ。"
      },
      {
        "label": "過去形",
        "formName": "held",
        "example": "We held a meeting.",
        "exampleJa": "会議を開いたよ。"
      },
      {
        "label": "過去分詞",
        "formName": "held",
        "example": "I've held onto this photo for years.",
        "exampleJa": "この写真、何年も大切に取ってあるんだ。"
      },
      {
        "label": "ing形",
        "formName": "holding",
        "example": "I'm holding your bag.",
        "exampleJa": "あなたのバッグ、持ってるよ。"
      }
    ],
    "changeType": "不規則変化<br>hold → held → held",
    "searchKeywords": "hold 持つ／保つ／開催する 持つ／保つ／開催する"
  },
  {
    "id": "v_send",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "連絡",
    "english": "send",
    "japanese": "送る",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "送る",
        "category": "連絡"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "send",
        "example": "Send me a message.",
        "exampleJa": "メッセージ送ってね。"
      },
      {
        "label": "三人称単数現在",
        "formName": "sends",
        "example": "She often sends me photos.",
        "exampleJa": "彼女はよく写真を送ってくれるんだ。"
      },
      {
        "label": "過去形",
        "formName": "sent",
        "example": "I sent it yesterday.",
        "exampleJa": "昨日送ったよ。"
      },
      {
        "label": "過去分詞",
        "formName": "sent",
        "example": "I've already sent the email.",
        "exampleJa": "もうメールを送ったよ。"
      },
      {
        "label": "ing形",
        "formName": "sending",
        "example": "I'm sending it now.",
        "exampleJa": "今送ってるところだよ。"
      }
    ],
    "changeType": "不規則変化<br>send → sent → sent",
    "searchKeywords": "send 送る 送る"
  },
  {
    "id": "v_receive",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "連絡",
    "english": "receive",
    "japanese": "受け取る／届く／受信する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "受け取る／届く／受信する",
        "category": "連絡"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "receive",
        "example": "I will receive it tomorrow.",
        "exampleJa": "明日受け取る予定だよ。"
      },
      {
        "label": "三人称単数現在",
        "formName": "receives",
        "example": "She receives a lot of emails.",
        "exampleJa": "彼女にはたくさんのメールが届くんだ。"
      },
      {
        "label": "過去形",
        "formName": "received",
        "example": "I received a package.",
        "exampleJa": "荷物が届いたよ。"
      },
      {
        "label": "過去分詞",
        "formName": "received",
        "example": "I've received your email.",
        "exampleJa": "メール、受け取ったよ。"
      },
      {
        "label": "ing形",
        "formName": "receiving",
        "example": "We're receiving a lot of messages.",
        "exampleJa": "たくさんメッセージが届いてるよ。"
      }
    ],
    "changeType": "規則変化<br>receive → received → received",
    "searchKeywords": "receive 受け取る／届く／受信する 受け取る／届く／受信する",
    "beginnerTip": "少し改まった表現の印象があり、日常会話では get のほうがよく使われる。I got your email.（メール届いたよ。）は、receiveよりくだけた言い方。"
  },
  {
    "id": "exp_happen_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "偶然",
    "english": "happen to + 動詞（原形）",
    "japanese": "たまたま〜する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たまたま〜する",
        "category": "偶然"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "happen to + 動詞（原形）",
        "example": "I happened to see her.",
        "exampleJa": "たまたま彼女を見かけました。"
      }
    ],
    "example": "I happened to see her.",
    "exampleJa": "たまたま彼女を見かけました。",
    "beginnerTip": "予定ではなく偶然そうなったことを表す。",
    "searchKeywords": "happen to + 動詞（原形） たまたま〜する たまたま〜する 偶然"
  },
  {
    "id": "exp_pick_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常",
    "english": "pick up",
    "japanese": "拾う／迎えに行く／受け取る",
    "senses": [
      {
        "pos": "表現",
        "meaning": "拾う／迎えに行く／受け取る",
        "category": "日常"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "pick up",
        "example": "I will pick you up at the station.",
        "exampleJa": "駅まで迎えに行きます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "picks up",
        "example": "She picks up her kids at five.",
        "exampleJa": "彼女は5時に子どもを迎えに行きます。"
      },
      {
        "label": "過去形",
        "formName": "picked up",
        "example": "I picked up the package.",
        "exampleJa": "荷物を受け取りました。"
      },
      {
        "label": "過去分詞",
        "formName": "picked up",
        "example": "I have picked up the tickets.",
        "exampleJa": "チケットを受け取りました。"
      },
      {
        "label": "ing形",
        "formName": "picking up",
        "example": "I'm picking up my friend now.",
        "exampleJa": "今、友達を迎えに行くところです。"
      }
    ],
    "example": "I will pick you up at the station.",
    "exampleJa": "駅まで迎えに行きます。",
    "beginnerTip": "意味が多い句動詞。人なら「迎えに行く」、物なら「拾う／受け取る」など文脈で判断する。",
    "searchKeywords": "pick up 拾う／迎えに行く／受け取る 拾う／迎えに行く／受け取る 日常",
    "changeType": "規則変化 (-ed)"
  },
  {
    "id": "exp_find_out",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "理解",
    "english": "find out",
    "japanese": "知る／突き止める",
    "senses": [
      {
        "pos": "表現",
        "meaning": "知る／突き止める",
        "category": "理解"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "find out",
        "example": "I found out the truth.",
        "exampleJa": "真実を知りました。"
      }
    ],
    "example": "I found out the truth.",
    "exampleJa": "真実を知りました。",
    "beginnerTip": "find は「見つける」、find out は調べたりして「知る／分かる」。",
    "searchKeywords": "find out 知る／突き止める 知る／突き止める 理解"
  },
  {
    "id": "exp_look_for",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "行動",
    "english": "look for",
    "japanese": "探す",
    "senses": [
      {
        "pos": "表現",
        "meaning": "探す",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "look for",
        "example": "I'm looking for my key.",
        "exampleJa": "鍵を探しています。"
      }
    ],
    "example": "I'm looking for my key.",
    "exampleJa": "鍵を探しています。",
    "beginnerTip": "look at は「見る」、look for は「探す」。find は見つけた結果、look for は探している動作。",
    "searchKeywords": "look for 探す 探す 行動"
  },
  {
    "id": "exp_look_like",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "見た目",
    "english": "look like",
    "japanese": "〜のように見える／〜に似ている",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜のように見える／〜に似ている",
        "category": "見た目"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "look like",
        "example": "You look like your mother.",
        "exampleJa": "お母さんに似ていますね。"
      }
    ],
    "example": "You look like your mother.",
    "exampleJa": "お母さんに似ていますね。",
    "beginnerTip": "look like は主に見た目・外見からの判断。seem は見た目以外の状況・話・雰囲気からの推測にも使える。",
    "searchKeywords": "look like 〜のように見える／〜に似ている 〜のように見える／〜に似ている 見た目",
    "usageTags": [
      "見た目・外見",
      "似た表現：seem"
    ]
  },
  {
    "id": "exp_get_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常",
    "english": "get up",
    "japanese": "起きる／立ち上がる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "起きる／立ち上がる",
        "category": "日常"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "get up",
        "example": "I get up at seven.",
        "exampleJa": "7時に起きます。"
      }
    ],
    "example": "I get up at seven.",
    "exampleJa": "7時に起きます。",
    "searchKeywords": "get up 起きる／立ち上がる 起きる／立ち上がる 日常"
  },
  {
    "id": "exp_come_back",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "移動",
    "english": "come back",
    "japanese": "戻ってくる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "戻ってくる",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "come back",
        "example": "Come back soon.",
        "exampleJa": "早く戻ってきて。"
      }
    ],
    "example": "Come back soon.",
    "exampleJa": "早く戻ってきて。",
    "beginnerTip": "come は話し手か相手のいる場所へ向かうイメージなので、come back は「（そちらへ／こちらへ）戻ってくる」。",
    "searchKeywords": "come back 戻ってくる 戻ってくる 移動"
  },
  {
    "id": "exp_go_back",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "移動",
    "english": "go back",
    "japanese": "戻る／戻っていく",
    "senses": [
      {
        "pos": "表現",
        "meaning": "戻る／戻っていく",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "go back",
        "example": "I want to go back there.",
        "exampleJa": "そこへ戻りたいです。"
      }
    ],
    "example": "I want to go back there.",
    "exampleJa": "そこへ戻りたいです。",
    "beginnerTip": "go は話し手から離れる方向の移動なので go back は「戻っていく」イメージ。",
    "searchKeywords": "go back 戻る／戻っていく 戻る／戻っていく 移動"
  },
  {
    "id": "exp_get_back",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "移動",
    "english": "get back",
    "japanese": "戻る／取り戻す",
    "senses": [
      {
        "pos": "表現",
        "meaning": "戻る／取り戻す",
        "category": "移動"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "get back",
        "example": "What time did you get back?",
        "exampleJa": "何時に戻ったの？"
      }
    ],
    "example": "What time did you get back?",
    "exampleJa": "何時に戻ったの？",
    "beginnerTip": "get back は「戻る」以外に get it back で「取り戻す」もある。",
    "searchKeywords": "get back 戻る／取り戻す 戻る／取り戻す 移動"
  },
  {
    "id": "exp_grow_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "人生",
    "english": "grow up",
    "japanese": "育つ／大人になる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "育つ／大人になる",
        "category": "人生"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "grow up",
        "example": "Kids grow up so fast.",
        "exampleJa": "子どもが育つのは本当に早いです。"
      },
      {
        "label": "三人称単数現在",
        "formName": "grows up",
        "example": "She grows up fast.",
        "exampleJa": "彼女はあっという間に成長します。"
      },
      {
        "label": "過去形",
        "formName": "grew up",
        "example": "I grew up in Japan.",
        "exampleJa": "日本で育ちました。"
      },
      {
        "label": "過去分詞",
        "formName": "grown up",
        "example": "She has grown up a lot.",
        "exampleJa": "彼女はずいぶん成長しました。"
      },
      {
        "label": "ing形",
        "formName": "growing up",
        "example": "I enjoyed growing up here.",
        "exampleJa": "ここで育つのは楽しかったです。"
      }
    ],
    "example": "Kids grow up so fast.",
    "exampleJa": "子どもが育つのは本当に早いです。",
    "beginnerTip": "「育つ／大人になる」。grow は不規則に変化します：grow → grew → grown。",
    "searchKeywords": "grow up 育つ／大人になる 育つ／大人になる 人生",
    "changeType": "不規則変化（grow - grew - grown）"
  },
  {
    "id": "exp_hang_out",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "友人",
    "english": "hang out",
    "japanese": "遊ぶ／一緒に過ごす",
    "senses": [
      {
        "pos": "表現",
        "meaning": "遊ぶ／一緒に過ごす",
        "category": "友人"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "hang out",
        "example": "Do you want to hang out this weekend?",
        "exampleJa": "今週末遊ばない？"
      },
      {
        "label": "三人称単数現在",
        "formName": "hangs out",
        "example": "She hangs out with her friends after school.",
        "exampleJa": "彼女は放課後に友達と過ごします。"
      },
      {
        "label": "過去形",
        "formName": "hung out",
        "example": "We hung out all day.",
        "exampleJa": "私たちは1日中一緒に過ごしました。"
      },
      {
        "label": "過去分詞",
        "formName": "hung out",
        "example": "We have hung out a lot lately.",
        "exampleJa": "最近よく一緒に遊んでいます。"
      },
      {
        "label": "ing形",
        "formName": "hanging out",
        "example": "I'm hanging out with friends tonight.",
        "exampleJa": "今夜は友達と過ごします。"
      }
    ],
    "example": "Do you want to hang out this weekend?",
    "exampleJa": "今週末遊ばない？",
    "beginnerTip": "友人と気軽に一緒に過ごすときによく使う。hang の過去形・過去分詞は hung 。",
    "searchKeywords": "hang out 遊ぶ／一緒に過ごす 遊ぶ／一緒に過ごす 友人",
    "changeType": "不規則変化（hang - hung - hung）"
  },
  {
    "id": "exp_give_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "行動",
    "english": "give up",
    "japanese": "諦める／やめる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "諦める／やめる",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "give up",
        "example": "Do not give up.",
        "exampleJa": "諦めないで。"
      }
    ],
    "example": "Do not give up.",
    "exampleJa": "諦めないで。",
    "searchKeywords": "give up 諦める／やめる 諦める／やめる 行動"
  },
  {
    "id": "exp_take_care_of",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常",
    "english": "take care of",
    "japanese": "世話をする／対処する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "世話をする／対処する",
        "category": "日常"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "take care of",
        "example": "I will take care of it.",
        "exampleJa": "私が対応します。"
      }
    ],
    "example": "I will take care of it.",
    "exampleJa": "私が対応します。",
    "beginnerTip": "人・動物の世話だけでなく、問題や仕事を「対処する」意味でも使う。",
    "searchKeywords": "take care of 世話をする／対処する 世話をする／対処する 日常"
  },
  {
    "id": "exp_have_got",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "所有",
    "english": "have got",
    "japanese": "持っている／〜がある",
    "senses": [
      {
        "pos": "表現",
        "meaning": "持っている／〜がある",
        "category": "所有"
      },
      {
        "pos": "表現",
        "meaning": "〜しなければならない（have got to）",
        "category": "義務",
        "example": "I've got to go.",
        "exampleJa": "もう行かなきゃ。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "have got",
        "example": "I've got a headache.",
        "exampleJa": "頭が痛いです。"
      }
    ],
    "example": "I have got a problem.",
    "exampleJa": "問題があります。",
    "beginnerTip": "意味は have と同じ「持っている／ある」。違いは雰囲気で、have got は会話向きのくだけた言い方です（I've got / She's got と短くするのが普通）。今の状態を言うときに使い、過去は had を使います（had got とは言いません）。疑問文は、アメリカ英語では Do you have ...? が普通。get の過去分詞 gotten（手に入れた）とは別もの。",
    "searchKeywords": "have got 持っている／〜がある 持っている／〜がある 所有"
  },
  {
    "id": "adv_just",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "頻度・強調",
    "english": "just",
    "japanese": "たった今／ただ・〜だけ／ちょうど",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "たった今／ただ・〜だけ／ちょうど",
        "category": "頻度・強調"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "just",
        "examples": [
          {
            "example": "I just got home.",
            "exampleJa": "たった今、家に着いたよ。"
          },
          {
            "example": "I just want to help.",
            "exampleJa": "ただ手伝いたいだけなんだ。"
          },
          {
            "example": "That's just right.",
            "exampleJa": "それでちょうどいいよ。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "just たった今／ただ／ちょうど たった今 ただ／単に ちょうど"
  },
  {
    "id": "adv_yet",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "yet",
    "japanese": "まだ（否定文）／もう（疑問文）",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "まだ（否定文）／もう（疑問文）",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "yet",
        "examples": [
          {
            "example": "I haven't finished yet.",
            "exampleJa": "まだ終わってないよ。"
          },
          {
            "example": "Have you eaten yet?",
            "exampleJa": "もう食べた？"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "yet まだ／もう まだ（否定文） もう（疑問文）",
    "beginnerTip": "否定文では「まだ〜していない」、疑問文では「もう〜した？」という意味になり、通常は文末に置く。"
  },
  {
    "id": "adv_even",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "強調",
    "english": "even",
    "japanese": "〜さえ／〜すら／さらに",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "〜さえ／〜すら／さらに",
        "category": "強調"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "even",
        "examples": [
          {
            "example": "Even I was surprised.",
            "exampleJa": "私でさえ驚いたよ。"
          },
          {
            "example": "This is even better.",
            "exampleJa": "こっちのほうがさらにいいね。"
          },
          {
            "example": "I didn't even know that.",
            "exampleJa": "そんなこと、知りもしなかったよ。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "even 〜さえ／〜すら 〜さえ／〜すら さらに〜（比較級を強める） 〜さえしない（not even）",
    "beginnerTip": "予想外のことや意外なことを強調するときに使う。比較級の前では「さらに」、否定文では「〜さえない」という意味にもなる。"
  },
  {
    "id": "adv_ever",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "ever",
    "japanese": "今までに／これまで",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "今までに／これまで",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "ever",
        "example": "Have you ever been there?",
        "exampleJa": "今までそこへ行ったことある？"
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "ever 今までに／これまで 今までに／これまで"
  },
  {
    "id": "adv_almost",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "程度",
    "english": "almost",
    "japanese": "ほとんど／もう少しで",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "ほとんど／もう少しで",
        "category": "程度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "almost",
        "examples": [
          {
            "example": "I'm almost done.",
            "exampleJa": "もう少しで終わるよ。"
          },
          {
            "example": "I almost missed the train.",
            "exampleJa": "電車に乗り遅れるところだったよ。"
          },
          {
            "example": "I almost forgot!",
            "exampleJa": "忘れるところだった！"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "almost ほとんど／もう少しで ほとんど／もう少しで"
  },
  {
    "id": "adv_enough",
    "type": "word",
    "partOfSpeech": [
      "形容詞",
      "副詞"
    ],
    "category": "程度",
    "english": "enough",
    "japanese": "十分な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "十分な",
        "category": "程度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "enough",
        "examples": [
          {
            "example": "I have enough time.",
            "exampleJa": "時間は十分あるよ。"
          },
          {
            "example": "We don't have enough food.",
            "exampleJa": "食べ物が足りないよ。"
          }
        ]
      },
      {
        "label": "別の使い方",
        "formName": "enough",
        "example": "Is it warm enough?",
        "exampleJa": "十分暖かい？",
        "pos": "副詞"
      }
    ],
    "searchKeywords": "enough 十分な／十分に 十分な 十分に",
    "changeType": "変化なし",
    "beginnerTip": "名詞の前では enough time（十分な時間）、形容詞や副詞の後では good enough（十分に良い）のように使う。",
    "otherMeanings": [
      {
        "pos": "副詞",
        "meaning": "十分に",
        "example": "It's good enough.",
        "exampleJa": "それで十分いいよ。"
      }
    ]
  },
  {
    "id": "adv_too",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "程度",
    "english": "too",
    "japanese": "〜も／〜すぎる",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "〜も／〜すぎる",
        "category": "程度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "too",
        "examples": [
          {
            "example": "I want to go too.",
            "exampleJa": "私も行きたい！"
          },
          {
            "example": "It's too expensive.",
            "exampleJa": "高すぎるよ。"
          },
          {
            "example": "Me too!",
            "exampleJa": "私も！"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "too 〜も／〜すぎる 〜も 〜すぎる",
    "beginnerTip": "also(~も)との違いはalsoのカード参照"
  },
  {
    "id": "adv_also",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "追加",
    "english": "also",
    "japanese": "〜もまた",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "〜もまた",
        "category": "追加"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "also",
        "example": "I also like it.",
        "exampleJa": "私もそれが好きです。"
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "also 〜もまた 〜もまた",
    "beginnerTip": "意味は too と同じ「〜も」。also は文の真ん中に置きます（be動詞の後ろ、一般動詞の前）：I also like it. / I'm also tired. 文頭の Also, は「それと」と話を足すときに使う。会話では文末の too のほうがよく使われ、文末の also は不自然に聞こえることが多い。"
  },
  {
    "id": "adv_only",
    "type": "word",
    "partOfSpeech": [
      "副詞",
      "形容詞"
    ],
    "category": "限定",
    "english": "only",
    "japanese": "〜だけ／〜しか",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "〜だけ／〜しか",
        "category": "限定"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "only",
        "examples": [
          {
            "example": "I only have one ticket.",
            "exampleJa": "チケットは1枚しか持ってないよ。"
          },
          {
            "example": "I only have five minutes.",
            "exampleJa": "5分しか時間がないんだ。"
          }
        ]
      }
    ],
    "searchKeywords": "only 〜だけ／唯一の 〜だけ 唯一の",
    "changeType": "変化なし",
    "otherMeanings": [
      {
        "pos": "形容詞",
        "meaning": "唯一の",
        "example": "This is my only chance.",
        "exampleJa": "これが唯一のチャンスなんだ。"
      }
    ]
  },
  {
    "id": "adv_especially",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "強調",
    "english": "especially",
    "japanese": "特に／とりわけ",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "特に／とりわけ",
        "category": "強調"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "especially",
        "example": "I especially like this one.",
        "exampleJa": "特にこれが好きなんだ。"
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "especially 特に／とりわけ 特に／とりわけ"
  },
  {
    "id": "adv_finally",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "finally",
    "japanese": "ついに／ようやく／やっと",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "ついに／ようやく／やっと",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "finally",
        "examples": [
          {
            "example": "I finally finished it.",
            "exampleJa": "やっと終わったよ。"
          },
          {
            "example": "You're finally here!",
            "exampleJa": "やっと来たね！"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "finally ついに／ようやく ついに／ようやく"
  },
  {
    "id": "adv_recently",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "recently",
    "japanese": "最近／この前",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "最近／この前",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "recently",
        "examples": [
          {
            "example": "I saw her recently.",
            "exampleJa": "最近、彼女に会ったよ。"
          },
          {
            "example": "I've been busy recently.",
            "exampleJa": "最近忙しいんだ。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "recently 最近 最近",
    "beginnerTip": "最近起きた出来事にも、最近から今にかけての状態にも使える。lately は最近続いている状態や変化について使うことが多い。意味が重なる場合もある。"
  },
  {
    "id": "adv_soon",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "soon",
    "japanese": "すぐに／まもなく／近いうちに",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "すぐに／まもなく／近いうちに",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "soon",
        "examples": [
          {
            "example": "See you soon!",
            "exampleJa": "また近いうちにね！"
          },
          {
            "example": "I'll be there soon.",
            "exampleJa": "もうすぐ着くよ。"
          },
          {
            "example": "I hope to see you again soon.",
            "exampleJa": "近いうちにまた会えるといいな。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "soon すぐに／まもなく すぐに／まもなく"
  },
  {
    "id": "adv_together",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "関係",
    "english": "together",
    "japanese": "一緒に",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "一緒に",
        "category": "関係"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "together",
        "examples": [
          {
            "example": "Let's go together.",
            "exampleJa": "一緒に行こう。"
          },
          {
            "example": "We can do it together.",
            "exampleJa": "一緒にできるよ。"
          },
          {
            "example": "I want to spend more time together.",
            "exampleJa": "もっと一緒に過ごしたいな。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "together 一緒に 一緒に"
  },
  {
    "id": "adv_away",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "場所",
    "english": "away",
    "japanese": "離れて／不在で",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "離れて／不在で",
        "category": "場所"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "away",
        "examples": [
          {
            "example": "She is away this week.",
            "exampleJa": "彼女は今週いないんだ。"
          },
          {
            "example": "I'm away from home right now.",
            "exampleJa": "今、家を離れてるんだ。"
          },
          {
            "example": "Please stay away from the edge.",
            "exampleJa": "端には近づかないでね。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "away 離れて／不在で 離れて／不在で"
  },
  {
    "id": "adv_back",
    "type": "word",
    "partOfSpeech": [
      "副詞",
      "名詞"
    ],
    "category": "方向",
    "english": "back",
    "japanese": "戻って／後ろへ",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "戻って／後ろへ",
        "category": "方向"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "back",
        "examples": [
          {
            "example": "I'll be back soon.",
            "exampleJa": "すぐ戻るよ。"
          },
          {
            "example": "Come back!",
            "exampleJa": "戻ってきて！"
          },
          {
            "example": "Step back a little.",
            "exampleJa": "少し下がって。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "back 戻って／後ろへ 戻って／後ろへ 背中／後ろ",
    "otherMeanings": [
      {
        "pos": "名詞",
        "meaning": "背中／後ろ",
        "example": "My back hurts.",
        "exampleJa": "背中が痛いんだ。"
      }
    ]
  },
  {
    "id": "adv_again",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "again",
    "japanese": "もう一度／再び",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "もう一度／再び",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "again",
        "examples": [
          {
            "example": "Can you say that again?",
            "exampleJa": "もう一回言ってくれる？"
          },
          {
            "example": "I want to go there again.",
            "exampleJa": "またそこに行きたいな。"
          },
          {
            "example": "Let's try again.",
            "exampleJa": "もう一回やってみよう。"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "again もう一度／再び もう一度／再び"
  },
  {
    "id": "conj_though",
    "type": "word",
    "partOfSpeech": [
      "接続詞",
      "副詞"
    ],
    "category": "つなぎ",
    "english": "though",
    "japanese": "〜だけど／〜にもかかわらず",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "〜だけど／〜にもかかわらず",
        "category": "つなぎ"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "though",
        "examples": [
          {
            "example": "Though I was tired, I went out.",
            "exampleJa": "疲れてたけど、出かけたよ。"
          },
          {
            "example": "I went out even though I was tired.",
            "exampleJa": "疲れてたのに、出かけたよ。"
          }
        ]
      }
    ],
    "searchKeywords": "though 〜だけど／でも 〜だけど／〜にもかかわらず でもね／とはいえ（文末）",
    "changeType": "変化なし",
    "otherMeanings": [
      {
        "pos": "副詞",
        "meaning": "でもね／とはいえ",
        "example": "It's expensive. I like it, though.",
        "exampleJa": "高いんだよね。でも好きなんだ。"
      }
    ]
  },
  {
    "id": "adv_instead",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "選択",
    "english": "instead",
    "japanese": "代わりに／その代わりに",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "代わりに／その代わりに",
        "category": "選択"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "instead",
        "examples": [
          {
            "example": "I was going to go out, but I stayed home instead.",
            "exampleJa": "出かけるつもりだったけど、代わりに(結局)家にいたよ。"
          },
          {
            "example": "Let's get pizza instead.",
            "exampleJa": "代わりにピザにしようよ。"
          },
          {
            "example": "Do you want to go tomorrow instead?",
            "exampleJa": "代わりに明日にする？"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "instead 代わりに 代わりに"
  },
  {
    "id": "adv_quite",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "程度",
    "english": "quite",
    "japanese": "かなり／なかなか",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "かなり／なかなか",
        "category": "程度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "quite",
        "examples": [
          {
            "example": "It's quite good.",
            "exampleJa": "なかなかいいね。"
          },
          {
            "example": "I'm quite tired.",
            "exampleJa": "かなり疲れてるよ。"
          },
          {
            "example": "That was quite a surprise!",
            "exampleJa": "あれは本当にびっくりしたよ！"
          }
        ]
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "quite かなり／なかなか かなり／なかなか",
    "beginnerTip": "形容詞や副詞の前に置いて、その程度を強める。very ほど強くないこともあるが、文脈や話し方によって強さは変わる。"
  },
  {
    "id": "adj_right",
    "type": "word",
    "partOfSpeech": [
      "形容詞",
      "名詞",
      "副詞"
    ],
    "category": "評価",
    "english": "right",
    "japanese": "正しい／合っている",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "正しい／合っている",
        "category": "評価"
      },
      {
        "pos": "名詞",
        "meaning": "右／右側",
        "example": "The bathroom is on your right.",
        "exampleJa": "トイレは右側にあるよ。"
      },
      {
        "pos": "副詞",
        "meaning": "ちょうど／すぐ",
        "example": "I'm right here.",
        "exampleJa": "すぐここにいるよ。"
      },
      {
        "pos": "副詞",
        "meaning": "〜だよね？／でしょ？（確認）",
        "example": "You're coming, right?",
        "exampleJa": "来るんだよね？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "right",
        "examples": [
          {
            "example": "You're right.",
            "exampleJa": "そのとおりだよ。"
          },
          {
            "example": "Is this the right one?",
            "exampleJa": "これで合ってる？"
          }
        ]
      }
    ],
    "searchKeywords": "right 正しい／右の／ちょうど 正しい 右／右側 ちょうど／すぐ 〜だよね？（確認）",
    "changeType": "変化なし"
  },
  {
    "id": "adj_wrong",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "評価",
    "english": "wrong",
    "japanese": "間違っている／おかしい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "間違っている／おかしい",
        "category": "評価"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "wrong",
        "example": "Something's wrong.",
        "exampleJa": "何かおかしい。"
      },
      {
        "label": "比較級",
        "formName": "more wrong",
        "example": "I couldn't have been more wrong.",
        "exampleJa": "これ以上ないくらい勘違いしてたよ。"
      },
      {
        "label": "最上級",
        "formName": "most wrong",
        "lowFrequency": true
      }
    ],
    "changeType": "more / most を使う",
    "beginnerTip": "What's wrong? は、相手の様子がおかしいときなどに「どうしたの？」と尋ねる表現。",
    "searchKeywords": "wrong 間違った／おかしい 間違った／おかしい"
  },
  {
    "id": "adj_sure",
    "type": "word",
    "partOfSpeech": [
      "形容詞",
      "副詞"
    ],
    "category": "評価",
    "english": "sure",
    "japanese": "確かな／確信している",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "確かな／確信している",
        "category": "評価"
      },
      {
        "pos": "副詞",
        "meaning": "返事：もちろん／いいよ",
        "example": "Sure!",
        "exampleJa": "もちろん！"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "sure",
        "example": "Are you sure?",
        "exampleJa": "本当に？／確か？"
      },
      {
        "label": "比較級",
        "formName": "more sure",
        "example": "I'm more sure about it now.",
        "exampleJa": "今は前より確信が持てるよ。"
      },
      {
        "label": "最上級",
        "formName": "most sure",
        "lowFrequency": true
      }
    ],
    "changeType": "more / most を使う",
    "beginnerTip": "Sure! は、依頼や提案に気軽に応じるときの返事。Of course! も「もちろん」という意味だが、文脈によっては「当然だよ」という強い印象になることがある。",
    "searchKeywords": "sure 確かな／もちろん 確かな 返事の「もちろん／いいよ」"
  },
  {
    "id": "adj_ready",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "状態",
    "english": "ready",
    "japanese": "準備ができた／用意ができた",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "準備ができた／用意ができた",
        "category": "状態"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "ready",
        "example": "I'm ready.",
        "exampleJa": "準備できたよ。"
      },
      {
        "label": "比較級",
        "formName": "more ready",
        "example": "I feel more ready now.",
        "exampleJa": "今は前より準備ができてる気がする。"
      },
      {
        "label": "最上級",
        "formName": "most ready",
        "example": "I'm the most ready I've ever been.",
        "exampleJa": "今までで一番準備ができてるよ。"
      }
    ],
    "changeType": "ready → readier → readiest（低頻度）",
    "searchKeywords": "ready 準備ができた 準備ができた",
    "beginnerTip": "more / mostを使って表現することが一般的。readier/readiestは硬く感じる。"
  },
  {
    "id": "adj_afraid",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "afraid",
    "japanese": "怖い／残念ながら",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "怖い／残念ながら",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "afraid",
        "example": "I'm afraid of heights.",
        "exampleJa": "高いところが怖いんだ。"
      },
      {
        "label": "比較級",
        "formName": "more afraid",
        "example": "I'm more afraid of spiders than snakes.",
        "exampleJa": "ヘビよりクモのほうが怖いんだ。"
      },
      {
        "label": "最上級",
        "formName": "most afraid",
        "example": "What are you most afraid of?",
        "exampleJa": "何が一番怖い？"
      }
    ],
    "changeType": "more / most を使う",
    "searchKeywords": "afraid 怖い／残念ながら 怖い／残念ながら",
    "otherMeanings": [
      {
        "pos": "形容詞",
        "meaning": "残念ながら（丁寧に伝える）",
        "example": "I'm afraid I can't make it tomorrow.",
        "exampleJa": "残念だけど、明日は行けないんだ。"
      }
    ]
  },
  {
    "id": "adj_surprised",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "surprised",
    "japanese": "驚いた／びっくりした",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "驚いた／びっくりした",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "surprised",
        "example": "I was surprised.",
        "exampleJa": "びっくりしたよ。"
      },
      {
        "label": "比較級",
        "formName": "more surprised",
        "example": "I was more surprised than anyone.",
        "exampleJa": "誰よりも私が驚いたよ。"
      },
      {
        "label": "最上級",
        "formName": "most surprised",
        "example": "I was the most surprised of all.",
        "exampleJa": "私が一番驚いたよ。"
      }
    ],
    "changeType": "more / most を使う",
    "searchKeywords": "surprised 驚いた 驚いた"
  },
  {
    "id": "adj_excited",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "excited / exciting",
    "japanese": "ワクワクしている／ワクワクさせる",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "ワクワクしている／ワクワクさせる",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "exciting",
        "example": "This trip is exciting!",
        "exampleJa": "この旅行はワクワクする！"
      },
      {
        "label": "比較級",
        "formName": "more exciting",
        "example": "This trip is more exciting.",
        "exampleJa": "この旅行はもっとワクワクします。"
      },
      {
        "label": "最上級",
        "formName": "most exciting",
        "example": "This was the most exciting part.",
        "exampleJa": "ここが一番ワクワクするところでした。"
      }
    ],
    "changeType": "exciting は比較変化あり（more / most）",
    "searchKeywords": "excited / exciting ワクワクしている／ワクワクさせる ワクワクしている／ワクワクさせる",
    "emotionPair": [
      {
        "heading": "自身が感じる感情",
        "word": "excited",
        "meaning": "ワクワクしている",
        "example": "I'm excited about the trip.",
        "exampleJa": "旅行が楽しみです。"
      },
      {
        "heading": "対象が他者に感じさせる感情",
        "word": "exciting",
        "meaning": "ワクワクするような",
        "example": "This trip is exciting! ",
        "exampleJa": "この旅行はワクワクする！"
      }
    ]
  },
  {
    "id": "adj_worried",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "worried",
    "japanese": "心配している",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "心配している",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "worried",
        "example": "I'm worried about her.",
        "exampleJa": "彼女が心配です。"
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "worried 心配している 心配している"
  },
  {
    "id": "adj_glad",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "glad",
    "japanese": "嬉しい／よかった",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "嬉しい／よかった",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "glad",
        "example": "I'm glad you came.",
        "exampleJa": "来てくれて嬉しいです。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "glad 嬉しい／よかった 嬉しい／よかった",
    "beginnerTip": "glad は出来事に対して「よかった」と思う嬉しさ。happy は「幸せ・嬉しい」という状態や気分。"
  },
  {
    "id": "adj_sorry",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情",
    "english": "sorry",
    "japanese": "申し訳ない／残念に思う",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "申し訳ない",
        "category": "感情"
      },
      {
        "pos": "形容詞",
        "meaning": "残念に思う（お気の毒に）",
        "category": "感情",
        "example": "I'm sorry to hear that.",
        "exampleJa": "それは残念です。"
      },
      {
        "pos": "形容詞",
        "meaning": "聞き返し（もう一度言って）",
        "category": "会話",
        "example": "Sorry? Can you say that again?",
        "exampleJa": "え？もう一度言ってくれる？"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "sorry",
        "example": "I'm sorry I'm late.",
        "exampleJa": "遅れてごめんなさい。"
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "sorry 申し訳ない／残念に思う 申し訳ない 残念に思う（お気の毒に） 聞き返し（もう一度言って）"
  },
  {
    "id": "adj_same",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "比較",
    "english": "same",
    "japanese": "同じ",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "同じ",
        "category": "比較"
      },
      {
        "pos": "形容詞",
        "meaning": "私も同じ／私も！（口語の相づち）",
        "category": "会話",
        "example": "Same! I feel that way too.",
        "exampleJa": "私も！同じように感じる。"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "same",
        "example": "We have the same idea.",
        "exampleJa": "同じ考えです。"
      }
    ],
    "changeType": "変化なし",
    "searchKeywords": "same 同じ 同じ 私も同じ／私も！（口語の相づち）"
  },
  {
    "id": "det_another",
    "type": "word",
    "partOfSpeech": [
      "限定詞"
    ],
    "category": "数量",
    "english": "another",
    "japanese": "もう1つの／別の",
    "senses": [
      {
        "pos": "限定詞",
        "meaning": "もう1つの／別の",
        "category": "数量"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "another",
        "example": "Can I have another one?",
        "exampleJa": "もう1つもらえますか？"
      }
    ],
    "beginnerTip": "another = an + other の感覚で「もう1つ／別の1つ」。",
    "searchKeywords": "another もう1つの／別の もう1つの／別の",
    "changeType": "変化なし"
  },
  {
    "id": "adj_own",
    "type": "word",
    "partOfSpeech": [
      "形容詞",
      "動詞"
    ],
    "category": "所有",
    "english": "own",
    "japanese": "自分自身の／所有する",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "自分自身の",
        "category": "所有"
      },
      {
        "pos": "動詞",
        "meaning": "所有する",
        "category": "所有",
        "example": "She owns a house.",
        "exampleJa": "彼女は家を所有しています。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "own",
        "example": "I have my own room.",
        "exampleJa": "自分の部屋があります。"
      }
    ],
    "beginnerTip": "my own ... のように所有を強調できる。",
    "searchKeywords": "own 自分自身の／所有する 自分自身の 所有する",
    "changeType": "変化なし"
  },
  {
    "id": "n_child",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "人・物",
    "english": "a child",
    "japanese": "子ども",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "子ども",
        "category": "人・物"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "child",
        "example": "The child is sleeping.",
        "exampleJa": "その子どもは寝ています。"
      },
      {
        "label": "複数形",
        "formName": "children",
        "example": "The children are playing.",
        "exampleJa": "子どもたちは遊んでいます。"
      }
    ],
    "changeType": "不規則複数形",
    "searchKeywords": "a child 子ども 子ども"
  },
  {
    "id": "n_man",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "人・物",
    "english": "a man",
    "japanese": "男性／男の人",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "男性／男の人",
        "category": "人・物"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "man",
        "example": "A man is waiting outside.",
        "exampleJa": "男性が外で待っています。"
      },
      {
        "label": "複数形",
        "formName": "men",
        "example": "Two men are waiting.",
        "exampleJa": "男性が2人待っています。"
      }
    ],
    "changeType": "不規則複数形",
    "searchKeywords": "a man 男性／男の人 男性／男の人"
  },
  {
    "id": "n_woman",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "人・物",
    "english": "a woman",
    "japanese": "女性／女の人",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "女性／女の人",
        "category": "人・物"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "woman",
        "example": "A woman helped me.",
        "exampleJa": "女性が助けてくれました。"
      },
      {
        "label": "複数形",
        "formName": "women",
        "example": "Two women are talking.",
        "exampleJa": "女性が2人話しています。"
      }
    ],
    "changeType": "不規則複数形",
    "beginnerTip": "woman / women は綴りだけでなく発音も変わる。",
    "searchKeywords": "a woman 女性／女の人 女性／女の人"
  },
  {
    "id": "n_tooth",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "人・物",
    "english": "a tooth",
    "japanese": "歯",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "歯",
        "category": "人・物"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "tooth",
        "example": "My tooth hurts.",
        "exampleJa": "歯が痛いです。"
      },
      {
        "label": "複数形",
        "formName": "teeth",
        "example": "Brush your teeth.",
        "exampleJa": "歯を磨いて。"
      }
    ],
    "changeType": "不規則複数形",
    "searchKeywords": "a tooth 歯 歯"
  },
  {
    "id": "n_foot",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "人・物",
    "english": "foot",
    "japanese": "足／足部",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "足／足部",
        "category": "人・物"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "foot",
        "example": "My foot hurts.",
        "exampleJa": "足が痛いです。"
      },
      {
        "label": "複数形",
        "formName": "feet",
        "example": "My feet are tired.",
        "exampleJa": "足が疲れています。"
      }
    ],
    "changeType": "不規則複数形",
    "searchKeywords": "foot 足／足部 足／足部",
    "beginnerTip": "数えられる名詞。単数形は a foot と言えるが、体の部位は my foot（私の足）のように所有格を付けることが多い。my と a は同時に付けない。"
  },
  {
    "id": "n_life",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "生活",
    "english": "a life",
    "japanese": "人生／生活／命",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "人生／生活／命",
        "category": "生活"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "life",
        "example": "Life is short.",
        "exampleJa": "人生は短いです。"
      },
      {
        "label": "複数形",
        "formName": "lives",
        "example": "It changed many lives.",
        "exampleJa": "多くの人の人生を変えました。"
      }
    ],
    "changeType": "f → ves",
    "beginnerTip": "life の複数形は lives 。",
    "searchKeywords": "a life 人生／生活／命 人生／生活／命"
  },
  {
    "id": "exp_i_am_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "I am（I'm）",
    "japanese": "私は〜です／〜にいる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私は〜です／〜にいる",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "am / is / are",
        "example": "I'm at home.",
        "exampleJa": "私は家にいます。"
      },
      {
        "label": "過去形",
        "formName": "was / were",
        "example": "I was tired.",
        "exampleJa": "私は疲れていました。"
      },
      {
        "label": "過去分詞",
        "formName": "been",
        "example": "I have been busy.",
        "exampleJa": "ずっと忙しかったです。"
      },
      {
        "label": "ing形",
        "formName": "being",
        "example": "He is being quiet.",
        "exampleJa": "彼は静かにしています。"
      }
    ],
    "example": "I'm at home.",
    "exampleJa": "私は家にいます。",
    "beginnerTip": "主語によって be 動詞が変わる。",
    "searchKeywords": "I am（I'm） 私は〜です／〜にいる 私は〜です／〜にいる 省略形",
    "contractions": [
      "I'm",
      "you're",
      "he's",
      "she's",
      "it's",
      "we're",
      "they're"
    ],
    "contractionNote": "he's / she's / it's は has の省略形になる場合もあります。文の後ろから判断します。",
    "contractionPairs": [
      {
        "short": "I'm",
        "full": "I am",
        "example": "I'm ready.",
        "exampleJa": "私は準備できています。"
      },
      {
        "short": "you're",
        "full": "you are",
        "example": "You're right.",
        "exampleJa": "あなたの言う通りです。"
      },
      {
        "short": "he's",
        "full": "he is",
        "example": "He's here.",
        "exampleJa": "彼はここにいます。"
      },
      {
        "short": "she's",
        "full": "she is",
        "example": "She's busy.",
        "exampleJa": "彼女は忙しいです。"
      },
      {
        "short": "it's",
        "full": "it is",
        "example": "It's okay.",
        "exampleJa": "大丈夫です。"
      },
      {
        "short": "we're",
        "full": "we are",
        "example": "We're ready.",
        "exampleJa": "私たちは準備できています。"
      },
      {
        "short": "they're",
        "full": "they are",
        "example": "They're outside.",
        "exampleJa": "彼らは外にいます。"
      }
    ]
  },
  {
    "id": "exp_i_have_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "I have",
    "japanese": "私は持っている／〜したことがある・〜してきた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私は持っている／〜したことがある・〜してきた",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "I have（I've）",
        "example": "I have a meeting today.",
        "exampleJa": "今日は会議があります。",
        "quizExclude": true
      },
      {
        "label": "三人称単数現在",
        "formName": "has",
        "example": "She has a car.",
        "exampleJa": "彼女は車を持っています。"
      },
      {
        "label": "過去形",
        "formName": "had",
        "example": "I had more time yesterday.",
        "exampleJa": "昨日はもっと時間がありました。"
      },
      {
        "label": "過去分詞",
        "formName": "had",
        "example": "I have had this phone for years.",
        "exampleJa": "このスマホを何年も使っています。"
      },
      {
        "label": "ing形",
        "formName": "having",
        "example": "I'm having lunch.",
        "exampleJa": "昼食を食べています。"
      }
    ],
    "example": "I have a meeting today.",
    "exampleJa": "今日は会議があります。",
    "beginnerTip": "アメリカ英語では所有の have は省略せず I have ... と言うことも多く、I’ve は現在完了で特によく使う。",
    "searchKeywords": "I have（I've） 私は持っている／〜したことがある・〜してきた 私は持っている／〜したことがある・〜してきた 省略形",
    "contractions": [
      "I've",
      "you've",
      "we've",
      "they've",
      "he's",
      "she's",
      "it's"
    ],
    "contractionNote": "he's / she's / it's は he/she/it has の省略にも、he/she/it is の省略にもなります。後ろが過去分詞なら has の可能性が高いです。",
    "contractionPairs": [
      {
        "short": "I've",
        "full": "I have",
        "example": "I've seen it.",
        "exampleJa": "それを見たことがあります。"
      },
      {
        "short": "you've",
        "full": "you have",
        "example": "You've done enough.",
        "exampleJa": "十分やりました。"
      },
      {
        "short": "we've",
        "full": "we have",
        "example": "We've been there.",
        "exampleJa": "そこへ行ったことがあります。"
      },
      {
        "short": "they've",
        "full": "they have",
        "example": "They've already left.",
        "exampleJa": "彼らはもう出ました。"
      },
      {
        "short": "he's",
        "full": "he has",
        "example": "He's already eaten.",
        "exampleJa": "彼はもう食べ終わっています。"
      },
      {
        "short": "she's",
        "full": "she has",
        "example": "She's been busy.",
        "exampleJa": "彼女はずっと忙しいです。"
      },
      {
        "short": "it's",
        "full": "it has",
        "example": "It's been a long day.",
        "exampleJa": "長い1日でした。"
      }
    ]
  },
  {
    "id": "exp_i_will_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "I will（I'll）",
    "japanese": "私は〜するつもり／〜するだろう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私は〜するつもり／〜するだろう",
        "category": "省略形"
      },
      {
        "pos": "表現",
        "meaning": "〜だろう（予測）",
        "category": "予測",
        "example": "It will be fine.",
        "exampleJa": "大丈夫でしょう。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "will + 動詞（原形）",
        "example": "I'll call you later.",
        "exampleJa": "あとで電話するね。"
      }
    ],
    "example": "I'll call you later.",
    "exampleJa": "あとで電話するね。",
    "beginnerTip": "will の省略形。その場で決めたことや約束に使います（I'll help you.）。前から決めていた予定は be going to が自然。予測は、根拠が目の前にあるときは be going to、考えや見込みのときは will が自然。",
    "searchKeywords": "I will（I'll） 私は〜するつもり／〜するだろう 私は〜するつもり／〜するだろう 省略形",
    "contractions": [
      "I'll",
      "you'll",
      "he'll",
      "she'll",
      "it'll",
      "we'll",
      "they'll"
    ],
    "contractionPairs": [
      {
        "short": "I'll",
        "full": "I will",
        "example": "I'll call you.",
        "exampleJa": "電話するね。"
      },
      {
        "short": "you'll",
        "full": "you will",
        "example": "You'll like it.",
        "exampleJa": "きっと気に入るよ。"
      },
      {
        "short": "he'll",
        "full": "he will",
        "example": "He'll come later.",
        "exampleJa": "彼はあとで来ます。"
      },
      {
        "short": "she'll",
        "full": "she will",
        "example": "She'll be okay.",
        "exampleJa": "彼女は大丈夫でしょう。"
      },
      {
        "short": "it'll",
        "full": "it will",
        "example": "It'll be fine.",
        "exampleJa": "大丈夫でしょう。"
      },
      {
        "short": "we'll",
        "full": "we will",
        "example": "We'll see.",
        "exampleJa": "様子を見よう。"
      },
      {
        "short": "they'll",
        "full": "they will",
        "example": "They'll arrive soon.",
        "exampleJa": "彼らはもうすぐ着きます。"
      }
    ]
  },
  {
    "id": "exp_i_would_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "I would（I'd）",
    "japanese": "私は〜するだろう／〜したい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私は〜するだろう／〜したい",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "would + 動詞（原形）",
        "example": "I'd like some coffee.",
        "exampleJa": "コーヒーが欲しいです。"
      }
    ],
    "example": "I'd like some coffee.",
    "exampleJa": "コーヒーが欲しいです。",
    "beginnerTip": "'d は would だけでなく had の省略にもなる。後ろが動詞（原形）なら would、過去分詞なら had と判断しやすい。",
    "searchKeywords": "I would（I'd） 私は〜するだろう／〜したい 私は〜するだろう／〜したい 省略形",
    "contractions": [
      "I'd",
      "you'd",
      "he'd",
      "she'd",
      "we'd",
      "they'd"
    ],
    "contractionNote": "同じ 'd が had と would の両方を表します。",
    "contractionPairs": [
      {
        "short": "I'd",
        "full": "I would",
        "example": "I'd like some coffee.",
        "exampleJa": "コーヒーが欲しいです。"
      },
      {
        "short": "you'd",
        "full": "you would",
        "example": "You'd like this place.",
        "exampleJa": "この場所が気に入ると思います。"
      },
      {
        "short": "he'd",
        "full": "he would",
        "example": "He'd help us.",
        "exampleJa": "彼なら助けてくれるでしょう。"
      },
      {
        "short": "she'd",
        "full": "she would",
        "example": "She'd love it.",
        "exampleJa": "彼女ならきっと気に入ります。"
      },
      {
        "short": "we'd",
        "full": "we would",
        "example": "We'd like to go.",
        "exampleJa": "私たちは行きたいです。"
      },
      {
        "short": "they'd",
        "full": "they would",
        "example": "They'd understand.",
        "exampleJa": "彼らなら理解するでしょう。"
      }
    ]
  },
  {
    "id": "exp_i_had_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "I had（I'd）",
    "japanese": "〜していた／〜し終わっていた（過去のある時点より前）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜していた／〜し終わっていた（過去のある時点より前）",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "過去完了",
        "formName": "had + 動詞（過去分詞）",
        "example": "I'd already eaten.",
        "exampleJa": "私はすでに食べ終わっていました。"
      }
    ],
    "example": "I'd already eaten.",
    "exampleJa": "私はすでに食べ終わっていました。",
    "beginnerTip": "'d は had だけでなく would の省略にもなる。後ろが過去分詞なら had と判断しやすい。",
    "searchKeywords": "I had（I'd） 〜していた／〜し終わっていた（過去のある時点より前） 〜していた／〜し終わっていた（過去のある時点より前） 省略形",
    "contractions": [
      "I'd",
      "you'd",
      "he'd",
      "she'd",
      "we'd",
      "they'd"
    ],
    "contractionNote": "同じ 'd が had と would の両方を表します。",
    "contractionPairs": [
      {
        "short": "I'd",
        "full": "I had",
        "example": "I'd already eaten.",
        "exampleJa": "私はすでに食べ終わっていました。"
      },
      {
        "short": "you'd",
        "full": "you had",
        "example": "You'd already left.",
        "exampleJa": "あなたはすでに出発していました。"
      },
      {
        "short": "he'd",
        "full": "he had",
        "example": "He'd finished before noon.",
        "exampleJa": "彼は正午前に終えていました。"
      },
      {
        "short": "she'd",
        "full": "she had",
        "example": "She'd seen it before.",
        "exampleJa": "彼女は以前それを見たことがありました。"
      },
      {
        "short": "we'd",
        "full": "we had",
        "example": "We'd already decided.",
        "exampleJa": "私たちはすでに決めていました。"
      },
      {
        "short": "they'd",
        "full": "they had",
        "example": "They'd gone home.",
        "exampleJa": "彼らは家に帰っていました。"
      }
    ]
  },
  {
    "id": "exp_do_not_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "do not（don't）",
    "japanese": "〜しない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しない",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "do not",
        "example": "I don't know.",
        "exampleJa": "分かりません。"
      },
      {
        "label": "三人称単数現在",
        "formName": "does not",
        "example": "She doesn't know.",
        "exampleJa": "彼女は知りません。"
      },
      {
        "label": "過去形",
        "formName": "did not",
        "example": "I didn't know.",
        "exampleJa": "知りませんでした。"
      }
    ],
    "example": "I don't know.",
    "exampleJa": "分かりません。",
    "beginnerTip": "do の時制・主語に合わせて don’t / doesn’t / didn’t が変わる。",
    "searchKeywords": "do not（don't） 〜しない 〜しない 省略形",
    "contractions": [
      "don't",
      "doesn't",
      "didn't"
    ],
    "contractionPairs": [
      {
        "short": "don't",
        "full": "do not",
        "example": "I don't know.",
        "exampleJa": "分かりません。"
      },
      {
        "short": "doesn't",
        "full": "does not",
        "example": "She doesn't know.",
        "exampleJa": "彼女は知りません。"
      },
      {
        "short": "didn't",
        "full": "did not",
        "example": "I didn't know.",
        "exampleJa": "知りませんでした。"
      }
    ]
  },
  {
    "id": "exp_cannot_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "cannot（can't）",
    "japanese": "〜できない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できない",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "現在",
        "formName": "cannot / can not",
        "example": "I can't go.",
        "exampleJa": "行けません。"
      },
      {
        "label": "過去・控えめ",
        "formName": "could not",
        "example": "I couldn't sleep.",
        "exampleJa": "眠れませんでした。"
      }
    ],
    "example": "I can't go.",
    "exampleJa": "行けません。",
    "beginnerTip": "cannot は通常1語で書き、会話では can’t が非常によく使われる。",
    "searchKeywords": "cannot（can't） 〜できない 〜できない 省略形",
    "contractions": [
      "can't",
      "couldn't"
    ],
    "contractionPairs": [
      {
        "short": "can't",
        "full": "cannot",
        "example": "I can't go.",
        "exampleJa": "行けません。"
      },
      {
        "short": "couldn't",
        "full": "could not",
        "example": "I couldn't sleep.",
        "exampleJa": "眠れませんでした。"
      }
    ]
  },
  {
    "id": "exp_be_not_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "be not（isn't / aren't）",
    "japanese": "〜ではない／〜にいない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜ではない／〜にいない",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "現在",
        "formName": "is not / are not",
        "example": "She isn't here.",
        "exampleJa": "彼女はここにいません。"
      },
      {
        "label": "過去",
        "formName": "was not / were not",
        "example": "They weren't ready.",
        "exampleJa": "彼らは準備できていませんでした。"
      }
    ],
    "example": "She isn't here.",
    "exampleJa": "彼女はここにいません。",
    "beginnerTip": "主語と時制に合わせて形が変わる。",
    "searchKeywords": "be not（isn't / aren't） 〜ではない／〜にいない 〜ではない／〜にいない 省略形",
    "contractions": [
      "isn't",
      "aren't",
      "wasn't",
      "weren't"
    ],
    "contractionPairs": [
      {
        "short": "isn't",
        "full": "is not",
        "example": "She isn't here.",
        "exampleJa": "彼女はここにいません。"
      },
      {
        "short": "aren't",
        "full": "are not",
        "example": "They aren't ready.",
        "exampleJa": "彼らは準備できていません。"
      },
      {
        "short": "wasn't",
        "full": "was not",
        "example": "It wasn't easy.",
        "exampleJa": "簡単ではありませんでした。"
      },
      {
        "short": "weren't",
        "full": "were not",
        "example": "We weren't late.",
        "exampleJa": "私たちは遅れていませんでした。"
      }
    ]
  },
  {
    "id": "exp_have_not_contr",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "省略形",
    "english": "have not（haven't）",
    "japanese": "まだ〜していない／〜したことがない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜していない／〜したことがない",
        "category": "省略形"
      }
    ],
    "forms": [
      {
        "label": "現在完了",
        "formName": "have not / has not",
        "example": "I haven't finished yet.",
        "exampleJa": "まだ終わっていません。"
      },
      {
        "label": "過去完了",
        "formName": "had not",
        "example": "I hadn't seen it before.",
        "exampleJa": "それを以前見たことがありませんでした。"
      }
    ],
    "example": "I haven't finished yet.",
    "exampleJa": "まだ終わっていません。",
    "beginnerTip": "have / has / had に応じて省略形が変わる。",
    "searchKeywords": "have not（haven't） まだ〜していない／〜したことがない まだ〜していない／〜したことがない 省略形",
    "contractions": [
      "haven't",
      "hasn't",
      "hadn't"
    ],
    "contractionPairs": [
      {
        "short": "haven't",
        "full": "have not",
        "example": "I haven't finished yet.",
        "exampleJa": "まだ終わっていません。"
      },
      {
        "short": "hasn't",
        "full": "has not",
        "example": "She hasn't arrived yet.",
        "exampleJa": "彼女はまだ着いていません。"
      },
      {
        "short": "hadn't",
        "full": "had not",
        "example": "I hadn't seen it before.",
        "exampleJa": "以前それを見たことがありませんでした。"
      }
    ]
  },
  {
    "id": "exp_enough_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "程度",
    "english": "enough to + 動詞（原形）",
    "japanese": "〜するのに十分…／十分〜なので…できる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するのに十分…／十分〜なので…できる",
        "category": "程度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "enough to + 動詞（原形）",
        "example": "I'm old enough to travel alone.",
        "exampleJa": "1人で旅行できる年齢です。"
      }
    ],
    "example": "I'm old enough to travel alone.",
    "exampleJa": "1人で旅行できる年齢です。",
    "searchKeywords": "enough to + 動詞（原形） 〜するのに十分…／十分〜なので…できる 〜するのに十分…／十分〜なので…できる 程度"
  },
  {
    "id": "exp_too_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "程度",
    "english": "too ... to + 動詞（原形）",
    "japanese": "〜すぎて…できない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜すぎて…できない",
        "category": "程度"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "too + 形容詞 + to + 動詞（原形）",
        "example": "I'm too tired to go out.",
        "exampleJa": "疲れすぎて外出できません。",
        "examples": [
          {
            "example": "I'm too tired to go out.",
            "exampleJa": "疲れすぎて外出できません。"
          },
          {
            "example": "I'm too tired to cook.",
            "exampleJa": "疲れすぎて料理できない。"
          },
          {
            "example": "This is too expensive to buy.",
            "exampleJa": "これは高すぎて買えない。"
          }
        ]
      }
    ],
    "example": "I'm too tired to go out.",
    "exampleJa": "疲れすぎて外出できません。",
    "searchKeywords": "too ... to + 動詞（原形） 〜すぎて…できない 〜すぎて…できない 程度",
    "beginnerTip": "too ... to は「〜すぎて…できない」という意味。too の後ろに形容詞や副詞を置き、to の後ろには動詞の原形を置く。can't を使わなくても、できないという意味を表せる。"
  },
  {
    "id": "w_nervous",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "nervous",
    "japanese": "緊張している",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "緊張している",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "nervous",
        "example": "I'm nervous about the call.",
        "exampleJa": "通話のことで緊張しています。"
      }
    ],
    "searchKeywords": "nervous 緊張している 緊張している",
    "changeType": "変化なし"
  },
  {
    "id": "w_embarrassed",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "embarrassed",
    "japanese": "恥ずかしい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "恥ずかしい",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "embarrassed",
        "example": "I was so embarrassed.",
        "exampleJa": "すごく恥ずかしかった。"
      }
    ],
    "searchKeywords": "embarrassed 恥ずかしい 恥ずかしい",
    "changeType": "変化なし"
  },
  {
    "id": "w_disappointed",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "disappointed",
    "japanese": "がっかりした／期待外れに感じた",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "がっかりした／期待外れに感じた",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "disappointed",
        "example": "I was disappointed with the result.",
        "exampleJa": "結果にはがっかりしたよ。"
      }
    ],
    "searchKeywords": "disappointed がっかりした／期待外れに感じた がっかりした／期待外れに感じた",
    "beginnerTip": "disappointed は「自分ががっかりしている」、disappointing は「人をがっかりさせるような」という違いがある。",
    "changeType": "変化なし"
  },
  {
    "id": "w_relieved",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "relieved",
    "japanese": "ほっとした／安心した",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "ほっとした／安心した",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "relieved",
        "example": "I was relieved to hear that.",
        "exampleJa": "それを聞いてほっとしたよ。"
      }
    ],
    "searchKeywords": "relieved ほっとした／安心した ほっとした／安心した",
    "beginnerTip": "心配や緊張がなくなって、安心したときに使う。単にうれしいというより、不安が解消された気持ちを表す。",
    "changeType": "変化なし"
  },
  {
    "id": "w_confused",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "confused",
    "japanese": "混乱している／よく分からない",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "混乱している／よく分からない",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "confused",
        "example": "I'm a little confused.",
        "exampleJa": "ちょっと混乱しています。"
      }
    ],
    "searchKeywords": "confused 混乱している／よく分からない 混乱している／よく分からない",
    "changeType": "変化なし"
  },
  {
    "id": "w_upset",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "upset",
    "japanese": "動揺している／腹を立てている／悲しんでいる",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "動揺している／腹を立てている／悲しんでいる",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "upset",
        "example": "I was really upset.",
        "exampleJa": "本当にショックだったよ。"
      }
    ],
    "searchKeywords": "upset 動揺している／腹を立てている／悲しんでいる 動揺している／腹を立てている／悲しんでいる",
    "beginnerTip": "悲しみ・怒り・ショックなど、何かが原因で気持ちが乱れているときに使う。複数の感情が混ざっている場合にも使える。",
    "changeType": "変化なし"
  },
  {
    "id": "w_annoyed",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "annoyed",
    "japanese": "イライラした",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "イライラした",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "annoyed",
        "example": "I was annoyed at first.",
        "exampleJa": "最初はイライラしていました。"
      }
    ],
    "searchKeywords": "annoyed イライラした イライラした",
    "changeType": "変化なし"
  },
  {
    "id": "w_lonely",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "lonely",
    "japanese": "寂しい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "寂しい",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "lonely",
        "example": "I feel lonely sometimes.",
        "exampleJa": "ときどき寂しく感じます。"
      }
    ],
    "searchKeywords": "lonely 寂しい 寂しい",
    "changeType": "変化なし"
  },
  {
    "id": "w_comfortable",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "comfortable",
    "japanese": "心地よい／気楽な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "心地よい／気楽な",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "comfortable",
        "example": "I feel comfortable talking to you.",
        "exampleJa": "あなたとは気楽に話せます。"
      }
    ],
    "searchKeywords": "comfortable 心地よい／気楽な 心地よい／気楽な",
    "changeType": "変化なし"
  },
  {
    "id": "w_uncomfortable",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "uncomfortable",
    "japanese": "居心地が悪い／不快な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "居心地が悪い／不快な",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "uncomfortable",
        "example": "That made me uncomfortable.",
        "exampleJa": "それで居心地が悪くなりました。"
      }
    ],
    "searchKeywords": "uncomfortable 居心地が悪い／不快な 居心地が悪い／不快な",
    "changeType": "変化なし"
  },
  {
    "id": "w_proud",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "proud",
    "japanese": "誇らしい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "誇らしい",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "proud",
        "example": "I'm proud of you.",
        "exampleJa": "あなたを誇りに思います。"
      }
    ],
    "searchKeywords": "proud 誇らしい 誇らしい",
    "changeType": "変化なし"
  },
  {
    "id": "w_jealous",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "jealous",
    "japanese": "嫉妬している／羨ましい",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "嫉妬している／羨ましい",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "jealous",
        "example": "I'm a little jealous.",
        "exampleJa": "ちょっと羨ましい。"
      }
    ],
    "searchKeywords": "jealous 嫉妬している／羨ましい 嫉妬している／羨ましい",
    "changeType": "変化なし"
  },
  {
    "id": "w_scared",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "scared",
    "japanese": "怖い",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "怖い",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "scared",
        "example": "I was scared at first.",
        "exampleJa": "最初は怖かったです。"
      }
    ],
    "searchKeywords": "scared 怖い 怖い",
    "changeType": "変化なし"
  },
  {
    "id": "w_bored",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "bored",
    "japanese": "退屈している",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "退屈している",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "bored",
        "example": "I was bored at home.",
        "exampleJa": "家で退屈していました。"
      }
    ],
    "searchKeywords": "bored 退屈している 退屈している",
    "changeType": "変化なし"
  },
  {
    "id": "w_curious",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "curious",
    "japanese": "気になる／知りたい／好奇心が強い",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "気になる／知りたい／好奇心が強い",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "curious",
        "example": "I'm curious about what happened.",
        "exampleJa": "何があったのか気になる。"
      },
      {
        "label": "比較級",
        "formName": "more curious",
        "example": "Now I'm even more curious.",
        "exampleJa": "ますます気になってきたよ。"
      },
      {
        "label": "最上級",
        "formName": "most curious",
        "example": "I'm most curious about what happens next.",
        "exampleJa": "次に何が起こるのかが一番気になる。"
      }
    ],
    "searchKeywords": "curious 気になる／知りたい／好奇心が強い 気になる／知りたい／好奇心が強い",
    "beginnerTip": "「知りたい・確かめたい」という気持ちを表し、「なんだろう？」という好奇心に重点がある。",
    "changeType": "more / most を使う"
  },
  {
    "id": "w_grateful",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "grateful",
    "japanese": "感謝している",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "感謝している",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "grateful",
        "example": "I'm grateful for your help.",
        "exampleJa": "助けてくれて感謝しています。"
      }
    ],
    "searchKeywords": "grateful 感謝している 感謝している",
    "changeType": "変化なし"
  },
  {
    "id": "w_awkward",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "awkward",
    "japanese": "気まずい／ぎこちない",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "気まずい／ぎこちない",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "awkward",
        "example": "It was a little awkward.",
        "exampleJa": "ちょっと気まずかったよ。"
      },
      {
        "label": "比較級",
        "formName": "more awkward",
        "example": "This is even more awkward.",
        "exampleJa": "これ、さらに気まずいね。"
      },
      {
        "label": "最上級",
        "formName": "most awkward",
        "example": "That was the most awkward moment of my life.",
        "exampleJa": "人生で一番気まずい瞬間だったよ。"
      }
    ],
    "searchKeywords": "awkward 気まずい／ぎこちない 気まずい／ぎこちない",
    "changeType": "more / most を使う",
    "beginnerTip": "会話が途切れたり、どう振る舞えばいいか分からなかったりして、気まずいときに使う。人の動作や態度がぎこちない場合にも使える。"
  },
  {
    "id": "w_exhausted",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "exhausted",
    "japanese": "疲れ果てた／へとへとになった",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "疲れ果てた／へとへとになった",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "exhausted",
        "example": "I'm exhausted.",
        "exampleJa": "もうへとへとだよ。"
      }
    ],
    "searchKeywords": "exhausted 疲れ果てた／へとへとになった 疲れ果てた／へとへとになった",
    "beginnerTip": "tired は一般的な「疲れた」という状態を表し、exhausted はそれよりも強い疲労を表す。",
    "changeType": "変化なし"
  },
  {
    "id": "w_overwhelmed",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "感情・状態",
    "english": "overwhelmed",
    "japanese": "いっぱいいっぱいな／圧倒された",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "いっぱいいっぱいな／圧倒された",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "overwhelmed",
        "example": "I feel overwhelmed right now.",
        "exampleJa": "今、いっぱいいっぱいなんだ。"
      }
    ],
    "searchKeywords": "overwhelmed いっぱいいっぱいな／圧倒された いっぱいいっぱいな／圧倒された",
    "beginnerTip": "やることや考えること、感情などが多すぎて、受け止めきれない状態を表す。忙しいだけでなく、うれしさや感動で圧倒されたときにも使う。",
    "changeType": "変化なし"
  },
  {
    "id": "exp_no_way",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "No way!",
    "japanese": "まさか！／嘘でしょ！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まさか！／嘘でしょ！",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "No way!",
        "example": "No way! Really?",
        "exampleJa": "嘘でしょ！本当に？"
      }
    ],
    "example": "No way! Really?",
    "exampleJa": "嘘でしょ！本当に？",
    "searchKeywords": "No way! まさか！／嘘でしょ！ リアクション"
  },
  {
    "id": "exp_that_s_awesome",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "That's awesome!",
    "japanese": "それ最高！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それ最高！",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "That's awesome!",
        "example": "That's awesome! I'm so happy for you.",
        "exampleJa": "それ最高！本当によかったね。"
      }
    ],
    "example": "That's awesome! I'm so happy for you.",
    "exampleJa": "それ最高！本当によかったね。",
    "searchKeywords": "That's awesome! それ最高！ リアクション"
  },
  {
    "id": "exp_that_s_too_bad",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "That's too bad.",
    "japanese": "それは残念だね",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それは残念だね",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "That's too bad.",
        "example": "That's too bad. I hope things get better.",
        "exampleJa": "それは残念だね。よくなるといいね。"
      }
    ],
    "example": "That's too bad. I hope things get better.",
    "exampleJa": "それは残念だね。よくなるといいね。",
    "searchKeywords": "That's too bad. それは残念だね リアクション"
  },
  {
    "id": "exp_that_s_crazy",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "That's crazy!",
    "japanese": "それすごい！／やばい！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それすごい！／やばい！",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "That's crazy!",
        "example": "That's crazy! I can't believe it.",
        "exampleJa": "それすごい！信じられない。"
      }
    ],
    "example": "That's crazy! I can't believe it.",
    "exampleJa": "それすごい！信じられない。",
    "searchKeywords": "That's crazy! それすごい！／やばい！ リアクション"
  },
  {
    "id": "exp_i_know_what_you_mean",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "I know what you mean.",
    "japanese": "言いたいこと分かる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "言いたいこと分かる",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I know what you mean.",
        "example": "I know what you mean. I feel the same way.",
        "exampleJa": "言いたいこと分かる。私も同じように感じる。"
      }
    ],
    "example": "I know what you mean. I feel the same way.",
    "exampleJa": "言いたいこと分かる。私も同じように感じる。",
    "searchKeywords": "I know what you mean. 言いたいこと分かる リアクション"
  },
  {
    "id": "exp_that_makes_sense",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "That makes sense.",
    "japanese": "なるほど／それなら納得",
    "senses": [
      {
        "pos": "表現",
        "meaning": "なるほど／それなら納得",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "That makes sense.",
        "example": "Oh, that makes sense.",
        "exampleJa": "ああ、なるほど。"
      }
    ],
    "example": "Oh, that makes sense.",
    "exampleJa": "ああ、なるほど。",
    "searchKeywords": "That makes sense. なるほど／それなら納得 リアクション"
  },
  {
    "id": "exp_me_too",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "Me too.",
    "japanese": "私も",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私も",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Me too.",
        "example": "I love traveling. — Me too!",
        "exampleJa": "旅行が大好き。— 私も！"
      }
    ],
    "example": "I love traveling. — Me too!",
    "exampleJa": "旅行が大好き。— 私も！",
    "searchKeywords": "Me too. 私も リアクション"
  },
  {
    "id": "exp_me_neither",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "Me neither.",
    "japanese": "私も〜ない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私も〜ない",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Me neither.",
        "example": "I don't like crowds. — Me neither.",
        "exampleJa": "人混みが好きじゃない。— 私も。"
      }
    ],
    "example": "I don't like crowds. — Me neither.",
    "exampleJa": "人混みが好きじゃない。— 私も。",
    "searchKeywords": "Me neither. 私も〜ない リアクション"
  },
  {
    "id": "exp_i_can_t_believe_it",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "I can't believe it.",
    "japanese": "信じられない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "信じられない",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I can't believe it.",
        "example": "I can't believe it happened.",
        "exampleJa": "そんなことが起きたなんて信じられない。"
      }
    ],
    "example": "I can't believe it happened.",
    "exampleJa": "そんなことが起きたなんて信じられない。",
    "searchKeywords": "I can't believe it. 信じられない リアクション"
  },
  {
    "id": "exp_are_you_serious",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "Are you serious?",
    "japanese": "本当に？／マジで？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "本当に？／マジで？",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Are you serious?",
        "example": "Are you serious? That is amazing.",
        "exampleJa": "本当に？すごいね。"
      }
    ],
    "example": "Are you serious? That is amazing.",
    "exampleJa": "本当に？すごいね。",
    "searchKeywords": "Are you serious? 本当に？／マジで？ リアクション"
  },
  {
    "id": "exp_good_for_you",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "Good for you!",
    "japanese": "よかったね！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "よかったね！",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Good for you!",
        "example": "You finally did it? Good for you!",
        "exampleJa": "ついにできたの？よかったね！"
      }
    ],
    "example": "You finally did it? Good for you!",
    "exampleJa": "ついにできたの？よかったね！",
    "searchKeywords": "Good for you! よかったね！ リアクション"
  },
  {
    "id": "exp_i_m_glad_to_hear_that",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "I'm glad to hear that.",
    "japanese": "それを聞けて嬉しい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それを聞けて嬉しい",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I'm glad to hear that.",
        "example": "I'm glad to hear that you're doing well.",
        "exampleJa": "元気にしていると聞けて嬉しい。"
      }
    ],
    "example": "I'm glad to hear that you're doing well.",
    "exampleJa": "元気にしていると聞けて嬉しい。",
    "searchKeywords": "I'm glad to hear that. それを聞けて嬉しい リアクション"
  },
  {
    "id": "exp_i_m_sorry_to_hear_that",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "I'm sorry to hear that.",
    "japanese": "それは大変だったね／残念だね",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それは大変だったね／残念だね",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I'm sorry to hear that.",
        "example": "I'm sorry to hear that. Are you okay?",
        "exampleJa": "それは大変だったね。大丈夫？"
      }
    ],
    "example": "I'm sorry to hear that. Are you okay?",
    "exampleJa": "それは大変だったね。大丈夫？",
    "searchKeywords": "I'm sorry to hear that. それは大変だったね／残念だね リアクション"
  },
  {
    "id": "exp_fair_enough",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "Fair enough.",
    "japanese": "まあ、それなら分かる／それももっとも",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まあ、それなら分かる／それももっとも",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Fair enough.",
        "example": "Fair enough. I understand.",
        "exampleJa": "それなら分かるよ。"
      }
    ],
    "example": "Fair enough. I understand.",
    "exampleJa": "それなら分かるよ。",
    "searchKeywords": "Fair enough. まあ、それなら分かる／それももっとも リアクション",
    "beginnerTip": "完全に同意するとは限らないけど、言ってることには納得できる。"
  },
  {
    "id": "exp_you_re_kidding",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "リアクション",
    "english": "You're kidding!",
    "japanese": "冗談でしょ！／まさか！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "冗談でしょ！／まさか！",
        "category": "リアクション"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "You're kidding!",
        "example": "You're kidding! That really happened?",
        "exampleJa": "冗談でしょ！本当にそんなことあったの？"
      }
    ],
    "example": "You're kidding! That really happened?",
    "exampleJa": "冗談でしょ！本当にそんなことあったの？",
    "searchKeywords": "You're kidding! 冗談でしょ！／まさか！ リアクション"
  },
  {
    "id": "w_may",
    "type": "word",
    "partOfSpeech": [
      "助動詞"
    ],
    "category": "推量",
    "english": "may",
    "japanese": "〜かもしれない",
    "senses": [
      {
        "pos": "助動詞",
        "meaning": "〜かもしれない",
        "category": "推量"
      }
    ],
    "forms": [
      {
        "label": "可能性",
        "formName": "may + 動詞（原形）",
        "example": "I may go next year.",
        "exampleJa": "来年行くかもしれません。"
      }
    ],
    "searchKeywords": "may 〜かもしれない 〜かもしれない",
    "beginnerTip": "今回は「〜かもしれない」という可能性の用法だけを学ぶ。",
    "changeType": "変化なし"
  },
  {
    "id": "exp_like_this",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "like this",
    "japanese": "こんなふうに／こんな感じで／こんな〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "こんなふうに／こんな感じで／こんな〜",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "like this",
        "example": "Do it like this.",
        "exampleJa": "こんなふうにやって。"
      },
      {
        "label": "時間と一緒に",
        "formName": "at a time like this",
        "example": "It figures they would be away at a time like this.",
        "exampleJa": "こんな時に限って、両親がいないなんて。"
      }
    ],
    "example": "Do it like this.",
    "exampleJa": "こんなふうにやって。",
    "searchKeywords": "like this こんなふうに／こんな感じで／こんな〜 会話"
  },
  {
    "id": "exp_how_was_it",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How was it?",
    "japanese": "どうだった？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どうだった？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How was it?",
        "example": "How was the trip?",
        "exampleJa": "旅行どうだった？"
      }
    ],
    "example": "How was the trip?",
    "exampleJa": "旅行どうだった？",
    "searchKeywords": "How was it? どうだった？ 質問"
  },
  {
    "id": "exp_what_was_it_like",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "What was it like?",
    "japanese": "どんな感じだった？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どんな感じだった？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What was it like?",
        "example": "What was it like living there?",
        "exampleJa": "そこに住むのってどんな感じだった？"
      }
    ],
    "example": "What was it like living there?",
    "exampleJa": "そこに住むのってどんな感じだった？",
    "searchKeywords": "What was it like? どんな感じだった？ 質問"
  },
  {
    "id": "exp_what_happened",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "What happened?",
    "japanese": "何があったの？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何があったの？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What happened?",
        "example": "What happened? Are you okay?",
        "exampleJa": "何があったの？大丈夫？"
      }
    ],
    "example": "What happened? Are you okay?",
    "exampleJa": "何があったの？大丈夫？",
    "searchKeywords": "What happened? 何があったの？ 質問"
  },
  {
    "id": "exp_what_about_you",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "What about you?",
    "japanese": "あなたは？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "あなたは？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What about you?",
        "example": "I'm doing okay. What about you?",
        "exampleJa": "私は元気だよ。あなたは？"
      }
    ],
    "example": "I'm doing okay. What about you?",
    "exampleJa": "私は元気だよ。あなたは？",
    "searchKeywords": "What about you? あなたは？ 質問"
  },
  {
    "id": "exp_how_did_you_feel",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How did you feel?",
    "japanese": "どう感じた？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どう感じた？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How did you feel?",
        "example": "How did you feel when you heard that?",
        "exampleJa": "それを聞いたときどう感じた？"
      }
    ],
    "example": "How did you feel when you heard that?",
    "exampleJa": "それを聞いたときどう感じた？",
    "searchKeywords": "How did you feel? どう感じた？ 質問"
  },
  {
    "id": "exp_what_do_you_think_about_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "What do you think about + 名詞／動詞（ing形）?",
    "japanese": "〜についてどう思う？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜についてどう思う？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What do you think about + 名詞／動詞（ing形）?",
        "example": "What do you think about living abroad?",
        "exampleJa": "海外で暮らすことについてどう思う？"
      }
    ],
    "example": "What do you think about living abroad?",
    "exampleJa": "海外で暮らすことについてどう思う？",
    "searchKeywords": "What do you think about + 名詞／動詞（ing形）? 〜についてどう思う？ 質問"
  },
  {
    "id": "exp_why_do_you_think",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "Why do you think + 文?",
    "japanese": "どうして〜だと思う？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どうして〜だと思う？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Why do you think + 文?",
        "example": "Why do you think that happened?",
        "exampleJa": "どうしてそれが起きたと思う？"
      }
    ],
    "example": "Why do you think that happened?",
    "exampleJa": "どうしてそれが起きたと思う？",
    "searchKeywords": "Why do you think + 文? どうして〜だと思う？ 質問"
  },
  {
    "id": "exp_how_long_have_you",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How long have you + 動詞（過去分詞）?",
    "japanese": "どのくらい〜している？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どのくらい〜している？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How long have you + 動詞（過去分詞）?",
        "example": "How long have you lived there?",
        "exampleJa": "そこにどのくらい住んでる？"
      }
    ],
    "example": "How long have you lived there?",
    "exampleJa": "そこにどのくらい住んでる？",
    "searchKeywords": "How long have you + 動詞（過去分詞）? どのくらい〜している？ 質問"
  },
  {
    "id": "exp_what_kind_of",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "What kind of + 名詞 ...?",
    "japanese": "どんな〜？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どんな〜？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What kind of + 名詞 ...?",
        "example": "What kind of music do you like?",
        "exampleJa": "どんな音楽が好き？"
      }
    ],
    "example": "What kind of music do you like?",
    "exampleJa": "どんな音楽が好き？",
    "searchKeywords": "What kind of + 名詞 ...? どんな〜？ 質問"
  },
  {
    "id": "exp_which_one_do_you_like_better",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "Which one do you like better?",
    "japanese": "どっちの方が好き？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どっちの方が好き？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Which one do you like better?",
        "example": "Which one do you like better?",
        "exampleJa": "どっちの方が好き？"
      }
    ],
    "example": "Which one do you like better?",
    "exampleJa": "どっちの方が好き？",
    "searchKeywords": "Which one do you like better? どっちの方が好き？ 質問"
  },
  {
    "id": "exp_tell_me_more",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "Tell me more.",
    "japanese": "もっと聞かせて",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もっと聞かせて",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Tell me more.",
        "example": "That sounds interesting. Tell me more.",
        "exampleJa": "面白そう。もっと聞かせて。"
      }
    ],
    "example": "That sounds interesting. Tell me more.",
    "exampleJa": "面白そう。もっと聞かせて。",
    "searchKeywords": "Tell me more. もっと聞かせて 質問"
  },
  {
    "id": "exp_how_did_it_go",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How did it go?",
    "japanese": "どうだった？／うまくいった？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どうだった？／うまくいった？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How did it go?",
        "example": "How did the interview go?",
        "exampleJa": "面接どうだった？"
      }
    ],
    "example": "How did the interview go?",
    "exampleJa": "面接どうだった？",
    "searchKeywords": "How did it go? どうだった？／うまくいった？ 質問"
  },
  {
    "id": "exp_then_what_happened",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "Then what happened?",
    "japanese": "それでどうなったの？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それでどうなったの？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Then what happened?",
        "example": "Then what happened after that?",
        "exampleJa": "それで、そのあとどうなったの？"
      }
    ],
    "example": "Then what happened after that?",
    "exampleJa": "それで、そのあとどうなったの？",
    "searchKeywords": "Then what happened? それでどうなったの？ 質問"
  },
  {
    "id": "exp_how_come",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How come?",
    "japanese": "どうして？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どうして？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How come?",
        "example": "How come you changed your mind?",
        "exampleJa": "どうして気が変わったの？"
      }
    ],
    "example": "How come you changed your mind?",
    "exampleJa": "どうして気が変わったの？",
    "searchKeywords": "How come? どうして？ 質問"
  },
  {
    "id": "exp_what_do_you_mean_by",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "What do you mean by + 名詞?",
    "japanese": "〜ってどういう意味？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜ってどういう意味？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What do you mean by + 名詞?",
        "example": "What do you mean by that?",
        "exampleJa": "それってどういう意味？"
      }
    ],
    "example": "What do you mean by that?",
    "exampleJa": "それってどういう意味？",
    "searchKeywords": "What do you mean by + 名詞? 〜ってどういう意味？ 質問"
  },
  {
    "id": "exp_how_do_you_know",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How do you know?",
    "japanese": "どうして分かるの？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どうして分かるの？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How do you know?",
        "example": "How do you know that?",
        "exampleJa": "どうしてそれが分かるの？"
      }
    ],
    "example": "How do you know that?",
    "exampleJa": "どうしてそれが分かるの？",
    "searchKeywords": "How do you know? どうして分かるの？ 質問"
  },
  {
    "id": "exp_i_ve_been_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "近況",
    "english": "I've been + 動詞（ing形）",
    "japanese": "最近ずっと〜している",
    "senses": [
      {
        "pos": "表現",
        "meaning": "最近ずっと〜している",
        "category": "近況"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I've been + 動詞（ing形）",
        "example": "I've been studying English every day.",
        "exampleJa": "最近毎日英語を勉強しています。"
      }
    ],
    "example": "I've been studying English every day.",
    "exampleJa": "最近毎日英語を勉強しています。",
    "searchKeywords": "I've been + 動詞（ing形） 最近ずっと〜している 近況"
  },
  {
    "id": "exp_i_ve_just",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "近況",
    "english": "I've just + 動詞（過去分詞）",
    "japanese": "ちょうど〜したところ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょうど〜したところ",
        "category": "近況"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I've just + 動詞（過去分詞）",
        "example": "I've just finished work.",
        "exampleJa": "ちょうど仕事が終わったところ。"
      }
    ],
    "example": "I've just finished work.",
    "exampleJa": "ちょうど仕事が終わったところ。",
    "searchKeywords": "I've just + 動詞（過去分詞） ちょうど〜したところ 近況"
  },
  {
    "id": "exp_i_haven_t_yet",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "近況",
    "english": "I haven't + 動詞（過去分詞） + yet",
    "japanese": "まだ〜していない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜していない",
        "category": "近況"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I haven't + 動詞（過去分詞） + yet",
        "example": "I haven't eaten yet.",
        "exampleJa": "まだ食べてない。"
      }
    ],
    "example": "I haven't eaten yet.",
    "exampleJa": "まだ食べてない。",
    "searchKeywords": "I haven't + 動詞（過去分詞） + yet まだ〜していない 近況"
  },
  {
    "id": "exp_i_used_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "I used to + 動詞（原形）",
    "japanese": "昔は〜していた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "昔は〜していた",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I used to + 動詞（原形）",
        "example": "I used to live there.",
        "exampleJa": "昔そこに住んでいました。"
      }
    ],
    "example": "I used to live there.",
    "exampleJa": "昔そこに住んでいました。",
    "searchKeywords": "I used to + 動詞（原形） 昔は〜していた 経験"
  },
  {
    "id": "exp_i_m_used_to_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "I'm used to + 名詞／動詞（ing形）",
    "japanese": "〜に慣れている",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜に慣れている",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I'm used to + 名詞／動詞（ing形）",
        "example": "I'm used to working from home.",
        "exampleJa": "在宅勤務に慣れています。"
      }
    ],
    "example": "I'm used to working from home.",
    "exampleJa": "在宅勤務に慣れています。",
    "searchKeywords": "I'm used to + 名詞／動詞（ing形） 〜に慣れている 経験"
  },
  {
    "id": "exp_get_used_to_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "get used to + 名詞／動詞（ing形）",
    "japanese": "〜に慣れる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜に慣れる",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "get used to + 名詞／動詞（ing形）",
        "example": "It took time to get used to it.",
        "exampleJa": "それに慣れるまで時間がかかりました。"
      }
    ],
    "example": "It took time to get used to it.",
    "exampleJa": "それに慣れるまで時間がかかりました。",
    "searchKeywords": "get used to + 名詞／動詞（ing形） 〜に慣れる 経験"
  },
  {
    "id": "exp_i_ended_up_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "I ended up + 動詞（ing形）",
    "japanese": "結局〜した",
    "senses": [
      {
        "pos": "表現",
        "meaning": "結局〜した",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I ended up + 動詞（ing形）",
        "example": "I ended up staying home.",
        "exampleJa": "結局家にいました。"
      }
    ],
    "example": "I ended up staying home.",
    "exampleJa": "結局家にいました。",
    "searchKeywords": "I ended up + 動詞（ing形） 結局〜した 経験"
  },
  {
    "id": "exp_it_s_been_since",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "時間",
    "english": "It's been + 期間 + since ...",
    "japanese": "〜してから…経った",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜してから…経った",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "It's been + 期間 + since ...",
        "example": "It's been two years since we met.",
        "exampleJa": "出会ってから2年経ったね。"
      }
    ],
    "example": "It's been two years since we met.",
    "exampleJa": "出会ってから2年経ったね。",
    "searchKeywords": "It's been + 期間 + since ... 〜してから…経った 時間"
  },
  {
    "id": "exp_i_haven_t_in_a_while",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "近況",
    "english": "I haven't ... in a while.",
    "japanese": "しばらく〜していない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "しばらく〜していない",
        "category": "近況"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I haven't ... in a while.",
        "example": "I haven't traveled in a while.",
        "exampleJa": "しばらく旅行していません。"
      }
    ],
    "example": "I haven't traveled in a while.",
    "exampleJa": "しばらく旅行していません。",
    "searchKeywords": "I haven't ... in a while. しばらく〜していない 近況"
  },
  {
    "id": "exp_i_ve_always_wanted_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "経験",
    "english": "I've always wanted to + 動詞（原形）",
    "japanese": "ずっと〜したかった",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ずっと〜したかった",
        "category": "経験"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I've always wanted to + 動詞（原形）",
        "example": "I've always wanted to visit Colorado.",
        "exampleJa": "ずっとコロラドに行ってみたかった。"
      }
    ],
    "example": "I've always wanted to visit Colorado.",
    "exampleJa": "ずっとコロラドに行ってみたかった。",
    "searchKeywords": "I've always wanted to + 動詞（原形） ずっと〜したかった 経験"
  },
  {
    "id": "exp_i_forgot_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "記憶",
    "english": "I forgot to + 動詞（原形）",
    "japanese": "〜するのを忘れた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するのを忘れた",
        "category": "記憶"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I forgot to + 動詞（原形）",
        "example": "I forgot to reply.",
        "exampleJa": "返信するのを忘れた。"
      }
    ],
    "example": "I forgot to reply.",
    "exampleJa": "返信するのを忘れた。",
    "searchKeywords": "I forgot to + 動詞（原形） 〜するのを忘れた 記憶"
  },
  {
    "id": "exp_i_forgot_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "記憶",
    "english": "I forgot + 動詞（ing形）",
    "japanese": "〜したことを忘れた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したことを忘れた",
        "category": "記憶"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I forgot + 動詞（ing形）",
        "example": "I forgot meeting him before.",
        "exampleJa": "以前彼に会ったことを忘れていました。"
      }
    ],
    "example": "I forgot meeting him before.",
    "exampleJa": "以前彼に会ったことを忘れていました。",
    "searchKeywords": "I forgot + 動詞（ing形） 〜したことを忘れた 記憶"
  },
  {
    "id": "exp_i_remember_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "記憶",
    "english": "I remember + 動詞（ing形）",
    "japanese": "〜したことを覚えている",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したことを覚えている",
        "category": "記憶"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I remember + 動詞（ing形）",
        "example": "I remember talking about that.",
        "exampleJa": "それについて話したのを覚えています。"
      }
    ],
    "example": "I remember talking about that.",
    "exampleJa": "それについて話したのを覚えています。",
    "searchKeywords": "I remember + 動詞（ing形） 〜したことを覚えている 記憶"
  },
  {
    "id": "exp_i_m_looking_forward_to_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "感情",
    "english": "I'm looking forward to + 名詞／動詞（ing形）",
    "japanese": "〜を楽しみにしている",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を楽しみにしている",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I'm looking forward to + 名詞／動詞（ing形）",
        "example": "I'm looking forward to seeing you.",
        "exampleJa": "あなたに会うのを楽しみにしています。"
      }
    ],
    "example": "I'm looking forward to seeing you.",
    "exampleJa": "あなたに会うのを楽しみにしています。",
    "searchKeywords": "I'm looking forward to + 名詞／動詞（ing形） 〜を楽しみにしている 感情"
  },
  {
    "id": "exp_i_can_t_wait_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "感情",
    "english": "I can't wait to + 動詞（原形）",
    "japanese": "〜するのが待ちきれない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するのが待ちきれない",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I can't wait to + 動詞（原形）",
        "example": "I can't wait to see you.",
        "exampleJa": "会うのが待ちきれない。"
      }
    ],
    "example": "I can't wait to see you.",
    "exampleJa": "会うのが待ちきれない。",
    "searchKeywords": "I can't wait to + 動詞（原形） 〜するのが待ちきれない 感情"
  },
  {
    "id": "exp_i_ve_never_thought_about_that",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "I've never thought about that.",
    "japanese": "それは考えたことなかった",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それは考えたことなかった",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I've never thought about that.",
        "example": "I've never thought about that before.",
        "exampleJa": "それは今まで考えたことなかった。"
      }
    ],
    "example": "I've never thought about that before.",
    "exampleJa": "それは今まで考えたことなかった。",
    "searchKeywords": "I've never thought about that. それは考えたことなかった 会話"
  },
  {
    "id": "exp_i_didn_t_expect_that",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "I didn't expect that.",
    "japanese": "それは予想してなかった",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それは予想してなかった",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I didn't expect that.",
        "example": "I didn't expect that at all.",
        "exampleJa": "それは全然予想してなかった。"
      }
    ],
    "example": "I didn't expect that at all.",
    "exampleJa": "それは全然予想してなかった。",
    "searchKeywords": "I didn't expect that. それは予想してなかった 会話"
  },
  {
    "id": "exp_i_was_about_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "時間",
    "english": "I was about to + 動詞（原形）",
    "japanese": "ちょうど〜するところだった",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょうど〜するところだった",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I was about to + 動詞（原形）",
        "example": "I was about to call you.",
        "exampleJa": "ちょうど電話しようとしてた。"
      }
    ],
    "example": "I was about to call you.",
    "exampleJa": "ちょうど電話しようとしてた。",
    "searchKeywords": "I was about to + 動詞（原形） ちょうど〜するところだった 時間"
  },
  {
    "id": "exp_i_was_thinking_about_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "I was thinking about + 名詞／動詞（ing形）",
    "japanese": "〜について考えていた／〜しようか考えていた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜について考えていた／〜しようか考えていた",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I was thinking about + 名詞／動詞（ing形）",
        "example": "I was thinking about visiting next year.",
        "exampleJa": "来年行こうか考えてた。"
      }
    ],
    "example": "I was thinking about visiting next year.",
    "exampleJa": "来年行こうか考えてた。",
    "searchKeywords": "I was thinking about + 名詞／動詞（ing形） 〜について考えていた／〜しようか考えていた 会話"
  },
  {
    "id": "exp_i_ve_been_meaning_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "I've been meaning to + 動詞（原形）",
    "japanese": "ずっと〜しようと思っていた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ずっと〜しようと思っていた",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I've been meaning to + 動詞（原形）",
        "example": "I've been meaning to ask you that.",
        "exampleJa": "ずっとそれを聞こうと思ってた。"
      }
    ],
    "example": "I've been meaning to ask you that.",
    "exampleJa": "ずっとそれを聞こうと思ってた。",
    "searchKeywords": "I've been meaning to + 動詞（原形） ずっと〜しようと思っていた 会話"
  },
  {
    "id": "exp_i_feel_like",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "感情",
    "english": "I feel like + 文",
    "japanese": "〜な気がする",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜な気がする",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I feel like + 文",
        "example": "I feel like something is wrong.",
        "exampleJa": "何かおかしい気がする。"
      }
    ],
    "example": "I feel like something is wrong.",
    "exampleJa": "何かおかしい気がする。",
    "searchKeywords": "I feel like + 文 〜な気がする 感情"
  },
  {
    "id": "exp_i_feel_like_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "感情",
    "english": "I feel like + 動詞（ing形）",
    "japanese": "〜したい気分",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したい気分",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I feel like + 動詞（ing形）",
        "example": "I feel like staying home today.",
        "exampleJa": "今日は家にいたい気分。"
      }
    ],
    "example": "I feel like staying home today.",
    "exampleJa": "今日は家にいたい気分。",
    "searchKeywords": "I feel like + 動詞（ing形） 〜したい気分 感情"
  },
  {
    "id": "exp_i_don_t_feel_like_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "感情",
    "english": "I don't feel like + 動詞（ing形）",
    "japanese": "〜する気分じゃない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜する気分じゃない",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I don't feel like + 動詞（ing形）",
        "example": "I don't feel like going out.",
        "exampleJa": "外出する気分じゃない。"
      }
    ],
    "example": "I don't feel like going out.",
    "exampleJa": "外出する気分じゃない。",
    "searchKeywords": "I don't feel like + 動詞（ing形） 〜する気分じゃない 感情"
  },
  {
    "id": "exp_i_don_t_think",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "意見",
    "english": "I don't think + 文",
    "japanese": "〜ではないと思う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜ではないと思う",
        "category": "意見"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I don't think + 文",
        "example": "I don't think that's a bad idea.",
        "exampleJa": "それは悪い考えじゃないと思う。"
      }
    ],
    "example": "I don't think that's a bad idea.",
    "exampleJa": "それは悪い考えじゃないと思う。",
    "searchKeywords": "I don't think + 文 〜ではないと思う 意見"
  },
  {
    "id": "exp_it_depends_on",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "意見",
    "english": "It depends on + 名詞",
    "japanese": "〜による／場合による",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜による／場合による",
        "category": "意見"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "It depends on + 名詞",
        "example": "It depends on the weather.",
        "exampleJa": "天気によるね。"
      }
    ],
    "example": "It depends on the weather.",
    "exampleJa": "天気によるね。",
    "searchKeywords": "It depends on + 名詞 〜による／場合による 意見"
  },
  {
    "id": "exp_that_s_why",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "理由",
    "english": "That's why + 文",
    "japanese": "だから〜なんだ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "だから〜なんだ",
        "category": "理由"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "That's why + 文",
        "example": "That's why I was late.",
        "exampleJa": "だから遅れたんだ。"
      }
    ],
    "example": "That's why I was late.",
    "exampleJa": "だから遅れたんだ。",
    "searchKeywords": "That's why + 文 だから〜なんだ 理由"
  },
  {
    "id": "exp_the_reason_is",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "理由",
    "english": "The reason is ...",
    "japanese": "理由は〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "理由は〜",
        "category": "理由"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "The reason is ...",
        "example": "The reason is simple.",
        "exampleJa": "理由は単純です。"
      }
    ],
    "example": "The reason is simple.",
    "exampleJa": "理由は単純です。",
    "searchKeywords": "The reason is ... 理由は〜 理由"
  },
  {
    "id": "exp_to_be_honest",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "To be honest, ...",
    "japanese": "正直に言うと",
    "senses": [
      {
        "pos": "表現",
        "meaning": "正直に言うと",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "To be honest, ...",
        "example": "To be honest, I was nervous.",
        "exampleJa": "正直に言うと、緊張してた。"
      }
    ],
    "example": "To be honest, I was nervous.",
    "exampleJa": "正直に言うと、緊張してた。",
    "searchKeywords": "To be honest, ... 正直に言うと 会話"
  },
  {
    "id": "exp_i_wonder_if",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "推量",
    "english": "I wonder if + 文",
    "japanese": "〜かな／〜だろうか",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜かな／〜だろうか",
        "category": "推量"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I wonder if + 文",
        "example": "I wonder if she is okay.",
        "exampleJa": "彼女、大丈夫かな。"
      }
    ],
    "example": "I wonder if she is okay.",
    "exampleJa": "彼女、大丈夫かな。",
    "searchKeywords": "I wonder if + 文 〜かな／〜だろうか 推量"
  },
  {
    "id": "exp_maybe_it_s_because",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "理由",
    "english": "Maybe it's because + 文",
    "japanese": "もしかしたら〜だからかも",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もしかしたら〜だからかも",
        "category": "理由"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Maybe it's because + 文",
        "example": "Maybe it's because I'm tired.",
        "exampleJa": "もしかしたら疲れてるからかも。"
      }
    ],
    "example": "Maybe it's because I'm tired.",
    "exampleJa": "もしかしたら疲れてるからかも。",
    "searchKeywords": "Maybe it's because + 文 もしかしたら〜だからかも 理由"
  },
  {
    "id": "exp_i_don_t_really",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ニュアンス",
    "english": "I don't really + 動詞（原形）",
    "japanese": "あまり〜しない／そこまで〜ではない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "あまり〜しない／そこまで〜ではない",
        "category": "ニュアンス"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I don't really + 動詞（原形）",
        "example": "I don't really watch TV.",
        "exampleJa": "テレビはあまり見ない。"
      }
    ],
    "example": "I don't really watch TV.",
    "exampleJa": "テレビはあまり見ない。",
    "searchKeywords": "I don't really + 動詞（原形） あまり〜しない／そこまで〜ではない ニュアンス"
  },
  {
    "id": "exp_i_kind_of",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ニュアンス",
    "english": "I kind of + 動詞／形容詞",
    "japanese": "ちょっと〜／なんとなく〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょっと〜／なんとなく〜",
        "category": "ニュアンス"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I kind of + 動詞／形容詞",
        "example": "I kind of miss it.",
        "exampleJa": "ちょっと恋しいかも。"
      }
    ],
    "example": "I kind of miss it.",
    "exampleJa": "ちょっと恋しいかも。",
    "searchKeywords": "I kind of + 動詞／形容詞 ちょっと〜／なんとなく〜 ニュアンス"
  },
  {
    "id": "exp_it_feels_like",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "感情",
    "english": "It feels like + 文",
    "japanese": "〜のように感じる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜のように感じる",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "It feels like + 文",
        "example": "It feels like time is going so fast.",
        "exampleJa": "時間がすごく早く過ぎてる気がする。"
      }
    ],
    "example": "It feels like time is going so fast.",
    "exampleJa": "時間がすごく早く過ぎてる気がする。",
    "searchKeywords": "It feels like + 文 〜のように感じる 感情"
  },
  {
    "id": "exp_it_seems_like",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "推量",
    "english": "It seems like + 文",
    "japanese": "〜みたい／〜のように思える",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜みたい／〜のように思える",
        "category": "推量"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "It seems like + 文",
        "example": "It seems like everyone is busy.",
        "exampleJa": "みんな忙しいみたい。"
      }
    ],
    "example": "It seems like everyone is busy.",
    "exampleJa": "みんな忙しいみたい。",
    "searchKeywords": "It seems like + 文 〜みたい／〜のように思える 推量"
  },
  {
    "id": "exp_as_far_as_i_know",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "意見",
    "english": "As far as I know, ...",
    "japanese": "私の知る限りでは",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私の知る限りでは",
        "category": "意見"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "As far as I know, ...",
        "example": "As far as I know, she is doing well.",
        "exampleJa": "私の知る限り、彼女は元気だよ。"
      }
    ],
    "example": "As far as I know, she is doing well.",
    "exampleJa": "私の知る限り、彼女は元気だよ。",
    "searchKeywords": "As far as I know, ... 私の知る限りでは 意見"
  },
  {
    "id": "exp_if_you_ask_me",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "意見",
    "english": "If you ask me, ...",
    "japanese": "私に言わせれば／私としては",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私に言わせれば／私としては",
        "category": "意見"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "If you ask me, ...",
        "example": "If you ask me, it was worth it.",
        "exampleJa": "私としては、やる価値があったと思う。"
      }
    ],
    "example": "If you ask me, it was worth it.",
    "exampleJa": "私としては、やる価値があったと思う。",
    "searchKeywords": "If you ask me, ... 私に言わせれば／私としては 意見"
  },
  {
    "id": "exp_the_thing_is",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "The thing is, ...",
    "japanese": "実は／問題は〜なんだ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "実は／問題は〜なんだ",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "The thing is, ...",
        "example": "The thing is, I do not have much time.",
        "exampleJa": "実は、あまり時間がないんだ。"
      }
    ],
    "example": "The thing is, I do not have much time.",
    "exampleJa": "実は、あまり時間がないんだ。",
    "searchKeywords": "The thing is, ... 実は／問題は〜なんだ 会話"
  },
  {
    "id": "exp_make_sure",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "make sure",
    "japanese": "確認する／必ず〜する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "確認する／必ず〜する",
        "category": "句動詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "make sure",
        "example": "Make sure you bring your passport.",
        "exampleJa": "パスポートを忘れずに持ってきて。"
      }
    ],
    "example": "Make sure you bring your passport.",
    "exampleJa": "パスポートを忘れずに持ってきて。",
    "searchKeywords": "make sure 確認する／必ず〜する 句動詞"
  },
  {
    "id": "exp_figure_out",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "figure out",
    "japanese": "理解する／解決方法を見つける",
    "senses": [
      {
        "pos": "表現",
        "meaning": "理解する／解決方法を見つける",
        "category": "句動詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "figure out",
        "example": "I finally figured it out.",
        "exampleJa": "やっと分かった。"
      }
    ],
    "example": "I finally figured it out.",
    "exampleJa": "やっと分かった。",
    "searchKeywords": "figure out 理解する／解決方法を見つける 句動詞"
  },
  {
    "id": "exp_work_out",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "work out",
    "japanese": "うまくいく／解決する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "うまくいく／解決する",
        "category": "句動詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "work out",
        "example": "I hope everything works out.",
        "exampleJa": "全部うまくいくといいね。"
      }
    ],
    "example": "I hope everything works out.",
    "exampleJa": "全部うまくいくといいね。",
    "searchKeywords": "work out うまくいく／解決する 句動詞"
  },
  {
    "id": "exp_deal_with",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "deal with",
    "japanese": "対処する／相手をする／扱う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "対処する／相手をする／扱う",
        "category": "句動詞"
      },
      {
        "pos": "表現",
        "meaning": "相手をする",
        "example": "I deal with customers every day.",
        "exampleJa": "毎日お客さんの相手をしています。"
      },
      {
        "pos": "表現",
        "meaning": "扱う",
        "example": "This book deals with friendship.",
        "exampleJa": "この本は友情を扱っています。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "deal with",
        "example": "I do not know how to deal with this.",
        "exampleJa": "これにどう対処すればいいか分からない。"
      }
    ],
    "example": "I do not know how to deal with this.",
    "exampleJa": "これにどう対処すればいいか分からない。",
    "searchKeywords": "deal with 〜に対処する 句動詞 対処する／相手をする／扱う"
  },
  {
    "id": "exp_get_along_with",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "get along with",
    "japanese": "〜と仲良くやる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜と仲良くやる",
        "category": "句動詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "get along with",
        "example": "I get along well with her.",
        "exampleJa": "彼女とは仲がいいです。"
      }
    ],
    "example": "I get along well with her.",
    "exampleJa": "彼女とは仲がいいです。",
    "searchKeywords": "get along with 〜と仲良くやる 句動詞"
  },
  {
    "id": "exp_come_up_with",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "come up with",
    "japanese": "〜を思いつく",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を思いつく",
        "category": "句動詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "come up with",
        "example": "I came up with an idea.",
        "exampleJa": "アイデアを思いつきました。"
      }
    ],
    "example": "I came up with an idea.",
    "exampleJa": "アイデアを思いつきました。",
    "searchKeywords": "come up with 〜を思いつく 句動詞"
  },
  {
    "id": "exp_run_out_of",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "句動詞",
    "english": "run out of",
    "japanese": "〜を使い切る／〜がなくなる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を使い切る／〜がなくなる",
        "category": "句動詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "run out of",
        "example": "We ran out of time.",
        "exampleJa": "時間がなくなりました。"
      }
    ],
    "example": "We ran out of time.",
    "exampleJa": "時間がなくなりました。",
    "searchKeywords": "run out of 〜を使い切る／〜がなくなる 句動詞"
  },
  {
    "id": "exp_by_the_way",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "by the way",
    "japanese": "ところで",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ところで",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "by the way",
        "example": "By the way, how is Pumpkin?",
        "exampleJa": "ところで、Pumpkinは元気？"
      }
    ],
    "example": "By the way, how is Pumpkin?",
    "exampleJa": "ところで、Pumpkinは元気？",
    "searchKeywords": "by the way ところで 会話"
  },
  {
    "id": "exp_at_least",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ニュアンス",
    "english": "at least",
    "japanese": "少なくとも／せめて",
    "senses": [
      {
        "pos": "表現",
        "meaning": "少なくとも／せめて",
        "category": "ニュアンス"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "at least",
        "example": "At least we tried.",
        "exampleJa": "少なくともやってみたよ。"
      }
    ],
    "example": "At least we tried.",
    "exampleJa": "少なくともやってみたよ。",
    "searchKeywords": "at least 少なくとも／せめて ニュアンス"
  },
  {
    "id": "exp_out_of_the_blue",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "out of the blue",
    "japanese": "突然／予想外に",
    "senses": [
      {
        "pos": "表現",
        "meaning": "突然／予想外に",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "out of the blue",
        "example": "She called me out of the blue.",
        "exampleJa": "彼女から突然電話がきました。"
      }
    ],
    "example": "She called me out of the blue.",
    "exampleJa": "彼女から突然電話がきました。",
    "searchKeywords": "out of the blue 突然／予想外に 会話"
  },
  {
    "id": "grammar_have_past_participle",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "have + 動詞（過去分詞）",
    "japanese": "〜した／〜したことがある／ずっと〜している",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜した／〜したことがある／ずっと〜している",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "have + 動詞（過去分詞）",
        "example": "I have visited Kyoto twice.",
        "exampleJa": "京都を2回訪れたことがあります。"
      }
    ],
    "example": "I have visited Kyoto twice.",
    "exampleJa": "京都を2回訪れたことがあります。",
    "beginnerTip": "現在完了。経験・完了・継続などを表す。「まだ〜していない」は haven’t ... yet、「〜したことがない」は have never ... など、否定表現を使う。",
    "searchKeywords": "have + 動詞（過去分詞） 〜した／〜したことがある／ずっと〜している 文法"
  },
  {
    "id": "grammar_had_past_participle",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "had + 動詞（過去分詞）",
    "japanese": "〜していた／〜し終わっていた（過去のある時点より前）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜していた／〜し終わっていた（過去のある時点より前）",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "had + 動詞（過去分詞）",
        "example": "I had already eaten when she called.",
        "exampleJa": "彼女から電話が来たとき、私はすでに食べ終わっていました。"
      }
    ],
    "example": "I had already eaten when she called.",
    "exampleJa": "彼女から電話が来たとき、私はすでに食べ終わっていました。",
    "beginnerTip": "過去完了。過去のある時点より前に起きたことを表す。",
    "searchKeywords": "had + 動詞（過去分詞） 〜していた／〜し終わっていた（過去のある時点より前） 文法"
  },
  {
    "id": "exp_even_though",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "even though + 文",
    "japanese": "〜なのに／〜だけど",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜なのに／〜だけど",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "even though + 文",
        "example": "Even though I was tired, I went out.",
        "exampleJa": "疲れていたけど、出かけました。"
      }
    ],
    "example": "Even though I was tired, I went out.",
    "exampleJa": "疲れていたけど、出かけました。",
    "beginnerTip": "実際にそうである事実と対照的なことを述べる。",
    "searchKeywords": "even though + 文 〜なのに／〜だけど 文法"
  },
  {
    "id": "exp_even_if",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "even if + 文",
    "japanese": "たとえ〜でも",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たとえ〜でも",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "even if + 文",
        "example": "Even if it rains, I will go.",
        "exampleJa": "たとえ雨が降っても行きます。"
      }
    ],
    "example": "Even if it rains, I will go.",
    "exampleJa": "たとえ雨が降っても行きます。",
    "beginnerTip": "仮定した条件でも結果は変わらないときに使う。",
    "searchKeywords": "even if + 文 たとえ〜でも 文法"
  },
  {
    "id": "q_what",
    "type": "word",
    "partOfSpeech": [
      "疑問詞"
    ],
    "category": "質問",
    "english": "what",
    "japanese": "何／どんな",
    "senses": [
      {
        "pos": "疑問詞",
        "meaning": "何",
        "category": "質問"
      },
      {
        "pos": "疑問詞",
        "meaning": "どんな〜／何の〜（what + 名詞）",
        "category": "質問",
        "example": "What kind of music do you like?",
        "exampleJa": "どんな音楽が好きですか？"
      },
      {
        "pos": "疑問詞",
        "meaning": "なんて〜だ（感嘆）",
        "category": "感嘆",
        "example": "What a nice day!",
        "exampleJa": "なんて素敵な日でしょう！"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "what",
        "example": "What do you want to eat?",
        "exampleJa": "何が食べたいですか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "what は「何」。what time（何時）、what kind of（どんな種類の）のように、名詞とセットでもよく使う。",
    "searchKeywords": "what 何／どんな 何 どんな〜／何の〜（what + 名詞） なんて〜だ（感嘆）"
  },
  {
    "id": "q_when",
    "type": "word",
    "partOfSpeech": [
      "疑問詞",
      "接続詞"
    ],
    "category": "質問",
    "english": "when",
    "japanese": "いつ／〜するとき",
    "senses": [
      {
        "pos": "疑問詞",
        "meaning": "いつ",
        "category": "質問"
      },
      {
        "pos": "接続詞",
        "meaning": "〜するとき",
        "category": "つなぎ",
        "example": "Call me when you get home.",
        "exampleJa": "家に着いたら電話してね。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "when",
        "example": "When does the movie start?",
        "exampleJa": "映画はいつ始まりますか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "疑問文の when は「いつ」、文をつなぐ when は「〜するとき」。when のあとは、未来のことでも現在形で言います（Call me when you get home.）。",
    "searchKeywords": "when いつ／〜するとき いつ 〜するとき"
  },
  {
    "id": "q_where",
    "type": "word",
    "partOfSpeech": [
      "疑問詞"
    ],
    "category": "質問",
    "english": "where",
    "japanese": "どこ／〜する場所",
    "senses": [
      {
        "pos": "疑問詞",
        "meaning": "どこ（に・で）",
        "category": "質問"
      },
      {
        "pos": "疑問詞",
        "meaning": "〜する場所",
        "category": "つなぎ",
        "example": "This is where I work.",
        "exampleJa": "ここが私の働いている場所です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "where",
        "example": "Where do you live?",
        "exampleJa": "どこに住んでいますか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "Where are you from?（出身はどこ？）のように、前置詞が文末に残る形をよく使う。",
    "searchKeywords": "where どこ／〜する場所 どこ（に・で） 〜する場所"
  },
  {
    "id": "q_who",
    "type": "word",
    "partOfSpeech": [
      "疑問詞"
    ],
    "category": "質問",
    "english": "who",
    "japanese": "誰／〜する人",
    "senses": [
      {
        "pos": "疑問詞",
        "meaning": "誰",
        "category": "質問"
      },
      {
        "pos": "疑問詞",
        "meaning": "〜する人",
        "category": "つなぎ",
        "example": "I know the girl who lives there.",
        "exampleJa": "そこに住んでいる女の子を知っています。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "who",
        "example": "Who is this?",
        "exampleJa": "どちら様ですか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "電話では Who is this?（どちら様ですか？）と相手をたずねられる。",
    "searchKeywords": "who 誰／〜する人 誰 〜する人"
  },
  {
    "id": "q_why",
    "type": "word",
    "partOfSpeech": [
      "疑問詞"
    ],
    "category": "質問",
    "english": "why",
    "japanese": "なぜ／どうして",
    "senses": [
      {
        "pos": "疑問詞",
        "meaning": "なぜ",
        "category": "質問"
      },
      {
        "pos": "疑問詞",
        "meaning": "だから〜（that's why）",
        "category": "つなぎ",
        "example": "That's why I called you.",
        "exampleJa": "だからあなたに電話したんです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "why",
        "example": "Why are you so tired?",
        "exampleJa": "なぜそんなに疲れているのですか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "答えは Because ... で言う。「〜しない？」と誘う Why don't we ...? は別のカードで学ぶ。",
    "searchKeywords": "why なぜ／どうして なぜ だから〜（that's why）"
  },
  {
    "id": "q_how",
    "type": "word",
    "partOfSpeech": [
      "疑問詞"
    ],
    "category": "質問",
    "english": "how",
    "japanese": "どうやって／どう",
    "senses": [
      {
        "pos": "疑問詞",
        "meaning": "どうやって／どのように",
        "category": "質問"
      },
      {
        "pos": "疑問詞",
        "meaning": "調子・様子はどう",
        "category": "質問",
        "example": "How was your day?",
        "exampleJa": "今日はどうでしたか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "how",
        "example": "How do I get there?",
        "exampleJa": "そこへはどうやって行けばいいですか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "How are you?（調子はどう？）のように、状態をたずねるときにも使う。長さ・数・頻度をたずねる形は、How + 形容詞／副詞 のカードで学ぶ。",
    "searchKeywords": "how どうやって／どう どうやって／どのように 調子・様子はどう"
  },
  {
    "id": "exp_how_about",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "提案",
    "english": "How about…?",
    "japanese": "〜はどう？／〜はいかが？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜はどう？（提案）",
        "category": "提案"
      },
      {
        "pos": "表現",
        "meaning": "〜は？（話を相手に返す）",
        "category": "会話",
        "example": "I'm fine. How about you?",
        "exampleJa": "元気だよ。あなたは？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How about…?",
        "example": "How about tomorrow?",
        "exampleJa": "明日はどう？"
      }
    ],
    "example": "How about tomorrow?",
    "exampleJa": "明日はどう？",
    "beginnerTip": "What about…? とほぼ同じ意味で、どちらも使える。How about は提案が中心で、What about は「〜はどうなの？」と話題を出すときにも使う。",
    "searchKeywords": "How about…? 〜はどう？／〜はいかが？ 〜はどう？（提案） 〜は？（話を相手に返す） 提案"
  },
  {
    "id": "exp_how_adj",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "How + 形容詞／副詞…?",
    "japanese": "どのくらい〜？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どのくらい〜？（How long / How often など）",
        "category": "質問"
      },
      {
        "pos": "表現",
        "meaning": "いくつ／いくら（How many / How much）",
        "category": "質問",
        "example": "How many people are coming?",
        "exampleJa": "何人来ますか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "How + 形容詞／副詞…?",
        "example": "How long does it take?",
        "exampleJa": "どのくらいかかりますか？"
      }
    ],
    "example": "How long does it take?",
    "exampleJa": "どのくらいかかりますか？",
    "beginnerTip": "How long（期間）、How often（頻度）、How far（距離）、How many（数）、How much（量・値段）の形がある。数えられるものは many、数えられないものは much 。",
    "searchKeywords": "How + 形容詞／副詞…? どのくらい〜？ どのくらい〜？（How long / How often など） いくつ／いくら（How many / How much） 質問"
  },
  {
    "id": "conj_and",
    "type": "word",
    "partOfSpeech": [
      "接続詞"
    ],
    "category": "つなぎ",
    "english": "and",
    "japanese": "そして／〜と",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "そして／〜と",
        "category": "つなぎ"
      },
      {
        "pos": "接続詞",
        "meaning": "〜しなさい、そうすれば（命令文 + and）",
        "category": "つなぎ",
        "example": "Study hard and you will pass.",
        "exampleJa": "一生懸命勉強すれば、合格します。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "and",
        "example": "I like coffee and tea.",
        "exampleJa": "コーヒーと紅茶が好きです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "A and B のように並べる。3つ以上のときは、A, B, and C の形（A、B、そして C）にする。",
    "searchKeywords": "and そして／〜と そして／〜と 〜しなさい、そうすれば（命令文 + and）"
  },
  {
    "id": "conj_but",
    "type": "word",
    "partOfSpeech": [
      "接続詞"
    ],
    "category": "つなぎ",
    "english": "but",
    "japanese": "しかし／でも",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "しかし／でも",
        "category": "つなぎ"
      },
      {
        "pos": "接続詞",
        "meaning": "あのね（やんわり切り出す）",
        "category": "会話",
        "example": "Sorry, but I can't hear you.",
        "exampleJa": "ごめん、でも聞こえないんだ。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "but",
        "example": "I like it, but it is expensive.",
        "exampleJa": "好きだけど、高いです。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "文のはじめの But も、会話ではよく使う。文末の though（でもね）との違いは、though のカードで学ぶ。",
    "searchKeywords": "but しかし／でも しかし／でも あのね（やんわり切り出す）"
  },
  {
    "id": "conj_because",
    "type": "word",
    "partOfSpeech": [
      "接続詞"
    ],
    "category": "つなぎ",
    "english": "because",
    "japanese": "〜だから／なぜなら",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "〜だから／なぜなら",
        "category": "つなぎ"
      },
      {
        "pos": "接続詞",
        "meaning": "〜のせいで／〜のため（because of + 名詞）",
        "category": "つなぎ",
        "example": "We stayed home because of the rain.",
        "exampleJa": "雨のせいで家にいました。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "because",
        "example": "I was late because I missed the bus.",
        "exampleJa": "バスに乗り遅れたので遅れました。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "because は理由を、so は結果を、あとにつなげます（I missed the bus, so I was late.）。Why? の答えとして、Because だけでも言える。後ろが名詞のときは because of を使う。",
    "searchKeywords": "because 〜だから／なぜなら 〜だから／なぜなら 〜のせいで／〜のため（because of + 名詞）"
  },
  {
    "id": "conj_so",
    "type": "word",
    "partOfSpeech": [
      "接続詞",
      "副詞"
    ],
    "category": "つなぎ",
    "english": "so",
    "japanese": "だから／とても",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "だから／それで",
        "category": "つなぎ"
      },
      {
        "pos": "副詞",
        "meaning": "とても／そんなに",
        "category": "程度",
        "example": "I'm so tired.",
        "exampleJa": "とても疲れた。"
      },
      {
        "pos": "副詞",
        "meaning": "それで（話題を切り替える）",
        "category": "会話",
        "example": "So, how was your day?",
        "exampleJa": "それで、今日はどうだった？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "so",
        "example": "I was tired, so I went to bed early.",
        "exampleJa": "疲れていたので、早く寝ました。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "so は結果をつなげます（理由を先に言うなら because）。会話のはじめの So, ... は「それで」と話を切り出す合図になる。",
    "searchKeywords": "so だから／とても だから／それで とても／そんなに それで（話題を切り替える）"
  },
  {
    "id": "conj_if",
    "type": "word",
    "partOfSpeech": [
      "接続詞"
    ],
    "category": "つなぎ",
    "english": "if",
    "japanese": "もし〜なら／〜かどうか",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "もし〜なら",
        "category": "つなぎ"
      },
      {
        "pos": "接続詞",
        "meaning": "〜かどうか",
        "category": "つなぎ",
        "example": "I don't know if he's coming.",
        "exampleJa": "彼が来るかどうか分かりません。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "if",
        "example": "If it rains, we will stay home.",
        "exampleJa": "雨が降ったら、家にいます。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "if のあとは、未来のことでも現在形で言います（If it rains, ...）。",
    "searchKeywords": "if もし〜なら／〜かどうか もし〜なら 〜かどうか"
  },
  {
    "id": "conj_or",
    "type": "word",
    "partOfSpeech": [
      "接続詞"
    ],
    "category": "つなぎ",
    "english": "or",
    "japanese": "〜か／または／〜とか〜とか",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "〜か／または／〜とか〜とか",
        "category": "つなぎ"
      },
      {
        "pos": "接続詞",
        "meaning": "さもないと（命令文 + or）",
        "category": "つなぎ",
        "example": "Hurry, or we'll be late.",
        "exampleJa": "急いで、さもないと遅れるよ。"
      }
    ],
    "forms": [
      {
        "label": "AかB（選択）",
        "formName": "or",
        "example": "Do you want coffee or tea?",
        "exampleJa": "コーヒーか紅茶、どっちがいい？"
      },
      {
        "label": "AとかBとか（例示）",
        "formName": "or",
        "example": "We could get pizza or tacos or something.",
        "exampleJa": "ピザとかタコスとか、何か食べようよ。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "選択肢から選ぶ「AかB」と、例を挙げる「AとかBとか」の両方に使う。or something は「〜とか何か」という意味。",
    "searchKeywords": "or 〜か／または／〜とか〜とか 〜か／または／〜とか〜とか さもないと（命令文 + or）"
  },
  {
    "id": "adv_then",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "つなぎ",
    "english": "then",
    "japanese": "それから／それなら",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "それから／その後",
        "category": "時間"
      },
      {
        "pos": "副詞",
        "meaning": "それなら",
        "category": "つなぎ",
        "example": "Then let's go together.",
        "exampleJa": "それなら、一緒に行こう。"
      },
      {
        "pos": "副詞",
        "meaning": "その頃",
        "category": "時間",
        "example": "I was young then.",
        "exampleJa": "その頃、私は若かったです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "then",
        "example": "Finish your work, then call me.",
        "exampleJa": "仕事を終えて、それから電話して。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "than（〜より）と綴りが似ているので注意する。会話では Then...?（それで？）と続きを聞くときにも使う。",
    "searchKeywords": "then それから／それなら それから／その後 それなら その頃"
  },
  {
    "id": "conj_while",
    "type": "word",
    "partOfSpeech": [
      "接続詞"
    ],
    "category": "つなぎ",
    "english": "while",
    "japanese": "〜している間／〜だけど",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "〜している間",
        "category": "つなぎ"
      },
      {
        "pos": "接続詞",
        "meaning": "〜な一方で",
        "category": "つなぎ",
        "example": "I like tea, while my friend likes coffee.",
        "exampleJa": "私は紅茶が好きで、友達はコーヒーが好きです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "while",
        "example": "Don't talk on the phone while you are driving.",
        "exampleJa": "運転中に電話で話さないで。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "while のあとには文が続く。名詞が続くときは during を使います（during the meeting）。",
    "searchKeywords": "while 〜している間／〜だけど 〜している間 〜な一方で"
  },
  {
    "id": "conj_until",
    "type": "word",
    "partOfSpeech": [
      "接続詞",
      "前置詞"
    ],
    "category": "時間",
    "english": "until",
    "japanese": "〜まで",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜まで（ずっと）",
        "category": "時間"
      },
      {
        "pos": "接続詞",
        "meaning": "〜するまで",
        "category": "時間",
        "example": "Wait here until I come back.",
        "exampleJa": "戻るまでここで待っていて。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "until",
        "example": "I worked until midnight.",
        "exampleJa": "夜中の12時まで働きました。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "until は「その時までずっと続く」ことに使う。「その時までに済ませる」ときは by を使う。",
    "searchKeywords": "until 〜まで 〜まで（ずっと） 〜するまで"
  },
  {
    "id": "conj_than",
    "type": "word",
    "partOfSpeech": [
      "接続詞",
      "前置詞"
    ],
    "category": "比較",
    "english": "than",
    "japanese": "〜より",
    "senses": [
      {
        "pos": "接続詞",
        "meaning": "〜より（比較）",
        "category": "比較"
      },
      {
        "pos": "前置詞",
        "meaning": "〜以上（more than）",
        "category": "数量",
        "example": "It costs more than ten dollars.",
        "exampleJa": "10ドル以上します。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "than",
        "example": "My phone is newer than yours.",
        "exampleJa": "私のスマホはあなたのより新しいです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "比較級（newer, more important など）のあとに than をつける。then（それから）と綴りが似ているので注意する。",
    "searchKeywords": "than 〜より 〜より（比較） 〜以上（more than）"
  },
  {
    "id": "prep_in",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "場所",
    "english": "in",
    "japanese": "〜の中に／〜で",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜の中に／〜で（場所・月・年）",
        "category": "場所"
      },
      {
        "pos": "前置詞",
        "meaning": "〜後に（これから先の期間）",
        "category": "時間",
        "example": "I'll be back in ten minutes.",
        "exampleJa": "10分後に戻ります。"
      },
      {
        "pos": "前置詞",
        "meaning": "〜語で",
        "category": "手段",
        "example": "Say it in English.",
        "exampleJa": "英語で言って。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "in",
        "example": "The keys are in my bag.",
        "exampleJa": "鍵は私のバッグの中にあります。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "in は広がりのある「中」、on は表面に接している「上」、at は「一点」のイメージ。in・on・at の違いは、3つのカードで見比べる。",
    "searchKeywords": "in 〜の中に／〜で 〜の中に／〜で（場所・月・年） 〜後に（これから先の期間） 〜語で"
  },
  {
    "id": "prep_on",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "場所",
    "english": "on",
    "japanese": "〜の上に／〜に",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜の上に／〜に（接している・曜日・日付）",
        "category": "場所"
      },
      {
        "pos": "前置詞",
        "meaning": "〜中（電話・乗り物）",
        "category": "電話",
        "example": "I'm on the phone.",
        "exampleJa": "電話中です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "on",
        "example": "The keys are on the table.",
        "exampleJa": "鍵はテーブルの上にあります。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "曜日や日付の前は on です（on Monday）。電話・バス・電車にも on を使います（on the phone, on the bus）。",
    "searchKeywords": "on 〜の上に／〜に 〜の上に／〜に（接している・曜日・日付） 〜中（電話・乗り物）"
  },
  {
    "id": "prep_at",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "場所",
    "english": "at",
    "japanese": "〜に／〜で",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜に／〜で（時刻・一点の場所）",
        "category": "場所"
      },
      {
        "pos": "前置詞",
        "meaning": "〜に向かって",
        "category": "方向",
        "example": "Look at the screen.",
        "exampleJa": "画面を見て。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "at",
        "example": "I'll meet you at five.",
        "exampleJa": "5時に会いましょう。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "at は時刻（at five）や、一点としての場所（at home, at work）に使う。",
    "searchKeywords": "at 〜に／〜で 〜に／〜で（時刻・一点の場所） 〜に向かって"
  },
  {
    "id": "prep_with",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "関係",
    "english": "with",
    "japanese": "〜と一緒に／〜を使って",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜と一緒に",
        "category": "関係"
      },
      {
        "pos": "前置詞",
        "meaning": "〜を使って",
        "category": "手段",
        "example": "I wrote it with a pen.",
        "exampleJa": "ペンで書きました。"
      },
      {
        "pos": "前置詞",
        "meaning": "〜つきの／〜を持った",
        "category": "状態",
        "example": "I want a room with a view.",
        "exampleJa": "景色のいい部屋がいいです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "with",
        "example": "Do you want to come with me?",
        "exampleJa": "一緒に来ませんか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "道具には with を使う。「〜と話す」は talk with でも talk to でも言える。",
    "searchKeywords": "with 〜と一緒に／〜を使って 〜と一緒に 〜を使って 〜つきの／〜を持った"
  },
  {
    "id": "prep_for",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "関係",
    "english": "for",
    "japanese": "〜のために／〜の間",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜のために／〜用に",
        "category": "関係"
      },
      {
        "pos": "前置詞",
        "meaning": "〜の間（期間）",
        "category": "時間",
        "example": "I have lived here for three years.",
        "exampleJa": "ここに3年間住んでいます。"
      },
      {
        "pos": "前置詞",
        "meaning": "〜にとって",
        "category": "関係",
        "example": "This is easy for me.",
        "exampleJa": "これは私には簡単です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "for",
        "example": "This gift is for you.",
        "exampleJa": "このプレゼントはあなたへのものです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "for は期間の長さ（for three years）、since は始まりの時点（since 2020）、during は出来事の間（during the meeting）。",
    "searchKeywords": "for 〜のために／〜の間 〜のために／〜用に 〜の間（期間） 〜にとって"
  },
  {
    "id": "prep_to",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "方向",
    "english": "to",
    "japanese": "〜へ／〜まで／〜に",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜へ（方向・目的地）",
        "category": "方向"
      },
      {
        "pos": "前置詞",
        "meaning": "〜まで",
        "category": "時間",
        "example": "I work from nine to five.",
        "exampleJa": "9時から5時まで働いています。"
      },
      {
        "pos": "前置詞",
        "meaning": "〜に（相手）",
        "category": "関係",
        "example": "Can you give it to me?",
        "exampleJa": "それを私にくれますか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "to",
        "example": "I'm going to the station.",
        "exampleJa": "駅へ行くところです。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "to のあとに動詞が来る形（want to go など）は、want to のカードで学ぶ。into（〜の中へ）とは別のカード。",
    "searchKeywords": "to 〜へ／〜まで／〜に 〜へ（方向・目的地） 〜まで 〜に（相手）"
  },
  {
    "id": "prep_from",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "方向",
    "english": "from",
    "japanese": "〜から／〜出身の",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜から（場所・時間の始まり）",
        "category": "方向"
      },
      {
        "pos": "前置詞",
        "meaning": "〜出身の",
        "category": "関係",
        "example": "I'm from Japan.",
        "exampleJa": "日本出身です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "from",
        "example": "This gift is from my friend.",
        "exampleJa": "このプレゼントは友達からです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "Where are you from?（出身はどこ？）は、自己紹介でいちばんよく使う形のひとつ。",
    "searchKeywords": "from 〜から／〜出身の 〜から（場所・時間の始まり） 〜出身の"
  },
  {
    "id": "prep_about",
    "type": "word",
    "partOfSpeech": [
      "前置詞",
      "副詞"
    ],
    "category": "関係",
    "english": "about",
    "japanese": "〜について／約〜",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜について",
        "category": "関係"
      },
      {
        "pos": "副詞",
        "meaning": "約〜／およそ",
        "category": "数量",
        "example": "It takes about ten minutes.",
        "exampleJa": "約10分かかります。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "about",
        "example": "What are you talking about?",
        "exampleJa": "何の話をしているの？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "talk about（〜について話す）、think about（〜について考える）のように、動詞とセットでよく使う。",
    "searchKeywords": "about 〜について／約〜 〜について 約〜／およそ"
  },
  {
    "id": "prep_of",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "関係",
    "english": "of",
    "japanese": "〜の／〜のうちの",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜の（一部・所属）",
        "category": "関係"
      },
      {
        "pos": "前置詞",
        "meaning": "〜のうちの",
        "category": "数量",
        "example": "He is one of my friends.",
        "exampleJa": "彼は私の友達の1人です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "of",
        "example": "Can I have a cup of coffee?",
        "exampleJa": "コーヒーを1杯もらえますか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "a lot of、a cup of、one of のように、数や量を表す言葉のあとによく出る。",
    "searchKeywords": "of 〜の／〜のうちの 〜の（一部・所属） 〜のうちの"
  },
  {
    "id": "prep_by",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "時間",
    "english": "by",
    "japanese": "〜までに／〜で／〜のそばに",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜までに（期限）",
        "category": "時間"
      },
      {
        "pos": "前置詞",
        "meaning": "〜で（手段）",
        "category": "手段",
        "example": "I go to work by train.",
        "exampleJa": "電車で通勤しています。"
      },
      {
        "pos": "前置詞",
        "meaning": "〜のそばに",
        "category": "場所",
        "example": "Sit by me.",
        "exampleJa": "私のそばに座って。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "by",
        "example": "Please call me by five.",
        "exampleJa": "5時までに電話してください。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "by は「その時までに」（期限）、until は「その時までずっと」。",
    "searchKeywords": "by 〜までに／〜で／〜のそばに 〜までに（期限） 〜で（手段） 〜のそばに"
  },
  {
    "id": "exp_can_you",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "依頼",
    "english": "Can you / Could you + 動詞（原形）?",
    "japanese": "〜してくれますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜してくれますか？（依頼）",
        "category": "依頼"
      },
      {
        "pos": "表現",
        "meaning": "〜できますか？",
        "category": "可能",
        "example": "Can you swim?",
        "exampleJa": "泳げますか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Can you + 動詞（原形）?",
        "example": "Can you open the door?",
        "exampleJa": "ドアを開けてくれますか？"
      },
      {
        "label": "丁寧",
        "formName": "Could you + 動詞（原形）?",
        "example": "Could you say that again?",
        "exampleJa": "もう一度言っていただけますか？"
      }
    ],
    "example": "Can you open the door?",
    "exampleJa": "ドアを開けてくれますか？",
    "beginnerTip": "Could you は Can you より丁寧。親しい友達には Can you、初めての相手や頼みにくいときは Could you を使う。",
    "searchKeywords": "Can you / Could you + 動詞（原形）? 〜してくれますか？ 〜してくれますか？（依頼） 〜できますか？ 依頼"
  },
  {
    "id": "exp_would_you_like",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "依頼",
    "english": "Would you like + 名詞／to + 動詞（原形）?",
    "japanese": "〜はいかがですか？／〜しませんか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜はいかがですか？（名詞）",
        "category": "提案"
      },
      {
        "pos": "表現",
        "meaning": "〜しませんか？（to + 動詞（原形））",
        "category": "提案",
        "example": "Would you like to join us?",
        "exampleJa": "ご一緒にいかがですか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Would you like + 名詞?",
        "example": "Would you like some coffee?",
        "exampleJa": "コーヒーはいかがですか？"
      }
    ],
    "example": "Would you like some coffee?",
    "exampleJa": "コーヒーはいかがですか？",
    "beginnerTip": "Do you want ...? より丁寧な言い方。「I'd like ...（〜がほしいです）」に対応する、たずねる形。",
    "searchKeywords": "Would you like + 名詞／to + 動詞（原形）? 〜はいかがですか？／〜しませんか？ 〜はいかがですか？（名詞） 〜しませんか？（to + 動詞（原形）） 依頼"
  },
  {
    "id": "exp_lets",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "提案",
    "english": "Let's + 動詞（原形）",
    "japanese": "〜しよう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しよう（誘い）",
        "category": "提案"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Let's + 動詞（原形）",
        "example": "Let's go.",
        "exampleJa": "行こう。"
      },
      {
        "label": "否定",
        "formName": "Let's not + 動詞（原形）",
        "example": "Let's not argue.",
        "exampleJa": "言い争うのはやめよう。"
      }
    ],
    "example": "Let's go.",
    "exampleJa": "行こう。",
    "beginnerTip": "Let's は Let us の省略形。相手を直接誘う言い方で、Why don't we ...? より、はっきりした提案になる。",
    "searchKeywords": "Let's + 動詞（原形） 〜しよう 〜しよう（誘い） 提案"
  },
  {
    "id": "exp_why_dont_we",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "提案",
    "english": "Why don't we + 動詞（原形）?",
    "japanese": "〜しない？／〜しようよ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しない？（一緒に）",
        "category": "提案"
      },
      {
        "pos": "表現",
        "meaning": "〜したらどう？（Why don't you）",
        "category": "助言",
        "example": "Why don't you ask him?",
        "exampleJa": "彼に聞いてみたら？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Why don't we + 動詞（原形）?",
        "example": "Why don't we eat out tonight?",
        "exampleJa": "今夜は外食しない？"
      }
    ],
    "example": "Why don't we eat out tonight?",
    "exampleJa": "今夜は外食しない？",
    "beginnerTip": "Let's より柔らかく、相手の気持ちを聞く感じの提案。主語を you にすると（Why don't you ...?）、「〜したらどう？」という助言になる。",
    "searchKeywords": "Why don't we + 動詞（原形）? 〜しない？／〜しようよ 〜しない？（一緒に） 〜したらどう？（Why don't you） 提案"
  },
  {
    "id": "exp_do_you_want_me_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "依頼",
    "english": "Do you want me to + 動詞（原形）?",
    "japanese": "〜しましょうか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しましょうか？（申し出）",
        "category": "提案"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Do you want me to + 動詞（原形）?",
        "example": "Do you want me to call you back?",
        "exampleJa": "折り返し電話しましょうか？"
      }
    ],
    "example": "Do you want me to call you back?",
    "exampleJa": "折り返し電話しましょうか？",
    "beginnerTip": "「私が〜しましょうか？」と申し出るときに使う。もっと丁寧に言うなら Would you like me to ...? 。",
    "searchKeywords": "Do you want me to + 動詞（原形）? 〜しましょうか？ 〜しましょうか？（申し出） 依頼"
  },
  {
    "id": "exp_would_you_mind",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "依頼",
    "english": "Would you mind + 動詞（ing形）?",
    "japanese": "〜していただけませんか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜していただけませんか？（丁寧な依頼）",
        "category": "依頼"
      },
      {
        "pos": "表現",
        "meaning": "〜してもよろしいですか？（Would you mind if I ...?）",
        "category": "許可",
        "example": "Would you mind if I sat here?",
        "exampleJa": "ここに座ってもよろしいですか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Would you mind + 動詞（ing形）?",
        "example": "Would you mind opening the window?",
        "exampleJa": "窓を開けていただけませんか？"
      }
    ],
    "example": "Would you mind opening the window?",
    "exampleJa": "窓を開けていただけませんか？",
    "beginnerTip": "mind は「嫌だと思う」なので、「いいですよ」と答えるときは No, not at all. と No を使う。",
    "searchKeywords": "Would you mind + 動詞（ing形）? 〜していただけませんか？ 〜していただけませんか？（丁寧な依頼） 〜してもよろしいですか？（Would you mind if I ...?） 依頼"
  },
  {
    "id": "aux_should",
    "type": "word",
    "partOfSpeech": [
      "助動詞"
    ],
    "category": "助言",
    "english": "should",
    "japanese": "〜したほうがいい／〜はずだ",
    "senses": [
      {
        "pos": "助動詞",
        "meaning": "〜したほうがいい／〜すべき",
        "category": "助言"
      },
      {
        "pos": "助動詞",
        "meaning": "〜はずだ（当然そうなるはず）",
        "category": "推量",
        "example": "It should be fine.",
        "exampleJa": "大丈夫なはずです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "should",
        "example": "You should get some rest.",
        "exampleJa": "少し休んだほうがいいよ。",
        "needsHint": true
      },
      {
        "label": "否定",
        "formName": "shouldn't",
        "example": "You shouldn't worry.",
        "exampleJa": "心配しなくていいよ。",
        "quizExclude": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "助言・義務の強さの目安は、must ＞ had better ＞ should 。should は「〜したほうがいい」という、ふつうの助言。",
    "searchKeywords": "should 〜したほうがいい／〜はずだ 〜したほうがいい／〜すべき 〜はずだ（当然そうなるはず）"
  },
  {
    "id": "aux_must",
    "type": "word",
    "partOfSpeech": [
      "助動詞"
    ],
    "category": "義務",
    "english": "must",
    "japanese": "〜しなければならない／〜に違いない",
    "senses": [
      {
        "pos": "助動詞",
        "meaning": "〜しなければならない（強い義務）",
        "category": "義務"
      },
      {
        "pos": "助動詞",
        "meaning": "〜に違いない（強い推量）",
        "category": "推量",
        "example": "You must be tired.",
        "exampleJa": "疲れているに違いないね。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "must",
        "example": "I must go now.",
        "exampleJa": "もう行かなければ。",
        "needsHint": true
      },
      {
        "label": "否定",
        "formName": "must not",
        "example": "You must not tell anyone.",
        "exampleJa": "誰にも言ってはいけません。",
        "quizExclude": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "must not は「〜してはいけない（禁止）」。have to の否定の don't have to（〜しなくていい）とは意味が違う。会話の「〜しなければ」は、have to のほうがよく使われる。",
    "searchKeywords": "must 〜しなければならない／〜に違いない 〜しなければならない（強い義務） 〜に違いない（強い推量）"
  },
  {
    "id": "aux_might",
    "type": "word",
    "partOfSpeech": [
      "助動詞"
    ],
    "category": "可能性",
    "english": "might",
    "japanese": "〜かもしれない",
    "senses": [
      {
        "pos": "助動詞",
        "meaning": "〜かもしれない",
        "category": "可能性"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "might",
        "example": "I might go tonight.",
        "exampleJa": "今夜行くかもしれない。"
      },
      {
        "label": "否定",
        "formName": "might not",
        "example": "It might not work.",
        "exampleJa": "うまくいかないかもしれない。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "あまり高くない可能性を言う。maybe（もしかすると）は文のはじめに置き、might は動詞の前に置きます（Maybe I will go. / I might go.）。",
    "searchKeywords": "might 〜かもしれない 〜かもしれない"
  },
  {
    "id": "exp_had_better",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "助言",
    "english": "had better + 動詞（原形）",
    "japanese": "〜したほうがいい（しないと困る）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したほうがいい（しないと困る）",
        "category": "助言"
      },
      {
        "pos": "表現",
        "meaning": "そろそろ〜しなきゃ（I'd better）",
        "category": "会話",
        "example": "I'd better get going.",
        "exampleJa": "そろそろ行かなきゃ。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "had better + 動詞（原形）",
        "example": "You'd better go now.",
        "exampleJa": "もう行ったほうがいいよ。"
      },
      {
        "label": "会話形",
        "formName": "better + 動詞（原形）",
        "example": "You better hurry.",
        "exampleJa": "急いだほうがいいよ。"
      }
    ],
    "example": "You'd better go now.",
    "exampleJa": "もう行ったほうがいいよ。",
    "beginnerTip": "should より強く、「しないと困ったことになる」という忠告・警告になる。目上の人には使わないほうが無難。",
    "searchKeywords": "had better + 動詞（原形） 〜したほうがいい（しないと困る） 〜したほうがいい（しないと困る） そろそろ〜しなきゃ（I'd better） 助言",
    "spokenForm": [
      "better"
    ]
  },
  {
    "id": "exp_be_supposed_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "予定",
    "english": "be supposed to + 動詞（原形）",
    "japanese": "〜することになっている",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜することになっている／〜するはず",
        "category": "予定"
      },
      {
        "pos": "表現",
        "meaning": "〜してはいけない（否定）",
        "category": "ルール",
        "example": "You're not supposed to park here.",
        "exampleJa": "ここに駐車してはいけません。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "be supposed to + 動詞（原形）",
        "example": "I'm supposed to call him at five.",
        "exampleJa": "5時に彼に電話することになっています。"
      },
      {
        "label": "過去形",
        "formName": "was / were supposed to + 動詞（原形）",
        "example": "I was supposed to meet her today.",
        "exampleJa": "今日彼女に会うはずでした。"
      }
    ],
    "example": "I'm supposed to call him at five.",
    "exampleJa": "5時に彼に電話することになっています。",
    "beginnerTip": "予定・決まり・期待に使う。実際にはしなかったことを「〜するはずだったのに」と言うときは was supposed to 。",
    "searchKeywords": "be supposed to + 動詞（原形） 〜することになっている 〜することになっている／〜するはず 〜してはいけない（否定） 予定"
  },
  {
    "id": "exp_do_you_think",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "質問",
    "english": "Do you think + 文?",
    "japanese": "〜だと思いますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だと思いますか？",
        "category": "質問"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Do you think + 文?",
        "example": "Do you think it will rain?",
        "exampleJa": "雨が降ると思いますか？"
      }
    ],
    "example": "Do you think it will rain?",
    "exampleJa": "雨が降ると思いますか？",
    "beginnerTip": "I think + 文 の疑問形。Do you think のあとは、ふつうの文の語順のままです（it will rain）。",
    "searchKeywords": "Do you think + 文? 〜だと思いますか？ 〜だと思いますか？ 質問"
  },
  {
    "id": "exp_hold_on",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "hold on",
    "japanese": "ちょっと待って／つかまっていて",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょっと待って",
        "category": "電話"
      },
      {
        "pos": "表現",
        "meaning": "しっかりつかまる",
        "category": "動作",
        "example": "Hold on to the railing.",
        "exampleJa": "手すりにつかまって。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "hold on",
        "example": "Hold on a second.",
        "exampleJa": "ちょっと待って。"
      }
    ],
    "example": "Hold on a second.",
    "exampleJa": "ちょっと待って。",
    "beginnerTip": "電話や会話で「ちょっと待って」と言う定番。wait より口語的で、Hold on a second. / Hold on a minute. の形でもよく使う。",
    "searchKeywords": "hold on ちょっと待って／つかまっていて ちょっと待って しっかりつかまる 電話"
  },
  {
    "id": "exp_call_back",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "call back",
    "japanese": "折り返し電話する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "折り返し電話する",
        "category": "電話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "call back",
        "example": "I'll call you back later.",
        "exampleJa": "あとで折り返します。"
      }
    ],
    "example": "I'll call you back later.",
    "exampleJa": "あとで折り返します。",
    "beginnerTip": "「折り返す」は call + 人 + back の語順。「あとで電話する」は call you later と言う。",
    "searchKeywords": "call back 折り返し電話する 折り返し電話する 電話"
  },
  {
    "id": "exp_hang_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "hang up",
    "japanese": "電話を切る",
    "senses": [
      {
        "pos": "表現",
        "meaning": "電話を切る",
        "category": "電話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "hang up",
        "example": "Please don't hang up.",
        "exampleJa": "切らないでください。"
      },
      {
        "label": "三人称単数現在",
        "formName": "hangs up",
        "example": "She hangs up when she is angry.",
        "exampleJa": "彼女は怒ると電話を切ります。"
      },
      {
        "label": "過去形",
        "formName": "hung up",
        "example": "I hung up by mistake.",
        "exampleJa": "間違えて切ってしまいました。"
      },
      {
        "label": "過去分詞",
        "formName": "hung up",
        "example": "He has hung up already.",
        "exampleJa": "彼はもう電話を切りました。"
      },
      {
        "label": "ing形",
        "formName": "hanging up",
        "example": "I'm hanging up now.",
        "exampleJa": "もう切るね。"
      }
    ],
    "example": "Please don't hang up.",
    "exampleJa": "切らないでください。",
    "beginnerTip": "hang の過去形・過去分詞は hung 。「電話を切る」は hang up、「電話に出る」は answer や pick up 。",
    "searchKeywords": "hang up 電話を切る 電話を切る 電話"
  },
  {
    "id": "exp_speak_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "speak up",
    "japanese": "もっと大きな声で話す／はっきり意見を言う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もっと大きな声で話す",
        "category": "電話"
      },
      {
        "pos": "表現",
        "meaning": "遠慮せず意見を言う",
        "category": "会話",
        "example": "If you disagree, speak up.",
        "exampleJa": "反対なら、遠慮せず言って。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "speak up",
        "example": "Can you speak up, please?",
        "exampleJa": "もう少し大きな声で話してもらえますか？"
      }
    ],
    "example": "Can you speak up, please?",
    "exampleJa": "もう少し大きな声で話してもらえますか？",
    "beginnerTip": "speak up は「声を大きく」。ゆっくり話してほしいときは speak more slowly、はっきり話してほしいときは speak clearly を使う。",
    "searchKeywords": "speak up もっと大きな声で話す／はっきり意見を言う もっと大きな声で話す 遠慮せず意見を言う 電話"
  },
  {
    "id": "exp_break_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "break up",
    "japanese": "電波が途切れる／別れる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "電波が途切れる（You're breaking up.）",
        "category": "電話"
      },
      {
        "pos": "表現",
        "meaning": "別れる",
        "category": "人間関係",
        "example": "They broke up last year.",
        "exampleJa": "彼らは去年別れました。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "break up",
        "example": "The call might break up in the tunnel.",
        "exampleJa": "トンネルの中では電話が途切れるかもしれません。"
      },
      {
        "label": "三人称単数現在",
        "formName": "breaks up",
        "example": "The signal breaks up here.",
        "exampleJa": "ここは電波が途切れます。"
      },
      {
        "label": "過去形",
        "formName": "broke up",
        "example": "The call broke up twice.",
        "exampleJa": "電話が2回途切れました。"
      },
      {
        "label": "過去分詞",
        "formName": "broken up",
        "example": "Your voice has broken up again.",
        "exampleJa": "また声が途切れました。"
      },
      {
        "label": "ing形",
        "formName": "breaking up",
        "example": "You're breaking up.",
        "exampleJa": "声が途切れています。"
      }
    ],
    "example": "The call might break up in the tunnel.",
    "exampleJa": "トンネルの中では電話が途切れるかもしれません。",
    "beginnerTip": "電話で You're breaking up.（声が途切れてるよ）と言える。break の変化は break → broke → broken 。",
    "searchKeywords": "break up 電波が途切れる／別れる 電波が途切れる（You're breaking up.） 別れる 電話"
  },
  {
    "id": "v_answer",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "電話",
    "english": "answer",
    "japanese": "答える／電話に出る",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "答える／応答する",
        "category": "会話"
      },
      {
        "pos": "動詞",
        "meaning": "電話に出る",
        "category": "電話",
        "example": "Please answer the phone.",
        "exampleJa": "電話に出てください。"
      },
      {
        "pos": "名詞",
        "meaning": "答え",
        "category": "会話",
        "example": "Your answer is correct.",
        "exampleJa": "あなたの答えは正しいです。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "answer",
        "example": "Can you answer this question?",
        "exampleJa": "この質問に答えられますか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "answers",
        "example": "She answers every email.",
        "exampleJa": "彼女はすべてのメールに返信します。"
      },
      {
        "label": "過去形",
        "formName": "answered",
        "example": "He answered right away.",
        "exampleJa": "彼はすぐに応答しました。"
      },
      {
        "label": "過去分詞",
        "formName": "answered",
        "example": "I have answered all of them.",
        "exampleJa": "全部に答えました。"
      },
      {
        "label": "ing形",
        "formName": "answering",
        "example": "I'm answering a call.",
        "exampleJa": "電話に出ています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>answer → answered → answered",
    "beginnerTip": "answer のあとには、そのまま名詞が来ます（answer the phone, answer a question）。answer the phone は、pick up the phone とほぼ同じ場面で、電話に出ること。 名詞として使う場合、数えられる単数形なら a / an を付ける。動詞・形容詞などの用法では不要。",
    "searchKeywords": "answer 答える／電話に出る 答える／応答する 電話に出る 答え"
  },
  {
    "id": "v_catch",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "電話",
    "english": "catch",
    "japanese": "つかまえる／聞き取る／（病気に）かかる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "つかまえる／受け止める",
        "category": "基本動詞"
      },
      {
        "pos": "動詞",
        "meaning": "聞き取る",
        "category": "電話",
        "example": "Sorry, I didn't catch that.",
        "exampleJa": "ごめん、聞き取れなかった。"
      },
      {
        "pos": "動詞",
        "meaning": "（風邪などに）かかる",
        "category": "体調",
        "example": "I caught a cold last week.",
        "exampleJa": "先週風邪をひきました。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "catch",
        "example": "Catch the ball!",
        "exampleJa": "ボールをつかまえて！"
      },
      {
        "label": "三人称単数現在",
        "formName": "catches",
        "example": "She catches the bus every morning.",
        "exampleJa": "彼女は毎朝そのバスに乗ります。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "caught",
        "example": "I caught the last train.",
        "exampleJa": "最終電車に間に合いました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "caught",
        "example": "I have never caught a fish.",
        "exampleJa": "魚を釣ったことがありません。"
      },
      {
        "label": "ing形",
        "formName": "catching",
        "example": "I'm catching the 8:30 bus tomorrow.",
        "exampleJa": "明日は8時30分のバスに乗ります。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-B<br>catch → caught → caught",
    "beginnerTip": "I didn't catch that.（聞き取れなかった）は、電話で聞き返すときの定番。hear は音が聞こえること、catch は聞こえた言葉を聞き取ること。聞こえているのに分からないときは catch を使う。",
    "searchKeywords": "catch つかまえる／聞き取る／（病気に）かかる つかまえる／受け止める 聞き取る （風邪などに）かかる"
  },
  {
    "id": "v_repeat",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "電話",
    "english": "repeat",
    "japanese": "繰り返す／もう一度言う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "繰り返す／もう一度言う",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "repeat",
        "example": "Can you repeat that, please?",
        "exampleJa": "もう一度言ってもらえますか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "repeats",
        "example": "She repeats the same story.",
        "exampleJa": "彼女は同じ話を繰り返します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "repeated",
        "example": "I repeated my question.",
        "exampleJa": "質問を繰り返しました。"
      },
      {
        "label": "過去分詞",
        "formName": "repeated",
        "example": "He has repeated himself three times.",
        "exampleJa": "彼は3回も同じことを言いました。"
      },
      {
        "label": "ing形",
        "formName": "repeating",
        "example": "I'm repeating the words after her.",
        "exampleJa": "彼女のあとについて言葉を繰り返しています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>repeat → repeated → repeated",
    "beginnerTip": "Can you repeat that? は聞き返しの定番。Say that again? や Come again? も同じ場面で使える。",
    "searchKeywords": "repeat 繰り返す／もう一度言う 繰り返す／もう一度言う"
  },
  {
    "id": "adv_slowly",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "電話",
    "english": "slowly",
    "japanese": "ゆっくり",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "ゆっくり",
        "category": "電話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "slowly",
        "example": "Please speak slowly.",
        "exampleJa": "ゆっくり話してください。"
      },
      {
        "label": "比較級",
        "formName": "more slowly",
        "example": "Could you speak more slowly?",
        "exampleJa": "もう少しゆっくり話してもらえますか？",
        "quizExclude": true
      }
    ],
    "changeType": "slow + ly",
    "beginnerTip": "slow（遅い）に -ly がついた副詞。-ly は「〜に／〜く」という副詞の目印になることが多い。",
    "searchKeywords": "slowly ゆっくり ゆっくり"
  },
  {
    "id": "adv_clearly",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "電話",
    "english": "clearly",
    "japanese": "はっきり／明らかに",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "はっきりと",
        "category": "電話"
      },
      {
        "pos": "副詞",
        "meaning": "明らかに",
        "category": "確信度",
        "example": "Clearly, he was wrong.",
        "exampleJa": "明らかに、彼が間違っていました。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "clearly",
        "example": "Please speak clearly.",
        "exampleJa": "はっきり話してください。"
      },
      {
        "label": "比較級",
        "formName": "more clearly",
        "example": "I can hear you more clearly now.",
        "exampleJa": "今のほうがはっきり聞こえます。",
        "quizExclude": true
      }
    ],
    "changeType": "clear + ly",
    "beginnerTip": "clear（はっきりした）に -ly がついた副詞。電話では Can you speak more clearly? のように頼める。",
    "searchKeywords": "clearly はっきり／明らかに はっきりと 明らかに"
  },
  {
    "id": "exp_let_me_know",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "Let me know",
    "japanese": "知らせて／教えて",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を知らせて",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Let me know",
        "example": "Let me know if you can come.",
        "exampleJa": "来られるか教えてね。"
      }
    ],
    "example": "Let me know if you can come.",
    "exampleJa": "来られるか教えてね。",
    "beginnerTip": "Let me know + if / when / what ... の形で使う。tell me より気軽な、「分かったら教えてね」という頼み方。",
    "searchKeywords": "Let me know 知らせて／教えて 〜を知らせて 会話"
  },
  {
    "id": "exp_talk_to_you_later",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "Talk to you later",
    "japanese": "また後で（電話・会話の終わり）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "また後で話そう（別れのあいさつ）",
        "category": "電話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Talk to you later",
        "example": "Talk to you later!",
        "exampleJa": "じゃあ、また後で話そう！"
      }
    ],
    "example": "Talk to you later!",
    "exampleJa": "じゃあ、また後で話そう！",
    "beginnerTip": "電話やチャットの終わりのあいさつ。See you later.（また後で）や Catch you later. も近い使い方。",
    "searchKeywords": "Talk to you later また後で（電話・会話の終わり） また後で話そう（別れのあいさつ） 電話"
  },
  {
    "id": "exp_whats_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "会話",
    "english": "What's up? / How's it going?",
    "japanese": "やあ、元気？／調子はどう？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "やあ、元気？（What's up?）",
        "category": "会話"
      },
      {
        "pos": "表現",
        "meaning": "調子はどう？（How's it going?）",
        "category": "会話",
        "example": "How's it going with your new job?",
        "exampleJa": "新しい仕事の調子はどう？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "What's up?",
        "example": "Hey, what's up?",
        "exampleJa": "やあ、元気？"
      },
      {
        "label": "同じ意味",
        "formName": "How's it going?",
        "example": "Hi, how's it going?",
        "exampleJa": "やあ、調子はどう？"
      }
    ],
    "example": "Hey, what's up?",
    "exampleJa": "やあ、元気？",
    "beginnerTip": "友達へのあいさつ。返事は Not much.（特に何も）や Pretty good.（かなりいいよ）など。What's up? は「何かあった？」と聞こえることもある。",
    "searchKeywords": "What's up? / How's it going? やあ、元気？／調子はどう？ やあ、元気？（What's up?） 調子はどう？（How's it going?） 会話"
  },
  {
    "id": "exp_is_this_a_good_time",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "Is this a good time to talk?",
    "japanese": "今、話しても大丈夫？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "今、話しても大丈夫？",
        "category": "電話"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "Is this a good time to talk?",
        "example": "Hi, is this a good time to talk?",
        "exampleJa": "もしもし、今話しても大丈夫？"
      }
    ],
    "example": "Hi, is this a good time to talk?",
    "exampleJa": "もしもし、今話しても大丈夫？",
    "beginnerTip": "電話をかけたときの最初のひとこと。返事は Sure.（いいよ）や Can I call you back?（あとでかけ直してもいい？）など。",
    "searchKeywords": "Is this a good time to talk? 今、話しても大丈夫？ 今、話しても大丈夫？ 電話"
  },
  {
    "id": "exp_this_is",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "This is + 名前",
    "japanese": "（電話で）こちらは〜です",
    "senses": [
      {
        "pos": "表現",
        "meaning": "（電話で）こちらは〜です",
        "category": "電話"
      },
      {
        "pos": "表現",
        "meaning": "〜さんですか？（Is this + 名前?）",
        "category": "電話",
        "example": "Is this Emma?",
        "exampleJa": "エマさんですか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "This is + 名前",
        "example": "Hi, this is Emma.",
        "exampleJa": "もしもし、エマです。"
      }
    ],
    "example": "Hi, this is Emma.",
    "exampleJa": "もしもし、エマです。",
    "beginnerTip": "電話では I'm ではなく This is を使う。相手を確かめるときは Is this ...? や Who is this?（どちら様ですか？）と言う。",
    "searchKeywords": "This is + 名前 （電話で）こちらは〜です （電話で）こちらは〜です 〜さんですか？（Is this + 名前?） 電話"
  },
  {
    "id": "adv_later",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "later",
    "japanese": "あとで／〜後に",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "あとで／もっとあとに",
        "category": "時間"
      },
      {
        "pos": "副詞",
        "meaning": "〜後に（two days later など）",
        "category": "時間",
        "example": "He called me two days later.",
        "exampleJa": "彼は2日後に電話してきました。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "later",
        "example": "See you later.",
        "exampleJa": "またあとで。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "late（遅い）の比較級 later と同じ形ですが、会話では「あとで」の意味でとてもよく使う。after（〜のあとに）は、基準になる言葉が必要。",
    "searchKeywords": "later あとで／〜後に あとで／もっとあとに 〜後に（two days later など）"
  },
  {
    "id": "prep_before",
    "type": "word",
    "partOfSpeech": [
      "前置詞",
      "接続詞",
      "副詞"
    ],
    "category": "時間",
    "english": "before",
    "japanese": "〜の前に／〜する前に／以前に",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜の前に（名詞）",
        "category": "時間"
      },
      {
        "pos": "接続詞",
        "meaning": "〜する前に（文）",
        "category": "時間",
        "example": "Call me before you leave.",
        "exampleJa": "出る前に電話して。"
      },
      {
        "pos": "副詞",
        "meaning": "以前に",
        "category": "時間",
        "example": "Have we met before?",
        "exampleJa": "以前にお会いしましたか？"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "before",
        "example": "Let's talk before lunch.",
        "exampleJa": "昼食の前に話そう。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "名詞の前（before lunch）にも、文の前（before you leave）にも使える。after の反対。",
    "searchKeywords": "before 〜の前に／〜する前に／以前に 〜の前に（名詞） 〜する前に（文） 以前に"
  },
  {
    "id": "prep_after",
    "type": "word",
    "partOfSpeech": [
      "前置詞",
      "接続詞"
    ],
    "category": "時間",
    "english": "after",
    "japanese": "〜のあとに／〜したあとに",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜のあとに（名詞）",
        "category": "時間"
      },
      {
        "pos": "接続詞",
        "meaning": "〜したあとに（文）",
        "category": "時間",
        "example": "Call me after you finish work.",
        "exampleJa": "仕事が終わったら電話して。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "after",
        "example": "Let's eat after the movie.",
        "exampleJa": "映画のあとに食べよう。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "名詞の前（after work）にも、文の前（after you finish）にも使える。later は単独で「あとで」、after は「何かのあと」と基準を言う。",
    "searchKeywords": "after 〜のあとに／〜したあとに 〜のあとに（名詞） 〜したあとに（文）"
  },
  {
    "id": "adv_ago",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "ago",
    "japanese": "〜前に",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "〜前に",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "ago",
        "example": "I met her two years ago.",
        "exampleJa": "2年前に彼女に会いました。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "ago は今を基準に「〜前に」と言うときに使い、過去形の文に置きます（three days ago）。",
    "searchKeywords": "ago 〜前に 〜前に"
  },
  {
    "id": "prep_since",
    "type": "word",
    "partOfSpeech": [
      "前置詞",
      "接続詞"
    ],
    "category": "時間",
    "english": "since",
    "japanese": "〜から（ずっと）／〜なので",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜から（ずっと）",
        "category": "時間"
      },
      {
        "pos": "接続詞",
        "meaning": "〜なので",
        "category": "つなぎ",
        "example": "Since you're here, let's start.",
        "exampleJa": "来たことだし、始めましょう。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "since",
        "example": "I have lived here since 2020.",
        "exampleJa": "2020年からここに住んでいます。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "since は「始まりの時点」、for は「期間の長さ」です（since 2020 / for six years）。どちらも have + 過去分詞の形といっしょによく出る。",
    "searchKeywords": "since 〜から（ずっと）／〜なので 〜から（ずっと） 〜なので"
  },
  {
    "id": "prep_during",
    "type": "word",
    "partOfSpeech": [
      "前置詞"
    ],
    "category": "時間",
    "english": "during",
    "japanese": "〜の間（に）",
    "senses": [
      {
        "pos": "前置詞",
        "meaning": "〜の間（に）",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "during",
        "example": "Please don't talk during the movie.",
        "exampleJa": "映画の間は話さないでください。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "during は「出来事の間」（during the meeting）。期間の長さは for（for two hours）、文が続くときは while を使う。",
    "searchKeywords": "during 〜の間（に） 〜の間（に）"
  },
  {
    "id": "adv_tomorrow",
    "type": "word",
    "partOfSpeech": [
      "副詞",
      "名詞"
    ],
    "category": "時間",
    "english": "tomorrow",
    "japanese": "明日",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "明日（に）",
        "category": "時間"
      },
      {
        "pos": "名詞",
        "meaning": "明日",
        "category": "時間",
        "example": "Tomorrow is Friday.",
        "exampleJa": "明日は金曜日です。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "tomorrow",
        "example": "See you tomorrow.",
        "exampleJa": "また明日。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "tomorrow の前に on や in はつけません（× on tomorrow）。 「明日」の意味では冠詞なし。",
    "searchKeywords": "tomorrow 明日 明日（に） 明日"
  },
  {
    "id": "adv_yesterday",
    "type": "word",
    "partOfSpeech": [
      "副詞",
      "名詞"
    ],
    "category": "時間",
    "english": "yesterday",
    "japanese": "昨日",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "昨日（に）",
        "category": "時間"
      },
      {
        "pos": "名詞",
        "meaning": "昨日",
        "category": "時間",
        "example": "Yesterday was a long day.",
        "exampleJa": "昨日は長い1日でした。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "yesterday",
        "example": "I called you yesterday.",
        "exampleJa": "昨日あなたに電話しました。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "yesterday の前にも前置詞はつけません。過去形の文といっしょに使う。 「昨日」の意味では冠詞なし。",
    "searchKeywords": "yesterday 昨日 昨日（に） 昨日"
  },
  {
    "id": "adv_quickly",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "速さ",
    "english": "quickly",
    "japanese": "すばやく／すぐに",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "すばやく／すぐに",
        "category": "速さ"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "quickly",
        "example": "Please reply quickly.",
        "exampleJa": "すぐに返信してください。"
      },
      {
        "label": "比較級",
        "formName": "more quickly",
        "example": "I can finish more quickly this way.",
        "exampleJa": "このほうが早く終わらせられます。",
        "quizExclude": true
      }
    ],
    "changeType": "quick + ly",
    "beginnerTip": "quick（すばやい）に -ly をつけた副詞。fast とほぼ同じ意味で使える。",
    "searchKeywords": "quickly すばやく／すぐに すばやく／すぐに"
  },
  {
    "id": "exp_last_night",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "時間",
    "english": "last night / next week / this morning",
    "japanese": "昨夜／来週／今朝（前置詞なし）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜に（last + 時を表す言葉）",
        "category": "時間"
      },
      {
        "pos": "表現",
        "meaning": "来〜に（next + 時を表す言葉）",
        "category": "時間",
        "example": "I'll see her next week.",
        "exampleJa": "来週彼女に会います。"
      },
      {
        "pos": "表現",
        "meaning": "今〜に（this + 時を表す言葉）",
        "category": "時間",
        "example": "I'm busy this morning.",
        "exampleJa": "今朝は忙しいです。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "last night / next week / this morning",
        "example": "I called you last night.",
        "exampleJa": "昨夜あなたに電話しました。"
      }
    ],
    "example": "I called you last night.",
    "exampleJa": "昨夜あなたに電話しました。",
    "beginnerTip": "last / next / this + 時を表す言葉 の前には、in や on をつけません。",
    "searchKeywords": "last night / next week / this morning 昨夜／来週／今朝（前置詞なし） 〜に（last + 時を表す言葉） 来〜に（next + 時を表す言葉） 今〜に（this + 時を表す言葉） 時間"
  },
  {
    "id": "v_enjoy",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情",
    "english": "enjoy",
    "japanese": "楽しむ",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "楽しむ",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "enjoy",
        "example": "I enjoy cooking.",
        "exampleJa": "料理を楽しんでいます。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "enjoys",
        "example": "She enjoys long walks.",
        "exampleJa": "彼女は長い散歩を楽しみます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "enjoyed",
        "example": "We enjoyed the trip.",
        "exampleJa": "私たちは旅行を楽しみました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "enjoyed",
        "example": "I have enjoyed talking with you.",
        "exampleJa": "あなたと話せて楽しかったです。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "enjoying",
        "example": "I'm enjoying my coffee.",
        "exampleJa": "コーヒーを楽しんでいます。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>enjoy → enjoyed → enjoyed",
    "beginnerTip": "enjoy のあとに動詞が来るときは、〜ing の形です（enjoy talking。× enjoy to talk）。like（好き）より、実際にやって楽しむ感じ。Enjoy! だけで「楽しんでね」にもなる。",
    "searchKeywords": "enjoy 楽しむ 楽しむ"
  },
  {
    "id": "v_finish",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "finish",
    "japanese": "終える／終わる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "終える",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "finish",
        "example": "Let me finish this first.",
        "exampleJa": "まずこれを終わらせて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "finishes",
        "example": "The movie finishes at nine.",
        "exampleJa": "映画は9時に終わります。"
      },
      {
        "label": "過去形",
        "formName": "finished",
        "example": "I finished my work early.",
        "exampleJa": "仕事を早く終えました。"
      },
      {
        "label": "過去分詞",
        "formName": "finished",
        "example": "Have you finished yet?",
        "exampleJa": "もう終わりましたか？"
      },
      {
        "label": "ing形",
        "formName": "finishing",
        "example": "I'm finishing my homework.",
        "exampleJa": "宿題を終わらせるところです。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>finish → finished → finished",
    "beginnerTip": "finish のあとに動詞が来るときは〜ing の形です（finish eating）。「終わらせる」も「終わる」も finish で言える。",
    "searchKeywords": "finish 終える／終わる 終える"
  },
  {
    "id": "v_agree",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "意見",
    "english": "agree",
    "japanese": "賛成する／同意する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "賛成する",
        "category": "意見"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "agree",
        "example": "I agree with you.",
        "exampleJa": "あなたに賛成です。"
      },
      {
        "label": "三人称単数現在",
        "formName": "agrees",
        "example": "She agrees with me.",
        "exampleJa": "彼女は私に賛成です。"
      },
      {
        "label": "過去形",
        "formName": "agreed",
        "example": "We agreed on a price.",
        "exampleJa": "私たちは値段に合意しました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "agreed",
        "example": "I have agreed to help him.",
        "exampleJa": "彼を手伝うことに同意しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "agreeing",
        "example": "I'm not agreeing to that.",
        "exampleJa": "私はそれには同意しません。"
      }
    ],
    "changeType": "規則変化 (-d)<br>agree → agreed → agreed",
    "beginnerTip": "agree with + 人・意見（〜に賛成）、agree to + 提案（〜に同意する）、agree on + 内容（〜で合意する）を使い分ける。I agree. だけでも言える。",
    "searchKeywords": "agree 賛成する／同意する 賛成する"
  },
  {
    "id": "v_plan",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "予定",
    "english": "plan",
    "japanese": "計画する／予定する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "計画する／予定する",
        "category": "予定"
      },
      {
        "pos": "名詞",
        "meaning": "計画／予定",
        "category": "予定",
        "example": "Do you have any plans this weekend?",
        "exampleJa": "今週末は何か予定がありますか？"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "plan",
        "example": "We plan to leave at six.",
        "exampleJa": "6時に出発する予定です。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "plans",
        "example": "She plans every trip carefully.",
        "exampleJa": "彼女は旅行を丁寧に計画します。"
      },
      {
        "label": "過去形",
        "formName": "planned",
        "example": "I planned a surprise party.",
        "exampleJa": "サプライズパーティーを計画しました。"
      },
      {
        "label": "過去分詞",
        "formName": "planned",
        "example": "We have planned everything.",
        "exampleJa": "すべて計画しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "planning",
        "example": "We're planning a trip next month.",
        "exampleJa": "来月の旅行を計画しています。"
      }
    ],
    "changeType": "n重ね + -ed / -ing<br>plan → planned → planned",
    "beginnerTip": "plan to + 動詞（原形）は「〜するつもり」で、be going to とほぼ同じ意味ですが、考えて準備していることを強調する。名詞の plan（予定）もよく使う。 名詞として使う場合、数えられる単数形なら a / an を付ける。動詞・形容詞などの用法では不要。",
    "searchKeywords": "plan 計画する／予定する 計画する／予定する 計画／予定"
  },
  {
    "id": "v_invite",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "人間関係",
    "english": "invite",
    "japanese": "招待する／誘う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "招待する",
        "category": "人間関係"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "invite",
        "example": "Let's invite him too.",
        "exampleJa": "彼も誘おう。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "invites",
        "example": "She invites us every year.",
        "exampleJa": "彼女は毎年私たちを招待してくれます。"
      },
      {
        "label": "過去形",
        "formName": "invited",
        "example": "They invited me to dinner.",
        "exampleJa": "彼らは私を夕食に招待してくれました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "invited",
        "example": "I have invited ten people.",
        "exampleJa": "10人を招待しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "inviting",
        "example": "We're inviting everyone.",
        "exampleJa": "みんなを招待するところです。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-d)<br>invite → invited → invited",
    "beginnerTip": "invite + 人 + to + 場所・行事（〜に誘う）の形で使う。",
    "searchKeywords": "invite 招待する／誘う 招待する"
  },
  {
    "id": "v_explain",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "会話",
    "english": "explain",
    "japanese": "説明する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "説明する",
        "category": "会話"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "explain",
        "example": "Let me explain.",
        "exampleJa": "説明させて。"
      },
      {
        "label": "三人称単数現在",
        "formName": "explains",
        "example": "He explains things clearly.",
        "exampleJa": "彼は分かりやすく説明します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "explained",
        "example": "I explained the problem.",
        "exampleJa": "問題を説明しました。"
      },
      {
        "label": "過去分詞",
        "formName": "explained",
        "example": "She has explained it twice.",
        "exampleJa": "彼女は2回説明してくれました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "explaining",
        "example": "I'm explaining the rules.",
        "exampleJa": "ルールを説明しているところです。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>explain → explained → explained",
    "beginnerTip": "explain + 内容 + to + 人 の語順です（× explain me）。Can you explain it to me? のように言う。",
    "searchKeywords": "explain 説明する 説明する"
  },
  {
    "id": "v_expect",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "考え",
    "english": "expect",
    "japanese": "予想する／期待する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "予想する／期待する",
        "category": "考え"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "expect",
        "example": "I expect it to rain tomorrow.",
        "exampleJa": "明日は雨が降ると思うよ。"
      },
      {
        "label": "三人称単数現在",
        "formName": "expects",
        "example": "She expects a lot from me.",
        "exampleJa": "彼女は私に多くを期待してるんだ。"
      },
      {
        "label": "過去形",
        "formName": "expected",
        "example": "I expected it to be easier.",
        "exampleJa": "もっと簡単だと思ってたよ。"
      },
      {
        "label": "過去分詞",
        "formName": "expected",
        "example": "I've never expected it to be easy.",
        "exampleJa": "簡単だと思ったことは一度もないよ。"
      },
      {
        "label": "ing形",
        "formName": "expecting",
        "example": "I'm expecting a package today.",
        "exampleJa": "今日、荷物が届く予定なんだ。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>expect → expected → expected",
    "beginnerTip": "「そうなると思っている」という予想や期待を表す。人に対して使うと「〜することを当然だと思う」という強い期待になる場合もある。hope は「そうなってほしい」という願いを表す。",
    "searchKeywords": "expect 予想する／期待する 予想する／期待する"
  },
  {
    "id": "v_worry",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情",
    "english": "worry",
    "japanese": "心配する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "心配する",
        "category": "感情"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "worry",
        "example": "Don't worry.",
        "exampleJa": "心配しないで。"
      },
      {
        "label": "三人称単数現在",
        "formName": "worries",
        "example": "She worries about everything.",
        "exampleJa": "彼女は何でも心配します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "worried",
        "example": "I worried all night.",
        "exampleJa": "一晩中心配しました。"
      },
      {
        "label": "過去分詞",
        "formName": "worried",
        "example": "I have worried about this for days.",
        "exampleJa": "何日もこのことを心配しています。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "worrying",
        "example": "I'm worrying too much.",
        "exampleJa": "心配しすぎています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (y→ied)<br>worry → worried → worried",
    "beginnerTip": "worry about + 名詞（〜を心配する）の形。worried（心配している）は形容詞のカードで、worry は「心配する」という動作。Don't worry about it.（気にしないで）はよく使う。",
    "searchKeywords": "worry 心配する 心配する"
  },
  {
    "id": "v_care",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情",
    "english": "care",
    "japanese": "気にかける／世話をする",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "気にかける／大切に思う",
        "category": "感情"
      },
      {
        "pos": "動詞",
        "meaning": "世話をする（care for）",
        "category": "行動",
        "example": "She cares for her grandmother.",
        "exampleJa": "彼女は祖母の世話をしています。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "care",
        "example": "I really care about you.",
        "exampleJa": "あなたのことを本当に大切に思っています。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "cares",
        "example": "He cares about his health.",
        "exampleJa": "彼は健康を気にしています。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "cared",
        "example": "We cared about the result.",
        "exampleJa": "私たちは結果を気にかけました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "cared",
        "example": "I have always cared about this.",
        "exampleJa": "私はずっとこのことを大切にしてきました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "caring",
        "example": "She is caring for her mother.",
        "exampleJa": "彼女は母親の世話をしています。"
      }
    ],
    "changeType": "規則変化 (-d)<br>care → cared → cared",
    "beginnerTip": "I don't care.（どうでもいい）は、言い方によってはきつく聞こえる。Take care!（またね・気をつけて）は別れのあいさつ。",
    "searchKeywords": "care 気にかける／世話をする 気にかける／大切に思う 世話をする（care for）"
  },
  {
    "id": "v_share",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "share",
    "japanese": "共有する／分け合う",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "共有する",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "share",
        "example": "Can I share this with you?",
        "exampleJa": "これをあなたと分けてもいい？"
      },
      {
        "label": "三人称単数現在",
        "formName": "shares",
        "example": "She shares her notes with everyone.",
        "exampleJa": "彼女はみんなにノートを共有します。"
      },
      {
        "label": "過去形",
        "formName": "shared",
        "example": "We shared a pizza.",
        "exampleJa": "私たちはピザを分け合いました。"
      },
      {
        "label": "過去分詞",
        "formName": "shared",
        "example": "I have shared the photos.",
        "exampleJa": "写真を共有しました。"
      },
      {
        "label": "ing形",
        "formName": "sharing",
        "example": "I'm sharing a room with my friend.",
        "exampleJa": "友達と部屋を共有しています。"
      }
    ],
    "changeType": "規則変化 (-d)<br>share → shared → shared",
    "beginnerTip": "share A with B（AをBと分け合う）の形でよく使う。SNSで「シェアする」と言うときも、同じ share 。",
    "searchKeywords": "share 共有する／分け合う 共有する"
  },
  {
    "id": "v_join",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "join",
    "japanese": "参加する／加わる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "参加する",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "join",
        "example": "Do you want to join us?",
        "exampleJa": "一緒にどうですか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "joins",
        "example": "He joins the call at ten.",
        "exampleJa": "彼は10時に通話に加わります。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "joined",
        "example": "I joined a gym last month.",
        "exampleJa": "先月ジムに入会しました。"
      },
      {
        "label": "過去分詞",
        "formName": "joined",
        "example": "She has joined our team.",
        "exampleJa": "彼女はチームに加わりました。"
      },
      {
        "label": "ing形",
        "formName": "joining",
        "example": "I'm joining the meeting now.",
        "exampleJa": "今、会議に参加します。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>join → joined → joined",
    "beginnerTip": "join のあとには、前置詞なしで名詞が来ます（× join to us）。",
    "searchKeywords": "join 参加する／加わる 参加する"
  },
  {
    "id": "v_borrow",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "borrow",
    "japanese": "借りる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "借りる",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "borrow",
        "example": "Can I borrow your pen?",
        "exampleJa": "ペンを借りてもいい？",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "borrows",
        "example": "He always borrows my charger.",
        "exampleJa": "彼はいつも私の充電器を借ります。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "borrowed",
        "example": "I borrowed a book from her.",
        "exampleJa": "彼女から本を借りました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "borrowed",
        "example": "She has borrowed my car twice.",
        "exampleJa": "彼女は私の車を2回借りました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "borrowing",
        "example": "I'm borrowing his bike today.",
        "exampleJa": "今日は彼の自転車を借りています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>borrow → borrowed → borrowed",
    "beginnerTip": "borrow は「借りる」、lend は「貸す」。Can I borrow ...?（借りてもいい？）と Can you lend me ...?（貸してくれる？）で、動詞が逆になる。",
    "searchKeywords": "borrow 借りる 借りる"
  },
  {
    "id": "v_learn",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "学習",
    "english": "learn",
    "japanese": "学ぶ／覚える",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "学ぶ",
        "category": "学習"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "learn",
        "example": "I want to learn Spanish.",
        "exampleJa": "スペイン語を学びたいです。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "learns",
        "example": "She learns fast.",
        "exampleJa": "彼女は覚えが早いです。"
      },
      {
        "label": "過去形",
        "formName": "learned",
        "example": "I learned a lot today.",
        "exampleJa": "今日はたくさん学びました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "learned",
        "example": "I have learned a few new words.",
        "exampleJa": "新しい単語をいくつか覚えました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "learning",
        "example": "I'm learning to cook.",
        "exampleJa": "料理を習っているところです。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>learn → learned → learned",
    "beginnerTip": "learn は「身につける」、study は「勉強する」という行為、practice は「練習して慣らす」こと。アメリカ英語の過去形は learned 。",
    "searchKeywords": "learn 学ぶ／覚える 学ぶ"
  },
  {
    "id": "v_study",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "学習",
    "english": "study",
    "japanese": "勉強する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "勉強する",
        "category": "学習"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "study",
        "example": "I study English every day.",
        "exampleJa": "毎日英語を勉強しています。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "studies",
        "example": "She studies at night.",
        "exampleJa": "彼女は夜に勉強します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "studied",
        "example": "I studied for two hours.",
        "exampleJa": "2時間勉強しました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "studied",
        "example": "I have studied this before.",
        "exampleJa": "前にこれを勉強したことがあります。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "studying",
        "example": "I'm studying for a test.",
        "exampleJa": "テストの勉強をしています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (y→ied)<br>study → studied → studied",
    "beginnerTip": "study は「勉強する」という行為そのもの。learn は「身につく」という結果に重点がある。",
    "searchKeywords": "study 勉強する 勉強する"
  },
  {
    "id": "v_practice",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "学習",
    "english": "practice",
    "japanese": "練習する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "練習する",
        "category": "学習"
      },
      {
        "pos": "名詞",
        "meaning": "練習",
        "category": "学習",
        "example": "Practice makes perfect.",
        "exampleJa": "習うより慣れよ。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "practice",
        "example": "I practice every morning.",
        "exampleJa": "毎朝練習しています。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "practices",
        "example": "She practices the piano.",
        "exampleJa": "彼女はピアノを練習します。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "practiced",
        "example": "We practiced for hours.",
        "exampleJa": "私たちは何時間も練習しました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "practiced",
        "example": "I have practiced this a lot.",
        "exampleJa": "これをたくさん練習しました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "practicing",
        "example": "I'm practicing my English.",
        "exampleJa": "英語を練習しています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-d)<br>practice → practiced → practiced",
    "beginnerTip": "アメリカ英語では、名詞も動詞も practice と書く。練習して慣らすときに使い、learn（身につける）、study（勉強する）とは少し違う。 「練習」は通常不可算。some practice（練習）。",
    "searchKeywords": "practice 練習する 練習する 練習"
  },
  {
    "id": "v_check",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "check",
    "japanese": "確認する／調べる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "確認する",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "check",
        "example": "Let me check my schedule.",
        "exampleJa": "予定を確認させて。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "checks",
        "example": "He checks his phone often.",
        "exampleJa": "彼はよくスマホを見ます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "checked",
        "example": "I checked the time.",
        "exampleJa": "時間を確認しました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "checked",
        "example": "Have you checked your email?",
        "exampleJa": "メールを確認しましたか？",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "checking",
        "example": "I'm checking the weather.",
        "exampleJa": "天気を調べています。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>check → checked → checked",
    "beginnerTip": "check は「合っているか確かめる」、look for は「探す」、find out は「調べて分かる」。Let me check. は、電話で「確認するね」と言うときの定番。",
    "searchKeywords": "check 確認する／調べる 確認する"
  },
  {
    "id": "v_wish",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "希望",
    "english": "wish",
    "japanese": "願う／〜だったらいいのに",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "願う",
        "category": "希望"
      },
      {
        "pos": "動詞",
        "meaning": "〜だったらいいのに（I wish + 過去形）",
        "category": "希望",
        "example": "I wish I had more time.",
        "exampleJa": "もっと時間があったらいいのに。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "wish",
        "example": "I wish you luck.",
        "exampleJa": "幸運を祈っています。"
      },
      {
        "label": "三人称単数現在",
        "formName": "wishes",
        "example": "She wishes him well.",
        "exampleJa": "彼女は彼の幸せを願っています。"
      },
      {
        "label": "過去形",
        "formName": "wished",
        "example": "I wished for rain.",
        "exampleJa": "雨が降るよう願いました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "wished",
        "example": "We have wished for this for years.",
        "exampleJa": "何年もこれを願ってきました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "wishing",
        "example": "I'm wishing you the best.",
        "exampleJa": "あなたの幸せを祈っています。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>wish → wished → wished",
    "beginnerTip": "hope は「そうなるかもしれないこと」、wish は「実際にはそうではないこと」への願いです（I hope you're okay. / I wish I were there.）。",
    "searchKeywords": "wish 願う／〜だったらいいのに 願う 〜だったらいいのに（I wish + 過去形）"
  },
  {
    "id": "v_play",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "play",
    "japanese": "遊ぶ／（スポーツ・ゲームを）する／演奏する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "遊ぶ／（スポーツ・ゲームを）する",
        "category": "行動"
      },
      {
        "pos": "動詞",
        "meaning": "演奏する",
        "category": "音楽",
        "example": "I play the piano.",
        "exampleJa": "ピアノを弾きます。"
      },
      {
        "pos": "動詞",
        "meaning": "（音楽・動画を）再生する",
        "category": "機器",
        "example": "Play this song.",
        "exampleJa": "この曲をかけて。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "play",
        "example": "Do you want to play a game?",
        "exampleJa": "ゲームをしませんか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "plays",
        "example": "She plays tennis on Sundays.",
        "exampleJa": "彼女は日曜日にテニスをします。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "played",
        "example": "We played outside all day.",
        "exampleJa": "私たちは一日中外で遊びました。"
      },
      {
        "label": "過去分詞",
        "formName": "played",
        "example": "I have played this game before.",
        "exampleJa": "このゲームは前にやったことがあります。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "playing",
        "example": "The kids are playing outside.",
        "exampleJa": "子どもたちは外で遊んでいます。"
      }
    ],
    "changeType": "規則変化 (-ed)<br>play → played → played",
    "beginnerTip": "スポーツやゲームにはつけず（play tennis）、楽器には the をつけます（play the piano）。",
    "searchKeywords": "play 遊ぶ／（スポーツ・ゲームを）する／演奏する 遊ぶ／（スポーツ・ゲームを）する 演奏する （音楽・動画を）再生する"
  },
  {
    "id": "v_write",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "行動",
    "english": "write",
    "japanese": "書く",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "書く",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "write",
        "example": "Please write your name here.",
        "exampleJa": "ここに名前を書いてください。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "writes",
        "example": "He writes every day.",
        "exampleJa": "彼は毎日書きます。"
      },
      {
        "label": "過去形",
        "formName": "wrote",
        "example": "I wrote her a letter.",
        "exampleJa": "彼女に手紙を書きました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "written",
        "example": "I have written the report.",
        "exampleJa": "報告書を書き終えました。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "writing",
        "example": "I'm writing an email.",
        "exampleJa": "メールを書いているところです。",
        "needsHint": true
      }
    ],
    "changeType": "不規則 A-B-C<br>write → wrote → written",
    "beginnerTip": "write → wrote → written と変化する。right（正しい）と発音が同じなので、聞いて覚えるときに注意する。",
    "searchKeywords": "write 書く 書く"
  },
  {
    "id": "v_visit",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "移動",
    "english": "visit",
    "japanese": "訪問する／訪れる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "訪れる／訪問する",
        "category": "移動"
      },
      {
        "pos": "名詞",
        "meaning": "訪問",
        "category": "移動",
        "example": "Thank you for your visit.",
        "exampleJa": "お越しいただきありがとうございます。"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "visit",
        "example": "I want to visit you soon.",
        "exampleJa": "近いうちにあなたに会いに行きたいです。",
        "needsHint": true
      },
      {
        "label": "三人称単数現在",
        "formName": "visits",
        "example": "She visits her parents every month.",
        "exampleJa": "彼女は毎月両親を訪ねます。",
        "needsHint": true
      },
      {
        "label": "過去形",
        "formName": "visited",
        "example": "We visited a museum.",
        "exampleJa": "私たちは美術館を訪れました。",
        "needsHint": true
      },
      {
        "label": "過去分詞",
        "formName": "visited",
        "example": "I have never visited New York.",
        "exampleJa": "ニューヨークを訪れたことがありません。",
        "needsHint": true
      },
      {
        "label": "ing形",
        "formName": "visiting",
        "example": "I'm visiting my friend tomorrow.",
        "exampleJa": "明日友達を訪ねます。",
        "needsHint": true
      }
    ],
    "changeType": "規則変化 (-ed)<br>visit → visited → visited",
    "beginnerTip": "visit のあとには、前置詞なしで場所や人が来ます（× visit to）。come over（遊びに来る）との違いは、visit は訪ねる側から見た言い方。 名詞として使う場合、数えられる単数形なら a / an を付ける。動詞・形容詞などの用法では不要。",
    "searchKeywords": "visit 訪問する／訪れる 訪れる／訪問する 訪問"
  },
  {
    "id": "pron_this",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "指示",
    "english": "this / that",
    "japanese": "これ／あれ",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "これ／あれ（this は近く、that は離れたもの）",
        "category": "指示"
      },
      {
        "pos": "代名詞",
        "meaning": "相づちの that（それは〜だ）",
        "category": "会話",
        "example": "That sounds great.",
        "exampleJa": "それはいいね。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "this / that",
        "example": "This is my phone, and that is yours.",
        "exampleJa": "これは私のスマホで、あれはあなたのです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "this は近いもの、that は少し離れたものを指する。相手の言ったことを受けるときは、That's great.（それはいいね）のように that を使う。",
    "searchKeywords": "this / that これ／あれ これ／あれ（this は近く、that は離れたもの） 相づちの that（それは〜だ）"
  },
  {
    "id": "pron_these",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "指示",
    "english": "these / those",
    "japanese": "これら／あれら",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "これら／あれら（these は近く、those は離れたもの）",
        "category": "指示"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "these / those",
        "example": "These shoes are mine, and those are yours.",
        "exampleJa": "この靴は私ので、あの靴はあなたのです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "this / that の複数形。these は近いもの、those は離れたものを指する。",
    "searchKeywords": "these / those これら／あれら これら／あれら（these は近く、those は離れたもの）"
  },
  {
    "id": "pron_something",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "数量",
    "english": "something / anything / nothing",
    "japanese": "何か／何も",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "何か（something）",
        "category": "数量",
        "example": "I need something to drink.",
        "exampleJa": "何か飲み物が必要です。"
      },
      {
        "pos": "代名詞",
        "meaning": "何か（anything・疑問文と否定文）",
        "category": "数量",
        "example": "Do you need anything?",
        "exampleJa": "何か必要ですか？"
      },
      {
        "pos": "代名詞",
        "meaning": "何も〜ない（nothing）",
        "category": "数量",
        "example": "Nothing happened.",
        "exampleJa": "何も起こりませんでした。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "something / anything / nothing",
        "example": "I want to tell you something.",
        "exampleJa": "あなたに伝えたいことがあります。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "ふつうの文は something、疑問文や否定文は anything、「何もない」は nothing 。Would you like something to drink? のように、すすめるときは疑問文でも something を使う。",
    "searchKeywords": "something / anything / nothing 何か／何も 何か（something） 何か（anything・疑問文と否定文） 何も〜ない（nothing）"
  },
  {
    "id": "pron_someone",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "数量",
    "english": "someone / anyone / no one",
    "japanese": "誰か／誰も〜ない",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "誰か（someone）",
        "category": "数量",
        "example": "Someone is at the door.",
        "exampleJa": "誰かが玄関にいます。"
      },
      {
        "pos": "代名詞",
        "meaning": "誰か（anyone・疑問文と否定文）",
        "category": "数量",
        "example": "Is anyone home?",
        "exampleJa": "誰か家にいますか？"
      },
      {
        "pos": "代名詞",
        "meaning": "誰も〜ない（no one）",
        "category": "数量",
        "example": "No one answered the phone.",
        "exampleJa": "誰も電話に出ませんでした。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "someone / anyone / no one",
        "example": "I need someone to help me.",
        "exampleJa": "手伝ってくれる人が必要です。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "someone と somebody、anyone と anybody は同じ意味。会話では -body の形もよく使う。",
    "searchKeywords": "someone / anyone / no one 誰か／誰も〜ない 誰か（someone） 誰か（anyone・疑問文と否定文） 誰も〜ない（no one）"
  },
  {
    "id": "det_many",
    "type": "word",
    "partOfSpeech": [
      "限定詞"
    ],
    "category": "数量",
    "english": "many / much",
    "japanese": "たくさんの",
    "senses": [
      {
        "pos": "限定詞",
        "meaning": "たくさんの（数えられるもの：many）",
        "category": "数量"
      },
      {
        "pos": "限定詞",
        "meaning": "たくさんの（数えられないもの：much）",
        "category": "数量",
        "example": "I don't eat much meat.",
        "exampleJa": "あまり肉は食べません。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "many / much",
        "example": "I don't have many friends here.",
        "exampleJa": "ここには友達があまりいません。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "数えられるもの（friends, books）は many、数えられないもの（time, water）は much 。ふつうの文では a lot of のほうが自然です（I have a lot of time.）。",
    "searchKeywords": "many / much たくさんの たくさんの（数えられるもの：many） たくさんの（数えられないもの：much）"
  },
  {
    "id": "det_some",
    "type": "word",
    "partOfSpeech": [
      "限定詞"
    ],
    "category": "数量",
    "english": "some / any",
    "japanese": "いくつかの／少しの／少しも",
    "senses": [
      {
        "pos": "限定詞",
        "meaning": "いくつかの／少しの（some）",
        "category": "数量",
        "example": "I have some questions.",
        "exampleJa": "いくつか質問があります。"
      },
      {
        "pos": "限定詞",
        "meaning": "少しも〜ない／何か（any）",
        "category": "数量",
        "example": "I don't have any plans.",
        "exampleJa": "予定は何もありません。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "some / any",
        "example": "Do you have any questions?",
        "exampleJa": "何か質問はありますか？"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "ふつうの文は some、疑問文や否定文は any が基本。Would you like some tea? のように、すすめるときは some を使う。",
    "searchKeywords": "some / any いくつかの／少しの／少しも いくつかの／少しの（some） 少しも〜ない／何か（any）"
  },
  {
    "id": "det_every",
    "type": "word",
    "partOfSpeech": [
      "限定詞"
    ],
    "category": "数量",
    "english": "every / each",
    "japanese": "すべての／毎〜／それぞれ",
    "senses": [
      {
        "pos": "限定詞",
        "meaning": "すべての／毎〜（every）",
        "category": "数量",
        "example": "I call my mom every day.",
        "exampleJa": "毎日母に電話します。"
      },
      {
        "pos": "限定詞",
        "meaning": "それぞれの（each）",
        "category": "数量",
        "example": "Each student has a book.",
        "exampleJa": "生徒はそれぞれ本を1冊持っています。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "every / each",
        "example": "I check my phone every morning.",
        "exampleJa": "毎朝スマホを確認します。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "every は全体をひとまとめにして、each は1つ1つを見るイメージ。どちらも、あとには単数の名詞が来る。",
    "searchKeywords": "every / each すべての／毎〜／それぞれ すべての／毎〜（every） それぞれの（each）"
  },
  {
    "id": "det_both",
    "type": "word",
    "partOfSpeech": [
      "限定詞"
    ],
    "category": "数量",
    "english": "both / all",
    "japanese": "両方／すべて",
    "senses": [
      {
        "pos": "限定詞",
        "meaning": "両方（both）",
        "category": "数量",
        "example": "Both of us were late.",
        "exampleJa": "私たち2人とも遅れました。"
      },
      {
        "pos": "限定詞",
        "meaning": "すべて（all）",
        "category": "数量",
        "example": "All of us were ready.",
        "exampleJa": "私たちはみんな準備できていました。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "both / all",
        "example": "I like both of them.",
        "exampleJa": "どちらも好きです。"
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "both は2つ（2人）、all は3つ（3人）以上に使う。",
    "searchKeywords": "both / all 両方／すべて 両方（both） すべて（all）"
  },
  {
    "id": "det_few",
    "type": "word",
    "partOfSpeech": [
      "限定詞"
    ],
    "category": "数量",
    "english": "a few",
    "japanese": "少しの（数個の）／いくつかの",
    "senses": [
      {
        "pos": "限定詞",
        "meaning": "少しの（数個の）／いくつかの",
        "category": "数量"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "a few",
        "example": "I have a few friends here.",
        "exampleJa": "ここに友達が数人います。",
        "needsHint": true
      }
    ],
    "changeType": "変化なし",
    "beginnerTip": "a few は数えられるもの、a little は数えられないものに使う。a をとって few だけだと、「ほとんどない」という否定的な意味になる。",
    "searchKeywords": "a few 少しの（数個の）／いくつかの 少しの（数個の）／いくつかの"
  },
  {
    "id": "exp_turn_on_off",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常動作",
    "english": "turn on / turn off",
    "japanese": "つける／消す",
    "senses": [
      {
        "pos": "表現",
        "meaning": "（電気・機器を）つける",
        "category": "日常動作"
      },
      {
        "pos": "表現",
        "meaning": "（電気・機器を）消す",
        "category": "日常動作",
        "example": "Turn off the TV.",
        "exampleJa": "テレビを消して。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "turn on / turn off",
        "example": "Turn on the light, please.",
        "exampleJa": "電気をつけてください。"
      }
    ],
    "example": "Turn on the light, please.",
    "exampleJa": "電気をつけてください。",
    "beginnerTip": "turn on は動かす・つける、turn off は止める・消す。活用は turn のカードと同じです（turned on, turning off）。",
    "searchKeywords": "turn on / turn off つける／消す （電気・機器を）つける （電気・機器を）消す 日常動作"
  },
  {
    "id": "exp_wake_up",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常動作",
    "english": "wake up",
    "japanese": "目を覚ます／起こす",
    "senses": [
      {
        "pos": "表現",
        "meaning": "目を覚ます／起きる",
        "category": "日常動作"
      },
      {
        "pos": "表現",
        "meaning": "起こす",
        "category": "日常動作",
        "example": "Please wake me up at six.",
        "exampleJa": "6時に起こしてください。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "wake up",
        "example": "I wake up at seven.",
        "exampleJa": "7時に起きます。"
      },
      {
        "label": "三人称単数現在",
        "formName": "wakes up",
        "example": "He wakes up early.",
        "exampleJa": "彼は早起きです。"
      },
      {
        "label": "過去形",
        "formName": "woke up",
        "example": "I woke up late today.",
        "exampleJa": "今日は遅く起きました。"
      },
      {
        "label": "過去分詞",
        "formName": "woken up",
        "example": "I have woken up early all week.",
        "exampleJa": "今週ずっと早く起きています。"
      },
      {
        "label": "ing形",
        "formName": "waking up",
        "example": "I'm waking up the kids.",
        "exampleJa": "子どもたちを起こしているところです。"
      }
    ],
    "example": "I wake up at seven.",
    "exampleJa": "7時に起きます。",
    "beginnerTip": "wake up は自分が起きること、wake + 人 + up は人を起こすこと。get up（布団やベッドから出る）とは少し違う。wake の変化は wake → woke → woken 。",
    "searchKeywords": "wake up 目を覚ます／起こす 目を覚ます／起きる 起こす 日常動作"
  },
  {
    "id": "exp_slow_down",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "電話",
    "english": "slow down",
    "japanese": "速度を落とす／ゆっくりにする",
    "senses": [
      {
        "pos": "表現",
        "meaning": "速度を落とす",
        "category": "動作"
      },
      {
        "pos": "表現",
        "meaning": "ペースを落とす／落ち着く",
        "category": "会話",
        "example": "You need to slow down and rest.",
        "exampleJa": "ペースを落として休まないと。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "slow down",
        "example": "Can you slow down a little?",
        "exampleJa": "もう少しゆっくり話してもらえますか？"
      },
      {
        "label": "三人称単数現在",
        "formName": "slows down",
        "example": "The train slows down here.",
        "exampleJa": "電車はここで速度を落とします。"
      },
      {
        "label": "過去形",
        "formName": "slowed down",
        "example": "I slowed down at the corner.",
        "exampleJa": "角で速度を落としました。"
      },
      {
        "label": "過去分詞",
        "formName": "slowed down",
        "example": "Things have slowed down lately.",
        "exampleJa": "最近は物事のペースが落ちています。"
      },
      {
        "label": "ing形",
        "formName": "slowing down",
        "example": "The car is slowing down.",
        "exampleJa": "車が速度を落としています。"
      }
    ],
    "example": "Can you slow down a little?",
    "exampleJa": "もう少しゆっくり話してもらえますか？",
    "beginnerTip": "電話で話が速いときは Can you slow down? と言える。speak more slowly とほぼ同じ意味。",
    "searchKeywords": "slow down 速度を落とす／ゆっくりにする 速度を落とす ペースを落とす／落ち着く 電話"
  },
  {
    "id": "exp_come_over",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常動作",
    "english": "come over",
    "japanese": "遊びに来る／立ち寄る",
    "senses": [
      {
        "pos": "表現",
        "meaning": "遊びに来る／家に来る",
        "category": "人間関係"
      },
      {
        "pos": "表現",
        "meaning": "こちらへ来る",
        "category": "動作",
        "example": "Come over here.",
        "exampleJa": "こっちに来て。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "come over",
        "example": "Do you want to come over tonight?",
        "exampleJa": "今夜うちに来ない？"
      }
    ],
    "example": "Do you want to come over tonight?",
    "exampleJa": "今夜うちに来ない？",
    "beginnerTip": "come over は、相手の家などに遊びに行くときの定番。hang out（一緒に過ごす）とセットでよく使う。活用は come のカードと同じです（came over）。",
    "searchKeywords": "come over 遊びに来る／立ち寄る 遊びに来る／家に来る こちらへ来る 日常動作"
  },
  {
    "id": "exp_go_out",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常動作",
    "english": "go out",
    "japanese": "外出する／付き合う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "外出する／出かける",
        "category": "日常動作"
      },
      {
        "pos": "表現",
        "meaning": "付き合う（go out with）",
        "category": "人間関係",
        "example": "They have been going out for two years.",
        "exampleJa": "彼らは2年間付き合っています。"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "go out",
        "example": "Do you want to go out tonight?",
        "exampleJa": "今夜出かけない？"
      }
    ],
    "example": "Do you want to go out tonight?",
    "exampleJa": "今夜出かけない？",
    "beginnerTip": "活用は go のカードと同じです（went out, going out）。「付き合う」の意味では、go out with + 人 の形。",
    "searchKeywords": "go out 外出する／付き合う 外出する／出かける 付き合う（go out with） 日常動作"
  },
  {
    "id": "exp_write_down",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常動作",
    "english": "write down",
    "japanese": "書き留める",
    "senses": [
      {
        "pos": "表現",
        "meaning": "書き留める",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "write down",
        "example": "Let me write that down.",
        "exampleJa": "それを書き留めさせて。"
      }
    ],
    "example": "Let me write that down.",
    "exampleJa": "それを書き留めさせて。",
    "beginnerTip": "電話で番号や住所を聞くときに便利。活用は write のカードと同じです（wrote down, written down）。",
    "searchKeywords": "write down 書き留める 書き留める 日常動作"
  },
  {
    "id": "travel_exp_001",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the check-in counter?",
    "japanese": "チェックインカウンターはどこですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "チェックインカウンターはどこですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the check-in counter?",
    "exampleJa": "チェックインカウンターはどこですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the check-in counter? チェックインカウンターはどこですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_002",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the security checkpoint?",
    "japanese": "保安検査場はどこですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "保安検査場はどこですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the security checkpoint?",
    "exampleJa": "保安検査場はどこですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the security checkpoint? 保安検査場はどこですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_003",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the departure gate?",
    "japanese": "搭乗口はどこですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "搭乗口はどこですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the departure gate?",
    "exampleJa": "搭乗口はどこですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the departure gate? 搭乗口はどこですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_004",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Has boarding started yet?",
    "japanese": "もう搭乗は始まっていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もう搭乗は始まっていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Has boarding started yet?",
    "exampleJa": "もう搭乗は始まっていますか？",
    "beginnerTip": "",
    "searchKeywords": "Has boarding started yet? もう搭乗は始まっていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_005",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "What time does boarding start?",
    "japanese": "搭乗は何時からですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "搭乗は何時からですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "What time does boarding start?",
    "exampleJa": "搭乗は何時からですか？",
    "beginnerTip": "",
    "searchKeywords": "What time does boarding start? 搭乗は何時からですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_006",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is this the right line?",
    "japanese": "この列で合っていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "この列で合っていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this the right line?",
    "exampleJa": "この列で合っていますか？",
    "beginnerTip": "",
    "searchKeywords": "Is this the right line? この列で合っていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_007",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Do I need to take this out?",
    "japanese": "これを取り出す必要がありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これを取り出す必要がありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Do I need to take this out?",
    "exampleJa": "これを取り出す必要がありますか？",
    "beginnerTip": "",
    "searchKeywords": "Do I need to take this out? これを取り出す必要がありますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_008",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Do I need to remove my shoes?",
    "japanese": "靴を脱ぐ必要がありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "靴を脱ぐ必要がありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Do I need to remove my shoes?",
    "exampleJa": "靴を脱ぐ必要がありますか？",
    "beginnerTip": "",
    "searchKeywords": "Do I need to remove my shoes? 靴を脱ぐ必要がありますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_009",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is this allowed in my carry-on?",
    "japanese": "これは機内持ち込みできますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これは機内持ち込みできますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this allowed in my carry-on?",
    "exampleJa": "これは機内持ち込みできますか？",
    "beginnerTip": "",
    "searchKeywords": "Is this allowed in my carry-on? これは機内持ち込みできますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_010",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I'm only bringing a personal item.",
    "japanese": "身の回り品だけ持っていきます",
    "senses": [
      {
        "pos": "表現",
        "meaning": "身の回り品だけ持っていきます",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I'm only bringing a personal item.",
    "exampleJa": "身の回り品だけ持っていきます",
    "beginnerTip": "",
    "searchKeywords": "I'm only bringing a personal item. 身の回り品だけ持っていきます 旅行 香港"
  },
  {
    "id": "travel_exp_011",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I'm here for sightseeing.",
    "japanese": "観光で来ました",
    "senses": [
      {
        "pos": "表現",
        "meaning": "観光で来ました",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I'm here for sightseeing.",
    "exampleJa": "観光で来ました",
    "beginnerTip": "",
    "searchKeywords": "I'm here for sightseeing. 観光で来ました 旅行 香港"
  },
  {
    "id": "travel_exp_012",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I'm leaving tonight.",
    "japanese": "今夜出国します",
    "senses": [
      {
        "pos": "表現",
        "meaning": "今夜出国します",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I'm leaving tonight.",
    "exampleJa": "今夜出国します",
    "beginnerTip": "",
    "searchKeywords": "I'm leaving tonight. 今夜出国します 旅行 香港"
  },
  {
    "id": "travel_exp_013",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I'm not staying overnight.",
    "japanese": "宿泊しません",
    "senses": [
      {
        "pos": "表現",
        "meaning": "宿泊しません",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I'm not staying overnight.",
    "exampleJa": "宿泊しません",
    "beginnerTip": "",
    "searchKeywords": "I'm not staying overnight. 宿泊しません 旅行 香港"
  },
  {
    "id": "travel_exp_014",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I have a return flight tonight.",
    "japanese": "今夜の帰国便を予約しています",
    "senses": [
      {
        "pos": "表現",
        "meaning": "今夜の帰国便を予約しています",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I have a return flight tonight.",
    "exampleJa": "今夜の帰国便を予約しています",
    "beginnerTip": "",
    "searchKeywords": "I have a return flight tonight. 今夜の帰国便を予約しています 旅行 香港"
  },
  {
    "id": "travel_exp_015",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the immigration checkpoint?",
    "japanese": "入国審査場はどこですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "入国審査場はどこですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the immigration checkpoint?",
    "exampleJa": "入国審査場はどこですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the immigration checkpoint? 入国審査場はどこですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_016",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you let me through?",
    "japanese": "通していただけますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "通していただけますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you let me through?",
    "exampleJa": "通していただけますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you let me through? 通していただけますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_017",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you move your bag?",
    "japanese": "バッグを動かしてもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "バッグを動かしてもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you move your bag?",
    "exampleJa": "バッグを動かしてもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you move your bag? バッグを動かしてもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_018",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is this seat taken?",
    "japanese": "この席は空いていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "この席は空いていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this seat taken?",
    "exampleJa": "この席は空いていますか？",
    "beginnerTip": "",
    "searchKeywords": "Is this seat taken? この席は空いていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_019",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could I have some water?",
    "japanese": "お水をいただけますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "お水をいただけますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could I have some water?",
    "exampleJa": "お水をいただけますか？",
    "beginnerTip": "",
    "searchKeywords": "Could I have some water? お水をいただけますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_020",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you turn off the light?",
    "japanese": "明かりを消してもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "明かりを消してもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you turn off the light?",
    "exampleJa": "明かりを消してもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you turn off the light? 明かりを消してもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_021",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you lower your voice?",
    "japanese": "声を小さくしてもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "声を小さくしてもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you lower your voice?",
    "exampleJa": "声を小さくしてもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you lower your voice? 声を小さくしてもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_022",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where can I charge my phone?",
    "japanese": "スマホはどこで充電できますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "スマホはどこで充電できますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where can I charge my phone?",
    "exampleJa": "スマホはどこで充電できますか？",
    "beginnerTip": "",
    "searchKeywords": "Where can I charge my phone? スマホはどこで充電できますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_023",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is there a water refill station nearby?",
    "japanese": "近くに給水所はありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "近くに給水所はありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a water refill station nearby?",
    "exampleJa": "近くに給水所はありますか？",
    "beginnerTip": "",
    "searchKeywords": "Is there a water refill station nearby? 近くに給水所はありますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_024",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is anything open this early?",
    "japanese": "こんな早朝に開いているところはありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "こんな早朝に開いているところはありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is anything open this early?",
    "exampleJa": "こんな早朝に開いているところはありますか？",
    "beginnerTip": "",
    "searchKeywords": "Is anything open this early? こんな早朝に開いているところはありますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_025",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is the airport open all night?",
    "japanese": "空港は24時間開いていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "空港は24時間開いていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is the airport open all night?",
    "exampleJa": "空港は24時間開いていますか？",
    "beginnerTip": "",
    "searchKeywords": "Is the airport open all night? 空港は24時間開いていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_026",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "How do I get to + 場所?",
    "japanese": "〜にはどうやって行きますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜にはどうやって行きますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "How do I get to Hong Kong Disneyland?",
    "exampleJa": "〜にはどうやって行きますか？",
    "beginnerTip": "",
    "searchKeywords": "How do I get to + 場所? 〜にはどうやって行きますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_027",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Does this bus go to + 場所?",
    "japanese": "このバスは〜に行きますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "このバスは〜に行きますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Does this bus go to Hong Kong Disneyland?",
    "exampleJa": "このバスは〜に行きますか？",
    "beginnerTip": "",
    "searchKeywords": "Does this bus go to + 場所? このバスは〜に行きますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_028",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Does this train stop at + 場所?",
    "japanese": "この電車は〜に停まりますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "この電車は〜に停まりますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Does this train stop at Hong Kong Disneyland?",
    "exampleJa": "この電車は〜に停まりますか？",
    "beginnerTip": "",
    "searchKeywords": "Does this train stop at + 場所? この電車は〜に停まりますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_029",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where do I catch the bus?",
    "japanese": "バスはどこから乗れますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "バスはどこから乗れますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where do I catch the bus?",
    "exampleJa": "バスはどこから乗れますか？",
    "beginnerTip": "",
    "searchKeywords": "Where do I catch the bus? バスはどこから乗れますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_030",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Which bus should I take?",
    "japanese": "どのバスに乗ればいいですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どのバスに乗ればいいですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Which bus should I take?",
    "exampleJa": "どのバスに乗ればいいですか？",
    "beginnerTip": "",
    "searchKeywords": "Which bus should I take? どのバスに乗ればいいですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_031",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Which platform should I go to?",
    "japanese": "どのホームに行けばいいですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どのホームに行けばいいですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Which platform should I go to?",
    "exampleJa": "どのホームに行けばいいですか？",
    "beginnerTip": "",
    "searchKeywords": "Which platform should I go to? どのホームに行けばいいですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_032",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Do I need to transfer?",
    "japanese": "乗り換えが必要ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "乗り換えが必要ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Do I need to transfer?",
    "exampleJa": "乗り換えが必要ですか？",
    "beginnerTip": "",
    "searchKeywords": "Do I need to transfer? 乗り換えが必要ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_033",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where do I transfer?",
    "japanese": "どこで乗り換えますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どこで乗り換えますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where do I transfer?",
    "exampleJa": "どこで乗り換えますか？",
    "beginnerTip": "",
    "searchKeywords": "Where do I transfer? どこで乗り換えますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_034",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "How many stops is it?",
    "japanese": "何駅（何停留所）先ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何駅（何停留所）先ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "How many stops is it?",
    "exampleJa": "何駅（何停留所）先ですか？",
    "beginnerTip": "",
    "searchKeywords": "How many stops is it? 何駅（何停留所）先ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_035",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "How long does it take to get there?",
    "japanese": "そこまでどのくらいかかりますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "そこまでどのくらいかかりますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "How long does it take to get there?",
    "exampleJa": "そこまでどのくらいかかりますか？",
    "beginnerTip": "",
    "searchKeywords": "How long does it take to get there? そこまでどのくらいかかりますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_036",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "How much is the fare?",
    "japanese": "運賃はいくらですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "運賃はいくらですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "How much is the fare?",
    "exampleJa": "運賃はいくらですか？",
    "beginnerTip": "",
    "searchKeywords": "How much is the fare? 運賃はいくらですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_037",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Can I pay with a credit card?",
    "japanese": "クレジットカードで払えますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "クレジットカードで払えますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Can I pay with a credit card?",
    "exampleJa": "クレジットカードで払えますか？",
    "beginnerTip": "",
    "searchKeywords": "Can I pay with a credit card? クレジットカードで払えますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_038",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Can I use a contactless card?",
    "japanese": "タッチ決済のカードは使えますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "タッチ決済のカードは使えますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Can I use a contactless card?",
    "exampleJa": "タッチ決済のカードは使えますか？",
    "beginnerTip": "",
    "searchKeywords": "Can I use a contactless card? タッチ決済のカードは使えますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_039",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Do I need to tap in and out?",
    "japanese": "乗るときと降りるときにタッチが必要ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "乗るときと降りるときにタッチが必要ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Do I need to tap in and out?",
    "exampleJa": "乗るときと降りるときにタッチが必要ですか？",
    "beginnerTip": "",
    "searchKeywords": "Do I need to tap in and out? 乗るときと降りるときにタッチが必要ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_040",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is this the last train?",
    "japanese": "これが終電ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これが終電ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this the last train?",
    "exampleJa": "これが終電ですか？",
    "beginnerTip": "",
    "searchKeywords": "Is this the last train? これが終電ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_041",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "What time is the last bus?",
    "japanese": "最終バスは何時ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "最終バスは何時ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "What time is the last bus?",
    "exampleJa": "最終バスは何時ですか？",
    "beginnerTip": "",
    "searchKeywords": "What time is the last bus? 最終バスは何時ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_042",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Am I going the right way?",
    "japanese": "こちらの方向で合っていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "こちらの方向で合っていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Am I going the right way?",
    "exampleJa": "こちらの方向で合っていますか？",
    "beginnerTip": "",
    "searchKeywords": "Am I going the right way? こちらの方向で合っていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_043",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you show me on the map?",
    "japanese": "地図で教えてもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "地図で教えてもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you show me on the map?",
    "exampleJa": "地図で教えてもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you show me on the map? 地図で教えてもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_044",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is it within walking distance?",
    "japanese": "歩いて行ける距離ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "歩いて行ける距離ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is it within walking distance?",
    "exampleJa": "歩いて行ける距離ですか？",
    "beginnerTip": "",
    "searchKeywords": "Is it within walking distance? 歩いて行ける距離ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_045",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the entrance?",
    "japanese": "入口はどこですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "入口はどこですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the entrance?",
    "exampleJa": "入口はどこですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the entrance? 入口はどこですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_046",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the exit?",
    "japanese": "出口はどこですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "出口はどこですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the exit?",
    "exampleJa": "出口はどこですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the exit? 出口はどこですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_047",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is this the line for + アトラクション?",
    "japanese": "これは〜の待機列ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これは〜の待機列ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this the line for this ride?",
    "exampleJa": "これは〜の待機列ですか？",
    "beginnerTip": "",
    "searchKeywords": "Is this the line for + アトラクション? これは〜の待機列ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_048",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "How long is the wait?",
    "japanese": "待ち時間はどのくらいですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "待ち時間はどのくらいですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "How long is the wait?",
    "exampleJa": "待ち時間はどのくらいですか？",
    "beginnerTip": "",
    "searchKeywords": "How long is the wait? 待ち時間はどのくらいですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_049",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is the ride open?",
    "japanese": "アトラクションは運営していますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "アトラクションは運営していますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is the ride open?",
    "exampleJa": "アトラクションは運営していますか？",
    "beginnerTip": "",
    "searchKeywords": "Is the ride open? アトラクションは運営していますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_050",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is the ride temporarily closed?",
    "japanese": "アトラクションは一時休止中ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "アトラクションは一時休止中ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is the ride temporarily closed?",
    "exampleJa": "アトラクションは一時休止中ですか？",
    "beginnerTip": "",
    "searchKeywords": "Is the ride temporarily closed? アトラクションは一時休止中ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_051",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "When will it reopen?",
    "japanese": "いつ再開しますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "いつ再開しますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "When will it reopen?",
    "exampleJa": "いつ再開しますか？",
    "beginnerTip": "",
    "searchKeywords": "When will it reopen? いつ再開しますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_052",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "What time does the show start?",
    "japanese": "ショーは何時からですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ショーは何時からですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "What time does the show start?",
    "exampleJa": "ショーは何時からですか？",
    "beginnerTip": "",
    "searchKeywords": "What time does the show start? ショーは何時からですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_053",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is the show canceled today?",
    "japanese": "今日のショーは中止ですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "今日のショーは中止ですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is the show canceled today?",
    "exampleJa": "今日のショーは中止ですか？",
    "beginnerTip": "",
    "searchKeywords": "Is the show canceled today? 今日のショーは中止ですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_054",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where is the best place to watch?",
    "japanese": "どこで見るのが一番いいですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どこで見るのが一番いいですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where is the best place to watch?",
    "exampleJa": "どこで見るのが一番いいですか？",
    "beginnerTip": "",
    "searchKeywords": "Where is the best place to watch? どこで見るのが一番いいですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_055",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Can we sit here?",
    "japanese": "ここに座ってもいいですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ここに座ってもいいですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Can we sit here?",
    "exampleJa": "ここに座ってもいいですか？",
    "beginnerTip": "",
    "searchKeywords": "Can we sit here? ここに座ってもいいですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_056",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you take a picture of us?",
    "japanese": "私たちの写真を撮ってもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "私たちの写真を撮ってもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you take a picture of us?",
    "exampleJa": "私たちの写真を撮ってもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you take a picture of us? 私たちの写真を撮ってもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_057",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you take one more?",
    "japanese": "もう1枚撮ってもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もう1枚撮ってもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you take one more?",
    "exampleJa": "もう1枚撮ってもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you take one more? もう1枚撮ってもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_058",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you fit the whole castle in the picture?",
    "japanese": "お城全体が入るように撮ってもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "お城全体が入るように撮ってもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you fit the whole castle in the picture?",
    "exampleJa": "お城全体が入るように撮ってもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you fit the whole castle in the picture? お城全体が入るように撮ってもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_059",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Where can I find + キャラクター／商品?",
    "japanese": "〜はどこで会えますか／見つかりますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜はどこで会えますか／見つかりますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Where can I find this souvenir?",
    "exampleJa": "〜はどこで会えますか／見つかりますか？",
    "beginnerTip": "",
    "searchKeywords": "Where can I find + キャラクター／商品? 〜はどこで会えますか／見つかりますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_060",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Can I have it without + 食材?",
    "japanese": "〜抜きにできますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜抜きにできますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Can I have it without raw onions?",
    "exampleJa": "〜抜きにできますか？",
    "beginnerTip": "例：Can I have it without raw onions?（生の玉ねぎ抜きにできますか？）",
    "searchKeywords": "Can I have it without + 食材? 〜抜きにできますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_061",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is this spicy?",
    "japanese": "これは辛いですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これは辛いですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this spicy?",
    "exampleJa": "これは辛いですか？",
    "beginnerTip": "",
    "searchKeywords": "Is this spicy? これは辛いですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_062",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "What's in this?",
    "japanese": "これには何が入っていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これには何が入っていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "What's in this?",
    "exampleJa": "これには何が入っていますか？",
    "beginnerTip": "",
    "searchKeywords": "What's in this? これには何が入っていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_063",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Which one do you recommend?",
    "japanese": "どちらがおすすめですか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どちらがおすすめですか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Which one do you recommend?",
    "exampleJa": "どちらがおすすめですか？",
    "beginnerTip": "",
    "searchKeywords": "Which one do you recommend? どちらがおすすめですか？ 旅行 香港"
  },
  {
    "id": "travel_exp_064",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could I have the bill, please?",
    "japanese": "お会計をお願いします",
    "senses": [
      {
        "pos": "表現",
        "meaning": "お会計をお願いします",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could I have the bill, please?",
    "exampleJa": "お会計をお願いします",
    "beginnerTip": "",
    "searchKeywords": "Could I have the bill, please? お会計をお願いします 旅行 香港"
  },
  {
    "id": "travel_exp_065",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Do you have this in a different size?",
    "japanese": "これの別サイズはありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これの別サイズはありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Do you have this in a different size?",
    "exampleJa": "これの別サイズはありますか？",
    "beginnerTip": "",
    "searchKeywords": "Do you have this in a different size? これの別サイズはありますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_066",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Do you have any more in stock?",
    "japanese": "まだ在庫はありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ在庫はありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Do you have any more in stock?",
    "exampleJa": "まだ在庫はありますか？",
    "beginnerTip": "",
    "searchKeywords": "Do you have any more in stock? まだ在庫はありますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_067",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Can I pay separately?",
    "japanese": "別々に支払えますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "別々に支払えますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Can I pay separately?",
    "exampleJa": "別々に支払えますか？",
    "beginnerTip": "",
    "searchKeywords": "Can I pay separately? 別々に支払えますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_068",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could I get a receipt?",
    "japanese": "レシートをもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "レシートをもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could I get a receipt?",
    "exampleJa": "レシートをもらえますか？",
    "beginnerTip": "",
    "searchKeywords": "Could I get a receipt? レシートをもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_069",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I think I left something behind.",
    "japanese": "忘れ物をしたかもしれません",
    "senses": [
      {
        "pos": "表現",
        "meaning": "忘れ物をしたかもしれません",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I think I left something behind.",
    "exampleJa": "忘れ物をしたかもしれません",
    "beginnerTip": "",
    "searchKeywords": "I think I left something behind. 忘れ物をしたかもしれません 旅行 香港"
  },
  {
    "id": "travel_exp_070",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Has anyone turned in a lost item?",
    "japanese": "落とし物は届いていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "落とし物は届いていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Has anyone turned in a lost item?",
    "exampleJa": "落とし物は届いていますか？",
    "beginnerTip": "",
    "searchKeywords": "Has anyone turned in a lost item? 落とし物は届いていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_071",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Does this have any raw onions in it?",
    "japanese": "これに生の玉ねぎは入っていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これに生の玉ねぎは入っていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Does this have any raw onions in it?",
    "exampleJa": "これに生の玉ねぎは入っていますか？",
    "beginnerTip": "",
    "searchKeywords": "Does this have any raw onions in it? これに生の玉ねぎは入っていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_072",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Can I have it without them?",
    "japanese": "それらを抜いてもらえますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それらを抜いてもらえますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Can I have it without them?",
    "exampleJa": "それらを抜いてもらえますか？",
    "beginnerTip": "直前の raw onions など複数形の名詞を them で受ける。単数形なら食材名を繰り返すと明確。",
    "searchKeywords": "Can I have it without them? それらを抜いてもらえますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_073",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Are the onions raw or cooked?",
    "japanese": "玉ねぎは生ですか？ 火が通っていますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "玉ねぎは生ですか？ 火が通っていますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Are the onions raw or cooked?",
    "exampleJa": "玉ねぎは生ですか？ 火が通っていますか？",
    "beginnerTip": "玉ねぎの加熱状態を確認する表現。青ネギ・長ネギの有無までは確認できません。",
    "searchKeywords": "Are the onions raw or cooked? 玉ねぎは生ですか？ 火が通っていますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_074",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Then that's fine. I'll have it, please.",
    "japanese": "それなら大丈夫です。お願いします。",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それなら大丈夫です。お願いします。",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Then that's fine. I'll have it, please.",
    "exampleJa": "それなら大丈夫です。お願いします。",
    "beginnerTip": "",
    "searchKeywords": "Then that's fine. I'll have it, please. それなら大丈夫です。お願いします。 旅行 香港"
  },
  {
    "id": "travel_exp_075",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Then I'll pass. Thank you.",
    "japanese": "それならやめておきます。ありがとうございます。",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それならやめておきます。ありがとうございます。",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Then I'll pass. Thank you.",
    "exampleJa": "それならやめておきます。ありがとうございます。",
    "beginnerTip": "",
    "searchKeywords": "Then I'll pass. Thank you. それならやめておきます。ありがとうございます。 旅行 香港"
  },
  {
    "id": "travel_exp_076",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "I'll have this one instead, please.",
    "japanese": "じゃあ代わりにこっちをお願いします。",
    "senses": [
      {
        "pos": "表現",
        "meaning": "じゃあ代わりにこっちをお願いします。",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "I'll have this one instead, please.",
    "exampleJa": "じゃあ代わりにこっちをお願いします。",
    "beginnerTip": "",
    "searchKeywords": "I'll have this one instead, please. じゃあ代わりにこっちをお願いします。 旅行 香港"
  },
  {
    "id": "travel_exp_077",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Could you say that again, please?",
    "japanese": "もう一度言っていただけますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もう一度言っていただけますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Could you say that again, please?",
    "exampleJa": "もう一度言っていただけますか？",
    "beginnerTip": "",
    "searchKeywords": "Could you say that again, please? もう一度言っていただけますか？ 旅行 香港"
  },
  {
    "id": "travel_exp_078",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "旅行・香港（日帰り）",
    "english": "Is there a + 場所 + nearby?",
    "japanese": "近くに〜はありますか？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "近くに〜はありますか？",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a restroom nearby?",
    "exampleJa": "近くに〜はありますか？",
    "beginnerTip": "数えられる単数名詞には a / an を使う。例：Is there a restroom nearby? / Is there an ATM nearby?",
    "searchKeywords": "Is there a + 場所 + nearby? 近くに〜はありますか？ 旅行 香港"
  },
  {
    "id": "travel_word_001",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a boarding pass",
    "japanese": "搭乗券",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "搭乗券",
        "category": "旅行"
      }
    ],
    "forms": [
      {
        "label": "単数形",
        "formName": "boarding pass",
        "example": "Can I see your boarding pass?",
        "exampleJa": "搭乗券を見せてもらえますか？"
      },
      {
        "label": "複数形",
        "formName": "boarding passes",
        "example": "Do you have both boarding passes?",
        "exampleJa": "搭乗券は2枚とも持ってる？"
      }
    ],
    "example": "",
    "exampleJa": "",
    "searchKeywords": "a boarding pass 搭乗券 搭乗券",
    "changeType": "複数形は -es"
  },
  {
    "id": "travel_word_002",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a gate",
    "japanese": "搭乗口／ゲート",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "搭乗口／ゲート",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a gate 搭乗口／ゲート 搭乗口／ゲート",
    "changeType": "複数形は -s（gate → gates）"
  },
  {
    "id": "travel_word_003",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a terminal",
    "japanese": "ターミナル",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "ターミナル",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a terminal ターミナル ターミナル",
    "changeType": "複数形は -s（terminal → terminals）"
  },
  {
    "id": "travel_word_004",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a departure",
    "japanese": "出発",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "出発",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a departure 出発 出発",
    "changeType": "複数形は -s（departure → departures）"
  },
  {
    "id": "travel_word_005",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "an arrival",
    "japanese": "到着",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "到着",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "an arrival 到着 到着",
    "changeType": "複数形は -s（arrival → arrivals）"
  },
  {
    "id": "travel_word_006",
    "type": "word",
    "partOfSpeech": [
      "名詞",
      "動詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a delay",
    "japanese": "遅延／遅れる",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "遅延／遅れる",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "名詞では a delay（遅延）、動詞では delay（遅らせる）。",
    "searchKeywords": "a delay 遅延／遅れる 遅延／遅れる",
    "changeType": "複数形は -s（delay → delays）"
  },
  {
    "id": "travel_word_007",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "旅行・空港／交通",
    "english": "canceled",
    "japanese": "中止された／欠航になった",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "中止された／欠航になった",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "形容詞・過去分詞なので a / an は付けない。a canceled flight（欠航した便）のように名詞の前に置ける。",
    "searchKeywords": "canceled 中止された／欠航になった 中止された／欠航になった",
    "changeType": "変化なし"
  },
  {
    "id": "travel_word_008",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a carry-on",
    "japanese": "機内持ち込み手荷物",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "機内持ち込み手荷物",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a carry-on 機内持ち込み手荷物 機内持ち込み手荷物",
    "changeType": "複数形は -s（carry-on → carry-ons）"
  },
  {
    "id": "travel_word_009",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a personal item",
    "japanese": "身の回り品",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "身の回り品",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a personal item 身の回り品 身の回り品",
    "changeType": "複数形は -s（personal item → personal items）"
  },
  {
    "id": "travel_word_010",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "security",
    "japanese": "保安検査／警備／安全",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "保安検査／警備／安全",
        "category": "旅行・空港／交通"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "security",
        "examples": [
          {
            "example": "We need to go through security first.",
            "exampleJa": "まず保安検査を通らないと。"
          },
          {
            "example": "Security is really tight here.",
            "exampleJa": "ここは警備がすごく厳しいね。"
          }
        ]
      }
    ],
    "example": "",
    "exampleJa": "",
    "searchKeywords": "security 保安検査／安全 保安検査／安全",
    "changeType": "変化なし"
  },
  {
    "id": "travel_word_011",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "immigration",
    "japanese": "入国審査／出入国管理",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "入国審査／出入国管理",
        "category": "旅行・空港／交通"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "immigration",
        "examples": [
          {
            "example": "We have to go through immigration.",
            "exampleJa": "入国審査を受けなきゃ。"
          }
        ]
      }
    ],
    "example": "",
    "exampleJa": "",
    "searchKeywords": "immigration 入国審査／出入国管理 入国審査／出入国管理",
    "changeType": "変化なし"
  },
  {
    "id": "travel_word_012",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "customs",
    "japanese": "税関",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "税関",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "税関の意味では customs と複数形の形で使う。go through customs（税関を通る）。a customs とはしません。",
    "searchKeywords": "customs 税関 税関",
    "changeType": "変化なし"
  },
  {
    "id": "travel_word_013",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a fare",
    "japanese": "運賃",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "運賃",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a fare 運賃 運賃",
    "changeType": "複数形は -s（fare → fares）"
  },
  {
    "id": "travel_word_014",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a platform",
    "japanese": "ホーム／乗り場",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "ホーム／乗り場",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a platform ホーム／乗り場 ホーム／乗り場",
    "changeType": "複数形は -s（platform → platforms）"
  },
  {
    "id": "travel_word_015",
    "type": "word",
    "partOfSpeech": [
      "名詞",
      "動詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a transfer",
    "japanese": "乗り換える／乗り換え",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "乗り換える／乗り換え",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "名詞では a transfer（乗り換え）、動詞では transfer（乗り換える）。",
    "searchKeywords": "a transfer 乗り換える／乗り換え 乗り換える／乗り換え",
    "changeType": "複数形は -s（transfer → transfers）"
  },
  {
    "id": "travel_word_016",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a route",
    "japanese": "経路／ルート",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "経路／ルート",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a route 経路／ルート 経路／ルート",
    "changeType": "複数形は -s（route → routes）"
  },
  {
    "id": "travel_word_017",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a queue",
    "japanese": "列／待機列",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "列／待機列",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a queue 列／待機列 列／待機列",
    "changeType": "複数形は -s（queue → queues）"
  },
  {
    "id": "travel_word_018",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "an entrance",
    "japanese": "入口",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "入口",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "an entrance 入口 入口",
    "changeType": "複数形は -s（entrance → entrances）"
  },
  {
    "id": "travel_word_019",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "an exit",
    "japanese": "出口",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "出口",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "an exit 出口 出口",
    "changeType": "複数形は -s（exit → exits）"
  },
  {
    "id": "travel_word_020",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a receipt",
    "japanese": "レシート／領収書",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "レシート／領収書",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "",
    "exampleJa": "",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a receipt レシート／領収書 レシート／領収書",
    "changeType": "複数形は -s（receipt → receipts）"
  },
  {
    "id": "travel_word_021",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a green onion / a scallion",
    "japanese": "青ネギ・小ネギ",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "青ネギ・小ネギ",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Does this have green onions in it?",
    "exampleJa": "これには青ネギが入っていますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。 アメリカ英語では green onion と scallion はほぼ同じ意味。",
    "searchKeywords": "a green onion / a scallion 青ネギ・小ネギ 青ネギ・小ネギ",
    "changeType": "複数形は -s（green onions / scallions）"
  },
  {
    "id": "travel_word_022",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a Japanese long onion",
    "japanese": "長ネギ",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "長ネギ",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is this a Japanese long onion?",
    "exampleJa": "これは長ネギですか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a Japanese long onion 長ネギ 長ネギ",
    "changeType": "複数形は -s（Japanese long onion → Japanese long onions）"
  },
  {
    "id": "travel_word_023",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・空港／交通",
    "english": "a leek",
    "japanese": "西洋ネギ・ポロネギ",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "西洋ネギ・ポロネギ",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there leek in this soup?",
    "exampleJa": "このスープには西洋ネギが入っていますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。 日本の長ネギとは異なる西洋ネギ。",
    "searchKeywords": "a leek 西洋ネギ・ポロネギ 西洋ネギ・ポロネギ",
    "changeType": "複数形は -s（leek → leeks）"
  },
  {
    "id": "travel_word_024",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a restroom",
    "japanese": "トイレ",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "トイレ",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a restroom nearby?",
    "exampleJa": "近くにトイレはありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a restroom トイレ トイレ",
    "changeType": "複数形は -s（restroom → restrooms）"
  },
  {
    "id": "travel_word_025",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a vending machine",
    "japanese": "自動販売機",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "自動販売機",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a vending machine nearby?",
    "exampleJa": "近くに自動販売機はありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a vending machine 自動販売機 自動販売機",
    "changeType": "複数形は -s（vending machine → vending machines）"
  },
  {
    "id": "travel_word_026",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a convenience store",
    "japanese": "コンビニ",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "コンビニ",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a convenience store nearby?",
    "exampleJa": "近くにコンビニはありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a convenience store コンビニ コンビニ",
    "changeType": "複数形は -s（convenience store → convenience stores）"
  },
  {
    "id": "travel_word_027",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a pharmacy",
    "japanese": "薬局",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "薬局",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a pharmacy nearby?",
    "exampleJa": "近くに薬局はありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a pharmacy 薬局 薬局",
    "changeType": "複数形は -ies（pharmacy → pharmacies）"
  },
  {
    "id": "travel_word_028",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "an ATM",
    "japanese": "ATM",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "ATM",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there an ATM nearby?",
    "exampleJa": "近くにATMはありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "an ATM ATM ATM",
    "changeType": "複数形は -s（ATM → ATMs）"
  },
  {
    "id": "travel_word_029",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a charging station",
    "japanese": "充電スポット",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "充電スポット",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a charging station nearby?",
    "exampleJa": "近くに充電スポットはありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a charging station 充電スポット 充電スポット",
    "changeType": "複数形は -s（charging station → charging stations）"
  },
  {
    "id": "travel_word_030",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a water refill station",
    "japanese": "給水所",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "給水所",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a water refill station nearby?",
    "exampleJa": "近くに給水所はありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。 飲料水をボトルに補充できる給水所。",
    "searchKeywords": "a water refill station 給水所 給水所",
    "changeType": "複数形は -s（water refill station → water refill stations）"
  },
  {
    "id": "travel_word_031",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a bus stop",
    "japanese": "バス停",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "バス停",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a bus stop nearby?",
    "exampleJa": "近くにバス停はありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。",
    "searchKeywords": "a bus stop バス停 バス停",
    "changeType": "複数形は -s（bus stop → bus stops）"
  },
  {
    "id": "travel_word_032",
    "type": "word",
    "partOfSpeech": [
      "名詞"
    ],
    "category": "旅行・施設",
    "english": "a station",
    "japanese": "駅",
    "senses": [
      {
        "pos": "名詞",
        "meaning": "駅",
        "category": "旅行"
      }
    ],
    "forms": [],
    "example": "Is there a station nearby?",
    "exampleJa": "近くに駅はありますか？",
    "beginnerTip": "数えられる名詞の単数形なので a / an を付ける。 電車の話題なら station だけで「駅」と通じる。",
    "searchKeywords": "a station 駅 駅",
    "changeType": "複数形は -s（station → stations）"
  },
  {
    "id": "adv_lately",
    "type": "word",
    "partOfSpeech": [
      "副詞"
    ],
    "category": "時間",
    "english": "lately",
    "japanese": "最近／このところ",
    "senses": [
      {
        "pos": "副詞",
        "meaning": "最近／このところ",
        "category": "時間"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "lately",
        "example": "I've been really busy lately.",
        "exampleJa": "このところ、ずっと忙しいです。"
      }
    ],
    "searchKeywords": "lately 最近／このところ 最近／このところ",
    "beginnerTip": "lately は「このところ」という最近から今までの流れを表すことが多い。recently は最近の個別の出来事にも使える。",
    "changeType": "変化なし"
  },
  {
    "id": "adj_huge",
    "type": "word",
    "partOfSpeech": [
      "形容詞"
    ],
    "category": "形容詞",
    "english": "huge",
    "japanese": "ものすごく大きい／巨大な",
    "senses": [
      {
        "pos": "形容詞",
        "meaning": "ものすごく大きい／巨大な",
        "category": "形容詞"
      }
    ],
    "forms": [
      {
        "label": "原級",
        "formName": "huge",
        "example": "This room is huge!",
        "exampleJa": "この部屋、ものすごく広い！"
      },
      {
        "label": "比較級",
        "formName": "huger",
        "example": "This one is even huger.",
        "exampleJa": "こっちはもっと巨大です。",
        "lowFrequency": true
      },
      {
        "label": "最上級",
        "formName": "hugest",
        "example": "This is the hugest one.",
        "exampleJa": "これが最も巨大です。",
        "lowFrequency": true
      }
    ],
    "searchKeywords": "huge ものすごく大きい／巨大な ものすごく大きい／巨大な",
    "beginnerTip": "big よりもずっと大きいことを強調する。比較では much bigger などを使うことも多い。",
    "changeType": "規則比較変化（-r / -st）※比較級・最上級は低頻度"
  },
  {
    "id": "pron_this_these",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "指示語",
    "english": "this / these",
    "japanese": "これ／これら",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "これ／これら",
        "category": "指示語"
      }
    ],
    "forms": [
      {
        "label": "単数",
        "formName": "this",
        "example": "This is my bag.",
        "exampleJa": "これは私のバッグです。"
      },
      {
        "label": "複数",
        "formName": "these",
        "example": "These are my shoes.",
        "exampleJa": "これらは私の靴です。"
      }
    ],
    "searchKeywords": "this / these これ／これら これ／これら",
    "beginnerTip": "this は近くの1つ、these は近くの複数を指す。",
    "changeType": "単数 this → 複数 these"
  },
  {
    "id": "pron_that_those",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "指示語",
    "english": "that / those",
    "japanese": "それ・あれ／それら・あれら",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "それ・あれ／それら・あれら",
        "category": "指示語"
      }
    ],
    "forms": [
      {
        "label": "単数",
        "formName": "that",
        "example": "That is my friend.",
        "exampleJa": "あれは私の友達です。"
      },
      {
        "label": "複数",
        "formName": "those",
        "example": "Those are my books.",
        "exampleJa": "あれらは私の本です。"
      }
    ],
    "searchKeywords": "that / those それ・あれ／それら・あれら それ・あれ／それら・あれら",
    "beginnerTip": "that は離れた1つ、those は離れた複数を指す。",
    "changeType": "単数 that → 複数 those"
  },
  {
    "id": "pron_it",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "代名詞",
    "english": "it",
    "japanese": "それ",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "それ",
        "category": "代名詞"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "it",
        "example": "I bought it yesterday.",
        "exampleJa": "昨日それを買いました。"
      }
    ],
    "searchKeywords": "it それ それ",
    "beginnerTip": "すでに話題に出た物や事柄を指すときによく使う。",
    "changeType": "変化なし"
  },
  {
    "id": "pron_they",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "代名詞",
    "english": "they",
    "japanese": "彼らは／それらは",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "彼らは／それらは",
        "category": "代名詞"
      }
    ],
    "forms": [
      {
        "label": "主語",
        "formName": "they",
        "example": "They are my friends.",
        "exampleJa": "彼らは私の友達です。"
      }
    ],
    "searchKeywords": "they 彼らは／それらは 彼らは／それらは",
    "beginnerTip": "they＝彼らは・それらは（主語）。them＝彼らを・それらを（目的語）。",
    "changeType": "変化なし"
  },
  {
    "id": "pron_them",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "代名詞",
    "english": "them",
    "japanese": "彼らを／それらを",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "彼らを／それらを",
        "category": "代名詞"
      }
    ],
    "forms": [
      {
        "label": "目的語",
        "formName": "them",
        "example": "I know them.",
        "exampleJa": "私は彼らを知っています。"
      }
    ],
    "searchKeywords": "them 彼らを／それらを 彼らを／それらを",
    "beginnerTip": "they は「彼らは」、them は「彼らを・彼らに」。物の複数にも使える。",
    "changeType": "変化なし"
  },
  {
    "id": "pron_their",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "代名詞",
    "english": "their",
    "japanese": "彼らの／それらの",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "彼らの／それらの",
        "category": "代名詞"
      }
    ],
    "forms": [
      {
        "label": "所有",
        "formName": "their",
        "example": "This is their house.",
        "exampleJa": "これは彼らの家です。"
      }
    ],
    "searchKeywords": "their 彼らの／それらの 彼らの／それらの",
    "beginnerTip": "their の後ろには名詞を置く。their house＝彼らの家。",
    "changeType": "変化なし"
  },
  {
    "id": "pron_theirs",
    "type": "word",
    "partOfSpeech": [
      "代名詞"
    ],
    "category": "代名詞",
    "english": "theirs",
    "japanese": "彼らのもの／それらのもの",
    "senses": [
      {
        "pos": "代名詞",
        "meaning": "彼らのもの／それらのもの",
        "category": "代名詞"
      }
    ],
    "forms": [
      {
        "label": "所有代名詞",
        "formName": "theirs",
        "example": "This bag is theirs.",
        "exampleJa": "このバッグは彼らのものです。"
      }
    ],
    "searchKeywords": "theirs 彼らのもの／それらのもの 彼らのもの／それらのもの",
    "beginnerTip": "theirs は「彼らのもの」という意味で、後ろに名詞を置かない。",
    "changeType": "変化なし"
  },
  {
    "id": "contract_theyre",
    "type": "word",
    "partOfSpeech": [
      "短縮形"
    ],
    "category": "短縮形",
    "english": "they're",
    "japanese": "they are の短縮形",
    "senses": [
      {
        "pos": "短縮形",
        "meaning": "they are の短縮形",
        "category": "短縮形"
      }
    ],
    "forms": [
      {
        "label": "短縮形",
        "formName": "they're",
        "example": "They're coming tomorrow.",
        "exampleJa": "彼らは明日来ます。"
      }
    ],
    "searchKeywords": "they're they are の短縮形 they are の短縮形",
    "beginnerTip": "they're＝they are。their（彼らの）、there（そこ）と区別する。",
    "changeType": "変化なし"
  },
  {
    "id": "contract_theres",
    "type": "word",
    "partOfSpeech": [
      "短縮形"
    ],
    "category": "短縮形",
    "english": "there's",
    "japanese": "there is の短縮形",
    "senses": [
      {
        "pos": "短縮形",
        "meaning": "there is の短縮形",
        "category": "短縮形"
      }
    ],
    "forms": [
      {
        "label": "短縮形",
        "formName": "there's",
        "example": "There's a cafe nearby.",
        "exampleJa": "近くにカフェがあります。"
      }
    ],
    "searchKeywords": "there's there is の短縮形 there is の短縮形",
    "beginnerTip": "there's＝there is。場所の there（そこ）とは役割が違う。",
    "changeType": "変化なし"
  },
  {
    "id": "exp_put_away",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常会話",
    "english": "put away",
    "japanese": "片付ける",
    "senses": [
      {
        "pos": "表現",
        "meaning": "片付ける",
        "category": "日常会話"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "put away",
        "example": "I have put it away.",
        "exampleJa": "それを片付けました。"
      }
    ],
    "example": "I have put it away.",
    "exampleJa": "それを片付けました。",
    "searchKeywords": "put away 片付ける"
  },
  {
    "id": "exp_be_into",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常会話",
    "english": "be into ...",
    "japanese": "〜にハマっている／興味がある",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜にハマっている／興味がある",
        "category": "日常会話"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "be into ...",
        "example": "I'm really into this game.",
        "exampleJa": "このゲームにすごくハマっています。"
      }
    ],
    "example": "I'm really into this game.",
    "exampleJa": "このゲームにすごくハマっています。",
    "searchKeywords": "be into ... 〜にハマっている／興味がある"
  },
  {
    "id": "exp_there_is_are",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常会話",
    "english": "There is / There are",
    "japanese": "〜がある／いる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜がある／いる",
        "category": "日常会話"
      }
    ],
    "forms": [
      {
        "label": "基本用法",
        "formName": "There is / There are",
        "example": "There is a cafe nearby.",
        "exampleJa": "近くにカフェがあります。"
      }
    ],
    "example": "There is a cafe nearby.",
    "exampleJa": "近くにカフェがあります。",
    "searchKeywords": "There is / There are 〜がある／いる"
  },
  {
    "id": "exp_keep_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "keep + 動詞(ing)",
    "japanese": "〜し続ける",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜し続ける",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "keep + 動詞(ing)",
        "example": "Keep trying.",
        "exampleJa": "あきらめずに続けて。"
      }
    ],
    "searchKeywords": "keep + 動詞(ing) 〜し続ける"
  },
  {
    "id": "exp_give_a_call",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "give + 人 + a call",
    "japanese": "人に電話する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "人に電話する",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "give + 人 + a call",
        "example": "Give me a call tonight.",
        "exampleJa": "今夜電話して。"
      }
    ],
    "searchKeywords": "give + 人 + a call 人に電話する"
  },
  {
    "id": "exp_stop_ing",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "stop + 動詞(ing)",
    "japanese": "〜するのをやめる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するのをやめる",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "stop + 動詞(ing)",
        "example": "I stopped smoking.",
        "exampleJa": "タバコを吸うのをやめた。"
      }
    ],
    "searchKeywords": "stop + 動詞(ing) 〜するのをやめる"
  },
  {
    "id": "exp_stop_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "stop to + 動詞(原形)",
    "japanese": "〜するために立ち止まる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するために立ち止まる",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "stop to + 動詞(原形)",
        "example": "I stopped to eat.",
        "exampleJa": "食事をするために立ち止まった。"
      }
    ],
    "searchKeywords": "stop to + 動詞(原形) 〜するために立ち止まる"
  },
  {
    "id": "exp_let_know",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "let + 人 + know",
    "japanese": "人に知らせる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "人に知らせる",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "let + 人 + know",
        "example": "Let me know when you get home.",
        "exampleJa": "家に着いたら教えてね。"
      }
    ],
    "searchKeywords": "let + 人 + know 人に知らせる"
  },
  {
    "id": "exp_show_around",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "show + 人 + around",
    "japanese": "人を案内する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "人を案内する",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "show + 人 + around",
        "example": "I'll show you around.",
        "exampleJa": "案内するよ。"
      }
    ],
    "searchKeywords": "show + 人 + around 人を案内する"
  },
  {
    "id": "exp_turn_off",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "turn off",
    "japanese": "電源・明かりを消す",
    "senses": [
      {
        "pos": "表現",
        "meaning": "電源・明かりを消す",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "turn off",
        "example": "I turned off the lights.",
        "exampleJa": "電気を消しました。"
      }
    ],
    "searchKeywords": "turn off 電源・明かりを消す"
  },
  {
    "id": "exp_lose_track_of_time",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "lose track of time",
    "japanese": "時間を忘れる／時間の感覚を失う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "時間を忘れる／時間の感覚を失う",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "lose track of time",
        "example": "I lost track of time.",
        "exampleJa": "時間を忘れていた。"
      }
    ],
    "searchKeywords": "lose track of time 時間を忘れる／時間の感覚を失う"
  },
  {
    "id": "exp_believe_in_person",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "believe in + 人",
    "japanese": "人の能力や可能性を信じる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "人の能力や可能性を信じる",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "believe in + 人",
        "example": "I believe in you.",
        "exampleJa": "あなたならできると信じているよ。"
      }
    ],
    "searchKeywords": "believe in + 人 人の能力や可能性を信じる"
  },
  {
    "id": "exp_i_guess",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "表現",
    "english": "I guess ...",
    "japanese": "〜だと思う／〜かな",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だと思う／〜かな",
        "category": "表現"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I guess ...",
        "example": "I guess she's busy.",
        "exampleJa": "彼女は忙しいんじゃないかな。"
      }
    ],
    "searchKeywords": "I guess ... 〜だと思う／〜かな"
  },
  {
    "id": "exp_grammar_be_ing_0a5c1c44eb",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "be動詞 + 動詞(ing)",
    "japanese": "〜している／〜していた",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜している／〜していた",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "現在進行形",
        "formName": "be動詞(現在形) + 動詞(ing)",
        "example": "I'm studying English.",
        "exampleJa": "英語を勉強しています。"
      },
      {
        "label": "過去進行形",
        "formName": "be動詞(過去形) + 動詞(ing)",
        "example": "I was studying English.",
        "exampleJa": "英語を勉強していました。"
      },
      {
        "label": "助動詞",
        "formName": "助動詞 + be + 動詞(ing)",
        "example": "She will be studying.",
        "exampleJa": "彼女は勉強しているでしょう。",
        "examples": [
          {
            "example": "She will be studying.",
            "exampleJa": "彼女は勉強しているでしょう。"
          },
          {
            "example": "She might be studying.",
            "exampleJa": "彼女は勉強しているかもしれません。"
          }
        ]
      }
    ],
    "searchKeywords": "be動詞 + 動詞(ing) 〜している／〜していた",
    "beginnerTip": "進行形は、ある時点で動作が進行中であることを表す。be動詞を現在形・過去形にすると時制が変わり、助動詞を付けると予測・可能性などの意味が加わる。"
  },
  {
    "id": "exp_grammar_be_162efc81d3",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "be動詞 + 動詞(過去分詞)",
    "japanese": "〜される／〜された",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜される／〜された",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "現在の受動態",
        "formName": "be動詞(現在形) + 動詞(過去分詞)",
        "example": "This language is spoken in many countries.",
        "exampleJa": "この言語は多くの国で話されています。"
      },
      {
        "label": "過去の受動態",
        "formName": "be動詞(過去形) + 動詞(過去分詞)",
        "example": "This picture was taken yesterday.",
        "exampleJa": "この写真は昨日撮られました。"
      },
      {
        "label": "助動詞",
        "formName": "助動詞 + be + 動詞(過去分詞)",
        "example": "This will be fixed tomorrow.",
        "exampleJa": "これは明日修理されます。",
        "examples": [
          {
            "example": "This will be fixed tomorrow.",
            "exampleJa": "これは明日修理されます。"
          },
          {
            "example": "This might be fixed tomorrow.",
            "exampleJa": "これは明日修理されるかもしれません。"
          },
          {
            "example": "This must be fixed.",
            "exampleJa": "これは修理されなければなりません。"
          }
        ]
      }
    ],
    "searchKeywords": "be動詞 + 動詞(過去分詞) 〜される／〜された",
    "beginnerTip": "受動態は「〜される」という受け手側からの表現。be動詞を現在形・過去形にすると時制が変わり、助動詞を付けると可能性・義務・予測などの意味が加わる。"
  },
  {
    "id": "exp_grammar_than_321cc2c48d",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "形容詞(比較級) + than 〜",
    "japanese": "〜より…だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜より…だ",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "形容詞(比較級) + than 〜",
        "example": "This bag is smaller than mine.",
        "exampleJa": "このバッグは私のより小さいです。",
        "examples": [
          {
            "example": "This bag is smaller than mine.",
            "exampleJa": "このバッグは私のより小さいです。"
          },
          {
            "example": "This is more expensive than I thought.",
            "exampleJa": "これは思ったより高いです。"
          },
          {
            "example": "This one is better than that one.",
            "exampleJa": "これはあれより良いです。"
          }
        ]
      }
    ],
    "searchKeywords": "形容詞(比較級) + than 〜 〜より…だ",
    "beginnerTip": "比較級は2つのものを比べるときに使う。than の後ろには比較する相手や基準を置く。"
  },
  {
    "id": "exp_grammar_the_5786be93bb",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "the + 形容詞(最上級)",
    "japanese": "最も〜だ／一番〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "最も〜だ／一番〜だ",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "the + 形容詞(最上級)",
        "example": "This is the cheapest one.",
        "exampleJa": "これが一番安いです。",
        "examples": [
          {
            "example": "This is the cheapest one.",
            "exampleJa": "これが一番安いです。"
          },
          {
            "example": "This is the most beautiful place I've ever seen.",
            "exampleJa": "ここは今まで見た中で一番美しい場所です。"
          },
          {
            "example": "This is the best day of my life!",
            "exampleJa": "人生で最高の日だ！"
          }
        ]
      }
    ],
    "searchKeywords": "the + 形容詞(最上級) 最も〜だ／一番〜だ",
    "beginnerTip": "最上級は、3つ以上のものや、ある範囲の中で「最も〜」と表すときに使う。通常は形容詞の最上級の前に the を付ける。"
  },
  {
    "id": "exp_grammar_as_as_0b89d9723b",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "as + 形容詞・副詞 + as 〜",
    "japanese": "〜と同じくらい…だ（肯定文）/〜ほど…ではない（否定文）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜と同じくらい…だ（肯定文）/〜ほど…ではない（否定文）",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "肯定文",
        "formName": "as + 形容詞・副詞 + as 〜",
        "example": "This bag is as big as mine.",
        "exampleJa": "このバッグは私のと同じくらい大きいです。",
        "examples": [
          {
            "example": "This bag is as big as mine.",
            "exampleJa": "このバッグは私のと同じくらい大きいです。"
          },
          {
            "example": "She runs as fast as her brother.",
            "exampleJa": "彼女は兄と同じくらい速く走ります。"
          }
        ]
      },
      {
        "label": "否定文",
        "formName": "not as + 形容詞・副詞 + as 〜",
        "example": "This isn't as expensive as I thought.",
        "exampleJa": "これは思ったほど高くありません。"
      }
    ],
    "searchKeywords": "as + 形容詞・副詞 + as 〜 〜と同じくらい…だ（肯定文）/〜ほど…ではない（否定文）",
    "beginnerTip": "as ... as は2つのものを同じ程度で比較する表現。否定文では「〜ほど…ではない」という意味になる。"
  },
  {
    "id": "exp_grammar_who_which_that_8bead182e3",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "名詞 + who / which / that + 動詞 〜",
    "japanese": "〜する人／〜するもの",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜する人／〜するもの",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "who",
        "formName": "名詞 + who + 動詞 〜",
        "example": "I have a friend who lives in America.",
        "exampleJa": "アメリカに住んでいる友達がいます。"
      },
      {
        "label": "which",
        "formName": "名詞 + which + 動詞 〜",
        "example": "This is a camera which takes great pictures.",
        "exampleJa": "これはきれいな写真が撮れるカメラです。"
      },
      {
        "label": "that",
        "formName": "名詞 + that + 動詞 〜",
        "example": "I know someone that speaks Japanese.",
        "exampleJa": "日本語を話せる人を知っています。"
      }
    ],
    "searchKeywords": "名詞 + who / which / that + 動詞 〜 〜する人／〜するもの",
    "beginnerTip": "関係代名詞は、前の名詞がどんな人・ものなのかを説明する。who は人、which はもの、that は人・ものの両方に使える。"
  },
  {
    "id": "exp_grammar_who_which_that_whom_8ea7e5b3f1",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "名詞 + who / which / that / whom + 主語 + 動詞 〜",
    "japanese": "（誰かが）〜する人／もの",
    "senses": [
      {
        "pos": "表現",
        "meaning": "（誰かが）〜する人／もの",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "who",
        "formName": "名詞 + who + 主語 + 動詞 〜",
        "example": "She's the person who I met yesterday.",
        "exampleJa": "彼女は昨日私が会った人です。"
      },
      {
        "label": "which",
        "formName": "名詞 + which + 主語 + 動詞 〜",
        "example": "This is the bag which I bought in Japan.",
        "exampleJa": "これは私が日本で買ったバッグです。"
      },
      {
        "label": "that",
        "formName": "名詞 + that + 主語 + 動詞 〜",
        "example": "This is the movie that I told you about.",
        "exampleJa": "これがあなたに話した映画です。"
      },
      {
        "label": "whom",
        "formName": "名詞 + whom + 主語 + 動詞 〜",
        "example": "She's the person whom I met yesterday.",
        "exampleJa": "彼女は昨日私が会った人です。",
        "lowFrequency": true
      }
    ],
    "searchKeywords": "名詞 + who / which / that / whom + 主語 + 動詞 〜 （誰かが）〜する人／もの",
    "beginnerTip": "目的格の関係代名詞は、前の名詞が後ろの動詞の目的語になるときに使う。省略できることが多い。whom は主に硬い文章で使われ、日常会話では who や省略形が一般的。"
  },
  {
    "id": "exp_grammar_whose_9314a2176b",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "名詞 + whose + 名詞 + 動詞 〜",
    "japanese": "〜の…が／〜の…を持つ人・もの",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜の…が／〜の…を持つ人・もの",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "名詞 + whose + 名詞 + 動詞 〜",
        "example": "I have a friend whose mom is Japanese.",
        "exampleJa": "私にはお母さんが日本人の友達がいます。",
        "examples": [
          {
            "example": "I have a friend whose mom is Japanese.",
            "exampleJa": "私にはお母さんが日本人の友達がいます。"
          },
          {
            "example": "She's the girl whose bag was stolen.",
            "exampleJa": "彼女はバッグを盗まれた女の子です。"
          },
          {
            "example": "I work for a company whose products are popular.",
            "exampleJa": "製品が人気の会社で働いています。"
          }
        ]
      }
    ],
    "searchKeywords": "名詞 + whose + 名詞 + 動詞 〜 〜の…が／〜の…を持つ人・もの",
    "beginnerTip": "whose は前の名詞との所有関係を表し、人にもものにも使える。後ろには名詞が続き、主格・目的格の関係代名詞とは違って通常は省略できない。"
  },
  {
    "id": "exp_grammar__9f0712e3e3",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "文+ 疑問詞 + 主語 + 動詞 〜",
    "japanese": "どこに〜するか／何を〜するか／いつ〜するか、など",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どこに〜するか／何を〜するか／いつ〜するか、など",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "where",
        "formName": "文 + where + 主語 + 動詞",
        "example": "Do you know where she lives?",
        "exampleJa": "彼女がどこに住んでいるか知ってる？"
      },
      {
        "label": "what",
        "formName": "文 + what + 主語 + 動詞",
        "example": "I don't know what he wants.",
        "exampleJa": "彼が何を欲しがっているのかわからない。"
      },
      {
        "label": "when",
        "formName": "文 + when + 主語 + 動詞",
        "example": "Can you tell me when the movie starts?",
        "exampleJa": "映画がいつ始まるか教えてくれる？"
      }
    ],
    "searchKeywords": "文+ 疑問詞 + 主語 + 動詞 〜 どこに〜するか／何を〜するか／いつ〜するか、など",
    "beginnerTip": "間接疑問文は、疑問の内容を別の文の中に組み込む文法。疑問詞の後ろは通常「主語 + 動詞」の順番になる。"
  },
  {
    "id": "exp_grammar_if_dc508db6e8",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "If + 文, 文",
    "japanese": "もし〜なら／〜の場合は",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もし〜なら／〜の場合は",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "未来の条件",
        "formName": "If + 文, 文",
        "example": "If it rains tomorrow, I'll stay home.",
        "exampleJa": "明日雨が降ったら、家にいるよ。"
      },
      {
        "label": "相手への提案",
        "formName": "If + 文, 文",
        "example": "If you're tired, you should rest.",
        "exampleJa": "疲れているなら、休んだ方がいいよ。"
      },
      {
        "label": "条件と結果",
        "formName": "If + 文, 文",
        "example": "If you heat ice, it melts.",
        "exampleJa": "氷を温めると溶けます。"
      }
    ],
    "searchKeywords": "If + 文, 文 もし〜なら／〜の場合は",
    "beginnerTip": "if は「もし〜なら」という条件を表す。未来のことでも、if の後ろは通常、現在形を使う。"
  },
  {
    "id": "exp_grammar_if_would_a8c8f44053",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "If + 主語 + 動詞(過去形), 主語 + would + 動詞(原形)",
    "japanese": "もし〜だったら、…するのに",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もし〜だったら、…するのに",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "If + 主語 + 動詞(過去形), 主語 + would + 動詞(原形)",
        "example": "If I had more money, I would travel more.",
        "exampleJa": "もっとお金があったら、もっと旅行するのに。",
        "examples": [
          {
            "example": "If I had more money, I would travel more.",
            "exampleJa": "もっとお金があったら、もっと旅行するのに。"
          },
          {
            "example": "If I had more time, I would study English more.",
            "exampleJa": "もっと時間があったら、もっと英語を勉強するのに。"
          },
          {
            "example": "If I were you, I would tell her.",
            "exampleJa": "私があなただったら、彼女に伝えるよ。"
          }
        ]
      }
    ],
    "searchKeywords": "If + 主語 + 動詞(過去形), 主語 + would + 動詞(原形) もし〜だったら、…するのに",
    "beginnerTip": "仮定法過去は、現在の現実とは違うことや、実現する可能性が低いことを想像するときに使う。現在の話でも if の後ろに過去形を使う。"
  },
  {
    "id": "exp_grammar_what_a_an_how_a23b6135b6",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "What + (a/an) + 形容詞 + 名詞! / How + 形容詞・副詞 + 主語 + 動詞!",
    "japanese": "なんて〜なんだ！／すごく〜だね！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "なんて〜なんだ！／すごく〜だね！",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "What",
        "formName": "What + (a/an) + 形容詞 + 名詞!",
        "example": "What a beautiful place!",
        "exampleJa": "なんて美しい場所なの！",
        "examples": [
          {
            "example": "What a beautiful place!",
            "exampleJa": "なんて美しい場所なの！"
          },
          {
            "example": "What a surprise!",
            "exampleJa": "びっくりした！"
          }
        ]
      },
      {
        "label": "How",
        "formName": "How + 形容詞・副詞 + 主語 + 動詞!",
        "example": "How beautiful this place is!",
        "exampleJa": "ここはなんて美しいんだろう！",
        "examples": [
          {
            "example": "How beautiful this place is!",
            "exampleJa": "ここはなんて美しいんだろう！"
          },
          {
            "example": "How fast he runs!",
            "exampleJa": "彼はなんて速く走るんだろう！"
          },
          {
            "example": "How cute!",
            "exampleJa": "なんてかわいいの！"
          }
        ]
      }
    ],
    "searchKeywords": "What + (a/an) + 形容詞 + 名詞! / How + 形容詞・副詞 + 主語 + 動詞! なんて〜なんだ！／すごく〜だね！",
    "beginnerTip": "感嘆文は驚きや感動などを強く伝える表現。What は名詞、How は形容詞・副詞を中心に強調する。会話では主語や動詞を省略することも多い。"
  },
  {
    "id": "exp_grammar__d6838743c0",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "肯定文 + 否定の疑問形? / 否定文 + 肯定の疑問形?",
    "japanese": "〜だよね？／〜じゃない？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だよね？／〜じゃない？",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "肯定文",
        "formName": "肯定文 + 否定の疑問形?",
        "example": "You're tired, aren't you?",
        "exampleJa": "疲れてるよね？",
        "examples": [
          {
            "example": "You're tired, aren't you?",
            "exampleJa": "疲れてるよね？"
          },
          {
            "example": "You can swim, can't you?",
            "exampleJa": "泳げるよね？"
          }
        ]
      },
      {
        "label": "否定文",
        "formName": "否定文 + 肯定の疑問形?",
        "example": "You don't like coffee, do you?",
        "exampleJa": "コーヒーは好きじゃないんだよね？"
      }
    ],
    "searchKeywords": "肯定文 + 否定の疑問形? / 否定文 + 肯定の疑問形? 〜だよね？／〜じゃない？",
    "beginnerTip": "文末に短い疑問形を付けて確認したり、相手の同意を求めたりする表現。基本的に肯定文には否定形、否定文には肯定形を付ける。"
  },
  {
    "id": "exp_grammar_right_3d832ea9e3",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "文 + right?",
    "japanese": "〜だよね？／〜で合ってるよね？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だよね？／〜で合ってるよね？",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "文 + right?",
        "example": "You're tired, right?",
        "exampleJa": "疲れてるよね？",
        "examples": [
          {
            "example": "You're tired, right?",
            "exampleJa": "疲れてるよね？"
          },
          {
            "example": "You don't like coffee, right?",
            "exampleJa": "コーヒーは好きじゃないんだよね？"
          },
          {
            "example": "You're coming tomorrow, right?",
            "exampleJa": "明日来るんだよね？"
          }
        ]
      }
    ],
    "searchKeywords": "文 + right? 〜だよね？／〜で合ってるよね？",
    "beginnerTip": "right? は、自分の認識が合っているか相手に確認するときによく使う口語表現。肯定文・否定文のどちらにも、そのまま付けられる。付加疑問文より形が簡単で、同意を求める場合にも使える。"
  },
  {
    "id": "exp_grammar_to_f31b16c0af",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "疑問詞 + to + 動詞(原形)",
    "japanese": "何を〜すべきか／どう〜すればいいか／どこで〜すればいいか、など",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何を〜すべきか／どう〜すればいいか／どこで〜すればいいか、など",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "what",
        "formName": "what to + 動詞(原形)",
        "example": "I don't know what to say.",
        "exampleJa": "何と言えばいいかわからない。"
      },
      {
        "label": "how",
        "formName": "how to + 動詞(原形)",
        "example": "Can you show me how to use this?",
        "exampleJa": "これの使い方を教えてくれる？"
      },
      {
        "label": "where",
        "formName": "where to + 動詞(原形)",
        "example": "I don't know where to go.",
        "exampleJa": "どこに行けばいいかわからない。"
      },
      {
        "label": "when",
        "formName": "when to + 動詞(原形)",
        "example": "I don't know when to leave.",
        "exampleJa": "いつ出発すればいいかわからない。"
      }
    ],
    "searchKeywords": "疑問詞 + to + 動詞(原形) 何を〜すべきか／どう〜すればいいか／どこで〜すればいいか、など",
    "beginnerTip": "疑問詞の後ろに to + 動詞(原形) を置くと、「何を・どうやって・どこで・いつ〜すればいいか」という意味になる。what、how、where、when などと組み合わせて使える。"
  },
  {
    "id": "exp_grammar_it_is_for_to_a798690e2c",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "It is + 形容詞 + for + 人 + to + 動詞(原形)",
    "japanese": "人にとって〜することは…だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "人にとって〜することは…だ",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "It is + 形容詞 + for + 人 + to + 動詞(原形)",
        "example": "It's hard for me to speak English.",
        "exampleJa": "私にとって英語を話すのは難しい。",
        "examples": [
          {
            "example": "It's hard for me to speak English.",
            "exampleJa": "私にとって英語を話すのは難しい。"
          },
          {
            "example": "It's important for me to have time alone.",
            "exampleJa": "私にとって一人の時間を持つことは大切です。"
          },
          {
            "example": "It's easy for her to make friends.",
            "exampleJa": "彼女にとって友達を作るのは簡単です。"
          },
          {
            "example": "It's exciting for me to visit new places.",
            "exampleJa": "私にとって新しい場所を訪れるのはワクワクすることです。"
          }
        ]
      }
    ],
    "searchKeywords": "It is + 形容詞 + for + 人 + to + 動詞(原形) 人にとって〜することは…だ",
    "beginnerTip": "for + 人 は、誰にとってそうなのかを明確にするときに使う。省略すると、誰にとってなのかを指定しない表現になり、文脈によって一般的な話にも自分の話にもなる。"
  },
  {
    "id": "exp_grammar_so_that_b457e399de",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "so + 形容詞・副詞 + that + 文",
    "japanese": "とても〜なので…だ／〜なほど…だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "とても〜なので…だ／〜なほど…だ",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "so + 形容詞・副詞 + that + 文",
        "example": "I was so tired that I fell asleep immediately.",
        "exampleJa": "とても疲れていたので、すぐに寝てしまった。",
        "examples": [
          {
            "example": "I was so tired that I fell asleep immediately.",
            "exampleJa": "とても疲れていたので、すぐに寝てしまった。"
          },
          {
            "example": "The movie was so good that I watched it twice.",
            "exampleJa": "その映画がとても良かったので、2回見た。"
          },
          {
            "example": "I was so nervous that I couldn't speak.",
            "exampleJa": "緊張しすぎて話せなかった。"
          },
          {
            "example": "It was so funny that I couldn't stop laughing.",
            "exampleJa": "面白すぎて笑いが止まらなかった。"
          }
        ]
      }
    ],
    "searchKeywords": "so + 形容詞・副詞 + that + 文 とても〜なので…だ／〜なほど…だ",
    "beginnerTip": "日常会話では that を省略することも多い。もし so を外すならこの構文が成立せず、that も外す必要があり、その場合は and などでつなげる。"
  },
  {
    "id": "exp_grammar_unless_48b0730cf3",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "unless + 文",
    "japanese": "〜でない限り／〜しなければ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜でない限り／〜しなければ",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "unless + 文",
        "example": "I'll go unless it rains.",
        "exampleJa": "雨が降らない限り、行くよ。",
        "examples": [
          {
            "example": "I'll go unless it rains.",
            "exampleJa": "雨が降らない限り、行くよ。"
          },
          {
            "example": "I'll be there unless something comes up.",
            "exampleJa": "何か予定が入らない限り、行くよ。"
          },
          {
            "example": "You won't understand unless you try.",
            "exampleJa": "やってみないとわからないよ。"
          },
          {
            "example": "We won't make it unless we leave now.",
            "exampleJa": "今出発しないと間に合わないよ。"
          }
        ]
      }
    ],
    "searchKeywords": "unless + 文 〜でない限り／〜しなければ",
    "beginnerTip": "unless は if ... not に近い意味を持ち、否定の条件を表す。すでに否定の意味が含まれるため、通常は後ろを肯定形にする。未来の条件を表す場合も、unless の後ろは通常、現在形を使う。"
  },
  {
    "id": "exp_grammar_as_soon_as_2ea297b106",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "as soon as + 文",
    "japanese": "〜したらすぐに／〜するとすぐに",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したらすぐに／〜するとすぐに",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "as soon as + 文",
        "example": "I'll call you as soon as I get home.",
        "exampleJa": "家に着いたらすぐ電話するね。",
        "examples": [
          {
            "example": "I'll call you as soon as I get home.",
            "exampleJa": "家に着いたらすぐ電話するね。"
          },
          {
            "example": "I'll let you know as soon as I find out.",
            "exampleJa": "わかったらすぐ教えるね。"
          },
          {
            "example": "As soon as she replies, I'll tell you.",
            "exampleJa": "彼女から返事が来たらすぐ教えるね。"
          },
          {
            "example": "I went to bed as soon as I got home.",
            "exampleJa": "家に着いてすぐ寝た。"
          }
        ]
      }
    ],
    "searchKeywords": "as soon as + 文 〜したらすぐに／〜するとすぐに",
    "beginnerTip": "ある出来事の直後に別のことが起こることを表す。未来の話でも、as soon as の後ろは通常、現在形を使う。過去の出来事には過去形を使う。文頭にも置ける。"
  },
  {
    "id": "exp_grammar_while_04f22bba6b",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "while + 文",
    "japanese": "〜している間に／〜する間",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜している間に／〜する間",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "while + 文",
        "example": "I listen to music while I cook.",
        "exampleJa": "料理をしている間、音楽を聴くよ。",
        "examples": [
          {
            "example": "I listen to music while I cook.",
            "exampleJa": "料理をしている間、音楽を聴くよ。"
          },
          {
            "example": "I usually read while I'm on the train.",
            "exampleJa": "電車に乗っている間は、たいてい本を読むよ。"
          },
          {
            "example": "I fell asleep while I was watching TV.",
            "exampleJa": "テレビを見ている間に寝ちゃった。"
          },
          {
            "example": "While you're here, let's take a picture.",
            "exampleJa": "ここにいる間に、一緒に写真を撮ろう。"
          }
        ]
      }
    ],
    "searchKeywords": "while + 文 〜している間に／〜する間",
    "beginnerTip": "2つの動作や状態が同じ時間帯に起きることを表す。現在の習慣にも過去の出来事にも使える。文頭にも置ける。"
  },
  {
    "id": "exp_either_a_or_b_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "either A or B",
    "japanese": "AかBのどちらか／AまたはB",
    "senses": [
      {
        "pos": "表現",
        "meaning": "AかBのどちらか／AまたはB",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "either A or B",
        "example": "You can have either coffee or tea.",
        "exampleJa": "コーヒーか紅茶のどちらかを選べるよ。",
        "examples": [
          {
            "example": "You can have either coffee or tea.",
            "exampleJa": "コーヒーか紅茶のどちらかを選べるよ。"
          },
          {
            "example": "Either Saturday or Sunday works for me.",
            "exampleJa": "土曜日でも日曜日でも大丈夫だよ。"
          },
          {
            "example": "We can either walk or take the bus.",
            "exampleJa": "歩いてもいいし、バスに乗ってもいいよ。"
          },
          {
            "example": "I don't like either option.",
            "exampleJa": "どちらの選択肢も好きじゃない。"
          }
        ]
      }
    ],
    "example": "You can have either coffee or tea.",
    "exampleJa": "コーヒーか紅茶のどちらかを選べるよ。",
    "beginnerTip": "2つの選択肢のうち、どちらか一方を表す。AとBには名詞だけでなく動詞なども置ける。否定文で not ... either を使うと「どちらも〜ない」という意味になる。",
    "searchKeywords": "either A or B AかBのどちらか／AまたはB"
  },
  {
    "id": "exp_neither_a_nor_b_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "neither A nor B",
    "japanese": "AもBも〜ない／AでもBでもない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "AもBも〜ない／AでもBでもない",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "neither A nor B",
        "example": "I like neither coffee nor tea.",
        "exampleJa": "コーヒーも紅茶も好きじゃない。",
        "examples": [
          {
            "example": "I like neither coffee nor tea.",
            "exampleJa": "コーヒーも紅茶も好きじゃない。"
          },
          {
            "example": "Neither Saturday nor Sunday works for me.",
            "exampleJa": "土曜日も日曜日も都合が悪いんだ。"
          },
          {
            "example": "Neither option sounds good to me.",
            "exampleJa": "どちらの選択肢も良さそうに思えない。"
          },
          {
            "example": "He neither called nor texted me.",
            "exampleJa": "彼は電話もメッセージもしてこなかった。"
          }
        ]
      }
    ],
    "example": "I like neither coffee nor tea.",
    "exampleJa": "コーヒーも紅茶も好きじゃない。",
    "beginnerTip": "2つのものを両方とも否定する表現。neither 自体に否定の意味があるため、通常は don't などを重ねない。AとBには名詞や動詞などを置ける。",
    "searchKeywords": "neither A nor B AもBも〜ない／AでもBでもない"
  },
  {
    "id": "exp_both_a_and_b_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "both A and B",
    "japanese": "AもBも両方／AもBも",
    "senses": [
      {
        "pos": "表現",
        "meaning": "AもBも両方／AもBも",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "both A and B",
        "example": "I like both pizza and pasta.",
        "exampleJa": "ピザもパスタも両方好きだよ。",
        "examples": [
          {
            "example": "I like both pizza and pasta.",
            "exampleJa": "ピザもパスタも両方好きだよ。"
          },
          {
            "example": "Both Saturday and Sunday work for me.",
            "exampleJa": "土曜日も日曜日も都合がいいよ。"
          },
          {
            "example": "I enjoy both traveling and cooking.",
            "exampleJa": "旅行も料理も好きだよ。"
          },
          {
            "example": "Both my parents speak English.",
            "exampleJa": "両親は2人とも英語を話すよ。"
          }
        ]
      }
    ],
    "example": "I like both pizza and pasta.",
    "exampleJa": "ピザもパスタも両方好きだよ。",
    "beginnerTip": "2つのものを両方とも含める表現。AとBには名詞や動詞(ing)など、同じ働きをする言葉を置く。主語に使う場合は通常、複数形の動詞を使う。",
    "searchKeywords": "both A and B AもBも両方／AもBも"
  },
  {
    "id": "exp_not_only_but_also_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "not only A but also B",
    "japanese": "Aだけでなく（さらに）Bも",
    "senses": [
      {
        "pos": "表現",
        "meaning": "Aだけでなく（さらに）Bも",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "not only A but also B",
        "example": "I like not only pizza but also pasta.",
        "exampleJa": "ピザだけでなくパスタも好きだよ。",
        "examples": [
          {
            "example": "I like not only pizza but also pasta.",
            "exampleJa": "ピザだけでなくパスタも好きだよ。"
          },
          {
            "example": "She speaks not only English but also Spanish.",
            "exampleJa": "彼女は英語だけでなくスペイン語も話すよ。"
          },
          {
            "example": "I enjoy not only traveling but also cooking.",
            "exampleJa": "旅行だけでなく料理も楽しんでいるよ。"
          },
          {
            "example": "I'm not only tired but also hungry.",
            "exampleJa": "疲れているだけじゃなく、お腹も空いているよ。"
          }
        ]
      }
    ],
    "example": "I like not only pizza but also pasta.",
    "exampleJa": "ピザだけでなくパスタも好きだよ。",
    "beginnerTip": "AだけでなくBも当てはまることを表す。AとBには名詞・形容詞・動詞(ing)など、同じ働きをする言葉を置く。日常会話では also を省略することもある。",
    "searchKeywords": "not only A but also B Aだけでなく（さらに）Bも"
  },
  {
    "id": "exp_whether_a_or_b_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "whether A or B",
    "japanese": "AかBか／Aなのか、それともBなのか",
    "senses": [
      {
        "pos": "表現",
        "meaning": "AかBか／Aなのか、それともBなのか",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "whether A or B",
        "example": "I don't know whether I can go or not.",
        "exampleJa": "行けるかどうかわからない。",
        "examples": [
          {
            "example": "I don't know whether I can go or not.",
            "exampleJa": "行けるかどうかわからない。"
          },
          {
            "example": "I can't decide whether to eat out or cook.",
            "exampleJa": "外食するか料理するか決められない。"
          },
          {
            "example": "I wonder whether it'll rain or snow.",
            "exampleJa": "雨が降るのか雪が降るのか気になる。"
          },
          {
            "example": "Let me know whether you're coming or not.",
            "exampleJa": "来るかどうか教えてね。"
          }
        ]
      }
    ],
    "example": "I don't know whether I can go or not.",
    "exampleJa": "行けるかどうかわからない。",
    "beginnerTip": "2つの可能性や選択肢について、どちらなのかを表す。or not を使うと「〜かどうか」という意味になる。",
    "searchKeywords": "whether A or B AかBか／Aなのか、それともBなのか",
    "otherMeanings": [
      {
        "formName": "whether to + 動詞(原形)",
        "meaning": "〜するかどうか",
        "example": "I don't know whether to go.",
        "exampleJa": "行くかどうか迷っている。"
      }
    ]
  },
  {
    "id": "exp_instead_of_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "instead of + 名詞・動詞(ing)",
    "japanese": "〜の代わりに／〜ではなく",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜の代わりに／〜ではなく",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "instead of + 名詞・動詞(ing)",
        "example": "I'll have tea instead of coffee.",
        "exampleJa": "コーヒーじゃなくて紅茶にするよ。",
        "examples": [
          {
            "example": "I'll have tea instead of coffee.",
            "exampleJa": "コーヒーじゃなくて紅茶にするよ。"
          },
          {
            "example": "Let's cook at home instead of eating out.",
            "exampleJa": "外食しないで家で料理しようよ。"
          },
          {
            "example": "We took the bus instead of walking.",
            "exampleJa": "歩かずにバスに乗ったよ。"
          },
          {
            "example": "I stayed home instead of going out.",
            "exampleJa": "出かけずに家にいたよ。"
          }
        ]
      }
    ],
    "example": "I'll have tea instead of coffee.",
    "exampleJa": "コーヒーじゃなくて紅茶にするよ。",
    "beginnerTip": "何かを別のものや行動に置き換えるときに使う。後ろには名詞や動詞のing形を置く。動詞の原形はそのまま置けない。",
    "searchKeywords": "instead of + 名詞・動詞(ing) 〜の代わりに／〜ではなく"
  },
  {
    "id": "exp_as_long_as_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "as long as + 文",
    "japanese": "〜する限り／〜である限り",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜する限り／〜である限り",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "as long as + 文",
        "example": "I'm happy as long as we're together.",
        "exampleJa": "一緒にいられるなら、それだけで幸せだよ。",
        "examples": [
          {
            "example": "I'm happy as long as we're together.",
            "exampleJa": "一緒にいられるなら、それだけで幸せだよ。"
          },
          {
            "example": "We can go as long as it doesn't rain.",
            "exampleJa": "雨が降らなければ行けるよ。"
          },
          {
            "example": "You can borrow my camera as long as you're careful.",
            "exampleJa": "大切に扱ってくれるなら、カメラを貸してもいいよ。"
          },
          {
            "example": "As long as you're okay with it, I'm happy to help.",
            "exampleJa": "あなたがそれでよければ、喜んで手伝うよ。"
          }
        ]
      }
    ],
    "example": "I'm happy as long as we're together.",
    "exampleJa": "一緒にいられるなら、それだけで幸せだよ。",
    "beginnerTip": "ある条件が満たされている限り、別のことが成り立つことを表す。未来の話でも、後ろは通常、現在形を使う。文頭にも置ける。",
    "searchKeywords": "as long as + 文 〜する限り／〜である限り"
  },
  {
    "id": "exp_in_case_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "in case + 文",
    "japanese": "〜するといけないから／万が一〜の場合に備えて",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するといけないから／万が一〜の場合に備えて",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "in case + 文",
        "example": "I'll bring an umbrella in case it rains.",
        "exampleJa": "雨が降るといけないから、傘を持っていくよ。",
        "examples": [
          {
            "example": "I'll bring an umbrella in case it rains.",
            "exampleJa": "雨が降るといけないから、傘を持っていくよ。"
          },
          {
            "example": "I'll bring an extra charger in case I need it.",
            "exampleJa": "必要になるかもしれないから、予備の充電器を持っていくよ。"
          },
          {
            "example": "Here's my number in case you need anything.",
            "exampleJa": "何か必要になったときのために、私の電話番号を教えておくね。"
          },
          {
            "example": "In case you get hungry, I packed some snacks.",
            "exampleJa": "お腹が空いたときのために、お菓子を持ってきたよ。"
          }
        ]
      }
    ],
    "example": "I'll bring an umbrella in case it rains.",
    "exampleJa": "雨が降るといけないから、傘を持っていくよ。",
    "beginnerTip": "何かが起こる可能性を考え、事前に準備するときに使う。未来の話でも、後ろは通常、現在形を使う。文頭にも置ける。",
    "searchKeywords": "in case + 文 〜するといけないから／万が一〜の場合に備えて"
  },
  {
    "id": "exp_the_comparative_the_comparative_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "The + 比較級 + 文, the + 比較級 + 文",
    "japanese": "〜すればするほど、ますます…",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜すればするほど、ますます…",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "The + 比較級 + 文, the + 比較級 + 文",
        "example": "The more I practice, the better I get.",
        "exampleJa": "練習すればするほど上達するよ。",
        "examples": [
          {
            "example": "The more I practice, the better I get.",
            "exampleJa": "練習すればするほど上達するよ。"
          },
          {
            "example": "The more I talk to her, the more I like her.",
            "exampleJa": "彼女と話せば話すほど、好きになる。"
          },
          {
            "example": "The more I travel, the more I want to see.",
            "exampleJa": "旅行すればするほど、もっといろいろな場所を見たくなる。"
          },
          {
            "example": "The more you do it, the easier it gets.",
            "exampleJa": "やればやるほど簡単になるよ。"
          }
        ]
      }
    ],
    "example": "The more I practice, the better I get.",
    "exampleJa": "練習すればするほど上達するよ。",
    "beginnerTip": "あることが変化すると、それに合わせて別のことも変化することを表す。比較級を2回使い、前半に条件となる変化、後半にその結果を置く。",
    "searchKeywords": "The + 比較級 + 文, the + 比較級 + 文 〜すればするほど、ますます…"
  },
  {
    "id": "exp_no_matter_how_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "no matter how + 形容詞・副詞 + 文",
    "japanese": "どんなに〜でも／どれほど〜しても",
    "senses": [
      {
        "pos": "表現",
        "meaning": "どんなに〜でも／どれほど〜しても",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "no matter how + 形容詞・副詞 + 文",
        "example": "No matter how busy I am, I make time for my friends.",
        "exampleJa": "どんなに忙しくても、友達との時間は作るよ。",
        "examples": [
          {
            "example": "No matter how busy I am, I make time for my friends.",
            "exampleJa": "どんなに忙しくても、友達との時間は作るよ。"
          },
          {
            "example": "I'll keep trying no matter how hard it gets.",
            "exampleJa": "どんなに難しくなっても、挑戦し続けるよ。"
          },
          {
            "example": "No matter how tired I am, I can't fall asleep.",
            "exampleJa": "どんなに疲れていても、眠れないんだ。"
          },
          {
            "example": "No matter how far away you are, we'll stay in touch.",
            "exampleJa": "どんなに遠く離れていても、連絡を取り合おうね。"
          }
        ]
      }
    ],
    "example": "No matter how busy I am, I make time for my friends.",
    "exampleJa": "どんなに忙しくても、友達との時間は作るよ。",
    "beginnerTip": "程度がどれほど大きくても、結果や考えが変わらないことを表す。文頭にも置ける。後ろには形容詞・副詞と、主語・動詞を含む文を続ける。",
    "searchKeywords": "no matter how + 形容詞・副詞 + 文 どんなに〜でも／どれほど〜しても"
  },
  {
    "id": "exp_modal_can_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "can + 動詞(原形)",
    "japanese": "〜できる／〜してもいい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できる／〜してもいい",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "can + 動詞(原形)",
        "example": "I can speak a little English.",
        "exampleJa": "少し英語を話せるよ。"
      },
      {
        "label": "否定文",
        "formName": "can't + 動詞(原形)",
        "example": "I can't swim.",
        "exampleJa": "泳げないんだ。"
      },
      {
        "label": "疑問文",
        "formName": "Can + 主語 + 動詞(原形)?",
        "example": "Can you help me?",
        "exampleJa": "手伝ってくれる？"
      }
    ],
    "example": "I can speak a little English.",
    "exampleJa": "少し英語を話せるよ。",
    "beginnerTip": "能力・可能性・許可などを表す。後ろには動詞の原形を置く。疑問文では主語の前に置く。",
    "searchKeywords": "can + 動詞(原形) 〜できる／〜してもいい",
    "otherMeanings": [
      {
        "formName": "could + 動詞(原形)",
        "meaning": "〜できた／〜していただけますか／〜かもしれない",
        "linkExpression": "exp_modal_could_20261110"
      }
    ]
  },
  {
    "id": "exp_modal_could_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "could + 動詞(原形)",
    "japanese": "〜できた／〜していただけますか／〜かもしれない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できた／〜していただけますか／〜かもしれない",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "could + 動詞(原形)",
        "example": "I could swim when I was a kid.",
        "exampleJa": "子どもの頃は泳げたよ。"
      },
      {
        "label": "否定文",
        "formName": "couldn't + 動詞(原形)",
        "example": "I couldn't sleep last night.",
        "exampleJa": "昨夜は眠れなかった。"
      },
      {
        "label": "疑問文",
        "formName": "Could + 主語 + 動詞(原形)?",
        "example": "Could you help me?",
        "exampleJa": "手伝っていただけますか？"
      }
    ],
    "example": "I could swim when I was a kid.",
    "exampleJa": "子どもの頃は泳げたよ。",
    "beginnerTip": "can の過去形だが、過去の能力だけでなく、丁寧な依頼や可能性にも使う。後ろには動詞の原形を置く。疑問文では主語の前に置く。",
    "searchKeywords": "could + 動詞(原形) 〜できた／〜していただけますか／〜かもしれない",
    "otherMeanings": [
      {
        "formName": "可能性",
        "meaning": "〜かもしれない",
        "example": "It could rain tomorrow.",
        "exampleJa": "明日は雨が降るかもしれない。"
      },
      {
        "formName": "提案",
        "meaning": "〜するのもいいかも",
        "example": "We could go together.",
        "exampleJa": "一緒に行くのもいいかもね。"
      }
    ]
  },
  {
    "id": "exp_modal_will_20261110",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文法",
    "english": "will + 動詞(原形)",
    "japanese": "〜するよ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するよ",
        "category": "文法"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "will + 動詞(原形)",
        "example": "I'll call you tonight.",
        "exampleJa": "今夜電話するね。"
      },
      {
        "label": "否定文",
        "formName": "won't + 動詞(原形)",
        "example": "I won't be late.",
        "exampleJa": "遅れないからね。"
      },
      {
        "label": "疑問文",
        "formName": "Will + 主語 + 動詞(原形)?",
        "example": "Will you be home tomorrow?",
        "exampleJa": "明日は家にいる？"
      }
    ],
    "example": "I'll call you tonight.",
    "exampleJa": "今夜電話するね。",
    "beginnerTip": "その場で決めたこと、申し出、約束などによく使う。否定形の won't は強い拒否（否定）を表すこともある。be going to は、すでに決めている予定や、今ある状況からの予測によく使う。",
    "searchKeywords": "will + 動詞(原形) 〜するよ",
    "otherMeanings": [
      {
        "formName": "未来の予測",
        "meaning": "〜だろう／〜と思う",
        "example": "I think it'll rain tomorrow.",
        "exampleJa": "明日は雨が降ると思う。"
      },
      {
        "formName": "警告・脅し",
        "meaning": "〜することになるぞ",
        "example": "You'll regret it.",
        "exampleJa": "後悔するよ。"
      }
    ]
  },
  {
    "id": "exp_cant_reach_object",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "日常",
    "english": "I can't reach + 物・場所",
    "japanese": "〜に手が届かない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜に手が届かない",
        "category": "日常"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I can't reach + 物・場所",
        "example": "I can't reach it.",
        "exampleJa": "そこに手が届かないよ。",
        "examples": [
          {
            "example": "I can't reach it.",
            "exampleJa": "そこに手が届かないよ。"
          },
          {
            "example": "I can't reach the top shelf.",
            "exampleJa": "一番上の棚に手が届かないよ。"
          },
          {
            "example": "Can you reach that?",
            "exampleJa": "あれに手が届く？"
          }
        ],
        "speechText": "I can't reach it."
      }
    ],
    "changeType": "変化なし"
  },
  {
    "id": "exp_cant_reach_person",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "連絡",
    "english": "I can't reach + 人",
    "japanese": "〜に連絡がつかない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜に連絡がつかない",
        "category": "連絡"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "I can't reach + 人",
        "example": "I can't reach her.",
        "exampleJa": "彼女に連絡がつかない。",
        "examples": [
          {
            "example": "I can't reach her.",
            "exampleJa": "彼女に連絡がつかない。"
          },
          {
            "example": "I couldn't reach you yesterday.",
            "exampleJa": "昨日、連絡がつかなかったよ。"
          },
          {
            "example": "I finally reached him.",
            "exampleJa": "やっと彼に連絡がついたよ。"
          }
        ],
        "speechText": "I can't reach her."
      }
    ],
    "changeType": "変化なし"
  },
  {
    "id": "v_disappoint",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "感情・状態",
    "english": "disappoint",
    "japanese": "がっかりさせる／期待を裏切る",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "がっかりさせる／期待を裏切る",
        "category": "感情・状態"
      }
    ],
    "forms": [
      {
        "label": "原形",
        "formName": "disappoint",
        "example": "I don't want to disappoint you.",
        "exampleJa": "あなたをがっかりさせたくない。"
      },
      {
        "label": "三人称単数現在",
        "formName": "disappoints",
        "example": "It disappoints me when people break their promises.",
        "exampleJa": "約束を破られるとがっかりするんだ。"
      },
      {
        "label": "過去形",
        "formName": "disappointed",
        "example": "The ending disappointed me.",
        "exampleJa": "結末にはがっかりしたよ。"
      },
      {
        "label": "過去分詞",
        "formName": "disappointed",
        "example": "That movie has disappointed a lot of fans.",
        "exampleJa": "あの映画は多くのファンをがっかりさせた。"
      },
      {
        "label": "ing形",
        "formName": "disappointing",
        "example": "I feel like I'm disappointing everyone.",
        "exampleJa": "みんなをがっかりさせている気がする。"
      }
    ],
    "changeType": "規則変化<br>disappoint → disappointed → disappointed",
    "searchKeywords": "disappoint がっかりさせる／期待を裏切る がっかりさせる／期待を裏切る"
  },
  {
    "id": "exp_sounds_good",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "返事",
    "english": "Sounds good!",
    "japanese": "いいね！／了解！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "いいね！／了解！",
        "category": "返事"
      }
    ],
    "beginnerTip": "Sounds good! と That sounds good! は基本的に入れ替えて使える。",
    "forms": [
      {
        "label": "短い返事",
        "formName": "Sounds good!",
        "example": "A: Let’s grab lunch together tomorrow. B: Sounds good!",
        "exampleJa": "A: 明日、一緒にランチしようよ。 B: いいね！",
        "usageNote": "相手の提案に賛成したり、予定を了承したりするときの短い返事。主語を省略した、会話でよく使う形。",
        "speechText": "Sounds good!"
      },
      {
        "label": "相手の提案",
        "formName": "That sounds good!",
        "example": "A: How about pizza tonight? B: That sounds good!",
        "exampleJa": "A: 今夜ピザはどう？ B: それいいね！",
        "usageNote": "相手が今話した提案や内容に対して「それいいね！」と反応するときによく使う。",
        "speechText": "That sounds good!"
      },
      {
        "label": "話題のもの",
        "formName": "It sounds good.",
        "example": "This song is great. It sounds good.",
        "exampleJa": "この曲、いいね。いい感じに聞こえる。",
        "usageNote": "すでに話題になっているものについて、よい印象を伝える表現。曲や声など、実際に聞こえる音にも使う。",
        "speechText": "It sounds good."
      }
    ],
    "changeType": "変化なし"
  },
  {
    "id": "exp_daily_20261208_001",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I think I'll + 動詞の原形",
    "japanese": "〜しよっと",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しよっと",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I think I'll + 動詞の原形",
        "example": "I think I'll go for a walk.",
        "exampleJa": "散歩に行こうっと。",
        "speechText": "I think I'll go for a walk."
      }
    ],
    "changeType": "変化なし",
    "example": "I think I'll go for a walk.",
    "exampleJa": "散歩に行こうっと。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_002",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I think I'll just + 動詞の原形",
    "japanese": "ちょっと〜しよっと／〜でもしよう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょっと〜しよっと／〜でもしよう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I think I'll just + 動詞の原形",
        "example": "I think I'll just stay home.",
        "exampleJa": "今日は家にいようっと。",
        "speechText": "I think I'll just stay home."
      }
    ],
    "changeType": "変化なし",
    "example": "I think I'll just stay home.",
    "exampleJa": "今日は家にいようっと。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_003",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I just + 動詞の過去形",
    "japanese": "たった今〜した",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たった今〜した",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I just + 動詞の過去形",
        "example": "I just got home.",
        "exampleJa": "たった今、家に着いたよ。",
        "speechText": "I just got home."
      }
    ],
    "changeType": "変化なし",
    "example": "I just got home.",
    "exampleJa": "たった今、家に着いたよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_004",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I want + 名詞",
    "japanese": "〜が欲しい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜が欲しい",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I want + 名詞",
        "example": "I want some coffee.",
        "exampleJa": "コーヒーが欲しいな。",
        "speechText": "I want some coffee."
      }
    ],
    "changeType": "変化なし",
    "example": "I want some coffee.",
    "exampleJa": "コーヒーが欲しいな。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_005",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I wanna + 動詞の原形",
    "japanese": "〜したい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したい",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I wanna + 動詞の原形",
        "example": "I wanna go outside.",
        "exampleJa": "外に出たいな。",
        "speechText": "I wanna go outside."
      }
    ],
    "changeType": "変化なし",
    "example": "I wanna go outside.",
    "exampleJa": "外に出たいな。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_006",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I don't wanna + 動詞の原形",
    "japanese": "〜したくない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したくない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I don't wanna + 動詞の原形",
        "example": "I don't wanna go out.",
        "exampleJa": "外に出たくないな。",
        "speechText": "I don't wanna go out."
      }
    ],
    "changeType": "変化なし",
    "example": "I don't wanna go out.",
    "exampleJa": "外に出たくないな。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_007",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I don't wanna + 動詞の原形 + anymore",
    "japanese": "もう〜したくない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もう〜したくない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I don't wanna + 動詞の原形 + anymore",
        "example": "I don't wanna wait anymore.",
        "exampleJa": "もう待ちたくない。",
        "speechText": "I don't wanna wait anymore."
      }
    ],
    "changeType": "変化なし",
    "example": "I don't wanna wait anymore.",
    "exampleJa": "もう待ちたくない。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_008",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I haven't + 過去分詞 + yet",
    "japanese": "まだ〜していない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜していない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I haven't + 過去分詞 + yet",
        "example": "I haven't eaten yet.",
        "exampleJa": "まだ食べてない。",
        "speechText": "I haven't eaten yet."
      }
    ],
    "changeType": "変化なし",
    "example": "I haven't eaten yet.",
    "exampleJa": "まだ食べてない。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_009",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I gotta + 動詞の原形",
    "japanese": "〜しなきゃ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しなきゃ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I gotta + 動詞の原形",
        "example": "I gotta get ready.",
        "exampleJa": "準備しなきゃ。",
        "speechText": "I gotta get ready."
      }
    ],
    "changeType": "変化なし",
    "example": "I gotta get ready.",
    "exampleJa": "準備しなきゃ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_010",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I can't + 動詞の原形",
    "japanese": "〜できない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I can't + 動詞の原形",
        "example": "I can't sleep.",
        "exampleJa": "眠れない。",
        "speechText": "I can't sleep."
      }
    ],
    "changeType": "変化なし",
    "example": "I can't sleep.",
    "exampleJa": "眠れない。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_011",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I couldn't + 動詞の原形",
    "japanese": "〜できなかった",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できなかった",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I couldn't + 動詞の原形",
        "example": "I couldn't sleep last night.",
        "exampleJa": "昨夜は眠れなかった。",
        "speechText": "I couldn't sleep last night."
      }
    ],
    "changeType": "変化なし",
    "example": "I couldn't sleep last night.",
    "exampleJa": "昨夜は眠れなかった。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_012",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "What should I + 動詞の原形?",
    "japanese": "何を〜しようかな？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何を〜しようかな？",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "What should I + 動詞の原形?",
        "example": "What should I eat?",
        "exampleJa": "何を食べようかな？",
        "speechText": "What should I eat?"
      }
    ],
    "changeType": "変化なし",
    "example": "What should I eat?",
    "exampleJa": "何を食べようかな？",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_013",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I think + 文",
    "japanese": "〜だと思う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だと思う",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I think + 文",
        "example": "I think it's going to rain.",
        "exampleJa": "雨が降ると思う。",
        "speechText": "I think it's going to rain."
      }
    ],
    "changeType": "変化なし",
    "example": "I think it's going to rain.",
    "exampleJa": "雨が降ると思う。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_014",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I wonder if + 文",
    "japanese": "〜なのかなぁ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜なのかなぁ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I wonder if + 文",
        "example": "I wonder if she's home.",
        "exampleJa": "彼女は家にいるのかなぁ。",
        "speechText": "I wonder if she's home."
      }
    ],
    "changeType": "変化なし",
    "example": "I wonder if she's home.",
    "exampleJa": "彼女は家にいるのかなぁ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_015",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I wonder if I can + 動詞の原形",
    "japanese": "〜できるかなぁ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できるかなぁ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I wonder if I can + 動詞の原形",
        "example": "I wonder if I can finish this today.",
        "exampleJa": "今日中にこれを終わらせられるかなぁ。",
        "speechText": "I wonder if I can finish this today."
      }
    ],
    "changeType": "変化なし",
    "example": "I wonder if I can finish this today.",
    "exampleJa": "今日中にこれを終わらせられるかなぁ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_016",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I wonder if I'll + 動詞の原形",
    "japanese": "〜するのかなぁ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するのかなぁ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I wonder if I'll + 動詞の原形",
        "example": "I wonder if I'll like it.",
        "exampleJa": "気に入るのかなぁ。",
        "speechText": "I wonder if I'll like it."
      }
    ],
    "changeType": "変化なし",
    "example": "I wonder if I'll like it.",
    "exampleJa": "気に入るのかなぁ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_017",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "Let's + 動詞の原形",
    "japanese": "〜しよう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しよう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Let's + 動詞の原形",
        "example": "Let's take a break.",
        "exampleJa": "休憩しよう。",
        "speechText": "Let's take a break."
      }
    ],
    "changeType": "変化なし",
    "example": "Let's take a break.",
    "exampleJa": "休憩しよう。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_018",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "Time to + 動詞の原形",
    "japanese": "さあ〜するか／〜する時間だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "さあ〜するか／〜する時間だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Time to + 動詞の原形",
        "example": "Time to get up!",
        "exampleJa": "さあ、起きるか！",
        "speechText": "Time to get up!"
      }
    ],
    "changeType": "変化なし",
    "example": "Time to get up!",
    "exampleJa": "さあ、起きるか！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_019",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm + 形容詞",
    "japanese": "〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm + 形容詞",
        "example": "I'm tired.",
        "exampleJa": "疲れた。",
        "speechText": "I'm tired."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm tired.",
    "exampleJa": "疲れた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_020",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm still + 形容詞",
    "japanese": "まだ〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm still + 形容詞",
        "example": "I'm still sleepy.",
        "exampleJa": "まだ眠い。",
        "speechText": "I'm still sleepy."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm still sleepy.",
    "exampleJa": "まだ眠い。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_021",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm already + 形容詞",
    "japanese": "もう〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "もう〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm already + 形容詞",
        "example": "I'm already hungry.",
        "exampleJa": "もうお腹が空いた。",
        "speechText": "I'm already hungry."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm already hungry.",
    "exampleJa": "もうお腹が空いた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_022",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm not + 形容詞 + yet",
    "japanese": "まだ〜ではない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜ではない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm not + 形容詞 + yet",
        "example": "I'm not ready yet.",
        "exampleJa": "まだ準備できてない。",
        "speechText": "I'm not ready yet."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm not ready yet.",
    "exampleJa": "まだ準備できてない。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_023",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm a little + 形容詞",
    "japanese": "少し〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "少し〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm a little + 形容詞",
        "example": "I'm a little nervous.",
        "exampleJa": "少し緊張してる。",
        "speechText": "I'm a little nervous."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm a little nervous.",
    "exampleJa": "少し緊張してる。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_024",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm so + 形容詞",
    "japanese": "すごく〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "すごく〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm so + 形容詞",
        "example": "I'm so happy!",
        "exampleJa": "すごく嬉しい！",
        "speechText": "I'm so happy!"
      }
    ],
    "changeType": "変化なし",
    "example": "I'm so happy!",
    "exampleJa": "すごく嬉しい！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_025",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm really + 形容詞",
    "japanese": "本当に〜だ／すごく〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "本当に〜だ／すごく〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm really + 形容詞",
        "example": "I'm really tired.",
        "exampleJa": "本当に疲れた。",
        "speechText": "I'm really tired."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm really tired.",
    "exampleJa": "本当に疲れた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_026",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'm very + 形容詞",
    "japanese": "とても〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "とても〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm very + 形容詞",
        "example": "I'm very busy today.",
        "exampleJa": "今日はとても忙しい。",
        "speechText": "I'm very busy today."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm very busy today.",
    "exampleJa": "今日はとても忙しい。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_027",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'll be + 形容詞",
    "japanese": "〜な状態になるだろう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜な状態になるだろう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'll be + 形容詞",
        "example": "I'll be ready soon.",
        "exampleJa": "もうすぐ準備できるよ。",
        "speechText": "I'll be ready soon."
      }
    ],
    "changeType": "変化なし",
    "example": "I'll be ready soon.",
    "exampleJa": "もうすぐ準備できるよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_028",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "It's + 形容詞",
    "japanese": "それは〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それは〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "It's + 形容詞",
        "example": "It's cold today.",
        "exampleJa": "今日は寒い。",
        "speechText": "It's cold today."
      }
    ],
    "changeType": "変化なし",
    "example": "It's cold today.",
    "exampleJa": "今日は寒い。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_029",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "This is + 形容詞",
    "japanese": "これは〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "これは〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "This is + 形容詞",
        "example": "This is difficult.",
        "exampleJa": "これは難しい。",
        "speechText": "This is difficult."
      }
    ],
    "changeType": "変化なし",
    "example": "This is difficult.",
    "exampleJa": "これは難しい。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_030",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "That's + 形容詞",
    "japanese": "それは〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "それは〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "That's + 形容詞",
        "example": "That's amazing!",
        "exampleJa": "それはすごいね！",
        "speechText": "That's amazing!"
      }
    ],
    "changeType": "変化なし",
    "example": "That's amazing!",
    "exampleJa": "それはすごいね！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_031",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "start + 名詞",
    "japanese": "〜を始める",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を始める",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "start + 名詞",
        "example": "Let's start the lesson.",
        "exampleJa": "レッスンを始めよう。",
        "speechText": "Let's start the lesson."
      }
    ],
    "changeType": "変化なし",
    "example": "Let's start the lesson.",
    "exampleJa": "レッスンを始めよう。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_032",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "start + 動詞のing形",
    "japanese": "〜し始める",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜し始める",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "start + 動詞のing形",
        "example": "I started learning English.",
        "exampleJa": "英語を学び始めた。",
        "speechText": "I started learning English."
      }
    ],
    "changeType": "変化なし",
    "example": "I started learning English.",
    "exampleJa": "英語を学び始めた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_033",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "finish + 名詞",
    "japanese": "〜を終える",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を終える",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "finish + 名詞",
        "example": "I finished my homework.",
        "exampleJa": "宿題が終わった。",
        "speechText": "I finished my homework."
      }
    ],
    "changeType": "変化なし",
    "example": "I finished my homework.",
    "exampleJa": "宿題が終わった。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_034",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "finish + 動詞のing形",
    "japanese": "〜し終える",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜し終える",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "finish + 動詞のing形",
        "example": "I finished cleaning my room.",
        "exampleJa": "部屋の掃除が終わった。",
        "speechText": "I finished cleaning my room."
      }
    ],
    "changeType": "変化なし",
    "example": "I finished cleaning my room.",
    "exampleJa": "部屋の掃除が終わった。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_035",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "keep + 動詞のing形",
    "japanese": "〜し続ける",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜し続ける",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "keep + 動詞のing形",
        "example": "I'll keep practicing.",
        "exampleJa": "練習を続けるよ。",
        "speechText": "I'll keep practicing."
      }
    ],
    "changeType": "変化なし",
    "example": "I'll keep practicing.",
    "exampleJa": "練習を続けるよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_036",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "stop + 動詞のing形",
    "japanese": "〜するのをやめる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するのをやめる",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "stop + 動詞のing形",
        "example": "I stopped watching videos.",
        "exampleJa": "動画を見るのをやめた。",
        "speechText": "I stopped watching videos."
      }
    ],
    "changeType": "変化なし",
    "example": "I stopped watching videos.",
    "exampleJa": "動画を見るのをやめた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_037",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "enjoy + 動詞のing形",
    "japanese": "〜することを楽しむ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜することを楽しむ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "enjoy + 動詞のing形",
        "example": "I enjoy cooking.",
        "exampleJa": "料理するのが楽しい。",
        "speechText": "I enjoy cooking."
      }
    ],
    "changeType": "変化なし",
    "example": "I enjoy cooking.",
    "exampleJa": "料理するのが楽しい。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_038",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "try to + 動詞の原形",
    "japanese": "〜しようとする",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しようとする",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "try to + 動詞の原形",
        "example": "I'll try to wake up early.",
        "exampleJa": "早起きしようと頑張るよ。",
        "speechText": "I'll try to wake up early."
      }
    ],
    "changeType": "変化なし",
    "example": "I'll try to wake up early.",
    "exampleJa": "早起きしようと頑張るよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_039",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "get + 形容詞",
    "japanese": "〜な状態になる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜な状態になる",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "get + 形容詞",
        "example": "I'm getting sleepy.",
        "exampleJa": "眠くなってきた。",
        "speechText": "I'm getting sleepy."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm getting sleepy.",
    "exampleJa": "眠くなってきた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_040",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "動詞 + a lot",
    "japanese": "たくさん〜する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たくさん〜する",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "動詞 + a lot",
        "example": "I walked a lot today.",
        "exampleJa": "今日はたくさん歩いた。",
        "speechText": "I walked a lot today."
      }
    ],
    "changeType": "変化なし",
    "example": "I walked a lot today.",
    "exampleJa": "今日はたくさん歩いた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_041",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "動詞 + a little",
    "japanese": "少し〜する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "少し〜する",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "動詞 + a little",
        "example": "I slept a little.",
        "exampleJa": "少し眠った。",
        "speechText": "I slept a little."
      }
    ],
    "changeType": "変化なし",
    "example": "I slept a little.",
    "exampleJa": "少し眠った。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_042",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "something + 形容詞",
    "japanese": "何か〜なもの",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何か〜なもの",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "something + 形容詞",
        "example": "I want something sweet.",
        "exampleJa": "何か甘いものが欲しい。",
        "speechText": "I want something sweet."
      }
    ],
    "changeType": "変化なし",
    "example": "I want something sweet.",
    "exampleJa": "何か甘いものが欲しい。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_043",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "anything + 形容詞",
    "japanese": "何か〜なもの（疑問文など）",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何か〜なもの（疑問文など）",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "anything + 形容詞",
        "example": "Do you have anything cold?",
        "exampleJa": "何か冷たいものある？",
        "speechText": "Do you have anything cold?"
      }
    ],
    "changeType": "変化なし",
    "example": "Do you have anything cold?",
    "exampleJa": "何か冷たいものある？",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_044",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "some + 数えられない名詞",
    "japanese": "いくらかの〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "いくらかの〜",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "some + 数えられない名詞",
        "example": "I need some water.",
        "exampleJa": "水が少し必要だ。",
        "speechText": "I need some water."
      }
    ],
    "changeType": "変化なし",
    "example": "I need some water.",
    "exampleJa": "水が少し必要だ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_045",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "a little + 数えられない名詞",
    "japanese": "少量の〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "少量の〜",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "a little + 数えられない名詞",
        "example": "I have a little time.",
        "exampleJa": "少し時間がある。",
        "speechText": "I have a little time."
      }
    ],
    "changeType": "変化なし",
    "example": "I have a little time.",
    "exampleJa": "少し時間がある。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_046",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "a lot of + 名詞",
    "japanese": "たくさんの〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たくさんの〜",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "a lot of + 名詞",
        "example": "I have a lot of things to do.",
        "exampleJa": "やることがたくさんある。",
        "speechText": "I have a lot of things to do."
      }
    ],
    "changeType": "変化なし",
    "example": "I have a lot of things to do.",
    "exampleJa": "やることがたくさんある。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_047",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "the 数字-hour one",
    "japanese": "〜時間のやつ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜時間のやつ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "the 数字-hour one",
        "example": "I'll take the two-hour one.",
        "exampleJa": "2時間のやつにするよ。",
        "speechText": "I'll take the two-hour one."
      }
    ],
    "changeType": "変化なし",
    "example": "I'll take the two-hour one.",
    "exampleJa": "2時間のやつにするよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_048",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "There is + 単数名詞・数えられない名詞",
    "japanese": "〜がある",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜がある",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "There is + 単数名詞・数えられない名詞",
        "example": "There's a cat outside.",
        "exampleJa": "外に猫がいるよ。",
        "speechText": "There's a cat outside."
      }
    ],
    "changeType": "変化なし",
    "example": "There's a cat outside.",
    "exampleJa": "外に猫がいるよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_049",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "Is there anything?",
    "japanese": "何かある？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何かある？",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Is there anything?",
        "example": "Is there anything?",
        "exampleJa": "何かある？",
        "speechText": "Is there anything?"
      }
    ],
    "changeType": "変化なし",
    "example": "Is there anything?",
    "exampleJa": "何かある？",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_050",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "wake up",
    "japanese": "目が覚める",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "目が覚める",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "wake up",
        "example": "I woke up at seven.",
        "exampleJa": "7時に目が覚めた。",
        "speechText": "I woke up at seven."
      }
    ],
    "changeType": "変化なし",
    "example": "I woke up at seven.",
    "exampleJa": "7時に目が覚めた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_051",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get up",
    "japanese": "起き上がる",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "起き上がる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "get up",
        "example": "I got up at seven thirty.",
        "exampleJa": "7時半に起きた。",
        "speechText": "I got up at seven thirty."
      }
    ],
    "changeType": "変化なし",
    "example": "I got up at seven thirty.",
    "exampleJa": "7時半に起きた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_052",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "go to bed",
    "japanese": "寝床に入る",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "寝床に入る",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "go to bed",
        "example": "I'm going to bed.",
        "exampleJa": "もう寝るね。",
        "speechText": "I'm going to bed."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm going to bed.",
    "exampleJa": "もう寝るね。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_053",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "fall asleep",
    "japanese": "眠りにつく",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "眠りにつく",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "fall asleep",
        "example": "I fell asleep around midnight.",
        "exampleJa": "夜中の12時ごろに眠った。",
        "speechText": "I fell asleep around midnight."
      }
    ],
    "changeType": "変化なし",
    "example": "I fell asleep around midnight.",
    "exampleJa": "夜中の12時ごろに眠った。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_054",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get out of bed",
    "japanese": "ベッドから出る",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "ベッドから出る",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "get out of bed",
        "example": "I got out of bed at eight.",
        "exampleJa": "8時にベッドから出た。",
        "speechText": "I got out of bed at eight."
      }
    ],
    "changeType": "変化なし",
    "example": "I got out of bed at eight.",
    "exampleJa": "8時にベッドから出た。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_055",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get home",
    "japanese": "家に帰り着く",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "家に帰り着く",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "get home",
        "example": "I just got home.",
        "exampleJa": "たった今、家に着いた。",
        "speechText": "I just got home."
      }
    ],
    "changeType": "変化なし",
    "example": "I just got home.",
    "exampleJa": "たった今、家に着いた。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_056",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "be home",
    "japanese": "家にいる",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "家にいる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "be home",
        "example": "I'll be home all day.",
        "exampleJa": "今日は一日中家にいるよ。",
        "speechText": "I'll be home all day."
      }
    ],
    "changeType": "変化なし",
    "example": "I'll be home all day.",
    "exampleJa": "今日は一日中家にいるよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_057",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "go to the bathroom",
    "japanese": "トイレに行く",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "トイレに行く",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "go to the bathroom",
        "example": "I need to go to the bathroom.",
        "exampleJa": "トイレに行きたい。",
        "speechText": "I need to go to the bathroom."
      }
    ],
    "changeType": "変化なし",
    "example": "I need to go to the bathroom.",
    "exampleJa": "トイレに行きたい。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_058",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "take a bath / shower",
    "japanese": "お風呂に入る／シャワーを浴びる",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "お風呂に入る／シャワーを浴びる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "原形・現在形",
        "formName": "take a bath",
        "example": "I usually take a bath at night.",
        "exampleJa": "普段は夜にお風呂に入るよ。",
        "speechText": "I usually take a bath at night."
      },
      {
        "label": "三人称単数現在",
        "formName": "takes a shower",
        "example": "She takes a shower every morning.",
        "exampleJa": "彼女は毎朝シャワーを浴びるよ。",
        "speechText": "She takes a shower every morning."
      },
      {
        "label": "過去形",
        "formName": "took a bath",
        "example": "I took a bath last night.",
        "exampleJa": "昨夜お風呂に入ったよ。",
        "speechText": "I took a bath last night."
      },
      {
        "label": "過去分詞",
        "formName": "taken a shower",
        "example": "I've already taken a shower.",
        "exampleJa": "もうシャワーは浴びたよ。",
        "speechText": "I've already taken a shower."
      },
      {
        "label": "ing形",
        "formName": "taking a bath",
        "example": "I'm taking a bath right now.",
        "exampleJa": "今お風呂に入ってるところ。",
        "speechText": "I'm taking a bath right now."
      }
    ],
    "changeType": "不規則変化（take → took → taken）",
    "example": "I usually take a bath at night.",
    "exampleJa": "普段は夜にお風呂に入るよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_060",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "take a break / nap",
    "japanese": "休憩する／昼寝する",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "休憩する／昼寝する",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "原形・現在形",
        "formName": "take a break",
        "example": "I usually take a break around three.",
        "exampleJa": "普段は3時ごろに休憩するよ。",
        "speechText": "I usually take a break around three."
      },
      {
        "label": "三人称単数現在",
        "formName": "takes a nap",
        "example": "He takes a nap after lunch.",
        "exampleJa": "彼は昼食のあとに昼寝するよ。",
        "speechText": "He takes a nap after lunch."
      },
      {
        "label": "過去形",
        "formName": "took a break",
        "example": "I took a break a little while ago.",
        "exampleJa": "さっき少し休憩したよ。",
        "speechText": "I took a break a little while ago."
      },
      {
        "label": "過去分詞",
        "formName": "taken a nap",
        "example": "I've already taken a nap today.",
        "exampleJa": "今日はもう昼寝したよ。",
        "speechText": "I've already taken a nap today."
      },
      {
        "label": "ing形",
        "formName": "taking a break",
        "example": "I'm taking a break right now.",
        "exampleJa": "今休憩してるところ。",
        "speechText": "I'm taking a break right now."
      }
    ],
    "changeType": "不規則変化（take → took → taken）",
    "example": "I usually take a break around three.",
    "exampleJa": "普段は3時ごろに休憩するよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_062",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "have breakfast / lunch / dinner",
    "japanese": "朝食・昼食・夕食を食べる",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "朝食・昼食・夕食を食べる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "原形・現在形",
        "formName": "have breakfast",
        "example": "I usually have breakfast at 8.",
        "exampleJa": "普段は8時に朝ごはんを食べるよ。",
        "speechText": "I usually have breakfast at 8."
      },
      {
        "label": "三人称単数現在",
        "formName": "has lunch",
        "example": "She has lunch at noon.",
        "exampleJa": "彼女は正午にお昼ごはんを食べるよ。",
        "speechText": "She has lunch at noon."
      },
      {
        "label": "過去形",
        "formName": "had dinner",
        "example": "I had dinner with my friend yesterday.",
        "exampleJa": "昨日、友達と夕食を食べたよ。",
        "speechText": "I had dinner with my friend yesterday."
      },
      {
        "label": "過去分詞",
        "formName": "had breakfast",
        "example": "I've already had breakfast.",
        "exampleJa": "もう朝ごはんは食べたよ。",
        "speechText": "I've already had breakfast."
      },
      {
        "label": "ing形",
        "formName": "having lunch",
        "example": "I'm having lunch right now.",
        "exampleJa": "今、お昼ごはんを食べてるところ。",
        "speechText": "I'm having lunch right now."
      }
    ],
    "changeType": "不規則変化（have → had → had）",
    "example": "I usually have breakfast at 8.",
    "exampleJa": "普段は8時に朝ごはんを食べるよ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_065",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "make dinner",
    "japanese": "夕食を作る",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "夕食を作る",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "make dinner",
        "example": "I'm making dinner.",
        "exampleJa": "夕食を作ってる。",
        "speechText": "I'm making dinner."
      }
    ],
    "changeType": "変化なし",
    "example": "I'm making dinner.",
    "exampleJa": "夕食を作ってる。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_066",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "start work",
    "japanese": "仕事を始める",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "仕事を始める",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "start work",
        "example": "I start work at nine.",
        "exampleJa": "9時に仕事を始める。",
        "speechText": "I start work at nine."
      }
    ],
    "changeType": "変化なし",
    "example": "I start work at nine.",
    "exampleJa": "9時に仕事を始める。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_067",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "finish work",
    "japanese": "仕事を終える",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "仕事を終える",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "finish work",
        "example": "I finished work early.",
        "exampleJa": "早めに仕事が終わった。",
        "speechText": "I finished work early."
      }
    ],
    "changeType": "変化なし",
    "example": "I finished work early.",
    "exampleJa": "早めに仕事が終わった。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_068",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "pick it up",
    "japanese": "それを拾う",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "それを拾う",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "pick it up",
        "example": "Can you pick it up?",
        "exampleJa": "それを拾ってくれる？",
        "speechText": "Can you pick it up?"
      }
    ],
    "changeType": "変化なし",
    "example": "Can you pick it up?",
    "exampleJa": "それを拾ってくれる？",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_069",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "find it",
    "japanese": "それを見つける",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "それを見つける",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "find it",
        "example": "I can't find it.",
        "exampleJa": "それが見つからない。",
        "speechText": "I can't find it."
      }
    ],
    "changeType": "変化なし",
    "example": "I can't find it.",
    "exampleJa": "それが見つからない。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_070",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get started",
    "japanese": "取りかかる",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "取りかかる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "get started",
        "example": "Let's get started.",
        "exampleJa": "さあ、取りかかろう。",
        "speechText": "Let's get started."
      }
    ],
    "changeType": "変化なし",
    "example": "Let's get started.",
    "exampleJa": "さあ、取りかかろう。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_071",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get ready",
    "japanese": "準備する",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "準備する",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "get ready",
        "example": "I need to get ready.",
        "exampleJa": "準備しなきゃ。",
        "speechText": "I need to get ready."
      }
    ],
    "changeType": "変化なし",
    "example": "I need to get ready.",
    "exampleJa": "準備しなきゃ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_072",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Alright!",
    "japanese": "よし！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "よし！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Alright!",
        "example": "Alright! Let's go.",
        "exampleJa": "よし！行こう。",
        "speechText": "Alright! Let's go."
      }
    ],
    "changeType": "変化なし",
    "example": "Alright! Let's go.",
    "exampleJa": "よし！行こう。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_073",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Here we go!",
    "japanese": "さあ、始めるぞ！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "さあ、始めるぞ！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Here we go!",
        "example": "Here we go!",
        "exampleJa": "さあ、始めるぞ！",
        "speechText": "Here we go!"
      }
    ],
    "changeType": "変化なし",
    "example": "Here we go!",
    "exampleJa": "さあ、始めるぞ！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_074",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Let's do this!",
    "japanese": "よし、やるぞ！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "よし、やるぞ！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Let's do this!",
        "example": "Let's do this!",
        "exampleJa": "よし、やるぞ！",
        "speechText": "Let's do this!"
      }
    ],
    "changeType": "変化なし",
    "example": "Let's do this!",
    "exampleJa": "よし、やるぞ！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_075",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Let's get started!",
    "japanese": "さあ、始めよう！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "さあ、始めよう！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Let's get started!",
        "example": "Let's get started!",
        "exampleJa": "さあ、始めよう！",
        "speechText": "Let's get started!"
      }
    ],
    "changeType": "変化なし",
    "example": "Let's get started!",
    "exampleJa": "さあ、始めよう！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_076",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "I'm back!",
    "japanese": "戻ったよ！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "戻ったよ！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I'm back!",
        "example": "I'm back!",
        "exampleJa": "戻ったよ！",
        "speechText": "I'm back!"
      }
    ],
    "changeType": "変化なし",
    "example": "I'm back!",
    "exampleJa": "戻ったよ！",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_077",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Oh no!",
    "japanese": "あっ、しまった！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "あっ、しまった！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "Oh no!",
        "example": "Oh no! I forgot my keys.",
        "exampleJa": "しまった！鍵を忘れた。",
        "speechText": "Oh no! I forgot my keys."
      }
    ],
    "changeType": "変化なし",
    "example": "Oh no! I forgot my keys.",
    "exampleJa": "しまった！鍵を忘れた。",
    "newDailyExpressions": true
  }
];
