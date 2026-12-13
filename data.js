// Flashcards database: only the newly requested December 2026 study cards.
const rawDatabase = [
  {
    "id": "exp_daily_20261208_001",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I think I'll + 動詞の原形",
    "japanese": "〜しよっと／〜しようかな／〜しようと思う／〜することにする",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しよっと／〜しようかな／〜しようと思う／〜することにする",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "I think I'll + 動詞の原形",
        "example": "I think I'll stay home.",
        "exampleJa": "家にいることにしようかな。",
        "speechText": "I think I'll stay home."
      }
    ],
    "changeType": "変化なし",
    "example": "I think I'll stay home.",
    "exampleJa": "家にいることにしようかな。",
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
    "japanese": "ちょっと〜しようかな／〜でもしようかな／ただ〜することにしよう／〜するだけにしよう",
    "senses": [
      {
        "pos": "表現",
        "meaning": "ちょっと〜しようかな／〜でもしようかな／ただ〜することにしよう／〜するだけにしよう",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I think I'll just stay home.",
        "exampleJa": "家にいるだけにしようかな。",
        "speechText": "I think I'll just stay home."
      }
    ],
    "changeType": "変化なし",
    "example": "I think I'll just stay home.",
    "exampleJa": "家にいるだけにしようかな。",
    "newDailyExpressions": true,
    "beginnerTip": "just は、ほかの選択肢をやめて「ただ〜する」「〜するだけ」と行動を絞るニュアンスを加えることがある。軽い決断を表す場合もある。"
  },
  {
    "id": "exp_daily_20261208_003",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I just + 動詞の過去形",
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
        "speechText": "I just got home."
      },
      {
        "label": "例文",
        "formName": "例文",
        "example": "I just finished work.",
        "exampleJa": "さっき仕事が終わったよ。",
        "speechText": "I just finished work."
      },
      {
        "label": "例文",
        "formName": "例文",
        "example": "I just saw her.",
        "exampleJa": "ちょうどさっき彼女を見かけたよ。",
        "speechText": "I just saw her."
      }
    ],
    "changeType": "変化なし",
    "example": "I just got home.",
    "exampleJa": "たった今、家に着いたよ。",
    "newDailyExpressions": true,
    "beginnerTip": "過去形と使う just は「たった今・さっき」という意味になる。"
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
        "label": "原形・現在形",
        "formName": "原形・現在形",
        "example": "I want some coffee.",
        "exampleJa": "コーヒーが欲しいな。",
        "speechText": "I want some coffee."
      },
      {
        "label": "三人称単数現在",
        "formName": "三人称単数現在",
        "example": "She wants a new phone.",
        "exampleJa": "彼女は新しいスマホが欲しいんだ。",
        "speechText": "She wants a new phone."
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I wanted some ice cream.",
        "exampleJa": "アイスが欲しかったんだ。",
        "speechText": "I wanted some ice cream."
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
    "changeType": "規則変化（want → wanted → wanted）",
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
    "english": "I want to + 動詞の原形",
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
        "label": "原形・現在形",
        "formName": "原形・現在形",
        "example": "I wanna go outside.",
        "exampleJa": "外に出たいな。",
        "speechText": "I wanna go outside.",
        "examples": [
          {
            "example": "I wanna go outside.",
            "exampleJa": "外に出たいな。"
          },
          {
            "example": "I want to go outside.",
            "exampleJa": "外に出たいな。"
          }
        ]
      },
      {
        "label": "三人称単数現在",
        "formName": "三人称単数現在",
        "example": "She wants to travel abroad.",
        "exampleJa": "彼女は海外旅行に行きたいんだ。",
        "speechText": "She wants to travel abroad."
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I wanted to call you yesterday.",
        "exampleJa": "昨日、電話したかったんだ。",
        "speechText": "I wanted to call you yesterday."
      },
      {
        "label": "過去分詞",
        "formName": "過去分詞",
        "example": "I've always wanted to visit New York.",
        "exampleJa": "ずっとニューヨークに行ってみたかったんだ。",
        "speechText": "I've always wanted to visit New York."
      },
      {
        "label": "ing形",
        "formName": "ing形",
        "example": "I've been wanting to try this.",
        "exampleJa": "ずっとこれを試してみたいと思ってたんだ。",
        "speechText": "I've been wanting to try this."
      }
    ],
    "changeType": "規則変化（want → wanted → wanted）",
    "example": "I wanna go outside.",
    "exampleJa": "外に出たいな。",
    "newDailyExpressions": true,
    "beginnerTip": "want to のくだけた話し言葉は「wanna」。I / you / we / they の現在形で使えるが、過去形と三人称単数には使えない。"
  },
  {
    "id": "exp_daily_20261208_006",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I don't want to + 動詞の原形",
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
        "label": "現在形",
        "formName": "現在形",
        "example": "I don't wanna go out.",
        "exampleJa": "外に出たくないな。",
        "speechText": "I don't wanna go out."
      },
      {
        "label": "三人称単数現在",
        "formName": "三人称単数現在",
        "example": "She doesn't want to leave yet.",
        "exampleJa": "彼女はまだ帰りたくないんだ。",
        "speechText": "She doesn't want to leave yet."
      },
      {
        "label": "過去形",
        "formName": "過去形",
        "example": "I didn't want to wake up early.",
        "exampleJa": "早起きしたくなかったんだ。",
        "speechText": "I didn't want to wake up early."
      },
      {
        "label": "追加表現",
        "formName": "追加表現",
        "example": "I don't wanna wait anymore.",
        "exampleJa": "もう待ちたくない。",
        "speechText": "I don't wanna wait anymore."
      }
    ],
    "changeType": "規則変化（want → wanted → wanted）",
    "example": "I don't wanna go out.",
    "exampleJa": "外に出たくないな。",
    "newDailyExpressions": true,
    "beginnerTip": "文末に anymore を付けると「もう〜したくない」という意味になる。"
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
        "label": "現在完了",
        "formName": "現在完了",
        "example": "I haven't eaten yet.",
        "exampleJa": "まだ食べてないよ。",
        "speechText": "I haven't eaten yet."
      },
      {
        "label": "三人称単数",
        "formName": "三人称単数",
        "example": "She hasn't finished yet.",
        "exampleJa": "彼女はまだ終わってないよ。",
        "speechText": "She hasn't finished yet."
      }
    ],
    "changeType": "have / has + 過去分詞",
    "example": "I haven't eaten yet.",
    "exampleJa": "まだ食べてないよ。",
    "newDailyExpressions": true,
    "beginnerTip": "今に至るまでまだ終わっていないことを表す。"
  },
  {
    "id": "exp_daily_20261209_078",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I have to + 動詞の原形",
    "japanese": "〜しなきゃ／〜しなければならない",
    "senses": [
      {
        "pos": "表現",
        "meaning": "〜しなきゃ／〜しなければならない",
        "category": "文の型"
      }
    ],
    "forms": [
      {
        "label": "例文",
        "formName": "例文",
        "example": "I have to work tomorrow.",
        "exampleJa": "明日は仕事しなきゃ。",
        "speechText": "I have to work tomorrow."
      }
    ],
    "changeType": "変化なし",
    "example": "I have to work tomorrow.",
    "exampleJa": "明日は仕事しなきゃ。",
    "newDailyExpressions": true
  },
  {
    "id": "exp_daily_20261208_009",
    "type": "expression",
    "partOfSpeech": [
      "表現"
    ],
    "category": "文の型",
    "english": "I've got to + 動詞の原形",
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
        "label": "通常の形",
        "formName": "通常の形",
        "example": "I've got to get ready.",
        "exampleJa": "準備しなきゃ。",
        "speechText": "I've got to get ready."
      },
      {
        "label": "くだけた形",
        "formName": "くだけた形",
        "example": "I gotta go!",
        "exampleJa": "もう行かなきゃ！",
        "speechText": "I gotta go!"
      }
    ],
    "changeType": "変化なし",
    "example": "I've got to get ready.",
    "exampleJa": "準備しなきゃ。",
    "newDailyExpressions": true,
    "beginnerTip": "今の状況で必要だと感じている印象が強くなることもある。gotta は I've got to のくだけた話し言葉で、正式な文章では避ける。"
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
