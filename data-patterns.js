/* MalPop Japanese — Core Patterns (180 everyday sentence patterns: Beginner 60 · Travel & Daily 60 · Polite & Natural 60).
   Modular: window.MALPOP_JP_PATTERNS_PACKS is an array — append more packs with the same item shape to scale to 500/1,000.
   Fields: id, level(beginner|travel|polite), pattern, romaji, slot{en,ko,es,zh}, meaning{}, note{},
           examples[{jp, kana, romaji, t{en,ko,es,zh}}], tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_JP_PATTERNS = {
 "version": 1,
 "packId": "core-180",
 "counts": {
  "total": 180,
  "sample": 24,
  "pro": 156
 },
 "levels": [
  {
   "id": "beginner",
   "icon": "🌱",
   "tint": "mint",
   "name": {
    "en": "Beginner",
    "ko": "입문",
    "es": "Principiante",
    "zh": "入門"
   },
   "desc": {
    "en": "Core building blocks: は, が, を, です／ます and simple wants.",
    "ko": "は·が·を·です／ます와 간단한 바람 같은 문장 뼈대.",
    "es": "Piezas básicas: は, が, を, です／ます y deseos simples.",
    "zh": "基礎骨架：は、が、を、です／ます與簡單願望。"
   }
  },
  {
   "id": "travel",
   "icon": "🧳",
   "tint": "sky",
   "name": {
    "en": "Travel & Daily",
    "ko": "여행·일상",
    "es": "Viaje y día a día",
    "zh": "旅遊與日常"
   },
   "desc": {
    "en": "Getting there, ordering, shopping, hotels and asking for help.",
    "ko": "길 찾기, 주문, 쇼핑, 숙박, 도움 요청에 바로 쓰는 패턴.",
    "es": "Llegar, pedir, comprar, hotel y pedir ayuda.",
    "zh": "問路、點餐、購物、住宿與求助的實用句型。"
   }
  },
  {
   "id": "polite",
   "icon": "🎩",
   "tint": "violet",
   "name": {
    "en": "Polite & Natural",
    "ko": "공손·자연스러움",
    "es": "Cortés y natural",
    "zh": "禮貌與自然"
   },
   "desc": {
    "en": "Requests, hedging, conditionals and business-ready courtesy.",
    "ko": "정중한 부탁, 완곡 표현, 조건문, 비즈니스 예절까지.",
    "es": "Peticiones, matices, condicionales y cortesía profesional.",
    "zh": "禮貌請求、委婉表達、條件句與商務敬語。"
   }
  }
 ],
 "items": [
  {
   "id": "pt-001",
   "level": "beginner",
   "pattern": "〜は〜です",
   "romaji": "~ wa ~ desu",
   "slot": {
    "en": "[Topic] は [Noun] です",
    "ko": "[주제] は [명사] です",
    "es": "[Tema] は [Sustantivo] です",
    "zh": "[主題] は [名詞] です"
   },
   "meaning": {
    "en": "A is B. (the basic polite 'is')",
    "ko": "A는 B입니다.",
    "es": "A es B.",
    "zh": "A 是 B。"
   },
   "note": {
    "en": "The core polite sentence. は marks the topic and です makes it polite.",
    "ko": "기본 정중 문장이에요. は는 주제, です는 정중함을 나타내요.",
    "es": "La oración cortés básica: は marca el tema y です da cortesía.",
    "zh": "最基礎的禮貌句型：は標示主題，です表示禮貌。"
   },
   "examples": [
    {
     "jp": "私は学生です。",
     "kana": "わたしはがくせいです。",
     "romaji": "watashi wa gakusei desu",
     "t": {
      "en": "I am a student.",
      "ko": "저는 학생입니다.",
      "es": "Soy estudiante.",
      "zh": "我是學生。"
     }
    },
    {
     "jp": "これはお土産です。",
     "kana": "これはおみやげです。",
     "romaji": "kore wa omiyage desu",
     "t": {
      "en": "This is a souvenir.",
      "ko": "이것은 기념품이에요.",
      "es": "Esto es un recuerdo.",
      "zh": "這是伴手禮。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-002",
   "level": "beginner",
   "pattern": "〜をください",
   "romaji": "~ o kudasai",
   "slot": {
    "en": "[Noun] をください",
    "ko": "[명사] をください",
    "es": "[Sustantivo] をください",
    "zh": "[名詞] をください"
   },
   "meaning": {
    "en": "Please give me ~.",
    "ko": "~ 주세요.",
    "es": "~, por favor.",
    "zh": "請給我～。"
   },
   "note": {
    "en": "Shopping and ordering workhorse. を marks the thing you want.",
    "ko": "쇼핑·주문의 기본 표현이에요. を는 원하는 물건을 가리켜요.",
    "es": "El caballo de batalla para comprar y pedir. を marca lo que quieres.",
    "zh": "購物、點餐的萬用句。を標示想要的東西。"
   },
   "examples": [
    {
     "jp": "水をください。",
     "kana": "みずをください。",
     "romaji": "mizu o kudasai",
     "t": {
      "en": "Water, please.",
      "ko": "물 주세요.",
      "es": "Agua, por favor.",
      "zh": "請給我水。"
     }
    },
    {
     "jp": "このお菓子を三つください。",
     "kana": "このおかしをみっつください。",
     "romaji": "kono okashi o mittsu kudasai",
     "t": {
      "en": "Three of these sweets, please.",
      "ko": "이 과자 세 개 주세요.",
      "es": "Tres de estos dulces, por favor.",
      "zh": "請給我三份這種點心。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-003",
   "level": "beginner",
   "pattern": "〜はどこですか",
   "romaji": "~ wa doko desu ka",
   "slot": {
    "en": "[Place/Thing] はどこですか",
    "ko": "[장소/물건] はどこですか",
    "es": "[Lugar/Cosa] はどこですか",
    "zh": "[地點/物品] はどこですか"
   },
   "meaning": {
    "en": "Where is ~?",
    "ko": "~는 어디예요?",
    "es": "¿Dónde está ~?",
    "zh": "～在哪裡？"
   },
   "note": {
    "en": "Add any place or object; 「すみません、」 in front makes it polite.",
    "ko": "아무 장소·물건에나 붙여요. 앞에 「すみません、」를 붙이면 공손해요.",
    "es": "Añade cualquier lugar u objeto; con «すみません、» delante suena cortés.",
    "zh": "任何地點或物品都能套用；前面加「すみません、」更客氣。"
   },
   "examples": [
    {
     "jp": "トイレはどこですか。",
     "kana": "といれはどこですか。",
     "romaji": "toire wa doko desu ka",
     "t": {
      "en": "Where is the restroom?",
      "ko": "화장실 어디예요?",
      "es": "¿Dónde está el baño?",
      "zh": "洗手間在哪裡？"
     }
    },
    {
     "jp": "駅はどこですか。",
     "kana": "えきはどこですか。",
     "romaji": "eki wa doko desu ka",
     "t": {
      "en": "Where is the station?",
      "ko": "역이 어디예요?",
      "es": "¿Dónde está la estación?",
      "zh": "車站在哪裡？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-004",
   "level": "beginner",
   "pattern": "〜がほしいです",
   "romaji": "~ ga hoshii desu",
   "slot": {
    "en": "[Noun] がほしいです",
    "ko": "[명사] がほしいです",
    "es": "[Sustantivo] がほしいです",
    "zh": "[名詞] がほしいです"
   },
   "meaning": {
    "en": "I want ~ (a thing).",
    "ko": "~을/를 갖고 싶어요.",
    "es": "Quiero ~ (una cosa).",
    "zh": "我想要～（物品）。"
   },
   "note": {
    "en": "Use ほしい only for things; for actions use 〜たいです. Avoid it when asking others directly.",
    "ko": "ほしい는 물건에만 써요. 동작에는 〜たいです. 상대에게 직접 묻기엔 다소 직설적이에요.",
    "es": "Usa ほしい solo para cosas; para acciones, 〜たいです. Suena directo si lo dices a otros.",
    "zh": "ほしい只用於物品；動作要用〜たいです。直接問別人會略顯失禮。"
   },
   "examples": [
    {
     "jp": "新しいかばんがほしいです。",
     "kana": "あたらしいかばんがほしいです。",
     "romaji": "atarashii kaban ga hoshii desu",
     "t": {
      "en": "I want a new bag.",
      "ko": "새 가방을 갖고 싶어요.",
      "es": "Quiero un bolso nuevo.",
      "zh": "我想要一個新包包。"
     }
    },
    {
     "jp": "もっと時間がほしいです。",
     "kana": "もっとじかんがほしいです。",
     "romaji": "motto jikan ga hoshii desu",
     "t": {
      "en": "I want more time.",
      "ko": "시간이 더 필요해요.",
      "es": "Quiero más tiempo.",
      "zh": "我想要多點時間。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-005",
   "level": "beginner",
   "pattern": "〜たいです",
   "romaji": "~ tai desu",
   "slot": {
    "en": "[Verb ます-stem] たいです",
    "ko": "[동사 ます어간] たいです",
    "es": "[Raíz del verbo] たいです",
    "zh": "[動詞ます形去掉ます] たいです"
   },
   "meaning": {
    "en": "I want to ~.",
    "ko": "~하고 싶어요.",
    "es": "Quiero ~.",
    "zh": "我想～。"
   },
   "note": {
    "en": "Drop ます and add たいです: 食べます → 食べたいです. For someone else, use 〜たがっています.",
    "ko": "ます를 떼고 たいです를 붙여요: 食べます → 食べたいです. 남의 바람은 〜たがっています.",
    "es": "Quita ます y añade たいです: 食べます → 食べたいです. Para otros: 〜たがっています.",
    "zh": "去掉ます再加たいです：食べます → 食べたいです。說別人用〜たがっています。"
   },
   "examples": [
    {
     "jp": "寿司を食べたいです。",
     "kana": "すしをたべたいです。",
     "romaji": "sushi o tabetai desu",
     "t": {
      "en": "I want to eat sushi.",
      "ko": "초밥을 먹고 싶어요.",
      "es": "Quiero comer sushi.",
      "zh": "我想吃壽司。"
     }
    },
    {
     "jp": "日本へ行きたいです。",
     "kana": "にほんへいきたいです。",
     "romaji": "nihon e ikitai desu",
     "t": {
      "en": "I want to go to Japan.",
      "ko": "일본에 가고 싶어요.",
      "es": "Quiero ir a Japón.",
      "zh": "我想去日本。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-006",
   "level": "beginner",
   "pattern": "〜てもいいですか",
   "romaji": "~ te mo ii desu ka",
   "slot": {
    "en": "[Verb て-form] もいいですか",
    "ko": "[동사 て형] もいいですか",
    "es": "[Verbo forma て] もいいですか",
    "zh": "[動詞て形] もいいですか"
   },
   "meaning": {
    "en": "May I ~?",
    "ko": "~해도 될까요?",
    "es": "¿Puedo ~?",
    "zh": "可以～嗎？"
   },
   "note": {
    "en": "Ask permission politely. The casual version is 「〜ていい?」.",
    "ko": "허락을 정중히 구해요. 반말은 「〜ていい?」.",
    "es": "Pide permiso con cortesía. En informal: «〜ていい?».",
    "zh": "禮貌地請求許可。輕鬆版是「〜ていい?」。"
   },
   "examples": [
    {
     "jp": "写真を撮ってもいいですか。",
     "kana": "しゃしんをとってもいいですか。",
     "romaji": "shashin o totte mo ii desu ka",
     "t": {
      "en": "May I take a photo?",
      "ko": "사진 찍어도 될까요?",
      "es": "¿Puedo hacer una foto?",
      "zh": "可以拍照嗎？"
     }
    },
    {
     "jp": "ここに座ってもいいですか。",
     "kana": "ここにすわってもいいですか。",
     "romaji": "koko ni suwatte mo ii desu ka",
     "t": {
      "en": "May I sit here?",
      "ko": "여기 앉아도 될까요?",
      "es": "¿Puedo sentarme aquí?",
      "zh": "我可以坐這裡嗎？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-007",
   "level": "beginner",
   "pattern": "〜てください",
   "romaji": "~ te kudasai",
   "slot": {
    "en": "[Verb て-form] ください",
    "ko": "[동사 て형] ください",
    "es": "[Verbo forma て] ください",
    "zh": "[動詞て形] ください"
   },
   "meaning": {
    "en": "Please do ~.",
    "ko": "~해 주세요.",
    "es": "Haga ~, por favor.",
    "zh": "請～。"
   },
   "note": {
    "en": "A polite request or instruction; for 'could you' with more courtesy use 〜てもらえますか.",
    "ko": "정중한 부탁·지시예요. 더 공손하게는 〜てもらえますか.",
    "es": "Petición o instrucción cortés; más cortés aún: 〜てもらえますか.",
    "zh": "禮貌的請求或指示；更客氣可說〜てもらえますか。"
   },
   "examples": [
    {
     "jp": "もう一度言ってください。",
     "kana": "もういちどいってください。",
     "romaji": "mou ichido itte kudasai",
     "t": {
      "en": "Please say that again.",
      "ko": "다시 한 번 말해 주세요.",
      "es": "Repítalo otra vez, por favor.",
      "zh": "請再說一次。"
     }
    },
    {
     "jp": "ここに名前を書いてください。",
     "kana": "ここになまえをかいてください。",
     "romaji": "koko ni namae o kaite kudasai",
     "t": {
      "en": "Please write your name here.",
      "ko": "여기에 이름을 써 주세요.",
      "es": "Escriba su nombre aquí, por favor.",
      "zh": "請在這裡寫名字。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-008",
   "level": "beginner",
   "pattern": "〜ないでください",
   "romaji": "~ naide kudasai",
   "slot": {
    "en": "[Verb ない-form] でください",
    "ko": "[동사 ない형] でください",
    "es": "[Verbo forma ない] でください",
    "zh": "[動詞ない形] でください"
   },
   "meaning": {
    "en": "Please don't ~.",
    "ko": "~하지 말아 주세요.",
    "es": "No haga ~, por favor.",
    "zh": "請不要～。"
   },
   "note": {
    "en": "Form the ない-form and add でください: 触る → 触らないでください.",
    "ko": "ない형에 でください를 붙여요: 触る → 触らないでください.",
    "es": "Forma el ない y añade でください: 触る → 触らないでください.",
    "zh": "變成ない形後加でください：触る → 触らないでください。"
   },
   "examples": [
    {
     "jp": "ここで写真を撮らないでください。",
     "kana": "ここでしゃしんをとらないでください。",
     "romaji": "koko de shashin o toranaide kudasai",
     "t": {
      "en": "Please don't take photos here.",
      "ko": "여기서 사진 찍지 말아 주세요.",
      "es": "No haga fotos aquí, por favor.",
      "zh": "請不要在這裡拍照。"
     }
    },
    {
     "jp": "心配しないでください。",
     "kana": "しんぱいしないでください。",
     "romaji": "shinpai shinaide kudasai",
     "t": {
      "en": "Please don't worry.",
      "ko": "걱정하지 마세요.",
      "es": "No se preocupe, por favor.",
      "zh": "請不要擔心。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-009",
   "level": "beginner",
   "pattern": "〜ています",
   "romaji": "~ te imasu",
   "slot": {
    "en": "[Verb て-form] います",
    "ko": "[동사 て형] います",
    "es": "[Verbo forma て] います",
    "zh": "[動詞て形] います"
   },
   "meaning": {
    "en": "is ~ing / is in the state of ~",
    "ko": "~하고 있어요 / ~해 있어요",
    "es": "está ~ando / se encuentra en estado ~",
    "zh": "正在～／處於～狀態"
   },
   "note": {
    "en": "Shows an action in progress or a continuing state: 食べています (eating), 住んでいます (live).",
    "ko": "진행 중인 동작이나 이어지는 상태를 나타내요: 食べています(먹고 있다), 住んでいます(살고 있다).",
    "es": "Muestra una acción en curso o un estado continuo: 食べています (comiendo), 住んでいます (vivir).",
    "zh": "表示進行中的動作或持續狀態：食べています（正在吃）、住んでいます（住）。"
   },
   "examples": [
    {
     "jp": "今、電車を待っています。",
     "kana": "いま、でんしゃをまっています。",
     "romaji": "ima, densha o matte imasu",
     "t": {
      "en": "I'm waiting for the train now.",
      "ko": "지금 전철을 기다리고 있어요.",
      "es": "Ahora estoy esperando el tren.",
      "zh": "我正在等電車。"
     }
    },
    {
     "jp": "彼は東京に住んでいます。",
     "kana": "かれはとうきょうにすんでいます。",
     "romaji": "kare wa Toukyou ni sunde imasu",
     "t": {
      "en": "He lives in Tokyo.",
      "ko": "그는 도쿄에 살고 있어요.",
      "es": "Él vive en Tokio.",
      "zh": "他住在東京。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-010",
   "level": "beginner",
   "pattern": "〜ました",
   "romaji": "~ mashita",
   "slot": {
    "en": "[Verb ます-form] → ました",
    "ko": "[동사 ます형] → ました",
    "es": "[Verbo forma ます] → ました",
    "zh": "[動詞ます形] → ました"
   },
   "meaning": {
    "en": "did ~ (polite past)",
    "ko": "~했습니다 (정중한 과거)",
    "es": "hice ~ (pasado cortés)",
    "zh": "做了～（禮貌過去式）"
   },
   "note": {
    "en": "Replace ます with ました for the polite past: 行きます → 行きました.",
    "ko": "ます를 ました로 바꿔요: 行きます → 行きました.",
    "es": "Cambia ます por ました para el pasado cortés: 行きます → 行きました.",
    "zh": "把ます換成ました就是禮貌過去式：行きます → 行きました。"
   },
   "examples": [
    {
     "jp": "昨日、映画を見ました。",
     "kana": "きのう、えいがをみました。",
     "romaji": "kinou, eiga o mimashita",
     "t": {
      "en": "I watched a movie yesterday.",
      "ko": "어제 영화를 봤어요.",
      "es": "Ayer vi una película.",
      "zh": "昨天看了電影。"
     }
    },
    {
     "jp": "昼ご飯を食べましたか。",
     "kana": "ひるごはんをたべましたか。",
     "romaji": "hirugohan o tabemashita ka",
     "t": {
      "en": "Did you eat lunch?",
      "ko": "점심 먹었어요?",
      "es": "¿Comiste?",
      "zh": "你吃午餐了嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-011",
   "level": "beginner",
   "pattern": "〜ません",
   "romaji": "~ masen",
   "slot": {
    "en": "[Verb ます-form] → ません",
    "ko": "[동사 ます형] → ません",
    "es": "[Verbo forma ます] → ません",
    "zh": "[動詞ます形] → ません"
   },
   "meaning": {
    "en": "do not ~ (polite negative)",
    "ko": "~하지 않습니다 (정중한 부정)",
    "es": "no hago ~ (negativo cortés)",
    "zh": "不～（禮貌否定）"
   },
   "note": {
    "en": "Replace ます with ません; the past negative is 〜ませんでした.",
    "ko": "ます를 ません으로 바꿔요. 과거 부정은 〜ませんでした.",
    "es": "Cambia ます por ません; el pasado negativo es 〜ませんでした.",
    "zh": "把ます換成ません；過去否定是〜ませんでした。"
   },
   "examples": [
    {
     "jp": "お酒は飲みません。",
     "kana": "おさけはのみません。",
     "romaji": "osake wa nomimasen",
     "t": {
      "en": "I don't drink alcohol.",
      "ko": "술은 안 마셔요.",
      "es": "No bebo alcohol.",
      "zh": "我不喝酒。"
     }
    },
    {
     "jp": "今日は行きません。",
     "kana": "きょうはいきません。",
     "romaji": "kyou wa ikimasen",
     "t": {
      "en": "I'm not going today.",
      "ko": "오늘은 안 가요.",
      "es": "Hoy no voy.",
      "zh": "今天不去。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-012",
   "level": "beginner",
   "pattern": "〜ましたか",
   "romaji": "~ mashita ka",
   "slot": {
    "en": "[Verb ます-form] → ましたか",
    "ko": "[동사 ます형] → ましたか",
    "es": "[Verbo forma ます] → ましたか",
    "zh": "[動詞ます形] → ましたか"
   },
   "meaning": {
    "en": "Did you ~? (polite past question)",
    "ko": "~했어요? (정중한 과거 의문)",
    "es": "¿Hizo ~? (pregunta cortés)",
    "zh": "做了～嗎？（禮貌過去問句）"
   },
   "note": {
    "en": "Add か to ました. Japanese questions don't need a question mark, but it's common in casual writing.",
    "ko": "ました에 か를 붙여요. 일본어 의문문엔 물음표가 필수는 아니지만 일상 글에선 자주 써요.",
    "es": "Añade か a ました. Las preguntas japonesas no necesitan signo, pero es común escribirlo.",
    "zh": "ました後加か。日文問句不一定要問號，但日常書寫很常見。"
   },
   "examples": [
    {
     "jp": "もう昼ご飯を食べましたか。",
     "kana": "もうひるごはんをたべましたか。",
     "romaji": "mou hirugohan o tabemashita ka",
     "t": {
      "en": "Have you eaten lunch yet?",
      "ko": "벌써 점심 먹었어요?",
      "es": "¿Ya has comido?",
      "zh": "你已經吃午餐了嗎？"
     }
    },
    {
     "jp": "昨日は何時に寝ましたか。",
     "kana": "きのうはなんじにねましたか。",
     "romaji": "kinou wa nanji ni nemashita ka",
     "t": {
      "en": "What time did you go to bed yesterday?",
      "ko": "어제 몇 시에 잤어요?",
      "es": "¿A qué hora te acostaste ayer?",
      "zh": "昨天幾點睡的？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-013",
   "level": "beginner",
   "pattern": "〜はありますか",
   "romaji": "~ wa arimasu ka",
   "slot": {
    "en": "[Noun] はありますか",
    "ko": "[명사] はありますか",
    "es": "[Sustantivo] はありますか",
    "zh": "[名詞] はありますか"
   },
   "meaning": {
    "en": "Do you have ~? / Is there ~?",
    "ko": "~ 있나요?",
    "es": "¿Tiene ~? / ¿Hay ~?",
    "zh": "有～嗎？"
   },
   "note": {
    "en": "For inanimate things and places; for people or animals use 「いますか」.",
    "ko": "물건·장소에 써요. 사람·동물에는 「いますか」.",
    "es": "Para cosas y lugares; para personas o animales, «いますか».",
    "zh": "用於物品和地點；人或動物要用「いますか」。"
   },
   "examples": [
    {
     "jp": "近くにコンビニはありますか。",
     "kana": "ちかくにこんびにはありますか。",
     "romaji": "chikaku ni konbini wa arimasu ka",
     "t": {
      "en": "Is there a convenience store nearby?",
      "ko": "근처에 편의점 있나요?",
      "es": "¿Hay un konbini cerca?",
      "zh": "附近有便利商店嗎？"
     }
    },
    {
     "jp": "英語のメニューはありますか。",
     "kana": "えいごのめにゅーはありますか。",
     "romaji": "eigo no menyuu wa arimasu ka",
     "t": {
      "en": "Do you have an English menu?",
      "ko": "영어 메뉴 있나요?",
      "es": "¿Tienen menú en inglés?",
      "zh": "有英文菜單嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-014",
   "level": "beginner",
   "pattern": "〜が好きです",
   "romaji": "~ ga suki desu",
   "slot": {
    "en": "[Noun] が好きです",
    "ko": "[명사] が好きです",
    "es": "[Sustantivo] が好きです",
    "zh": "[名詞] が好きです"
   },
   "meaning": {
    "en": "I like ~.",
    "ko": "~을/를 좋아해요.",
    "es": "Me gusta ~.",
    "zh": "我喜歡～。"
   },
   "note": {
    "en": "The thing you like takes が. To say what someone else likes, add the person's name or 〜みたいです.",
    "ko": "좋아하는 대상에 が를 붙여요. 남의 취향은 이름을 붙이거나 〜みたいです.",
    "es": "Lo que te gusta lleva が. Para otra persona, nombra a la persona o usa 〜みたいです.",
    "zh": "喜歡的對象用が。說別人喜歡要用名字或〜みたいです。"
   },
   "examples": [
    {
     "jp": "日本の料理が好きです。",
     "kana": "にほんのりょうりがすきです。",
     "romaji": "nihon no ryouri ga suki desu",
     "t": {
      "en": "I like Japanese food.",
      "ko": "일본 음식을 좋아해요.",
      "es": "Me gusta la comida japonesa.",
      "zh": "我喜歡日本料理。"
     }
    },
    {
     "jp": "どんな音楽が好きですか。",
     "kana": "どんなおんがくがすきですか。",
     "romaji": "donna ongaku ga suki desu ka",
     "t": {
      "en": "What kind of music do you like?",
      "ko": "어떤 음악 좋아해요?",
      "es": "¿Qué música te gusta?",
      "zh": "你喜歡什麼音樂？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-015",
   "level": "beginner",
   "pattern": "〜が嫌いです",
   "romaji": "~ ga kirai desu",
   "slot": {
    "en": "[Noun] が嫌いです",
    "ko": "[명사] が嫌いです",
    "es": "[Sustantivo] が嫌いです",
    "zh": "[名詞] が嫌いです"
   },
   "meaning": {
    "en": "I dislike ~.",
    "ko": "~을/를 싫어해요.",
    "es": "No me gusta ~. / Odio ~.",
    "zh": "我討厭～。"
   },
   "note": {
    "en": "Stronger than 「あまり好きじゃないです」; soften it if you want to be polite.",
    "ko": "「あまり好きじゃないです」보다 강해요. 정중하게 말하려면 부드럽게 바꿔요.",
    "es": "Más fuerte que «あまり好きじゃないです»; suavízalo si quieres ser cortés.",
    "zh": "比「あまり好きじゃないです」強烈；想客氣就說得委婉些。"
   },
   "examples": [
    {
     "jp": "苦い薬が嫌いです。",
     "kana": "にがいぐすりがきらいです。",
     "romaji": "nigai kusuri ga kirai desu",
     "t": {
      "en": "I dislike bitter medicine.",
      "ko": "쓴 약이 싫어요.",
      "es": "No me gusta la medicina amarga.",
      "zh": "我討厭苦藥。"
     }
    },
    {
     "jp": "混んでいる電車が嫌いです。",
     "kana": "こんでいるでんしゃがきらいです。",
     "romaji": "konde iru densha ga kirai desu",
     "t": {
      "en": "I don't like crowded trains.",
      "ko": "붐비는 전철이 싫어요.",
      "es": "No me gustan los trenes llenos.",
      "zh": "我討厭擠滿人的電車。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-016",
   "level": "beginner",
   "pattern": "〜が上手です",
   "romaji": "~ ga jouzu desu",
   "slot": {
    "en": "[Person] は [Skill] が上手です",
    "ko": "[사람] は [기술] が上手です",
    "es": "[Persona] は [Habilidad] が上手です",
    "zh": "[人] は [技能] が上手です"
   },
   "meaning": {
    "en": "is good at ~ / skilful",
    "ko": "~을 잘해요",
    "es": "es bueno en ~",
    "zh": "很擅長～"
   },
   "note": {
    "en": "Use 上手 for others, not yourself; to be modest say まだまだです.",
    "ko": "上手는 남에게 써요. 자신에겐 まだまだです(아직 멀었어요)로 겸손하게.",
    "es": "Usa 上手 para los demás, no para ti; para ser modesto: まだまだです.",
    "zh": "上手用於別人，不用來誇自己；自己就說まだまだです。"
   },
   "examples": [
    {
     "jp": "田中さんは日本語が上手です。",
     "kana": "たなかさんはにほんごがじょうずです。",
     "romaji": "Tanaka-san wa nihongo ga jouzu desu",
     "t": {
      "en": "Tanaka-san is good at Japanese.",
      "ko": "다나카 씨는 일본어를 잘해요.",
      "es": "Tanaka-san es bueno en japonés.",
      "zh": "田中先生日文很好。"
     }
    },
    {
     "jp": "とてもお上手ですね。",
     "kana": "とてもおじょうずですね。",
     "romaji": "totemo ojouzu desu ne",
     "t": {
      "en": "You're really good at it!",
      "ko": "정말 잘하시네요!",
      "es": "¡Qué bien lo haces!",
      "zh": "您真厲害！"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-017",
   "level": "beginner",
   "pattern": "〜が分かります",
   "romaji": "~ ga wakarimasu",
   "slot": {
    "en": "[Noun] が分かります",
    "ko": "[명사] が分かります",
    "es": "[Sustantivo] が分かります",
    "zh": "[名詞] が分かります"
   },
   "meaning": {
    "en": "I understand ~ / know ~",
    "ko": "~을/를 알아요 / 이해해요",
    "es": "Entiendo ~ / sé ~",
    "zh": "懂～／知道～"
   },
   "note": {
    "en": "The thing understood takes が: 日本語が分かります. Negative: 分かりません.",
    "ko": "이해하는 대상에 が를 붙여요: 日本語が分かります. 부정은 分かりません.",
    "es": "Lo que se entiende lleva が: 日本語が分かります. Negativo: 分かりません.",
    "zh": "理解的對象用が：日本語が分かります。否定是分かりません。"
   },
   "examples": [
    {
     "jp": "日本語が少し分かります。",
     "kana": "にほんごがすこしわかります。",
     "romaji": "nihongo ga sukoshi wakarimasu",
     "t": {
      "en": "I understand a little Japanese.",
      "ko": "일본어를 조금 알아요.",
      "es": "Entiendo un poco de japonés.",
      "zh": "我懂一點日文。"
     }
    },
    {
     "jp": "この意味が分かりません。",
     "kana": "このいみがわかりません。",
     "romaji": "kono imi ga wakarimasen",
     "t": {
      "en": "I don't understand this meaning.",
      "ko": "이 뜻을 모르겠어요.",
      "es": "No entiendo este significado.",
      "zh": "我不懂這個意思。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-018",
   "level": "beginner",
   "pattern": "〜があります／〜がいます",
   "romaji": "~ ga arimasu / ~ ga imasu",
   "slot": {
    "en": "[Thing] があります · [Living thing] がいます",
    "ko": "[물건] があります · [생물] がいます",
    "es": "[Cosa] があります · [Ser vivo] がいます",
    "zh": "[物品] があります · [生物] がいます"
   },
   "meaning": {
    "en": "There is ~ / I have ~",
    "ko": "~이 있어요",
    "es": "Hay ~",
    "zh": "有～"
   },
   "note": {
    "en": "あります for objects and plants, います for people and animals.",
    "ko": "물건·식물엔 あります, 사람·동물엔 います.",
    "es": "あります para objetos y plantas; います para personas y animales.",
    "zh": "物品、植物用あります；人、動物用います。"
   },
   "examples": [
    {
     "jp": "部屋にテレビがあります。",
     "kana": "へやにてれびがあります。",
     "romaji": "heya ni terebi ga arimasu",
     "t": {
      "en": "There is a TV in the room.",
      "ko": "방에 TV가 있어요.",
      "es": "Hay una televisión en la habitación.",
      "zh": "房間裡有電視。"
     }
    },
    {
     "jp": "公園に子どもがいます。",
     "kana": "こうえんにこどもがいます。",
     "romaji": "kouen ni kodomo ga imasu",
     "t": {
      "en": "There are children in the park.",
      "ko": "공원에 아이들이 있어요.",
      "es": "Hay niños en el parque.",
      "zh": "公園裡有小孩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-019",
   "level": "beginner",
   "pattern": "〜はいくらですか",
   "romaji": "~ wa ikura desu ka",
   "slot": {
    "en": "[Item] はいくらですか",
    "ko": "[물건] はいくらですか",
    "es": "[Artículo] はいくらですか",
    "zh": "[物品] はいくらですか"
   },
   "meaning": {
    "en": "How much is ~?",
    "ko": "~은 얼마예요?",
    "es": "¿Cuánto cuesta ~?",
    "zh": "～多少錢？"
   },
   "note": {
    "en": "The all-purpose price question; point at the item and say it.",
    "ko": "만능 가격 질문이에요. 물건을 가리키며 물어보세요.",
    "es": "La pregunta de precio universal; señala el artículo y dilo.",
    "zh": "萬用問價句；指著東西問就行。"
   },
   "examples": [
    {
     "jp": "これはいくらですか。",
     "kana": "これはいくらですか。",
     "romaji": "kore wa ikura desu ka",
     "t": {
      "en": "How much is this?",
      "ko": "이거 얼마예요?",
      "es": "¿Cuánto cuesta esto?",
      "zh": "這個多少錢？"
     }
    },
    {
     "jp": "入場料はいくらですか。",
     "kana": "にゅうじょうりょうはいくらですか。",
     "romaji": "nyuujouryou wa ikura desu ka",
     "t": {
      "en": "How much is the admission fee?",
      "ko": "입장료는 얼마예요?",
      "es": "¿Cuánto cuesta la entrada?",
      "zh": "入場費多少錢？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-020",
   "level": "beginner",
   "pattern": "〜は何ですか",
   "romaji": "~ wa nan desu ka",
   "slot": {
    "en": "[Thing] は何ですか",
    "ko": "[것] は何ですか",
    "es": "[Cosa] は何ですか",
    "zh": "[東西] は何ですか"
   },
   "meaning": {
    "en": "What is ~?",
    "ko": "~은 뭐예요?",
    "es": "¿Qué es ~?",
    "zh": "～是什麼？"
   },
   "note": {
    "en": "Asks the name or nature of something; for a person use だれですか.",
    "ko": "물건의 이름·정체를 물어요. 사람에겐 だれですか.",
    "es": "Pregunta el nombre o la naturaleza de algo; para una persona, だれですか.",
    "zh": "問東西的名稱或性質；問人要用だれですか。"
   },
   "examples": [
    {
     "jp": "これは何ですか。",
     "kana": "これはなんですか。",
     "romaji": "kore wa nan desu ka",
     "t": {
      "en": "What is this?",
      "ko": "이게 뭐예요?",
      "es": "¿Qué es esto?",
      "zh": "這是什麼？"
     }
    },
    {
     "jp": "日本の代表的な料理は何ですか。",
     "kana": "にほんのだいひょうてきなりょうりはなんですか。",
     "romaji": "nihon no daihyouteki na ryouri wa nan desu ka",
     "t": {
      "en": "What is Japan's signature dish?",
      "ko": "일본을 대표하는 음식은 뭐예요?",
      "es": "¿Cuál es el plato típico de Japón?",
      "zh": "日本的代表料理是什麼？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-021",
   "level": "beginner",
   "pattern": "〜はだれですか",
   "romaji": "~ wa dare desu ka",
   "slot": {
    "en": "[Person] はだれですか",
    "ko": "[사람] はだれですか",
    "es": "[Persona] はだれですか",
    "zh": "[人] はだれですか"
   },
   "meaning": {
    "en": "Who is ~?",
    "ko": "~은 누구예요?",
    "es": "¿Quién es ~?",
    "zh": "～是誰？"
   },
   "note": {
    "en": "Use どなたですか for a more polite 'who'.",
    "ko": "더 공손하게는 どなたですか.",
    "es": "Para un «quién» más cortés: どなたですか.",
    "zh": "更禮貌的「誰」是どなたですか。"
   },
   "examples": [
    {
     "jp": "あの人はだれですか。",
     "kana": "あのひとはだれですか。",
     "romaji": "ano hito wa dare desu ka",
     "t": {
      "en": "Who is that person?",
      "ko": "저 사람은 누구예요?",
      "es": "¿Quién es esa persona?",
      "zh": "那個人是誰？"
     }
    },
    {
     "jp": "この写真の人はだれですか。",
     "kana": "このしゃしんのひとはだれですか。",
     "romaji": "kono shashin no hito wa dare desu ka",
     "t": {
      "en": "Who is the person in this photo?",
      "ko": "이 사진 속 사람은 누구예요?",
      "es": "¿Quién es la persona de esta foto?",
      "zh": "這張照片裡的人是誰？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-022",
   "level": "beginner",
   "pattern": "〜は何時ですか",
   "romaji": "~ wa nanji desu ka",
   "slot": {
    "en": "[Event] は何時ですか",
    "ko": "[일정] は何時ですか",
    "es": "[Evento] は何時ですか",
    "zh": "[活動] は何時ですか"
   },
   "meaning": {
    "en": "What time is ~?",
    "ko": "~은 몇 시예요?",
    "es": "¿A qué hora es ~?",
    "zh": "～是幾點？"
   },
   "note": {
    "en": "何時 = なんじ; for 'what time do you ~' use 「何時に〜ますか」.",
    "ko": "何時는 なんじ로 읽어요. '몇 시에 ~해요'는 「何時に〜ますか」.",
    "es": "何時 se lee なんじ; para «¿a qué hora haces ~?» usa «何時に〜ますか».",
    "zh": "何時讀作なんじ；問「幾點做～」用「何時に〜ますか」。"
   },
   "examples": [
    {
     "jp": "今、何時ですか。",
     "kana": "いま、なんじですか。",
     "romaji": "ima, nanji desu ka",
     "t": {
      "en": "What time is it now?",
      "ko": "지금 몇 시예요?",
      "es": "¿Qué hora es ahora?",
      "zh": "現在幾點？"
     }
    },
    {
     "jp": "昼ご飯は何時ですか。",
     "kana": "ひるごはんはなんじですか。",
     "romaji": "hirugohan wa nanji desu ka",
     "t": {
      "en": "What time is lunch?",
      "ko": "점심은 몇 시예요?",
      "es": "¿A qué hora es la comida?",
      "zh": "午餐是幾點？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-023",
   "level": "beginner",
   "pattern": "〜はどうですか",
   "romaji": "~ wa dou desu ka",
   "slot": {
    "en": "[Noun/Topic] はどうですか",
    "ko": "[명사/주제] はどうですか",
    "es": "[Sustantivo/Tema] はどうですか",
    "zh": "[名詞/主題] はどうですか"
   },
   "meaning": {
    "en": "How is ~? / How about ~?",
    "ko": "~은 어때요?",
    "es": "¿Qué tal ~?",
    "zh": "～怎麼樣？"
   },
   "note": {
    "en": "Great for suggestions: 「コーヒーはどうですか」 = How about coffee?",
    "ko": "제안할 때 좋아요: 「コーヒーはどうですか」= 커피 어때요?",
    "es": "Ideal para sugerir: «コーヒーはどうですか» = ¿Qué tal un café?",
    "zh": "很適合提議：「コーヒーはどうですか」＝來杯咖啡怎麼樣？"
   },
   "examples": [
    {
     "jp": "このレストランはどうですか。",
     "kana": "このれすとらんはどうですか。",
     "romaji": "kono resutoran wa dou desu ka",
     "t": {
      "en": "How is this restaurant?",
      "ko": "이 식당 어때요?",
      "es": "¿Qué tal este restaurante?",
      "zh": "這家餐廳怎麼樣？"
     }
    },
    {
     "jp": "お茶はどうですか。",
     "kana": "おちゃはどうですか。",
     "romaji": "ocha wa dou desu ka",
     "t": {
      "en": "How about some tea?",
      "ko": "차 한 잔 어때요?",
      "es": "¿Qué tal un té?",
      "zh": "來杯茶怎麼樣？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-024",
   "level": "beginner",
   "pattern": "〜はどれですか",
   "romaji": "~ wa dore desu ka",
   "slot": {
    "en": "[Item] はどれですか",
    "ko": "[물건] はどれですか",
    "es": "[Artículo] はどれですか",
    "zh": "[物品] はどれですか"
   },
   "meaning": {
    "en": "Which one is ~?",
    "ko": "~은 어느 거예요?",
    "es": "¿Cuál es ~?",
    "zh": "哪一個是～？"
   },
   "note": {
    "en": "どれ is for three or more things; どちら is more polite and used for two.",
    "ko": "どれ는 셋 이상에 써요. 둘 중에선 どちら가 더 공손해요.",
    "es": "どれ es para tres o más cosas; どちら es más cortés y se usa para dos.",
    "zh": "どれ用於三個以上；兩個之間用どちら更禮貌。"
   },
   "examples": [
    {
     "jp": "私の荷物はどれですか。",
     "kana": "わたしのにもつはどれですか。",
     "romaji": "watashi no nimotsu wa dore desu ka",
     "t": {
      "en": "Which one is my luggage?",
      "ko": "제 짐은 어느 거예요?",
      "es": "¿Cuál es mi equipaje?",
      "zh": "哪一件是我的行李？"
     }
    },
    {
     "jp": "おすすめはどれですか。",
     "kana": "おすすめはどれですか。",
     "romaji": "osusume wa dore desu ka",
     "t": {
      "en": "Which one do you recommend?",
      "ko": "추천은 어느 거예요?",
      "es": "¿Cuál recomienda?",
      "zh": "推薦的是哪一個？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-025",
   "level": "beginner",
   "pattern": "〜はどんな〜ですか",
   "romaji": "~ wa donna ~ desu ka",
   "slot": {
    "en": "[Topic] はどんな [Noun] ですか",
    "ko": "[주제] はどんな [명사] ですか",
    "es": "[Tema] はどんな [Sustantivo] ですか",
    "zh": "[主題] はどんな [名詞] ですか"
   },
   "meaning": {
    "en": "What kind of ~ is ~?",
    "ko": "~은 어떤 ~예요?",
    "es": "¿Qué tipo de ~ es ~?",
    "zh": "～是怎樣的～？"
   },
   "note": {
    "en": "どんな asks about quality or type: 「どんな部屋ですか」 = what kind of room?",
    "ko": "どんな는 성질·종류를 물어요: 「どんな部屋ですか」= 어떤 방이에요?",
    "es": "どんな pregunta por la cualidad o el tipo: «どんな部屋ですか» = ¿cómo es la habitación?",
    "zh": "どんな問性質或種類：「どんな部屋ですか」＝是怎樣的房間？"
   },
   "examples": [
    {
     "jp": "どんな部屋ですか。",
     "kana": "どんなへやですか。",
     "romaji": "donna heya desu ka",
     "t": {
      "en": "What kind of room is it?",
      "ko": "어떤 방이에요?",
      "es": "¿Cómo es la habitación?",
      "zh": "是怎樣的房間？"
     }
    },
    {
     "jp": "日本の春はどんな季節ですか。",
     "kana": "にほんのはるはどんなきせつですか。",
     "romaji": "nihon no haru wa donna kisetsu desu ka",
     "t": {
      "en": "What kind of season is spring in Japan?",
      "ko": "일본의 봄은 어떤 계절이에요?",
      "es": "¿Qué estación es la primavera en Japón?",
      "zh": "日本的春天是什麼樣的季節？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-026",
   "level": "beginner",
   "pattern": "どうして〜ですか",
   "romaji": "doushite ~ desu ka",
   "slot": {
    "en": "どうして [Sentence] ですか",
    "ko": "どうして [문장] ですか",
    "es": "どうして [Oración] ですか",
    "zh": "どうして [句子] ですか"
   },
   "meaning": {
    "en": "Why ~?",
    "ko": "왜 ~예요?",
    "es": "¿Por qué ~?",
    "zh": "為什麼～？"
   },
   "note": {
    "en": "どうして is neutral; 「なんで」 is casual, 「なぜ」 is formal or written.",
    "ko": "どうして는 중립적이에요. 「なんで」는 반말, 「なぜ」는 격식·문어.",
    "es": "どうして es neutro; «なんで» es informal, «なぜ» formal o escrito.",
    "zh": "どうして中性；「なんで」口語，「なぜ」正式或書面。"
   },
   "examples": [
    {
     "jp": "どうして笑っていますか。",
     "kana": "どうしてわらっていますか。",
     "romaji": "doushite waratte imasu ka",
     "t": {
      "en": "Why are you laughing?",
      "ko": "왜 웃고 있어요?",
      "es": "¿Por qué te ríes?",
      "zh": "為什麼在笑？"
     }
    },
    {
     "jp": "どうして日本へ来ましたか。",
     "kana": "どうしてにほんへきましたか。",
     "romaji": "doushite nihon e kimashita ka",
     "t": {
      "en": "Why did you come to Japan?",
      "ko": "왜 일본에 왔어요?",
      "es": "¿Por qué viniste a Japón?",
      "zh": "為什麼來日本？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-027",
   "level": "beginner",
   "pattern": "〜から〜まで",
   "romaji": "~ kara ~ made",
   "slot": {
    "en": "[Place/Time] から [Place/Time] まで",
    "ko": "[장소/시간] から [장소/시간] まで",
    "es": "[Lugar/Hora] から [Lugar/Hora] まで",
    "zh": "[地點/時間] から [地點/時間] まで"
   },
   "meaning": {
    "en": "from ~ to ~",
    "ko": "~부터 ~까지",
    "es": "de ~ a ~",
    "zh": "從～到～"
   },
   "note": {
    "en": "Works for places and time: 東京から大阪まで, 9時から5時まで.",
    "ko": "장소·시간 모두 돼요: 東京から大阪まで, 9時から5時まで.",
    "es": "Sirve para lugares y horas: 東京から大阪まで, 9時から5時まで.",
    "zh": "地點、時間都適用：東京から大阪まで、9時から5時まで。"
   },
   "examples": [
    {
     "jp": "東京から大阪まで新幹線で行きます。",
     "kana": "とうきょうからおおさかまでしんかんせんでいきます。",
     "romaji": "Toukyou kara Oosaka made shinkansen de ikimasu",
     "t": {
      "en": "I go from Tokyo to Osaka by Shinkansen.",
      "ko": "도쿄에서 오사카까지 신칸센으로 가요.",
      "es": "Voy de Tokio a Osaka en Shinkansen.",
      "zh": "從東京搭新幹線到大阪。"
     }
    },
    {
     "jp": "店は9時から8時まで開いています。",
     "kana": "みせはくじからはちじまであいています。",
     "romaji": "mise wa kuji kara hachiji made aite imasu",
     "t": {
      "en": "The shop is open from 9 to 8.",
      "ko": "가게는 9시부터 8시까지 열어요.",
      "es": "La tienda abre de 9 a 8.",
      "zh": "店從 9 點開到 8 點。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-028",
   "level": "beginner",
   "pattern": "〜と〜",
   "romaji": "~ to ~",
   "slot": {
    "en": "[Noun] と [Noun]",
    "ko": "[명사] と [명사]",
    "es": "[Sustantivo] と [Sustantivo]",
    "zh": "[名詞] と [名詞]"
   },
   "meaning": {
    "en": "~ and ~ (complete list)",
    "ko": "~와/과 ~ (전부)",
    "es": "~ y ~ (lista completa)",
    "zh": "～和～（全部）"
   },
   "note": {
    "en": "と joins a complete list of two things; for a partial list use や.",
    "ko": "と는 둘을 빠짐없이 이어요. 일부만 들 땐 や.",
    "es": "と une una lista completa de dos cosas; para una lista parcial usa や.",
    "zh": "と連接完整兩項；只列部分用や。"
   },
   "examples": [
    {
     "jp": "パンと牛乳を買いました。",
     "kana": "ぱんとぎゅうにゅうをかいました。",
     "romaji": "pan to gyuunyuu o kaimashita",
     "t": {
      "en": "I bought bread and milk.",
      "ko": "빵과 우유를 샀어요.",
      "es": "Compré pan y leche.",
      "zh": "我買了麵包和牛奶。"
     }
    },
    {
     "jp": "父と母は旅行中です。",
     "kana": "ちちとはははりょこうちゅうです。",
     "romaji": "chichi to haha wa ryokouchuu desu",
     "t": {
      "en": "My father and mother are traveling.",
      "ko": "아버지와 어머니는 여행 중이에요.",
      "es": "Mi padre y mi madre están de viaje.",
      "zh": "爸爸和媽媽在旅行。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-029",
   "level": "beginner",
   "pattern": "〜や〜など",
   "romaji": "~ ya ~ nado",
   "slot": {
    "en": "[Noun] や [Noun] など",
    "ko": "[명사] や [명사] など",
    "es": "[Sustantivo] や [Sustantivo] など",
    "zh": "[名詞] や [名詞] など"
   },
   "meaning": {
    "en": "~ and ~, among other things",
    "ko": "~나 ~ 등",
    "es": "~ y ~, entre otros",
    "zh": "～和～等等"
   },
   "note": {
    "en": "や gives a partial list, and など adds 'etc.' — softer than と.",
    "ko": "や는 일부만 들고 など로 '등'을 붙여요. と보다 부드러워요.",
    "es": "や da una lista parcial y など añade 'etc.'; más suave que と.",
    "zh": "や列出部分，など加上「等等」，比と柔和。"
   },
   "examples": [
    {
     "jp": "おみやげに抹茶や和菓子などを買いました。",
     "kana": "おみやげにまっちゃやわがしなどをかいました。",
     "romaji": "omiyage ni matcha ya wagashi nado o kaimashita",
     "t": {
      "en": "I bought matcha, Japanese sweets and so on as souvenirs.",
      "ko": "기념품으로 말차나 화과자 등을 샀어요.",
      "es": "Compré matcha, dulces japoneses y más como recuerdos.",
      "zh": "買了抹茶、和菓子等伴手禮。"
     }
    },
    {
     "jp": "机の上に本やペンなどがあります。",
     "kana": "つくえのうえにほんやぺんなどがあります。",
     "romaji": "tsukue no ue ni hon ya pen nado ga arimasu",
     "t": {
      "en": "There are books, pens and so on on the desk.",
      "ko": "책상 위에 책이나 펜 등이 있어요.",
      "es": "Sobre el escritorio hay libros, bolígrafos, etc.",
      "zh": "桌上有書、筆之類的東西。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-030",
   "level": "beginner",
   "pattern": "〜も",
   "romaji": "~ mo",
   "slot": {
    "en": "[Noun] も",
    "ko": "[명사] も",
    "es": "[Sustantivo] も",
    "zh": "[名詞] も"
   },
   "meaning": {
    "en": "also / too",
    "ko": "~도",
    "es": "también ~",
    "zh": "～也"
   },
   "note": {
    "en": "も replaces は or が: 私も行きます = I'll go too.",
    "ko": "も는 は·が를 대신해요: 私も行きます = 저도 가요.",
    "es": "も sustituye a は o が: 私も行きます = yo también voy.",
    "zh": "も取代は或が：私も行きます＝我也去。"
   },
   "examples": [
    {
     "jp": "私も行きます。",
     "kana": "わたしもいきます。",
     "romaji": "watashi mo ikimasu",
     "t": {
      "en": "I'll go too.",
      "ko": "저도 가요.",
      "es": "Yo también voy.",
      "zh": "我也去。"
     }
    },
    {
     "jp": "これもください。",
     "kana": "これもください。",
     "romaji": "kore mo kudasai",
     "t": {
      "en": "Please give me this one too.",
      "ko": "이것도 주세요.",
      "es": "Deme esto también.",
      "zh": "也請給我這個。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-031",
   "level": "beginner",
   "pattern": "〜だけ",
   "romaji": "~ dake",
   "slot": {
    "en": "[Noun/Verb] だけ",
    "ko": "[명사/동사] だけ",
    "es": "[Sustantivo/Verbo] だけ",
    "zh": "[名詞/動詞] だけ"
   },
   "meaning": {
    "en": "only / just ~",
    "ko": "~만",
    "es": "solo / solo ~",
    "zh": "只～／只有～"
   },
   "note": {
    "en": "だけ sets a limit; 「〜だけください」 = only that many, please.",
    "ko": "だけ는 한도를 정해요. 「〜だけください」= 그것만 주세요.",
    "es": "だけ marca un límite; «〜だけください» = solo eso, por favor.",
    "zh": "だけ限定範圍；「〜だけください」＝只要那個。"
   },
   "examples": [
    {
     "jp": "水を一つだけください。",
     "kana": "みずをひとつだけください。",
     "romaji": "mizu o hitotsu dake kudasai",
     "t": {
      "en": "Just one water, please.",
      "ko": "물 하나만 주세요.",
      "es": "Solo un agua, por favor.",
      "zh": "只要一瓶水就好。"
     }
    },
    {
     "jp": "見ているだけです。",
     "kana": "みているだけです。",
     "romaji": "mite iru dake desu",
     "t": {
      "en": "I'm just looking.",
      "ko": "그냥 구경하는 거예요.",
      "es": "Solo estoy mirando.",
      "zh": "只是看看而已。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-032",
   "level": "beginner",
   "pattern": "〜ぐらい",
   "romaji": "~ gurai",
   "slot": {
    "en": "[Number/Amount] ぐらい",
    "ko": "[수량] ぐらい",
    "es": "[Número/Cantidad] ぐらい",
    "zh": "[數量] ぐらい"
   },
   "meaning": {
    "en": "about / approximately ~",
    "ko": "~쯤",
    "es": "aproximadamente ~ / unos ~",
    "zh": "大約～"
   },
   "note": {
    "en": "ぐらい shows an approximate amount; ほど is a slightly more formal version.",
    "ko": "ぐらい는 대략적인 양을 나타내요. ほど는 조금 더 격식 있어요.",
    "es": "ぐらい indica cantidad aproximada; ほど es un poco más formal.",
    "zh": "ぐらい表示大概數量；ほど稍微正式。"
   },
   "examples": [
    {
     "jp": "駅まで十分ぐらいです。",
     "kana": "えきまでじゅっぷんぐらいです。",
     "romaji": "eki made juppun gurai desu",
     "t": {
      "en": "It's about ten minutes to the station.",
      "ko": "역까지 십 분쯤이에요.",
      "es": "Son unos diez minutos hasta la estación.",
      "zh": "到車站大約十分鐘。"
     }
    },
    {
     "jp": "三千円ぐらいかかりました。",
     "kana": "さんぜんえんぐらいかかりました。",
     "romaji": "sanzen'en gurai kakarimashita",
     "t": {
      "en": "It cost about 3,000 yen.",
      "ko": "3천 엔쯤 들었어요.",
      "es": "Costó unos 3.000 yenes.",
      "zh": "花了大約三千日圓。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-033",
   "level": "beginner",
   "pattern": "〜より〜のほうが",
   "romaji": "~ yori ~ no hou ga",
   "slot": {
    "en": "[Noun A] より [Noun B] のほうが",
    "ko": "[명사 A] より [명사 B] のほうが",
    "es": "[Sustantivo A] より [Sustantivo B] のほうが",
    "zh": "[名詞 A] より [名詞 B] のほうが"
   },
   "meaning": {
    "en": "B is more ~ than A",
    "ko": "A보다 B가 더 ~해요",
    "es": "B es más ~ que A",
    "zh": "B 比 A 更～"
   },
   "note": {
    "en": "「のほうが」 highlights the chosen one; put the adjective at the end.",
    "ko": "「のほうが」는 고른 쪽을 강조해요. 형용사는 문장 끝에.",
    "es": "«のほうが» destaca la opción elegida; el adjetivo va al final.",
    "zh": "「のほうが」強調所選的一方；形容詞放句尾。"
   },
   "examples": [
    {
     "jp": "電車よりバスのほうが安いです。",
     "kana": "でんしゃよりばすのほうがやすいです。",
     "romaji": "densha yori basu no hou ga yasui desu",
     "t": {
      "en": "The bus is cheaper than the train.",
      "ko": "전철보다 버스가 더 싸요.",
      "es": "El autobús es más barato que el tren.",
      "zh": "公車比電車便宜。"
     }
    },
    {
     "jp": "夏より冬のほうが好きです。",
     "kana": "なつよりふゆのほうがすきです。",
     "romaji": "natsu yori fuyu no hou ga suki desu",
     "t": {
      "en": "I like winter more than summer.",
      "ko": "여름보다 겨울을 더 좋아해요.",
      "es": "Me gusta más el invierno que el verano.",
      "zh": "比起夏天我更喜歡冬天。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-034",
   "level": "beginner",
   "pattern": "〜がいちばん",
   "romaji": "~ ga ichiban",
   "slot": {
    "en": "[Group] で [Noun] がいちばん [Adj] です",
    "ko": "[범위] で [명사] がいちばん [형용사] です",
    "es": "[Grupo] で [Sustantivo] がいちばん [Adj] です",
    "zh": "[範圍] で [名詞] がいちばん [形容詞] です"
   },
   "meaning": {
    "en": "~ is the most ~",
    "ko": "~이 가장 ~해요",
    "es": "~ es el más ~",
    "zh": "～最～"
   },
   "note": {
    "en": "いちばん = number one; pair it with a group marked by で.",
    "ko": "いちばん = 1번·가장. 범위에는 で를 붙여요.",
    "es": "いちばん = número uno; acompaña un grupo marcado con で.",
    "zh": "いちばん＝第一、最；範圍用で標示。"
   },
   "examples": [
    {
     "jp": "果物の中でりんごがいちばん好きです。",
     "kana": "くだもののなかでりんごがいちばんすきです。",
     "romaji": "kudamono no naka de ringo ga ichiban suki desu",
     "t": {
      "en": "Among fruits, I like apples best.",
      "ko": "과일 중에서 사과를 제일 좋아해요.",
      "es": "De las frutas, la manzana es mi favorita.",
      "zh": "水果裡我最喜歡蘋果。"
     }
    },
    {
     "jp": "日本で富士山がいちばん高い山です。",
     "kana": "にほんでふじさんがいちばんたかいやまです。",
     "romaji": "nihon de Fujisan ga ichiban takai yama desu",
     "t": {
      "en": "Mount Fuji is the highest mountain in Japan.",
      "ko": "일본에서 후지산이 가장 높은 산이에요.",
      "es": "El monte Fuji es la montaña más alta de Japón.",
      "zh": "富士山是日本最高的山。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-035",
   "level": "beginner",
   "pattern": "〜のほうがいいです",
   "romaji": "~ no hou ga ii desu",
   "slot": {
    "en": "[Noun A] より [Noun B] のほうがいいです",
    "ko": "[명사 A] より [명사 B] のほうがいいです",
    "es": "[Sustantivo A] より [Sustantivo B] のほうがいいです",
    "zh": "[名詞 A] より [名詞 B] のほうがいいです"
   },
   "meaning": {
    "en": "B is better / I prefer B",
    "ko": "B가 더 좋아요",
    "es": "B es mejor / prefiero B",
    "zh": "B 比較好"
   },
   "note": {
    "en": "Use it to give a preference or advice: 「こっちのほうがいいですよ」.",
    "ko": "취향·조언을 말할 때 써요: 「こっちのほうがいいですよ」.",
    "es": "Úsalo para preferencias o consejos: «こっちのほうがいいですよ».",
    "zh": "用來表達偏好或建議：「こっちのほうがいいですよ」。"
   },
   "examples": [
    {
     "jp": "こっちのほうがいいです。",
     "kana": "こっちのほうがいいです。",
     "romaji": "kocchi no hou ga ii desu",
     "t": {
      "en": "This one is better.",
      "ko": "이쪽이 더 좋아요.",
      "es": "Este es mejor.",
      "zh": "這個比較好。"
     }
    },
    {
     "jp": "赤より青のほうがいいです。",
     "kana": "あかよりあおのほうがいいです。",
     "romaji": "aka yori ao no hou ga ii desu",
     "t": {
      "en": "I prefer blue to red.",
      "ko": "빨강보다 파랑이 좋아요.",
      "es": "Prefiero el azul al rojo.",
      "zh": "比起紅色我更喜歡藍色。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-036",
   "level": "beginner",
   "pattern": "〜になります",
   "romaji": "~ ni narimasu",
   "slot": {
    "en": "[Noun に / な-adj に / い-adj く] なります",
    "ko": "[명사 に / な형용사 に / い형용사 く] なります",
    "es": "[Sustantivo に / adj な に / adj い く] なります",
    "zh": "[名詞 に / な形容詞 に / い形容詞 く] なります"
   },
   "meaning": {
    "en": "become ~",
    "ko": "~이 되다 / ~해지다",
    "es": "convertirse en ~ / volverse ~",
    "zh": "變成～"
   },
   "note": {
    "en": "Na-adjectives add に: 静かになります; i-adjectives change い → く: 寒くなります.",
    "ko": "な형용사는 に: 静かになります. い형용사는 い → く: 寒くなります.",
    "es": "Los adj. な añaden に: 静かになります; los adj. い cambian い → く: 寒くなります.",
    "zh": "な形容詞加に：静かになります；い形容詞把い變く：寒くなります。"
   },
   "examples": [
    {
     "jp": "春になると、暖かくなります。",
     "kana": "はるになると、あたたかくなります。",
     "romaji": "haru ni naru to, atatakaku narimasu",
     "t": {
      "en": "When spring comes, it gets warm.",
      "ko": "봄이 되면 따뜻해져요.",
      "es": "Cuando llega la primavera, se vuelve más cálido.",
      "zh": "春天一到就變暖了。"
     }
    },
    {
     "jp": "田中さんは先生になりました。",
     "kana": "たなかさんはせんせいになりました。",
     "romaji": "Tanaka-san wa sensei ni narimashita",
     "t": {
      "en": "Tanaka-san became a teacher.",
      "ko": "다나카 씨는 선생님이 되었어요.",
      "es": "Tanaka-san se convirtió en profesor.",
      "zh": "田中先生成為老師了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-037",
   "level": "beginner",
   "pattern": "〜にします",
   "romaji": "~ ni shimasu",
   "slot": {
    "en": "[Noun] にします",
    "ko": "[명사] にします",
    "es": "[Sustantivo] にします",
    "zh": "[名詞] にします"
   },
   "meaning": {
    "en": "I'll go with ~ / decide on ~",
    "ko": "~로 할게요",
    "es": "Me quedo con ~ / elijo ~",
    "zh": "就選～"
   },
   "note": {
    "en": "Used when choosing from options, e.g. ordering: 「私はコーヒーにします」.",
    "ko": "여러 선택지 중 고를 때 써요. 주문할 때 「私はコーヒーにします」.",
    "es": "Se usa al elegir entre opciones, p. ej. al pedir: «私はコーヒーにします».",
    "zh": "從選項中挑一個時用，例如點餐：「私はコーヒーにします」。"
   },
   "examples": [
    {
     "jp": "私はコーヒーにします。",
     "kana": "わたしはこーひーにします。",
     "romaji": "watashi wa koohii ni shimasu",
     "t": {
      "en": "I'll have coffee.",
      "ko": "저는 커피로 할게요.",
      "es": "Yo tomaré café.",
      "zh": "我要咖啡。"
     }
    },
    {
     "jp": "飲み物は何にしますか。",
     "kana": "のみものはなににしますか。",
     "romaji": "nomimono wa nani ni shimasu ka",
     "t": {
      "en": "What will you have to drink?",
      "ko": "음료는 뭘로 하실래요?",
      "es": "¿Qué va a beber?",
      "zh": "飲料要選什麼？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-038",
   "level": "beginner",
   "pattern": "〜に行きます",
   "romaji": "~ ni ikimasu",
   "slot": {
    "en": "[Place / Verb ます-stem] に行きます",
    "ko": "[장소 / 동사 ます어간] に行きます",
    "es": "[Lugar / Raíz del verbo] に行きます",
    "zh": "[地點 / 動詞ます形去掉ます] に行きます"
   },
   "meaning": {
    "en": "go to ~ / go in order to ~",
    "ko": "~에 가요 / ~하러 가요",
    "es": "ir a ~ / ir para ~",
    "zh": "去～／去做～"
   },
   "note": {
    "en": "Place + に, or verb stem + に行きます: 食べに行きます = go to eat.",
    "ko": "장소 + に, 또는 동사 어간 + に行きます: 食べに行きます = 먹으러 가다.",
    "es": "Lugar + に, o raíz del verbo + に行きます: 食べに行きます = ir a comer.",
    "zh": "地點＋に，或動詞ます形去掉ます＋に行きます：食べに行きます＝去吃。"
   },
   "examples": [
    {
     "jp": "明日、京都に行きます。",
     "kana": "あした、きょうとにいきます。",
     "romaji": "ashita, Kyouto ni ikimasu",
     "t": {
      "en": "I'm going to Kyoto tomorrow.",
      "ko": "내일 교토에 가요.",
      "es": "Mañana voy a Kioto.",
      "zh": "明天去京都。"
     }
    },
    {
     "jp": "昼ご飯を食べに行きます。",
     "kana": "ひるごはんをたべにいきます。",
     "romaji": "hirugohan o tabe ni ikimasu",
     "t": {
      "en": "I'm going to eat lunch.",
      "ko": "점심 먹으러 가요.",
      "es": "Voy a comer.",
      "zh": "去吃午餐。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-039",
   "level": "beginner",
   "pattern": "〜で行きます",
   "romaji": "~ de ikimasu",
   "slot": {
    "en": "[Transport] で行きます",
    "ko": "[교통수단] で行きます",
    "es": "[Transporte] で行きます",
    "zh": "[交通工具] で行きます"
   },
   "meaning": {
    "en": "go by ~",
    "ko": "~타고 가요",
    "es": "ir en ~",
    "zh": "搭～去"
   },
   "note": {
    "en": "で marks the means of transport: 電車で, バスで, タクシーで, 歩いて (on foot).",
    "ko": "で는 이동 수단을 나타내요: 電車で, バスで, タクシーで, 歩いて(걸어서).",
    "es": "で marca el medio de transporte: 電車で, バスで, タクシーで, 歩いて (a pie).",
    "zh": "で標示交通方式：電車で、バスで、タクシーで、歩いて（走路）。"
   },
   "examples": [
    {
     "jp": "会社まで電車で行きます。",
     "kana": "かいしゃまででんしゃでいきます。",
     "romaji": "kaisha made densha de ikimasu",
     "t": {
      "en": "I go to work by train.",
      "ko": "회사까지 전철로 가요.",
      "es": "Voy al trabajo en tren.",
      "zh": "我搭電車去公司。"
     }
    },
    {
     "jp": "空港まで何で行きますか。",
     "kana": "くうこうまでなんでいきますか。",
     "romaji": "kuukou made nani de ikimasu ka",
     "t": {
      "en": "What will you take to the airport?",
      "ko": "공항까지 뭘 타고 가요?",
      "es": "¿Cómo vas al aeropuerto?",
      "zh": "搭什麼去機場？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-040",
   "level": "beginner",
   "pattern": "〜に乗ります",
   "romaji": "~ ni norimasu",
   "slot": {
    "en": "[Transport] に乗ります",
    "ko": "[교통수단] に乗ります",
    "es": "[Transporte] に乗ります",
    "zh": "[交通工具] に乗ります"
   },
   "meaning": {
    "en": "get on / ride ~",
    "ko": "~을/를 타요",
    "es": "subir a / tomar ~",
    "zh": "搭上／乘坐～"
   },
   "note": {
    "en": "乗ります takes に: バスに乗ります. Get off with 「〜を降ります」.",
    "ko": "乗ります는 に를 써요: バスに乗ります. 내릴 땐 「〜を降ります」.",
    "es": "乗ります lleva に: バスに乗ります. Para bajar: «〜を降ります».",
    "zh": "乗ります用に：バスに乗ります。下車用「〜を降ります」。"
   },
   "examples": [
    {
     "jp": "東京駅で新幹線に乗ります。",
     "kana": "とうきょうえきでしんかんせんにのります。",
     "romaji": "Toukyou-eki de shinkansen ni norimasu",
     "t": {
      "en": "I'll take the Shinkansen at Tokyo Station.",
      "ko": "도쿄역에서 신칸센을 타요.",
      "es": "Tomo el Shinkansen en la estación de Tokio.",
      "zh": "在東京站搭新幹線。"
     }
    },
    {
     "jp": "どの電車に乗ればいいですか。",
     "kana": "どのでんしゃにのればいいですか。",
     "romaji": "dono densha ni noreba ii desu ka",
     "t": {
      "en": "Which train should I take?",
      "ko": "어느 전철을 타야 해요?",
      "es": "¿Qué tren debo tomar?",
      "zh": "我該搭哪一班電車？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-041",
   "level": "beginner",
   "pattern": "〜を降ります",
   "romaji": "~ o orimasu",
   "slot": {
    "en": "[Place/Transport] を降ります",
    "ko": "[장소/교통수단] を降ります",
    "es": "[Lugar/Transporte] を降ります",
    "zh": "[地點/交通工具] を降ります"
   },
   "meaning": {
    "en": "get off ~",
    "ko": "~에서 내려요",
    "es": "bajarse de ~",
    "zh": "在～下車"
   },
   "note": {
    "en": "The place you leave takes を: 次の駅で降ります.",
    "ko": "떠나는 곳에 を를 써요: 次の駅で降ります.",
    "es": "El lugar que dejas lleva を: 次の駅で降ります.",
    "zh": "離開的地點用を：次の駅で降ります。"
   },
   "examples": [
    {
     "jp": "次の駅で降ります。",
     "kana": "つぎのえきでおります。",
     "romaji": "tsugi no eki de orimasu",
     "t": {
      "en": "I'll get off at the next station.",
      "ko": "다음 역에서 내려요.",
      "es": "Me bajo en la próxima estación.",
      "zh": "我在下一站下車。"
     }
    },
    {
     "jp": "新宿でバスを降ります。",
     "kana": "しんじゅくでばすをおります。",
     "romaji": "Shinjuku de basu o orimasu",
     "t": {
      "en": "I'll get off the bus at Shinjuku.",
      "ko": "신주쿠에서 버스에서 내려요.",
      "es": "Me bajo del autobús en Shinjuku.",
      "zh": "我在新宿下公車。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-042",
   "level": "beginner",
   "pattern": "〜をお願いします",
   "romaji": "~ o onegai shimasu",
   "slot": {
    "en": "[Noun] をお願いします",
    "ko": "[명사] をお願いします",
    "es": "[Sustantivo] をお願いします",
    "zh": "[名詞] をお願いします"
   },
   "meaning": {
    "en": "~, please / I'd like ~, please",
    "ko": "~ 부탁드려요 / ~ 주세요",
    "es": "~, por favor",
    "zh": "麻煩給我～"
   },
   "note": {
    "en": "More polite than をください and used for requests and orders: 「お水をお願いします」.",
    "ko": "をください보다 공손해요. 부탁·주문에 써요: 「お水をお願いします」.",
    "es": "Más cortés que をください; sirve para peticiones y pedidos: «お水をお願いします».",
    "zh": "比をください更客氣，用於請託和點餐：「お水をお願いします」。"
   },
   "examples": [
    {
     "jp": "生ビールを一つお願いします。",
     "kana": "なまびーるをひとつおねがいします。",
     "romaji": "nama biiru o hitotsu onegai shimasu",
     "t": {
      "en": "One draft beer, please.",
      "ko": "생맥주 한 잔 부탁해요.",
      "es": "Una cerveza de barril, por favor.",
      "zh": "請給我一杯生啤酒。"
     }
    },
    {
     "jp": "チェックインをお願いします。",
     "kana": "ちぇっくいんをおねがいします。",
     "romaji": "chekku-in o onegai shimasu",
     "t": {
      "en": "Check-in, please.",
      "ko": "체크인 부탁드려요.",
      "es": "El check-in, por favor.",
      "zh": "麻煩辦理入住。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-043",
   "level": "beginner",
   "pattern": "〜ができます",
   "romaji": "~ ga dekimasu",
   "slot": {
    "en": "[Noun / Verb こと] ができます",
    "ko": "[명사 / 동사 こと] ができます",
    "es": "[Sustantivo / Verbo こと] ができます",
    "zh": "[名詞 / 動詞 こと] ができます"
   },
   "meaning": {
    "en": "can do ~ / ~ is possible",
    "ko": "~할 수 있어요 / ~이 돼요",
    "es": "puedo ~ / se puede ~",
    "zh": "會～／可以～"
   },
   "note": {
    "en": "For nouns: 日本語ができます; for verbs: 泳ぐことができます.",
    "ko": "명사에는 日本語ができます, 동사에는 泳ぐことができます.",
    "es": "Con sustantivos: 日本語ができます; con verbos: 泳ぐことができます.",
    "zh": "名詞用日本語ができます；動詞用泳ぐことができます。"
   },
   "examples": [
    {
     "jp": "私は日本語が少しできます。",
     "kana": "わたしはにほんごがすこしできます。",
     "romaji": "watashi wa nihongo ga sukoshi dekimasu",
     "t": {
      "en": "I can speak a little Japanese.",
      "ko": "저는 일본어를 조금 할 수 있어요.",
      "es": "Sé un poco de japonés.",
      "zh": "我會一點日文。"
     }
    },
    {
     "jp": "ここで写真を撮ることができます。",
     "kana": "ここでしゃしんをとることができます。",
     "romaji": "koko de shashin o toru koto ga dekimasu",
     "t": {
      "en": "You can take photos here.",
      "ko": "여기서 사진을 찍을 수 있어요.",
      "es": "Aquí se pueden hacer fotos.",
      "zh": "這裡可以拍照。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-044",
   "level": "beginner",
   "pattern": "〜ができません",
   "romaji": "~ ga dekimasen",
   "slot": {
    "en": "[Noun / Verb こと] ができません",
    "ko": "[명사 / 동사 こと] ができません",
    "es": "[Sustantivo / Verbo こと] ができません",
    "zh": "[名詞 / 動詞 こと] ができません"
   },
   "meaning": {
    "en": "cannot do ~",
    "ko": "~할 수 없어요",
    "es": "no puedo ~ / no se puede ~",
    "zh": "不會～／不能～"
   },
   "note": {
    "en": "Negative of できます; 「あまりできません」 softens it to 'not very good at'.",
    "ko": "できます의 부정이에요. 「あまりできません」라고 하면 '잘 못해요'로 부드러워져요.",
    "es": "Negativo de できます; «あまりできません» lo suaviza a 'no muy bueno'.",
    "zh": "できます的否定；「あまりできません」就是「不太會」。"
   },
   "examples": [
    {
     "jp": "英語ができません。",
     "kana": "えいごができません。",
     "romaji": "eigo ga dekimasen",
     "t": {
      "en": "I can't speak English.",
      "ko": "영어를 못 해요.",
      "es": "No sé inglés.",
      "zh": "我不會英文。"
     }
    },
    {
     "jp": "今日は来ることができません。",
     "kana": "きょうはくることができません。",
     "romaji": "kyou wa kuru koto ga dekimasen",
     "t": {
      "en": "I can't come today.",
      "ko": "오늘은 올 수 없어요.",
      "es": "Hoy no puedo venir.",
      "zh": "今天來不了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-045",
   "level": "beginner",
   "pattern": "〜のは〜です",
   "romaji": "~ no wa ~ desu",
   "slot": {
    "en": "[Verb 辞書形] のは [Adj/Noun] です",
    "ko": "[동사 사전형] のは [형용사/명사] です",
    "es": "[Verbo forma dicc.] のは [Adj/Sust.] です",
    "zh": "[動詞原形] のは [形容詞/名詞] です"
   },
   "meaning": {
    "en": "Doing ~ is ...",
    "ko": "~하는 것은 ...예요",
    "es": "Hacer ~ es ...",
    "zh": "做～是…"
   },
   "note": {
    "en": "のは turns a verb into a topic: 読むのは楽しいです = Reading is fun.",
    "ko": "のは가 동사를 주제로 바꿔요: 読むのは楽しいです = 읽는 것은 즐거워요.",
    "es": "のは convierte un verbo en tema: 読むのは楽しいです = leer es divertido.",
    "zh": "のは把動詞變成主題：読むのは楽しいです＝閱讀很有趣。"
   },
   "examples": [
    {
     "jp": "日本語を話すのは楽しいです。",
     "kana": "にほんごをはなすのはたのしいです。",
     "romaji": "nihongo o hanasu no wa tanoshii desu",
     "t": {
      "en": "Speaking Japanese is fun.",
      "ko": "일본어로 말하는 건 즐거워요.",
      "es": "Hablar japonés es divertido.",
      "zh": "說日文很有趣。"
     }
    },
    {
     "jp": "早起きするのは大変です。",
     "kana": "はやおきするのはたいへんです。",
     "romaji": "hayaoki suru no wa taihen desu",
     "t": {
      "en": "Getting up early is tough.",
      "ko": "일찍 일어나는 건 힘들어요.",
      "es": "Madrugar es duro.",
      "zh": "早起很辛苦。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-046",
   "level": "beginner",
   "pattern": "〜のが好きです",
   "romaji": "~ no ga suki desu",
   "slot": {
    "en": "[Verb 辞書形] のが好きです",
    "ko": "[동사 사전형] のが好きです",
    "es": "[Verbo forma dicc.] のが好きです",
    "zh": "[動詞原形] のが好きです"
   },
   "meaning": {
    "en": "I like ~ing",
    "ko": "~하는 걸 좋아해요",
    "es": "Me gusta ~er",
    "zh": "我喜歡做～"
   },
   "note": {
    "en": "Verb + のが + 好きです: 見るのが好きです = I like watching.",
    "ko": "동사 + のが + 好きです: 見るのが好きです = 보는 걸 좋아해요.",
    "es": "Verbo + のが + 好きです: 見るのが好きです = me gusta ver.",
    "zh": "動詞＋のが＋好きです：見るのが好きです＝喜歡看。"
   },
   "examples": [
    {
     "jp": "音楽を聞くのが好きです。",
     "kana": "おんがくをきくのがすきです。",
     "romaji": "ongaku o kiku no ga suki desu",
     "t": {
      "en": "I like listening to music.",
      "ko": "음악 듣는 걸 좋아해요.",
      "es": "Me gusta escuchar música.",
      "zh": "我喜歡聽音樂。"
     }
    },
    {
     "jp": "旅行するのが好きです。",
     "kana": "りょこうするのがすきです。",
     "romaji": "ryokou suru no ga suki desu",
     "t": {
      "en": "I like traveling.",
      "ko": "여행하는 걸 좋아해요.",
      "es": "Me gusta viajar.",
      "zh": "我喜歡旅行。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-047",
   "level": "beginner",
   "pattern": "〜のを忘れました",
   "romaji": "~ no o wasuremashita",
   "slot": {
    "en": "[Verb 辞書形] のを忘れました",
    "ko": "[동사 사전형] のを忘れました",
    "es": "[Verbo forma dicc.] のを忘れました",
    "zh": "[動詞原形] のを忘れました"
   },
   "meaning": {
    "en": "I forgot to ~",
    "ko": "~하는 걸 잊었어요",
    "es": "Olvidé ~",
    "zh": "忘了～"
   },
   "note": {
    "en": "忘れました with のを = forgot to do something; forgot a thing is 「〜を忘れました」.",
    "ko": "のを + 忘れました = ~하는 걸 잊다. 물건을 잊은 건 「〜を忘れました」.",
    "es": "のを + 忘れました = olvidar hacer algo; olvidar una cosa es «〜を忘れました».",
    "zh": "のを＋忘れました＝忘了做某事；忘了帶東西用「〜を忘れました」。"
   },
   "examples": [
    {
     "jp": "財布を持ってくるのを忘れました。",
     "kana": "さいふをもってくるのをわすれました。",
     "romaji": "saifu o motte kuru no o wasuremashita",
     "t": {
      "en": "I forgot to bring my wallet.",
      "ko": "지갑 가져오는 걸 잊었어요.",
      "es": "Olvidé traer la cartera.",
      "zh": "我忘了帶錢包。"
     }
    },
    {
     "jp": "鍵をかけるのを忘れました。",
     "kana": "かぎをかけるのをわすれました。",
     "romaji": "kagi o kakeru no o wasuremashita",
     "t": {
      "en": "I forgot to lock the door.",
      "ko": "문 잠그는 걸 잊었어요.",
      "es": "Olvidé cerrar con llave.",
      "zh": "我忘了鎖門。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-048",
   "level": "beginner",
   "pattern": "〜を教えてください",
   "romaji": "~ o oshiete kudasai",
   "slot": {
    "en": "[Topic] を教えてください",
    "ko": "[주제] を教えてください",
    "es": "[Tema] を教えてください",
    "zh": "[主題] を教えてください"
   },
   "meaning": {
    "en": "Please tell me / teach me ~",
    "ko": "~을 알려 주세요",
    "es": "Por favor, dígame ~",
    "zh": "請告訴我～"
   },
   "note": {
    "en": "Use it for information and names: 「読み方を教えてください」.",
    "ko": "정보·이름을 물을 때 써요: 「読み方を教えてください」.",
    "es": "Úsalo para información y nombres: «読み方を教えてください».",
    "zh": "用於資訊和名稱：「読み方を教えてください」。"
   },
   "examples": [
    {
     "jp": "この漢字の読み方を教えてください。",
     "kana": "このかんじのよみかたをおしえてください。",
     "romaji": "kono kanji no yomikata o oshiete kudasai",
     "t": {
      "en": "Please tell me how to read this kanji.",
      "ko": "이 한자의 읽는 법을 알려 주세요.",
      "es": "¿Me dice cómo se lee este kanji?",
      "zh": "請告訴我這個漢字的讀法。"
     }
    },
    {
     "jp": "おすすめの店を教えてください。",
     "kana": "おすすめのみせをおしえてください。",
     "romaji": "osusume no mise o oshiete kudasai",
     "t": {
      "en": "Please tell me a good shop.",
      "ko": "추천 가게를 알려 주세요.",
      "es": "¿Me recomienda una tienda?",
      "zh": "請推薦一家店。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-049",
   "level": "beginner",
   "pattern": "〜を待っています",
   "romaji": "~ o matte imasu",
   "slot": {
    "en": "[Person/Thing] を待っています",
    "ko": "[사람/물건] を待っています",
    "es": "[Persona/Cosa] を待っています",
    "zh": "[人/物品] を待っています"
   },
   "meaning": {
    "en": "I'm waiting for ~",
    "ko": "~을/를 기다리고 있어요",
    "es": "Estoy esperando ~",
    "zh": "我在等～"
   },
   "note": {
    "en": "待つ takes を for the person or thing you wait for.",
    "ko": "待つ는 기다리는 대상에 を를 써요.",
    "es": "待つ lleva を para la persona o cosa que esperas.",
    "zh": "待つ用を標示等待的對象。"
   },
   "examples": [
    {
     "jp": "友達を待っています。",
     "kana": "ともだちをまっています。",
     "romaji": "tomodachi o matte imasu",
     "t": {
      "en": "I'm waiting for a friend.",
      "ko": "친구를 기다리고 있어요.",
      "es": "Estoy esperando a un amigo.",
      "zh": "我在等朋友。"
     }
    },
    {
     "jp": "ここでバスを待っています。",
     "kana": "ここでばすをまっています。",
     "romaji": "koko de basu o matte imasu",
     "t": {
      "en": "I'm waiting for the bus here.",
      "ko": "여기서 버스를 기다리고 있어요.",
      "es": "Estoy esperando el autobús aquí.",
      "zh": "我在這裡等公車。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-050",
   "level": "beginner",
   "pattern": "〜を探しています",
   "romaji": "~ o sagashite imasu",
   "slot": {
    "en": "[Person/Thing] を探しています",
    "ko": "[사람/물건] を探しています",
    "es": "[Persona/Cosa] を探しています",
    "zh": "[人/物品] を探しています"
   },
   "meaning": {
    "en": "I'm looking for ~",
    "ko": "~을/를 찾고 있어요",
    "es": "Estoy buscando ~",
    "zh": "我在找～"
   },
   "note": {
    "en": "The shop-help opener: 「すみません、〜を探しています」.",
    "ko": "가게에서 말을 걸 때의 기본: 「すみません、〜を探しています」.",
    "es": "La frase para pedir ayuda en una tienda: «すみません、〜を探しています».",
    "zh": "在店裡求助的開場句：「すみません、〜を探しています」。"
   },
   "examples": [
    {
     "jp": "トイレを探しています。",
     "kana": "といれをさがしています。",
     "romaji": "toire o sagashite imasu",
     "t": {
      "en": "I'm looking for a restroom.",
      "ko": "화장실을 찾고 있어요.",
      "es": "Estoy buscando un baño.",
      "zh": "我在找洗手間。"
     }
    },
    {
     "jp": "この近くのホテルを探しています。",
     "kana": "このちかくのほてるをさがしています。",
     "romaji": "kono chikaku no hoteru o sagashite imasu",
     "t": {
      "en": "I'm looking for a hotel near here.",
      "ko": "이 근처 호텔을 찾고 있어요.",
      "es": "Busco un hotel cerca de aquí.",
      "zh": "我在找這附近的飯店。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-051",
   "level": "beginner",
   "pattern": "〜を持っています",
   "romaji": "~ o motte imasu",
   "slot": {
    "en": "[Thing] を持っています",
    "ko": "[물건] を持っています",
    "es": "[Cosa] を持っています",
    "zh": "[物品] を持っています"
   },
   "meaning": {
    "en": "I have ~ / I'm carrying ~",
    "ko": "~을/를 갖고 있어요",
    "es": "Tengo / llevo ~",
    "zh": "我有／帶著～"
   },
   "note": {
    "en": "持っています shows possession or carrying; 持っていますか asks 'do you have ~'.",
    "ko": "持っています는 소유·휴대를 나타내요. 持っていますか는 '갖고 있나요?'.",
    "es": "持っています indica posesión o llevar encima; 持っていますか pregunta '¿tienes ~?'.",
    "zh": "持っています表示擁有或攜帶；持っていますか問「你有～嗎」。"
   },
   "examples": [
    {
     "jp": "パスポートを持っています。",
     "kana": "ぱすぽーとをもっています。",
     "romaji": "pasupooto o motte imasu",
     "t": {
      "en": "I have my passport.",
      "ko": "여권을 갖고 있어요.",
      "es": "Tengo el pasaporte.",
      "zh": "我有護照。"
     }
    },
    {
     "jp": "現金を持っていますか。",
     "kana": "げんきんをもっていますか。",
     "romaji": "genkin o motte imasu ka",
     "t": {
      "en": "Do you have cash?",
      "ko": "현금 갖고 있어요?",
      "es": "¿Llevas efectivo?",
      "zh": "你有現金嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-052",
   "level": "beginner",
   "pattern": "〜を知っていますか",
   "romaji": "~ o shitte imasu ka",
   "slot": {
    "en": "[Person/Thing] を知っていますか",
    "ko": "[사람/것] を知っていますか",
    "es": "[Persona/Cosa] を知っていますか",
    "zh": "[人/事物] を知っていますか"
   },
   "meaning": {
    "en": "Do you know ~?",
    "ko": "~을 알아요?",
    "es": "¿Conoces ~?",
    "zh": "你知道～嗎？"
   },
   "note": {
    "en": "Know a fact or person with 知っています; to ask about a place's location use 分かりますか.",
    "ko": "사실·사람을 아는 건 知っています. 장소의 위치는 分かりますか.",
    "es": "Hechos o personas con 知っています; para la ubicación de un lugar, 分かりますか.",
    "zh": "知道事實或人用知っています；問地點位置用分かりますか。"
   },
   "examples": [
    {
     "jp": "この店を知っていますか。",
     "kana": "このみせをしっていますか。",
     "romaji": "kono mise o shitte imasu ka",
     "t": {
      "en": "Do you know this shop?",
      "ko": "이 가게 알아요?",
      "es": "¿Conoces esta tienda?",
      "zh": "你知道這家店嗎？"
     }
    },
    {
     "jp": "日本の桜を知っていますか。",
     "kana": "にほんのさくらをしっていますか。",
     "romaji": "nihon no sakura o shitte imasu ka",
     "t": {
      "en": "Do you know Japanese cherry blossoms?",
      "ko": "일본의 벚꽃을 알아요?",
      "es": "¿Conoces los cerezos de Japón?",
      "zh": "你知道日本的櫻花嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-053",
   "level": "beginner",
   "pattern": "〜が要ります",
   "romaji": "~ ga irimasu",
   "slot": {
    "en": "[Noun] が要ります",
    "ko": "[명사] が要ります",
    "es": "[Sustantivo] が要ります",
    "zh": "[名詞] が要ります"
   },
   "meaning": {
    "en": "I need ~ / ~ is needed",
    "ko": "~이 필요해요",
    "es": "Necesito ~ / hace falta ~",
    "zh": "需要～"
   },
   "note": {
    "en": "要ります = need; 「〜は要りません」 means 'I don't need ~' (also 'no bag, thanks').",
    "ko": "要ります = 필요해요. 「〜は要りません」= 필요 없어요(봉투 안 받을 때도).",
    "es": "要ります = necesitar; «〜は要りません» = no necesito ~ (también 'sin bolsa, gracias').",
    "zh": "要ります＝需要；「〜は要りません」＝不需要（也指不要袋子）。"
   },
   "examples": [
    {
     "jp": "傘が要りますか。",
     "kana": "かさがいりますか。",
     "romaji": "kasa ga irimasu ka",
     "t": {
      "en": "Do you need an umbrella?",
      "ko": "우산 필요해요?",
      "es": "¿Necesitas paraguas?",
      "zh": "你需要雨傘嗎？"
     }
    },
    {
     "jp": "現金が要ります。",
     "kana": "げんきんがいります。",
     "romaji": "genkin ga irimasu",
     "t": {
      "en": "You need cash.",
      "ko": "현금이 필요해요.",
      "es": "Hace falta efectivo.",
      "zh": "需要現金。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-054",
   "level": "beginner",
   "pattern": "〜はもういいです",
   "romaji": "~ wa mou ii desu",
   "slot": {
    "en": "[Noun] はもういいです",
    "ko": "[명사] はもういいです",
    "es": "[Sustantivo] はもういいです",
    "zh": "[名詞] はもういいです"
   },
   "meaning": {
    "en": "~ is enough / no more ~, thanks",
    "ko": "~은 이제 괜찮아요",
    "es": "~ ya es suficiente / no más ~, gracias",
    "zh": "～不用了，謝謝"
   },
   "note": {
    "en": "Polite way to decline a refill or offer; tone matters so smile.",
    "ko": "리필·권유를 정중히 거절하는 말이에요. 미소와 함께 부드럽게 말하세요.",
    "es": "Forma cortés de rechazar un relleno u oferta; dilo con suavidad y sonrisa.",
    "zh": "禮貌婉拒續加或推銷；語氣要柔和帶笑。"
   },
   "examples": [
    {
     "jp": "お水はもういいです。",
     "kana": "おみずはもういいです。",
     "romaji": "omizu wa mou ii desu",
     "t": {
      "en": "No more water for me, thanks.",
      "ko": "물은 더 괜찮아요.",
      "es": "Ya no quiero más agua, gracias.",
      "zh": "水不用了，謝謝。"
     }
    },
    {
     "jp": "ご飯はもういいです。",
     "kana": "ごはんはもういいです。",
     "romaji": "gohan wa mou ii desu",
     "t": {
      "en": "I've had enough rice, thanks.",
      "ko": "밥은 더 안 먹을게요.",
      "es": "Ya no quiero más arroz, gracias.",
      "zh": "飯不用了，謝謝。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-055",
   "level": "beginner",
   "pattern": "〜がいいです",
   "romaji": "~ ga ii desu",
   "slot": {
    "en": "[Noun] がいいです",
    "ko": "[명사] がいいです",
    "es": "[Sustantivo] がいいです",
    "zh": "[名詞] がいいです"
   },
   "meaning": {
    "en": "~ is good / I'd like ~",
    "ko": "~이 좋아요",
    "es": "~ está bien / prefiero ~",
    "zh": "要～就好"
   },
   "note": {
    "en": "A simple way to choose: 「大きいのがいいです」 = the big one is good.",
    "ko": "간단히 고르는 말: 「大きいのがいいです」= 큰 게 좋아요.",
    "es": "Forma sencilla de elegir: «大きいのがいいです» = prefiero el grande.",
    "zh": "簡單選擇的說法：「大きいのがいいです」＝大的好。"
   },
   "examples": [
    {
     "jp": "大きいサイズがいいです。",
     "kana": "おおきいさいずがいいです。",
     "romaji": "ookii saizu ga ii desu",
     "t": {
      "en": "I'd like the larger size.",
      "ko": "큰 사이즈가 좋아요.",
      "es": "Prefiero la talla grande.",
      "zh": "我要大一點的尺寸。"
     }
    },
    {
     "jp": "窓側の席がいいです。",
     "kana": "まどがわのせきがいいです。",
     "romaji": "madogawa no seki ga ii desu",
     "t": {
      "en": "I'd like a window seat.",
      "ko": "창가 자리가 좋아요.",
      "es": "Prefiero asiento de ventana.",
      "zh": "我要靠窗的座位。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-056",
   "level": "beginner",
   "pattern": "〜が痛いです",
   "romaji": "~ ga itai desu",
   "slot": {
    "en": "[Body part] が痛いです",
    "ko": "[신체 부위] が痛いです",
    "es": "[Parte del cuerpo] が痛いです",
    "zh": "[身體部位] が痛いです"
   },
   "meaning": {
    "en": "~ hurts",
    "ko": "~이 아파요",
    "es": "Me duele ~",
    "zh": "～痛"
   },
   "note": {
    "en": "Say the body part + が痛いです: 頭, おなか, のど, 歯.",
    "ko": "아픈 부위 + が痛いです: 頭, おなか, のど, 歯.",
    "es": "Parte del cuerpo + が痛いです: 頭, おなか, のど, 歯.",
    "zh": "身體部位＋が痛いです：頭、おなか、のど、歯。"
   },
   "examples": [
    {
     "jp": "頭が痛いです。",
     "kana": "あたまがいたいです。",
     "romaji": "atama ga itai desu",
     "t": {
      "en": "I have a headache.",
      "ko": "머리가 아파요.",
      "es": "Me duele la cabeza.",
      "zh": "我頭痛。"
     }
    },
    {
     "jp": "のどが痛いです。",
     "kana": "のどがいたいです。",
     "romaji": "nodo ga itai desu",
     "t": {
      "en": "My throat hurts.",
      "ko": "목이 아파요.",
      "es": "Me duele la garganta.",
      "zh": "我喉嚨痛。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-057",
   "level": "beginner",
   "pattern": "〜やすいです",
   "romaji": "~ yasui desu",
   "slot": {
    "en": "[Verb ます-stem] やすいです",
    "ko": "[동사 ます어간] やすいです",
    "es": "[Raíz del verbo] やすいです",
    "zh": "[動詞ます形去掉ます] やすいです"
   },
   "meaning": {
    "en": "easy to ~ / ~ is easy",
    "ko": "~하기 쉬워요",
    "es": "fácil de ~",
    "zh": "容易～"
   },
   "note": {
    "en": "Attach やすい to a verb stem: 使いやすい = easy to use.",
    "ko": "동사 어간에 やすい를 붙여요: 使いやすい = 쓰기 쉽다.",
    "es": "Añade やすい a la raíz del verbo: 使いやすい = fácil de usar.",
    "zh": "動詞ます形去掉ます後加やすい：使いやすい＝好用。"
   },
   "examples": [
    {
     "jp": "この地図は分かりやすいです。",
     "kana": "このちずはわかりやすいです。",
     "romaji": "kono chizu wa wakariyasui desu",
     "t": {
      "en": "This map is easy to understand.",
      "ko": "이 지도는 알기 쉬워요.",
      "es": "Este mapa es fácil de entender.",
      "zh": "這張地圖很容易看懂。"
     }
    },
    {
     "jp": "この店は入りやすいです。",
     "kana": "このみせははいりやすいです。",
     "romaji": "kono mise wa hairiyasui desu",
     "t": {
      "en": "This shop is easy to walk into.",
      "ko": "이 가게는 들어가기 쉬워요.",
      "es": "Es fácil entrar en esta tienda.",
      "zh": "這家店很好走進去。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-058",
   "level": "beginner",
   "pattern": "〜にくいです",
   "romaji": "~ nikui desu",
   "slot": {
    "en": "[Verb ます-stem] にくいです",
    "ko": "[동사 ます어간] にくいです",
    "es": "[Raíz del verbo] にくいです",
    "zh": "[動詞ます形去掉ます] にくいです"
   },
   "meaning": {
    "en": "hard to ~ / ~ is difficult to do",
    "ko": "~하기 어려워요",
    "es": "difícil de ~",
    "zh": "難～"
   },
   "note": {
    "en": "The opposite of やすい: 読みにくい = hard to read.",
    "ko": "やすい의 반대예요: 読みにくい = 읽기 어렵다.",
    "es": "Lo opuesto de やすい: 読みにくい = difícil de leer.",
    "zh": "やすい的反義：読みにくい＝難讀。"
   },
   "examples": [
    {
     "jp": "この字は読みにくいです。",
     "kana": "このじはよみにくいです。",
     "romaji": "kono ji wa yominikui desu",
     "t": {
      "en": "This writing is hard to read.",
      "ko": "이 글씨는 읽기 어려워요.",
      "es": "Esta letra es difícil de leer.",
      "zh": "這個字很難讀。"
     }
    },
    {
     "jp": "この箸は使いにくいです。",
     "kana": "このはしはつかいにくいです。",
     "romaji": "kono hashi wa tsukainikui desu",
     "t": {
      "en": "These chopsticks are hard to use.",
      "ko": "이 젓가락은 쓰기 불편해요.",
      "es": "Estos palillos son difíciles de usar.",
      "zh": "這雙筷子不好用。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-059",
   "level": "beginner",
   "pattern": "〜に住んでいます",
   "romaji": "~ ni sunde imasu",
   "slot": {
    "en": "[Place] に住んでいます",
    "ko": "[장소] に住んでいます",
    "es": "[Lugar] に住んでいます",
    "zh": "[地點] に住んでいます"
   },
   "meaning": {
    "en": "I live in ~",
    "ko": "~에 살고 있어요",
    "es": "Vivo en ~",
    "zh": "住在～"
   },
   "note": {
    "en": "住む takes に: 東京に住んでいます. Origin is 「〜から来ました」.",
    "ko": "住む는 に를 써요: 東京に住んでいます. 출신은 「〜から来ました」.",
    "es": "住む lleva に: 東京に住んでいます. El origen es «〜から来ました».",
    "zh": "住む用に：東京に住んでいます。來自哪裡用「〜から来ました」。"
   },
   "examples": [
    {
     "jp": "ソウルに住んでいます。",
     "kana": "そうるにすんでいます。",
     "romaji": "Souru ni sunde imasu",
     "t": {
      "en": "I live in Seoul.",
      "ko": "서울에 살고 있어요.",
      "es": "Vivo en Seúl.",
      "zh": "我住在首爾。"
     }
    },
    {
     "jp": "日本に住んでいます。",
     "kana": "にほんにすんでいます。",
     "romaji": "nihon ni sunde imasu",
     "t": {
      "en": "I live in Japan.",
      "ko": "일본에 살고 있어요.",
      "es": "Vivo en Japón.",
      "zh": "我住在日本。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-060",
   "level": "beginner",
   "pattern": "〜と言います",
   "romaji": "~ to iimasu",
   "slot": {
    "en": "[Name/Word] と言います",
    "ko": "[이름/말] と言います",
    "es": "[Nombre/Palabra] と言います",
    "zh": "[名字/詞語] と言います"
   },
   "meaning": {
    "en": "is called ~ / I say ~",
    "ko": "~라고 해요",
    "es": "se llama ~ / digo ~",
    "zh": "叫做～／說～"
   },
   "note": {
    "en": "Introduce a name or quote with と言います: 「私はキムと言います」.",
    "ko": "이름·인용을 と言います로 말해요: 「私はキムと言います」.",
    "es": "Presenta un nombre o cita con と言います: «私はキムと言います».",
    "zh": "用と言います介紹名字或引述：「私はキムと言います」。"
   },
   "examples": [
    {
     "jp": "私はキムと言います。",
     "kana": "わたしはきむといいます。",
     "romaji": "watashi wa Kimu to iimasu",
     "t": {
      "en": "My name is Kim.",
      "ko": "저는 김이라고 합니다.",
      "es": "Me llamo Kim.",
      "zh": "我叫金。"
     }
    },
    {
     "jp": "これは日本語で何と言いますか。",
     "kana": "これはにほんごでなんといいますか。",
     "romaji": "kore wa nihongo de nan to iimasu ka",
     "t": {
      "en": "What is this called in Japanese?",
      "ko": "이건 일본어로 뭐라고 해요?",
      "es": "¿Cómo se dice esto en japonés?",
      "zh": "這個用日文怎麼說？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-061",
   "level": "travel",
   "pattern": "〜に行きたいです",
   "romaji": "~ ni ikitai desu",
   "slot": {
    "en": "[Place] に行きたいです",
    "ko": "[장소] に行きたいです",
    "es": "[Lugar] に行きたいです",
    "zh": "[地點] に行きたいです"
   },
   "meaning": {
    "en": "I want to go to ~",
    "ko": "~에 가고 싶어요",
    "es": "Quiero ir a ~",
    "zh": "我想去～"
   },
   "note": {
    "en": "に marks the destination; add a place name before it.",
    "ko": "に가 목적지를 나타내요. 장소 이름을 앞에 놓아요.",
    "es": "に marca el destino; pon el lugar delante.",
    "zh": "に標示目的地，前面放地名。"
   },
   "examples": [
    {
     "jp": "富士山に行きたいです。",
     "kana": "ふじさんにいきたいです。",
     "romaji": "Fujisan ni ikitai desu",
     "t": {
      "en": "I want to go to Mount Fuji.",
      "ko": "후지산에 가고 싶어요.",
      "es": "Quiero ir al monte Fuji.",
      "zh": "我想去富士山。"
     }
    },
    {
     "jp": "渋谷に行きたいです。",
     "kana": "しぶやにいきたいです。",
     "romaji": "Shibuya ni ikitai desu",
     "t": {
      "en": "I want to go to Shibuya.",
      "ko": "시부야에 가고 싶어요.",
      "es": "Quiero ir a Shibuya.",
      "zh": "我想去澀谷。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-062",
   "level": "travel",
   "pattern": "〜へはどう行けばいいですか",
   "romaji": "~ e wa dou ikeba ii desu ka",
   "slot": {
    "en": "[Place] へはどう行けばいいですか",
    "ko": "[장소] へはどう行けばいいですか",
    "es": "[Lugar] へはどう行けばいいですか",
    "zh": "[地點] へはどう行けばいいですか"
   },
   "meaning": {
    "en": "How do I get to ~?",
    "ko": "~에는 어떻게 가면 되나요?",
    "es": "¿Cómo llego a ~?",
    "zh": "到～要怎麼去？"
   },
   "note": {
    "en": "Literally 'how should I go to ~'. へ can be swapped for に.",
    "ko": "직역하면 '~에는 어떻게 가면 좋을까요'. へ는 に로 바꿔도 돼요.",
    "es": "Literalmente «¿cómo debo ir a ~?». へ se puede cambiar por に.",
    "zh": "字面是「該怎麼去～」。へ可以換成に。"
   },
   "examples": [
    {
     "jp": "東京駅へはどう行けばいいですか。",
     "kana": "とうきょうえきへはどういけばいいですか。",
     "romaji": "Toukyou-eki e wa dou ikeba ii desu ka",
     "t": {
      "en": "How do I get to Tokyo Station?",
      "ko": "도쿄역에는 어떻게 가면 되나요?",
      "es": "¿Cómo llego a la estación de Tokio?",
      "zh": "到東京站要怎麼走？"
     }
    },
    {
     "jp": "このホテルへはどう行けばいいですか。",
     "kana": "このほてるへはどういけばいいですか。",
     "romaji": "kono hoteru e wa dou ikeba ii desu ka",
     "t": {
      "en": "How do I get to this hotel?",
      "ko": "이 호텔에는 어떻게 가면 되나요?",
      "es": "¿Cómo se llega a este hotel?",
      "zh": "這家飯店要怎麼走？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-063",
   "level": "travel",
   "pattern": "〜までいくらですか",
   "romaji": "~ made ikura desu ka",
   "slot": {
    "en": "[Place] までいくらですか",
    "ko": "[장소] までいくらですか",
    "es": "[Lugar] までいくらですか",
    "zh": "[地點] までいくらですか"
   },
   "meaning": {
    "en": "How much is it to ~?",
    "ko": "~까지 얼마예요?",
    "es": "¿Cuánto cuesta hasta ~?",
    "zh": "到～多少錢？"
   },
   "note": {
    "en": "Great for taxi fares and train tickets.",
    "ko": "택시 요금·기차표에 좋아요.",
    "es": "Ideal para taxis y billetes de tren.",
    "zh": "適合問計程車費和車票。"
   },
   "examples": [
    {
     "jp": "大阪までいくらですか。",
     "kana": "おおさかまでいくらですか。",
     "romaji": "Oosaka made ikura desu ka",
     "t": {
      "en": "How much is it to Osaka?",
      "ko": "오사카까지 얼마예요?",
      "es": "¿Cuánto cuesta hasta Osaka?",
      "zh": "到大阪多少錢？"
     }
    },
    {
     "jp": "空港までいくらですか。",
     "kana": "くうこうまでいくらですか。",
     "romaji": "kuukou made ikura desu ka",
     "t": {
      "en": "How much is it to the airport?",
      "ko": "공항까지 얼마예요?",
      "es": "¿Cuánto cuesta hasta el aeropuerto?",
      "zh": "到機場多少錢？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-064",
   "level": "travel",
   "pattern": "〜まで何分ですか",
   "romaji": "~ made nanpun desu ka",
   "slot": {
    "en": "[Place] まで何分ですか",
    "ko": "[장소] まで何分ですか",
    "es": "[Lugar] まで何分ですか",
    "zh": "[地點] まで何分ですか"
   },
   "meaning": {
    "en": "How many minutes is it to ~?",
    "ko": "~까지 몇 분이에요?",
    "es": "¿Cuántos minutos hasta ~?",
    "zh": "到～要幾分鐘？"
   },
   "note": {
    "en": "On foot add 歩いて: 歩いて何分ですか.",
    "ko": "걸어가면 歩いて를 붙여요: 歩いて何分ですか.",
    "es": "A pie añade 歩いて: 歩いて何分ですか.",
    "zh": "走路的話加上歩いて：歩いて何分ですか。"
   },
   "examples": [
    {
     "jp": "駅まで何分ですか。",
     "kana": "えきまでなんぷんですか。",
     "romaji": "eki made nanpun desu ka",
     "t": {
      "en": "How many minutes to the station?",
      "ko": "역까지 몇 분이에요?",
      "es": "¿Cuántos minutos hasta la estación?",
      "zh": "到車站要幾分鐘？"
     }
    },
    {
     "jp": "バスで何分ですか。",
     "kana": "ばすでなんぷんですか。",
     "romaji": "basu de nanpun desu ka",
     "t": {
      "en": "How many minutes by bus?",
      "ko": "버스로 몇 분이에요?",
      "es": "¿Cuántos minutos en autobús?",
      "zh": "搭公車要幾分鐘？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-065",
   "level": "travel",
   "pattern": "〜の近くにありますか",
   "romaji": "~ no chikaku ni arimasu ka",
   "slot": {
    "en": "[Place] の近くにありますか",
    "ko": "[장소] の近くにありますか",
    "es": "[Lugar] の近くにありますか",
    "zh": "[地點] の近くにありますか"
   },
   "meaning": {
    "en": "Is it near ~?",
    "ko": "~ 근처에 있나요?",
    "es": "¿Está cerca de ~?",
    "zh": "在～附近嗎？"
   },
   "note": {
    "en": "近くに + ありますか asks whether something exists near a landmark.",
    "ko": "近くに + ありますか는 어떤 장소 근처에 있는지 물어요.",
    "es": "近くに + ありますか pregunta si algo está cerca de un punto de referencia.",
    "zh": "近くに＋ありますか問某物是否在 landmark 附近。"
   },
   "examples": [
    {
     "jp": "駅の近くにありますか。",
     "kana": "えきのちかくにありますか。",
     "romaji": "eki no chikaku ni arimasu ka",
     "t": {
      "en": "Is it near the station?",
      "ko": "역 근처에 있나요?",
      "es": "¿Está cerca de la estación?",
      "zh": "在車站附近嗎？"
     }
    },
    {
     "jp": "このホテルの近くにありますか。",
     "kana": "このほてるのちかくにありますか。",
     "romaji": "kono hoteru no chikaku ni arimasu ka",
     "t": {
      "en": "Is it near this hotel?",
      "ko": "이 호텔 근처에 있나요?",
      "es": "¿Está cerca de este hotel?",
      "zh": "在這家飯店附近嗎？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-066",
   "level": "travel",
   "pattern": "〜はどこで買えますか",
   "romaji": "~ wa doko de kaemasu ka",
   "slot": {
    "en": "[Item] はどこで買えますか",
    "ko": "[물건] はどこで買えますか",
    "es": "[Artículo] はどこで買えますか",
    "zh": "[物品] はどこで買えますか"
   },
   "meaning": {
    "en": "Where can I buy ~?",
    "ko": "~은 어디서 살 수 있나요?",
    "es": "¿Dónde puedo comprar ~?",
    "zh": "～在哪裡買得到？"
   },
   "note": {
    "en": "Potential form 買えます; で marks the place.",
    "ko": "가능형 買えます. で는 장소를 나타내요.",
    "es": "Forma potencial 買えます; で marca el lugar.",
    "zh": "買えます是可能形；で標示地點。"
   },
   "examples": [
    {
     "jp": "このお土産はどこで買えますか。",
     "kana": "このおみやげはどこでかえますか。",
     "romaji": "kono omiyage wa doko de kaemasu ka",
     "t": {
      "en": "Where can I buy this souvenir?",
      "ko": "이 기념품은 어디서 살 수 있나요?",
      "es": "¿Dónde puedo comprar este recuerdo?",
      "zh": "這個伴手禮在哪裡買得到？"
     }
    },
    {
     "jp": "切符はどこで買えますか。",
     "kana": "きっぷはどこでかえますか。",
     "romaji": "kippu wa doko de kaemasu ka",
     "t": {
      "en": "Where can I buy tickets?",
      "ko": "표는 어디서 살 수 있나요?",
      "es": "¿Dónde puedo comprar billetes?",
      "zh": "車票在哪裡買？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-067",
   "level": "travel",
   "pattern": "〜はどこにありますか",
   "romaji": "~ wa doko ni arimasu ka",
   "slot": {
    "en": "[Item] はどこにありますか",
    "ko": "[물건] はどこにありますか",
    "es": "[Artículo] はどこにありますか",
    "zh": "[物品] はどこにありますか"
   },
   "meaning": {
    "en": "Where is ~ located?",
    "ko": "~은 어디에 있나요?",
    "es": "¿Dónde está ~?",
    "zh": "～在哪裡？"
   },
   "note": {
    "en": "Softer than どこですか and often used in shops.",
    "ko": "どこですか보다 부드럽고 가게에서 자주 써요.",
    "es": "Más suave que どこですか; muy usado en tiendas.",
    "zh": "比どこですか柔和，店裡常用。"
   },
   "examples": [
    {
     "jp": "お酒はどこにありますか。",
     "kana": "おさけはどこにありますか。",
     "romaji": "osake wa doko ni arimasu ka",
     "t": {
      "en": "Where is the alcohol?",
      "ko": "술은 어디에 있나요?",
      "es": "¿Dónde está el alcohol?",
      "zh": "酒在哪裡？"
     }
    },
    {
     "jp": "お茶はどこにありますか。",
     "kana": "おちゃはどこにありますか。",
     "romaji": "ocha wa doko ni arimasu ka",
     "t": {
      "en": "Where is the tea?",
      "ko": "차는 어디에 있나요?",
      "es": "¿Dónde está el té?",
      "zh": "茶在哪裡？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-068",
   "level": "travel",
   "pattern": "〜を見せてください",
   "romaji": "~ o misete kudasai",
   "slot": {
    "en": "[Item] を見せてください",
    "ko": "[물건] を見せてください",
    "es": "[Artículo] を見せてください",
    "zh": "[物品] を見せてください"
   },
   "meaning": {
    "en": "Please show me ~",
    "ko": "~을/를 보여 주세요",
    "es": "Muéstreme ~, por favor",
    "zh": "請給我看～"
   },
   "note": {
    "en": "In shops, point and say it; 見せてもらえますか is slightly softer.",
    "ko": "가게에서 가리키며 말해요. 見せてもらえますか가 살짝 더 부드러워요.",
    "es": "En tiendas señala y dilo; 見せてもらえますか es algo más suave.",
    "zh": "在店裡指著說即可；見せてもらえますか稍微更客氣。"
   },
   "examples": [
    {
     "jp": "これを見せてください。",
     "kana": "これをみせてください。",
     "romaji": "kore o misete kudasai",
     "t": {
      "en": "Please show me this.",
      "ko": "이것 좀 보여 주세요.",
      "es": "Muéstreme esto, por favor.",
      "zh": "請給我看這個。"
     }
    },
    {
     "jp": "メニューを見せてください。",
     "kana": "めにゅーをみせてください。",
     "romaji": "menyuu o misete kudasai",
     "t": {
      "en": "Please show me the menu.",
      "ko": "메뉴판 좀 보여 주세요.",
      "es": "Enséñeme el menú, por favor.",
      "zh": "請給我看菜單。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-069",
   "level": "travel",
   "pattern": "〜を試着してもいいですか",
   "romaji": "~ o shichaku shite mo ii desu ka",
   "slot": {
    "en": "[Clothes] を試着してもいいですか",
    "ko": "[옷] を試着してもいいですか",
    "es": "[Ropa] を試着してもいいですか",
    "zh": "[衣服] を試着してもいいですか"
   },
   "meaning": {
    "en": "May I try on ~?",
    "ko": "~을/를 입어 봐도 될까요?",
    "es": "¿Puedo probarme ~?",
    "zh": "可以試穿～嗎？"
   },
   "note": {
    "en": "試着 = trying clothes on; fitting rooms are 試着室.",
    "ko": "試着는 옷을 입어 보는 것. 피팅룸은 試着室.",
    "es": "試着 = probarse ropa; el probador es 試着室.",
    "zh": "試着是試穿衣服；試衣間叫試着室。"
   },
   "examples": [
    {
     "jp": "このコートを試着してもいいですか。",
     "kana": "このこーとをしちゃくしてもいいですか。",
     "romaji": "kono kooto o shichaku shite mo ii desu ka",
     "t": {
      "en": "May I try on this coat?",
      "ko": "이 코트 입어 봐도 될까요?",
      "es": "¿Puedo probarme este abrigo?",
      "zh": "可以試穿這件外套嗎？"
     }
    },
    {
     "jp": "この靴を試着してもいいですか。",
     "kana": "このくつをしちゃくしてもいいですか。",
     "romaji": "kono kutsu o shichaku shite mo ii desu ka",
     "t": {
      "en": "May I try on these shoes?",
      "ko": "이 신발 신어 봐도 될까요?",
      "es": "¿Puedo probarme estos zapatos?",
      "zh": "可以試穿這雙鞋嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-070",
   "level": "travel",
   "pattern": "〜のサイズはありますか",
   "romaji": "~ no saizu wa arimasu ka",
   "slot": {
    "en": "[Size] はありますか",
    "ko": "[사이즈] はありますか",
    "es": "[Talla] はありますか",
    "zh": "[尺寸] はありますか"
   },
   "meaning": {
    "en": "Do you have this in size ~?",
    "ko": "~ 사이즈 있나요?",
    "es": "¿Tienen talla ~?",
    "zh": "有～尺寸嗎？"
   },
   "note": {
    "en": "Put the size before: 「Lサイズはありますか」; for 'other size' say 別のサイズ.",
    "ko": "사이즈를 앞에: 「Lサイズはありますか」. 다른 사이즈는 別のサイズ.",
    "es": "Pon la talla delante: «Lサイズはありますか»; otra talla es 別のサイズ.",
    "zh": "尺寸放前面：「Lサイズはありますか」；其他尺寸說別のサイズ。"
   },
   "examples": [
    {
     "jp": "Mサイズはありますか。",
     "kana": "えむさいずはありますか。",
     "romaji": "emu saizu wa arimasu ka",
     "t": {
      "en": "Do you have size M?",
      "ko": "M 사이즈 있나요?",
      "es": "¿Tienen talla M?",
      "zh": "有 M 號嗎？"
     }
    },
    {
     "jp": "もっと大きいサイズはありますか。",
     "kana": "もっとおおきいさいずはありますか。",
     "romaji": "motto ookii saizu wa arimasu ka",
     "t": {
      "en": "Do you have a bigger size?",
      "ko": "더 큰 사이즈 있나요?",
      "es": "¿Tienen una talla más grande?",
      "zh": "有大一點的尺寸嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-071",
   "level": "travel",
   "pattern": "〜の色違いはありますか",
   "romaji": "~ no irochigai wa arimasu ka",
   "slot": {
    "en": "[Item] の色違いはありますか",
    "ko": "[물건] の色違いはありますか",
    "es": "[Artículo] の色違いはありますか",
    "zh": "[物品] の色違いはありますか"
   },
   "meaning": {
    "en": "Do you have ~ in another colour?",
    "ko": "~ 다른 색 있나요?",
    "es": "¿Tienen ~ en otro color?",
    "zh": "～有其他顏色嗎？"
   },
   "note": {
    "en": "色違い = same item in a different colour.",
    "ko": "色違い는 같은 물건의 다른 색이에요.",
    "es": "色違い = el mismo artículo en otro color.",
    "zh": "色違い是同款不同色。"
   },
   "examples": [
    {
     "jp": "このシャツの色違いはありますか。",
     "kana": "このしゃつのいろちがいはありますか。",
     "romaji": "kono shatsu no irochigai wa arimasu ka",
     "t": {
      "en": "Do you have this shirt in another colour?",
      "ko": "이 셔츠 다른 색 있나요?",
      "es": "¿Tienen esta camisa en otro color?",
      "zh": "這件襯衫有其他顏色嗎？"
     }
    },
    {
     "jp": "このバッグの色違いはありますか。",
     "kana": "このばっぐのいろちがいはありますか。",
     "romaji": "kono baggu no irochigai wa arimasu ka",
     "t": {
      "en": "Do you have this bag in another colour?",
      "ko": "이 가방 다른 색 있나요?",
      "es": "¿Tienen este bolso en otro color?",
      "zh": "這個包包有其他顏色嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-072",
   "level": "travel",
   "pattern": "〜を包んでもらえますか",
   "romaji": "~ o tsutsunde moraemasu ka",
   "slot": {
    "en": "[Item] を包んでもらえますか",
    "ko": "[물건] を包んでもらえますか",
    "es": "[Artículo] を包んでもらえますか",
    "zh": "[物品] を包んでもらえますか"
   },
   "meaning": {
    "en": "Could you wrap ~?",
    "ko": "~을/를 포장해 주시겠어요?",
    "es": "¿Podría envolver ~?",
    "zh": "可以幫我包～嗎？"
   },
   "note": {
    "en": "包む = wrap; shop staff will ask 「プレゼントですか」.",
    "ko": "包む는 포장하다. 직원이 「プレゼントですか」(선물인가요)라고 자주 물어요.",
    "es": "包む = envolver; el personal preguntará «プレゼントですか».",
    "zh": "包む是包裝；店員常會問「プレゼントですか」。"
   },
   "examples": [
    {
     "jp": "これを包んでもらえますか。",
     "kana": "これをつつんでもらえますか。",
     "romaji": "kore o tsutsunde moraemasu ka",
     "t": {
      "en": "Could you wrap this?",
      "ko": "이거 포장해 주시겠어요?",
      "es": "¿Podría envolverlo?",
      "zh": "可以幫我包起來嗎？"
     }
    },
    {
     "jp": "プレゼント用に包んでもらえますか。",
     "kana": "ぷれぜんとようにつつんでもらえますか。",
     "romaji": "purezento-you ni tsutsunde moraemasu ka",
     "t": {
      "en": "Could you gift-wrap this?",
      "ko": "선물용으로 포장해 주시겠어요?",
      "es": "¿Podría envolverlo para regalo?",
      "zh": "可以包成禮物嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-073",
   "level": "travel",
   "pattern": "〜を〜つください",
   "romaji": "~ o ~tsu kudasai",
   "slot": {
    "en": "[Noun] を [Number] つください",
    "ko": "[명사] を [숫자] つください",
    "es": "[Sustantivo] を [Número] つください",
    "zh": "[名詞] を [數字] つください"
   },
   "meaning": {
    "en": "~ ~, please (general counter)",
    "ko": "~ ~개 주세요",
    "es": "~ ~, por favor (contador general)",
    "zh": "請給我～（數量）"
   },
   "note": {
    "en": "〜つ counts general things up to nine; specific counters vary: 枚 (flat), 本 (long), 個 (small).",
    "ko": "〜つ는 아홉까지 세는 범용 수사예요. 枚(납작한 것), 本(긴 것), 個(작은 것)도 있어요.",
    "es": "〜つ cuenta cosas en general hasta nueve; hay contadores específicos: 枚 (planos), 本 (largos), 個 (pequeños).",
    "zh": "〜つ可數一般物品到九；還有枚（扁平）、本（細長）、個（小物）。"
   },
   "examples": [
    {
     "jp": "りんごを三つください。",
     "kana": "りんごをみっつください。",
     "romaji": "ringo o mittsu kudasai",
     "t": {
      "en": "Three apples, please.",
      "ko": "사과 세 개 주세요.",
      "es": "Tres manzanas, por favor.",
      "zh": "請給我三顆蘋果。"
     }
    },
    {
     "jp": "おにぎりを五つください。",
     "kana": "おにぎりをいつつください。",
     "romaji": "onigiri o itsutsu kudasai",
     "t": {
      "en": "Five onigiri, please.",
      "ko": "주먹밥 다섯 개 주세요.",
      "es": "Cinco onigiri, por favor.",
      "zh": "請給我五個飯糰。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-074",
   "level": "travel",
   "pattern": "〜はまだありますか",
   "romaji": "~ wa mada arimasu ka",
   "slot": {
    "en": "[Item] はまだありますか",
    "ko": "[물건] はまだありますか",
    "es": "[Artículo] はまだありますか",
    "zh": "[物品] はまだありますか"
   },
   "meaning": {
    "en": "Do you still have ~?",
    "ko": "~ 아직 있나요?",
    "es": "¿Todavía tienen ~?",
    "zh": "～還有嗎？"
   },
   "note": {
    "en": "Handy when a shelf looks empty or a seasonal item may be gone.",
    "ko": "진열대가 비어 보이거나 계절 상품이 떨어졌을 때 좋아요.",
    "es": "Útil cuando un estante está vacío o un artículo de temporada puede haberse agotado.",
    "zh": "貨架空著或季節商品怕賣完時好用。"
   },
   "examples": [
    {
     "jp": "お弁当はまだありますか。",
     "kana": "おべんとうはまだありますか。",
     "romaji": "obentou wa mada arimasu ka",
     "t": {
      "en": "Do you still have bento?",
      "ko": "도시락 아직 있나요?",
      "es": "¿Todavía quedan bentō?",
      "zh": "便當還有嗎？"
     }
    },
    {
     "jp": "扇風機はまだありますか。",
     "kana": "せんぷうきはまだありますか。",
     "romaji": "senpuuki wa mada arimasu ka",
     "t": {
      "en": "Do you still have electric fans?",
      "ko": "선풍기 아직 있나요?",
      "es": "¿Todavía tienen ventiladores?",
      "zh": "電風扇還有嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-075",
   "level": "travel",
   "pattern": "〜は売り切れですか",
   "romaji": "~ wa urikire desu ka",
   "slot": {
    "en": "[Item] は売り切れですか",
    "ko": "[물건] は売り切れですか",
    "es": "[Artículo] は売り切れですか",
    "zh": "[物品] は売り切れですか"
   },
   "meaning": {
    "en": "Is ~ sold out?",
    "ko": "~ 매진인가요?",
    "es": "¿Está agotado ~?",
    "zh": "～賣完了嗎？"
   },
   "note": {
    "en": "売り切れ = sold out; also seen on signs as 売切.",
    "ko": "売り切れ는 매진. 팻말엔 売切로 줄여 쓰기도 해요.",
    "es": "売り切れ = agotado; en carteles aparece 売切.",
    "zh": "売り切れ是賣完；招牌上也簡寫成売切。"
   },
   "examples": [
    {
     "jp": "このチケットは売り切れですか。",
     "kana": "このちけっとはうりきれですか。",
     "romaji": "kono chiketto wa urikire desu ka",
     "t": {
      "en": "Is this ticket sold out?",
      "ko": "이 표 매진인가요?",
      "es": "¿Están agotadas estas entradas?",
      "zh": "這張票賣完了嗎？"
     }
    },
    {
     "jp": "この商品は売り切れですか。",
     "kana": "このしょうひんはうりきれですか。",
     "romaji": "kono shouhin wa urikire desu ka",
     "t": {
      "en": "Is this product sold out?",
      "ko": "이 상품 품절인가요?",
      "es": "¿Está agotado este producto?",
      "zh": "這個商品賣完了嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-076",
   "level": "travel",
   "pattern": "〜は税込みですか",
   "romaji": "~ wa zeikomi desu ka",
   "slot": {
    "en": "[Price/Item] は税込みですか",
    "ko": "[가격/물건] は税込みですか",
    "es": "[Precio/Artículo] は税込みですか",
    "zh": "[價格/物品] は税込みですか"
   },
   "meaning": {
    "en": "Is ~ tax included?",
    "ko": "~ 세금 포함인가요?",
    "es": "¿~ incluye impuestos?",
    "zh": "～含稅嗎？"
   },
   "note": {
    "en": "税込み = tax included; 税抜き = without tax.",
    "ko": "税込み는 세금 포함, 税抜き는 세금 별도.",
    "es": "税込み = con impuestos; 税抜き = sin impuestos.",
    "zh": "税込み是含稅；税抜き是不含稅。"
   },
   "examples": [
    {
     "jp": "この値段は税込みですか。",
     "kana": "このねだんはぜいこみですか。",
     "romaji": "kono nedan wa zeikomi desu ka",
     "t": {
      "en": "Is this price tax included?",
      "ko": "이 가격 세금 포함인가요?",
      "es": "¿Este precio incluye impuestos?",
      "zh": "這個價格含稅嗎？"
     }
    },
    {
     "jp": "千円は税込みですか。",
     "kana": "せんえんはぜいこみですか。",
     "romaji": "sen'en wa zeikomi desu ka",
     "t": {
      "en": "Is 1,000 yen tax included?",
      "ko": "1,000엔은 세금 포함인가요?",
      "es": "¿Los 1.000 yenes incluyen impuestos?",
      "zh": "一千日圓含稅嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-077",
   "level": "travel",
   "pattern": "〜はいくらからですか",
   "romaji": "~ wa ikura kara desu ka",
   "slot": {
    "en": "[Item/Service] はいくらからですか",
    "ko": "[물건/서비스] はいくらからですか",
    "es": "[Artículo/Servicio] はいくらからですか",
    "zh": "[物品/服務] はいくらからですか"
   },
   "meaning": {
    "en": "How much does ~ start from?",
    "ko": "~은 얼마부터예요?",
    "es": "¿Desde cuánto cuesta ~?",
    "zh": "～從多少錢起？"
   },
   "note": {
    "en": "から suggests a range — great for menus and plans.",
    "ko": "から는 범위를 암시해요. 메뉴·요금제에 좋아요.",
    "es": "から sugiere un rango; ideal para menús y planes.",
    "zh": "から暗示有範圍；看菜單、方案時好用。"
   },
   "examples": [
    {
     "jp": "ランチはいくらからですか。",
     "kana": "らんちはいくらからですか。",
     "romaji": "ranchi wa ikura kara desu ka",
     "t": {
      "en": "How much does lunch start from?",
      "ko": "런치는 얼마부터예요?",
      "es": "¿Desde cuánto cuesta el almuerzo?",
      "zh": "午餐從多少錢起？"
     }
    },
    {
     "jp": "このプランはいくらからですか。",
     "kana": "このぷらんはいくらからですか。",
     "romaji": "kono puran wa ikura kara desu ka",
     "t": {
      "en": "How much does this plan start from?",
      "ko": "이 플랜은 얼마부터예요?",
      "es": "¿Desde cuánto cuesta este plan?",
      "zh": "這個方案從多少錢起？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-078",
   "level": "travel",
   "pattern": "〜は持ち帰りできますか",
   "romaji": "~ wa mochikaeri dekimasu ka",
   "slot": {
    "en": "[Item] は持ち帰りできますか",
    "ko": "[물건] は持ち帰りできますか",
    "es": "[Artículo] は持ち帰りできますか",
    "zh": "[物品] は持ち帰りできますか"
   },
   "meaning": {
    "en": "Can I take ~ out?",
    "ko": "~ 포장되나요?",
    "es": "¿Se puede llevar ~?",
    "zh": "～可以外帶嗎？"
   },
   "note": {
    "en": "持ち帰り = takeout; テイクアウト is also common.",
    "ko": "持ち帰り는 포장. テイクアウト도 자주 써요.",
    "es": "持ち帰り = para llevar; también se dice テイクアウト.",
    "zh": "持ち帰り是外帶；テイクアウト也很常見。"
   },
   "examples": [
    {
     "jp": "これは持ち帰りできますか。",
     "kana": "これはもちかえりできますか。",
     "romaji": "kore wa mochikaeri dekimasu ka",
     "t": {
      "en": "Can I take this out?",
      "ko": "이거 포장되나요?",
      "es": "¿Se puede llevar esto?",
      "zh": "這個可以外帶嗎？"
     }
    },
    {
     "jp": "ラーメンは持ち帰りできますか。",
     "kana": "らーめんはもちかえりできますか。",
     "romaji": "raamen wa mochikaeri dekimasu ka",
     "t": {
      "en": "Can I take ramen out?",
      "ko": "라멘 포장되나요?",
      "es": "¿Se puede llevar ramen?",
      "zh": "拉麵可以外帶嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-079",
   "level": "travel",
   "pattern": "〜を温めてもらえますか",
   "romaji": "~ o atatamete moraemasu ka",
   "slot": {
    "en": "[Food] を温めてもらえますか",
    "ko": "[음식] を温めてもらえますか",
    "es": "[Comida] を温めてもらえますか",
    "zh": "[食物] を温めてもらえますか"
   },
   "meaning": {
    "en": "Could you heat ~ up?",
    "ko": "~을/를 데워 주시겠어요?",
    "es": "¿Podría calentar ~?",
    "zh": "可以幫我加熱～嗎？"
   },
   "note": {
    "en": "温める = heat up; at konbini you can use the microwave yourself.",
    "ko": "温める는 데우다. 편의점에선 전자레인지를 직접 써도 돼요.",
    "es": "温める = calentar; en konbini puedes usar el microondas tú mismo.",
    "zh": "温める是加熱；便利商店也可自己用微波爐。"
   },
   "examples": [
    {
     "jp": "これを温めてもらえますか。",
     "kana": "これをあたためてもらえますか。",
     "romaji": "kore o atatamete moraemasu ka",
     "t": {
      "en": "Could you heat this up?",
      "ko": "이거 데워 주시겠어요?",
      "es": "¿Podría calentarme esto?",
      "zh": "可以幫我加熱嗎？"
     }
    },
    {
     "jp": "お弁当を温めてもらえますか。",
     "kana": "おべんとうをあたためてもらえますか。",
     "romaji": "obentou o atatamete moraemasu ka",
     "t": {
      "en": "Could you heat my bento?",
      "ko": "도시락 데워 주시겠어요?",
      "es": "¿Podría calentar mi bentō?",
      "zh": "可以幫我加熱便當嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-080",
   "level": "travel",
   "pattern": "〜は入っていますか",
   "romaji": "~ wa haitte imasu ka",
   "slot": {
    "en": "[Ingredient] は入っていますか",
    "ko": "[재료] は入っていますか",
    "es": "[Ingrediente] は入っていますか",
    "zh": "[食材] は入っていますか"
   },
   "meaning": {
    "en": "Does it contain ~?",
    "ko": "~ 들어가나요?",
    "es": "¿Lleva ~?",
    "zh": "裡面有～嗎？"
   },
   "note": {
    "en": "Crucial for allergies and pork/vegetarian checks.",
    "ko": "알레르기·돼지고기·채식 확인에 꼭 필요해요.",
    "es": "Esencial para alergias y para comprobar cerdo o vegetarianismo.",
    "zh": "確認過敏、豬肉或素食時必問。"
   },
   "examples": [
    {
     "jp": "豚肉は入っていますか。",
     "kana": "ぶたにくははいっていますか。",
     "romaji": "butaniku wa haitte imasu ka",
     "t": {
      "en": "Does it contain pork?",
      "ko": "돼지고기 들어가나요?",
      "es": "¿Lleva cerdo?",
      "zh": "裡面有豬肉嗎？"
     }
    },
    {
     "jp": "ナッツは入っていますか。",
     "kana": "なっつははいっていますか。",
     "romaji": "nattsu wa haitte imasu ka",
     "t": {
      "en": "Does it contain nuts?",
      "ko": "견과류 들어가나요?",
      "es": "¿Lleva frutos secos?",
      "zh": "裡面有堅果嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-081",
   "level": "travel",
   "pattern": "〜は辛いですか",
   "romaji": "~ wa karai desu ka",
   "slot": {
    "en": "[Dish] は辛いですか",
    "ko": "[음식] は辛いですか",
    "es": "[Plato] は辛いですか",
    "zh": "[料理] は辛いですか"
   },
   "meaning": {
    "en": "Is ~ spicy?",
    "ko": "~ 매운가요?",
    "es": "¿~ es picante?",
    "zh": "～辣嗎？"
   },
   "note": {
    "en": "Ask 「どのくらい辛いですか」 if you want to know how spicy.",
    "ko": "얼마나 매운지 묻고 싶으면 「どのくらい辛いですか」.",
    "es": "Si quieres saber cuánto pica, pregunta «どのくらい辛いですか».",
    "zh": "想知道多辣就問「どのくらい辛いですか」。"
   },
   "examples": [
    {
     "jp": "このカレーは辛いですか。",
     "kana": "このかれーはからいですか。",
     "romaji": "kono karee wa karai desu ka",
     "t": {
      "en": "Is this curry spicy?",
      "ko": "이 카레 매운가요?",
      "es": "¿Este curry es picante?",
      "zh": "這個咖哩辣嗎？"
     }
    },
    {
     "jp": "このラーメンは辛いですか。",
     "kana": "このらーめんはからいですか。",
     "romaji": "kono raamen wa karai desu ka",
     "t": {
      "en": "Is this ramen spicy?",
      "ko": "이 라멘 매운가요?",
      "es": "¿Este ramen es picante?",
      "zh": "這碗拉麵辣嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-082",
   "level": "travel",
   "pattern": "〜を抜いてもらえますか",
   "romaji": "~ o nuite moraemasu ka",
   "slot": {
    "en": "[Ingredient] を抜いてもらえますか",
    "ko": "[재료] を抜いてもらえますか",
    "es": "[Ingrediente] を抜いてもらえますか",
    "zh": "[食材] を抜いてもらえますか"
   },
   "meaning": {
    "en": "Could you leave out ~?",
    "ko": "~을/를 빼 주시겠어요?",
    "es": "¿Podría quitarme ~?",
    "zh": "可以不要放～嗎？"
   },
   "note": {
    "en": "抜く = remove; 「玉ねぎを抜いて」 = no onions.",
    "ko": "抜く는 빼다. 「玉ねぎを抜いて」= 양파 빼고.",
    "es": "抜く = quitar; «玉ねぎを抜いて» = sin cebolla.",
    "zh": "抜く是去掉；「玉ねぎを抜いて」就是不要洋蔥。"
   },
   "examples": [
    {
     "jp": "玉ねぎを抜いてもらえますか。",
     "kana": "たまねぎをぬいてもらえますか。",
     "romaji": "tamanegi o nuite moraemasu ka",
     "t": {
      "en": "Could you leave out the onion?",
      "ko": "양파 빼 주시겠어요?",
      "es": "¿Podría quitarme la cebolla?",
      "zh": "可以不要放洋蔥嗎？"
     }
    },
    {
     "jp": "氷を抜いてもらえますか。",
     "kana": "こおりをぬいてもらえますか。",
     "romaji": "koori o nuite moraemasu ka",
     "t": {
      "en": "Could you make it without ice?",
      "ko": "얼음 빼 주시겠어요?",
      "es": "¿Me lo puede dar sin hielo?",
      "zh": "可以不要冰嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-083",
   "level": "travel",
   "pattern": "〜でお願いします",
   "romaji": "~ de onegai shimasu",
   "slot": {
    "en": "[Option] でお願いします",
    "ko": "[선택지] でお願いします",
    "es": "[Opción] でお願いします",
    "zh": "[選項] でお願いします"
   },
   "meaning": {
    "en": "~, please (choosing an option)",
    "ko": "~로 부탁해요",
    "es": "~, por favor (eligiendo una opción)",
    "zh": "麻煩～（選擇某項）"
   },
   "note": {
    "en": "Pick one option with で: 「現金でお願いします」 = I'll pay in cash.",
    "ko": "선택지에 で를 붙여요: 「現金でお願いします」= 현금으로 할게요.",
    "es": "Elige una opción con で: «現金でお願いします» = pagaré en efectivo.",
    "zh": "選項用で：「現金でお願いします」＝付現金。"
   },
   "examples": [
    {
     "jp": "カードでお願いします。",
     "kana": "かーどでおねがいします。",
     "romaji": "kaado de onegai shimasu",
     "t": {
      "en": "By card, please.",
      "ko": "카드로 할게요.",
      "es": "Con tarjeta, por favor.",
      "zh": "請刷卡。"
     }
    },
    {
     "jp": "これでお願いします。",
     "kana": "これでおねがいします。",
     "romaji": "kore de onegai shimasu",
     "t": {
      "en": "I'll go with this one, please.",
      "ko": "이걸로 할게요.",
      "es": "Me quedo con esto, por favor.",
      "zh": "就這個，麻煩了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-084",
   "level": "travel",
   "pattern": "〜にしてください",
   "romaji": "~ ni shite kudasai",
   "slot": {
    "en": "[Noun] にしてください",
    "ko": "[명사] にしてください",
    "es": "[Sustantivo] にしてください",
    "zh": "[名詞] にしてください"
   },
   "meaning": {
    "en": "Please make it ~ / I'll have ~",
    "ko": "~로 해 주세요",
    "es": "Póngame ~, por favor",
    "zh": "請給我～"
   },
   "note": {
    "en": "に + してください requests a choice or change: 「温かいのにしてください」.",
    "ko": "に + してください는 선택·변경 요청: 「温かいのにしてください」.",
    "es": "に + してください pide una elección o cambio: «温かいのにしてください».",
    "zh": "に＋してください用來指定或更改：「温かいのにしてください」。"
   },
   "examples": [
    {
     "jp": "アイスコーヒーにしてください。",
     "kana": "あいすこーひーにしてください。",
     "romaji": "aisu koohii ni shite kudasai",
     "t": {
      "en": "I'll have iced coffee, please.",
      "ko": "아이스 커피로 해 주세요.",
      "es": "Póngame un café con hielo, por favor.",
      "zh": "請給我冰咖啡。"
     }
    },
    {
     "jp": "二つにしてください。",
     "kana": "ふたつにしてください。",
     "romaji": "futatsu ni shite kudasai",
     "t": {
      "en": "Please make it two.",
      "ko": "두 개로 해 주세요.",
      "es": "Póngame dos, por favor.",
      "zh": "請幫我弄成兩個。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-085",
   "level": "travel",
   "pattern": "〜は似合いますか",
   "romaji": "~ wa niaimasu ka",
   "slot": {
    "en": "[Item] は似合いますか",
    "ko": "[물건] は似合いますか",
    "es": "[Artículo] は似合いますか",
    "zh": "[物品] は似合いますか"
   },
   "meaning": {
    "en": "Does ~ suit me / look good on me?",
    "ko": "~ 어울려요?",
    "es": "¿Me queda bien ~?",
    "zh": "～適合我嗎？"
   },
   "note": {
    "en": "似合う = suit someone; reply 「似合いますよ」 is a nice compliment.",
    "ko": "似合う는 어울리다. 「似合いますよ」는 멋진 칭찬이에요.",
    "es": "似合う = sentar bien; responder «似合いますよ» es un buen cumplido.",
    "zh": "似合う是適合；回一句「似合いますよ」就是讚美。"
   },
   "examples": [
    {
     "jp": "この帽子は似合いますか。",
     "kana": "このぼうしはにあいますか。",
     "romaji": "kono boushi wa niaimasu ka",
     "t": {
      "en": "Does this hat suit me?",
      "ko": "이 모자 어울려요?",
      "es": "¿Me queda bien este sombrero?",
      "zh": "這頂帽子適合我嗎？"
     }
    },
    {
     "jp": "この色は似合いますか。",
     "kana": "このいろはにあいますか。",
     "romaji": "kono iro wa niaimasu ka",
     "t": {
      "en": "Does this colour suit me?",
      "ko": "이 색 어울려요?",
      "es": "¿Me queda bien este color?",
      "zh": "這個顏色適合我嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-086",
   "level": "travel",
   "pattern": "〜はどの駅で降りますか",
   "romaji": "~ wa dono eki de orimasu ka",
   "slot": {
    "en": "[Place] はどの駅で降りますか",
    "ko": "[장소] はどの駅で降りますか",
    "es": "[Lugar] はどの駅で降りますか",
    "zh": "[地點] はどの駅で降りますか"
   },
   "meaning": {
    "en": "Which station do I get off at for ~?",
    "ko": "~은 어느 역에서 내리나요?",
    "es": "¿En qué estación me bajo para ~?",
    "zh": "去～要在哪一站下車？"
   },
   "note": {
    "en": "Good for finding the closest station to a destination.",
    "ko": "목적지에서 가장 가까운 역을 찾을 때 좋아요.",
    "es": "Útil para encontrar la estación más cercana a un destino.",
    "zh": "用來找離目的地最近的車站。"
   },
   "examples": [
    {
     "jp": "東京タワーはどの駅で降りますか。",
     "kana": "とうきょうたわーはどのえきでおりますか。",
     "romaji": "Toukyou Tawaa wa dono eki de orimasu ka",
     "t": {
      "en": "Which station do I get off at for Tokyo Tower?",
      "ko": "도쿄타워는 어느 역에서 내리나요?",
      "es": "¿En qué estación me bajo para la Torre de Tokio?",
      "zh": "去東京鐵塔要在哪一站下車？"
     }
    },
    {
     "jp": "このホテルはどの駅で降りますか。",
     "kana": "このほてるはどのえきでおりますか。",
     "romaji": "kono hoteru wa dono eki de orimasu ka",
     "t": {
      "en": "Which station do I get off at for this hotel?",
      "ko": "이 호텔은 어느 역에서 내리나요?",
      "es": "¿En qué estación me bajo para este hotel?",
      "zh": "去這家飯店要在哪一站下車？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-087",
   "level": "travel",
   "pattern": "〜で乗り換えます",
   "romaji": "~ de norikaemasu",
   "slot": {
    "en": "[Station/Line] で乗り換えます",
    "ko": "[역/노선] で乗り換えます",
    "es": "[Estación/Línea] で乗り換えます",
    "zh": "[車站/路線] で乗り換えます"
   },
   "meaning": {
    "en": "Transfer at ~",
    "ko": "~에서 갈아타요",
    "es": "Hago transbordo en ~",
    "zh": "在～換車"
   },
   "note": {
    "en": "乗り換える = change trains; で marks where.",
    "ko": "乗り換える는 갈아타다. で는 장소를 나타내요.",
    "es": "乗り換える = hacer transbordo; で marca el lugar.",
    "zh": "乗り換える是換車；で標示地點。"
   },
   "examples": [
    {
     "jp": "新宿で乗り換えます。",
     "kana": "しんじゅくでのりかえます。",
     "romaji": "Shinjuku de norikaemasu",
     "t": {
      "en": "I'll transfer at Shinjuku.",
      "ko": "신주쿠에서 갈아타요.",
      "es": "Hago transbordo en Shinjuku.",
      "zh": "在新宿換車。"
     }
    },
    {
     "jp": "次の駅で乗り換えます。",
     "kana": "つぎのえきでのりかえます。",
     "romaji": "tsugi no eki de norikaemasu",
     "t": {
      "en": "I'll transfer at the next station.",
      "ko": "다음 역에서 갈아타요.",
      "es": "Hago transbordo en la próxima estación.",
      "zh": "在下一站換車。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-088",
   "level": "travel",
   "pattern": "〜行きはどれですか",
   "romaji": "~ yuki wa dore desu ka",
   "slot": {
    "en": "[Destination] 行きはどれですか",
    "ko": "[목적지] 行きはどれですか",
    "es": "[Destino] 行きはどれですか",
    "zh": "[目的地] 行きはどれですか"
   },
   "meaning": {
    "en": "Which one is bound for ~?",
    "ko": "~ 행은 어느 거예요?",
    "es": "¿Cuál va a ~?",
    "zh": "哪一班是往～的？"
   },
   "note": {
    "en": "行き (ゆき) after a place means 'bound for'.",
    "ko": "장소 뒤 行き(ゆき)는 ~행이에요.",
    "es": "行き (ゆき) tras un lugar significa 'con destino a'.",
    "zh": "地名後的行き（ゆき）表示往～。"
   },
   "examples": [
    {
     "jp": "京都行きはどれですか。",
     "kana": "きょうとゆきはどれですか。",
     "romaji": "Kyouto-yuki wa dore desu ka",
     "t": {
      "en": "Which one goes to Kyoto?",
      "ko": "교토 행은 어느 거예요?",
      "es": "¿Cuál va a Kioto?",
      "zh": "哪一班是往京都的？"
     }
    },
    {
     "jp": "空港行きはどれですか。",
     "kana": "くうこうゆきはどれですか。",
     "romaji": "kuukou-yuki wa dore desu ka",
     "t": {
      "en": "Which one goes to the airport?",
      "ko": "공항 행은 어느 거예요?",
      "es": "¿Cuál va al aeropuerto?",
      "zh": "哪一班是往機場的？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-089",
   "level": "travel",
   "pattern": "〜行きの電車は何番線ですか",
   "romaji": "~ yuki no densha wa nanbansen desu ka",
   "slot": {
    "en": "[Destination] 行きの電車は何番線ですか",
    "ko": "[목적지] 行きの電車は何番線ですか",
    "es": "[Destino] 行きの電車は何番線ですか",
    "zh": "[目的地] 行きの電車は何番線ですか"
   },
   "meaning": {
    "en": "Which platform is the train for ~?",
    "ko": "~ 행 전철은 몇 번 승강장이에요?",
    "es": "¿En qué andén está el tren a ~?",
    "zh": "往～的電車在第幾月台？"
   },
   "note": {
    "en": "何番線 = which platform number.",
    "ko": "何番線는 몇 번 승강장.",
    "es": "何番線 = número de andén.",
    "zh": "何番線是幾號月台。"
   },
   "examples": [
    {
     "jp": "大阪行きの電車は何番線ですか。",
     "kana": "おおさかゆきのでんしゃはなんばんせんですか。",
     "romaji": "Oosaka-yuki no densha wa nanbansen desu ka",
     "t": {
      "en": "Which platform is the train for Osaka?",
      "ko": "오사카 행 전철은 몇 번 승강장이에요?",
      "es": "¿En qué andén está el tren a Osaka?",
      "zh": "往大阪的電車在第幾月台？"
     }
    },
    {
     "jp": "成田空港行きの電車は何番線ですか。",
     "kana": "なりたくうこうゆきのでんしゃはなんばんせんですか。",
     "romaji": "Narita Kuukou-yuki no densha wa nanbansen desu ka",
     "t": {
      "en": "Which platform is the train for Narita Airport?",
      "ko": "나리타 공항 행 전철은 몇 번 승강장이에요?",
      "es": "¿En qué andén está el tren a Narita?",
      "zh": "往成田機場的電車在第幾月台？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-090",
   "level": "travel",
   "pattern": "〜まで何駅ですか",
   "romaji": "~ made nan'eki desu ka",
   "slot": {
    "en": "[Place] まで何駅ですか",
    "ko": "[장소] まで何駅ですか",
    "es": "[Lugar] まで何駅ですか",
    "zh": "[地點] まで何駅ですか"
   },
   "meaning": {
    "en": "How many stops is it to ~?",
    "ko": "~까지 몇 정거장이에요?",
    "es": "¿Cuántas paradas hasta ~?",
    "zh": "到～有幾站？"
   },
   "note": {
    "en": "何駅 = なんえき; count stops on the line map.",
    "ko": "何駅는 なんえき. 노선도에서 정거장 수를 세요.",
    "es": "何駅 = なんえき; cuenta las paradas en el mapa de la línea.",
    "zh": "何駅讀なんえき；在路線圖上數站數。"
   },
   "examples": [
    {
     "jp": "新宿まで何駅ですか。",
     "kana": "しんじゅくまでなんえきですか。",
     "romaji": "Shinjuku made nan'eki desu ka",
     "t": {
      "en": "How many stops to Shinjuku?",
      "ko": "신주쿠까지 몇 정거장이에요?",
      "es": "¿Cuántas paradas hasta Shinjuku?",
      "zh": "到新宿有幾站？"
     }
    },
    {
     "jp": "空港まで何駅ですか。",
     "kana": "くうこうまでなんえきですか。",
     "romaji": "kuukou made nan'eki desu ka",
     "t": {
      "en": "How many stops to the airport?",
      "ko": "공항까지 몇 정거장이에요?",
      "es": "¿Cuántas paradas hasta el aeropuerto?",
      "zh": "到機場有幾站？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-091",
   "level": "travel",
   "pattern": "〜は何時に出ますか",
   "romaji": "~ wa nanji ni demasu ka",
   "slot": {
    "en": "[Transport] は何時に出ますか",
    "ko": "[교통편] は何時に出ますか",
    "es": "[Transporte] は何時に出ますか",
    "zh": "[交通工具] は何時に出ますか"
   },
   "meaning": {
    "en": "What time does ~ leave?",
    "ko": "~은 몇 시에 출발해요?",
    "es": "¿A qué hora sale ~?",
    "zh": "～幾點出發？"
   },
   "note": {
    "en": "出ます = departs; 出発します is more formal.",
    "ko": "出ます는 출발해요. 出発します가 더 격식이에요.",
    "es": "出ます = sale; 出発します es más formal.",
    "zh": "出ます是出發；出発します更正式。"
   },
   "examples": [
    {
     "jp": "次のバスは何時に出ますか。",
     "kana": "つぎのばすはなんじにでますか。",
     "romaji": "tsugi no basu wa nanji ni demasu ka",
     "t": {
      "en": "What time does the next bus leave?",
      "ko": "다음 버스는 몇 시에 출발해요?",
      "es": "¿A qué hora sale el próximo autobús?",
      "zh": "下一班公車幾點出發？"
     }
    },
    {
     "jp": "新幹線は何時に出ますか。",
     "kana": "しんかんせんはなんじにでますか。",
     "romaji": "shinkansen wa nanji ni demasu ka",
     "t": {
      "en": "What time does the Shinkansen leave?",
      "ko": "신칸센은 몇 시에 출발해요?",
      "es": "¿A qué hora sale el Shinkansen?",
      "zh": "新幹線幾點出發？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-092",
   "level": "travel",
   "pattern": "〜に止まりますか",
   "romaji": "~ ni tomarimasu ka",
   "slot": {
    "en": "[Station] に止まりますか",
    "ko": "[역] に止まりますか",
    "es": "[Estación] に止まりますか",
    "zh": "[車站] に止まりますか"
   },
   "meaning": {
    "en": "Does it stop at ~?",
    "ko": "~에 서나요?",
    "es": "¿Para en ~?",
    "zh": "在～停嗎？"
   },
   "note": {
    "en": "止まる = stop; useful before boarding an express.",
    "ko": "止まる는 서다. 급행 탈 때 쓰면 좋아요.",
    "es": "止まる = parar; útil antes de subir a un expreso.",
    "zh": "止まる是停車；搭急行前很好用。"
   },
   "examples": [
    {
     "jp": "この電車は新宿に止まりますか。",
     "kana": "このでんしゃはしんじゅくにとまりますか。",
     "romaji": "kono densha wa Shinjuku ni tomarimasu ka",
     "t": {
      "en": "Does this train stop at Shinjuku?",
      "ko": "이 전철 신주쿠에 서나요?",
      "es": "¿Este tren para en Shinjuku?",
      "zh": "這班車在新宿停嗎？"
     }
    },
    {
     "jp": "このバスは京都駅に止まりますか。",
     "kana": "このばすはきょうとえきにとまりますか。",
     "romaji": "kono basu wa Kyouto-eki ni tomarimasu ka",
     "t": {
      "en": "Does this bus stop at Kyoto Station?",
      "ko": "이 버스 교토역에 서나요?",
      "es": "¿Este autobús para en la estación de Kioto?",
      "zh": "這班公車在京都站停嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-093",
   "level": "travel",
   "pattern": "〜に着くのは何時ですか",
   "romaji": "~ ni tsuku no wa nanji desu ka",
   "slot": {
    "en": "[Place] に着くのは何時ですか",
    "ko": "[장소] に着くのは何時ですか",
    "es": "[Lugar] に着くのは何時ですか",
    "zh": "[地點] に着くのは何時ですか"
   },
   "meaning": {
    "en": "What time does it arrive at ~?",
    "ko": "~에 도착하는 건 몇 시예요?",
    "es": "¿A qué hora llega a ~?",
    "zh": "幾點到～？"
   },
   "note": {
    "en": "着く = arrive; 「何時に着きますか」 is also natural.",
    "ko": "着く는 도착하다. 「何時に着きますか」도 자연스러워요.",
    "es": "着く = llegar; «何時に着きますか» también suena natural.",
    "zh": "着く是到達；「何時に着きますか」也很自然。"
   },
   "examples": [
    {
     "jp": "大阪に着くのは何時ですか。",
     "kana": "おおさかにつくのはなんじですか。",
     "romaji": "Oosaka ni tsuku no wa nanji desu ka",
     "t": {
      "en": "What time does it arrive in Osaka?",
      "ko": "오사카에 도착하는 건 몇 시예요?",
      "es": "¿A qué hora llega a Osaka?",
      "zh": "幾點到大阪？"
     }
    },
    {
     "jp": "東京駅に着くのは何時ですか。",
     "kana": "とうきょうえきにつくのはなんじですか。",
     "romaji": "Toukyou-eki ni tsuku no wa nanji desu ka",
     "t": {
      "en": "What time does it arrive at Tokyo Station?",
      "ko": "도쿄역에 도착하는 건 몇 시예요?",
      "es": "¿A qué hora llega a la estación de Tokio?",
      "zh": "幾點到東京站？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-094",
   "level": "travel",
   "pattern": "〜を予約したいです",
   "romaji": "~ o yoyaku shitai desu",
   "slot": {
    "en": "[Service/Place] を予約したいです",
    "ko": "[서비스/장소] を予約したいです",
    "es": "[Servicio/Lugar] を予約したいです",
    "zh": "[服務/場所] を予約したいです"
   },
   "meaning": {
    "en": "I'd like to reserve ~",
    "ko": "~을/를 예약하고 싶어요",
    "es": "Quiero reservar ~",
    "zh": "我想預約～"
   },
   "note": {
    "en": "予約 = reservation; add a time with 「〜時に」.",
    "ko": "予約는 예약. 시간은 「〜時に」로 붙여요.",
    "es": "予約 = reserva; añade la hora con «〜時に».",
    "zh": "予約是預約；時間用「〜時に」。"
   },
   "examples": [
    {
     "jp": "レストランを予約したいです。",
     "kana": "れすとらんをよやくしたいです。",
     "romaji": "resutoran o yoyaku shitai desu",
     "t": {
      "en": "I'd like to reserve a restaurant.",
      "ko": "식당을 예약하고 싶어요.",
      "es": "Quiero reservar un restaurante.",
      "zh": "我想預約餐廳。"
     }
    },
    {
     "jp": "部屋を予約したいです。",
     "kana": "へやをよやくしたいです。",
     "romaji": "heya o yoyaku shitai desu",
     "t": {
      "en": "I'd like to reserve a room.",
      "ko": "방을 예약하고 싶어요.",
      "es": "Quiero reservar una habitación.",
      "zh": "我想訂房。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-095",
   "level": "travel",
   "pattern": "〜を一つお願いします",
   "romaji": "~ o hitotsu onegai shimasu",
   "slot": {
    "en": "[Item] を一つお願いします",
    "ko": "[물건] を一つお願いします",
    "es": "[Artículo] を一つお願いします",
    "zh": "[物品] を一つお願いします"
   },
   "meaning": {
    "en": "One ~, please",
    "ko": "~ 하나 부탁해요",
    "es": "Uno de ~, por favor",
    "zh": "請給我一個～"
   },
   "note": {
    "en": "Counter + お願いします is versatile and polite.",
    "ko": "수사 + お願いします는 어디에나 통하고 공손해요.",
    "es": "Contador + お願いします es versátil y cortés.",
    "zh": "數詞＋お願いします萬用又禮貌。"
   },
   "examples": [
    {
     "jp": "チケットを一つお願いします。",
     "kana": "ちけっとをひとつおねがいします。",
     "romaji": "chiketto o hitotsu onegai shimasu",
     "t": {
      "en": "One ticket, please.",
      "ko": "표 한 장 부탁해요.",
      "es": "Una entrada, por favor.",
      "zh": "請給我一張票。"
     }
    },
    {
     "jp": "これを一つお願いします。",
     "kana": "これをひとつおねがいします。",
     "romaji": "kore o hitotsu onegai shimasu",
     "t": {
      "en": "One of these, please.",
      "ko": "이거 하나 부탁해요.",
      "es": "Uno de estos, por favor.",
      "zh": "這個請給我一個。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-096",
   "level": "travel",
   "pattern": "〜泊でお願いします",
   "romaji": "~ haku de onegai shimasu",
   "slot": {
    "en": "[Number] 泊でお願いします",
    "ko": "[숫자] 泊でお願いします",
    "es": "[Número] 泊でお願いします",
    "zh": "[數字] 泊でお願いします"
   },
   "meaning": {
    "en": "For ~ nights, please",
    "ko": "~박으로 부탁해요",
    "es": "Para ~ noches, por favor",
    "zh": "要住～晚"
   },
   "note": {
    "en": "泊 = nights of stay; 一泊 (one night), 二泊 (two nights).",
    "ko": "泊는 숙박 밤 수: 一泊(1박), 二泊(2박).",
    "es": "泊 = noches de estancia: 一泊 (una noche), 二泊 (dos noches).",
    "zh": "泊是住宿晚數：一泊（一晚）、二泊（兩晚）。"
   },
   "examples": [
    {
     "jp": "二泊でお願いします。",
     "kana": "にはくでおねがいします。",
     "romaji": "nihaku de onegai shimasu",
     "t": {
      "en": "For two nights, please.",
      "ko": "2박으로 부탁해요.",
      "es": "Para dos noches, por favor.",
      "zh": "要住兩晚。"
     }
    },
    {
     "jp": "一泊でお願いします。",
     "kana": "いっぱくでおねがいします。",
     "romaji": "ippaku de onegai shimasu",
     "t": {
      "en": "For one night, please.",
      "ko": "1박으로 부탁해요.",
      "es": "Para una noche, por favor.",
      "zh": "要住一晚。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-097",
   "level": "travel",
   "pattern": "〜は空いていますか",
   "romaji": "~ wa aite imasu ka",
   "slot": {
    "en": "[Room/Seat/Time] は空いていますか",
    "ko": "[방/자리/시간] は空いていますか",
    "es": "[Habitación/Asiento/Hora] は空いていますか",
    "zh": "[房間/座位/時間] は空いていますか"
   },
   "meaning": {
    "en": "Is ~ available?",
    "ko": "~ 있나요 / 비어 있나요?",
    "es": "¿Está libre ~?",
    "zh": "～有空嗎？"
   },
   "note": {
    "en": "空いている = vacant / available; also used for seats and rooms.",
    "ko": "空いている는 비어 있다. 자리·방 모두에 써요.",
    "es": "空いている = libre; sirve para asientos y habitaciones.",
    "zh": "空いている是空著；座位、房間都能用。"
   },
   "examples": [
    {
     "jp": "空いている部屋はありますか。",
     "kana": "あいているへやはありますか。",
     "romaji": "aite iru heya wa arimasu ka",
     "t": {
      "en": "Do you have a room available?",
      "ko": "빈 방 있나요?",
      "es": "¿Tienen una habitación libre?",
      "zh": "有空房嗎？"
     }
    },
    {
     "jp": "七時に空いていますか。",
     "kana": "しちじにあいていますか。",
     "romaji": "shichiji ni aite imasu ka",
     "t": {
      "en": "Do you have a table at seven?",
      "ko": "7시에 자리 있나요?",
      "es": "¿Tienen mesa a las siete?",
      "zh": "七點有位子嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-098",
   "level": "travel",
   "pattern": "〜は何時からですか",
   "romaji": "~ wa nanji kara desu ka",
   "slot": {
    "en": "[Event/Facility] は何時からですか",
    "ko": "[행사/시설] は何時からですか",
    "es": "[Evento/Servicio] は何時からですか",
    "zh": "[活動/設施] は何時からですか"
   },
   "meaning": {
    "en": "What time does ~ start?",
    "ko": "~은 몇 시부터예요?",
    "es": "¿A qué hora empieza ~?",
    "zh": "～幾點開始？"
   },
   "note": {
    "en": "から marks the starting time; 何時から = from what time.",
    "ko": "から는 시작 시각. 何時から = 몇 시부터.",
    "es": "から marca el inicio; 何時から = desde qué hora.",
    "zh": "から標示開始時間；何時から＝從幾點。"
   },
   "examples": [
    {
     "jp": "朝ご飯は何時からですか。",
     "kana": "あさごはんはなんじからですか。",
     "romaji": "asagohan wa nanji kara desu ka",
     "t": {
      "en": "What time does breakfast start?",
      "ko": "아침 식사는 몇 시부터예요?",
      "es": "¿A qué hora empieza el desayuno?",
      "zh": "早餐幾點開始？"
     }
    },
    {
     "jp": "チェックインは何時からですか。",
     "kana": "ちぇっくいんはなんじからですか。",
     "romaji": "chekku-in wa nanji kara desu ka",
     "t": {
      "en": "From what time is check-in?",
      "ko": "체크인은 몇 시부터예요?",
      "es": "¿A partir de qué hora se puede hacer el check-in?",
      "zh": "幾點開始可以入住？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-099",
   "level": "travel",
   "pattern": "〜は何時までですか",
   "romaji": "~ wa nanji made desu ka",
   "slot": {
    "en": "[Facility/Event] は何時までですか",
    "ko": "[시설/행사] は何時までですか",
    "es": "[Servicio/Evento] は何時までですか",
    "zh": "[設施/活動] は何時までですか"
   },
   "meaning": {
    "en": "Until what time is ~ open?",
    "ko": "~은 몇 시까지예요?",
    "es": "¿Hasta qué hora está abierto ~?",
    "zh": "～開到幾點？"
   },
   "note": {
    "en": "まで marks the ending time; useful for shops and baths.",
    "ko": "まで는 끝나는 시각. 가게·목욕탕에 좋아요.",
    "es": "まで marca el final; útil para tiendas y baños.",
    "zh": "まで標示結束時間；問店和浴場好用。"
   },
   "examples": [
    {
     "jp": "営業は何時までですか。",
     "kana": "えいぎょうはなんじまでですか。",
     "romaji": "eigyou wa nanji made desu ka",
     "t": {
      "en": "Until what time are you open?",
      "ko": "영업은 몇 시까지예요?",
      "es": "¿Hasta qué hora abren?",
      "zh": "營業到幾點？"
     }
    },
    {
     "jp": "お風呂は何時までですか。",
     "kana": "おふろはなんじまでですか。",
     "romaji": "ofuro wa nanji made desu ka",
     "t": {
      "en": "Until what time is the bath open?",
      "ko": "목욕탕은 몇 시까지예요?",
      "es": "¿Hasta qué hora está abierto el baño?",
      "zh": "浴場開到幾點？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-100",
   "level": "travel",
   "pattern": "〜を借りたいです",
   "romaji": "~ o karitai desu",
   "slot": {
    "en": "[Item/Vehicle] を借りたいです",
    "ko": "[물건/차량] を借りたいです",
    "es": "[Artículo/Vehículo] を借りたいです",
    "zh": "[物品/車輛] を借りたいです"
   },
   "meaning": {
    "en": "I'd like to rent ~",
    "ko": "~을/를 빌리고 싶어요",
    "es": "Quiero alquilar ~",
    "zh": "我想租～"
   },
   "note": {
    "en": "借りる = rent or borrow; レンタルしたいです is also used.",
    "ko": "借りる는 빌리다. レンタルしたいです도 써요.",
    "es": "借りる = alquilar o pedir prestado; también レンタルしたいです.",
    "zh": "借りる是租或借；也可說レンタルしたいです。"
   },
   "examples": [
    {
     "jp": "自転車を借りたいです。",
     "kana": "じてんしゃをかりたいです。",
     "romaji": "jitensha o karitai desu",
     "t": {
      "en": "I'd like to rent a bicycle.",
      "ko": "자전거를 빌리고 싶어요.",
      "es": "Quiero alquilar una bicicleta.",
      "zh": "我想租腳踏車。"
     }
    },
    {
     "jp": "車を借りたいです。",
     "kana": "くるまをかりたいです。",
     "romaji": "kuruma o karitai desu",
     "t": {
      "en": "I'd like to rent a car.",
      "ko": "차를 빌리고 싶어요.",
      "es": "Quiero alquilar un coche.",
      "zh": "我想租車。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-101",
   "level": "travel",
   "pattern": "〜を置いてもいいですか",
   "romaji": "~ o oite mo ii desu ka",
   "slot": {
    "en": "[Item] を置いてもいいですか",
    "ko": "[물건] を置いてもいいですか",
    "es": "[Artículo] を置いてもいいですか",
    "zh": "[物品] を置いてもいいですか"
   },
   "meaning": {
    "en": "May I leave ~ here?",
    "ko": "~을/를 두고 가도 될까요?",
    "es": "¿Puedo dejar ~ aquí?",
    "zh": "可以放著～嗎？"
   },
   "note": {
    "en": "置く = put/leave; used for bags and drinks at seats.",
    "ko": "置く는 놓다·두다. 좌석에 가방·음료를 둘 때 써요.",
    "es": "置く = poner/dejar; se usa para bolsos y bebidas en el asiento.",
    "zh": "置く是放、留下；放包包或飲料在座位時用。"
   },
   "examples": [
    {
     "jp": "ここに荷物を置いてもいいですか。",
     "kana": "ここににもつをおいてもいいですか。",
     "romaji": "koko ni nimotsu o oite mo ii desu ka",
     "t": {
      "en": "May I leave my luggage here?",
      "ko": "여기에 짐을 놓아도 될까요?",
      "es": "¿Puedo dejar mi equipaje aquí?",
      "zh": "我可以把行李放在這裡嗎？"
     }
    },
    {
     "jp": "ここに傘を置いてもいいですか。",
     "kana": "ここにかさをおいてもいいですか。",
     "romaji": "koko ni kasa o oite mo ii desu ka",
     "t": {
      "en": "May I leave my umbrella here?",
      "ko": "여기에 우산을 놓아도 될까요?",
      "es": "¿Puedo dejar aquí el paraguas?",
      "zh": "我可以把雨傘放在這裡嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-102",
   "level": "travel",
   "pattern": "〜を預かってもらえますか",
   "romaji": "~ o azukatte moraemasu ka",
   "slot": {
    "en": "[Item] を預かってもらえますか",
    "ko": "[물건] を預かってもらえますか",
    "es": "[Artículo] を預かってもらえますか",
    "zh": "[物品] を預かってもらえますか"
   },
   "meaning": {
    "en": "Could you keep ~ for me?",
    "ko": "~을/를 맡아 주시겠어요?",
    "es": "¿Podrían guardarme ~?",
    "zh": "可以幫我保管～嗎？"
   },
   "note": {
    "en": "預かる = look after for someone; hotel front desks and coin lockers are your friends.",
    "ko": "預かる는 대신 맡아 주다. 호텔 프런트·코인락커를 활용하세요.",
    "es": "預かる = guardar para alguien; usa la recepción del hotel o taquillas.",
    "zh": "預かる是替人保管；善用飯店櫃檯和置物櫃。"
   },
   "examples": [
    {
     "jp": "荷物を預かってもらえますか。",
     "kana": "にもつをあずかってもらえますか。",
     "romaji": "nimotsu o azukatte moraemasu ka",
     "t": {
      "en": "Could you keep my luggage?",
      "ko": "짐을 맡아 주시겠어요?",
      "es": "¿Podrían guardar mi equipaje?",
      "zh": "可以幫我保管行李嗎？"
     }
    },
    {
     "jp": "この荷物を預かってもらえますか。",
     "kana": "このにもつをあずかってもらえますか。",
     "romaji": "kono nimotsu o azukatte moraemasu ka",
     "t": {
      "en": "Could you keep this bag for me?",
      "ko": "이 짐을 맡아 주시겠어요?",
      "es": "¿Podrían guardarme esta maleta?",
      "zh": "可以幫我保管這件行李嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-103",
   "level": "travel",
   "pattern": "〜を呼んでもらえますか",
   "romaji": "~ o yonde moraemasu ka",
   "slot": {
    "en": "[Person/Service] を呼んでもらえますか",
    "ko": "[사람/서비스] を呼んでもらえますか",
    "es": "[Persona/Servicio] を呼んでもらえますか",
    "zh": "[人/服務] を呼んでもらえますか"
   },
   "meaning": {
    "en": "Could you call ~ for me?",
    "ko": "~을/를 불러 주시겠어요?",
    "es": "¿Podrían llamar a ~?",
    "zh": "可以幫我叫～嗎？"
   },
   "note": {
    "en": "呼ぶ = call; works for taxis, staff and doctors.",
    "ko": "呼ぶ는 부르다. 택시·직원·의사 모두에 써요.",
    "es": "呼ぶ = llamar; sirve para taxis, personal y médicos.",
    "zh": "呼ぶ是叫、呼叫；計程車、店員、醫生都能用。"
   },
   "examples": [
    {
     "jp": "タクシーを呼んでもらえますか。",
     "kana": "たくしーをよんでもらえますか。",
     "romaji": "takushii o yonde moraemasu ka",
     "t": {
      "en": "Could you call me a taxi?",
      "ko": "택시 좀 불러 주시겠어요?",
      "es": "¿Podrían llamarme un taxi?",
      "zh": "可以幫我叫計程車嗎？"
     }
    },
    {
     "jp": "お医者さんを呼んでもらえますか。",
     "kana": "おいしゃさんをよんでもらえますか。",
     "romaji": "oisha-san o yonde moraemasu ka",
     "t": {
      "en": "Could you call a doctor?",
      "ko": "의사 선생님을 불러 주시겠어요?",
      "es": "¿Podrían llamar a un médico?",
      "zh": "可以幫我叫醫生嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-104",
   "level": "travel",
   "pattern": "〜まで送ってもらえますか",
   "romaji": "~ made okutte moraemasu ka",
   "slot": {
    "en": "[Place] まで送ってもらえますか",
    "ko": "[장소] まで送ってもらえますか",
    "es": "[Lugar] まで送ってもらえますか",
    "zh": "[地點] まで送ってもらえますか"
   },
   "meaning": {
    "en": "Could you take me to ~?",
    "ko": "~까지 데려다 주시겠어요?",
    "es": "¿Podría llevarme a ~?",
    "zh": "可以送我／帶我到～嗎？"
   },
   "note": {
    "en": "送る = see off / give a ride; タクシーで is common.",
    "ko": "送る는 배웅하다·태워 주다. 택시 맥락에서 자주 써요.",
    "es": "送る = acompañar/llevar; muy común con taxis.",
    "zh": "送る是送行、載一程；搭計程車時常用。"
   },
   "examples": [
    {
     "jp": "ホテルまで送ってもらえますか。",
     "kana": "ほてるまでおくってもらえますか。",
     "romaji": "hoteru made okutte moraemasu ka",
     "t": {
      "en": "Could you take me to my hotel?",
      "ko": "호텔까지 데려다 주시겠어요?",
      "es": "¿Podría llevarme al hotel?",
      "zh": "可以送我回飯店嗎？"
     }
    },
    {
     "jp": "駅まで送ってもらえますか。",
     "kana": "えきまでおくってもらえますか。",
     "romaji": "eki made okutte moraemasu ka",
     "t": {
      "en": "Could you take me to the station?",
      "ko": "역까지 데려다 주시겠어요?",
      "es": "¿Podría llevarme a la estación?",
      "zh": "可以送我到車站嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-105",
   "level": "travel",
   "pattern": "〜までお願いします",
   "romaji": "~ made onegai shimasu",
   "slot": {
    "en": "[Destination] までお願いします",
    "ko": "[목적지] までお願いします",
    "es": "[Destino] までお願いします",
    "zh": "[目的地] までお願いします"
   },
   "meaning": {
    "en": "To ~, please (taxi)",
    "ko": "~까지 부탁해요",
    "es": "A ~, por favor (taxi)",
    "zh": "請到～（計程車）"
   },
   "note": {
    "en": "Say it to the driver with your destination: 「東京駅までお願いします」.",
    "ko": "기사님께 목적지를 붙여 말해요: 「東京駅までお願いします」.",
    "es": "Dilo al conductor con tu destino: «東京駅までお願いします».",
    "zh": "對司機說目的地：「東京駅までお願いします」。"
   },
   "examples": [
    {
     "jp": "東京駅までお願いします。",
     "kana": "とうきょうえきまでおねがいします。",
     "romaji": "Toukyou-eki made onegai shimasu",
     "t": {
      "en": "To Tokyo Station, please.",
      "ko": "도쿄역까지 부탁해요.",
      "es": "A la estación de Tokio, por favor.",
      "zh": "請到東京站。"
     }
    },
    {
     "jp": "この住所までお願いします。",
     "kana": "このじゅうしょまでおねがいします。",
     "romaji": "kono juusho made onegai shimasu",
     "t": {
      "en": "To this address, please.",
      "ko": "이 주소까지 부탁해요.",
      "es": "A esta dirección, por favor.",
      "zh": "請到這個地址。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-106",
   "level": "travel",
   "pattern": "〜に寄りたいです",
   "romaji": "~ ni yoritai desu",
   "slot": {
    "en": "[Place] に寄りたいです",
    "ko": "[장소] に寄りたいです",
    "es": "[Lugar] に寄りたいです",
    "zh": "[地點] に寄りたいです"
   },
   "meaning": {
    "en": "I'd like to stop by ~",
    "ko": "~에 들르고 싶어요",
    "es": "Quiero pasar por ~",
    "zh": "我想去一下～"
   },
   "note": {
    "en": "寄る = drop by; great for asking a taxi to make a quick stop.",
    "ko": "寄る는 들르다. 택시에 잠깐 들러 달라고 할 때 좋아요.",
    "es": "寄る = pasar por; ideal para pedir una parada rápida en taxi.",
    "zh": "寄る是順道去；請計程車停一下很好用。"
   },
   "examples": [
    {
     "jp": "コンビニに寄りたいです。",
     "kana": "こんびにによりたいです。",
     "romaji": "konbini ni yoritai desu",
     "t": {
      "en": "I'd like to stop by a convenience store.",
      "ko": "편의점에 들르고 싶어요.",
      "es": "Quiero parar en un konbini.",
      "zh": "我想去一下便利商店。"
     }
    },
    {
     "jp": "トイレに寄りたいです。",
     "kana": "といれによりたいです。",
     "romaji": "toire ni yoritai desu",
     "t": {
      "en": "I'd like to stop at a restroom.",
      "ko": "화장실에 들르고 싶어요.",
      "es": "Quiero parar en un baño.",
      "zh": "我想去一下洗手間。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-107",
   "level": "travel",
   "pattern": "〜に連れて行ってください",
   "romaji": "~ ni tsurete itte kudasai",
   "slot": {
    "en": "[Place] に連れて行ってください",
    "ko": "[장소] に連れて行ってください",
    "es": "[Lugar] に連れて行ってください",
    "zh": "[地點] に連れて行ってください"
   },
   "meaning": {
    "en": "Please take me to ~",
    "ko": "~으로 데려다 주세요",
    "es": "Lléveme a ~, por favor",
    "zh": "請帶我去～"
   },
   "note": {
    "en": "連れて行く = take a person somewhere.",
    "ko": "連れて行く는 사람을 어디론가 데려가다.",
    "es": "連れて行く = llevar a alguien a un lugar.",
    "zh": "連れて行く是帶人去某處。"
   },
   "examples": [
    {
     "jp": "駅に連れて行ってください。",
     "kana": "えきにつれていってください。",
     "romaji": "eki ni tsurete itte kudasai",
     "t": {
      "en": "Please take me to the station.",
      "ko": "역으로 데려다 주세요.",
      "es": "Lléveme a la estación, por favor.",
      "zh": "請帶我去車站。"
     }
    },
    {
     "jp": "病院に連れて行ってください。",
     "kana": "びょういんにつれていってください。",
     "romaji": "byouin ni tsurete itte kudasai",
     "t": {
      "en": "Please take me to a hospital.",
      "ko": "병원으로 데려다 주세요.",
      "es": "Lléveme al hospital, por favor.",
      "zh": "請帶我去醫院。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-108",
   "level": "travel",
   "pattern": "〜に行く道を教えてください",
   "romaji": "~ ni iku michi o oshiete kudasai",
   "slot": {
    "en": "[Place] に行く道を教えてください",
    "ko": "[장소] に行く道を教えてください",
    "es": "[Lugar] に行く道を教えてください",
    "zh": "[地點] に行く道を教えてください"
   },
   "meaning": {
    "en": "Please tell me the way to ~",
    "ko": "~ 가는 길을 알려 주세요",
    "es": "¿Me dice cómo ir a ~?",
    "zh": "請告訴我去～的路"
   },
   "note": {
    "en": "道を教える = show the way; works with a map.",
    "ko": "道を教える는 길을 알려 주다. 지도를 보여 주며 물어보세요.",
    "es": "道を教える = indicar el camino; funciona con un mapa.",
    "zh": "道を教える是指路；可以配地圖問。"
   },
   "examples": [
    {
     "jp": "駅に行く道を教えてください。",
     "kana": "えきにいくみちをおしえてください。",
     "romaji": "eki ni iku michi o oshiete kudasai",
     "t": {
      "en": "Please tell me the way to the station.",
      "ko": "역 가는 길을 알려 주세요.",
      "es": "¿Me dice cómo ir a la estación?",
      "zh": "請告訴我去車站的路。"
     }
    },
    {
     "jp": "このホテルに行く道を教えてください。",
     "kana": "このほてるにいくみちをおしえてください。",
     "romaji": "kono hoteru ni iku michi o oshiete kudasai",
     "t": {
      "en": "Please tell me the way to this hotel.",
      "ko": "이 호텔 가는 길을 알려 주세요.",
      "es": "¿Me dice cómo llegar a este hotel?",
      "zh": "請告訴我去這家飯店的路。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-109",
   "level": "travel",
   "pattern": "〜はここから歩いて何分ですか",
   "romaji": "~ wa koko kara aruite nanpun desu ka",
   "slot": {
    "en": "[Place] はここから歩いて何分ですか",
    "ko": "[장소] はここから歩いて何分ですか",
    "es": "[Lugar] はここから歩いて何分ですか",
    "zh": "[地點] はここから歩いて何分ですか"
   },
   "meaning": {
    "en": "How many minutes on foot from here to ~?",
    "ko": "여기서 걸어서 ~까지 몇 분이에요?",
    "es": "¿Cuántos minutos a pie de aquí a ~?",
    "zh": "從這裡走到～要幾分鐘？"
   },
   "note": {
    "en": "歩いて = on foot; combines distance and directions.",
    "ko": "歩いて는 걸어서. 거리와 길 안내를 한 번에 물어요.",
    "es": "歩いて = a pie; combina distancia y dirección.",
    "zh": "歩いて是走路；一次問距離和方向。"
   },
   "examples": [
    {
     "jp": "駅はここから歩いて何分ですか。",
     "kana": "えきはここからあるいてなんぷんですか。",
     "romaji": "eki wa koko kara aruite nanpun desu ka",
     "t": {
      "en": "How many minutes on foot from here to the station?",
      "ko": "역은 여기서 걸어서 몇 분이에요?",
      "es": "¿Cuántos minutos a pie de aquí a la estación?",
      "zh": "從這裡走到車站要幾分鐘？"
     }
    },
    {
     "jp": "お城はここから歩いて何分ですか。",
     "kana": "おしろはここからあるいてなんぷんですか。",
     "romaji": "oshiro wa koko kara aruite nanpun desu ka",
     "t": {
      "en": "How many minutes on foot from here to the castle?",
      "ko": "성은 여기서 걸어서 몇 분이에요?",
      "es": "¿Cuántos minutos a pie de aquí al castillo?",
      "zh": "從這裡走到城堡要幾分鐘？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-110",
   "level": "travel",
   "pattern": "〜で払えますか",
   "romaji": "~ de haraemasu ka",
   "slot": {
    "en": "[Payment method] で払えますか",
    "ko": "[결제 수단] で払えますか",
    "es": "[Método de pago] で払えますか",
    "zh": "[付款方式] で払えますか"
   },
   "meaning": {
    "en": "Can I pay with ~?",
    "ko": "~로 낼 수 있나요?",
    "es": "¿Puedo pagar con ~?",
    "zh": "可以用～付款嗎？"
   },
   "note": {
    "en": "払える = can pay; 使えますか is the equivalent for cards.",
    "ko": "払える는 낼 수 있다. 카드엔 使えますか도 써요.",
    "es": "払える = poder pagar; para tarjetas también 使えますか.",
    "zh": "払える是能付；信用卡也可用使えますか。"
   },
   "examples": [
    {
     "jp": "カードで払えますか。",
     "kana": "かーどではらえますか。",
     "romaji": "kaado de haraemasu ka",
     "t": {
      "en": "Can I pay by card?",
      "ko": "카드로 낼 수 있나요?",
      "es": "¿Puedo pagar con tarjeta?",
      "zh": "可以刷卡嗎？"
     }
    },
    {
     "jp": "PayPayで払えますか。",
     "kana": "ぺいぺいではらえますか。",
     "romaji": "Peipei de haraemasu ka",
     "t": {
      "en": "Can I pay with PayPay?",
      "ko": "페이페이로 낼 수 있나요?",
      "es": "¿Puedo pagar con PayPay?",
      "zh": "可以用 PayPay 付款嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-111",
   "level": "travel",
   "pattern": "〜は使えますか",
   "romaji": "~ wa tsukaemasu ka",
   "slot": {
    "en": "[Item/Card] は使えますか",
    "ko": "[물건/카드] は使えますか",
    "es": "[Artículo/Tarjeta] は使えますか",
    "zh": "[物品/卡片] は使えますか"
   },
   "meaning": {
    "en": "Can I use ~? / Is ~ accepted?",
    "ko": "~ 쓸 수 있나요?",
    "es": "¿Se puede usar ~?",
    "zh": "～可以用嗎？"
   },
   "note": {
    "en": "使える = usable; works for tickets, cards and coupons.",
    "ko": "使える는 쓸 수 있다. 표·카드·쿠폰 모두에 써요.",
    "es": "使える = usable; sirve para billetes, tarjetas y cupones.",
    "zh": "使える是能用；車票、信用卡、優惠券都適用。"
   },
   "examples": [
    {
     "jp": "このクレジットカードは使えますか。",
     "kana": "このくれじっとかーどはつかえますか。",
     "romaji": "kono kurejitto kaado wa tsukaemasu ka",
     "t": {
      "en": "Can I use this credit card?",
      "ko": "이 신용카드 쓸 수 있나요?",
      "es": "¿Se puede usar esta tarjeta de crédito?",
      "zh": "這張信用卡可以用嗎？"
     }
    },
    {
     "jp": "この券は使えますか。",
     "kana": "このけんはつかえますか。",
     "romaji": "kono ken wa tsukaemasu ka",
     "t": {
      "en": "Can I use this voucher?",
      "ko": "이 쿠폰 쓸 수 있나요?",
      "es": "¿Se puede usar este cupón?",
      "zh": "這張券可以用嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-112",
   "level": "travel",
   "pattern": "〜はないですか",
   "romaji": "~ wa nai desu ka",
   "slot": {
    "en": "[Item] はないですか",
    "ko": "[물건] はないですか",
    "es": "[Artículo] はないですか",
    "zh": "[物品] はないですか"
   },
   "meaning": {
    "en": "Don't you have ~? / Is there no ~?",
    "ko": "~은 없나요?",
    "es": "¿No tienen ~?",
    "zh": "沒有～嗎？"
   },
   "note": {
    "en": "A gentle way to ask for something you can't see: 「小さいのはないですか」.",
    "ko": "눈에 안 보이는 걸 부드럽게 물어요: 「小さいのはないですか」.",
    "es": "Forma suave de pedir algo que no ves: «小さいのはないですか».",
    "zh": "看不到想找的東西時婉轉地問：「小さいのはないですか」。"
   },
   "examples": [
    {
     "jp": "小さいサイズはないですか。",
     "kana": "ちいさいさいずはないですか。",
     "romaji": "chiisai saizu wa nai desu ka",
     "t": {
      "en": "Don't you have a smaller size?",
      "ko": "작은 사이즈는 없나요?",
      "es": "¿No tienen una talla más pequeña?",
      "zh": "沒有小一點的尺寸嗎？"
     }
    },
    {
     "jp": "安いのはないですか。",
     "kana": "やすいのはないですか。",
     "romaji": "yasui no wa nai desu ka",
     "t": {
      "en": "Is there nothing cheaper?",
      "ko": "더 싼 건 없나요?",
      "es": "¿No hay nada más barato?",
      "zh": "沒有便宜一點的嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-113",
   "level": "travel",
   "pattern": "〜を忘れました",
   "romaji": "~ o wasuremashita",
   "slot": {
    "en": "[Item] を忘れました",
    "ko": "[물건] を忘れました",
    "es": "[Artículo] を忘れました",
    "zh": "[物品] を忘れました"
   },
   "meaning": {
    "en": "I left ~ behind / I forgot ~",
    "ko": "~을/를 두고 왔어요",
    "es": "Me olvidé ~ / dejé ~",
    "zh": "忘了～／把～忘了"
   },
   "note": {
    "en": "忘れた = forgot; for forgetting to do something use 「〜のを忘れました」.",
    "ko": "忘れた는 잊었다. ~하는 걸 잊은 건 「〜のを忘れました」.",
    "es": "忘れた = olvidé; para olvidar hacer algo: «〜のを忘れました».",
    "zh": "忘れた是忘了；忘了做某事用「〜のを忘れました」。"
   },
   "examples": [
    {
     "jp": "財布を忘れました。",
     "kana": "さいふをわすれました。",
     "romaji": "saifu o wasuremashita",
     "t": {
      "en": "I forgot my wallet.",
      "ko": "지갑을 두고 왔어요.",
      "es": "Me olvidé la cartera.",
      "zh": "我忘了帶錢包。"
     }
    },
    {
     "jp": "傘を電車に忘れました。",
     "kana": "かさをでんしゃにわすれました。",
     "romaji": "kasa o densha ni wasuremashita",
     "t": {
      "en": "I left my umbrella on the train.",
      "ko": "우산을 전철에 두고 왔어요.",
      "es": "Dejé el paraguas en el tren.",
      "zh": "我把雨傘忘在電車上了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-114",
   "level": "travel",
   "pattern": "〜をなくしました",
   "romaji": "~ o nakushimashita",
   "slot": {
    "en": "[Item] をなくしました",
    "ko": "[물건] をなくしました",
    "es": "[Artículo] をなくしました",
    "zh": "[物品] をなくしました"
   },
   "meaning": {
    "en": "I lost ~",
    "ko": "~을/를 잃어버렸어요",
    "es": "Perdí ~",
    "zh": "我把～弄丟了"
   },
   "note": {
    "en": "なくす = lose; 紛失しました is more formal (used in reports).",
    "ko": "なくす는 잃어버리다. 신고할 땐 紛失しました가 더 격식.",
    "es": "なくす = perder; 紛失しました es más formal (para denuncias).",
    "zh": "なくす是弄丟；報案用更正式的紛失しました。"
   },
   "examples": [
    {
     "jp": "パスポートをなくしました。",
     "kana": "ぱすぽーとをなくしました。",
     "romaji": "pasupooto o nakushimashita",
     "t": {
      "en": "I lost my passport.",
      "ko": "여권을 잃어버렸어요.",
      "es": "Perdí mi pasaporte.",
      "zh": "我把護照弄丟了。"
     }
    },
    {
     "jp": "スマホをなくしました。",
     "kana": "すまほをなくしました。",
     "romaji": "sumaho o nakushimashita",
     "t": {
      "en": "I lost my phone.",
      "ko": "휴대폰을 잃어버렸어요.",
      "es": "Perdí mi móvil.",
      "zh": "我把手機弄丟了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-115",
   "level": "travel",
   "pattern": "〜が欲しいんですが",
   "romaji": "~ ga hoshii n desu ga",
   "slot": {
    "en": "[Noun] が欲しいんですが",
    "ko": "[명사] が欲しいんですが",
    "es": "[Sustantivo] が欲しいんですが",
    "zh": "[名詞] が欲しいんですが"
   },
   "meaning": {
    "en": "I'm looking for ~ (soft request)",
    "ko": "~을 찾고 있는데요",
    "es": "Ando buscando ~",
    "zh": "我想找～"
   },
   "note": {
    "en": "〜んですが softens the request, common at shop counters.",
    "ko": "〜んですが는 요청을 부드럽게 해요. 가게 카운터에서 자주 써요.",
    "es": "〜んですが suaviza la petición; común en mostradores.",
    "zh": "〜んですが讓請求變柔和，店裡櫃檯常見。"
   },
   "examples": [
    {
     "jp": "日本のお茶が欲しいんですが。",
     "kana": "にほんのおちゃがほしいんですが。",
     "romaji": "nihon no ocha ga hoshii n desu ga",
     "t": {
      "en": "I'm looking for Japanese tea.",
      "ko": "일본 차를 찾고 있는데요.",
      "es": "Busco té japonés.",
      "zh": "我想找日本茶。"
     }
    },
    {
     "jp": "大きいスーツケースが欲しいんですが。",
     "kana": "おおきいすーつけーすがほしいんですが。",
     "romaji": "ookii suutsukeesu ga hoshii n desu ga",
     "t": {
      "en": "I'm looking for a big suitcase.",
      "ko": "큰 캐리어를 찾고 있는데요.",
      "es": "Busco una maleta grande.",
      "zh": "我想找大一點的行李箱。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-116",
   "level": "travel",
   "pattern": "〜をお願いできますか",
   "romaji": "~ o onegai dekimasu ka",
   "slot": {
    "en": "[Action/Noun] をお願いできますか",
    "ko": "[행동/명사] をお願いできますか",
    "es": "[Acción/Sustantivo] をお願いできますか",
    "zh": "[動作/名詞] をお願いできますか"
   },
   "meaning": {
    "en": "Could I ask you to ~?",
    "ko": "~ 부탁드릴 수 있을까요?",
    "es": "¿Podría pedirle ~?",
    "zh": "可以麻煩您～嗎？"
   },
   "note": {
    "en": "お願いできますか is a polite way to request a service.",
    "ko": "お願いできますか는 서비스를 정중히 부탁하는 말이에요.",
    "es": "お願いできますか pide un servicio con cortesía.",
    "zh": "お願いできますか是禮貌請人服務。"
   },
   "examples": [
    {
     "jp": "写真をお願いできますか。",
     "kana": "しゃしんをおねがいできますか。",
     "romaji": "shashin o onegai dekimasu ka",
     "t": {
      "en": "Could you take our photo?",
      "ko": "사진 좀 찍어 주시겠어요?",
      "es": "¿Podría hacernos una foto?",
      "zh": "可以幫我們拍張照嗎？"
     }
    },
    {
     "jp": "注文をお願いできますか。",
     "kana": "ちゅうもんをおねがいできますか。",
     "romaji": "chuumon o onegai dekimasu ka",
     "t": {
      "en": "Could I order, please?",
      "ko": "주문 좀 할 수 있을까요?",
      "es": "¿Podría tomar mi pedido?",
      "zh": "可以點餐嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-117",
   "level": "travel",
   "pattern": "〜は英語で何と言いますか",
   "romaji": "~ wa eigo de nan to iimasu ka",
   "slot": {
    "en": "[Word] は英語で何と言いますか",
    "ko": "[단어] は英語で何と言いますか",
    "es": "[Palabra] は英語で何と言いますか",
    "zh": "[詞語] は英語で何と言いますか"
   },
   "meaning": {
    "en": "How do you say ~ in English?",
    "ko": "~은 영어로 뭐라고 해요?",
    "es": "¿Cómo se dice ~ en inglés?",
    "zh": "～用英文怎麼說？"
   },
   "note": {
    "en": "Swap 英語 for 日本語 to ask the reverse.",
    "ko": "반대로 물을 땐 英語를 日本語로 바꿔요.",
    "es": "Cambia 英語 por 日本語 para preguntar al revés.",
    "zh": "反過來問就把英語換成日本語。"
   },
   "examples": [
    {
     "jp": "これは英語で何と言いますか。",
     "kana": "これはえいごでなんといいますか。",
     "romaji": "kore wa eigo de nan to iimasu ka",
     "t": {
      "en": "How do you say this in English?",
      "ko": "이건 영어로 뭐라고 해요?",
      "es": "¿Cómo se dice esto en inglés?",
      "zh": "這個用英文怎麼說？"
     }
    },
    {
     "jp": "「おおきに」は英語で何と言いますか。",
     "kana": "「おおきに」はえいごでなんといいますか。",
     "romaji": "Ookini wa eigo de nan to iimasu ka",
     "t": {
      "en": "How do you say 「おおきに」 in English?",
      "ko": "「おおきに」는 영어로 뭐라고 해요?",
      "es": "¿Cómo se dice «おおきに» en inglés?",
      "zh": "「おおきに」用英文怎麼說？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-118",
   "level": "travel",
   "pattern": "〜はどういう意味ですか",
   "romaji": "~ wa dou iu imi desu ka",
   "slot": {
    "en": "[Word/Phrase] はどういう意味ですか",
    "ko": "[단어/표현] はどういう意味ですか",
    "es": "[Palabra/Frase] はどういう意味ですか",
    "zh": "[詞語/句子] はどういう意味ですか"
   },
   "meaning": {
    "en": "What does ~ mean?",
    "ko": "~은 무슨 뜻이에요?",
    "es": "¿Qué significa ~?",
    "zh": "～是什麼意思？"
   },
   "note": {
    "en": "どういう意味 = what kind of meaning; 意味が分かりません also works.",
    "ko": "どういう意味는 무슨 뜻. 意味が分かりません도 돼요.",
    "es": "どういう意味 = qué tipo de significado; 意味が分かりません también sirve.",
    "zh": "どういう意味是「什麼意思」；意味が分かりません也可以。"
   },
   "examples": [
    {
     "jp": "これはどういう意味ですか。",
     "kana": "これはどういういみですか。",
     "romaji": "kore wa dou iu imi desu ka",
     "t": {
      "en": "What does this mean?",
      "ko": "이게 무슨 뜻이에요?",
      "es": "¿Qué significa esto?",
      "zh": "這是什麼意思？"
     }
    },
    {
     "jp": "「割り勘」はどういう意味ですか。",
     "kana": "「わりかん」はどういういみですか。",
     "romaji": "Warikan wa dou iu imi desu ka",
     "t": {
      "en": "What does 「割り勘」 mean?",
      "ko": "「割り勘」은 무슨 뜻이에요?",
      "es": "¿Qué significa «割り勘»?",
      "zh": "「割り勘」是什麼意思？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-119",
   "level": "travel",
   "pattern": "〜をもう一度言ってもらえますか",
   "romaji": "~ o mou ichido itte moraemasu ka",
   "slot": {
    "en": "[Phrase] をもう一度言ってもらえますか",
    "ko": "[말] をもう一度言ってもらえますか",
    "es": "[Frase] をもう一度言ってもらえますか",
    "zh": "[句子] をもう一度言ってもらえますか"
   },
   "meaning": {
    "en": "Could you say ~ again?",
    "ko": "~을 다시 한 번 말해 주시겠어요?",
    "es": "¿Podría decir ~ otra vez?",
    "zh": "可以再說一次～嗎？"
   },
   "note": {
    "en": "もう一度 = once more; add ゆっくり for 'slowly'.",
    "ko": "もう一度는 한 번 더. 천천히는 ゆっくり.",
    "es": "もう一度 = una vez más; añade ゆっくり para «despacio».",
    "zh": "もう一度是再一次；加上ゆっくり就是慢慢說。"
   },
   "examples": [
    {
     "jp": "すみません、もう一度言ってもらえますか。",
     "kana": "すみません、もういちどいってもらえますか。",
     "romaji": "sumimasen, mou ichido itte moraemasu ka",
     "t": {
      "en": "Excuse me, could you say that again?",
      "ko": "죄송한데 다시 한 번 말해 주시겠어요?",
      "es": "Perdón, ¿podría repetirlo?",
      "zh": "不好意思，可以再說一次嗎？"
     }
    },
    {
     "jp": "ゆっくりもう一度言ってもらえますか。",
     "kana": "ゆっくりもういちどいってもらえますか。",
     "romaji": "yukkuri mou ichido itte moraemasu ka",
     "t": {
      "en": "Could you say it again slowly?",
      "ko": "천천히 다시 한 번 말해 주시겠어요?",
      "es": "¿Podría repetirlo despacio?",
      "zh": "可以慢慢再說一次嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-120",
   "level": "travel",
   "pattern": "〜はどこで降りればいいですか",
   "romaji": "~ wa doko de orireba ii desu ka",
   "slot": {
    "en": "[Place] はどこで降りればいいですか",
    "ko": "[장소] はどこで降りればいいですか",
    "es": "[Lugar] はどこで降りればいいですか",
    "zh": "[地點] はどこで降りればいいですか"
   },
   "meaning": {
    "en": "Where should I get off for ~?",
    "ko": "~은 어디서 내려야 하나요?",
    "es": "¿Dónde debo bajarme para ~?",
    "zh": "去～應該在哪裡下車？"
   },
   "note": {
    "en": "降りればいい = 'should get off'; perfect for buses and trains.",
    "ko": "降りればいい는 '내리면 되나요'. 버스·전철에 딱 좋아요.",
    "es": "降りればいい = 'debería bajarme'; perfecto para buses y trenes.",
    "zh": "降りればいい是「該在哪下車」；公車、電車都適用。"
   },
   "examples": [
    {
     "jp": "京都駅はどこで降りればいいですか。",
     "kana": "きょうとえきはどこでおりればいいですか。",
     "romaji": "Kyouto-eki wa doko de orireba ii desu ka",
     "t": {
      "en": "Where should I get off for Kyoto Station?",
      "ko": "교토역은 어디서 내려야 하나요?",
      "es": "¿Dónde debo bajarme para la estación de Kioto?",
      "zh": "去京都站應該在哪裡下車？"
     }
    },
    {
     "jp": "このホテルはどこで降りればいいですか。",
     "kana": "このほてるはどこでおりればいいですか。",
     "romaji": "kono hoteru wa doko de orireba ii desu ka",
     "t": {
      "en": "Where should I get off for this hotel?",
      "ko": "이 호텔은 어디서 내려야 하나요?",
      "es": "¿Dónde debo bajarme para este hotel?",
      "zh": "去這家飯店應該在哪裡下車？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-121",
   "level": "polite",
   "pattern": "〜てもいいでしょうか",
   "romaji": "~ te mo ii deshou ka",
   "slot": {
    "en": "[Verb て-form] もいいでしょうか",
    "ko": "[동사 て형] もいいでしょうか",
    "es": "[Verbo forma て] もいいでしょうか",
    "zh": "[動詞て形] もいいでしょうか"
   },
   "meaning": {
    "en": "May I ~? (very polite)",
    "ko": "~해도 괜찮을까요? (더 공손)",
    "es": "¿Tendría permiso para ~?",
    "zh": "請問可以～嗎？"
   },
   "note": {
    "en": "A politer version of 〜てもいいですか, common with strangers and staff.",
    "ko": "〜てもいいですか보다 공손해요. 낯선 사람·직원에게 자주 써요.",
    "es": "Versión más cortés de 〜てもいいですか; común con desconocidos y personal.",
    "zh": "比〜てもいいですか更客氣，對陌生人、店員常用。"
   },
   "examples": [
    {
     "jp": "写真を撮ってもいいでしょうか。",
     "kana": "しゃしんをとってもいいでしょうか。",
     "romaji": "shashin o totte mo ii deshou ka",
     "t": {
      "en": "May I take a photo?",
      "ko": "사진 찍어도 괜찮을까요?",
      "es": "¿Tendría permiso para hacer una foto?",
      "zh": "請問可以拍照嗎？"
     }
    },
    {
     "jp": "こちらに座ってもいいでしょうか。",
     "kana": "こちらにすわってもいいでしょうか。",
     "romaji": "kochira ni suwatte mo ii deshou ka",
     "t": {
      "en": "May I sit here?",
      "ko": "이쪽에 앉아도 괜찮을까요?",
      "es": "¿Podría sentarme aquí?",
      "zh": "請問我可以坐這裡嗎？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-122",
   "level": "polite",
   "pattern": "〜ていただけますか",
   "romaji": "~ te itadakemasu ka",
   "slot": {
    "en": "[Verb て-form] いただけますか",
    "ko": "[동사 て형] いただけますか",
    "es": "[Verbo forma て] いただけますか",
    "zh": "[動詞て形] いただけますか"
   },
   "meaning": {
    "en": "Could you please ~?",
    "ko": "~해 주실 수 있나요?",
    "es": "¿Podría ~?",
    "zh": "可以請您～嗎？"
   },
   "note": {
    "en": "もらえますか with いただく — the standard polite request.",
    "ko": "もらえますか를 いただく로 높인 정중한 부탁이에요.",
    "es": "もらえますか con いただく: la petición cortés estándar.",
    "zh": "把もらえますか換成いただく的標準禮貌請求。"
   },
   "examples": [
    {
     "jp": "少し待っていただけますか。",
     "kana": "すこしまっていただけますか。",
     "romaji": "sukoshi matte itadakemasu ka",
     "t": {
      "en": "Could you wait a moment?",
      "ko": "잠시만 기다려 주실 수 있나요?",
      "es": "¿Podría esperar un momento?",
      "zh": "可以稍等一下嗎？"
     }
    },
    {
     "jp": "もう一度説明していただけますか。",
     "kana": "もういちどせつめいしていただけますか。",
     "romaji": "mou ichido setsumei shite itadakemasu ka",
     "t": {
      "en": "Could you explain that again?",
      "ko": "다시 한 번 설명해 주실 수 있나요?",
      "es": "¿Podría explicarlo otra vez?",
      "zh": "可以再說明一次嗎？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-123",
   "level": "polite",
   "pattern": "〜ていただけないでしょうか",
   "romaji": "~ te itadakenai deshou ka",
   "slot": {
    "en": "[Verb て-form] いただけないでしょうか",
    "ko": "[동사 て형] いただけないでしょうか",
    "es": "[Verbo forma て] いただけないでしょうか",
    "zh": "[動詞て形] いただけないでしょうか"
   },
   "meaning": {
    "en": "Would it be possible for you to ~?",
    "ko": "혹시 ~해 주실 수 있을까요?",
    "es": "¿Sería posible que ~?",
    "zh": "不知能否麻煩您～？"
   },
   "note": {
    "en": "Softer and more tentative than 〜ていただけますか; great for requests you know are a bother.",
    "ko": "〜ていただけますか보다 더 조심스러워요. 폐 끼치는 부탁에 좋아요.",
    "es": "Más suave y tentativa que 〜ていただけますか; ideal si la molestia es grande.",
    "zh": "比〜ていただけますか更委婉，適合怕打擾對方的請求。"
   },
   "examples": [
    {
     "jp": "写真を撮っていただけないでしょうか。",
     "kana": "しゃしんをとっていただけないでしょうか。",
     "romaji": "shashin o totte itadakenai deshou ka",
     "t": {
      "en": "Would it be possible for you to take a photo?",
      "ko": "사진 좀 찍어 주실 수 있을까요?",
      "es": "¿Sería posible que nos hiciera una foto?",
      "zh": "不知能否麻煩您幫我們拍張照？"
     }
    },
    {
     "jp": "この住所を教えていただけないでしょうか。",
     "kana": "このじゅうしょをおしえていただけないでしょうか。",
     "romaji": "kono juusho o oshiete itadakenai deshou ka",
     "t": {
      "en": "Would you be able to tell me this address?",
      "ko": "이 주소를 알려 주실 수 있을까요?",
      "es": "¿Podría indicarme esta dirección?",
      "zh": "不知能否告訴我這個地址？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-124",
   "level": "polite",
   "pattern": "〜てくださいますか",
   "romaji": "~ te kudasaimasu ka",
   "slot": {
    "en": "[Verb て-form] くださいますか",
    "ko": "[동사 て형] くださいますか",
    "es": "[Verbo forma て] くださいますか",
    "zh": "[動詞て形] くださいますか"
   },
   "meaning": {
    "en": "Would you kindly ~?",
    "ko": "~해 주시겠어요?",
    "es": "¿Tendría la amabilidad de ~?",
    "zh": "可以請您～嗎？"
   },
   "note": {
    "en": "Politer than 〜てください; used when asking a favor.",
    "ko": "〜てください보다 공손해요. 부탁할 때 써요.",
    "es": "Más cortés que 〜てください; se usa para pedir un favor.",
    "zh": "比〜てください客氣，請人幫忙時用。"
   },
   "examples": [
    {
     "jp": "ここに署名してくださいますか。",
     "kana": "ここにしょめいしてくださいますか。",
     "romaji": "koko ni shomei shite kudasaimasu ka",
     "t": {
      "en": "Would you mind signing here?",
      "ko": "여기에 서명해 주시겠어요?",
      "es": "¿Tendría la amabilidad de firmar aquí?",
      "zh": "可以請您在這裡簽名嗎？"
     }
    },
    {
     "jp": "少し手伝ってくださいますか。",
     "kana": "すこしてつだってくださいますか。",
     "romaji": "sukoshi tetsudatte kudasaimasu ka",
     "t": {
      "en": "Would you kindly help me a little?",
      "ko": "조금만 도와주시겠어요?",
      "es": "¿Podría ayudarme un poco?",
      "zh": "可以幫我一下嗎？"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-125",
   "level": "polite",
   "pattern": "〜ていただければ幸いです",
   "romaji": "~ te itadakereba saiwai desu",
   "slot": {
    "en": "[Verb て-form] いただければ幸いです",
    "ko": "[동사 て형] いただければ幸いです",
    "es": "[Verbo forma て] いただければ幸いです",
    "zh": "[動詞て形] いただければ幸いです"
   },
   "meaning": {
    "en": "I would be grateful if you could ~",
    "ko": "~해 주시면 감사하겠습니다",
    "es": "Agradecería que pudiera ~",
    "zh": "若能～，不勝感激"
   },
   "note": {
    "en": "Formal request for emails and business; sounds very polite.",
    "ko": "이메일·업무용 격식 요청이에요. 아주 공손하게 들려요.",
    "es": "Petición formal para correos y negocios; suena muy cortés.",
    "zh": "商務和郵件用的正式請求，非常客氣。"
   },
   "examples": [
    {
     "jp": "ご返信いただければ幸いです。",
     "kana": "ごへんしんいただければさいわいです。",
     "romaji": "gohenshin itadakereba saiwai desu",
     "t": {
      "en": "I would be grateful for your reply.",
      "ko": "회신 주시면 감사하겠습니다.",
      "es": "Agradecería su respuesta.",
      "zh": "若能回覆，不勝感激。"
     }
    },
    {
     "jp": "確認していただければ幸いです。",
     "kana": "かくにんしていただければさいわいです。",
     "romaji": "kakunin shite itadakereba saiwai desu",
     "t": {
      "en": "I would appreciate it if you could check.",
      "ko": "확인해 주시면 감사하겠습니다.",
      "es": "Le agradecería que lo comprobara.",
      "zh": "若能確認，不勝感激。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-126",
   "level": "polite",
   "pattern": "〜ております",
   "romaji": "~ te orimasu",
   "slot": {
    "en": "[Verb て-form] おります",
    "ko": "[동사 て형] おります",
    "es": "[Verbo forma て] おります",
    "zh": "[動詞て形] おります"
   },
   "meaning": {
    "en": "is ~ing (humble)",
    "ko": "~하고 있습니다 (겸양)",
    "es": "está ~ando (humilde)",
    "zh": "正在～（謙讓語）"
   },
   "note": {
    "en": "Humble equivalent of 〜ています for business and announcements.",
    "ko": "〜ています의 겸양형이에요. 업무·안내 방송에 써요.",
    "es": "Equivalente humilde de 〜ています para negocios y anuncios.",
    "zh": "〜ています的謙讓版，用於商務和公告。"
   },
   "examples": [
    {
     "jp": "ただいま準備しております。",
     "kana": "ただいまじゅんびしております。",
     "romaji": "tadaima junbi shite orimasu",
     "t": {
      "en": "We are preparing now.",
      "ko": "지금 준비하고 있습니다.",
      "es": "Ahora estamos preparando todo.",
      "zh": "我們正在準備中。"
     }
    },
    {
     "jp": "部屋で待っております。",
     "kana": "へやでまっております。",
     "romaji": "heya de matte orimasu",
     "t": {
      "en": "I will be waiting in the room.",
      "ko": "방에서 기다리고 있겠습니다.",
      "es": "Le esperaré en la habitación.",
      "zh": "我在房間候著。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-127",
   "level": "polite",
   "pattern": "〜ておきます",
   "romaji": "~ te okimasu",
   "slot": {
    "en": "[Verb て-form] おきます",
    "ko": "[동사 て형] おきます",
    "es": "[Verbo forma て] おきます",
    "zh": "[動詞て形] おきます"
   },
   "meaning": {
    "en": "do ~ in advance / leave it ~ed",
    "ko": "미리 ~해 두다",
    "es": "hacer ~ de antemano / dejar ~ hecho",
    "zh": "先～好／～著備用"
   },
   "note": {
    "en": "Shows preparation for the future: 予約しておきます = I'll book it in advance.",
    "ko": "미래를 준비해요: 予約しておきます = 미리 예약해 둘게요.",
    "es": "Muestra preparación: 予約しておきます = lo reservo por adelantado.",
    "zh": "表示事先準備：予約しておきます＝先預約好。"
   },
   "examples": [
    {
     "jp": "先に予約しておきます。",
     "kana": "さきによやくしておきます。",
     "romaji": "saki ni yoyaku shite okimasu",
     "t": {
      "en": "I'll book it in advance.",
      "ko": "미리 예약해 둘게요.",
      "es": "Lo reservo por adelantado.",
      "zh": "我會先預約好。"
     }
    },
    {
     "jp": "お湯を沸かしておきます。",
     "kana": "おゆをわかしておきます。",
     "romaji": "oyu o wakashite okimasu",
     "t": {
      "en": "I'll boil some water in advance.",
      "ko": "물을 미리 끓여 둘게요.",
      "es": "Dejo hirviendo agua de antemano.",
      "zh": "我先燒好水。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-128",
   "level": "polite",
   "pattern": "〜てしまいます",
   "romaji": "~ te shimaimasu",
   "slot": {
    "en": "[Verb て-form] しまいます",
    "ko": "[동사 て형] しまいます",
    "es": "[Verbo forma て] しまいます",
    "zh": "[動詞て形] しまいます"
   },
   "meaning": {
    "en": "end up ~ing / do ~ completely",
    "ko": "~해 버리다 / 다 ~해 버리다",
    "es": "acabar ~ando / ~ar del todo",
    "zh": "～掉了／不小心～了"
   },
   "note": {
    "en": "Expresses regret or completion: 忘れてしまいました = I ended up forgetting.",
    "ko": "아쉬움·완료를 나타내요: 忘れてしまいました = 잊어버렸어요.",
    "es": "Expresa pesar o fin: 忘れてしまいました = terminé olvidándolo.",
    "zh": "表示後悔或完成：忘れてしまいました＝不小心忘了。"
   },
   "examples": [
    {
     "jp": "財布を忘れてしまいました。",
     "kana": "さいふをわすれてしまいました。",
     "romaji": "saifu o wasurete shimaimashita",
     "t": {
      "en": "I ended up forgetting my wallet.",
      "ko": "지갑을 잊어버렸어요.",
      "es": "Terminé olvidándome la cartera.",
      "zh": "我居然忘了帶錢包。"
     }
    },
    {
     "jp": "ケーキを全部食べてしまいました。",
     "kana": "けーきをぜんぶたべてしまいました。",
     "romaji": "keeki o zenbu tabete shimaimashita",
     "t": {
      "en": "I ended up eating the whole cake.",
      "ko": "케이크를 다 먹어 버렸어요.",
      "es": "Me comí todo el pastel.",
      "zh": "我把蛋糕全吃完了。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "pt-129",
   "level": "polite",
   "pattern": "〜てみます",
   "romaji": "~ te mimasu",
   "slot": {
    "en": "[Verb て-form] みます",
    "ko": "[동사 て형] みます",
    "es": "[Verbo forma て] みます",
    "zh": "[動詞て形] みます"
   },
   "meaning": {
    "en": "try ~ing",
    "ko": "~해 보다",
    "es": "intentar ~ / probar a ~",
    "zh": "試著～看看"
   },
   "note": {
    "en": "Suggests testing something to see how it goes.",
    "ko": "어떻게 되는지 시험 삼아 해 봐요.",
    "es": "Sugiere probar algo para ver qué pasa.",
    "zh": "表示試試看做做看。"
   },
   "examples": [
    {
     "jp": "日本語で話してみます。",
     "kana": "にほんごではなしてみます。",
     "romaji": "nihongo de hanashite mimasu",
     "t": {
      "en": "I'll try speaking in Japanese.",
      "ko": "일본어로 말해 볼게요.",
      "es": "Voy a intentar hablar en japonés.",
      "zh": "我試著用日文說說看。"
     }
    },
    {
     "jp": "この料理を食べてみます。",
     "kana": "このりょうりをたべてみます。",
     "romaji": "kono ryouri o tabete mimasu",
     "t": {
      "en": "I'll try this dish.",
      "ko": "이 음식을 먹어 볼게요.",
      "es": "Voy a probar este plato.",
      "zh": "我試吃這道菜。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-130",
   "level": "polite",
   "pattern": "〜てみたいです",
   "romaji": "~ te mitai desu",
   "slot": {
    "en": "[Verb て-form] みたいです",
    "ko": "[동사 て형] みたいです",
    "es": "[Verbo forma て] みたいです",
    "zh": "[동사 て형] みたいです"
   },
   "meaning": {
    "en": "I want to try ~ing",
    "ko": "~해 보고 싶어요",
    "es": "Quiero probar a ~",
    "zh": "我想試試～"
   },
   "note": {
    "en": "Combine 〜てみる with たい to express wanting to try.",
    "ko": "〜てみる에 たい를 붙여 '해 보고 싶다'를 나타내요.",
    "es": "Combina 〜てみる con たい para expresar querer probar.",
    "zh": "〜てみる加上たい，表示想試試看。"
   },
   "examples": [
    {
     "jp": "一度行ってみたいです。",
     "kana": "いちどいってみたいです。",
     "romaji": "ichido itte mitai desu",
     "t": {
      "en": "I want to try going there once.",
      "ko": "한번 가 보고 싶어요.",
      "es": "Quiero probar a ir una vez.",
      "zh": "我想去一次看看。"
     }
    },
    {
     "jp": "着物を着てみたいです。",
     "kana": "きものをきてみたいです。",
     "romaji": "kimono o kite mitai desu",
     "t": {
      "en": "I want to try wearing a kimono.",
      "ko": "기모노를 입어 보고 싶어요.",
      "es": "Quiero probar a ponerme un kimono.",
      "zh": "我想試穿和服。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-131",
   "level": "polite",
   "pattern": "〜なければなりません",
   "romaji": "~ nakereba narimasen",
   "slot": {
    "en": "[Verb ない-form stem] なければなりません",
    "ko": "[동사 ない형 어간] なければなりません",
    "es": "[Raíz ない] なければなりません",
    "zh": "[動詞ない形去掉ない] なければなりません"
   },
   "meaning": {
    "en": "must ~ / have to ~",
    "ko": "~해야 합니다",
    "es": "tengo que ~ / debo ~",
    "zh": "必須～"
   },
   "note": {
    "en": "Strong obligation; casual version 〜ないといけない.",
    "ko": "강한 의무예요. 반말은 〜ないといけない.",
    "es": "Obligación fuerte; en informal, 〜ないといけない.",
    "zh": "強烈義務；口語版是〜ないといけない。"
   },
   "examples": [
    {
     "jp": "薬を飲まなければなりません。",
     "kana": "くすりをのまなければなりません。",
     "romaji": "kusuri o nomanakereba narimasen",
     "t": {
      "en": "I must take my medicine.",
      "ko": "약을 먹어야 해요.",
      "es": "Tengo que tomar la medicina.",
      "zh": "我必須吃藥。"
     }
    },
    {
     "jp": "明日までに返さなければなりません。",
     "kana": "あしたまでにかえさなければなりません。",
     "romaji": "ashita made ni kaesanakereba narimasen",
     "t": {
      "en": "I have to return it by tomorrow.",
      "ko": "내일까지 돌려줘야 해요.",
      "es": "Tengo que devolverlo antes de mañana.",
      "zh": "明天之前必須歸還。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-132",
   "level": "polite",
   "pattern": "〜なくてもいいです",
   "romaji": "~ nakute mo ii desu",
   "slot": {
    "en": "[Verb ない-form stem] なくてもいいです",
    "ko": "[동사 ない형 어간] なくてもいいです",
    "es": "[Raíz ない] なくてもいいです",
    "zh": "[動詞ない形去掉ない] なくてもいいです"
   },
   "meaning": {
    "en": "don't have to ~",
    "ko": "~하지 않아도 돼요",
    "es": "no hace falta ~",
    "zh": "不用～也可以"
   },
   "note": {
    "en": "Gives permission not to do something: 来なくてもいいです = you don't have to come.",
    "ko": "안 해도 된다고 허락해요: 来なくてもいいです = 안 와도 돼요.",
    "es": "Da permiso para no hacer algo: 来なくてもいいです = no hace falta venir.",
    "zh": "允許不用做某事：来なくてもいいです＝不用來。"
   },
   "examples": [
    {
     "jp": "今日は来なくてもいいです。",
     "kana": "きょうはこなくてもいいです。",
     "romaji": "kyou wa konakute mo ii desu",
     "t": {
      "en": "You don't have to come today.",
      "ko": "오늘은 안 와도 돼요.",
      "es": "Hoy no hace falta venir.",
      "zh": "今天不用來。"
     }
    },
    {
     "jp": "靴を脱がなくてもいいです。",
     "kana": "くつをぬがなくてもいいです。",
     "romaji": "kutsu o nuganakute mo ii desu",
     "t": {
      "en": "You don't have to take off your shoes.",
      "ko": "신발 안 벗어도 돼요.",
      "es": "No hace falta quitarse los zapatos.",
      "zh": "不用脫鞋。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-133",
   "level": "polite",
   "pattern": "〜ないといけません",
   "romaji": "~ nai to ikemasen",
   "slot": {
    "en": "[Verb ない-form stem] といけません",
    "ko": "[동사 ない형 어간] といけません",
    "es": "[Raíz ない] といけません",
    "zh": "[動詞ない形去掉ない] といけません"
   },
   "meaning": {
    "en": "have to ~ / must ~",
    "ko": "~해야 해요",
    "es": "tengo que ~",
    "zh": "必須～／得～"
   },
   "note": {
    "en": "Everyday obligation: 行かないといけません = I have to go.",
    "ko": "일상적인 의무: 行かないといけません = 가야 해요.",
    "es": "Obligación cotidiana: 行かないといけません = tengo que ir.",
    "zh": "日常義務：行かないといけません＝得走了。"
   },
   "examples": [
    {
     "jp": "もう行かないといけません。",
     "kana": "もういかないといけません。",
     "romaji": "mou ikanai to ikemasen",
     "t": {
      "en": "I have to go now.",
      "ko": "이제 가야 해요.",
      "es": "Ya tengo que irme.",
      "zh": "我該走了。"
     }
    },
    {
     "jp": "傘を持っていかないといけません。",
     "kana": "かさをもっていかないといけません。",
     "romaji": "kasa o motte ikanai to ikemasen",
     "t": {
      "en": "I have to take an umbrella.",
      "ko": "우산을 챙겨 가야 해요.",
      "es": "Tengo que llevar paraguas.",
      "zh": "我得帶傘。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-134",
   "level": "polite",
   "pattern": "〜たことがあります",
   "romaji": "~ ta koto ga arimasu",
   "slot": {
    "en": "[Verb た-form] ことがあります",
    "ko": "[동사 た형] ことがあります",
    "es": "[Verbo forma た] ことがあります",
    "zh": "[動詞た形] ことがあります"
   },
   "meaning": {
    "en": "have ~ed before (experience)",
    "ko": "~한 적이 있어요",
    "es": "he ~ado alguna vez",
    "zh": "曾經～過"
   },
   "note": {
    "en": "Experience in your life; for a habit use 〜ことがあります with the dictionary form.",
    "ko": "인생 경험을 말해요. 습관은 사전형 + ことがあります.",
    "es": "Experiencia de vida; para hábitos se usa la forma diccionario + ことがあります.",
    "zh": "表示人生經驗；講習慣用原形＋ことがあります。"
   },
   "examples": [
    {
     "jp": "富士山に登ったことがあります。",
     "kana": "ふじさんにのぼったことがあります。",
     "romaji": "Fujisan ni nobotta koto ga arimasu",
     "t": {
      "en": "I have climbed Mount Fuji before.",
      "ko": "후지산에 올라간 적이 있어요.",
      "es": "He subido el monte Fuji alguna vez.",
      "zh": "我爬過富士山。"
     }
    },
    {
     "jp": "日本料理を作ったことがあります。",
     "kana": "にほんりょうりをつくったことがあります。",
     "romaji": "nihon ryouri o tsukutta koto ga arimasu",
     "t": {
      "en": "I have made Japanese food before.",
      "ko": "일본 요리를 만들어 본 적이 있어요.",
      "es": "He preparado cocina japonesa alguna vez.",
      "zh": "我做過日本料理。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-135",
   "level": "polite",
   "pattern": "〜たほうがいいです",
   "romaji": "~ ta hou ga ii desu",
   "slot": {
    "en": "[Verb た-form] ほうがいいです",
    "ko": "[동사 た형] ほうがいいです",
    "es": "[Verbo forma た] ほうがいいです",
    "zh": "[動詞た形] ほうがいいです"
   },
   "meaning": {
    "en": "it's better to ~",
    "ko": "~하는 게 좋아요",
    "es": "es mejor ~",
    "zh": "最好～"
   },
   "note": {
    "en": "Gives advice: 早く寝たほうがいいです = you'd better sleep early.",
    "ko": "조언할 때 써요: 早く寝たほうがいいです = 일찍 자는 게 좋아요.",
    "es": "Da consejos: 早く寝たほうがいいです = será mejor dormir temprano.",
    "zh": "給建議：早く寝たほうがいいです＝最好早點睡。"
   },
   "examples": [
    {
     "jp": "早く寝たほうがいいです。",
     "kana": "はやくねたほうがいいです。",
     "romaji": "hayaku neta hou ga ii desu",
     "t": {
      "en": "You'd better go to bed early.",
      "ko": "일찍 자는 게 좋아요.",
      "es": "Será mejor que te acuestes temprano.",
      "zh": "最好早點睡。"
     }
    },
    {
     "jp": "病院に行ったほうがいいです。",
     "kana": "びょういんにいったほうがいいです。",
     "romaji": "byouin ni itta hou ga ii desu",
     "t": {
      "en": "It's better to go to a hospital.",
      "ko": "병원에 가는 게 좋아요.",
      "es": "Es mejor que vayas al hospital.",
      "zh": "最好去醫院看看。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-136",
   "level": "polite",
   "pattern": "〜ないほうがいいです",
   "romaji": "~ nai hou ga ii desu",
   "slot": {
    "en": "[Verb ない-form] ほうがいいです",
    "ko": "[동사 ない형] ほうがいいです",
    "es": "[Verbo forma ない] ほうがいいです",
    "zh": "[動詞ない形] ほうがいいです"
   },
   "meaning": {
    "en": "it's better not to ~",
    "ko": "~하지 않는 게 좋아요",
    "es": "es mejor no ~",
    "zh": "最好不要～"
   },
   "note": {
    "en": "Advice against doing something.",
    "ko": "하지 말라고 조언해요.",
    "es": "Consejo para no hacer algo.",
    "zh": "勸人不要做某事。"
   },
   "examples": [
    {
     "jp": "お酒は飲まないほうがいいです。",
     "kana": "おさけはのまないほうがいいです。",
     "romaji": "osake wa nomanai hou ga ii desu",
     "t": {
      "en": "It's better not to drink alcohol.",
      "ko": "술은 안 마시는 게 좋아요.",
      "es": "Es mejor no beber alcohol.",
      "zh": "最好不要喝酒。"
     }
    },
    {
     "jp": "今夜は出かけないほうがいいです。",
     "kana": "こんやはでかけないほうがいいです。",
     "romaji": "kon'ya wa dekakenai hou ga ii desu",
     "t": {
      "en": "It's better not to go out tonight.",
      "ko": "오늘 밤엔 나가지 않는 게 좋아요.",
      "es": "Es mejor no salir esta noche.",
      "zh": "今晚最好不要出門。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-137",
   "level": "polite",
   "pattern": "〜つもりです",
   "romaji": "~ tsumori desu",
   "slot": {
    "en": "[Verb 辞書形 / ない-form] つもりです",
    "ko": "[동사 사전형/ない형] つもりです",
    "es": "[Verbo dicc. / forma ない] つもりです",
    "zh": "[動詞原形/ない形] つもりです"
   },
   "meaning": {
    "en": "I intend to ~ / plan to ~",
    "ko": "~할 생각이에요",
    "es": "pienso ~ / tengo la intención de ~",
    "zh": "打算～"
   },
   "note": {
    "en": "Shows your intention; negative: 行かないつもりです = I intend not to go.",
    "ko": "의도를 나타내요. 부정: 行かないつもりです = 안 갈 생각이에요.",
    "es": "Muestra tu intención; negativo: 行かないつもりです = pienso no ir.",
    "zh": "表示意圖；否定：行かないつもりです＝打算不去。"
   },
   "examples": [
    {
     "jp": "来年、日本へ行くつもりです。",
     "kana": "らいねん、にほんへいくつもりです。",
     "romaji": "rainen, nihon e iku tsumori desu",
     "t": {
      "en": "I intend to go to Japan next year.",
      "ko": "내년에 일본에 갈 생각이에요.",
      "es": "Pienso ir a Japón el próximo año.",
      "zh": "我打算明年去日本。"
     }
    },
    {
     "jp": "今日は家で休むつもりです。",
     "kana": "きょうはいえでやすむつもりです。",
     "romaji": "kyou wa ie de yasumu tsumori desu",
     "t": {
      "en": "I plan to rest at home today.",
      "ko": "오늘은 집에서 쉴 생각이에요.",
      "es": "Pienso descansar en casa hoy.",
      "zh": "今天打算在家休息。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-138",
   "level": "polite",
   "pattern": "〜予定です",
   "romaji": "~ yotei desu",
   "slot": {
    "en": "[Verb 辞書形 / Noun] の予定です",
    "ko": "[동사 사전형 / 명사] の予定です",
    "es": "[Verbo dicc. / Sustantivo] の予定です",
    "zh": "[動詞原形/名詞] の予定です"
   },
   "meaning": {
    "en": "is scheduled to ~ / plan is ~",
    "ko": "~할 예정이에요",
    "es": "está previsto ~",
    "zh": "預計～"
   },
   "note": {
    "en": "Objectively stated plan, often used for schedules and announcements.",
    "ko": "객관적인 일정·계획에 써요.",
    "es": "Plan objetivo; se usa para horarios y anuncios.",
    "zh": "客觀陳述計畫，常用於行程和公告。"
   },
   "examples": [
    {
     "jp": "明日、東京へ行く予定です。",
     "kana": "あした、とうきょうへいくよていです。",
     "romaji": "ashita, Toukyou e iku yotei desu",
     "t": {
      "en": "I'm scheduled to go to Tokyo tomorrow.",
      "ko": "내일 도쿄에 갈 예정이에요.",
      "es": "Tengo previsto ir a Tokio mañana.",
      "zh": "明天預計去東京。"
     }
    },
    {
     "jp": "会議は三時からの予定です。",
     "kana": "かいぎはさんじからのよていです。",
     "romaji": "kaigi wa sanji kara no yotei desu",
     "t": {
      "en": "The meeting is scheduled from three o'clock.",
      "ko": "회의는 3시부터 예정이에요.",
      "es": "La reunión está prevista desde las tres.",
      "zh": "會議預計三點開始。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-139",
   "level": "polite",
   "pattern": "〜かもしれません",
   "romaji": "~ kamo shiremasen",
   "slot": {
    "en": "[Plain form] かもしれません",
    "ko": "[보통형] かもしれません",
    "es": "[Forma llana] かもしれません",
    "zh": "[常體] かもしれません"
   },
   "meaning": {
    "en": "might ~ / may ~",
    "ko": "~할지도 몰라요",
    "es": "puede que ~",
    "zh": "也許會～"
   },
   "note": {
    "en": "Shows uncertainty less than 50%: 雨が降るかもしれません = it might rain.",
    "ko": "50% 미만의 불확실함: 雨が降るかもしれません = 비가 올지도 몰라요.",
    "es": "Incertidumbre menor del 50 %: 雨が降るかもしれません = puede que llueva.",
    "zh": "表示不到五成的可能：雨が降るかもしれません＝可能會下雨。"
   },
   "examples": [
    {
     "jp": "明日は雨が降るかもしれません。",
     "kana": "あしたはあめがふるかもしれません。",
     "romaji": "ashita wa ame ga furu kamo shiremasen",
     "t": {
      "en": "It might rain tomorrow.",
      "ko": "내일 비가 올지도 몰라요.",
      "es": "Puede que llueva mañana.",
      "zh": "明天可能會下雨。"
     }
    },
    {
     "jp": "少し高くつくかもしれません。",
     "kana": "すこしたかくつくかもしれません。",
     "romaji": "sukoshi takaku tsuku kamo shiremasen",
     "t": {
      "en": "It might cost a little more.",
      "ko": "조금 비쌀 수도 있어요.",
      "es": "Puede que cueste un poco más.",
      "zh": "可能會貴一點。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-140",
   "level": "polite",
   "pattern": "〜でしょう",
   "romaji": "~ deshou",
   "slot": {
    "en": "[Plain form] でしょう",
    "ko": "[보통형] でしょう",
    "es": "[Forma llana] でしょう",
    "zh": "[常體] でしょう"
   },
   "meaning": {
    "en": "probably ~ / right?",
    "ko": "~겠죠 / ~일 거예요",
    "es": "probablemente ~ / ¿verdad?",
    "zh": "大概～吧"
   },
   "note": {
    "en": "Shows probability or seeks agreement; rising intonation asks for confirmation.",
    "ko": "추측·동의 구하기예요. 올라가는 억양이면 확인 질문이 돼요.",
    "es": "Probabilidad o búsqueda de acuerdo; con entonación ascendente confirma.",
    "zh": "表示推測或徵求同意；語調上揚就是確認。"
   },
   "examples": [
    {
     "jp": "明日は晴れるでしょう。",
     "kana": "あしたははれるでしょう。",
     "romaji": "ashita wa hareru deshou",
     "t": {
      "en": "It will probably be sunny tomorrow.",
      "ko": "내일은 맑겠죠.",
      "es": "Probablemente mañana haga sol.",
      "zh": "明天大概會放晴。"
     }
    },
    {
     "jp": "それは高いでしょう。",
     "kana": "それはたかいでしょう。",
     "romaji": "sore wa takai deshou",
     "t": {
      "en": "That's expensive, right?",
      "ko": "그거 비싸겠죠?",
      "es": "¿Eso es caro, verdad?",
      "zh": "那很貴吧？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-141",
   "level": "polite",
   "pattern": "〜と思います",
   "romaji": "~ to omoimasu",
   "slot": {
    "en": "[Plain form] と思います",
    "ko": "[보통형] と思います",
    "es": "[Forma llana] と思います",
    "zh": "[常體] と思います"
   },
   "meaning": {
    "en": "I think that ~",
    "ko": "~라고 생각해요",
    "es": "Creo que ~",
    "zh": "我覺得～"
   },
   "note": {
    "en": "Softens statements; add と to the plain form of the verb.",
    "ko": "단정을 부드럽게 해요. 보통형에 と를 붙여요.",
    "es": "Suaviza las afirmaciones; añade と a la forma llana.",
    "zh": "讓語氣變柔和；常體後加と。"
   },
   "examples": [
    {
     "jp": "明日は晴れると思います。",
     "kana": "あしたははれるとおもいます。",
     "romaji": "ashita wa hareru to omoimasu",
     "t": {
      "en": "I think it will be sunny tomorrow.",
      "ko": "내일 맑을 것 같아요.",
      "es": "Creo que mañana hará sol.",
      "zh": "我覺得明天會放晴。"
     }
    },
    {
     "jp": "この店はいいと思います。",
     "kana": "このみせはいいとおもいます。",
     "romaji": "kono mise wa ii to omoimasu",
     "t": {
      "en": "I think this shop is good.",
      "ko": "이 가게 좋은 것 같아요.",
      "es": "Creo que esta tienda es buena.",
      "zh": "我覺得這家店不錯。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-142",
   "level": "polite",
   "pattern": "〜と言っていました",
   "romaji": "~ to itte imashita",
   "slot": {
    "en": "[Quote] と言っていました",
    "ko": "[인용] と言っていました",
    "es": "[Cita] と言っていました",
    "zh": "[引述] と言っていました"
   },
   "meaning": {
    "en": "said that ~",
    "ko": "~라고 했어요",
    "es": "dijo que ~",
    "zh": "說～"
   },
   "note": {
    "en": "Reports what someone said: 「明日来る」と言っていました.",
    "ko": "남이 한 말을 전해요: 「明日来る」と言っていました.",
    "es": "Reproduce lo que alguien dijo: «明日来る»と言っていました.",
    "zh": "轉述別人說的話：「明日来る」と言っていました。"
   },
   "examples": [
    {
     "jp": "彼は明日来ると言っていました。",
     "kana": "かれはあしたくると言っていました。",
     "romaji": "kare wa ashita kuru to itte imashita",
     "t": {
      "en": "He said he would come tomorrow.",
      "ko": "그는 내일 온다고 했어요.",
      "es": "Dijo que vendría mañana.",
      "zh": "他說明天會來。"
     }
    },
    {
     "jp": "先生はもう帰ったと言っていました。",
     "kana": "せんせいはもうかえったと言っていました。",
     "romaji": "sensei wa mou kaetta to itte imashita",
     "t": {
      "en": "The teacher said he had already gone home.",
      "ko": "선생님은 이미 집에 갔다고 했어요.",
      "es": "El profesor dijo que ya se había ido.",
      "zh": "老師說他已經回去了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-143",
   "level": "polite",
   "pattern": "〜そうです（伝聞）",
   "romaji": "~ sou desu (hearsay)",
   "slot": {
    "en": "[Plain form] そうです",
    "ko": "[보통형] そうです",
    "es": "[Forma llana] そうです",
    "zh": "[常體] そうです"
   },
   "meaning": {
    "en": "I heard that ~ / they say ~",
    "ko": "~라고 해요 (전해 들음)",
    "es": "Dicen que ~ / oí que ~",
    "zh": "聽說～"
   },
   "note": {
    "en": "Hearsay; with い-adjectives the plain form stays: 高いそうです.",
    "ko": "전해 들은 말이에요. い형용사는 그대로: 高いそうです.",
    "es": "Hearsay; con adj. い se mantiene: 高いそうです.",
    "zh": "轉述聽聞；い形容詞不變：高いそうです。"
   },
   "examples": [
    {
     "jp": "明日は雪が降るそうです。",
     "kana": "あしたはゆきがふるそうです。",
     "romaji": "ashita wa yuki ga furu sou desu",
     "t": {
      "en": "I hear it will snow tomorrow.",
      "ko": "내일 눈이 온대요.",
      "es": "Dicen que nevará mañana.",
      "zh": "聽說明天會下雪。"
     }
    },
    {
     "jp": "この店は人気があるそうです。",
     "kana": "このみせはにんきがあるそうです。",
     "romaji": "kono mise wa ninki ga aru sou desu",
     "t": {
      "en": "I heard this shop is popular.",
      "ko": "이 가게 인기 있대요.",
      "es": "Dicen que esta tienda es popular.",
      "zh": "聽說這家店很受歡迎。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-144",
   "level": "polite",
   "pattern": "〜そうです（様態）",
   "romaji": "~ sou desu (appearance)",
   "slot": {
    "en": "[Verb stem / Adj stem] そうです",
    "ko": "[동사/형용사 어간] そうです",
    "es": "[Raíz verbo/adj] そうです",
    "zh": "[動詞/形容詞語幹] そうです"
   },
   "meaning": {
    "en": "looks like ~ / seems ~",
    "ko": "~해 보여요",
    "es": "parece ~",
    "zh": "看起來～"
   },
   "note": {
    "en": "Looks like based on what you see; おいしそうです = looks delicious.",
    "ko": "눈으로 본 느낌: おいしそうです = 맛있어 보여요.",
    "es": "Basado en lo que ves: おいしそうです = parece delicioso.",
    "zh": "依所見判斷：おいしそうです＝看起來很好吃。"
   },
   "examples": [
    {
     "jp": "このケーキはおいしそうです。",
     "kana": "このけーきはおいしそうです。",
     "romaji": "kono keeki wa oishisou desu",
     "t": {
      "en": "This cake looks delicious.",
      "ko": "이 케이크 맛있어 보여요.",
      "es": "Este pastel parece delicioso.",
      "zh": "這個蛋糕看起來很好吃。"
     }
    },
    {
     "jp": "雨が降りそうです。",
     "kana": "あめがふりそうです。",
     "romaji": "ame ga furisou desu",
     "t": {
      "en": "It looks like it's going to rain.",
      "ko": "비가 올 것 같아요.",
      "es": "Parece que va a llover.",
      "zh": "看起來要下雨了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-145",
   "level": "polite",
   "pattern": "〜ようです",
   "romaji": "~ you desu",
   "slot": {
    "en": "[Plain form] ようです",
    "ko": "[보통형] ようです",
    "es": "[Forma llana] ようです",
    "zh": "[常體] ようです"
   },
   "meaning": {
    "en": "it seems that ~ / appears ~",
    "ko": "~인 것 같아요",
    "es": "parece que ~",
    "zh": "好像～"
   },
   "note": {
    "en": "Based on evidence; more formal than みたいです.",
    "ko": "근거를 바탕으로 해요. みたいです보다 격식 있어요.",
    "es": "Basado en indicios; más formal que みたいです.",
    "zh": "根據跡象判斷；比みたいです正式。"
   },
   "examples": [
    {
     "jp": "外は寒いようです。",
     "kana": "そとはさむいようです。",
     "romaji": "soto wa samui you desu",
     "t": {
      "en": "It seems cold outside.",
      "ko": "밖이 추운가 봐요.",
      "es": "Parece que hace frío fuera.",
      "zh": "外面好像很冷。"
     }
    },
    {
     "jp": "誰か来たようです。",
     "kana": "だれかきたようです。",
     "romaji": "dareka kita you desu",
     "t": {
      "en": "It seems someone has come.",
      "ko": "누군가 온 것 같아요.",
      "es": "Parece que ha venido alguien.",
      "zh": "好像有人來了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-146",
   "level": "polite",
   "pattern": "〜みたいです",
   "romaji": "~ mitai desu",
   "slot": {
    "en": "[Plain form / Noun] みたいです",
    "ko": "[보통형/명사] みたいです",
    "es": "[Forma llana/Sustantivo] みたいです",
    "zh": "[常體/名詞] みたいです"
   },
   "meaning": {
    "en": "seems like ~ / like ~",
    "ko": "~인 것 같아요 / ~같아요",
    "es": "parece ~ / como ~",
    "zh": "好像～／像～"
   },
   "note": {
    "en": "Casual spoken version of ようです; noun directly + みたいです.",
    "ko": "ようです의 회화체예요. 명사 뒤에 바로 みたいです.",
    "es": "Versión hablada de ようです; sustantivo + みたいです.",
    "zh": "ようです的口語版；名詞直接接みたいです。"
   },
   "examples": [
    {
     "jp": "風邪みたいです。",
     "kana": "かぜみたいです。",
     "romaji": "kaze mitai desu",
     "t": {
      "en": "It seems like a cold.",
      "ko": "감기인 것 같아요.",
      "es": "Parece un resfriado.",
      "zh": "好像是感冒。"
     }
    },
    {
     "jp": "夢みたいです。",
     "kana": "ゆめみたいです。",
     "romaji": "yume mitai desu",
     "t": {
      "en": "It's like a dream.",
      "ko": "꿈만 같아요.",
      "es": "Es como un sueño.",
      "zh": "像做夢一樣。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-147",
   "level": "polite",
   "pattern": "〜らしいです",
   "romaji": "~ rashii desu",
   "slot": {
    "en": "[Plain form / Noun] らしいです",
    "ko": "[보통형/명사] らしいです",
    "es": "[Forma llana/Sustantivo] らしいです",
    "zh": "[常體/名詞] らしいです"
   },
   "meaning": {
    "en": "apparently ~ / I hear ~",
    "ko": "~인가 봐요 (전해 들음)",
    "es": "al parecer ~",
    "zh": "聽說～／好像是～"
   },
   "note": {
    "en": "Based on rumors or hearsay; also 'typical of'.",
    "ko": "소문·전언을 바탕으로 해요. '~다운'이라는 뜻도 있어요.",
    "es": "Basado en rumores; también significa 'típico de'.",
    "zh": "根據傳聞；也有「像～的樣子」之意。"
   },
   "examples": [
    {
     "jp": "あの店は安いらしいです。",
     "kana": "あのみせはやすいらしいです。",
     "romaji": "ano mise wa yasui rashii desu",
     "t": {
      "en": "Apparently that shop is cheap.",
      "ko": "저 가게 싸다더라고요.",
      "es": "Al parecer esa tienda es barata.",
      "zh": "聽說那家店很便宜。"
     }
    },
    {
     "jp": "田中さんは来ないらしいです。",
     "kana": "たなかさんはこないらしいです。",
     "romaji": "Tanaka-san wa konai rashii desu",
     "t": {
      "en": "Apparently Tanaka-san isn't coming.",
      "ko": "다나카 씨는 안 온대요.",
      "es": "Al parecer Tanaka-san no viene.",
      "zh": "聽說田中先生不來了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-148",
   "level": "polite",
   "pattern": "〜べきです",
   "romaji": "~ beki desu",
   "slot": {
    "en": "[Verb 辞書形] べきです",
    "ko": "[동사 사전형] べきです",
    "es": "[Verbo dicc.] べきです",
    "zh": "[動詞原形] べきです"
   },
   "meaning": {
    "en": "should ~ / ought to ~",
    "ko": "~해야 해요",
    "es": "debería ~",
    "zh": "應該～"
   },
   "note": {
    "en": "Strong moral or logical obligation; するべきです (not しべき).",
    "ko": "도덕적·논리적 의무가 강해요. するべきです(しべき 아님).",
    "es": "Obligación moral o lógica fuerte; するべきです (no しべき).",
    "zh": "強烈的道德或邏輯義務；要說するべきです（不是しべき）。"
   },
   "examples": [
    {
     "jp": "もっと勉強するべきです。",
     "kana": "もっとべんきょうするべきです。",
     "romaji": "motto benkyou suru beki desu",
     "t": {
      "en": "You should study more.",
      "ko": "공부를 더 해야 해요.",
      "es": "Deberías estudiar más.",
      "zh": "應該多念書。"
     }
    },
    {
     "jp": "約束は守るべきです。",
     "kana": "やくそくはまもるべきです。",
     "romaji": "yakusoku wa mamoru beki desu",
     "t": {
      "en": "You should keep promises.",
      "ko": "약속은 지켜야 해요.",
      "es": "Se deben cumplir las promesas.",
      "zh": "應該遵守約定。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-149",
   "level": "polite",
   "pattern": "〜のに",
   "romaji": "~ no ni",
   "slot": {
    "en": "[Plain form] のに",
    "ko": "[보통형] のに",
    "es": "[Forma llana] のに",
    "zh": "[常體] のに"
   },
   "meaning": {
    "en": "even though ~ / although ~",
    "ko": "~는데도",
    "es": "aunque ~",
    "zh": "明明～卻"
   },
   "note": {
    "en": "Shows surprise or frustration when the result differs from expectation.",
    "ko": "기대와 다른 결과라서 놀람·답답함을 나타내요.",
    "es": "Muestra sorpresa o frustración cuando el resultado no coincide.",
    "zh": "結果與預期不同時的驚訝、無奈。"
   },
   "examples": [
    {
     "jp": "雨が降っているのに、出かけました。",
     "kana": "あめがふっているのに、でかけました。",
     "romaji": "ame ga futte iru no ni, dekakemashita",
     "t": {
      "en": "Even though it was raining, I went out.",
      "ko": "비가 오는데도 나갔어요.",
      "es": "Aunque llovía, salí.",
      "zh": "明明在下雨，還是出門了。"
     }
    },
    {
     "jp": "薬を飲んだのに、まだ痛いです。",
     "kana": "くすりをのんだのに、まだいたいです。",
     "romaji": "kusuri o nonda no ni, mada itai desu",
     "t": {
      "en": "Even though I took medicine, it still hurts.",
      "ko": "약을 먹었는데도 아직 아파요.",
      "es": "Aunque tomé la medicina, todavía me duele.",
      "zh": "明明吃了藥，還是痛。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-150",
   "level": "polite",
   "pattern": "〜ので",
   "romaji": "~ node",
   "slot": {
    "en": "[Plain form] ので",
    "ko": "[보통형] ので",
    "es": "[Forma llana] ので",
    "zh": "[常體] ので"
   },
   "meaning": {
    "en": "because ~ (polite)",
    "ko": "~해서 / ~이기 때문에 (부드러움)",
    "es": "como ~ / porque ~",
    "zh": "因為～（委婉）"
   },
   "note": {
    "en": "Softer and more polite than から; nouns/な-adjectives add な: 静かなので.",
    "ko": "から보다 부드럽고 공손해요. 명사·な형용사는 な: 静かなので.",
    "es": "Más suave y cortés que から; sustantivos/adj. な añaden な: 静かなので.",
    "zh": "比から更柔和客氣；名詞、な形容詞加な：静かなので。"
   },
   "examples": [
    {
     "jp": "雨が降っているので、出かけません。",
     "kana": "あめがふっているので、でかけません。",
     "romaji": "ame ga futte iru node, dekakemasen",
     "t": {
      "en": "Because it's raining, I won't go out.",
      "ko": "비가 와서 안 나갈게요.",
      "es": "Como está lloviendo, no saldré.",
      "zh": "因為在下雨，不出門了。"
     }
    },
    {
     "jp": "用事があるので、早く帰ります。",
     "kana": "ようじがあるので、はやくかえります。",
     "romaji": "youji ga aru node, hayaku kaerimasu",
     "t": {
      "en": "I have something to do, so I'll go home early.",
      "ko": "볼일이 있어서 일찍 귀가해요.",
      "es": "Tengo un asunto, así que me iré pronto.",
      "zh": "有事所以早點回家。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-151",
   "level": "polite",
   "pattern": "〜けれども",
   "romaji": "~ keredomo",
   "slot": {
    "en": "[Plain form] けれども",
    "ko": "[보통형] けれども",
    "es": "[Forma llana] けれども",
    "zh": "[常體] けれども"
   },
   "meaning": {
    "en": "but ~ / although ~",
    "ko": "~지만",
    "es": "pero ~",
    "zh": "但是～"
   },
   "note": {
    "en": "Polite 'but'; けれど and けど are shorter, more casual versions.",
    "ko": "정중한 '하지만'. けれど·けど는 더 짧고 가벼워요.",
    "es": "'Pero' cortés; けれど y けど son más breves e informales.",
    "zh": "禮貌的「但是」；けれど、けど更短更口語。"
   },
   "examples": [
    {
     "jp": "行きたいけれども、時間がありません。",
     "kana": "いきたいけれども、じかんがありません。",
     "romaji": "ikitai keredomo, jikan ga arimasen",
     "t": {
      "en": "I want to go, but I have no time.",
      "ko": "가고 싶지만 시간이 없어요.",
      "es": "Quiero ir, pero no tengo tiempo.",
      "zh": "想去，可是沒時間。"
     }
    },
    {
     "jp": "高いけれども、買いました。",
     "kana": "たかいけれども、かいました。",
     "romaji": "takai keredomo, kaimashita",
     "t": {
      "en": "It was expensive, but I bought it.",
      "ko": "비쌌지만 샀어요.",
      "es": "Era caro, pero lo compré.",
      "zh": "雖然貴，還是買了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-152",
   "level": "polite",
   "pattern": "〜し、〜し",
   "romaji": "~ shi, ~ shi",
   "slot": {
    "en": "[Clause] し、[Clause] し",
    "ko": "[절] し、[절] し",
    "es": "[Cláusula] し、[Cláusula] し",
    "zh": "[子句] し、[子句] し"
   },
   "meaning": {
    "en": "and (listing reasons)",
    "ko": "~고, ~고 (이유 나열)",
    "es": "y (enumerando razones)",
    "zh": "又～又～（列舉理由）"
   },
   "note": {
    "en": "Lists reasons or traits: 安いし、おいしいし = it's cheap and tasty.",
    "ko": "이유·특징을 나열해요: 安いし、おいしいし = 싸고 맛있고.",
    "es": "Enumera razones: 安いし、おいしいし = es barato y rico.",
    "zh": "列舉理由或特點：安いし、おいしいし＝又便宜又好吃。"
   },
   "examples": [
    {
     "jp": "この店は安いし、おいしいし、よく行きます。",
     "kana": "このみせはやすいし、おいしいし、よくいきます。",
     "romaji": "kono mise wa yasui shi, oishii shi, yoku ikimasu",
     "t": {
      "en": "This shop is cheap and tasty, so I go often.",
      "ko": "이 가게는 싸고 맛있어서 자주 가요.",
      "es": "Esta tienda es barata y rica, así que voy a menudo.",
      "zh": "這家店又便宜又好吃，我常去。"
     }
    },
    {
     "jp": "今日は時間がないし、お金もないし、家にいます。",
     "kana": "きょうはじかんがないし、おかねもないし、いえにいます。",
     "romaji": "kyou wa jikan ga nai shi, okane mo nai shi, ie ni imasu",
     "t": {
      "en": "Today I have no time and no money, so I'll stay home.",
      "ko": "오늘은 시간도 없고 돈도 없어서 집에 있어요.",
      "es": "Hoy no tengo tiempo ni dinero, así que me quedo en casa.",
      "zh": "今天沒時間也沒錢，所以待在家。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-153",
   "level": "polite",
   "pattern": "〜たり〜たりします",
   "romaji": "~ tari ~ tari shimasu",
   "slot": {
    "en": "[Verb た-form] り [Verb た-form] りします",
    "ko": "[동사 た형] り [동사 た형] りします",
    "es": "[Verbo forma た] り [Verbo forma た] りします",
    "zh": "[動詞た形] り [動詞た形] りします"
   },
   "meaning": {
    "en": "do things like ~ and ~",
    "ko": "~하거나 ~하거나 해요",
    "es": "hacer cosas como ~ y ~",
    "zh": "又～又～／有時～有時～"
   },
   "note": {
    "en": "Lists representative actions, not an exhaustive order.",
    "ko": "대표적인 행동을 나열해요. 순서를 강조하진 않아요.",
    "es": "Enumera acciones representativas, no un orden exacto.",
    "zh": "列舉代表性動作，不強調順序。"
   },
   "examples": [
    {
     "jp": "休みの日は本を読んだり、散歩したりします。",
     "kana": "やすみのひはほんをよんだり、さんぽしたりします。",
     "romaji": "yasumi no hi wa hon o yondari, sanpo shitari shimasu",
     "t": {
      "en": "On days off I do things like read and take walks.",
      "ko": "쉬는 날엔 책을 읽거나 산책하거나 해요.",
      "es": "En mis días libres leo, paseo y cosas así.",
      "zh": "假日我會看看書、散散步。"
     }
    },
    {
     "jp": "夜は音楽を聞いたり、テレビを見たりします。",
     "kana": "よるはおんがくをきいたり、てれびをみたりします。",
     "romaji": "yoru wa ongaku o kiitari, terebi o mitari shimasu",
     "t": {
      "en": "In the evening I listen to music or watch TV.",
      "ko": "저녁엔 음악을 듣거나 TV를 보거나 해요.",
      "es": "Por la noche escucho música o veo la tele.",
      "zh": "晚上我會聽音樂或看電視。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-154",
   "level": "polite",
   "pattern": "〜ながら",
   "romaji": "~ nagara",
   "slot": {
    "en": "[Verb ます-stem] ながら",
    "ko": "[동사 ます어간] ながら",
    "es": "[Raíz del verbo] ながら",
    "zh": "[動詞ます形去掉ます] ながら"
   },
   "meaning": {
    "en": "while ~ing",
    "ko": "~하면서",
    "es": "mientras ~",
    "zh": "一邊～一邊"
   },
   "note": {
    "en": "The main action comes after: 音楽を聞きながら勉強します.",
    "ko": "주요 동작이 뒤에 와요: 音楽を聞きながら勉強します.",
    "es": "La acción principal va después: 音楽を聞きながら勉強します.",
    "zh": "主要動作在後：音楽を聞きながら勉強します。"
   },
   "examples": [
    {
     "jp": "音楽を聞きながら勉強します。",
     "kana": "おんがくをききながらべんきょうします。",
     "romaji": "ongaku o kiki nagara benkyou shimasu",
     "t": {
      "en": "I study while listening to music.",
      "ko": "음악을 들으면서 공부해요.",
      "es": "Estudio mientras escucho música.",
      "zh": "我一邊聽音樂一邊念書。"
     }
    },
    {
     "jp": "歩きながら話しましょう。",
     "kana": "あるきながらはなしましょう。",
     "romaji": "aruki nagara hanashimashou",
     "t": {
      "en": "Let's talk while we walk.",
      "ko": "걸으면서 얘기해요.",
      "es": "Hablemos mientras caminamos.",
      "zh": "邊走邊聊吧。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-155",
   "level": "polite",
   "pattern": "〜前に",
   "romaji": "~ mae ni",
   "slot": {
    "en": "[Verb 辞書形] 前に",
    "ko": "[동사 사전형] 前に",
    "es": "[Verbo dicc.] 前に",
    "zh": "[動詞原形] 前に"
   },
   "meaning": {
    "en": "before ~ing",
    "ko": "~하기 전에",
    "es": "antes de ~",
    "zh": "～之前"
   },
   "note": {
    "en": "Use the dictionary form before 前に: 寝る前に = before sleeping.",
    "ko": "前に 사전형을 써요: 寝る前に = 자기 전에.",
    "es": "Usa la forma diccionario antes de 前に: 寝る前に = antes de dormir.",
    "zh": "前に接原形：寝る前に＝睡前。"
   },
   "examples": [
    {
     "jp": "寝る前に歯を磨きます。",
     "kana": "ねるまえにはをみがきます。",
     "romaji": "neru mae ni ha o migakimasu",
     "t": {
      "en": "I brush my teeth before going to bed.",
      "ko": "자기 전에 이를 닦아요.",
      "es": "Me cepillo los dientes antes de dormir.",
      "zh": "睡前刷牙。"
     }
    },
    {
     "jp": "出かける前に連絡してください。",
     "kana": "でかけるまえにれんらくしてください。",
     "romaji": "dekakeru mae ni renraku shite kudasai",
     "t": {
      "en": "Please contact me before you go out.",
      "ko": "나가기 전에 연락해 주세요.",
      "es": "Contáctame antes de salir, por favor.",
      "zh": "出門前請聯絡我。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-156",
   "level": "polite",
   "pattern": "〜た後で",
   "romaji": "~ ta ato de",
   "slot": {
    "en": "[Verb た-form] 後で",
    "ko": "[동사 た형] 後で",
    "es": "[Verbo forma た] 後で",
    "zh": "[動詞た形] 後で"
   },
   "meaning": {
    "en": "after ~ing",
    "ko": "~한 후에",
    "es": "después de ~",
    "zh": "～之後"
   },
   "note": {
    "en": "After doing something; noun + の後で also works.",
    "ko": "~한 뒤에. 명사 + の後で도 돼요.",
    "es": "Después de hacer algo; sustantivo + の後で también sirve.",
    "zh": "做完某事之後；名詞＋の後で也可以。"
   },
   "examples": [
    {
     "jp": "ご飯を食べた後で、散歩します。",
     "kana": "ごはんをたべたあとで、さんぽします。",
     "romaji": "gohan o tabeta ato de, sanpo shimasu",
     "t": {
      "en": "After eating a meal, I take a walk.",
      "ko": "밥을 먹은 후에 산책해요.",
      "es": "Después de comer, paseo.",
      "zh": "吃完飯後散步。"
     }
    },
    {
     "jp": "授業が終わった後で、図書館に行きます。",
     "kana": "じゅぎょうがおわったあとで、としょかんにいきます。",
     "romaji": "jugyou ga owatta ato de, toshokan ni ikimasu",
     "t": {
      "en": "After class ends, I'll go to the library.",
      "ko": "수업이 끝난 후에 도서관에 가요.",
      "es": "Después de clase, iré a la biblioteca.",
      "zh": "下課後去圖書館。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-157",
   "level": "polite",
   "pattern": "〜てから",
   "romaji": "~ te kara",
   "slot": {
    "en": "[Verb て-form] から",
    "ko": "[동사 て형] から",
    "es": "[Verbo forma て] から",
    "zh": "[動詞て形] から"
   },
   "meaning": {
    "en": "after doing ~ / once ~",
    "ko": "~하고 나서",
    "es": "después de ~ / una vez ~",
    "zh": "～之後再"
   },
   "note": {
    "en": "Emphasises order: first do A, then B.",
    "ko": "순서를 강조해요: 먼저 A, 그다음 B.",
    "es": "Enfatiza el orden: primero A, luego B.",
    "zh": "強調順序：先 A 再 B。"
   },
   "examples": [
    {
     "jp": "手を洗ってから、ご飯を食べます。",
     "kana": "てをあらってから、ごはんをたべます。",
     "romaji": "te o aratte kara, gohan o tabemasu",
     "t": {
      "en": "I wash my hands before eating.",
      "ko": "손을 씻고 나서 밥을 먹어요.",
      "es": "Me lavo las manos antes de comer.",
      "zh": "洗完手再吃飯。"
     }
    },
    {
     "jp": "宿題をしてから、遊びます。",
     "kana": "しゅくだいをしてから、あそびます。",
     "romaji": "shukudai o shite kara, asobimasu",
     "t": {
      "en": "I'll play after doing my homework.",
      "ko": "숙제를 하고 나서 놀아요.",
      "es": "Jugaré después de hacer los deberes.",
      "zh": "寫完功課再玩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-158",
   "level": "polite",
   "pattern": "〜とき（に）",
   "romaji": "~ toki (ni)",
   "slot": {
    "en": "[Verb/Adj plain form] とき（に）",
    "ko": "[동사/형용사 보통형] とき（に）",
    "es": "[Verbo/Adj forma llana] とき（に）",
    "zh": "[動詞/形容詞常體] とき（に）"
   },
   "meaning": {
    "en": "when ~",
    "ko": "~할 때",
    "es": "cuando ~",
    "zh": "～的時候"
   },
   "note": {
    "en": "Present form for 'when' generally, past form for 'when it had happened'.",
    "ko": "일반적인 '때'는 현재형, 이미 일어난 '때'는 과거형.",
    "es": "Forma presente para 'cuando' general; pasada si ya ocurrió.",
    "zh": "一般「～的時候」用現在形，已發生則用過去形。"
   },
   "examples": [
    {
     "jp": "日本に行くとき、カメラを買いました。",
     "kana": "にほんにいくとき、かめらをかいました。",
     "romaji": "nihon ni iku toki, kamera o kaimashita",
     "t": {
      "en": "When I went to Japan, I bought a camera.",
      "ko": "일본에 갈 때 카메라를 샀어요.",
      "es": "Cuando fui a Japón, compré una cámara.",
      "zh": "去日本的時候買了相機。"
     }
    },
    {
     "jp": "時間があるとき、映画を見ます。",
     "kana": "じかんがあるとき、えいがをみます。",
     "romaji": "jikan ga aru toki, eiga o mimasu",
     "t": {
      "en": "When I have time, I watch movies.",
      "ko": "시간이 있을 때 영화를 봐요.",
      "es": "Cuando tengo tiempo, veo películas.",
      "zh": "有時間的時候看電影。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-159",
   "level": "polite",
   "pattern": "〜させてください",
   "romaji": "~ sasete kudasai",
   "slot": {
    "en": "[Verb 使役 stem] させてください",
    "ko": "[동사 사역 어간] させてください",
    "es": "[Raíz causativa] させてください",
    "zh": "[動詞使役形詞幹] させてください"
   },
   "meaning": {
    "en": "please let me ~",
    "ko": "~하게 해 주세요",
    "es": "permítame ~ / déjeme ~",
    "zh": "請讓我～"
   },
   "note": {
    "en": "Causative stem + させてください asks permission to do something.",
    "ko": "사역 어간 + させてください는 하게 해 달라고 허락을 구해요.",
    "es": "Raíz causativa + させてください pide permiso para hacer algo.",
    "zh": "使役詞幹＋させてください請求允許自己做某事。"
   },
   "examples": [
    {
     "jp": "私にやらせてください。",
     "kana": "わたしにやらせてください。",
     "romaji": "watashi ni yarasete kudasai",
     "t": {
      "en": "Please let me do it.",
      "ko": "제가 해 볼게요, 맡겨 주세요.",
      "es": "Déjeme hacerlo a mí, por favor.",
      "zh": "請讓我來做。"
     }
    },
    {
     "jp": "ここで写真を撮らせてください。",
     "kana": "ここでしゃしんをとらせてください。",
     "romaji": "koko de shashin o torasete kudasai",
     "t": {
      "en": "Please let me take a photo here.",
      "ko": "여기서 사진 찍게 해 주세요.",
      "es": "Permítame hacer una foto aquí.",
      "zh": "請讓我在此拍張照。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-160",
   "level": "polite",
   "pattern": "〜させてもらえますか",
   "romaji": "~ sasete moraemasu ka",
   "slot": {
    "en": "[Verb 使役 stem] させてもらえますか",
    "ko": "[동사 사역 어간] させてもらえますか",
    "es": "[Raíz causativa] させてもらえますか",
    "zh": "[動詞使役形詞幹] させてもらえますか"
   },
   "meaning": {
    "en": "may I be allowed to ~?",
    "ko": "~하게 해 주실 수 있나요?",
    "es": "¿me permite ~?",
    "zh": "可以讓我～嗎？"
   },
   "note": {
    "en": "Politer than させてください; asking permission to do something.",
    "ko": "させてください보다 공손해요. 허락을 구해요.",
    "es": "Más cortés que させてください; pide permiso.",
    "zh": "比させてください更客氣，請求允許。"
   },
   "examples": [
    {
     "jp": "ここに置かせてもらえますか。",
     "kana": "ここにおかせてもらえますか。",
     "romaji": "koko ni okasete moraemasu ka",
     "t": {
      "en": "May I leave it here?",
      "ko": "여기에 둬도 될까요?",
      "es": "¿Me permite dejarlo aquí?",
      "zh": "可以讓我放在這裡嗎？"
     }
    },
    {
     "jp": "少し考えさせてもらえますか。",
     "kana": "すこしかんがえさせてもらえますか。",
     "romaji": "sukoshi kangaesasete moraemasu ka",
     "t": {
      "en": "May I take a little time to think?",
      "ko": "조금 생각할 시간을 주시겠어요?",
      "es": "¿Me permite pensarlo un poco?",
      "zh": "可以讓我考慮一下嗎？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-161",
   "level": "polite",
   "pattern": "〜させていただきます",
   "romaji": "~ sasete itadakimasu",
   "slot": {
    "en": "[Verb 使役 stem] させていただきます",
    "ko": "[동사 사역 어간] させていただきます",
    "es": "[Raíz causativa] させていただきます",
    "zh": "[動詞使役形詞幹] させていただきます"
   },
   "meaning": {
    "en": "I will ~ (humble, with permission)",
    "ko": "~하겠습니다 (겸양)",
    "es": "permítame ~ / le ~ (humilde)",
    "zh": "我將～（謙讓）"
   },
   "note": {
    "en": "Business Japanese: shows you act with the other's goodwill.",
    "ko": "비즈니스 일본어예요. 상대 배려 속에 행동함을 나타내요.",
    "es": "Japonés de negocios: muestra que actúas con la venia del otro.",
    "zh": "商務日語，表示在對方善意下行動。"
   },
   "examples": [
    {
     "jp": "ご連絡させていただきます。",
     "kana": "ごれんらくさせていただきます。",
     "romaji": "gorenraku sasete itadakimasu",
     "t": {
      "en": "I will contact you.",
      "ko": "제가 연락드리겠습니다.",
      "es": "Me pondré en contacto con usted.",
      "zh": "我會與您聯絡。"
     }
    },
    {
     "jp": "説明させていただきます。",
     "kana": "せつめいさせていただきます。",
     "romaji": "setsumei sasete itadakimasu",
     "t": {
      "en": "Allow me to explain.",
      "ko": "제가 설명드리겠습니다.",
      "es": "Permítame explicarle.",
      "zh": "讓我為您說明。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-162",
   "level": "polite",
   "pattern": "〜ようにしています",
   "romaji": "~ you ni shite imasu",
   "slot": {
    "en": "[Verb 辞書形 / ない-form] ようにしています",
    "ko": "[동사 사전형/ない형] ようにしています",
    "es": "[Verbo dicc. / forma ない] ようにしています",
    "zh": "[動詞原形/ない形] ようにしています"
   },
   "meaning": {
    "en": "make a habit of ~ / try to ~",
    "ko": "~하도록 하고 있어요",
    "es": "procuro ~ / tengo por costumbre ~",
    "zh": "盡量～／養成～習慣"
   },
   "note": {
    "en": "Shows a continuing effort or habit, not a one-time action.",
    "ko": "지속적인 노력·습관을 나타내요.",
    "es": "Muestra un esfuerzo o hábito continuo.",
    "zh": "表示持續的努力或習慣。"
   },
   "examples": [
    {
     "jp": "毎日野菜を食べるようにしています。",
     "kana": "まいにちやさいをたべるようにしています。",
     "romaji": "mainichi yasai o taberu you ni shite imasu",
     "t": {
      "en": "I try to eat vegetables every day.",
      "ko": "매일 채소를 먹으려고 노력해요.",
      "es": "Procuro comer verduras todos los días.",
      "zh": "我盡量每天吃蔬菜。"
     }
    },
    {
     "jp": "朝早く起きるようにしています。",
     "kana": "あさはやくおきるようにしています。",
     "romaji": "asa hayaku okiru you ni shite imasu",
     "t": {
      "en": "I make a habit of getting up early.",
      "ko": "아침에 일찍 일어나도록 하고 있어요.",
      "es": "Procuro levantarme temprano.",
      "zh": "我盡量早起。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-163",
   "level": "polite",
   "pattern": "〜ようになります",
   "romaji": "~ you ni narimasu",
   "slot": {
    "en": "[Verb 辞書形 / ない-form] ようになります",
    "ko": "[동사 사전형/ない형] ようになります",
    "es": "[Verbo dicc. / forma ない] ようになります",
    "zh": "[動詞原形/ない形] ようになります"
   },
   "meaning": {
    "en": "come to ~ / become able to ~",
    "ko": "~하게 되다",
    "es": "llegar a ~ / poder ~",
    "zh": "變得會～／開始～"
   },
   "note": {
    "en": "Shows a change over time: 話せるようになりました = became able to speak.",
    "ko": "시간이 지나며 변하는 걸 나타내요: 話せるようになりました = 말할 수 있게 됐어요.",
    "es": "Muestra un cambio con el tiempo: 話せるようになりました = llegó a hablar.",
    "zh": "表示隨時間改變：話せるようになりました＝變得會說了。"
   },
   "examples": [
    {
     "jp": "日本語が話せるようになりました。",
     "kana": "にほんごがはなせるようになりました。",
     "romaji": "nihongo ga hanaseru you ni narimashita",
     "t": {
      "en": "I've become able to speak Japanese.",
      "ko": "일본어를 말할 수 있게 되었어요.",
      "es": "He llegado a hablar japonés.",
      "zh": "我變得會說日文了。"
     }
    },
    {
     "jp": "毎日運動するようになりました。",
     "kana": "まいにちうんどうするようになりました。",
     "romaji": "mainichi undou suru you ni narimashita",
     "t": {
      "en": "I've started exercising every day.",
      "ko": "매일 운동하게 되었어요.",
      "es": "He empezado a hacer ejercicio a diario.",
      "zh": "我開始每天運動了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-164",
   "level": "polite",
   "pattern": "〜ようにしてください",
   "romaji": "~ you ni shite kudasai",
   "slot": {
    "en": "[Verb 辞書形 / ない-form] ようにしてください",
    "ko": "[동사 사전형/ない형] ようにしてください",
    "es": "[Verbo dicc. / forma ない] ようにしてください",
    "zh": "[動詞原形/ない形] ようにしてください"
   },
   "meaning": {
    "en": "please make sure to ~",
    "ko": "~하도록 해 주세요",
    "es": "asegúrese de ~",
    "zh": "請記得～／請注意～"
   },
   "note": {
    "en": "Polite instruction about a habit or rule; softer than 〜てください.",
    "ko": "습관·규칙을 정중히 지시해요. 〜てください보다 부드러워요.",
    "es": "Instrucción cortés sobre un hábito o regla; más suave que 〜てください.",
    "zh": "禮貌指示習慣或規則；比〜てください柔和。"
   },
   "examples": [
    {
     "jp": "忘れないようにしてください。",
     "kana": "わすれないようにしてください。",
     "romaji": "wasurenai you ni shite kudasai",
     "t": {
      "en": "Please make sure not to forget.",
      "ko": "잊지 않도록 해 주세요.",
      "es": "Por favor, asegúrese de no olvidarlo.",
      "zh": "請注意別忘了。"
     }
    },
    {
     "jp": "毎日薬を飲むようにしてください。",
     "kana": "まいにちくすりをのむようにしてください。",
     "romaji": "mainichi kusuri o nomu you ni shite kudasai",
     "t": {
      "en": "Please make sure to take your medicine every day.",
      "ko": "매일 약을 먹도록 해 주세요.",
      "es": "Asegúrese de tomar la medicina cada día.",
      "zh": "請每天記得吃藥。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-165",
   "level": "polite",
   "pattern": "〜ために",
   "romaji": "~ tame ni",
   "slot": {
    "en": "[Verb 辞書形 / Noun の] ために",
    "ko": "[동사 사전형/명사 の] ために",
    "es": "[Verbo dicc. / Sustantivo の] ために",
    "zh": "[動詞原形/名詞 の] ために"
   },
   "meaning": {
    "en": "in order to ~ / for the sake of ~",
    "ko": "~하기 위해 / ~을 위해",
    "es": "para ~ / por ~",
    "zh": "為了～"
   },
   "note": {
    "en": "Purpose or benefit: 旅行するために働きます.",
    "ko": "목적·이익: 旅行するために働きます.",
    "es": "Propósito o beneficio: 旅行するために働きます.",
    "zh": "目的或受益：旅行するために働きます。"
   },
   "examples": [
    {
     "jp": "旅行するためにお金をためています。",
     "kana": "りょこうするためにおかねをためています。",
     "romaji": "ryokou suru tame ni okane o tamete imasu",
     "t": {
      "en": "I'm saving money in order to travel.",
      "ko": "여행하기 위해 돈을 모으고 있어요.",
      "es": "Ahorro dinero para viajar.",
      "zh": "為了旅行在存錢。"
     }
    },
    {
     "jp": "家族のために料理を作ります。",
     "kana": "かぞくのためになりょうりをつくります。",
     "romaji": "kazoku no tame ni ryouri o tsukurimasu",
     "t": {
      "en": "I cook for my family.",
      "ko": "가족을 위해 요리를 만들어요.",
      "es": "Cocino para mi familia.",
      "zh": "為了家人做菜。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-166",
   "level": "polite",
   "pattern": "〜ように、",
   "romaji": "~ you ni,",
   "slot": {
    "en": "[Verb 辞書形 / ない-form] ように、[Main clause]",
    "ko": "[동사 사전형/ない형] ように、[주절]",
    "es": "[Verbo dicc. / forma ない] ように、[Oración principal]",
    "zh": "[動詞原形/ない形] ように、[主要子句]"
   },
   "meaning": {
    "en": "so that ~",
    "ko": "~하도록",
    "es": "para que ~",
    "zh": "為了能～"
   },
   "note": {
    "en": "Purpose with a non-volitional result: 忘れないように、メモします.",
    "ko": "의지와 무관한 결과를 위한 목적: 忘れないように、メモします.",
    "es": "Propósito con resultado no volitivo: 忘れないように、メモします.",
    "zh": "後接非意志結果的目的：忘れないように、メモします。"
   },
   "examples": [
    {
     "jp": "忘れないように、メモします。",
     "kana": "わすれないように、めもします。",
     "romaji": "wasurenai you ni, memo shimasu",
     "t": {
      "en": "I'll write a note so I don't forget.",
      "ko": "잊지 않도록 메모할게요.",
      "es": "Tomo nota para no olvidarlo.",
      "zh": "為了不忘記，我記筆記。"
     }
    },
    {
     "jp": "よく聞こえるように、前の席に座りました。",
     "kana": "よくきこえるように、まえのせきにすわりました。",
     "romaji": "yoku kikoeru you ni, mae no seki ni suwarimashita",
     "t": {
      "en": "I sat in the front so I could hear well.",
      "ko": "잘 들리도록 앞자리에 앉았어요.",
      "es": "Me senté delante para oír bien.",
      "zh": "為了聽清楚，坐了前排。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-167",
   "level": "polite",
   "pattern": "〜ば",
   "romaji": "~ ba",
   "slot": {
    "en": "[Verb ば-form / Adj ければ]",
    "ko": "[동사 ば형 / 형용사 ければ]",
    "es": "[Verbo forma ば / Adj ければ]",
    "zh": "[動詞ば形 / 形容詞 ければ]"
   },
   "meaning": {
    "en": "if ~",
    "ko": "~하면",
    "es": "si ~",
    "zh": "如果～"
   },
   "note": {
    "en": "Conditional form: 行く → 行けば, 高い → 高ければ.",
    "ko": "가정형: 行く → 行けば, 高い → 高ければ.",
    "es": "Forma condicional: 行く → 行けば, 高い → 高ければ.",
    "zh": "假定形：行く → 行けば、高い → 高ければ。"
   },
   "examples": [
    {
     "jp": "お金があれば、旅行します。",
     "kana": "おかねがあれば、りょこうします。",
     "romaji": "okane ga areba, ryokou shimasu",
     "t": {
      "en": "If I have money, I'll travel.",
      "ko": "돈이 있으면 여행할게요.",
      "es": "Si tengo dinero, viajaré.",
      "zh": "有錢的話就去旅行。"
     }
    },
    {
     "jp": "安ければ、買います。",
     "kana": "やすければ、かいます。",
     "romaji": "yasukereba, kaimasu",
     "t": {
      "en": "If it's cheap, I'll buy it.",
      "ko": "싸면 살게요.",
      "es": "Si es barato, lo compro.",
      "zh": "便宜的話就買。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-168",
   "level": "polite",
   "pattern": "〜たら",
   "romaji": "~ tara",
   "slot": {
    "en": "[Verb た-form] ら",
    "ko": "[동사 た형] ら",
    "es": "[Verbo forma た] ら",
    "zh": "[動詞た形] ら"
   },
   "meaning": {
    "en": "if / when ~",
    "ko": "~하면 / ~했을 때",
    "es": "si ~ / cuando ~",
    "zh": "如果～／當～時"
   },
   "note": {
    "en": "The most common conditional; たら works for both 'if' and 'when'.",
    "ko": "가장 흔한 조건형. '만약'과 '~했을 때' 모두 돼요.",
    "es": "La condicional más común; たら sirve para 'si' y 'cuando'.",
    "zh": "最常見的條件形；「如果」和「當…」都能用。"
   },
   "examples": [
    {
     "jp": "時間があったら、連絡してください。",
     "kana": "じかんがあったら、れんらくしてください。",
     "romaji": "jikan ga attara, renraku shite kudasai",
     "t": {
      "en": "If you have time, please contact me.",
      "ko": "시간이 있으면 연락해 주세요.",
      "es": "Si tienes tiempo, contáctame.",
      "zh": "有時間的話請聯絡我。"
     }
    },
    {
     "jp": "雨が降ったら、行きません。",
     "kana": "あめがふったら、いきません。",
     "romaji": "ame ga futta ra, ikimasen",
     "t": {
      "en": "If it rains, I won't go.",
      "ko": "비가 오면 안 가요.",
      "es": "Si llueve, no voy.",
      "zh": "如果下雨就不去。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-169",
   "level": "polite",
   "pattern": "〜なら",
   "romaji": "~ nara",
   "slot": {
    "en": "[Noun] なら",
    "ko": "[명사] なら",
    "es": "[Sustantivo] なら",
    "zh": "[名詞] なら"
   },
   "meaning": {
    "en": "if it's the case that ~ / if you mean ~",
    "ko": "~라면",
    "es": "si es ~ / si se trata de ~",
    "zh": "如果是～的話"
   },
   "note": {
    "en": "Responds to what someone just said: 「京都なら…」.",
    "ko": "상대가 방금 한 말에 반응해요: 「京都なら…」.",
    "es": "Responde a lo que alguien acaba de decir: «京都なら…».",
    "zh": "回應對方剛說的話：「京都なら…」。"
   },
   "examples": [
    {
     "jp": "京都なら、桜がきれいです。",
     "kana": "きょうとなら、さくらがきれいです。",
     "romaji": "Kyouto nara, sakura ga kirei desu",
     "t": {
      "en": "In Kyoto, the cherry blossoms are beautiful.",
      "ko": "교토라면 벚꽃이 아름다워요.",
      "es": "Si es Kioto, los cerezos son preciosos.",
      "zh": "京都的話櫻花很美。"
     }
    },
    {
     "jp": "私なら大丈夫です。",
     "kana": "わたしならだいじょうぶです。",
     "romaji": "watashi nara daijoubu desu",
     "t": {
      "en": "If it's me, it's fine.",
      "ko": "저라면 괜찮아요.",
      "es": "Si soy yo, no hay problema.",
      "zh": "我的話沒問題。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-170",
   "level": "polite",
   "pattern": "〜ても",
   "romaji": "~ te mo",
   "slot": {
    "en": "[Verb て-form] も",
    "ko": "[동사 て형] も",
    "es": "[Verbo forma て] も",
    "zh": "[動詞て形] も"
   },
   "meaning": {
    "en": "even if ~",
    "ko": "~해도",
    "es": "aunque ~",
    "zh": "就算～也"
   },
   "note": {
    "en": "Follow with a negative result: 行っても、意味がありません.",
    "ko": "뒤에 부정 결과가 와요: 行っても、意味がありません.",
    "es": "Suele seguir un resultado negativo: 行っても、意味がありません.",
    "zh": "後面常接否定結果：行っても、意味がありません。"
   },
   "examples": [
    {
     "jp": "雨が降っても、行きます。",
     "kana": "あめがふっても、いきます。",
     "romaji": "ame ga futte mo, ikimasu",
     "t": {
      "en": "Even if it rains, I'll go.",
      "ko": "비가 와도 가요.",
      "es": "Aunque llueva, iré.",
      "zh": "就算下雨也去。"
     }
    },
    {
     "jp": "お金を払っても、見られません。",
     "kana": "おかねをはらっても、みられません。",
     "romaji": "okane o haratte mo, miraremasen",
     "t": {
      "en": "Even if you pay, you can't see it.",
      "ko": "돈을 내도 볼 수 없어요.",
      "es": "Aunque pagues, no se puede ver.",
      "zh": "就算付錢也看不到。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-171",
   "level": "polite",
   "pattern": "〜たばかりです",
   "romaji": "~ ta bakari desu",
   "slot": {
    "en": "[Verb た-form] ばかりです",
    "ko": "[동사 た형] ばかりです",
    "es": "[Verbo forma た] ばかりです",
    "zh": "[動詞た形] ばかりです"
   },
   "meaning": {
    "en": "just did ~",
    "ko": "방금 ~했어요",
    "es": "acabo de ~",
    "zh": "剛～"
   },
   "note": {
    "en": "Shows very recent completion: 来たばかりです = just arrived.",
    "ko": "아주 최근에 끝남: 来たばかりです = 막 왔어요.",
    "es": "Muestra finalización muy reciente: 来たばかりです = acabo de llegar.",
    "zh": "表示剛完成：来たばかりです＝剛到。"
   },
   "examples": [
    {
     "jp": "日本に来たばかりです。",
     "kana": "にほんにきたばかりです。",
     "romaji": "nihon ni kita bakari desu",
     "t": {
      "en": "I just arrived in Japan.",
      "ko": "일본에 막 왔어요.",
      "es": "Acabo de llegar a Japón.",
      "zh": "我剛到日本。"
     }
    },
    {
     "jp": "ご飯を食べたばかりです。",
     "kana": "ごはんをたべたばかりです。",
     "romaji": "gohan o tabeta bakari desu",
     "t": {
      "en": "I just ate.",
      "ko": "방금 밥을 먹었어요.",
      "es": "Acabo de comer.",
      "zh": "我剛吃完飯。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-172",
   "level": "polite",
   "pattern": "〜ところです",
   "romaji": "~ tokoro desu",
   "slot": {
    "en": "[Verb 辞書形] ところです · [て-form] いるところです · [た-form] ところです",
    "ko": "[동사 사전형] ところです · [て형] いるところです · [た형] ところです",
    "es": "[Verbo dicc.] ところです · [forma て] いるところです · [forma た] ところです",
    "zh": "[動詞原形] ところです · [て形] いるところです · [た形] ところです"
   },
   "meaning": {
    "en": "about to / in the middle of / just did ~",
    "ko": "막 ~하려는 참 / ~하는 중 / 막 ~한 참",
    "es": "a punto de / en pleno ~ / acabar de ~",
    "zh": "正要～／正在～／剛剛～"
   },
   "note": {
    "en": "Shows the exact stage of an action; very handy for timing.",
    "ko": "동작의 정확한 단계를 나타내요. 시점 표현에 유용해요.",
    "es": "Muestra la etapa exacta de una acción; muy útil para el momento.",
    "zh": "表示動作的確切階段，說明時機很好用。"
   },
   "examples": [
    {
     "jp": "今から出かけるところです。",
     "kana": "いまからでかけるところです。",
     "romaji": "ima kara dekakeru tokoro desu",
     "t": {
      "en": "I'm about to go out now.",
      "ko": "지금 막 나가려는 참이에요.",
      "es": "Estoy a punto de salir.",
      "zh": "我正要出門。"
     }
    },
    {
     "jp": "今、食べているところです。",
     "kana": "いま、たべているところです。",
     "romaji": "ima, tabete iru tokoro desu",
     "t": {
      "en": "I'm eating right now.",
      "ko": "지금 먹고 있는 중이에요.",
      "es": "Ahora mismo estoy comiendo.",
      "zh": "我正在吃。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-173",
   "level": "polite",
   "pattern": "〜はずです",
   "romaji": "~ hazu desu",
   "slot": {
    "en": "[Plain form] はずです",
    "ko": "[보통형] はずです",
    "es": "[Forma llana] はずです",
    "zh": "[常體] はずです"
   },
   "meaning": {
    "en": "should be ~ / is supposed to ~",
    "ko": "~일 거예요 / ~해야 해요",
    "es": "debería ser ~ / se supone que ~",
    "zh": "應該會～"
   },
   "note": {
    "en": "Logical expectation: 来るはずです = is supposed to come.",
    "ko": "논리적 예상: 来るはずです = 올 거예요.",
    "es": "Expectativa lógica: 来るはずです = se supone que viene.",
    "zh": "邏輯上的預期：来るはずです＝應該會來。"
   },
   "examples": [
    {
     "jp": "彼は来るはずです。",
     "kana": "かれはくるはずです。",
     "romaji": "kare wa kuru hazu desu",
     "t": {
      "en": "He should come.",
      "ko": "그는 올 거예요.",
      "es": "Él debería venir.",
      "zh": "他應該會來。"
     }
    },
    {
     "jp": "この店は安いはずです。",
     "kana": "このみせはやすいはずです。",
     "romaji": "kono mise wa yasui hazu desu",
     "t": {
      "en": "This shop should be cheap.",
      "ko": "이 가게는 싸야 해요.",
      "es": "Esta tienda debería ser barata.",
      "zh": "這家店應該很便宜。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-174",
   "level": "polite",
   "pattern": "〜わけではありません",
   "romaji": "~ wake dewa arimasen",
   "slot": {
    "en": "[Plain form] わけではありません",
    "ko": "[보통형] わけではありません",
    "es": "[Forma llana] わけではありません",
    "zh": "[常體] わけではありません"
   },
   "meaning": {
    "en": "it's not that ~",
    "ko": "~하는 건 아닙니다",
    "es": "no es que ~",
    "zh": "並不是～"
   },
   "note": {
    "en": "Denies a conclusion: 嫌いなわけではありません = it's not that I dislike it.",
    "ko": "결론을 부정해요: 嫌いなわけではありません = 싫어하는 건 아니에요.",
    "es": "Niega una conclusión: 嫌いなわけではありません = no es que no me guste.",
    "zh": "否定某個結論：嫌いなわけではありません＝並不是討厭。"
   },
   "examples": [
    {
     "jp": "嫌いなわけではありません。",
     "kana": "きらいなわけではありません。",
     "romaji": "kirai na wake dewa arimasen",
     "t": {
      "en": "It's not that I dislike it.",
      "ko": "싫어하는 건 아니에요.",
      "es": "No es que no me guste.",
      "zh": "並不是討厭。"
     }
    },
    {
     "jp": "全部悪いわけではありません。",
     "kana": "ぜんぶわるいわけではありません。",
     "romaji": "zenbu warui wake dewa arimasen",
     "t": {
      "en": "It's not that everything is bad.",
      "ko": "전부 나쁜 건 아니에요.",
      "es": "No es que todo sea malo.",
      "zh": "並不是全部都壞。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-175",
   "level": "polite",
   "pattern": "〜いたします",
   "romaji": "~ itashimasu",
   "slot": {
    "en": "[Noun] をいたします",
    "ko": "[명사] をいたします",
    "es": "[Sustantivo] をいたします",
    "zh": "[名詞] をいたします"
   },
   "meaning": {
    "en": "I will do ~ (humble)",
    "ko": "~하겠습니다 (겸양)",
    "es": "haré ~ (humilde)",
    "zh": "我來～（謙讓）"
   },
   "note": {
    "en": "Humble replacement for します in business: 連絡いたします.",
    "ko": "비즈니스에서 します의 겸양형: 連絡いたします.",
    "es": "Sustituto humilde de します en negocios: 連絡いたします.",
    "zh": "商務中します的謙讓版：連絡いたします。"
   },
   "examples": [
    {
     "jp": "私がご案内いたします。",
     "kana": "わたしがごあんないいたします。",
     "romaji": "watashi ga goannai itashimasu",
     "t": {
      "en": "I will guide you.",
      "ko": "제가 안내해 드리겠습니다.",
      "es": "Yo le guiaré.",
      "zh": "我來為您引導。"
     }
    },
    {
     "jp": "すぐに確認いたします。",
     "kana": "すぐにかくにんいたします。",
     "romaji": "sugu ni kakunin itashimasu",
     "t": {
      "en": "I will check right away.",
      "ko": "바로 확인하겠습니다.",
      "es": "Lo comprobaré enseguida.",
      "zh": "我馬上確認。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-176",
   "level": "polite",
   "pattern": "〜よろしければ",
   "romaji": "yoroshikereba",
   "slot": {
    "en": "よろしければ、[Sentence]",
    "ko": "よろしければ、[문장]",
    "es": "よろしければ、[Oración]",
    "zh": "よろしければ、[句子]"
   },
   "meaning": {
    "en": "if you don't mind / if it's okay",
    "ko": "괜찮으시면",
    "es": "si no le importa / si le parece bien",
    "zh": "如果方便的話"
   },
   "note": {
    "en": "A polite opener when offering something: よろしければ、どうぞ.",
    "ko": "무언가 권할 때의 공손한 도입어: よろしければ、どうぞ.",
    "es": "Apertura cortés al ofrecer algo: よろしければ、どうぞ.",
    "zh": "提供東西時的禮貌開場：よろしければ、どうぞ。"
   },
   "examples": [
    {
     "jp": "よろしければ、こちらをお使いください。",
     "kana": "よろしければ、こちらをおつかいください。",
     "romaji": "yoroshikereba, kochira o otsukai kudasai",
     "t": {
      "en": "If you'd like, please use this one.",
      "ko": "괜찮으시면 이쪽을 써 주세요.",
      "es": "Si no le importa, use este.",
      "zh": "如果方便，請用這個。"
     }
    },
    {
     "jp": "よろしければ、一緒にどうですか。",
     "kana": "よろしければ、いっしょにどうですか。",
     "romaji": "yoroshikereba, issho ni dou desu ka",
     "t": {
      "en": "If you'd like, how about joining us?",
      "ko": "괜찮으시면 함께하실래요?",
      "es": "Si quiere, ¿se apunta?",
      "zh": "如果方便，要不要一起？"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-177",
   "level": "polite",
   "pattern": "〜恐縮ですが",
   "romaji": "~ kyoushuku desu ga",
   "slot": {
    "en": "恐縮ですが、[Sentence]",
    "ko": "恐縮ですが、[문장]",
    "es": "恐縮ですが、[Oración]",
    "zh": "恐縮ですが、[句子]"
   },
   "meaning": {
    "en": "I'm sorry to trouble you, but ~",
    "ko": "죄송하지만 / 황송하지만",
    "es": "Disculpe la molestia, pero ~",
    "zh": "不好意思，～"
   },
   "note": {
    "en": "Polite opener for requests and apologies in business settings.",
    "ko": "업무에서 부탁·사과의 공손한 도입어예요.",
    "es": "Apertura cortés para peticiones y disculpas en negocios.",
    "zh": "商務請託、道歉時的禮貌開場。"
   },
   "examples": [
    {
     "jp": "恐縮ですが、少しお時間をいただけますか。",
     "kana": "きょうしゅくですが、すこしおじかんをいただけますか。",
     "romaji": "kyoushuku desu ga, sukoshi ojikan o itadakemasu ka",
     "t": {
      "en": "I'm sorry to trouble you, could you spare a moment?",
      "ko": "죄송하지만 잠시 시간을 주실 수 있나요?",
      "es": "Disculpe, ¿me daría un momento?",
      "zh": "不好意思，可以佔用您一點時間嗎？"
     }
    },
    {
     "jp": "恐縮ですが、確認お願いいたします。",
     "kana": "きょうしゅくですが、かくにんおねがいいたします。",
     "romaji": "kyoushuku desu ga, kakunin onegai itashimasu",
     "t": {
      "en": "Sorry to bother you, please confirm.",
      "ko": "죄송하지만 확인 부탁드립니다.",
      "es": "Disculpe, por favor confirme.",
      "zh": "不好意思，麻煩您確認。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-178",
   "level": "polite",
   "pattern": "〜のおかげで",
   "romaji": "~ no okage de",
   "slot": {
    "en": "[Noun] のおかげで",
    "ko": "[명사] のおかげで",
    "es": "[Sustantivo] のおかげで",
    "zh": "[名詞] のおかげで"
   },
   "meaning": {
    "en": "thanks to ~",
    "ko": "~ 덕분에",
    "es": "gracias a ~",
    "zh": "多虧～"
   },
   "note": {
    "en": "Gives credit to someone or something positive.",
    "ko": "좋은 결과의 공을 돌려요.",
    "es": "Atribuye el mérito a alguien o algo positivo.",
    "zh": "把好結果歸功於某人事物。"
   },
   "examples": [
    {
     "jp": "先生のおかげで、合格しました。",
     "kana": "せんせいのおかげで、ごうかくしました。",
     "romaji": "sensei no okage de, goukaku shimashita",
     "t": {
      "en": "Thanks to my teacher, I passed.",
      "ko": "선생님 덕분에 합격했어요.",
      "es": "Gracias al profesor, aprobé.",
      "zh": "多虧老師，我合格了。"
     }
    },
    {
     "jp": "皆さんのおかげで、成功しました。",
     "kana": "みなさんのおかげで、せいこうしました。",
     "romaji": "minasan no okage de, seikou shimashita",
     "t": {
      "en": "Thanks to everyone, it was a success.",
      "ko": "여러분 덕분에 성공했어요.",
      "es": "Gracias a todos, fue un éxito.",
      "zh": "多虧大家，成功了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-179",
   "level": "polite",
   "pattern": "〜しか〜ない",
   "romaji": "~ shika ~ nai",
   "slot": {
    "en": "[Noun] しか [Negative verb]",
    "ko": "[명사] しか [부정 동사]",
    "es": "[Sustantivo] しか [Verbo negativo]",
    "zh": "[名詞] しか [否定動詞]"
   },
   "meaning": {
    "en": "only ~ (nothing else)",
    "ko": "~밖에 없다",
    "es": "solo ~ (nada más)",
    "zh": "只有～"
   },
   "note": {
    "en": "Always with a negative verb: 一つしかない = there is only one.",
    "ko": "항상 부정 동사와: 一つしかない = 하나밖에 없다.",
    "es": "Siempre con verbo negativo: 一つしかない = solo hay uno.",
    "zh": "一定要接否定動詞：一つしかない＝只有一個。"
   },
   "examples": [
    {
     "jp": "お金が千円しかありません。",
     "kana": "おかねがせんえんしかありません。",
     "romaji": "okane ga sen'en shika arimasen",
     "t": {
      "en": "I only have 1,000 yen.",
      "ko": "돈이 1,000엔밖에 없어요.",
      "es": "Solo tengo 1.000 yenes.",
      "zh": "我只有一千日圓。"
     }
    },
    {
     "jp": "一つしか残っていません。",
     "kana": "ひとつしかのこっていません。",
     "romaji": "hitotsu shika nokotte imasen",
     "t": {
      "en": "Only one is left.",
      "ko": "하나밖에 남지 않았어요.",
      "es": "Solo queda uno.",
      "zh": "只剩一個了。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "pt-180",
   "level": "polite",
   "pattern": "〜ばかりです",
   "romaji": "~ bakari desu",
   "slot": {
    "en": "[Noun / Verb て-form] ばかりです",
    "ko": "[명사/동사 て형] ばかりです",
    "es": "[Sustantivo / Verbo forma て] ばかりです",
    "zh": "[名詞/動詞て形] ばかりです"
   },
   "meaning": {
    "en": "only ~ / nothing but ~",
    "ko": "~만 / ~뿐이에요",
    "es": "solo ~ / nada más que ~",
    "zh": "淨是～／全都是～"
   },
   "note": {
    "en": "Shows something happens all the time or only one thing.",
    "ko": "항상 그것뿐이거나 한 가지뿐임을 나타내요.",
    "es": "Indica que algo ocurre todo el tiempo o solo una cosa.",
    "zh": "表示總是如此或只有某一種。"
   },
   "examples": [
    {
     "jp": "肉ばかり食べています。",
     "kana": "にくばかりたべています。",
     "romaji": "niku bakari tabete imasu",
     "t": {
      "en": "I eat nothing but meat.",
      "ko": "고기만 먹고 있어요.",
      "es": "Como solo carne.",
      "zh": "淨吃肉。"
     }
    },
    {
     "jp": "この店は若い人ばかりです。",
     "kana": "このみせはわかいひとばかりです。",
     "romaji": "kono mise wa wakai hito bakari desu",
     "t": {
      "en": "This shop is full of young people.",
      "ko": "이 가게는 젊은 사람뿐이에요.",
      "es": "Esta tienda está llena solo de jóvenes.",
      "zh": "這家店全都是年輕人。"
     }
    }
   ],
   "tier": "pro"
  }
 ]
};
window.MALPOP_JP_PATTERNS_PACKS = window.MALPOP_JP_PATTERNS_PACKS || [];
