// Flashcards database
const rawDatabase = [
  {
    "id": "exp_daily_20261208_001",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I think I'll (just) + 動詞",
    "japanese": "下記参照",
    "senses": [
      {
        "pos": "表現",
        "meaning": "下記参照",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "基本形（〜しよっと／〜しようかな／〜しようと思う）",
        "formName": "基本形（〜しよっと／〜しようかな／〜しようと思う）",
        "example": "I think I'll stay home.",
        "exampleJa": "家にいようかな。",
        "speechText": "I think I'll stay home.",
        "examples": [
          {
            "example": "I think I'll stay home.",
            "exampleJa": "家にいようかな。"
          },
          {
            "example": "I think I'll go to bed early.",
            "exampleJa": "早めに寝ようかな。"
          }
        ],
        "reviewKey": "basic",
        "reviewPattern": "I think I'll + 動詞",
        "reviewMeaning": "〜しよっと／〜しようかな／〜しようと思う"
      },
      {
        "label": "just（〜でもしようかな／〜するだけにしよう）",
        "formName": "just（〜でもしようかな／〜するだけにしよう）",
        "example": "I think I'll just stay home.",
        "exampleJa": "家にいることにしようかな。",
        "speechText": "I think I'll just stay home.",
        "examples": [
          {
            "example": "I think I'll just stay home.",
            "exampleJa": "家にいることにしようかな。"
          },
          {
            "example": "I think I'll just take a break.",
            "exampleJa": "ちょっと休憩でもしようかな。"
          }
        ],
        "reviewKey": "just",
        "reviewPattern": "I think I'll just + 動詞",
        "reviewMeaning": "〜でもしようかな／〜するだけにしよう"
      }
    ],
    "example": "I think I'll stay home.",
    "exampleJa": "家にいようかな。",
    "newDailyExpressions": true,
    "beginnerTip": "自分がこれからすることを、その場で決めたり、柔らかく伝えたりするときに使う。\n\njustを加えると、ほかの選択肢ではなく、それだけにしようというニュアンスが加わる。",
    "splitReview": true,
    "tipTable": [
      [
        "表現",
        "ニュアンス"
      ],
      [
        "I'll",
        "〜するよ"
      ],
      [
        "I think I'll",
        "〜しようかな"
      ],
      [
        "I think I'll just",
        "〜でもしようかな／〜だけにしよう"
      ],
      [
        "Maybe I'll",
        "〜するかも"
      ]
    ],
    "relatedIds": [
      "exp_daily_20261208_013"
    ],
    "themes": [
      "行動",
      "思考・判断"
    ]
  },
  {
    "id": "exp_daily_20261208_003",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I just + 動詞(過去形)",
    "japanese": "たった今〜した／さっき〜した／ちょうど〜した",
    "senses": [
      {
        "pos": "表現",
        "meaning": "たった今〜した／さっき〜した／ちょうど〜した",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I just got home.",
        "exampleJa": "たった今、家に着いたよ。",
        "speechText": "I just got home.",
        "examples": [
          {
            "example": "I just got home.",
            "exampleJa": "たった今、家に着いたよ。"
          },
          {
            "example": "I just took a shower.",
            "exampleJa": "さっきシャワーを浴びたよ。"
          },
          {
            "example": "I just ate.",
            "exampleJa": "さっき食べたばかりだよ。"
          }
        ]
      }
    ],
    "example": "I just got home.",
    "exampleJa": "たった今、家に着いたよ。",
    "newDailyExpressions": true,
    "themes": [
      "時間・頻度"
    ]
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
        "label": "現在形",
        "formName": "現在形",
        "example": "I want some coffee.",
        "exampleJa": "コーヒーが欲しいな。",
        "speechText": "I want some coffee.",
        "group": "現在形"
      },
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "She wants a new phone.",
        "exampleJa": "彼女は新しいスマホが欲しいんだ。",
        "speechText": "She wants a new phone.",
        "group": "現在形"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I wanted some ice cream.",
        "exampleJa": "アイスが欲しかったんだ。",
        "speechText": "I wanted some ice cream.",
        "group": "過去形"
      },
      {
        "label": "過去分詞",
        "formName": "過去分詞",
        "example": "I've always wanted a dog.",
        "exampleJa": "ずっと犬が欲しかったんだ。",
        "speechText": "I've always wanted a dog."
      },
      {
        "label": "ing形",
        "formName": "ing形",
        "example": "I've been wanting a new bag.",
        "exampleJa": "最近ずっと新しいバッグが欲しいと思ってるんだ。",
        "speechText": "I've been wanting a new bag."
      }
    ],
    "example": "I want some coffee.",
    "exampleJa": "コーヒーが欲しいな。",
    "newDailyExpressions": true,
    "relatedIds": [
      "exp_daily_20261208_005"
    ],
    "themes": [
      "気持ち・感情"
    ]
  },
  {
    "id": "exp_daily_20261208_005",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I want to + 動詞",
    "japanese": "〜したい／〜したくない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜したい／〜したくない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I wanna go outside.",
        "exampleJa": "外に出たいな。",
        "speechText": "I wanna go outside.",
        "examples": [
          {
            "example": "I wanna go outside.",
            "exampleJa": "外に出たいな。"
          },
          {
            "example": "She wants to travel abroad.",
            "exampleJa": "彼女は海外旅行に行きたいんだ。"
          },
          {
            "example": "I don't wanna go out.",
            "exampleJa": "出かけたくないな。"
          },
          {
            "example": "She doesn't want to leave yet.",
            "exampleJa": "彼女はまだ帰りたくないんだ。"
          },
          {
            "example": "Do you wanna go out?",
            "exampleJa": "出かけたい？"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I wanted to call you yesterday.",
        "exampleJa": "昨日、電話したかったんだ。",
        "speechText": "I wanted to call you yesterday.",
        "examples": [
          {
            "example": "I wanted to call you yesterday.",
            "exampleJa": "昨日、電話したかったんだ。"
          },
          {
            "example": "I didn't want to wake up early.",
            "exampleJa": "早起きしたくなかったんだ。"
          }
        ]
      },
      {
        "label": "過去分詞",
        "formName": "過去分詞",
        "example": "I've always wanted to visit New York.",
        "exampleJa": "ずっとニューヨークに行ってみたかったんだ。",
        "speechText": "I've always wanted to visit New York.",
        "examples": [
          {
            "example": "I've always wanted to visit New York.",
            "exampleJa": "ずっとニューヨークに行ってみたかったんだ。"
          }
        ]
      },
      {
        "label": "ing形",
        "formName": "ing形",
        "example": "I've been wanting to try this.",
        "exampleJa": "ずっとこれを試してみたいと思ってたんだ。",
        "speechText": "I've been wanting to try this.",
        "examples": [
          {
            "example": "I've been wanting to try this.",
            "exampleJa": "ずっとこれを試してみたいと思ってたんだ。"
          }
        ]
      }
    ],
    "example": "I wanna go outside.",
    "exampleJa": "外に出たいな。",
    "newDailyExpressions": true,
    "beginnerTip": "want toのくだけた話し言葉は「wanna」。wants toやwanted toの代わりには使えない。\n\n否定文の文末にanymoreを付けると「もう〜したくない」という意味になる。",
    "meaningRows": [
      [
        "肯定",
        "〜したい"
      ],
      [
        "否定",
        "〜したくない"
      ]
    ],
    "tipExamples": [
      {
        "example": "I don't wanna wait anymore.",
        "exampleJa": "もう待ちたくない。"
      }
    ],
    "relatedIds": [
      "exp_daily_20261208_004"
    ],
    "themes": [
      "気持ち・感情"
    ]
  },
  {
    "id": "exp_daily_20261209_078",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I have to + 動詞",
    "japanese": "〜しなきゃ／〜しなければならない／〜しなくてもいい／〜する必要はない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しなきゃ／〜しなければならない／〜しなくてもいい／〜する必要はない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I have to get ready.",
        "exampleJa": "準備しなきゃ。",
        "speechText": "I have to get ready.",
        "examples": [
          {
            "example": "I have to get ready.",
            "exampleJa": "準備しなきゃ。"
          },
          {
            "example": "She has to wake up early.",
            "exampleJa": "彼女は早起きしなきゃいけない。"
          },
          {
            "example": "I don't have to get up early tomorrow.",
            "exampleJa": "明日は早起きしなくてもいい。"
          },
          {
            "example": "Do I have to book in advance?",
            "exampleJa": "事前に予約しなきゃいけない？"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I had to wait for an hour.",
        "exampleJa": "1時間待たなきゃいけなかった。",
        "speechText": "I had to wait for an hour.",
        "examples": [
          {
            "example": "I had to wait for an hour.",
            "exampleJa": "1時間待たなきゃいけなかった。"
          },
          {
            "example": "I didn't have to pay.",
            "exampleJa": "お金を払う必要はなかった。"
          }
        ]
      }
    ],
    "example": "I have to get ready.",
    "exampleJa": "準備しなきゃ。",
    "newDailyExpressions": true,
    "beginnerTip": "gottaはhave got toのくだけた話し言葉で、have toとほぼ同じ意味で使える。\n\ndon't have toは「〜してはいけない」ではなく「〜しなくてもいい」という意味になる。",
    "meaningRows": [
      [
        "肯定",
        "〜しなきゃ／〜しなければならない"
      ],
      [
        "否定",
        "〜しなくてもいい／〜する必要はない"
      ]
    ],
    "relatedIds": [
      "exp_daily_20261208_009"
    ],
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_009",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I've got to + 動詞",
    "japanese": "〜しなきゃ／〜しなくちゃ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しなきゃ／〜しなくちゃ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I've got to get ready.",
        "exampleJa": "準備しなきゃ。",
        "speechText": "I've got to get ready.",
        "examples": [
          {
            "example": "I've got to get ready.",
            "exampleJa": "準備しなきゃ。"
          },
          {
            "example": "I gotta go!",
            "exampleJa": "もう行かなきゃ！"
          }
        ]
      }
    ],
    "example": "I've got to get ready.",
    "exampleJa": "準備しなきゃ。",
    "newDailyExpressions": true,
    "beginnerTip": "have toと比べて、今の状況で必要だと感じている印象が強くなることもある。\n\ngottaはhave got toのくだけた話し言葉で、正式な文章では避ける。",
    "relatedIds": [
      "exp_daily_20261209_078"
    ],
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_010",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I can + 動詞",
    "japanese": "〜できる／〜できない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜できる／〜できない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I can speak a little English.",
        "exampleJa": "英語を少し話せるよ。",
        "speechText": "I can speak a little English.",
        "examples": [
          {
            "example": "I can speak a little English.",
            "exampleJa": "英語を少し話せるよ。"
          },
          {
            "example": "I can't sleep.",
            "exampleJa": "眠れない。"
          },
          {
            "example": "Can you speak English?",
            "exampleJa": "英語を話せる？"
          }
        ],
        "reviewKey": "now",
        "reviewPattern": "I can + 動詞",
        "reviewMeaning": "〜できる／〜できない"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I could swim when I was a kid.",
        "exampleJa": "子どもの頃は泳げたよ。",
        "speechText": "I could swim when I was a kid.",
        "examples": [
          {
            "example": "I could swim when I was a kid.",
            "exampleJa": "子どもの頃は泳げたよ。"
          },
          {
            "example": "I couldn't sleep last night.",
            "exampleJa": "昨夜は眠れなかった。"
          }
        ],
        "reviewKey": "past",
        "reviewPattern": "I could + 動詞",
        "reviewMeaning": "〜できた／〜できなかった"
      }
    ],
    "example": "I can speak a little English.",
    "exampleJa": "英語を少し話せるよ。",
    "newDailyExpressions": true,
    "splitReview": true,
    "meaningRows": [
      [
        "肯定",
        "〜できる"
      ],
      [
        "否定",
        "〜できない"
      ]
    ],
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_012",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "What should I / we + 動詞?",
    "japanese": "何を〜しようかな？／何を〜すればいい？",
    "senses": [
      {
        "pos": "表現",
        "meaning": "何を〜しようかな？／何を〜すればいい？",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "I",
        "formName": "I",
        "example": "What should I eat?",
        "exampleJa": "何を食べようかな？",
        "speechText": "What should I eat?",
        "examples": [
          {
            "example": "What should I eat?",
            "exampleJa": "何を食べようかな？"
          },
          {
            "example": "What should I do?",
            "exampleJa": "どうすればいい？"
          }
        ],
        "reviewKey": "i",
        "reviewPattern": "What should I + 動詞?",
        "reviewMeaning": "何を〜しようかな？／何を〜すればいい？"
      },
      {
        "label": "we",
        "formName": "we",
        "example": "What should we eat?",
        "exampleJa": "何を食べようか？",
        "speechText": "What should we eat?",
        "examples": [
          {
            "example": "What should we eat?",
            "exampleJa": "何を食べようか？"
          },
          {
            "example": "What should we do?",
            "exampleJa": "どうしようか？"
          }
        ],
        "reviewKey": "we",
        "reviewPattern": "What should we + 動詞?",
        "reviewMeaning": "何を〜しようか？／何を〜すればいい？"
      }
    ],
    "example": "What should I eat?",
    "exampleJa": "何を食べようかな？",
    "newDailyExpressions": true,
    "splitReview": true,
    "themes": [
      "思考・判断",
      "依頼・提案"
    ]
  },
  {
    "id": "exp_daily_20261208_013",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I think + 文",
    "japanese": "〜だと思う／〜だとは思わない／〜ではないと思う",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だと思う／〜だとは思わない／〜ではないと思う",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I think it's going to rain.",
        "exampleJa": "雨が降ると思う。",
        "speechText": "I think it's going to rain.",
        "examples": [
          {
            "example": "I think it's going to rain.",
            "exampleJa": "雨が降ると思う。"
          },
          {
            "example": "She thinks it's a good idea.",
            "exampleJa": "彼女はいい考えだと思っている。"
          },
          {
            "example": "I don't think it'll rain.",
            "exampleJa": "雨は降らないと思う。"
          },
          {
            "example": "Do you think it'll rain?",
            "exampleJa": "雨が降ると思う？"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I thought you were busy.",
        "exampleJa": "忙しいと思ってたよ。",
        "speechText": "I thought you were busy.",
        "examples": [
          {
            "example": "I thought you were busy.",
            "exampleJa": "忙しいと思ってたよ。"
          },
          {
            "example": "I didn't think it would rain.",
            "exampleJa": "雨が降るとは思わなかった。"
          }
        ]
      }
    ],
    "example": "I think it's going to rain.",
    "exampleJa": "雨が降ると思う。",
    "newDailyExpressions": true,
    "beginnerTip": "「〜ではないと思う」と伝える場合、I don't think + 肯定文 を使う方が自然。",
    "meaningRows": [
      [
        "肯定",
        "〜だと思う"
      ],
      [
        "否定",
        "〜だとは思わない／〜ではないと思う"
      ]
    ],
    "relatedIds": [
      "exp_daily_20261208_001"
    ],
    "themes": [
      "思考・判断"
    ]
  },
  {
    "id": "exp_daily_20261208_014",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I wonder if + 文",
    "japanese": "〜なのかなぁ／〜するのかなぁ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜なのかなぁ／〜するのかなぁ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "基本形",
        "formName": "基本形",
        "example": "I wonder if she's home.",
        "exampleJa": "彼女は家にいるのかなぁ。",
        "speechText": "I wonder if she's home.",
        "examples": [
          {
            "example": "I wonder if she's home.",
            "exampleJa": "彼女は家にいるのかなぁ。"
          },
          {
            "example": "I wonder if she got home safely.",
            "exampleJa": "彼女は無事に家に着いたのかなぁ。",
            "emphasis": [
              "got"
            ]
          },
          {
            "example": "I wondered if she was home.",
            "exampleJa": "彼女は家にいるのかなと思った。",
            "emphasis": [
              "wondered"
            ]
          }
        ],
        "reviewKey": "basic",
        "reviewPattern": "I wonder if + 文",
        "reviewMeaning": "〜なのかなぁ"
      },
      {
        "label": "can（〜できるかなぁ）",
        "formName": "can（〜できるかなぁ）",
        "example": "I wonder if I can finish this today.",
        "exampleJa": "今日中にこれを終わらせられるかなぁ。",
        "speechText": "I wonder if I can finish this today.",
        "reviewKey": "can",
        "reviewPattern": "I wonder if I can + 動詞",
        "reviewMeaning": "〜できるかなぁ"
      },
      {
        "label": "will（〜するのかなぁ／〜になるのかなぁ）",
        "formName": "will（〜するのかなぁ／〜になるのかなぁ）",
        "example": "I wonder if I'll like it.",
        "exampleJa": "気に入るのかなぁ。",
        "speechText": "I wonder if I'll like it.",
        "examples": [
          {
            "example": "I wonder if I'll like it.",
            "exampleJa": "気に入るのかなぁ。"
          },
          {
            "example": "I wonder if it'll rain tomorrow.",
            "exampleJa": "明日は雨が降るのかなぁ。"
          }
        ],
        "reviewKey": "i_will",
        "reviewPattern": "I wonder if + 主語 + will + 動詞",
        "reviewMeaning": "〜するのかなぁ／〜になるのかなぁ"
      }
    ],
    "example": "I wonder if she's home.",
    "exampleJa": "彼女は家にいるのかなぁ。",
    "newDailyExpressions": true,
    "splitReview": true,
    "beginnerTip": "wonderを過去形にすると、疑問に思った時点が過去になる。ifの後ろだけを過去形にすると、過去の出来事について今疑問に思っていることを表す。",
    "themes": [
      "思考・判断"
    ]
  },
  {
    "id": "exp_daily_20261208_017",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "Let's + 動詞",
    "japanese": "〜しよう／〜するのはやめよう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しよう／〜するのはやめよう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "肯定",
        "formName": "肯定",
        "example": "Let's go out today.",
        "exampleJa": "今日は出かけよう。",
        "speechText": "Let's go out today.",
        "reviewPattern": "Let's + 動詞",
        "reviewKey": "positive",
        "examples": [
          {
            "example": "Let's go out today.",
            "exampleJa": "今日は出かけよう。"
          },
          {
            "example": "Let's take a break.",
            "exampleJa": "休憩しよう。"
          }
        ],
        "reviewMeaning": "〜しよう"
      },
      {
        "label": "否定",
        "formName": "否定",
        "example": "Let's not go out today.",
        "exampleJa": "今日は出かけるのはやめよう。",
        "speechText": "Let's not go out today.",
        "reviewPattern": "Let's not + 動詞",
        "reviewKey": "negative",
        "examples": [
          {
            "example": "Let's not go out today.",
            "exampleJa": "今日は出かけるのはやめよう。"
          },
          {
            "example": "Let's not take a break.",
            "exampleJa": "休憩するのはやめよう。"
          }
        ],
        "reviewMeaning": "〜するのはやめよう"
      }
    ],
    "example": "Let's go out today.",
    "exampleJa": "今日は出かけよう。",
    "newDailyExpressions": true,
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_074"
    ],
    "meaningRows": [
      [
        "肯定",
        "〜しよう"
      ],
      [
        "否定",
        "〜するのはやめよう"
      ]
    ],
    "plainFormHeadings": true,
    "themes": [
      "依頼・提案"
    ]
  },
  {
    "id": "exp_daily_20261208_018",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "Time to + 動詞",
    "japanese": "さあ〜するか／〜する時間だ／そろそろ〜しよう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "さあ〜するか／〜する時間だ／そろそろ〜しよう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "Time to get up!",
        "exampleJa": "さあ、起きるか！",
        "speechText": "Time to get up!"
      },
      {
        "label": "例文",
        "formName": "例文",
        "example": "Time to go to bed.",
        "exampleJa": "そろそろ寝よう。",
        "speechText": "Time to go to bed."
      },
      {
        "label": "例文",
        "formName": "例文",
        "example": "It's time to go.",
        "exampleJa": "もう行く時間だよ。",
        "speechText": "It's time to go."
      }
    ],
    "example": "Time to get up!",
    "exampleJa": "さあ、起きるか！",
    "newDailyExpressions": true,
    "beginnerTip": "It's time to ... の It's を省略した形。独り言や相手に行動を促すときに使える。",
    "themes": [
      "行動",
      "時間・頻度"
    ]
  },
  {
    "id": "exp_daily_20261208_019",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "主語(人) + be + 形容詞",
    "japanese": "〜だ／〜である",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だ／〜である",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I'm tired.",
        "exampleJa": "疲れた。",
        "speechText": "I'm tired.",
        "examples": [
          {
            "example": "I'm tired.",
            "exampleJa": "疲れた。"
          },
          {
            "example": "I'm not hungry.",
            "exampleJa": "お腹は空いていない。"
          },
          {
            "example": "Are you sleepy?",
            "exampleJa": "眠い？"
          }
        ],
        "reviewKey": "present",
        "reviewPattern": "主語(人) + be(現在形) + 形容詞",
        "reviewMeaning": "〜だ／〜ではない"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I was tired yesterday.",
        "exampleJa": "昨日は疲れていた。",
        "speechText": "I was tired yesterday.",
        "examples": [
          {
            "example": "I was tired yesterday.",
            "exampleJa": "昨日は疲れていた。"
          },
          {
            "example": "I wasn't hungry.",
            "exampleJa": "お腹は空いていなかった。"
          },
          {
            "example": "Were you sleepy?",
            "exampleJa": "眠かった？"
          }
        ],
        "reviewKey": "past",
        "reviewPattern": "主語(人) + be(過去形) + 形容詞",
        "reviewMeaning": "〜だった／〜ではなかった"
      }
    ],
    "example": "I'm tired.",
    "exampleJa": "疲れた。",
    "newDailyExpressions": true,
    "relatedIds": [
      "exp_daily_20261208_028",
      "exp_daily_20261208_039",
      "exp_daily_20261208_023"
    ],
    "meaningRows": [
      [
        "肯定",
        "〜だ／〜である"
      ],
      [
        "否定",
        "〜ではない"
      ]
    ],
    "splitReview": true,
    "themes": [
      "体調・状態"
    ]
  },
  {
    "id": "exp_daily_20261208_028",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "主語(物・状況) + be + 形容詞",
    "japanese": "〜だ／これは〜だ／それは〜だ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜だ／これは〜だ／それは〜だ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "it",
        "formName": "it",
        "example": "It's cold today.",
        "exampleJa": "今日は寒い。",
        "speechText": "It's cold today.",
        "group": "it",
        "groupNote": "天気・状況・すでに話題になっているもの",
        "tense": "現在",
        "reviewPattern": "It's + 形容詞",
        "reviewKey": "it_now",
        "reviewMeaning": "〜だ"
      },
      {
        "label": "it",
        "formName": "it",
        "example": "It was cold yesterday.",
        "exampleJa": "昨日は寒かった。",
        "speechText": "It was cold yesterday.",
        "group": "it",
        "groupNote": "天気・状況・すでに話題になっているもの",
        "tense": "過去",
        "reviewPattern": "It was + 形容詞",
        "reviewKey": "it_past",
        "reviewMeaning": "〜だった"
      },
      {
        "label": "this",
        "formName": "this",
        "example": "This is delicious.",
        "exampleJa": "これ、おいしい。",
        "speechText": "This is delicious.",
        "group": "this",
        "groupNote": "手元や目の前にあるものなど",
        "tense": "現在",
        "reviewPattern": "This is + 形容詞",
        "reviewKey": "this_now",
        "reviewMeaning": "これは〜だ"
      },
      {
        "label": "this",
        "formName": "this",
        "example": "This was delicious.",
        "exampleJa": "これ、おいしかった。",
        "speechText": "This was delicious.",
        "group": "this",
        "groupNote": "手元や目の前にあるものなど",
        "tense": "過去",
        "reviewPattern": "This was + 形容詞",
        "reviewKey": "this_past",
        "reviewMeaning": "これは〜だった"
      },
      {
        "label": "that",
        "formName": "that",
        "example": "That's amazing!",
        "exampleJa": "それはすごいね！",
        "speechText": "That's amazing!",
        "group": "that",
        "groupNote": "離れたものや相手の話に対する反応など",
        "tense": "現在",
        "reviewPattern": "That's + 形容詞",
        "reviewKey": "that_now",
        "reviewMeaning": "それは〜だ"
      },
      {
        "label": "that",
        "formName": "that",
        "example": "That was amazing!",
        "exampleJa": "あれはすごかったね！",
        "speechText": "That was amazing!",
        "group": "that",
        "groupNote": "離れたものや相手の話に対する反応など",
        "tense": "過去",
        "reviewPattern": "That was + 形容詞",
        "reviewKey": "that_past",
        "reviewMeaning": "それは〜だった"
      }
    ],
    "example": "It's cold today.",
    "exampleJa": "今日は寒い。",
    "newDailyExpressions": true,
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_019",
      "exp_daily_20261208_039"
    ],
    "themes": [
      "体調・状態"
    ]
  },
  {
    "id": "exp_daily_20261208_020",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "still / already",
    "japanese": "まだ〜／もう〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜／もう〜",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "be + still / already + 形容詞",
        "formName": "be + still / already + 形容詞",
        "example": "I'm still hungry.",
        "exampleJa": "まだお腹が空いている。",
        "speechText": "I'm still hungry.",
        "group": "be + still / already + 形容詞",
        "reviewPattern": "be + still + 形容詞",
        "reviewKey": "1",
        "reviewMeaning": "まだ〜だ"
      },
      {
        "label": "be + still / already + 形容詞",
        "formName": "be + still / already + 形容詞",
        "example": "I'm already hungry.",
        "exampleJa": "もうお腹が空いた。",
        "speechText": "I'm already hungry.",
        "group": "be + still / already + 形容詞",
        "reviewPattern": "be + already + 形容詞",
        "reviewKey": "2",
        "reviewMeaning": "もう〜だ"
      },
      {
        "label": "still / already + 動詞",
        "formName": "still / already + 動詞",
        "example": "You still have time.",
        "exampleJa": "まだ時間があるよ。",
        "speechText": "You still have time.",
        "group": "still / already + 動詞",
        "reviewPattern": "still + 動詞",
        "reviewKey": "3",
        "reviewMeaning": "まだ〜する／今も〜する"
      },
      {
        "label": "still / already + 動詞",
        "formName": "still / already + 動詞",
        "example": "You already have time.",
        "exampleJa": "もう時間はあるよ。",
        "speechText": "You already have time.",
        "group": "still / already + 動詞",
        "reviewPattern": "already + 動詞",
        "reviewKey": "4",
        "reviewMeaning": "もう〜する／すでに〜する"
      },
      {
        "label": "be + still / already + 動詞ing",
        "formName": "be + still / already + 動詞ing",
        "example": "He's still working.",
        "exampleJa": "彼はまだ仕事をしている。",
        "speechText": "He's still working.",
        "group": "be + still / already + 動詞ing",
        "reviewPattern": "be + still + 動詞ing",
        "reviewKey": "5",
        "reviewMeaning": "まだ〜している"
      },
      {
        "label": "be + still / already + 動詞ing",
        "formName": "be + still / already + 動詞ing",
        "example": "He's already working.",
        "exampleJa": "彼はもう仕事をしている。",
        "speechText": "He's already working.",
        "group": "be + still / already + 動詞ing",
        "reviewPattern": "be + already + 動詞ing",
        "reviewKey": "6",
        "reviewMeaning": "もう〜している"
      }
    ],
    "example": "I'm still hungry.",
    "exampleJa": "まだお腹が空いている。",
    "newDailyExpressions": true,
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_022"
    ],
    "themes": [
      "時間・頻度"
    ]
  },
  {
    "id": "exp_daily_20261208_022",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "not ... yet",
    "japanese": "まだ〜ではない／まだ〜していない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "まだ〜ではない／まだ〜していない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "be + not + 形容詞 + yet",
        "formName": "be + not + 形容詞 + yet",
        "example": "I'm not ready yet.",
        "exampleJa": "まだ準備できてない。",
        "speechText": "I'm not ready yet.",
        "reviewPattern": "be + not + 形容詞 + yet",
        "reviewKey": "state",
        "reviewMeaning": "まだ〜ではない"
      },
      {
        "label": "haven't / hasn't + 過去分詞 + yet",
        "formName": "haven't / hasn't + 過去分詞 + yet",
        "example": "I haven't eaten yet.",
        "exampleJa": "まだ食べてない。",
        "speechText": "I haven't eaten yet.",
        "reviewPattern": "haven't / hasn't + 過去分詞 + yet",
        "reviewKey": "action",
        "reviewMeaning": "まだ〜していない"
      }
    ],
    "example": "I'm not ready yet.",
    "exampleJa": "まだ準備できてない。",
    "newDailyExpressions": true,
    "beginnerTip": "まだその状態になっていない場合は be動詞、まだ行動を済ませていない場合は haveを使う。",
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_020"
    ],
    "tipEmphasis": [
      "状態",
      "行動"
    ],
    "themes": [
      "時間・頻度"
    ]
  },
  {
    "id": "exp_daily_20261208_023",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "程度を表す副詞 + 形容詞",
    "japanese": "下記参照",
    "senses": [
      {
        "pos": "表現",
        "meaning": "下記参照",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "a little（少し）",
        "formName": "a little（少し）",
        "example": "I'm a little tired.",
        "exampleJa": "少し疲れた。",
        "speechText": "I'm a little tired.",
        "degree": 20,
        "reviewPattern": "a little + 形容詞",
        "reviewKey": "a_little",
        "reviewMeaning": "少し〜"
      },
      {
        "label": "kind of（ちょっと）",
        "formName": "kind of（ちょっと）",
        "example": "I'm kind of tired.",
        "exampleJa": "ちょっと疲れた。",
        "speechText": "I'm kind of tired.",
        "degree": 30,
        "reviewPattern": "kind of + 形容詞",
        "reviewKey": "kind_of",
        "reviewMeaning": "ちょっと〜"
      },
      {
        "label": "very（とても）",
        "formName": "very（とても）",
        "example": "I'm very tired.",
        "exampleJa": "とても疲れた。",
        "speechText": "I'm very tired.",
        "degree": 70,
        "reviewPattern": "very + 形容詞",
        "reviewKey": "very",
        "reviewMeaning": "とても〜"
      },
      {
        "label": "really（本当に）",
        "formName": "really（本当に）",
        "example": "I'm really tired.",
        "exampleJa": "本当に疲れた。",
        "speechText": "I'm really tired.",
        "degree": 80,
        "reviewPattern": "really + 形容詞",
        "reviewKey": "really",
        "reviewMeaning": "本当に〜"
      },
      {
        "label": "so（すごく）",
        "formName": "so（すごく）",
        "example": "I'm so tired.",
        "exampleJa": "すごく疲れた。",
        "speechText": "I'm so tired.",
        "degree": 90,
        "reviewPattern": "so + 形容詞",
        "reviewKey": "so",
        "reviewMeaning": "すごく〜"
      }
    ],
    "example": "I'm a little tired.",
    "exampleJa": "少し疲れた。",
    "newDailyExpressions": true,
    "beginnerTip": "強さはあくまで目安であり、話し方や状況によって変わる。",
    "splitReview": true,
    "linkTerms": [
      "a little",
      "kind of",
      "very",
      "really",
      "so"
    ],
    "relatedIds": [
      "exp_daily_20261208_040",
      "exp_daily_20261208_044"
    ],
    "themes": [
      "数量・程度"
    ]
  },
  {
    "id": "exp_daily_20261208_027",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "will + be + 形容詞",
    "japanese": "〜になる／〜だろう／〜にはならない／〜ではないだろう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜になる／〜だろう／〜にはならない／〜ではないだろう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "肯定形",
        "formName": "肯定形",
        "example": "I'll be busy tomorrow.",
        "exampleJa": "明日は忙しいよ。",
        "speechText": "I'll be busy tomorrow.",
        "reviewPattern": "will + be + 形容詞",
        "reviewKey": "positive",
        "examples": [
          {
            "example": "I'll be busy tomorrow.",
            "exampleJa": "明日は忙しいよ。"
          },
          {
            "example": "It'll be cold tomorrow.",
            "exampleJa": "明日は寒くなるだろう。"
          }
        ],
        "reviewMeaning": "〜になる／〜だろう"
      },
      {
        "label": "否定形",
        "formName": "否定形",
        "example": "I won't be busy tomorrow.",
        "exampleJa": "明日は忙しくないよ。",
        "speechText": "I won't be busy tomorrow.",
        "reviewPattern": "won't + be + 形容詞",
        "reviewKey": "negative",
        "examples": [
          {
            "example": "I won't be busy tomorrow.",
            "exampleJa": "明日は忙しくないよ。"
          },
          {
            "example": "It won't be cold tomorrow.",
            "exampleJa": "明日は寒くならないだろう。"
          }
        ],
        "reviewMeaning": "〜にはならない／〜ではないだろう"
      }
    ],
    "example": "I'll be busy tomorrow.",
    "exampleJa": "明日は忙しいよ。",
    "newDailyExpressions": true,
    "splitReview": true,
    "meaningRows": [
      [
        "肯定",
        "〜になる／〜だろう"
      ],
      [
        "否定",
        "〜にはならない／〜ではないだろう"
      ]
    ],
    "themes": [
      "体調・状態"
    ]
  },
  {
    "id": "exp_daily_20261208_031",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "start",
    "japanese": "始める／始まる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "始める／始まる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "start（始まる）",
        "formName": "start（始まる）",
        "example": "The movie starts at seven.",
        "exampleJa": "映画は7時に始まる。",
        "speechText": "The movie starts at seven.",
        "examples": [
          {
            "example": "The movie starts at seven.",
            "exampleJa": "映画は7時に始まる。"
          }
        ]
      },
      {
        "label": "start + 名詞（〜を始める）",
        "formName": "start + 名詞（〜を始める）",
        "example": "Let's start the movie.",
        "exampleJa": "映画を見始めよう。",
        "speechText": "Let's start the movie.",
        "examples": [
          {
            "example": "Let's start the movie.",
            "exampleJa": "映画を見始めよう。"
          },
          {
            "example": "I started a new book yesterday.",
            "exampleJa": "昨日、新しい本を読み始めた。"
          }
        ]
      },
      {
        "label": "start + 動詞ing（〜し始める）",
        "formName": "start + 動詞ing（〜し始める）",
        "example": "I started studying English.",
        "exampleJa": "英語の勉強を始めた。",
        "speechText": "I started studying English.",
        "examples": [
          {
            "example": "I started studying English.",
            "exampleJa": "英語の勉強を始めた。"
          }
        ]
      },
      {
        "label": "start to + 動詞（〜し始める）",
        "formName": "start to + 動詞（〜し始める）",
        "example": "I'm starting to feel tired.",
        "exampleJa": "疲れてきた。",
        "speechText": "I'm starting to feel tired.",
        "examples": [
          {
            "example": "I'm starting to feel tired.",
            "exampleJa": "疲れてきた。"
          }
        ]
      }
    ],
    "example": "The movie starts at seven.",
    "exampleJa": "映画は7時に始まる。",
    "newDailyExpressions": true,
    "relatedIds": [
      "exp_daily_20261208_033",
      "exp_daily_20261208_036"
    ],
    "patternWord": true,
    "inflections": [
      "started",
      "started",
      "starting"
    ],
    "beginnerTip": "start + 動詞ingとstart to + 動詞は基本的に意味は同じ。行動・活動には動詞ing、気持ちや状態の変化にはto + 動詞が好まれる傾向がある。",
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_033",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "finish",
    "japanese": "終える／終わる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "終える／終わる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "finish（終わる）",
        "formName": "finish（終わる）",
        "example": "The movie finishes at nine.",
        "exampleJa": "映画は9時に終わる。",
        "speechText": "The movie finishes at nine.",
        "examples": [
          {
            "example": "The movie finishes at nine.",
            "exampleJa": "映画は9時に終わる。"
          }
        ]
      },
      {
        "label": "finish + 名詞（〜を終える）",
        "formName": "finish + 名詞（〜を終える）",
        "example": "I just finished dinner.",
        "exampleJa": "さっき夕食を食べ終わった。",
        "speechText": "I just finished dinner.",
        "examples": [
          {
            "example": "I just finished dinner.",
            "exampleJa": "さっき夕食を食べ終わった。"
          },
          {
            "example": "I'll finish this book tomorrow.",
            "exampleJa": "明日この本を読み終えるよ。"
          }
        ]
      },
      {
        "label": "finish + 動詞ing（〜し終える）",
        "formName": "finish + 動詞ing（〜し終える）",
        "example": "I finished cleaning my room.",
        "exampleJa": "部屋の掃除が終わった。",
        "speechText": "I finished cleaning my room.",
        "examples": [
          {
            "example": "I finished cleaning my room.",
            "exampleJa": "部屋の掃除が終わった。"
          },
          {
            "example": "I'm finishing up eating.",
            "exampleJa": "もうすぐ食べ終わるよ。"
          }
        ]
      }
    ],
    "example": "The movie finishes at nine.",
    "exampleJa": "映画は9時に終わる。",
    "newDailyExpressions": true,
    "relatedIds": [
      "exp_daily_20261208_031",
      "exp_daily_20261208_036"
    ],
    "patternWord": true,
    "inflections": [
      "finished",
      "finished",
      "finishing"
    ],
    "beginnerTip": "startとは異なり、finishの直後に動詞を置く場合は動詞ingを使う。to + 動詞は使わない。",
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_035",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "keep",
    "japanese": "保つ／取っておく／続ける",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "保つ／取っておく／続ける",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "keep + 名詞（〜を取っておく）",
        "formName": "keep + 名詞（〜を取っておく）",
        "example": "I'll keep this.",
        "exampleJa": "これは取っておくよ。",
        "speechText": "I'll keep this.",
        "examples": [
          {
            "example": "I'll keep this.",
            "exampleJa": "これは取っておくよ。"
          },
          {
            "example": "Can I keep this?",
            "exampleJa": "これ、もらってもいい？"
          }
        ]
      },
      {
        "label": "keep + 動詞ing（〜し続ける／何度も〜する）",
        "formName": "keep + 動詞ing（〜し続ける／何度も〜する）",
        "example": "I'll keep practicing.",
        "exampleJa": "練習を続けるよ。",
        "speechText": "I'll keep practicing.",
        "examples": [
          {
            "example": "I'll keep practicing.",
            "exampleJa": "練習を続けるよ。"
          },
          {
            "example": "I keep forgetting.",
            "exampleJa": "何度も忘れちゃう。"
          }
        ]
      },
      {
        "label": "keep + 形容詞（〜な状態を保つ）",
        "formName": "keep + 形容詞（〜な状態を保つ）",
        "example": "Keep warm.",
        "exampleJa": "暖かくしてね。",
        "speechText": "Keep warm.",
        "examples": [
          {
            "example": "Keep warm.",
            "exampleJa": "暖かくしてね。"
          }
        ]
      },
      {
        "label": "keep + 名詞 + 形容詞（〜を…な状態に保つ）",
        "formName": "keep + 名詞 + 形容詞（〜を…な状態に保つ）",
        "example": "I keep my room clean.",
        "exampleJa": "部屋をきれいに保っている。",
        "speechText": "I keep my room clean.",
        "examples": [
          {
            "example": "I keep my room clean.",
            "exampleJa": "部屋をきれいに保っている。"
          }
        ]
      }
    ],
    "example": "I'll keep this.",
    "exampleJa": "これは取っておくよ。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "kept",
      "kept",
      "keeping"
    ],
    "beginnerTip": "keepの基本イメージは、ある状態や行動を維持すること。\n\nkeep + 動詞ingは、同じ行動を続ける場合だけでなく、繰り返し起こる行動にも使う。",
    "relatedIds": [
      "exp_daily_20261208_036"
    ],
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_036",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "stop",
    "japanese": "止める／止まる／やめる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "止める／止まる／やめる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "stop（止まる・やむ）",
        "formName": "stop（止まる・やむ）",
        "example": "The rain finally stopped.",
        "exampleJa": "やっと雨がやんだ。",
        "speechText": "The rain finally stopped.",
        "examples": [
          {
            "example": "The rain finally stopped.",
            "exampleJa": "やっと雨がやんだ。"
          }
        ]
      },
      {
        "label": "stop + 名詞（〜を止める）",
        "formName": "stop + 名詞（〜を止める）",
        "example": "I'll stop the video.",
        "exampleJa": "動画を止めるね。",
        "speechText": "I'll stop the video.",
        "examples": [
          {
            "example": "I'll stop the video.",
            "exampleJa": "動画を止めるね。"
          }
        ]
      },
      {
        "label": "stop + 動詞ing（〜するのをやめる）",
        "formName": "stop + 動詞ing（〜するのをやめる）",
        "example": "I stopped watching videos.",
        "exampleJa": "動画を見るのをやめた。",
        "speechText": "I stopped watching videos.",
        "examples": [
          {
            "example": "I stopped watching videos.",
            "exampleJa": "動画を見るのをやめた。"
          }
        ]
      },
      {
        "label": "stop to + 動詞（〜するために立ち止まる・中断する）",
        "formName": "stop to + 動詞（〜するために立ち止まる・中断する）",
        "example": "I stopped to take a picture.",
        "exampleJa": "写真を撮るために立ち止まった。",
        "speechText": "I stopped to take a picture.",
        "examples": [
          {
            "example": "I stopped to take a picture.",
            "exampleJa": "写真を撮るために立ち止まった。"
          }
        ]
      }
    ],
    "example": "The rain finally stopped.",
    "exampleJa": "やっと雨がやんだ。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "stopped",
      "stopped",
      "stopping"
    ],
    "relatedIds": [
      "exp_daily_20261208_031",
      "exp_daily_20261208_033",
      "exp_daily_20261208_035"
    ],
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_037",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "enjoy",
    "japanese": "楽しむ／〜を楽しむ",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "楽しむ／〜を楽しむ",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "enjoy + 名詞（〜を楽しむ）",
        "formName": "enjoy + 名詞（〜を楽しむ）",
        "example": "I really enjoyed the trip.",
        "exampleJa": "旅行を本当に楽しんだよ。",
        "speechText": "I really enjoyed the trip.",
        "examples": [
          {
            "example": "I really enjoyed the trip.",
            "exampleJa": "旅行を本当に楽しんだよ。"
          },
          {
            "example": "Enjoy your meal!",
            "exampleJa": "食事を楽しんでね！"
          }
        ]
      },
      {
        "label": "enjoy + 動詞ing（〜するのが楽しい）",
        "formName": "enjoy + 動詞ing（〜するのが楽しい）",
        "example": "I enjoy cooking.",
        "exampleJa": "料理するのが楽しい。",
        "speechText": "I enjoy cooking.",
        "examples": [
          {
            "example": "I enjoy cooking.",
            "exampleJa": "料理するのが楽しい。"
          },
          {
            "example": "I really enjoy traveling.",
            "exampleJa": "旅行するのが本当に楽しい。"
          }
        ]
      }
    ],
    "example": "I really enjoyed the trip.",
    "exampleJa": "旅行を本当に楽しんだよ。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "enjoyed",
      "enjoyed",
      "enjoying"
    ],
    "relatedIds": [],
    "themes": [
      "気持ち・感情"
    ]
  },
  {
    "id": "exp_daily_20261208_038",
    "type": "word",
    "partOfSpeech": [
      "動詞",
      "名詞"
    ],
    "category": "文の型",
    "english": "try",
    "japanese": "試す／試みる／試み",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "試す／試みる",
        "category": "行動"
      },
      {
        "pos": "名詞",
        "meaning": "試み",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "try（やってみる）",
        "formName": "try（やってみる）",
        "example": "I'll try.",
        "exampleJa": "やってみるよ。",
        "speechText": "I'll try.",
        "examples": [
          {
            "example": "I'll try.",
            "exampleJa": "やってみるよ。"
          }
        ],
        "pos": "動詞",
        "reviewKey": "basic",
        "reviewPattern": "try",
        "reviewMeaning": "やってみる"
      },
      {
        "label": "try + 名詞（〜を試す）",
        "formName": "try + 名詞（〜を試す）",
        "example": "I wanna try this.",
        "exampleJa": "これを試してみたい。",
        "speechText": "I wanna try this.",
        "examples": [
          {
            "example": "I wanna try this.",
            "exampleJa": "これを試してみたい。"
          },
          {
            "example": "Can I try this?",
            "exampleJa": "これを試してみてもいい？"
          }
        ],
        "pos": "動詞",
        "reviewKey": "noun_object",
        "reviewPattern": "try + 名詞",
        "reviewMeaning": "〜を試す"
      },
      {
        "label": "try to + 動詞（〜しようとする）",
        "formName": "try to + 動詞（〜しようとする）",
        "example": "I'll try to wake up early.",
        "exampleJa": "早起きできるように頑張るよ。",
        "speechText": "I'll try to wake up early.",
        "examples": [
          {
            "example": "I'll try to wake up early.",
            "exampleJa": "早起きできるように頑張るよ。"
          },
          {
            "example": "I'm trying to sleep.",
            "exampleJa": "寝ようとしているところだよ。"
          }
        ],
        "pos": "動詞",
        "reviewKey": "to",
        "reviewPattern": "try to + 動詞",
        "reviewMeaning": "〜しようとする"
      },
      {
        "label": "try + 動詞ing（試しに〜してみる）",
        "formName": "try + 動詞ing（試しに〜してみる）",
        "example": "I'll try going to bed earlier.",
        "exampleJa": "試しにもっと早く寝てみるよ。",
        "speechText": "I'll try going to bed earlier.",
        "examples": [
          {
            "example": "I'll try going to bed earlier.",
            "exampleJa": "試しにもっと早く寝てみるよ。"
          }
        ],
        "pos": "動詞",
        "reviewKey": "ing",
        "reviewPattern": "try + 動詞ing",
        "reviewMeaning": "試しに〜してみる"
      },
      {
        "label": "try（試み）",
        "formName": "try（試み）",
        "example": "I'll give it a try.",
        "exampleJa": "試しにやってみるよ。",
        "speechText": "I'll give it a try.",
        "examples": [
          {
            "example": "I'll give it a try.",
            "exampleJa": "試しにやってみるよ。"
          }
        ],
        "pos": "名詞",
        "reviewKey": "noun",
        "reviewPattern": "give it a try",
        "reviewMeaning": "試しにやってみる"
      }
    ],
    "example": "I'll try.",
    "exampleJa": "やってみるよ。",
    "newDailyExpressions": true,
    "beginnerTip": "",
    "patternWord": true,
    "inflections": [
      "tried",
      "tried",
      "trying"
    ],
    "relatedIds": [],
    "splitReview": true,
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_039",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "文の型",
    "english": "get",
    "japanese": "手に入れる／受け取る／〜になる／着く",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "手に入れる／受け取る／〜になる／着く",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "get + 名詞（〜を手に入れる・受け取る）",
        "formName": "get + 名詞（〜を手に入れる・受け取る）",
        "example": "I got a new phone.",
        "exampleJa": "新しいスマホを手に入れた。",
        "speechText": "I got a new phone.",
        "examples": [
          {
            "example": "I got a new phone.",
            "exampleJa": "新しいスマホを手に入れた。"
          },
          {
            "example": "I got your message.",
            "exampleJa": "メッセージを受け取ったよ。"
          }
        ]
      },
      {
        "label": "get + 形容詞（〜な状態になる・〜くなる）",
        "formName": "get + 形容詞（〜な状態になる・〜くなる）",
        "example": "I get sleepy after lunch.",
        "exampleJa": "昼食後は眠くなる。",
        "speechText": "I get sleepy after lunch.",
        "examples": [
          {
            "example": "I get sleepy after lunch.",
            "exampleJa": "昼食後は眠くなる。"
          },
          {
            "example": "I'm getting sleepy.",
            "exampleJa": "眠くなってきた。"
          },
          {
            "example": "I got sleepy.",
            "exampleJa": "眠くなった。"
          }
        ]
      },
      {
        "label": "get to + 場所 / 場所を表す副詞（〜に着く）",
        "formName": "get to + 場所 / 場所を表す副詞（〜に着く）",
        "example": "I got to the station.",
        "exampleJa": "駅に着いた。",
        "speechText": "I got to the station.",
        "examples": [
          {
            "example": "I got to the station.",
            "exampleJa": "駅に着いた。"
          },
          {
            "example": "I just got home.",
            "exampleJa": "たった今、家に着いたよ。"
          },
          {
            "example": "I'll get there soon.",
            "exampleJa": "もうすぐそっちに着くよ。"
          }
        ]
      }
    ],
    "example": "I got a new phone.",
    "exampleJa": "新しいスマホを手に入れた。",
    "newDailyExpressions": true,
    "beginnerTip": "get + 形容詞は、ある状態から別の状態への変化を表す。gettingにすると、今まさに状態が変化していることを表す。\n\nbe + 形容詞は、その時点の状態を表す。\n\nhome・here・thereの前にはtoを付けない。",
    "relatedIds": [
      "exp_daily_20261208_019",
      "exp_daily_20261208_028",
      "exp_daily_20261208_054",
      "exp_daily_20261208_056"
    ],
    "patternWord": true,
    "inflections": [
      "got",
      "gotten / got",
      "getting"
    ],
    "themes": [
      "行動",
      "体調・状態",
      "場所・移動"
    ]
  },
  {
    "id": "exp_daily_20261208_040",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "動詞 + 程度を表す副詞",
    "japanese": "下記参照",
    "senses": [
      {
        "pos": "表現",
        "meaning": "下記参照",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "not at all（全く〜しない）",
        "formName": "not + 動詞 + at all",
        "example": "I didn't sleep at all.",
        "exampleJa": "全く眠らなかった。",
        "speechText": "I didn't sleep at all.",
        "degree": 0,
        "reviewKey": "not_at_all",
        "reviewPattern": "not + 動詞 + at all",
        "reviewMeaning": "全く〜しない"
      },
      {
        "label": "a little（少し）",
        "formName": "動詞 + a little",
        "example": "I slept a little.",
        "exampleJa": "少し眠った。",
        "speechText": "I slept a little.",
        "degree": 20,
        "reviewKey": "a_little",
        "reviewPattern": "動詞 + a little",
        "reviewMeaning": "少し"
      },
      {
        "label": "a bit（ちょっと）",
        "formName": "動詞 + a bit",
        "example": "I slept a bit.",
        "exampleJa": "ちょっと眠った。",
        "speechText": "I slept a bit.",
        "degree": 20,
        "reviewKey": "a_bit",
        "reviewPattern": "動詞 + a bit",
        "reviewMeaning": "ちょっと"
      },
      {
        "label": "not much（あまり〜しない）",
        "formName": "not + 動詞 + much",
        "example": "I didn't sleep much.",
        "exampleJa": "あまり眠らなかった。",
        "speechText": "I didn't sleep much.",
        "degree": 30,
        "reviewKey": "not_much",
        "reviewPattern": "not + 動詞 + much",
        "reviewMeaning": "あまり〜しない"
      },
      {
        "label": "a fair amount（それなりに）",
        "formName": "動詞 + a fair amount",
        "example": "I slept a fair amount.",
        "exampleJa": "それなりに眠った。",
        "speechText": "I slept a fair amount.",
        "degree": 50,
        "reviewKey": "a_fair_amount",
        "reviewPattern": "動詞 + a fair amount",
        "reviewMeaning": "それなりに"
      },
      {
        "label": "quite a bit（結構）",
        "formName": "動詞 + quite a bit",
        "example": "I slept quite a bit.",
        "exampleJa": "結構眠った。",
        "speechText": "I slept quite a bit.",
        "degree": 65,
        "reviewKey": "quite_a_bit",
        "reviewPattern": "動詞 + quite a bit",
        "reviewMeaning": "結構"
      },
      {
        "label": "a lot（たくさん）",
        "formName": "動詞 + a lot",
        "example": "I slept a lot.",
        "exampleJa": "たくさん眠った。",
        "speechText": "I slept a lot.",
        "degree": 80,
        "reviewKey": "a_lot",
        "reviewPattern": "動詞 + a lot",
        "reviewMeaning": "たくさん"
      },
      {
        "label": "too much（〜しすぎる）",
        "formName": "動詞 + too much",
        "example": "I slept too much.",
        "exampleJa": "寝すぎた。",
        "speechText": "I slept too much.",
        "degreeExcess": true,
        "reviewKey": "too_much",
        "reviewPattern": "動詞 + too much",
        "reviewMeaning": "〜しすぎる"
      }
    ],
    "example": "I didn't sleep at all.",
    "exampleJa": "全く眠らなかった。",
    "newDailyExpressions": true,
    "beginnerTip": "強さはあくまで目安であり、話し方や状況によって変わる。",
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_023",
      "exp_daily_20261208_044"
    ],
    "themes": [
      "数量・程度"
    ]
  },
  {
    "id": "exp_daily_20261208_042",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "不特定のものを表す代名詞 + 形容詞",
    "japanese": "下記参照",
    "senses": [
      {
        "pos": "表現",
        "meaning": "下記参照",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "something（何か〜なもの）",
        "formName": "something + 形容詞",
        "example": "I want something sweet.",
        "exampleJa": "何か甘いものが欲しい。",
        "speechText": "I want something sweet.",
        "reviewKey": "something",
        "reviewPattern": "something + 形容詞",
        "reviewMeaning": "何か〜なもの"
      },
      {
        "label": "anything（何でも／何か／何も〜ない）",
        "formName": "anything + 形容詞",
        "example": "Do you have anything sweet?",
        "exampleJa": "何か甘いものある？",
        "speechText": "Do you have anything sweet?",
        "reviewKey": "anything",
        "reviewPattern": "anything + 形容詞",
        "reviewMeaning": "何でも／何か／何も〜ない"
      },
      {
        "label": "nothing（〜なものは何もない）",
        "formName": "nothing + 形容詞",
        "example": "There's nothing new.",
        "exampleJa": "特に新しいことはない。",
        "speechText": "There's nothing new.",
        "reviewKey": "nothing",
        "reviewPattern": "nothing + 形容詞",
        "reviewMeaning": "〜なものは何もない"
      },
      {
        "label": "everything（〜なものすべて）",
        "formName": "everything + 形容詞",
        "example": "I love everything vintage.",
        "exampleJa": "ヴィンテージなものは何でも好き。",
        "speechText": "I love everything vintage.",
        "reviewKey": "everything",
        "reviewPattern": "everything + 形容詞",
        "reviewMeaning": "〜なものすべて"
      }
    ],
    "example": "I want something sweet.",
    "exampleJa": "何か甘いものが欲しい。",
    "newDailyExpressions": true,
    "tipTable": [
      [
        "",
        "something",
        "anything"
      ],
      [
        "基本イメージ",
        "何かあることを想定",
        "何であっても（あるか分からない）"
      ],
      [
        "肯定文",
        "何か",
        "何でも"
      ],
      [
        "疑問文",
        "何か",
        "何か"
      ],
      [
        "否定文",
        "使えるが限定的",
        "何も〜ない"
      ]
    ],
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_044",
      "exp_daily_20261208_048"
    ],
    "themes": [
      "数量・程度"
    ]
  },
  {
    "id": "exp_daily_20261208_044",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "量・数を表す表現 + 名詞",
    "japanese": "下記参照",
    "senses": [
      {
        "pos": "表現",
        "meaning": "下記参照",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "a little",
        "formName": "a little + 名詞",
        "example": "I have a little time.",
        "exampleJa": "少し時間がある。",
        "speechText": "I have a little time.",
        "countable": false,
        "uncountable": true,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "○",
            "meaning": "少量の",
            "examples": [
              {
                "example": "I have a little time.",
                "exampleJa": "少し時間がある。",
                "speechText": "I have a little time."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "△",
            "meaning": "少量の",
            "examples": [
              {
                "example": "I don't want just a little water.",
                "exampleJa": "ほんの少しの水だけじゃ足りない。",
                "speechText": "I don't want just a little water."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "○",
            "meaning": "少量の",
            "examples": [
              {
                "example": "Do you have a little time?",
                "exampleJa": "少し時間ある？",
                "speechText": "Do you have a little time?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "I have a little time.",
            "exampleJa": "少し時間がある。",
            "speechText": "I have a little time."
          },
          {
            "example": "I don't want just a little water.",
            "exampleJa": "ほんの少しの水だけじゃ足りない。",
            "speechText": "I don't want just a little water."
          },
          {
            "example": "Do you have a little time?",
            "exampleJa": "少し時間ある？",
            "speechText": "Do you have a little time?"
          }
        ],
        "reviewKey": "a_little",
        "reviewPattern": "a little + 名詞",
        "reviewMeaning": "少量の"
      },
      {
        "label": "a few",
        "formName": "a few + 名詞",
        "example": "I have a few questions.",
        "exampleJa": "いくつか質問がある。",
        "speechText": "I have a few questions.",
        "countable": true,
        "uncountable": false,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "○",
            "meaning": "少数の",
            "examples": [
              {
                "example": "I have a few questions.",
                "exampleJa": "いくつか質問がある。",
                "speechText": "I have a few questions."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "△",
            "meaning": "少数の",
            "examples": [
              {
                "example": "I don't want just a few pictures.",
                "exampleJa": "ほんの数枚の写真だけじゃ足りない。",
                "speechText": "I don't want just a few pictures."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "○",
            "meaning": "少数の",
            "examples": [
              {
                "example": "Can I ask you a few questions?",
                "exampleJa": "いくつか質問してもいい？",
                "speechText": "Can I ask you a few questions?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "I have a few questions.",
            "exampleJa": "いくつか質問がある。",
            "speechText": "I have a few questions."
          },
          {
            "example": "I don't want just a few pictures.",
            "exampleJa": "ほんの数枚の写真だけじゃ足りない。",
            "speechText": "I don't want just a few pictures."
          },
          {
            "example": "Can I ask you a few questions?",
            "exampleJa": "いくつか質問してもいい？",
            "speechText": "Can I ask you a few questions?"
          }
        ],
        "reviewKey": "a_few",
        "reviewPattern": "a few + 名詞",
        "reviewMeaning": "少数の"
      },
      {
        "label": "a lot of",
        "formName": "a lot of + 名詞",
        "example": "I took a lot of pictures.",
        "exampleJa": "写真をたくさん撮った。",
        "speechText": "I took a lot of pictures.",
        "countable": true,
        "uncountable": true,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "○",
            "meaning": "たくさんの",
            "examples": [
              {
                "example": "I took a lot of pictures.",
                "exampleJa": "写真をたくさん撮った。",
                "speechText": "I took a lot of pictures."
              },
              {
                "example": "I drink a lot of water.",
                "exampleJa": "水をたくさん飲む。",
                "speechText": "I drink a lot of water."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "○",
            "meaning": "あまり〜ない",
            "examples": [
              {
                "example": "I don't drink a lot of water.",
                "exampleJa": "水をあまり飲まない。",
                "speechText": "I don't drink a lot of water."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "○",
            "meaning": "たくさんの",
            "examples": [
              {
                "example": "Do you have a lot of books?",
                "exampleJa": "本をたくさん持っている？",
                "speechText": "Do you have a lot of books?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "I took a lot of pictures.",
            "exampleJa": "写真をたくさん撮った。",
            "speechText": "I took a lot of pictures."
          },
          {
            "example": "I drink a lot of water.",
            "exampleJa": "水をたくさん飲む。",
            "speechText": "I drink a lot of water."
          },
          {
            "example": "I don't drink a lot of water.",
            "exampleJa": "水をあまり飲まない。",
            "speechText": "I don't drink a lot of water."
          },
          {
            "example": "Do you have a lot of books?",
            "exampleJa": "本をたくさん持っている？",
            "speechText": "Do you have a lot of books?"
          }
        ],
        "reviewKey": "a_lot_of",
        "reviewPattern": "a lot of + 名詞",
        "reviewMeaning": "たくさんの"
      },
      {
        "label": "much",
        "formName": "much + 名詞",
        "example": "Much time has passed.",
        "exampleJa": "多くの時間が経った。",
        "speechText": "Much time has passed.",
        "countable": false,
        "uncountable": true,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "△",
            "meaning": "多くの",
            "examples": [
              {
                "example": "Much time has passed.",
                "exampleJa": "多くの時間が経った。",
                "speechText": "Much time has passed."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "○",
            "meaning": "あまり〜ない",
            "examples": [
              {
                "example": "I don't have much time.",
                "exampleJa": "あまり時間がない。",
                "speechText": "I don't have much time."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "○",
            "meaning": "多くの",
            "examples": [
              {
                "example": "Do you drink much water?",
                "exampleJa": "水をたくさん飲む？",
                "speechText": "Do you drink much water?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "Much time has passed.",
            "exampleJa": "多くの時間が経った。",
            "speechText": "Much time has passed."
          },
          {
            "example": "I don't have much time.",
            "exampleJa": "あまり時間がない。",
            "speechText": "I don't have much time."
          },
          {
            "example": "Do you drink much water?",
            "exampleJa": "水をたくさん飲む？",
            "speechText": "Do you drink much water?"
          }
        ],
        "reviewKey": "much",
        "reviewPattern": "much + 名詞",
        "reviewMeaning": "多くの"
      },
      {
        "label": "many",
        "formName": "many + 名詞",
        "example": "I have many friends.",
        "exampleJa": "友達がたくさんいる。",
        "speechText": "I have many friends.",
        "countable": true,
        "uncountable": false,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "○",
            "meaning": "多くの",
            "examples": [
              {
                "example": "I have many friends.",
                "exampleJa": "友達がたくさんいる。",
                "speechText": "I have many friends."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "○",
            "meaning": "あまり〜ない",
            "examples": [
              {
                "example": "I don't have many books.",
                "exampleJa": "あまり本を持っていない。",
                "speechText": "I don't have many books."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "○",
            "meaning": "多くの",
            "examples": [
              {
                "example": "Do you have many friends?",
                "exampleJa": "友達は多い？",
                "speechText": "Do you have many friends?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "I have many friends.",
            "exampleJa": "友達がたくさんいる。",
            "speechText": "I have many friends."
          },
          {
            "example": "I don't have many books.",
            "exampleJa": "あまり本を持っていない。",
            "speechText": "I don't have many books."
          },
          {
            "example": "Do you have many friends?",
            "exampleJa": "友達は多い？",
            "speechText": "Do you have many friends?"
          }
        ],
        "reviewKey": "many",
        "reviewPattern": "many + 名詞",
        "reviewMeaning": "多くの"
      },
      {
        "label": "some",
        "formName": "some + 名詞",
        "example": "I bought some apples.",
        "exampleJa": "リンゴをいくつか買った。",
        "speechText": "I bought some apples.",
        "countable": true,
        "uncountable": true,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "○",
            "meaning": "いくらかの／いくつかの",
            "examples": [
              {
                "example": "I bought some apples.",
                "exampleJa": "リンゴをいくつか買った。",
                "speechText": "I bought some apples."
              },
              {
                "example": "I need some water.",
                "exampleJa": "水が少し必要だ。",
                "speechText": "I need some water."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "△",
            "meaning": "一部の",
            "examples": [
              {
                "example": "I don't like some kinds of cheese.",
                "exampleJa": "チーズの中には好きではない種類もある。",
                "speechText": "I don't like some kinds of cheese."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "△",
            "meaning": "いくらかの／いくつかの",
            "examples": [
              {
                "example": "Would you like some water?",
                "exampleJa": "お水はいかが？",
                "speechText": "Would you like some water?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "I bought some apples.",
            "exampleJa": "リンゴをいくつか買った。",
            "speechText": "I bought some apples."
          },
          {
            "example": "I need some water.",
            "exampleJa": "水が少し必要だ。",
            "speechText": "I need some water."
          },
          {
            "example": "I don't like some kinds of cheese.",
            "exampleJa": "チーズの中には好きではない種類もある。",
            "speechText": "I don't like some kinds of cheese."
          },
          {
            "example": "Would you like some water?",
            "exampleJa": "お水はいかが？",
            "speechText": "Would you like some water?"
          }
        ],
        "reviewKey": "some",
        "reviewPattern": "some + 名詞",
        "reviewMeaning": "いくらかの／いくつかの"
      },
      {
        "label": "any",
        "formName": "any + 名詞",
        "example": "Any color is fine.",
        "exampleJa": "どんな色でも大丈夫。",
        "speechText": "Any color is fine.",
        "countable": true,
        "uncountable": true,
        "usageGroups": [
          {
            "label": "肯定",
            "mark": "○",
            "meaning": "どんな〜でも",
            "examples": [
              {
                "example": "Any color is fine.",
                "exampleJa": "どんな色でも大丈夫。",
                "speechText": "Any color is fine."
              },
              {
                "example": "Any information would help.",
                "exampleJa": "どんな情報でも助かる。",
                "speechText": "Any information would help."
              }
            ]
          },
          {
            "label": "否定",
            "mark": "○",
            "meaning": "何も〜ない",
            "examples": [
              {
                "example": "I don't have any money.",
                "exampleJa": "お金が全くない。",
                "speechText": "I don't have any money."
              }
            ]
          },
          {
            "label": "疑問",
            "mark": "○",
            "meaning": "いくらかの／いくつかの",
            "examples": [
              {
                "example": "Do you have any questions?",
                "exampleJa": "何か質問ある？",
                "speechText": "Do you have any questions?"
              }
            ]
          }
        ],
        "examples": [
          {
            "example": "Any color is fine.",
            "exampleJa": "どんな色でも大丈夫。",
            "speechText": "Any color is fine."
          },
          {
            "example": "Any information would help.",
            "exampleJa": "どんな情報でも助かる。",
            "speechText": "Any information would help."
          },
          {
            "example": "I don't have any money.",
            "exampleJa": "お金が全くない。",
            "speechText": "I don't have any money."
          },
          {
            "example": "Do you have any questions?",
            "exampleJa": "何か質問ある？",
            "speechText": "Do you have any questions?"
          }
        ],
        "reviewKey": "any",
        "reviewPattern": "any + 名詞",
        "reviewMeaning": "どんな〜でも／いくらかの／何も〜ない"
      }
    ],
    "example": "I have a little time.",
    "exampleJa": "少し時間がある。",
    "newDailyExpressions": true,
    "quantityLayout": true,
    "beginnerTip": "日常会話の肯定文ではmuchやmanyよりもa lot ofが好まれる傾向がある。特にmuchは疑問文・否定文でよく使われる。\n\na lot of・much・manyを否定文で使うと、多いことを否定するため「あまり〜ない」と訳される。\n\nsomeは提案やお願いの疑問文でもよく使われる。",
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_023",
      "exp_daily_20261208_040",
      "exp_daily_20261208_042",
      "exp_daily_20261208_048"
    ],
    "themes": [
      "数量・程度"
    ]
  },
  {
    "id": "exp_daily_20261208_047",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "the 数字-単位 + one",
    "japanese": "〜分・時間・日間などのもの",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜分・時間・日間などのもの",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "minute（分）",
        "formName": "minute（分）",
        "example": "I'll take the 30-minute one.",
        "exampleJa": "30分のやつにするよ。",
        "speechText": "I'll take the 30-minute one."
      },
      {
        "label": "hour（時間）",
        "formName": "hour（時間）",
        "example": "I'll take the two-hour one.",
        "exampleJa": "2時間のやつにするよ。",
        "speechText": "I'll take the two-hour one."
      },
      {
        "label": "day（日間）",
        "formName": "day（日間）",
        "example": "I'll take the three-day one.",
        "exampleJa": "3日間のやつにするよ。",
        "speechText": "I'll take the three-day one."
      }
    ],
    "example": "I'll take the 30-minute one.",
    "exampleJa": "30分のやつにするよ。",
    "newDailyExpressions": true,
    "beginnerTip": "数字と単位をハイフンでつなぎ、名詞を説明する場合は、数字が2以上でも単位にsを付けない。\noneは、すでに話題に出ているものの代わりに使う。",
    "themes": [
      "時間・頻度",
      "数量・程度"
    ]
  },
  {
    "id": "exp_daily_20261208_048",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "There + be + 名詞",
    "japanese": "〜がある／〜がいる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜がある／〜がいる",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "There's a convenience store nearby.",
        "exampleJa": "近くにコンビニがあるよ。",
        "speechText": "There's a convenience store nearby.",
        "examples": [
          {
            "example": "There's a convenience store nearby.",
            "exampleJa": "近くにコンビニがあるよ。",
            "speechText": "There's a convenience store nearby."
          },
          {
            "example": "There are some snacks on the table.",
            "exampleJa": "テーブルにお菓子があるよ。",
            "speechText": "There are some snacks on the table."
          },
          {
            "example": "Is there anything to eat?",
            "exampleJa": "何か食べるものある？",
            "speechText": "Is there anything to eat?"
          }
        ],
        "group": "現在形",
        "reviewKey": "now",
        "reviewPattern": "There is / are + 名詞",
        "reviewMeaning": "〜がある／〜がいる"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "There was a problem.",
        "exampleJa": "問題があったんだ。",
        "speechText": "There was a problem.",
        "examples": [
          {
            "example": "There was a problem.",
            "exampleJa": "問題があったんだ。",
            "speechText": "There was a problem."
          },
          {
            "example": "There were a lot of cute clothes.",
            "exampleJa": "かわいい服がたくさんあったよ。",
            "speechText": "There were a lot of cute clothes."
          },
          {
            "example": "Was there a problem?",
            "exampleJa": "何か問題があったの？",
            "speechText": "Was there a problem?"
          }
        ],
        "group": "過去形",
        "reviewKey": "past",
        "reviewPattern": "There was / were + 名詞",
        "reviewMeaning": "〜があった／〜がいた"
      }
    ],
    "example": "There's a convenience store nearby.",
    "exampleJa": "近くにコンビニがあるよ。",
    "newDailyExpressions": true,
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_044",
      "exp_daily_20261208_042"
    ],
    "themes": [
      "場所・移動"
    ]
  },
  {
    "id": "exp_daily_20261208_050",
    "type": "word",
    "partOfSpeech": [
      "句動詞"
    ],
    "category": "日常動作",
    "english": "wake up",
    "japanese": "目が覚める／起こす",
    "senses": [
      {
        "pos": "句動詞",
        "meaning": "目が覚める／起こす",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "wake up（目が覚める）",
        "formName": "wake up（目が覚める）",
        "example": "I usually wake up at seven.",
        "exampleJa": "普段は7時に目が覚める。",
        "speechText": "I usually wake up at seven.",
        "examples": [
          {
            "example": "I usually wake up at seven.",
            "exampleJa": "普段は7時に目が覚める。"
          },
          {
            "example": "I woke up at seven.",
            "exampleJa": "7時に目が覚めた。"
          },
          {
            "example": "I just woke up.",
            "exampleJa": "たった今、目が覚めた。"
          }
        ]
      },
      {
        "label": "wake + 人 + up（〜を起こす）",
        "formName": "wake + 人 + up（〜を起こす）",
        "example": "I'll wake you up at seven.",
        "exampleJa": "7時に起こしてあげるね。",
        "speechText": "I'll wake you up at seven.",
        "examples": [
          {
            "example": "I'll wake you up at seven.",
            "exampleJa": "7時に起こしてあげるね。"
          },
          {
            "example": "Can you wake me up at seven?",
            "exampleJa": "7時に起こしてくれる？"
          }
        ]
      }
    ],
    "example": "I usually wake up at seven.",
    "exampleJa": "普段は7時に目が覚める。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "woke up",
      "woken up",
      "waking up"
    ],
    "beginnerTip": "wake upは目が覚めること、get upはベッドや布団から起き上がることを表す。",
    "relatedIds": [
      "exp_daily_20261208_051"
    ],
    "themes": [
      "日常生活"
    ]
  },
  {
    "id": "exp_daily_20261208_051",
    "type": "word",
    "partOfSpeech": [
      "句動詞"
    ],
    "category": "日常動作",
    "english": "get up",
    "japanese": "起きる／起き上がる",
    "senses": [
      {
        "pos": "句動詞",
        "meaning": "起きる／起き上がる",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I usually get up at six.",
        "exampleJa": "普段は6時に起きる。",
        "speechText": "I usually get up at six.",
        "examples": [
          {
            "example": "I usually get up at six.",
            "exampleJa": "普段は6時に起きる。"
          },
          {
            "example": "I got up at seven thirty.",
            "exampleJa": "7時半に起きた。"
          },
          {
            "example": "I haven't gotten up yet.",
            "exampleJa": "まだ起き上がっていない。"
          },
          {
            "example": "What time do you usually get up?",
            "exampleJa": "普段は何時に起きる？"
          }
        ]
      }
    ],
    "example": "I usually get up at six.",
    "exampleJa": "普段は6時に起きる。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "got up",
      "gotten up",
      "getting up"
    ],
    "beginnerTip": "get upはベッドや布団から起き上がること、wake upは目が覚めることを表す。",
    "relatedIds": [
      "exp_daily_20261208_050",
      "exp_daily_20261208_039",
      "exp_daily_20261208_054"
    ],
    "themes": [
      "日常生活"
    ]
  },
  {
    "id": "exp_daily_20261208_052",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "go to bed",
    "japanese": "寝る／寝床に入る",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "寝る／寝床に入る",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I usually go to bed at eleven.",
        "exampleJa": "普段は11時に寝る。",
        "speechText": "I usually go to bed at eleven.",
        "examples": [
          {
            "example": "I usually go to bed at eleven.",
            "exampleJa": "普段は11時に寝る。"
          },
          {
            "example": "I'm going to bed.",
            "exampleJa": "もう寝るね。"
          },
          {
            "example": "I went to bed early last night.",
            "exampleJa": "昨夜は早く寝た。"
          },
          {
            "example": "I think I'll go to bed soon.",
            "exampleJa": "そろそろ寝ようかな。"
          },
          {
            "example": "What time did you go to bed last night?",
            "exampleJa": "昨夜は何時に寝た？"
          }
        ]
      }
    ],
    "example": "I usually go to bed at eleven.",
    "exampleJa": "普段は11時に寝る。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "went to bed",
      "gone to bed",
      "going to bed"
    ],
    "beginnerTip": "go to bedは寝るためにベッドや布団に入ること、go to sleepは眠りにつくこと、sleepは眠ることを表す。",
    "relatedIds": [
      "exp_daily_20261208_051",
      "exp_daily_20261208_050",
      "exp_daily_20261208_053",
      "exp_daily_20261208_054"
    ],
    "themes": [
      "日常生活"
    ]
  },
  {
    "id": "exp_daily_20261208_053",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "fall asleep",
    "japanese": "眠りにつく／寝入る",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "眠りにつく／寝入る",
        "category": "行動"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I usually fall asleep quickly.",
        "exampleJa": "普段はすぐに眠りにつく。",
        "speechText": "I usually fall asleep quickly.",
        "examples": [
          {
            "example": "I usually fall asleep quickly.",
            "exampleJa": "普段はすぐに眠りにつく。"
          },
          {
            "example": "I fell asleep around midnight.",
            "exampleJa": "夜中の12時ごろに眠った。"
          },
          {
            "example": "I couldn't fall asleep last night.",
            "exampleJa": "昨夜はなかなか寝つけなかった。"
          },
          {
            "example": "I'm falling asleep.",
            "exampleJa": "眠りに落ちそう。"
          }
        ]
      }
    ],
    "example": "I usually fall asleep quickly.",
    "exampleJa": "普段はすぐに眠りにつく。",
    "newDailyExpressions": true,
    "patternWord": true,
    "inflections": [
      "fell asleep",
      "fallen asleep",
      "falling asleep"
    ],
    "beginnerTip": "fall asleepは目が覚めている状態から眠っている状態に変わること、go to bedは寝床に入ること、sleepは眠ることを表す。",
    "relatedIds": [
      "exp_daily_20261208_052",
      "exp_daily_20261208_050"
    ],
    "themes": [
      "日常生活"
    ]
  },
  {
    "id": "exp_daily_20261208_054",
    "type": "word",
    "partOfSpeech": [
      "句動詞"
    ],
    "category": "日常動作",
    "english": "get out of",
    "japanese": "〜から出る／〜から抜け出す",
    "senses": [
      {
        "pos": "句動詞",
        "meaning": "〜から出る／〜から抜け出す",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "get out of + 場所（〜から出る）",
        "formName": "get out of + 場所（〜から出る）",
        "example": "I got out of bed at eight.",
        "exampleJa": "8時にベッドから出た。",
        "speechText": "I got out of bed at eight.",
        "examples": [
          {
            "example": "I got out of bed at eight.",
            "exampleJa": "8時にベッドから出た。"
          },
          {
            "example": "I got out of the car.",
            "exampleJa": "車から降りた。"
          },
          {
            "example": "I need to get out of the house.",
            "exampleJa": "家から出なきゃ。"
          }
        ]
      },
      {
        "label": "get out of + 状況（〜から抜け出す）",
        "formName": "get out of + 状況（〜から抜け出す）",
        "example": "I need to get out of this situation.",
        "exampleJa": "この状況から抜け出さなきゃ。",
        "speechText": "I need to get out of this situation.",
        "examples": [
          {
            "example": "I need to get out of this situation.",
            "exampleJa": "この状況から抜け出さなきゃ。"
          }
        ]
      }
    ],
    "example": "I got out of bed at eight.",
    "exampleJa": "8時にベッドから出た。",
    "newDailyExpressions": true,
    "themes": [
      "場所・移動"
    ],
    "patternWord": true,
    "inflections": [
      "got out of",
      "gotten out of",
      "getting out of"
    ],
    "beginnerTip": "",
    "splitReview": false,
    "relatedIds": [
      "exp_daily_20261208_039",
      "exp_daily_20261208_051",
      "exp_daily_20261208_052"
    ]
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
        "label": "現在形",
        "formName": "現在形",
        "example": "I'm home now.",
        "exampleJa": "今は家にいるよ。",
        "speechText": "I'm home now.",
        "examples": [
          {
            "example": "I'm home now.",
            "exampleJa": "今は家にいるよ。"
          },
          {
            "example": "I'm not home right now.",
            "exampleJa": "今は家にいないよ。"
          },
          {
            "example": "Are you home?",
            "exampleJa": "家にいる？"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I was home all day yesterday.",
        "exampleJa": "昨日は一日中家にいた。",
        "speechText": "I was home all day yesterday.",
        "examples": [
          {
            "example": "I was home all day yesterday.",
            "exampleJa": "昨日は一日中家にいた。"
          }
        ]
      },
      {
        "label": "未来形",
        "formName": "未来形",
        "example": "I'll be home all day.",
        "exampleJa": "今日は一日中家にいるよ。",
        "speechText": "I'll be home all day.",
        "examples": [
          {
            "example": "I'll be home all day.",
            "exampleJa": "今日は一日中家にいるよ。"
          },
          {
            "example": "I'll be home soon.",
            "exampleJa": "もうすぐ家に着くよ。"
          }
        ]
      }
    ],
    "example": "I'm home now.",
    "exampleJa": "今は家にいるよ。",
    "newDailyExpressions": true,
    "themes": [
      "日常生活",
      "場所・移動"
    ],
    "patternWord": true,
    "inflections": [],
    "beginnerTip": "be homeは家にいる状態、get homeは家に着くこと、go homeは家に帰ることを表す。",
    "splitReview": false,
    "relatedIds": [
      "exp_daily_20261208_039"
    ]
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
        "formName": "例文",
        "example": "I need to go to the bathroom.",
        "exampleJa": "トイレに行きたい。",
        "speechText": "I need to go to the bathroom.",
        "examples": [
          {
            "example": "I need to go to the bathroom.",
            "exampleJa": "トイレに行きたい。"
          },
          {
            "example": "I'm gonna go to the bathroom.",
            "exampleJa": "トイレに行ってくるね。"
          },
          {
            "example": "I just went to the bathroom.",
            "exampleJa": "さっきトイレに行ったよ。"
          },
          {
            "example": "Can I go to the bathroom?",
            "exampleJa": "トイレに行ってもいい？"
          }
        ]
      }
    ],
    "example": "I need to go to the bathroom.",
    "exampleJa": "トイレに行きたい。",
    "newDailyExpressions": true,
    "themes": [
      "日常生活"
    ],
    "patternWord": true,
    "inflections": [],
    "beginnerTip": "",
    "splitReview": false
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
        "label": "take a bath（お風呂に入る）",
        "formName": "take a bath（お風呂に入る）",
        "example": "I usually take a bath at night.",
        "exampleJa": "普段は夜にお風呂に入るよ。",
        "speechText": "I usually take a bath at night.",
        "examples": [
          {
            "example": "I usually take a bath at night.",
            "exampleJa": "普段は夜にお風呂に入るよ。"
          },
          {
            "example": "I took a bath last night.",
            "exampleJa": "昨夜お風呂に入ったよ。"
          },
          {
            "example": "I'm taking a bath right now.",
            "exampleJa": "今お風呂に入ってるところ。"
          }
        ],
        "reviewKey": "take_a_bath",
        "reviewPattern": "take a bath",
        "reviewMeaning": "お風呂に入る"
      },
      {
        "label": "take a shower（シャワーを浴びる）",
        "formName": "take a shower（シャワーを浴びる）",
        "example": "She takes a shower every morning.",
        "exampleJa": "彼女は毎朝シャワーを浴びる。",
        "speechText": "She takes a shower every morning.",
        "examples": [
          {
            "example": "She takes a shower every morning.",
            "exampleJa": "彼女は毎朝シャワーを浴びる。"
          },
          {
            "example": "I just took a shower.",
            "exampleJa": "さっきシャワーを浴びたよ。"
          },
          {
            "example": "I've already taken a shower.",
            "exampleJa": "もうシャワーは浴びたよ。"
          }
        ],
        "reviewKey": "take_a_shower",
        "reviewPattern": "take a shower",
        "reviewMeaning": "シャワーを浴びる"
      }
    ],
    "example": "I usually take a bath at night.",
    "exampleJa": "普段は夜にお風呂に入るよ。",
    "newDailyExpressions": true,
    "themes": [
      "日常生活"
    ],
    "patternWord": true,
    "inflections": [
      "took",
      "taken",
      "taking"
    ],
    "beginnerTip": "",
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_060"
    ]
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
        "label": "take a break（休憩する）",
        "formName": "take a break（休憩する）",
        "example": "I usually take a break around three.",
        "exampleJa": "普段は3時ごろに休憩するよ。",
        "speechText": "I usually take a break around three.",
        "examples": [
          {
            "example": "I usually take a break around three.",
            "exampleJa": "普段は3時ごろに休憩するよ。"
          },
          {
            "example": "I took a break a little while ago.",
            "exampleJa": "さっき少し休憩したよ。"
          },
          {
            "example": "I'm taking a break right now.",
            "exampleJa": "今休憩してるところ。"
          }
        ],
        "reviewKey": "take_a_break",
        "reviewPattern": "take a break",
        "reviewMeaning": "休憩する"
      },
      {
        "label": "take a nap（昼寝する）",
        "formName": "take a nap（昼寝する）",
        "example": "He takes a nap after lunch.",
        "exampleJa": "彼は昼食のあとに昼寝する。",
        "speechText": "He takes a nap after lunch.",
        "examples": [
          {
            "example": "He takes a nap after lunch.",
            "exampleJa": "彼は昼食のあとに昼寝する。"
          },
          {
            "example": "I took a nap this afternoon.",
            "exampleJa": "今日の午後に昼寝したよ。"
          },
          {
            "example": "I've already taken a nap today.",
            "exampleJa": "今日はもう昼寝したよ。"
          }
        ],
        "reviewKey": "take_a_nap",
        "reviewPattern": "take a nap",
        "reviewMeaning": "昼寝する"
      }
    ],
    "example": "I usually take a break around three.",
    "exampleJa": "普段は3時ごろに休憩するよ。",
    "newDailyExpressions": true,
    "themes": [
      "日常生活"
    ],
    "patternWord": true,
    "inflections": [
      "took",
      "taken",
      "taking"
    ],
    "beginnerTip": "",
    "splitReview": true,
    "relatedIds": [
      "exp_daily_20261208_058"
    ]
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
        "label": "have breakfast（朝食を食べる）",
        "formName": "have breakfast（朝食を食べる）",
        "example": "I usually have breakfast at eight.",
        "exampleJa": "普段は8時に朝ごはんを食べるよ。",
        "speechText": "I usually have breakfast at eight.",
        "examples": [
          {
            "example": "I usually have breakfast at eight.",
            "exampleJa": "普段は8時に朝ごはんを食べるよ。"
          },
          {
            "example": "I've already had breakfast.",
            "exampleJa": "もう朝ごはんは食べたよ。"
          }
        ],
        "reviewKey": "have_breakfast",
        "reviewPattern": "have breakfast",
        "reviewMeaning": "朝食を食べる"
      },
      {
        "label": "have lunch（昼食を食べる）",
        "formName": "have lunch（昼食を食べる）",
        "example": "She has lunch at noon.",
        "exampleJa": "彼女は正午にお昼ごはんを食べるよ。",
        "speechText": "She has lunch at noon.",
        "examples": [
          {
            "example": "She has lunch at noon.",
            "exampleJa": "彼女は正午にお昼ごはんを食べるよ。"
          },
          {
            "example": "I'm having lunch right now.",
            "exampleJa": "今、お昼ごはんを食べてるところ。"
          }
        ],
        "reviewKey": "have_lunch",
        "reviewPattern": "have lunch",
        "reviewMeaning": "昼食を食べる"
      },
      {
        "label": "have dinner（夕食を食べる）",
        "formName": "have dinner（夕食を食べる）",
        "example": "I had dinner with my friend yesterday.",
        "exampleJa": "昨日、友達と夕食を食べたよ。",
        "speechText": "I had dinner with my friend yesterday.",
        "examples": [
          {
            "example": "I had dinner with my friend yesterday.",
            "exampleJa": "昨日、友達と夕食を食べたよ。"
          },
          {
            "example": "We usually have dinner together.",
            "exampleJa": "普段は一緒に夕食を食べるよ。"
          }
        ],
        "reviewKey": "have_dinner",
        "reviewPattern": "have dinner",
        "reviewMeaning": "夕食を食べる"
      }
    ],
    "example": "I usually have breakfast at eight.",
    "exampleJa": "普段は8時に朝ごはんを食べるよ。",
    "newDailyExpressions": true,
    "themes": [
      "日常生活"
    ],
    "patternWord": true,
    "inflections": [
      "had",
      "had",
      "having"
    ],
    "beginnerTip": "",
    "splitReview": true
  },
  {
    "id": "exp_daily_20261208_065",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "make + 食べ物・飲み物",
    "japanese": "〜を作る／〜を用意する",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "〜を作る／〜を用意する",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I usually make coffee in the morning.",
        "exampleJa": "普段は朝にコーヒーを淹れる。",
        "speechText": "I usually make coffee in the morning.",
        "examples": [
          {
            "example": "I usually make coffee in the morning.",
            "exampleJa": "普段は朝にコーヒーを淹れる。"
          },
          {
            "example": "She makes breakfast every morning.",
            "exampleJa": "彼女は毎朝、朝ごはんを作る。"
          },
          {
            "example": "I made some tacos yesterday.",
            "exampleJa": "昨日タコスを作ったよ。"
          },
          {
            "example": "I've already made lunch.",
            "exampleJa": "もうお昼ごはんは作ったよ。"
          },
          {
            "example": "I'm making dinner.",
            "exampleJa": "夕食を作ってる。"
          },
          {
            "example": "Can you make me some tea?",
            "exampleJa": "紅茶を淹れてくれる？"
          }
        ]
      }
    ],
    "example": "I usually make coffee in the morning.",
    "exampleJa": "普段は朝にコーヒーを淹れる。",
    "newDailyExpressions": true,
    "themes": [
      "日常生活"
    ],
    "patternWord": true,
    "inflections": [
      "made",
      "made",
      "making"
    ],
    "beginnerTip": "makeは食べ物や飲み物を作る・用意すること全般を表す。cookは主に食材に火を通して調理することを表す。",
    "relatedIds": [
      "exp_daily_20261208_062"
    ],
    "splitReview": false
  },
  {
    "id": "exp_daily_20261208_068",
    "type": "word",
    "partOfSpeech": [
      "句動詞"
    ],
    "category": "日常動作",
    "english": "pick up",
    "japanese": "拾う／迎えに行く／受け取る",
    "senses": [
      {
        "pos": "句動詞",
        "meaning": "拾う／迎えに行く／受け取る",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "pick up（拾う）",
        "formName": "pick up（拾う）",
        "example": "I'll pick it up.",
        "exampleJa": "拾うね。",
        "speechText": "I'll pick it up.",
        "examples": [
          {
            "example": "I'll pick it up.",
            "exampleJa": "拾うね。"
          },
          {
            "example": "I picked up my phone.",
            "exampleJa": "スマホを拾った。"
          },
          {
            "example": "Can you pick it up?",
            "exampleJa": "それを拾ってくれる？"
          }
        ],
        "reviewKey": "lift",
        "reviewPattern": "pick up",
        "reviewMeaning": "拾う"
      },
      {
        "label": "pick up（迎えに行く）",
        "formName": "pick up（迎えに行く）",
        "example": "I'll pick you up at seven.",
        "exampleJa": "7時に迎えに行くね。",
        "speechText": "I'll pick you up at seven.",
        "examples": [
          {
            "example": "I'll pick you up at seven.",
            "exampleJa": "7時に迎えに行くね。"
          },
          {
            "example": "She picks up her son every day.",
            "exampleJa": "彼女は毎日息子を迎えに行く。"
          }
        ],
        "reviewKey": "collect_person",
        "reviewPattern": "pick up",
        "reviewMeaning": "迎えに行く"
      },
      {
        "label": "pick up（受け取る・取りに行く）",
        "formName": "pick up（受け取る・取りに行く）",
        "example": "I need to pick up my package.",
        "exampleJa": "荷物を取りに行かなきゃ。",
        "speechText": "I need to pick up my package.",
        "examples": [
          {
            "example": "I need to pick up my package.",
            "exampleJa": "荷物を取りに行かなきゃ。"
          },
          {
            "example": "I've already picked it up.",
            "exampleJa": "もう受け取ったよ。"
          }
        ],
        "reviewKey": "collect_item",
        "reviewPattern": "pick up",
        "reviewMeaning": "受け取る・取りに行く"
      }
    ],
    "example": "I'll pick it up.",
    "exampleJa": "拾うね。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "patternWord": true,
    "inflections": [
      "picked up",
      "picked up",
      "picking up"
    ],
    "beginnerTip": "it・him・her・themなどの代名詞は、pickとupの間に置く。",
    "relatedIds": [],
    "splitReview": true,
    "tipCorrectIncorrect": {
      "correct": "pick it up",
      "emphasis": "it",
      "incorrect": "pick up it"
    }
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
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ]
  },
  {
    "id": "exp_daily_20261208_070",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get started",
    "japanese": "取りかかる／始める",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "取りかかる／始める",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "Let's get started.",
        "exampleJa": "さあ、始めよう。",
        "speechText": "Let's get started.",
        "examples": [
          {
            "example": "Let's get started.",
            "exampleJa": "さあ、始めよう。"
          },
          {
            "example": "I need to get started.",
            "exampleJa": "そろそろ取りかからなきゃ。"
          },
          {
            "example": "We got started late.",
            "exampleJa": "私たちは取りかかるのが遅かった。"
          },
          {
            "example": "I'm just getting started.",
            "exampleJa": "まだ始めたばかりだよ。"
          },
          {
            "example": "Are you ready to get started?",
            "exampleJa": "始める準備はできた？"
          }
        ]
      }
    ],
    "example": "Let's get started.",
    "exampleJa": "さあ、始めよう。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "patternWord": true,
    "inflections": [
      "got started",
      "gotten started",
      "getting started"
    ],
    "beginnerTip": "get startedは、何かに取りかかることや、実際に行動を始めることに重点を置いた表現。",
    "relatedIds": [
      "exp_daily_20261208_031",
      "exp_daily_20261208_039",
      "exp_daily_20261208_074",
      "exp_daily_20261208_073"
    ],
    "splitReview": false
  },
  {
    "id": "exp_daily_20261208_071",
    "type": "word",
    "partOfSpeech": [
      "動詞句"
    ],
    "category": "日常動作",
    "english": "get ready",
    "japanese": "準備する／支度する",
    "senses": [
      {
        "pos": "動詞句",
        "meaning": "準備する／支度する",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "get ready（準備する／支度する）",
        "formName": "get ready（準備する／支度する）",
        "example": "I need to get ready.",
        "exampleJa": "準備しなきゃ。",
        "speechText": "I need to get ready.",
        "examples": [
          {
            "example": "I need to get ready.",
            "exampleJa": "準備しなきゃ。"
          },
          {
            "example": "I'm getting ready.",
            "exampleJa": "今、準備してるところ。"
          },
          {
            "example": "She gets ready in ten minutes.",
            "exampleJa": "彼女は10分で支度する。"
          }
        ],
        "reviewKey": "basic",
        "reviewPattern": "get ready",
        "reviewMeaning": "準備する／支度する"
      },
      {
        "label": "get ready for + 名詞（〜に向けて準備する）",
        "formName": "get ready for + 名詞（〜に向けて準備する）",
        "example": "I'm getting ready for my trip.",
        "exampleJa": "旅行の準備をしているところ。",
        "speechText": "I'm getting ready for my trip.",
        "examples": [
          {
            "example": "I'm getting ready for my trip.",
            "exampleJa": "旅行の準備をしているところ。"
          }
        ],
        "reviewKey": "for",
        "reviewPattern": "get ready for + 名詞",
        "reviewMeaning": "〜に向けて準備する"
      },
      {
        "label": "get ready to + 動詞（〜する準備をする）",
        "formName": "get ready to + 動詞（〜する準備をする）",
        "example": "I'm getting ready to go out.",
        "exampleJa": "出かける準備をしてるところ。",
        "speechText": "I'm getting ready to go out.",
        "examples": [
          {
            "example": "I'm getting ready to go out.",
            "exampleJa": "出かける準備をしてるところ。"
          },
          {
            "example": "Are you getting ready to leave?",
            "exampleJa": "出発する準備をしてるの？"
          }
        ],
        "reviewKey": "to",
        "reviewPattern": "get ready to + 動詞",
        "reviewMeaning": "〜する準備をする"
      }
    ],
    "example": "I need to get ready.",
    "exampleJa": "準備しなきゃ。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "patternWord": true,
    "inflections": [
      "got ready",
      "gotten ready",
      "getting ready"
    ],
    "beginnerTip": "get readyは準備をすること、be readyは準備ができている状態を表す。",
    "relatedIds": [
      "exp_daily_20261208_039",
      "exp_daily_20261208_070"
    ],
    "splitReview": true
  },
  {
    "id": "exp_daily_20261208_072",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Alright!",
    "japanese": "よし！／わかった／じゃあ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "よし！／わかった／じゃあ",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "よし！",
        "formName": "よし！",
        "example": "Alright! Let's go.",
        "exampleJa": "よし！行こう。",
        "speechText": "Alright! Let's go."
      },
      {
        "label": "わかった",
        "formName": "わかった",
        "example": "Alright, I'll do that.",
        "exampleJa": "わかった、そうするね。",
        "speechText": "Alright, I'll do that."
      },
      {
        "label": "じゃあ",
        "formName": "じゃあ",
        "example": "Alright, see you tomorrow.",
        "exampleJa": "じゃあ、また明日ね。",
        "speechText": "Alright, see you tomorrow."
      }
    ],
    "example": "Alright! Let's go.",
    "exampleJa": "よし！行こう。",
    "newDailyExpressions": true,
    "relatedIds": [
      "exp_daily_20261208_073",
      "exp_daily_20261208_074"
    ],
    "themes": [
      "反応"
    ]
  },
  {
    "id": "exp_daily_20261208_073",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Here we go!",
    "japanese": "さあ、始めよう！／いよいよだ！／さあ、行くよ！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "さあ、始めよう！／いよいよだ！／さあ、行くよ！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "Alright, here we go!",
        "exampleJa": "よし、始めよう！",
        "speechText": "Alright, here we go!"
      }
    ],
    "example": "Alright, here we go!",
    "exampleJa": "よし、始めよう！",
    "newDailyExpressions": true,
    "beginnerTip": "何かを始める直前や、いよいよ始まる瞬間に使う。独り言でも使える。",
    "relatedIds": [
      "exp_daily_20261208_072",
      "exp_daily_20261208_074"
    ],
    "themes": [
      "反応"
    ]
  },
  {
    "id": "exp_daily_20261208_074",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "Let's do this!",
    "japanese": "よし、やるぞ！／さあ、やろう！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "よし、やるぞ！／さあ、やろう！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "Alright, let's do this!",
        "exampleJa": "よし、やるぞ！",
        "speechText": "Alright, let's do this!"
      }
    ],
    "example": "Alright, let's do this!",
    "exampleJa": "よし、やるぞ！",
    "newDailyExpressions": true,
    "beginnerTip": "気合いを入れて何かに取り組むときに使う。独り言でも使える。",
    "relatedIds": [
      "exp_daily_20261208_072",
      "exp_daily_20261208_073",
      "exp_daily_20261208_017"
    ],
    "themes": [
      "反応"
    ]
  },
  {
    "id": "exp_daily_20261208_076",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "ひと言",
    "english": "I'm back!",
    "japanese": "戻ったよ！／ただいま！",
    "senses": [
      {
        "pos": "表現",
        "meaning": "戻ったよ！／ただいま！",
        "category": "ひと言"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I'm back!",
        "exampleJa": "戻ったよ！／ただいま！",
        "speechText": "I'm back!"
      }
    ],
    "example": "I'm back!",
    "exampleJa": "戻ったよ！／ただいま！",
    "newDailyExpressions": true,
    "beginnerTip": "帰宅時だけでなく、トイレや休憩などで一時的に離れた場所に戻ったときにも使える。",
    "themes": [
      "反応"
    ]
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
    "example": "Oh no! I forgot my keys.",
    "exampleJa": "しまった！鍵を忘れた。",
    "newDailyExpressions": true,
    "themes": [
      "反応"
    ]
  },
  {
    "id": "daily_20261217_go_get",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I'll go get + 名詞",
    "japanese": "〜を取りに行くよ／〜を取ってくるね",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜を取りに行くよ／〜を取ってくるね",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I'll go get some water.",
        "exampleJa": "水を取ってくるね。",
        "speechText": "I'll go get some water.",
        "examples": [
          {
            "example": "I'll go get some water.",
            "exampleJa": "水を取ってくるね。"
          },
          {
            "example": "I'll go get my phone.",
            "exampleJa": "スマホを取ってくるね。"
          },
          {
            "example": "I'll go get a towel.",
            "exampleJa": "タオルを取ってくるね。"
          }
        ]
      }
    ],
    "example": "I'll go get some water.",
    "exampleJa": "水を取ってくるね。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "plainFormHeadings": true
  },
  {
    "id": "daily_20261217_while",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "文 + while + 文",
    "japanese": "…している間に〜する／…しながら〜する",
    "senses": [
      {
        "pos": "表現",
        "meaning": "…している間に〜する／…しながら〜する",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I listen to music while I cook.",
        "exampleJa": "料理をしながら音楽を聴く。",
        "speechText": "I listen to music while I cook.",
        "examples": [
          {
            "example": "I listen to music while I cook.",
            "exampleJa": "料理をしながら音楽を聴く。"
          }
        ],
        "reviewKey": "form1",
        "reviewPattern": "文 + while + 文",
        "reviewMeaning": "…している間に〜する／…しながら〜する"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I fell asleep while I was watching TV.",
        "exampleJa": "テレビを見ている間に寝落ちした。",
        "speechText": "I fell asleep while I was watching TV.",
        "examples": [
          {
            "example": "I fell asleep while I was watching TV.",
            "exampleJa": "テレビを見ている間に寝落ちした。"
          }
        ],
        "reviewKey": "form2",
        "reviewPattern": "文 + while + 文",
        "reviewMeaning": "…している間に〜する／…しながら〜する"
      },
      {
        "label": "未来形",
        "formName": "未来形",
        "example": "I'll eat this while I'm waiting.",
        "exampleJa": "待っている間にこれを食べよう。",
        "speechText": "I'll eat this while I'm waiting.",
        "examples": [
          {
            "example": "I'll eat this while I'm waiting.",
            "exampleJa": "待っている間にこれを食べよう。"
          },
          {
            "example": "I'll take a shower while you're sleeping.",
            "exampleJa": "あなたが寝ている間にシャワーを浴びるね。"
          }
        ],
        "reviewKey": "form3",
        "reviewPattern": "文 + while + 文",
        "reviewMeaning": "…している間に〜する／…しながら〜する"
      }
    ],
    "example": "I listen to music while I cook.",
    "exampleJa": "料理をしながら音楽を聴く。",
    "newDailyExpressions": true,
    "themes": [
      "時間・頻度"
    ],
    "plainFormHeadings": true,
    "beginnerTip": "while の前後で主語が異なっても使える。また、未来のことでも while の後ろは基本的に現在形を使う。",
    "splitReview": true
  },
  {
    "id": "daily_20261217_want_person",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I want + 人 + to + 動詞",
    "japanese": "人に〜してほしい",
    "senses": [
      {
        "pos": "表現",
        "meaning": "人に〜してほしい",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I want you to stay here.",
        "exampleJa": "ここにいてほしい。",
        "speechText": "I want you to stay here.",
        "examples": [
          {
            "example": "I want you to stay here.",
            "exampleJa": "ここにいてほしい。"
          },
          {
            "example": "I want him to check my app.",
            "exampleJa": "彼に私のアプリを確認してほしい。"
          }
        ]
      },
      {
        "label": "三人称単数現在",
        "formName": "三人称単数現在",
        "example": "She wants me to go with her.",
        "exampleJa": "彼女は私に一緒に来てほしいと思っている。",
        "speechText": "She wants me to go with her.",
        "examples": [
          {
            "example": "She wants me to go with her.",
            "exampleJa": "彼女は私に一緒に来てほしいと思っている。"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I wanted you to come.",
        "exampleJa": "来てほしかった。",
        "speechText": "I wanted you to come.",
        "examples": [
          {
            "example": "I wanted you to come.",
            "exampleJa": "来てほしかった。"
          }
        ]
      },
      {
        "label": "否定形",
        "formName": "否定形",
        "example": "I don't want you to worry.",
        "exampleJa": "心配してほしくない。",
        "speechText": "I don't want you to worry.",
        "examples": [
          {
            "example": "I don't want you to worry.",
            "exampleJa": "心配してほしくない。"
          }
        ]
      }
    ],
    "example": "I want you to stay here.",
    "exampleJa": "ここにいてほしい。",
    "newDailyExpressions": true,
    "themes": [
      "気持ち・感情"
    ],
    "plainFormHeadings": true,
    "beginnerTip": "人を表す部分には me / you / him / her / us / them を使う。",
    "meaningRows": [
      [
        "肯定",
        "人に〜してほしい"
      ],
      [
        "否定",
        "人に〜してほしくない"
      ]
    ]
  },
  {
    "id": "daily_20261217_be_done",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "be done",
    "japanese": "終わった／済んだ",
    "senses": [
      {
        "pos": "表現",
        "meaning": "終わった／済んだ",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I'm done.",
        "exampleJa": "終わったよ。",
        "speechText": "I'm done.",
        "examples": [
          {
            "example": "I'm done.",
            "exampleJa": "終わったよ。"
          },
          {
            "example": "I'm done for now.",
            "exampleJa": "ひとまず終わりにしよう。"
          },
          {
            "example": "Are you done?",
            "exampleJa": "もう終わった？"
          }
        ],
        "reviewKey": "form1",
        "reviewPattern": "be done",
        "reviewMeaning": "終わった／済んだ"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I was done by noon.",
        "exampleJa": "お昼までには終わっていた。",
        "speechText": "I was done by noon.",
        "examples": [
          {
            "example": "I was done by noon.",
            "exampleJa": "お昼までには終わっていた。"
          }
        ],
        "reviewKey": "form2",
        "reviewPattern": "be done",
        "reviewMeaning": "終わった／済んだ"
      }
    ],
    "example": "I'm done.",
    "exampleJa": "終わったよ。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "plainFormHeadings": true,
    "beginnerTip": "for now を付けると「とりあえず今は」という意味が加わる。",
    "splitReview": true
  },
  {
    "id": "daily_20261217_but_first",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "But first, ～",
    "japanese": "でも、その前に〜／でも、まずは〜",
    "senses": [
      {
        "pos": "表現",
        "meaning": "でも、その前に〜／でも、まずは〜",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "But first, I'll take a shower.",
        "exampleJa": "でも、その前にシャワーを浴びよう。",
        "speechText": "But first, I'll take a shower.",
        "examples": [
          {
            "example": "But first, I'll take a shower.",
            "exampleJa": "でも、その前にシャワーを浴びよう。"
          },
          {
            "example": "But first, I need to eat something.",
            "exampleJa": "でも、まずは何か食べなきゃ。"
          },
          {
            "example": "But first, let's take a break.",
            "exampleJa": "でも、その前に休憩しよう。"
          }
        ]
      }
    ],
    "example": "But first, I'll take a shower.",
    "exampleJa": "でも、その前にシャワーを浴びよう。",
    "newDailyExpressions": true,
    "themes": [
      "時間・頻度"
    ],
    "plainFormHeadings": true
  },
  {
    "id": "daily_20261217_best",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "do + 人(所有格) + best",
    "japanese": "頑張る／最善を尽くす",
    "senses": [
      {
        "pos": "表現",
        "meaning": "頑張る／最善を尽くす",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "未来形",
        "formName": "未来形",
        "example": "I'll do my best.",
        "exampleJa": "頑張るね。",
        "speechText": "I'll do my best.",
        "examples": [
          {
            "example": "I'll do my best.",
            "exampleJa": "頑張るね。"
          }
        ]
      },
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "She always does her best.",
        "exampleJa": "彼女はいつも精一杯頑張っている。",
        "speechText": "She always does her best.",
        "examples": [
          {
            "example": "She always does her best.",
            "exampleJa": "彼女はいつも精一杯頑張っている。"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I did my best.",
        "exampleJa": "精一杯頑張ったよ。",
        "speechText": "I did my best.",
        "examples": [
          {
            "example": "I did my best.",
            "exampleJa": "精一杯頑張ったよ。"
          }
        ]
      },
      {
        "label": "ing形",
        "formName": "ing形",
        "example": "I'm doing my best.",
        "exampleJa": "精一杯頑張っているよ。",
        "speechText": "I'm doing my best.",
        "examples": [
          {
            "example": "I'm doing my best.",
            "exampleJa": "精一杯頑張っているよ。"
          }
        ]
      }
    ],
    "example": "I'll do my best.",
    "exampleJa": "頑張るね。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "plainFormHeadings": true,
    "beginnerTip": "所有格の部分は主語に合わせて my / your / his / her / our / their に変える。"
  },
  {
    "id": "daily_20261217_put_in",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "put A in B",
    "japanese": "AをBの中に入れる",
    "senses": [
      {
        "pos": "表現",
        "meaning": "AをBの中に入れる",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I always put my keys in my bag.",
        "exampleJa": "いつも鍵をバッグに入れている。",
        "speechText": "I always put my keys in my bag.",
        "examples": [
          {
            "example": "I always put my keys in my bag.",
            "exampleJa": "いつも鍵をバッグに入れている。"
          }
        ]
      },
      {
        "label": "三人称単数現在",
        "formName": "三人称単数現在",
        "example": "She puts her phone in her pocket.",
        "exampleJa": "彼女はスマホをポケットに入れる。",
        "speechText": "She puts her phone in her pocket.",
        "examples": [
          {
            "example": "She puts her phone in her pocket.",
            "exampleJa": "彼女はスマホをポケットに入れる。"
          }
        ]
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I put the milk in the fridge.",
        "exampleJa": "牛乳を冷蔵庫に入れた。",
        "speechText": "I put the milk in the fridge.",
        "examples": [
          {
            "example": "I put the milk in the fridge.",
            "exampleJa": "牛乳を冷蔵庫に入れた。"
          }
        ]
      },
      {
        "label": "過去分詞",
        "formName": "過去分詞",
        "example": "I've already put it in the drawer.",
        "exampleJa": "もう引き出しに入れたよ。",
        "speechText": "I've already put it in the drawer.",
        "examples": [
          {
            "example": "I've already put it in the drawer.",
            "exampleJa": "もう引き出しに入れたよ。"
          }
        ]
      },
      {
        "label": "ing形",
        "formName": "ing形",
        "example": "I'm putting my clothes in the suitcase.",
        "exampleJa": "服をスーツケースに入れているところ。",
        "speechText": "I'm putting my clothes in the suitcase.",
        "examples": [
          {
            "example": "I'm putting my clothes in the suitcase.",
            "exampleJa": "服をスーツケースに入れているところ。"
          }
        ]
      }
    ],
    "example": "I always put my keys in my bag.",
    "exampleJa": "いつも鍵をバッグに入れている。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "plainFormHeadings": true,
    "relatedIds": [
      "daily_20261217_put"
    ]
  },
  {
    "id": "daily_20261217_put",
    "type": "word",
    "partOfSpeech": [
      "動詞"
    ],
    "category": "日常動作",
    "english": "put",
    "japanese": "置く／入れる",
    "senses": [
      {
        "pos": "動詞",
        "meaning": "置く／入れる",
        "category": "日常動作"
      }
    ],
    "forms": [
      {
        "label": "原形・現在形",
        "formName": "put",
        "example": "I put my phone here every night.",
        "exampleJa": "毎晩ここにスマホを置く。",
        "speechText": "I put my phone here every night.",
        "examples": [
          {
            "example": "I put my phone here every night.",
            "exampleJa": "毎晩ここにスマホを置く。"
          },
          {
            "example": "Where should I put this?",
            "exampleJa": "これ、どこに置けばいい？"
          }
        ]
      },
      {
        "label": "三人称単数現在（puts）",
        "formName": "puts",
        "example": "He always puts his keys here.",
        "exampleJa": "彼はいつもここに鍵を置く。",
        "speechText": "He always puts his keys here.",
        "examples": [
          {
            "example": "He always puts his keys here.",
            "exampleJa": "彼はいつもここに鍵を置く。"
          }
        ]
      },
      {
        "label": "過去形（put）",
        "formName": "put",
        "example": "I put it on the table.",
        "exampleJa": "テーブルの上に置いたよ。",
        "speechText": "I put it on the table.",
        "examples": [
          {
            "example": "I put it on the table.",
            "exampleJa": "テーブルの上に置いたよ。"
          }
        ]
      },
      {
        "label": "過去分詞（put）",
        "formName": "put",
        "example": "I've already put it away.",
        "exampleJa": "もう片付けたよ。",
        "speechText": "I've already put it away.",
        "examples": [
          {
            "example": "I've already put it away.",
            "exampleJa": "もう片付けたよ。"
          }
        ]
      },
      {
        "label": "ing形（putting）",
        "formName": "putting",
        "example": "I'm putting everything back.",
        "exampleJa": "全部元の場所に戻しているところ。",
        "speechText": "I'm putting everything back.",
        "examples": [
          {
            "example": "I'm putting everything back.",
            "exampleJa": "全部元の場所に戻しているところ。"
          }
        ]
      }
    ],
    "example": "I put my phone here every night.",
    "exampleJa": "毎晩ここにスマホを置く。",
    "newDailyExpressions": true,
    "themes": [
      "行動"
    ],
    "plainFormHeadings": true,
    "patternWord": true,
    "inflections": [
      "put",
      "put",
      "putting"
    ],
    "relatedIds": [
      "daily_20261217_put_in"
    ]
  },
  {
    "id": "daily_20261217_going_to",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "be going to + 動詞",
    "japanese": "〜するつもり／これから〜する／〜する予定",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜するつもり／これから〜する／〜する予定",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "I'm going to take a shower.",
        "exampleJa": "これからシャワーを浴びるよ。",
        "speechText": "I'm going to take a shower.",
        "examples": [
          {
            "example": "I'm going to take a shower.",
            "exampleJa": "これからシャワーを浴びるよ。"
          },
          {
            "example": "I'm gonna go to bed.",
            "exampleJa": "もう寝るね。"
          },
          {
            "example": "Are you gonna eat that?",
            "exampleJa": "それ食べるの？"
          }
        ],
        "reviewKey": "form1",
        "reviewPattern": "be going to + 動詞",
        "reviewMeaning": "〜するつもり／これから〜する／〜する予定"
      },
      {
        "label": "三人称単数現在",
        "formName": "三人称単数現在",
        "example": "She's gonna come over tomorrow.",
        "exampleJa": "彼女は明日うちに来る予定だよ。",
        "speechText": "She's gonna come over tomorrow.",
        "examples": [
          {
            "example": "She's gonna come over tomorrow.",
            "exampleJa": "彼女は明日うちに来る予定だよ。"
          }
        ],
        "reviewKey": "form2",
        "reviewPattern": "be going to + 動詞",
        "reviewMeaning": "〜するつもり／これから〜する／〜する予定"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I was going to call you.",
        "exampleJa": "電話するつもりだったんだ。",
        "speechText": "I was going to call you.",
        "examples": [
          {
            "example": "I was going to call you.",
            "exampleJa": "電話するつもりだったんだ。"
          }
        ],
        "reviewKey": "form3",
        "reviewPattern": "be going to + 動詞",
        "reviewMeaning": "〜するつもり／これから〜する／〜する予定"
      },
      {
        "label": "否定形",
        "formName": "否定形",
        "example": "I'm not gonna go out today.",
        "exampleJa": "今日は出かけないつもりだよ。",
        "speechText": "I'm not gonna go out today.",
        "examples": [
          {
            "example": "I'm not gonna go out today.",
            "exampleJa": "今日は出かけないつもりだよ。"
          }
        ],
        "reviewKey": "form4",
        "reviewPattern": "be going to + 動詞",
        "reviewMeaning": "〜するつもり／これから〜する／〜する予定"
      }
    ],
    "example": "I'm going to take a shower.",
    "exampleJa": "これからシャワーを浴びるよ。",
    "newDailyExpressions": true,
    "themes": [
      "思考・判断"
    ],
    "plainFormHeadings": true,
    "beginnerTip": "going to のくだけた話し言葉は gonna。以前から考えている予定や、これからしようとしている行動を表す。",
    "splitReview": true,
    "meaningRows": [
      [
        "肯定",
        "〜するつもり／これから〜する／〜する予定"
      ],
      [
        "否定",
        "〜するつもりはない"
      ]
    ]
  },
  {
    "id": "daily_20261217_hurt",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "体の部位 + hurt(s)",
    "japanese": "〜が痛い",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜が痛い",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "現在形",
        "formName": "現在形",
        "example": "My stomach hurts.",
        "exampleJa": "お腹が痛い。",
        "speechText": "My stomach hurts.",
        "examples": [
          {
            "example": "My stomach hurts.",
            "exampleJa": "お腹が痛い。"
          },
          {
            "example": "My ears hurt.",
            "exampleJa": "耳が痛い。"
          },
          {
            "example": "Does your head hurt?",
            "exampleJa": "頭が痛いの？"
          }
        ],
        "reviewKey": "form1",
        "reviewPattern": "体の部位 + hurt(s)",
        "reviewMeaning": "〜が痛い"
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "My lower back hurt yesterday.",
        "exampleJa": "昨日は腰が痛かった。",
        "speechText": "My lower back hurt yesterday.",
        "examples": [
          {
            "example": "My lower back hurt yesterday.",
            "exampleJa": "昨日は腰が痛かった。"
          }
        ],
        "reviewKey": "form2",
        "reviewPattern": "体の部位 + hurt(s)",
        "reviewMeaning": "〜が痛い"
      },
      {
        "label": "ing形",
        "formName": "ing形",
        "example": "My neck is still hurting.",
        "exampleJa": "まだ首が痛い。",
        "speechText": "My neck is still hurting.",
        "examples": [
          {
            "example": "My neck is still hurting.",
            "exampleJa": "まだ首が痛い。"
          }
        ],
        "reviewKey": "form3",
        "reviewPattern": "体の部位 + hurt(s)",
        "reviewMeaning": "〜が痛い"
      }
    ],
    "example": "My stomach hurts.",
    "exampleJa": "お腹が痛い。",
    "newDailyExpressions": true,
    "themes": [
      "体調・状態"
    ],
    "plainFormHeadings": true,
    "beginnerTip": "痛む部位が単数なら hurts、複数なら hurt を使う。過去形はどちらも hurt。",
    "splitReview": true
  }
];
