/* MalPop Japanese — 📚 Vocab · Essential Japanese Words (500 = 10 categories × 50).
   SAMPLE: first 5 words in every category (50) · PRO: the other 450.
   Modular: window.MALPOP_JP_VOCAB_PACKS is an array — append packs with the same item shape to scale to 1,000 / 2,000.
   Fields: id, cat, jp (kanji/kana), kana (reading), romaji, t{en,ko,es,zh}, ex{jp, kana, romaji, t{en,ko,es,zh}}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_JP_VOCAB = {
 "version": 1,
 "packId": "core-500",
 "counts": {
  "total": 500,
  "sample": 50,
  "pro": 450
 },
 "sampleRule": "first 5 words in every category are SAMPLE",
 "categories": [
  {
   "id": "food",
   "icon": "🍙",
   "tint": "sand",
   "name": {
    "en": "Food & Cafe",
    "ko": "음식·카페",
    "es": "Comida y cafetería",
    "zh": "美食・咖啡"
   },
   "desc": {
    "en": "Dishes, drinks and everything you order at the counter.",
    "ko": "음식·음료·카운터에서 주문하는 모든 것.",
    "es": "Platos, bebidas y todo lo que pides en el mostrador.",
    "zh": "餐點、飲料與櫃檯點餐必備。"
   }
  },
  {
   "id": "shop",
   "icon": "🛍️",
   "tint": "pink",
   "name": {
    "en": "Shopping & Money",
    "ko": "쇼핑·돈",
    "es": "Compras y dinero",
    "zh": "購物與金錢"
   },
   "desc": {
    "en": "Prices, paying, sizes and tax-free talk.",
    "ko": "가격·결제·사이즈·면세까지.",
    "es": "Precios, pagos, tallas y tax-free.",
    "zh": "價格、付款、尺寸與免稅。"
   }
  },
  {
   "id": "place",
   "icon": "🚉",
   "tint": "sky",
   "name": {
    "en": "Transport & Places",
    "ko": "교통·장소",
    "es": "Transporte y lugares",
    "zh": "交通與場所"
   },
   "desc": {
    "en": "Trains, streets, stations and where to go.",
    "ko": "전철·길·역·갈 곳을 묻는 말.",
    "es": "Trenes, calles, estaciones y cómo llegar.",
    "zh": "電車、街道、車站與問路。"
   }
  },
  {
   "id": "verb",
   "icon": "🏃",
   "tint": "coral",
   "name": {
    "en": "Daily Verbs",
    "ko": "일상 동사",
    "es": "Verbos del día a día",
    "zh": "日常動詞"
   },
   "desc": {
    "en": "50 essential verbs in dictionary form with natural phrases.",
    "ko": "사전형 50개 동사와 자연스러운 쓰임.",
    "es": "50 verbos esenciales en forma de diccionario con frases naturales.",
    "zh": "50 個基本動詞原形與自然搭配。"
   }
  },
  {
   "id": "adj",
   "icon": "😊",
   "tint": "gold",
   "name": {
    "en": "Adjectives & Feelings",
    "ko": "형용사·감정",
    "es": "Adjetivos y emociones",
    "zh": "形容詞與感受"
   },
   "desc": {
    "en": "How things look, feel, taste and make you feel.",
    "ko": "겉모습·느낌·맛·감정을 표현하는 말.",
    "es": "Cómo se ven, saben y te hacen sentir las cosas.",
    "zh": "形容外觀、口感與心情。"
   }
  },
  {
   "id": "time",
   "icon": "🕒",
   "tint": "mint",
   "name": {
    "en": "Time & Numbers",
    "ko": "시간·숫자",
    "es": "Tiempo y números",
    "zh": "時間與數字"
   },
   "desc": {
    "en": "Hours, days, dates, counters and yen.",
    "ko": "시각·요일·날짜·숫자·엔화.",
    "es": "Horas, días, fechas, números y yenes.",
    "zh": "時刻、星期、日期、數字與日圓。"
   }
  },
  {
   "id": "home",
   "icon": "🏨",
   "tint": "violet",
   "name": {
    "en": "Hotel & Home",
    "ko": "호텔·집",
    "es": "Hotel y hogar",
    "zh": "飯店與居家"
   },
   "desc": {
    "en": "Check-in, rooms and everything around the house.",
    "ko": "체크인·객실·집 안 살림.",
    "es": "Check-in, habitaciones y la vida en casa.",
    "zh": "入住、客房與居家用品。"
   }
  },
  {
   "id": "health",
   "icon": "🏥",
   "tint": "mint",
   "name": {
    "en": "Health & Safety",
    "ko": "건강·안전",
    "es": "Salud y seguridad",
    "zh": "健康與安全"
   },
   "desc": {
    "en": "Symptoms, pharmacy, emergencies and getting help.",
    "ko": "증상·약국·응급상황·도움 요청.",
    "es": "Síntomas, farmacia, emergencias y pedir ayuda.",
    "zh": "症狀、藥局、緊急狀況與求助。"
   }
  },
  {
   "id": "people",
   "icon": "👥",
   "tint": "coral",
   "name": {
    "en": "People & Social",
    "ko": "사람·관계",
    "es": "Personas y vida social",
    "zh": "人際與社交"
   },
   "desc": {
    "en": "Family, friends, work relationships and social words.",
    "ko": "가족·친구·직장 관계·인사말.",
    "es": "Familia, amigos, relaciones y palabras sociales.",
    "zh": "家人、朋友、人際關係與問候。"
   }
  },
  {
   "id": "work",
   "icon": "💼",
   "tint": "sky",
   "name": {
    "en": "Work & Digital",
    "ko": "업무·디지털",
    "es": "Trabajo y digital",
    "zh": "工作與數位"
   },
   "desc": {
    "en": "Office life, email, apps and online essentials.",
    "ko": "회사 생활·메일·앱·온라인 필수어.",
    "es": "Oficina, correo, apps y lo esencial en línea.",
    "zh": "職場、信件、應用程式與網路必備。"
   }
  }
 ],
 "items": [
  {
   "id": "vc-food-01",
   "cat": "food",
   "jp": "ご飯",
   "kana": "ごはん",
   "romaji": "gohan",
   "t": {
    "en": "rice; a meal",
    "ko": "밥",
    "es": "arroz; comida",
    "zh": "米飯；餐"
   },
   "ex": {
    "jp": "ご飯を食べる",
    "kana": "ごはんをたべる",
    "romaji": "gohan o taberu",
    "t": {
     "en": "to eat a meal",
     "ko": "밥을 먹다",
     "es": "comer arroz",
     "zh": "吃飯"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-02",
   "cat": "food",
   "jp": "水",
   "kana": "みず",
   "romaji": "mizu",
   "t": {
    "en": "water",
    "ko": "물",
    "es": "agua",
    "zh": "水"
   },
   "ex": {
    "jp": "水を飲む",
    "kana": "みずをのむ",
    "romaji": "mizu o nomu",
    "t": {
     "en": "to drink water",
     "ko": "물을 마시다",
     "es": "beber agua",
     "zh": "喝水"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-03",
   "cat": "food",
   "jp": "お茶",
   "kana": "おちゃ",
   "romaji": "ocha",
   "t": {
    "en": "tea",
    "ko": "차",
    "es": "té",
    "zh": "茶"
   },
   "ex": {
    "jp": "お茶を飲む",
    "kana": "おちゃをのむ",
    "romaji": "ocha o nomu",
    "t": {
     "en": "to drink tea",
     "ko": "차를 마시다",
     "es": "tomar té",
     "zh": "喝茶"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-04",
   "cat": "food",
   "jp": "コーヒー",
   "kana": "コーヒー",
   "romaji": "koohii",
   "t": {
    "en": "coffee",
    "ko": "커피",
    "es": "café",
    "zh": "咖啡"
   },
   "ex": {
    "jp": "コーヒーを頼む",
    "kana": "コーヒーをたのむ",
    "romaji": "koohii o tanomu",
    "t": {
     "en": "to order a coffee",
     "ko": "커피를 주문하다",
     "es": "pedir un café",
     "zh": "點咖啡"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-05",
   "cat": "food",
   "jp": "お酒",
   "kana": "おさけ",
   "romaji": "osake",
   "t": {
    "en": "alcohol; sake",
    "ko": "술",
    "es": "alcohol; sake",
    "zh": "酒；日本酒"
   },
   "ex": {
    "jp": "お酒に弱い",
    "kana": "おさけによわい",
    "romaji": "osake ni yowai",
    "t": {
     "en": "to have a low tolerance for alcohol",
     "ko": "술에 약하다",
     "es": "tener poca tolerancia al alcohol",
     "zh": "酒量小"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-food-06",
   "cat": "food",
   "jp": "ビール",
   "kana": "ビール",
   "romaji": "biiru",
   "t": {
    "en": "beer",
    "ko": "맥주",
    "es": "cerveza",
    "zh": "啤酒"
   },
   "ex": {
    "jp": "冷たいビール",
    "kana": "つめたいビール",
    "romaji": "tsumetai biiru",
    "t": {
     "en": "a cold beer",
     "ko": "차가운 맥주",
     "es": "una cerveza fría",
     "zh": "冰啤酒"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-07",
   "cat": "food",
   "jp": "パン",
   "kana": "パン",
   "romaji": "pan",
   "t": {
    "en": "bread",
    "ko": "빵",
    "es": "pan",
    "zh": "麵包"
   },
   "ex": {
    "jp": "パンを焼く",
    "kana": "パンをやく",
    "romaji": "pan o yaku",
    "t": {
     "en": "to toast bread",
     "ko": "빵을 굽다",
     "es": "tostar pan",
     "zh": "烤麵包"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-08",
   "cat": "food",
   "jp": "卵",
   "kana": "たまご",
   "romaji": "tamago",
   "t": {
    "en": "egg",
    "ko": "달걀",
    "es": "huevo",
    "zh": "蛋"
   },
   "ex": {
    "jp": "卵を割る",
    "kana": "たまごをわる",
    "romaji": "tamago o waru",
    "t": {
     "en": "to crack an egg",
     "ko": "달걀을 깨다",
     "es": "cascar un huevo",
     "zh": "打蛋"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-09",
   "cat": "food",
   "jp": "肉",
   "kana": "にく",
   "romaji": "niku",
   "t": {
    "en": "meat",
    "ko": "고기",
    "es": "carne",
    "zh": "肉"
   },
   "ex": {
    "jp": "肉を焼く",
    "kana": "にくをやく",
    "romaji": "niku o yaku",
    "t": {
     "en": "to grill meat",
     "ko": "고기를 굽다",
     "es": "asar carne",
     "zh": "烤肉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-10",
   "cat": "food",
   "jp": "魚",
   "kana": "さかな",
   "romaji": "sakana",
   "t": {
    "en": "fish",
    "ko": "생선",
    "es": "pescado",
    "zh": "魚"
   },
   "ex": {
    "jp": "魚を食べる",
    "kana": "さかなをたべる",
    "romaji": "sakana o taberu",
    "t": {
     "en": "to eat fish",
     "ko": "생선을 먹다",
     "es": "comer pescado",
     "zh": "吃魚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-11",
   "cat": "food",
   "jp": "野菜",
   "kana": "やさい",
   "romaji": "yasai",
   "t": {
    "en": "vegetables",
    "ko": "채소",
    "es": "verduras",
    "zh": "蔬菜"
   },
   "ex": {
    "jp": "野菜を切る",
    "kana": "やさいをきる",
    "romaji": "yasai o kiru",
    "t": {
     "en": "to cut vegetables",
     "ko": "채소를 썰다",
     "es": "cortar verduras",
     "zh": "切蔬菜"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-12",
   "cat": "food",
   "jp": "果物",
   "kana": "くだもの",
   "romaji": "kudamono",
   "t": {
    "en": "fruit",
    "ko": "과일",
    "es": "fruta",
    "zh": "水果"
   },
   "ex": {
    "jp": "果物を買う",
    "kana": "くだものをかう",
    "romaji": "kudamono o kau",
    "t": {
     "en": "to buy fruit",
     "ko": "과일을 사다",
     "es": "comprar fruta",
     "zh": "買水果"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-13",
   "cat": "food",
   "jp": "りんご",
   "kana": "りんご",
   "romaji": "ringo",
   "t": {
    "en": "apple",
    "ko": "사과",
    "es": "manzana",
    "zh": "蘋果"
   },
   "ex": {
    "jp": "りんごをむく",
    "kana": "りんごをむく",
    "romaji": "ringo o muku",
    "t": {
     "en": "to peel an apple",
     "ko": "사과 껍질을 벗기다",
     "es": "pelar una manzana",
     "zh": "削蘋果皮"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-14",
   "cat": "food",
   "jp": "みかん",
   "kana": "みかん",
   "romaji": "mikan",
   "t": {
    "en": "mandarin orange",
    "ko": "귤",
    "es": "mandarina",
    "zh": "橘子"
   },
   "ex": {
    "jp": "みかんを食べる",
    "kana": "みかんをたべる",
    "romaji": "mikan o taberu",
    "t": {
     "en": "to eat a mandarin",
     "ko": "귤을 먹다",
     "es": "comer una mandarina",
     "zh": "吃橘子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-15",
   "cat": "food",
   "jp": "牛乳",
   "kana": "ぎゅうにゅう",
   "romaji": "gyuunyuu",
   "t": {
    "en": "milk",
    "ko": "우유",
    "es": "leche",
    "zh": "牛奶"
   },
   "ex": {
    "jp": "牛乳を温める",
    "kana": "ぎゅうにゅうをあたためる",
    "romaji": "gyuunyuu o atatameru",
    "t": {
     "en": "to warm up milk",
     "ko": "우유를 데우다",
     "es": "calentar la leche",
     "zh": "溫牛奶"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-16",
   "cat": "food",
   "jp": "塩",
   "kana": "しお",
   "romaji": "shio",
   "t": {
    "en": "salt",
    "ko": "소금",
    "es": "sal",
    "zh": "鹽"
   },
   "ex": {
    "jp": "塩を足す",
    "kana": "しおをたす",
    "romaji": "shio o tasu",
    "t": {
     "en": "to add salt",
     "ko": "소금을 넣다",
     "es": "añadir sal",
     "zh": "加鹽"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-17",
   "cat": "food",
   "jp": "砂糖",
   "kana": "さとう",
   "romaji": "satou",
   "t": {
    "en": "sugar",
    "ko": "설탕",
    "es": "azúcar",
    "zh": "糖"
   },
   "ex": {
    "jp": "砂糖を控える",
    "kana": "さとうをひかえる",
    "romaji": "satou o hikaeru",
    "t": {
     "en": "to cut back on sugar",
     "ko": "설탕을 줄이다",
     "es": "reducir el azúcar",
     "zh": "少放糖"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-18",
   "cat": "food",
   "jp": "醤油",
   "kana": "しょうゆ",
   "romaji": "shouyu",
   "t": {
    "en": "soy sauce",
    "ko": "간장",
    "es": "salsa de soja",
    "zh": "醬油"
   },
   "ex": {
    "jp": "醤油をかける",
    "kana": "しょうゆをかける",
    "romaji": "shouyu o kakeru",
    "t": {
     "en": "to drizzle soy sauce",
     "ko": "간장을 뿌리다",
     "es": "echar salsa de soja",
     "zh": "淋醬油"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-19",
   "cat": "food",
   "jp": "スープ",
   "kana": "スープ",
   "romaji": "suupu",
   "t": {
    "en": "soup",
    "ko": "수프",
    "es": "sopa",
    "zh": "湯"
   },
   "ex": {
    "jp": "スープを飲む",
    "kana": "スープをのむ",
    "romaji": "suupu o nomu",
    "t": {
     "en": "to drink soup",
     "ko": "수프를 마시다",
     "es": "tomar sopa",
     "zh": "喝湯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-20",
   "cat": "food",
   "jp": "味噌汁",
   "kana": "みそしる",
   "romaji": "misoshiru",
   "t": {
    "en": "miso soup",
    "ko": "미소시루",
    "es": "sopa de miso",
    "zh": "味噌湯"
   },
   "ex": {
    "jp": "味噌汁を飲む",
    "kana": "みそしるをのむ",
    "romaji": "misoshiru o nomu",
    "t": {
     "en": "to have miso soup",
     "ko": "미소시루를 마시다",
     "es": "tomar sopa de miso",
     "zh": "喝味噌湯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-21",
   "cat": "food",
   "jp": "ラーメン",
   "kana": "ラーメン",
   "romaji": "raamen",
   "t": {
    "en": "ramen",
    "ko": "라멘",
    "es": "ramen",
    "zh": "拉麵"
   },
   "ex": {
    "jp": "ラーメンを頼む",
    "kana": "ラーメンをたのむ",
    "romaji": "raamen o tanomu",
    "t": {
     "en": "to order ramen",
     "ko": "라멘을 주문하다",
     "es": "pedir ramen",
     "zh": "點拉麵"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-22",
   "cat": "food",
   "jp": "寿司",
   "kana": "すし",
   "romaji": "sushi",
   "t": {
    "en": "sushi",
    "ko": "초밥",
    "es": "sushi",
    "zh": "壽司"
   },
   "ex": {
    "jp": "寿司を食べに行く",
    "kana": "すしをたべにいく",
    "romaji": "sushi o tabe ni iku",
    "t": {
     "en": "to go eat sushi",
     "ko": "초밥을 먹으러 가다",
     "es": "ir a comer sushi",
     "zh": "去吃壽司"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-23",
   "cat": "food",
   "jp": "天ぷら",
   "kana": "てんぷら",
   "romaji": "tenpura",
   "t": {
    "en": "tempura",
    "ko": "덴푸라",
    "es": "tempura",
    "zh": "天婦羅"
   },
   "ex": {
    "jp": "天ぷらを揚げる",
    "kana": "てんぷらをあげる",
    "romaji": "tenpura o ageru",
    "t": {
     "en": "to deep-fry tempura",
     "ko": "덴푸라를 튀기다",
     "es": "freír tempura",
     "zh": "炸天婦羅"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-24",
   "cat": "food",
   "jp": "カレー",
   "kana": "カレー",
   "romaji": "karee",
   "t": {
    "en": "curry",
    "ko": "카레",
    "es": "curry",
    "zh": "咖哩"
   },
   "ex": {
    "jp": "カレーを煮込む",
    "kana": "カレーをにこむ",
    "romaji": "karee o nikomu",
    "t": {
     "en": "to simmer curry",
     "ko": "카레를 끓이다",
     "es": "cocer el curry a fuego lento",
     "zh": "燉咖哩"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-25",
   "cat": "food",
   "jp": "定食",
   "kana": "ていしょく",
   "romaji": "teishoku",
   "t": {
    "en": "set meal",
    "ko": "정식",
    "es": "menú del día",
    "zh": "定食"
   },
   "ex": {
    "jp": "定食を頼む",
    "kana": "ていしょくをたのむ",
    "romaji": "teishoku o tanomu",
    "t": {
     "en": "to order a set meal",
     "ko": "정식을 주문하다",
     "es": "pedir un menú del día",
     "zh": "點定食"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-26",
   "cat": "food",
   "jp": "お弁当",
   "kana": "おべんとう",
   "romaji": "obentou",
   "t": {
    "en": "boxed lunch",
    "ko": "도시락",
    "es": "fiambrera",
    "zh": "便當"
   },
   "ex": {
    "jp": "お弁当を持っていく",
    "kana": "おべんとうをもっていく",
    "romaji": "obentou o motte iku",
    "t": {
     "en": "to bring a boxed lunch",
     "ko": "도시락을 가져가다",
     "es": "llevar una fiambrera",
     "zh": "帶便當"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-27",
   "cat": "food",
   "jp": "お菓子",
   "kana": "おかし",
   "romaji": "okashi",
   "t": {
    "en": "sweets; snacks",
    "ko": "과자",
    "es": "dulces; aperitivos",
    "zh": "點心"
   },
   "ex": {
    "jp": "お菓子を配る",
    "kana": "おかしをくばる",
    "romaji": "okashi o kubaru",
    "t": {
     "en": "to hand out snacks",
     "ko": "과자를 나눠 주다",
     "es": "repartir dulces",
     "zh": "分發點心"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-28",
   "cat": "food",
   "jp": "ケーキ",
   "kana": "ケーキ",
   "romaji": "keeki",
   "t": {
    "en": "cake",
    "ko": "케이크",
    "es": "pastel",
    "zh": "蛋糕"
   },
   "ex": {
    "jp": "ケーキを焼く",
    "kana": "ケーキをやく",
    "romaji": "keeki o yaku",
    "t": {
     "en": "to bake a cake",
     "ko": "케이크를 굽다",
     "es": "hornear un pastel",
     "zh": "烤蛋糕"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-29",
   "cat": "food",
   "jp": "アイスクリーム",
   "kana": "アイスクリーム",
   "romaji": "aisukuriimu",
   "t": {
    "en": "ice cream",
    "ko": "아이스크림",
    "es": "helado",
    "zh": "冰淇淋"
   },
   "ex": {
    "jp": "アイスクリームを選ぶ",
    "kana": "アイスクリームをえらぶ",
    "romaji": "aisukuriimu o erabu",
    "t": {
     "en": "to pick an ice cream",
     "ko": "아이스크림을 고르다",
     "es": "elegir un helado",
     "zh": "挑冰淇淋"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-30",
   "cat": "food",
   "jp": "メニュー",
   "kana": "メニュー",
   "romaji": "menyuu",
   "t": {
    "en": "menu",
    "ko": "메뉴",
    "es": "menú",
    "zh": "菜單"
   },
   "ex": {
    "jp": "メニューを見る",
    "kana": "メニューをみる",
    "romaji": "menyuu o miru",
    "t": {
     "en": "to look at the menu",
     "ko": "메뉴를 보다",
     "es": "mirar el menú",
     "zh": "看菜單"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-31",
   "cat": "food",
   "jp": "朝ご飯",
   "kana": "あさごはん",
   "romaji": "asagohan",
   "t": {
    "en": "breakfast",
    "ko": "아침",
    "es": "desayuno",
    "zh": "早餐"
   },
   "ex": {
    "jp": "朝ご飯を食べる",
    "kana": "あさごはんをたべる",
    "romaji": "asagohan o taberu",
    "t": {
     "en": "to eat breakfast",
     "ko": "아침을 먹다",
     "es": "desayunar",
     "zh": "吃早餐"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-32",
   "cat": "food",
   "jp": "昼ご飯",
   "kana": "ひるごはん",
   "romaji": "hirugohan",
   "t": {
    "en": "lunch",
    "ko": "점심",
    "es": "almuerzo",
    "zh": "午餐"
   },
   "ex": {
    "jp": "昼ご飯を済ませる",
    "kana": "ひるごはんをすませる",
    "romaji": "hirugohan o sumaseru",
    "t": {
     "en": "to grab lunch",
     "ko": "점심을 간단히 먹다",
     "es": "resolver el almuerzo",
     "zh": "解決午餐"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-33",
   "cat": "food",
   "jp": "晩ご飯",
   "kana": "ばんごはん",
   "romaji": "bangohan",
   "t": {
    "en": "dinner",
    "ko": "저녁",
    "es": "cena",
    "zh": "晚餐"
   },
   "ex": {
    "jp": "晩ご飯を作る",
    "kana": "ばんごはんをつくる",
    "romaji": "bangohan o tsukuru",
    "t": {
     "en": "to cook dinner",
     "ko": "저녁을 짓다",
     "es": "hacer la cena",
     "zh": "做晚餐"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-34",
   "cat": "food",
   "jp": "箸",
   "kana": "はし",
   "romaji": "hashi",
   "t": {
    "en": "chopsticks",
    "ko": "젓가락",
    "es": "palillos",
    "zh": "筷子"
   },
   "ex": {
    "jp": "箸で食べる",
    "kana": "はしでたべる",
    "romaji": "hashi de taberu",
    "t": {
     "en": "to eat with chopsticks",
     "ko": "젓가락으로 먹다",
     "es": "comer con palillos",
     "zh": "用筷子吃"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-35",
   "cat": "food",
   "jp": "スプーン",
   "kana": "スプーン",
   "romaji": "supuun",
   "t": {
    "en": "spoon",
    "ko": "숟가락",
    "es": "cuchara",
    "zh": "湯匙"
   },
   "ex": {
    "jp": "スプーンですくう",
    "kana": "スプーンですくう",
    "romaji": "supuun de sukuu",
    "t": {
     "en": "to scoop with a spoon",
     "ko": "숟가락으로 뜨다",
     "es": "recoger con una cuchara",
     "zh": "用湯匙舀"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-36",
   "cat": "food",
   "jp": "フォーク",
   "kana": "フォーク",
   "romaji": "fooku",
   "t": {
    "en": "fork",
    "ko": "포크",
    "es": "tenedor",
    "zh": "叉子"
   },
   "ex": {
    "jp": "フォークを使う",
    "kana": "フォークをつかう",
    "romaji": "fooku o tsukau",
    "t": {
     "en": "to use a fork",
     "ko": "포크를 쓰다",
     "es": "usar un tenedor",
     "zh": "用叉子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-37",
   "cat": "food",
   "jp": "コップ",
   "kana": "コップ",
   "romaji": "koppu",
   "t": {
    "en": "cup; glass",
    "ko": "컵",
    "es": "vaso",
    "zh": "杯子"
   },
   "ex": {
    "jp": "コップに注ぐ",
    "kana": "コップにつぐ",
    "romaji": "koppu ni tsugu",
    "t": {
     "en": "to pour into a glass",
     "ko": "컵에 따르다",
     "es": "verter en un vaso",
     "zh": "倒進杯子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-38",
   "cat": "food",
   "jp": "皿",
   "kana": "さら",
   "romaji": "sara",
   "t": {
    "en": "plate",
    "ko": "접시",
    "es": "plato",
    "zh": "盤子"
   },
   "ex": {
    "jp": "皿を洗う",
    "kana": "さらをあらう",
    "romaji": "sara o arau",
    "t": {
     "en": "to wash the dishes",
     "ko": "접시를 씻다",
     "es": "lavar los platos",
     "zh": "洗盤子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-39",
   "cat": "food",
   "jp": "お腹",
   "kana": "おなか",
   "romaji": "onaka",
   "t": {
    "en": "stomach; belly",
    "ko": "배",
    "es": "estómago; barriga",
    "zh": "肚子"
   },
   "ex": {
    "jp": "お腹がすく",
    "kana": "おなかがすく",
    "romaji": "onaka ga suku",
    "t": {
     "en": "to get hungry",
     "ko": "배가 고프다",
     "es": "dar hambre",
     "zh": "肚子餓"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-40",
   "cat": "food",
   "jp": "喉",
   "kana": "のど",
   "romaji": "nodo",
   "t": {
    "en": "throat",
    "ko": "목",
    "es": "garganta",
    "zh": "喉嚨"
   },
   "ex": {
    "jp": "喉が渇く",
    "kana": "のどがかわく",
    "romaji": "nodo ga kawaku",
    "t": {
     "en": "to get thirsty",
     "ko": "목이 마르다",
     "es": "tener sed",
     "zh": "口渴"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-41",
   "cat": "food",
   "jp": "席",
   "kana": "せき",
   "romaji": "seki",
   "t": {
    "en": "seat",
    "ko": "자리",
    "es": "asiento",
    "zh": "座位"
   },
   "ex": {
    "jp": "席に案内される",
    "kana": "せきにあんないされる",
    "romaji": "seki ni annai sareru",
    "t": {
     "en": "to be shown to a seat",
     "ko": "자리로 안내받다",
     "es": "que te lleven a tu asiento",
     "zh": "被帶到座位"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-42",
   "cat": "food",
   "jp": "おすすめ",
   "kana": "おすすめ",
   "romaji": "osusume",
   "t": {
    "en": "recommendation",
    "ko": "추천",
    "es": "recomendación",
    "zh": "推薦"
   },
   "ex": {
    "jp": "おすすめを聞く",
    "kana": "おすすめをきく",
    "romaji": "osusume o kiku",
    "t": {
     "en": "to ask for a recommendation",
     "ko": "추천 메뉴를 묻다",
     "es": "preguntar por la recomendación",
     "zh": "問推薦菜色"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-43",
   "cat": "food",
   "jp": "注文",
   "kana": "ちゅうもん",
   "romaji": "chuumon",
   "t": {
    "en": "order",
    "ko": "주문",
    "es": "pedido",
    "zh": "點餐"
   },
   "ex": {
    "jp": "注文を取る",
    "kana": "ちゅうもんをとる",
    "romaji": "chuumon o toru",
    "t": {
     "en": "to take an order",
     "ko": "주문을 받다",
     "es": "tomar la comanda",
     "zh": "點菜接單"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-44",
   "cat": "food",
   "jp": "お会計",
   "kana": "おかいけい",
   "romaji": "okaikei",
   "t": {
    "en": "the bill; checkout",
    "ko": "계산",
    "es": "la cuenta",
    "zh": "結帳"
   },
   "ex": {
    "jp": "お会計をお願いする",
    "kana": "おかいけいをおねがいする",
    "romaji": "okaikei o onegai suru",
    "t": {
     "en": "to ask for the check",
     "ko": "계산서를 부탁하다",
     "es": "pedir la cuenta",
     "zh": "請結帳"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-45",
   "cat": "food",
   "jp": "味",
   "kana": "あじ",
   "romaji": "aji",
   "t": {
    "en": "taste; flavor",
    "ko": "맛",
    "es": "sabor",
    "zh": "味道"
   },
   "ex": {
    "jp": "味を見る",
    "kana": "あじをみる",
    "romaji": "aji o miru",
    "t": {
     "en": "to taste the flavor",
     "ko": "간을 보다",
     "es": "probar el sabor",
     "zh": "試味道"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-46",
   "cat": "food",
   "jp": "料理",
   "kana": "りょうり",
   "romaji": "ryouri",
   "t": {
    "en": "cooking; dish",
    "ko": "요리",
    "es": "cocina; plato",
    "zh": "料理"
   },
   "ex": {
    "jp": "料理を作る",
    "kana": "りょうりをつくる",
    "romaji": "ryouri o tsukuru",
    "t": {
     "en": "to cook a dish",
     "ko": "요리를 만들다",
     "es": "preparar un plato",
     "zh": "做料理"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-47",
   "cat": "food",
   "jp": "飲み物",
   "kana": "のみもの",
   "romaji": "nomimono",
   "t": {
    "en": "drink; beverage",
    "ko": "음료",
    "es": "bebida",
    "zh": "飲料"
   },
   "ex": {
    "jp": "飲み物を選ぶ",
    "kana": "のみものをえらぶ",
    "romaji": "nomimono o erabu",
    "t": {
     "en": "to choose a drink",
     "ko": "마실 것을 고르다",
     "es": "elegir una bebida",
     "zh": "選飲料"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-48",
   "cat": "food",
   "jp": "食べ物",
   "kana": "たべもの",
   "romaji": "tabemono",
   "t": {
    "en": "food",
    "ko": "음식",
    "es": "comida",
    "zh": "食物"
   },
   "ex": {
    "jp": "食べ物を残す",
    "kana": "たべものをのこす",
    "romaji": "tabemono o nokosu",
    "t": {
     "en": "to leave food uneaten",
     "ko": "음식을 남기다",
     "es": "dejar comida",
     "zh": "剩飯菜"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-49",
   "cat": "food",
   "jp": "おかわり",
   "kana": "おかわり",
   "romaji": "okawari",
   "t": {
    "en": "another serving; refill",
    "ko": "곱빼기; 리필",
    "es": "otra porción; repetición",
    "zh": "再來一碗"
   },
   "ex": {
    "jp": "おかわりをする",
    "kana": "おかわりをする",
    "romaji": "okawari o suru",
    "t": {
     "en": "to get a second helping",
     "ko": "밥을 더 달라고 하다",
     "es": "repetir de plato",
     "zh": "再添一碗"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-food-50",
   "cat": "food",
   "jp": "テイクアウト",
   "kana": "テイクアウト",
   "romaji": "teikuauto",
   "t": {
    "en": "takeout",
    "ko": "포장",
    "es": "para llevar",
    "zh": "外帶"
   },
   "ex": {
    "jp": "テイクアウトする",
    "kana": "テイクアウトする",
    "romaji": "teikuauto suru",
    "t": {
     "en": "to order takeout",
     "ko": "포장하다",
     "es": "pedir para llevar",
     "zh": "外帶"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-01",
   "cat": "shop",
   "jp": "お金",
   "kana": "おかね",
   "romaji": "okane",
   "t": {
    "en": "money",
    "ko": "돈",
    "es": "dinero",
    "zh": "錢"
   },
   "ex": {
    "jp": "お金を払う",
    "kana": "おかねをはらう",
    "romaji": "okane o harau",
    "t": {
     "en": "to pay money",
     "ko": "돈을 내다",
     "es": "pagar dinero",
     "zh": "付錢"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-02",
   "cat": "shop",
   "jp": "店",
   "kana": "みせ",
   "romaji": "mise",
   "t": {
    "en": "shop; store",
    "ko": "가게",
    "es": "tienda",
    "zh": "店"
   },
   "ex": {
    "jp": "店を探す",
    "kana": "みせをさがす",
    "romaji": "mise o sagasu",
    "t": {
     "en": "to look for a shop",
     "ko": "가게를 찾다",
     "es": "buscar una tienda",
     "zh": "找商店"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-03",
   "cat": "shop",
   "jp": "値段",
   "kana": "ねだん",
   "romaji": "nedan",
   "t": {
    "en": "price",
    "ko": "가격",
    "es": "precio",
    "zh": "價格"
   },
   "ex": {
    "jp": "値段を聞く",
    "kana": "ねだんをきく",
    "romaji": "nedan o kiku",
    "t": {
     "en": "to ask the price",
     "ko": "가격을 묻다",
     "es": "preguntar el precio",
     "zh": "問價格"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-04",
   "cat": "shop",
   "jp": "高い",
   "kana": "たかい",
   "romaji": "takai",
   "t": {
    "en": "expensive; tall",
    "ko": "비싸다",
    "es": "caro; alto",
    "zh": "貴；高"
   },
   "ex": {
    "jp": "少し高い",
    "kana": "すこしたかい",
    "romaji": "sukoshi takai",
    "t": {
     "en": "a little expensive",
     "ko": "조금 비싸다",
     "es": "un poco caro",
     "zh": "有點貴"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-05",
   "cat": "shop",
   "jp": "安い",
   "kana": "やすい",
   "romaji": "yasui",
   "t": {
    "en": "cheap",
    "ko": "싸다",
    "es": "barato",
    "zh": "便宜"
   },
   "ex": {
    "jp": "安い店",
    "kana": "やすいみせ",
    "romaji": "yasui mise",
    "t": {
     "en": "a cheap shop",
     "ko": "싼 가게",
     "es": "una tienda barata",
     "zh": "便宜的店"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-shop-06",
   "cat": "shop",
   "jp": "現金",
   "kana": "げんきん",
   "romaji": "genkin",
   "t": {
    "en": "cash",
    "ko": "현금",
    "es": "efectivo",
    "zh": "現金"
   },
   "ex": {
    "jp": "現金で払う",
    "kana": "げんきんではらう",
    "romaji": "genkin de harau",
    "t": {
     "en": "to pay in cash",
     "ko": "현금으로 내다",
     "es": "pagar en efectivo",
     "zh": "付現金"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-07",
   "cat": "shop",
   "jp": "クレジットカード",
   "kana": "クレジットカード",
   "romaji": "kurejitto kaado",
   "t": {
    "en": "credit card",
    "ko": "신용카드",
    "es": "tarjeta de crédito",
    "zh": "信用卡"
   },
   "ex": {
    "jp": "カードを使う",
    "kana": "カードをつかう",
    "romaji": "kaado o tsukau",
    "t": {
     "en": "to use a card",
     "ko": "카드를 쓰다",
     "es": "usar la tarjeta",
     "zh": "刷卡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-08",
   "cat": "shop",
   "jp": "レシート",
   "kana": "レシート",
   "romaji": "reshiito",
   "t": {
    "en": "receipt",
    "ko": "영수증",
    "es": "recibo",
    "zh": "收據"
   },
   "ex": {
    "jp": "レシートをもらう",
    "kana": "レシートをもらう",
    "romaji": "reshiito o morau",
    "t": {
     "en": "to get a receipt",
     "ko": "영수증을 받다",
     "es": "recibir el recibo",
     "zh": "拿收據"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-09",
   "cat": "shop",
   "jp": "袋",
   "kana": "ふくろ",
   "romaji": "fukuro",
   "t": {
    "en": "bag",
    "ko": "봉투; 가방",
    "es": "bolsa",
    "zh": "袋子"
   },
   "ex": {
    "jp": "袋をもらう",
    "kana": "ふくろをもらう",
    "romaji": "fukuro o morau",
    "t": {
     "en": "to get a bag",
     "ko": "봉지를 받다",
     "es": "pedir una bolsa",
     "zh": "拿袋子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-10",
   "cat": "shop",
   "jp": "サイズ",
   "kana": "サイズ",
   "romaji": "saizu",
   "t": {
    "en": "size",
    "ko": "사이즈",
    "es": "talla; tamaño",
    "zh": "尺寸"
   },
   "ex": {
    "jp": "サイズを確かめる",
    "kana": "サイズをたしかめる",
    "romaji": "saizu o tashikameru",
    "t": {
     "en": "to check the size",
     "ko": "사이즈를 확인하다",
     "es": "confirmar la talla",
     "zh": "確認尺寸"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-11",
   "cat": "shop",
   "jp": "色",
   "kana": "いろ",
   "romaji": "iro",
   "t": {
    "en": "color",
    "ko": "색",
    "es": "color",
    "zh": "顏色"
   },
   "ex": {
    "jp": "色が好き",
    "kana": "いろがすき",
    "romaji": "iro ga suki",
    "t": {
     "en": "to like the color",
     "ko": "색이 마음에 들다",
     "es": "que guste el color",
     "zh": "喜歡顏色"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-12",
   "cat": "shop",
   "jp": "黒",
   "kana": "くろ",
   "romaji": "kuro",
   "t": {
    "en": "black",
    "ko": "검은색",
    "es": "negro",
    "zh": "黑色"
   },
   "ex": {
    "jp": "黒が好き",
    "kana": "くろがすき",
    "romaji": "kuro ga suki",
    "t": {
     "en": "to like black",
     "ko": "검은색이 좋다",
     "es": "que guste el negro",
     "zh": "喜歡黑色"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-13",
   "cat": "shop",
   "jp": "白",
   "kana": "しろ",
   "romaji": "shiro",
   "t": {
    "en": "white",
    "ko": "흰색",
    "es": "blanco",
    "zh": "白色"
   },
   "ex": {
    "jp": "白いシャツ",
    "kana": "しろいシャツ",
    "romaji": "shiroi shatsu",
    "t": {
     "en": "a white shirt",
     "ko": "흰 셔츠",
     "es": "una camisa blanca",
     "zh": "白襯衫"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-14",
   "cat": "shop",
   "jp": "赤",
   "kana": "あか",
   "romaji": "aka",
   "t": {
    "en": "red",
    "ko": "빨간색",
    "es": "rojo",
    "zh": "紅色"
   },
   "ex": {
    "jp": "赤いかばん",
    "kana": "あかいかばん",
    "romaji": "akai kaban",
    "t": {
     "en": "a red bag",
     "ko": "빨간 가방",
     "es": "un bolso rojo",
     "zh": "紅包包"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-15",
   "cat": "shop",
   "jp": "青",
   "kana": "あお",
   "romaji": "ao",
   "t": {
    "en": "blue",
    "ko": "파란색",
    "es": "azul",
    "zh": "藍色"
   },
   "ex": {
    "jp": "青い空",
    "kana": "あおいそら",
    "romaji": "aoi sora",
    "t": {
     "en": "a blue sky",
     "ko": "파란 하늘",
     "es": "un cielo azul",
     "zh": "藍天"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-16",
   "cat": "shop",
   "jp": "試着",
   "kana": "しちゃく",
   "romaji": "shichaku",
   "t": {
    "en": "trying on clothes",
    "ko": "가봉; 입어 보기",
    "es": "prueba de ropa",
    "zh": "試穿"
   },
   "ex": {
    "jp": "試着する",
    "kana": "しちゃくする",
    "romaji": "shichaku suru",
    "t": {
     "en": "to try on clothes",
     "ko": "입어 보다",
     "es": "probarse ropa",
     "zh": "試穿"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-17",
   "cat": "shop",
   "jp": "お釣り",
   "kana": "おつり",
   "romaji": "otsuri",
   "t": {
    "en": "change (money back)",
    "ko": "거스름돈",
    "es": "cambio",
    "zh": "找零"
   },
   "ex": {
    "jp": "お釣りを確認する",
    "kana": "おつりをかくにんする",
    "romaji": "otsuri o kakunin suru",
    "t": {
     "en": "to check the change",
     "ko": "거스름돈을 확인하다",
     "es": "comprobar el cambio",
     "zh": "確認找零"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-18",
   "cat": "shop",
   "jp": "割引",
   "kana": "わりびき",
   "romaji": "waribiki",
   "t": {
    "en": "discount",
    "ko": "할인",
    "es": "descuento",
    "zh": "折扣"
   },
   "ex": {
    "jp": "割引になる",
    "kana": "わりびきになる",
    "romaji": "waribiki ni naru",
    "t": {
     "en": "to get a discount",
     "ko": "할인되다",
     "es": "tener descuento",
     "zh": "打折"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-19",
   "cat": "shop",
   "jp": "免税",
   "kana": "めんぜい",
   "romaji": "menzei",
   "t": {
    "en": "tax-free",
    "ko": "면세",
    "es": "tax-free; libre de impuestos",
    "zh": "免稅"
   },
   "ex": {
    "jp": "免税の手続き",
    "kana": "めんぜいのてつづき",
    "romaji": "menzei no tetsuzuki",
    "t": {
     "en": "tax-free paperwork",
     "ko": "면세 수속",
     "es": "trámite de tax-free",
     "zh": "免稅手續"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-20",
   "cat": "shop",
   "jp": "消費税",
   "kana": "しょうひぜい",
   "romaji": "shouhizei",
   "t": {
    "en": "consumption tax",
    "ko": "소비세",
    "es": "impuesto al consumo",
    "zh": "消費稅"
   },
   "ex": {
    "jp": "消費税を含む",
    "kana": "しょうひぜいをふくむ",
    "romaji": "shouhizei o fukumu",
    "t": {
     "en": "to include consumption tax",
     "ko": "소비세가 포함되다",
     "es": "incluir el impuesto al consumo",
     "zh": "含消費稅"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-21",
   "cat": "shop",
   "jp": "支払い",
   "kana": "しはらい",
   "romaji": "shiharai",
   "t": {
    "en": "payment",
    "ko": "결제",
    "es": "pago",
    "zh": "付款"
   },
   "ex": {
    "jp": "支払いをする",
    "kana": "しはらいをする",
    "romaji": "shiharai o suru",
    "t": {
     "en": "to make a payment",
     "ko": "결제하다",
     "es": "hacer el pago",
     "zh": "付款"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-22",
   "cat": "shop",
   "jp": "売り切れ",
   "kana": "うりきれ",
   "romaji": "urikire",
   "t": {
    "en": "sold out",
    "ko": "품절",
    "es": "agotado",
    "zh": "售完"
   },
   "ex": {
    "jp": "売り切れになる",
    "kana": "うりきれになる",
    "romaji": "urikire ni naru",
    "t": {
     "en": "to sell out",
     "ko": "품절되다",
     "es": "agotarse",
     "zh": "賣完"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-23",
   "cat": "shop",
   "jp": "在庫",
   "kana": "ざいこ",
   "romaji": "zaiko",
   "t": {
    "en": "stock; inventory",
    "ko": "재고",
    "es": "existencias",
    "zh": "庫存"
   },
   "ex": {
    "jp": "在庫がある",
    "kana": "ざいこがある",
    "romaji": "zaiko ga aru",
    "t": {
     "en": "to be in stock",
     "ko": "재고가 있다",
     "es": "estar en existencia",
     "zh": "有庫存"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-24",
   "cat": "shop",
   "jp": "新商品",
   "kana": "しんしょうひん",
   "romaji": "shinshouhin",
   "t": {
    "en": "new product",
    "ko": "신상품",
    "es": "producto nuevo",
    "zh": "新商品"
   },
   "ex": {
    "jp": "新商品が出る",
    "kana": "しんしょうひんがでる",
    "romaji": "shinshouhin ga deru",
    "t": {
     "en": "a new product comes out",
     "ko": "신상품이 나오다",
     "es": "sale un producto nuevo",
     "zh": "推出新品"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-25",
   "cat": "shop",
   "jp": "セール",
   "kana": "セール",
   "romaji": "seeru",
   "t": {
    "en": "sale",
    "ko": "세일",
    "es": "rebajas",
    "zh": "特賣"
   },
   "ex": {
    "jp": "セールをやっている",
    "kana": "セールをやっている",
    "romaji": "seeru o yatte iru",
    "t": {
     "en": "to be holding a sale",
     "ko": "세일 중이다",
     "es": "estar de rebajas",
     "zh": "正在特賣"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-26",
   "cat": "shop",
   "jp": "半額",
   "kana": "はんがく",
   "romaji": "hangaku",
   "t": {
    "en": "half price",
    "ko": "반값",
    "es": "mitad de precio",
    "zh": "半價"
   },
   "ex": {
    "jp": "半額になる",
    "kana": "はんがくになる",
    "romaji": "hangaku ni naru",
    "t": {
     "en": "to be half price",
     "ko": "반값이 되다",
     "es": "quedar a mitad de precio",
     "zh": "半價"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-27",
   "cat": "shop",
   "jp": "ポイント",
   "kana": "ポイント",
   "romaji": "pointo",
   "t": {
    "en": "points; loyalty points",
    "ko": "포인트",
    "es": "puntos",
    "zh": "點數"
   },
   "ex": {
    "jp": "ポイントがたまる",
    "kana": "ポイントがたまる",
    "romaji": "pointo ga tamaru",
    "t": {
     "en": "to earn points",
     "ko": "포인트가 쌓이다",
     "es": "acumular puntos",
     "zh": "累積點數"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-28",
   "cat": "shop",
   "jp": "レジ",
   "kana": "レジ",
   "romaji": "reji",
   "t": {
    "en": "cash register; checkout",
    "ko": "계산대",
    "es": "caja; mostrador",
    "zh": "收銀台"
   },
   "ex": {
    "jp": "レジに並ぶ",
    "kana": "レジにならぶ",
    "romaji": "reji ni narabu",
    "t": {
     "en": "to line up at the register",
     "ko": "계산대에 줄 서다",
     "es": "hacer fila en la caja",
     "zh": "排隊結帳"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-29",
   "cat": "shop",
   "jp": "店員",
   "kana": "てんいん",
   "romaji": "ten'in",
   "t": {
    "en": "shop clerk",
    "ko": "점원",
    "es": "dependiente",
    "zh": "店員"
   },
   "ex": {
    "jp": "店員に聞く",
    "kana": "てんいんにきく",
    "romaji": "ten'in ni kiku",
    "t": {
     "en": "to ask a clerk",
     "ko": "점원에게 묻다",
     "es": "preguntar al dependiente",
     "zh": "問店員"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-30",
   "cat": "shop",
   "jp": "客",
   "kana": "きゃく",
   "romaji": "kyaku",
   "t": {
    "en": "customer",
    "ko": "손님",
    "es": "cliente",
    "zh": "客人"
   },
   "ex": {
    "jp": "客が来る",
    "kana": "きゃくがくる",
    "romaji": "kyaku ga kuru",
    "t": {
     "en": "a customer comes",
     "ko": "손님이 오다",
     "es": "llega un cliente",
     "zh": "客人來了"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-31",
   "cat": "shop",
   "jp": "商品",
   "kana": "しょうひん",
   "romaji": "shouhin",
   "t": {
    "en": "product; goods",
    "ko": "상품",
    "es": "producto",
    "zh": "商品"
   },
   "ex": {
    "jp": "商品を並べる",
    "kana": "しょうひんをならべる",
    "romaji": "shouhin o naraberu",
    "t": {
     "en": "to arrange products",
     "ko": "상품을 진열하다",
     "es": "colocar los productos",
     "zh": "陳列商品"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-32",
   "cat": "shop",
   "jp": "棚",
   "kana": "たな",
   "romaji": "tana",
   "t": {
    "en": "shelf",
    "ko": "선반",
    "es": "estante",
    "zh": "架子"
   },
   "ex": {
    "jp": "棚に置く",
    "kana": "たなにおく",
    "romaji": "tana ni oku",
    "t": {
     "en": "to put on the shelf",
     "ko": "선반에 두다",
     "es": "poner en el estante",
     "zh": "放在架上"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-33",
   "cat": "shop",
   "jp": "カゴ",
   "kana": "カゴ",
   "romaji": "kago",
   "t": {
    "en": "basket",
    "ko": "바구니",
    "es": "cesta",
    "zh": "籃子"
   },
   "ex": {
    "jp": "カゴに入れる",
    "kana": "カゴにいれる",
    "romaji": "kago ni ireru",
    "t": {
     "en": "to put in the basket",
     "ko": "바구니에 담다",
     "es": "poner en la cesta",
     "zh": "放進籃子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-34",
   "cat": "shop",
   "jp": "カート",
   "kana": "カート",
   "romaji": "kaato",
   "t": {
    "en": "shopping cart",
    "ko": "카트",
    "es": "carrito",
    "zh": "購物車"
   },
   "ex": {
    "jp": "カートを押す",
    "kana": "カートをおす",
    "romaji": "kaato o osu",
    "t": {
     "en": "to push a cart",
     "ko": "카트를 밀다",
     "es": "empujar el carrito",
     "zh": "推購物車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-35",
   "cat": "shop",
   "jp": "両替",
   "kana": "りょうがえ",
   "romaji": "ryougae",
   "t": {
    "en": "money exchange",
    "ko": "환전",
    "es": "cambio de moneda",
    "zh": "換錢"
   },
   "ex": {
    "jp": "両替する",
    "kana": "りょうがえする",
    "romaji": "ryougae suru",
    "t": {
     "en": "to exchange money",
     "ko": "환전하다",
     "es": "cambiar dinero",
     "zh": "換錢"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-36",
   "cat": "shop",
   "jp": "銀行",
   "kana": "ぎんこう",
   "romaji": "ginkou",
   "t": {
    "en": "bank",
    "ko": "은행",
    "es": "banco",
    "zh": "銀行"
   },
   "ex": {
    "jp": "銀行に行く",
    "kana": "ぎんこうにいく",
    "romaji": "ginkou ni iku",
    "t": {
     "en": "to go to the bank",
     "ko": "은행에 가다",
     "es": "ir al banco",
     "zh": "去銀行"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-37",
   "cat": "shop",
   "jp": "財布",
   "kana": "さいふ",
   "romaji": "saifu",
   "t": {
    "en": "wallet",
    "ko": "지갑",
    "es": "cartera",
    "zh": "錢包"
   },
   "ex": {
    "jp": "財布をなくす",
    "kana": "さいふをなくす",
    "romaji": "saifu o nakusu",
    "t": {
     "en": "to lose a wallet",
     "ko": "지갑을 잃어버리다",
     "es": "perder la cartera",
     "zh": "丟錢包"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-38",
   "cat": "shop",
   "jp": "小銭",
   "kana": "こぜに",
   "romaji": "kozeni",
   "t": {
    "en": "small change; coins",
    "ko": "동전; 잔돈",
    "es": "monedas; cambio",
    "zh": "零錢"
   },
   "ex": {
    "jp": "小銭を探す",
    "kana": "こぜにをさがす",
    "romaji": "kozeni o sagasu",
    "t": {
     "en": "to look for coins",
     "ko": "동전을 찾다",
     "es": "buscar monedas",
     "zh": "找零錢"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-39",
   "cat": "shop",
   "jp": "札",
   "kana": "さつ",
   "romaji": "satsu",
   "t": {
    "en": "bill; banknote",
    "ko": "지폐",
    "es": "billete",
    "zh": "鈔票"
   },
   "ex": {
    "jp": "一万円札",
    "kana": "いちまんえんさつ",
    "romaji": "ichiman en satsu",
    "t": {
     "en": "a ten-thousand-yen bill",
     "ko": "만 엔 지폐",
     "es": "un billete de diez mil yenes",
     "zh": "一萬日圓鈔票"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-40",
   "cat": "shop",
   "jp": "予算",
   "kana": "よさん",
   "romaji": "yosan",
   "t": {
    "en": "budget",
    "ko": "예산",
    "es": "presupuesto",
    "zh": "預算"
   },
   "ex": {
    "jp": "予算を決める",
    "kana": "よさんをきめる",
    "romaji": "yosan o kimeru",
    "t": {
     "en": "to set a budget",
     "ko": "예산을 정하다",
     "es": "fijar un presupuesto",
     "zh": "定預算"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-41",
   "cat": "shop",
   "jp": "領収書",
   "kana": "りょうしゅうしょ",
   "romaji": "ryoushuusho",
   "t": {
    "en": "official receipt",
    "ko": "영수증",
    "es": "factura; recibo oficial",
    "zh": "發票"
   },
   "ex": {
    "jp": "領収書をもらう",
    "kana": "りょうしゅうしょをもらう",
    "romaji": "ryoushuusho o morau",
    "t": {
     "en": "to get an official receipt",
     "ko": "영수증을 받다",
     "es": "pedir la factura",
     "zh": "拿發票"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-42",
   "cat": "shop",
   "jp": "返品",
   "kana": "へんぴん",
   "romaji": "henpin",
   "t": {
    "en": "return of goods",
    "ko": "반품",
    "es": "devolución",
    "zh": "退貨"
   },
   "ex": {
    "jp": "返品する",
    "kana": "へんぴんする",
    "romaji": "henpin suru",
    "t": {
     "en": "to return a purchase",
     "ko": "반품하다",
     "es": "devolver un artículo",
     "zh": "退貨"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-43",
   "cat": "shop",
   "jp": "交換",
   "kana": "こうかん",
   "romaji": "koukan",
   "t": {
    "en": "exchange; replacement",
    "ko": "교환",
    "es": "cambio; sustitución",
    "zh": "交換"
   },
   "ex": {
    "jp": "交換してもらう",
    "kana": "こうかんしてもらう",
    "romaji": "koukan shite morau",
    "t": {
     "en": "to get an exchange",
     "ko": "교환해 받다",
     "es": "que te hagan un cambio",
     "zh": "換貨"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-44",
   "cat": "shop",
   "jp": "保証",
   "kana": "ほしょう",
   "romaji": "hoshou",
   "t": {
    "en": "warranty; guarantee",
    "ko": "보증",
    "es": "garantía",
    "zh": "保固"
   },
   "ex": {
    "jp": "保証がつく",
    "kana": "ほしょうがつく",
    "romaji": "hoshou ga tsuku",
    "t": {
     "en": "to come with a warranty",
     "ko": "보증이 붙다",
     "es": "venir con garantía",
     "zh": "附保固"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-45",
   "cat": "shop",
   "jp": "営業時間",
   "kana": "えいぎょうじかん",
   "romaji": "eigyoujikan",
   "t": {
    "en": "business hours",
    "ko": "영업시간",
    "es": "horario de apertura",
    "zh": "營業時間"
   },
   "ex": {
    "jp": "営業時間を確認する",
    "kana": "えいぎょうじかんをかくにんする",
    "romaji": "eigyoujikan o kakunin suru",
    "t": {
     "en": "to check the business hours",
     "ko": "영업시간을 확인하다",
     "es": "comprobar el horario",
     "zh": "確認營業時間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-46",
   "cat": "shop",
   "jp": "閉店",
   "kana": "へいてん",
   "romaji": "heiten",
   "t": {
    "en": "closing of a shop",
    "ko": "폐점",
    "es": "cierre",
    "zh": "打烊"
   },
   "ex": {
    "jp": "閉店時間",
    "kana": "へいてんじかん",
    "romaji": "heiten jikan",
    "t": {
     "en": "closing time",
     "ko": "폐점 시간",
     "es": "hora de cierre",
     "zh": "打烊時間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-47",
   "cat": "shop",
   "jp": "開店",
   "kana": "かいてん",
   "romaji": "kaiten",
   "t": {
    "en": "opening of a shop",
    "ko": "개점",
    "es": "apertura",
    "zh": "開店"
   },
   "ex": {
    "jp": "開店祝い",
    "kana": "かいてんいわい",
    "romaji": "kaiten iwai",
    "t": {
     "en": "a shop-opening gift",
     "ko": "개업 축하",
     "es": "regalo de inauguración",
     "zh": "開幕賀禮"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-48",
   "cat": "shop",
   "jp": "おまけ",
   "kana": "おまけ",
   "romaji": "omake",
   "t": {
    "en": "bonus; extra gift",
    "ko": "덤",
    "es": "extra; obsequio",
    "zh": "附贈品"
   },
   "ex": {
    "jp": "おまけをもらう",
    "kana": "おまけをもらう",
    "romaji": "omake o morau",
    "t": {
     "en": "to get a little extra",
     "ko": "덤을 받다",
     "es": "recibir un extra",
     "zh": "拿到贈品"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-49",
   "cat": "shop",
   "jp": "品物",
   "kana": "しなもの",
   "romaji": "shinamono",
   "t": {
    "en": "goods; item",
    "ko": "물건",
    "es": "artículo",
    "zh": "物品"
   },
   "ex": {
    "jp": "品物を選ぶ",
    "kana": "しなものをえらぶ",
    "romaji": "shinamono o erabu",
    "t": {
     "en": "to pick an item",
     "ko": "물건을 고르다",
     "es": "elegir un artículo",
     "zh": "挑選物品"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-shop-50",
   "cat": "shop",
   "jp": "お買い得",
   "kana": "おかいどく",
   "romaji": "okaidoku",
   "t": {
    "en": "bargain; good deal",
    "ko": "알뜰 상품",
    "es": "ganga",
    "zh": "划算好物"
   },
   "ex": {
    "jp": "お買い得を見つける",
    "kana": "おかいどくをみつける",
    "romaji": "okaidoku o mitsukeru",
    "t": {
     "en": "to find a bargain",
     "ko": "알뜰한 상품을 찾다",
     "es": "encontrar una ganga",
     "zh": "找到划算好物"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-01",
   "cat": "place",
   "jp": "駅",
   "kana": "えき",
   "romaji": "eki",
   "t": {
    "en": "station",
    "ko": "역",
    "es": "estación",
    "zh": "車站"
   },
   "ex": {
    "jp": "駅で待ち合わせる",
    "kana": "えきでまちあわせる",
    "romaji": "eki de machiawaseru",
    "t": {
     "en": "to meet at the station",
     "ko": "역에서 만나다",
     "es": "quedar en la estación",
     "zh": "在車站會合"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-02",
   "cat": "place",
   "jp": "電車",
   "kana": "でんしゃ",
   "romaji": "densha",
   "t": {
    "en": "train",
    "ko": "전철",
    "es": "tren",
    "zh": "電車"
   },
   "ex": {
    "jp": "電車に乗る",
    "kana": "でんしゃにのる",
    "romaji": "densha ni noru",
    "t": {
     "en": "to get on a train",
     "ko": "전철을 타다",
     "es": "subir al tren",
     "zh": "搭電車"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-03",
   "cat": "place",
   "jp": "地下鉄",
   "kana": "ちかてつ",
   "romaji": "chikatetsu",
   "t": {
    "en": "subway",
    "ko": "지하철",
    "es": "metro",
    "zh": "地鐵"
   },
   "ex": {
    "jp": "地下鉄で行く",
    "kana": "ちかてつでいく",
    "romaji": "chikatetsu de iku",
    "t": {
     "en": "to go by subway",
     "ko": "지하철로 가다",
     "es": "ir en metro",
     "zh": "搭地鐵去"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-04",
   "cat": "place",
   "jp": "新幹線",
   "kana": "しんかんせん",
   "romaji": "shinkansen",
   "t": {
    "en": "bullet train",
    "ko": "신칸센",
    "es": "tren bala",
    "zh": "新幹線"
   },
   "ex": {
    "jp": "新幹線を予約する",
    "kana": "しんかんせんをよやくする",
    "romaji": "shinkansen o yoyaku suru",
    "t": {
     "en": "to book a bullet train",
     "ko": "신칸센을 예약하다",
     "es": "reservar el shinkansen",
     "zh": "預約新幹線"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-05",
   "cat": "place",
   "jp": "バス",
   "kana": "バス",
   "romaji": "basu",
   "t": {
    "en": "bus",
    "ko": "버스",
    "es": "autobús",
    "zh": "公車"
   },
   "ex": {
    "jp": "バスを待つ",
    "kana": "バスをまつ",
    "romaji": "basu o matsu",
    "t": {
     "en": "to wait for the bus",
     "ko": "버스를 기다리다",
     "es": "esperar el autobús",
     "zh": "等公車"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-place-06",
   "cat": "place",
   "jp": "タクシー",
   "kana": "タクシー",
   "romaji": "takushii",
   "t": {
    "en": "taxi",
    "ko": "택시",
    "es": "taxi",
    "zh": "計程車"
   },
   "ex": {
    "jp": "タクシーを呼ぶ",
    "kana": "タクシーをよぶ",
    "romaji": "takushii o yobu",
    "t": {
     "en": "to call a taxi",
     "ko": "택시를 부르다",
     "es": "llamar a un taxi",
     "zh": "叫計程車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-07",
   "cat": "place",
   "jp": "空港",
   "kana": "くうこう",
   "romaji": "kuukou",
   "t": {
    "en": "airport",
    "ko": "공항",
    "es": "aeropuerto",
    "zh": "機場"
   },
   "ex": {
    "jp": "空港に着く",
    "kana": "くうこうにつく",
    "romaji": "kuukou ni tsuku",
    "t": {
     "en": "to arrive at the airport",
     "ko": "공항에 도착하다",
     "es": "llegar al aeropuerto",
     "zh": "抵達機場"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-08",
   "cat": "place",
   "jp": "飛行機",
   "kana": "ひこうき",
   "romaji": "hikouki",
   "t": {
    "en": "airplane",
    "ko": "비행기",
    "es": "avión",
    "zh": "飛機"
   },
   "ex": {
    "jp": "飛行機に乗る",
    "kana": "ひこうきにのる",
    "romaji": "hikouki ni noru",
    "t": {
     "en": "to board a plane",
     "ko": "비행기를 타다",
     "es": "subir al avión",
     "zh": "搭飛機"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-09",
   "cat": "place",
   "jp": "切符",
   "kana": "きっぷ",
   "romaji": "kippu",
   "t": {
    "en": "ticket",
    "ko": "표",
    "es": "billete",
    "zh": "票"
   },
   "ex": {
    "jp": "切符を買う",
    "kana": "きっぷをかう",
    "romaji": "kippu o kau",
    "t": {
     "en": "to buy a ticket",
     "ko": "표를 사다",
     "es": "comprar un billete",
     "zh": "買票"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-10",
   "cat": "place",
   "jp": "改札",
   "kana": "かいさつ",
   "romaji": "kaisatsu",
   "t": {
    "en": "ticket gate",
    "ko": "개찰구",
    "es": "torno de acceso",
    "zh": "剪票口"
   },
   "ex": {
    "jp": "改札を通る",
    "kana": "かいさつをとおる",
    "romaji": "kaisatsu o tooru",
    "t": {
     "en": "to pass through the gate",
     "ko": "개찰구를 지나다",
     "es": "pasar por el torno",
     "zh": "通過剪票口"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-11",
   "cat": "place",
   "jp": "ホーム",
   "kana": "ホーム",
   "romaji": "hoomu",
   "t": {
    "en": "platform",
    "ko": "승강장",
    "es": "andén",
    "zh": "月台"
   },
   "ex": {
    "jp": "ホームで待つ",
    "kana": "ホームでまつ",
    "romaji": "hoomu de matsu",
    "t": {
     "en": "to wait on the platform",
     "ko": "승강장에서 기다리다",
     "es": "esperar en el andén",
     "zh": "在月台等"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-12",
   "cat": "place",
   "jp": "乗り換え",
   "kana": "のりかえ",
   "romaji": "norikae",
   "t": {
    "en": "transfer",
    "ko": "환승",
    "es": "transbordo",
    "zh": "轉車"
   },
   "ex": {
    "jp": "乗り換えが必要",
    "kana": "のりかえがひつよう",
    "romaji": "norikae ga hitsuyou",
    "t": {
     "en": "a transfer is needed",
     "ko": "환승이 필요하다",
     "es": "hace falta transbordo",
     "zh": "需要轉車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-13",
   "cat": "place",
   "jp": "方面",
   "kana": "ほうめん",
   "romaji": "houmen",
   "t": {
    "en": "direction; bound for",
    "ko": "방면",
    "es": "dirección",
    "zh": "方向"
   },
   "ex": {
    "jp": "大阪方面",
    "kana": "おおさかほうめん",
    "romaji": "oosaka houmen",
    "t": {
     "en": "bound for Osaka",
     "ko": "오사카 방면",
     "es": "dirección Osaka",
     "zh": "往大阪方向"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-14",
   "cat": "place",
   "jp": "目的地",
   "kana": "もくてきち",
   "romaji": "mokutekichi",
   "t": {
    "en": "destination",
    "ko": "목적지",
    "es": "destino",
    "zh": "目的地"
   },
   "ex": {
    "jp": "目的地に着く",
    "kana": "もくてきちにつく",
    "romaji": "mokutekichi ni tsuku",
    "t": {
     "en": "to reach the destination",
     "ko": "목적지에 도착하다",
     "es": "llegar al destino",
     "zh": "抵達目的地"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-15",
   "cat": "place",
   "jp": "地図",
   "kana": "ちず",
   "romaji": "chizu",
   "t": {
    "en": "map",
    "ko": "지도",
    "es": "mapa",
    "zh": "地圖"
   },
   "ex": {
    "jp": "地図を見る",
    "kana": "ちずをみる",
    "romaji": "chizu o miru",
    "t": {
     "en": "to look at the map",
     "ko": "지도를 보다",
     "es": "mirar el mapa",
     "zh": "看地圖"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-16",
   "cat": "place",
   "jp": "道",
   "kana": "みち",
   "romaji": "michi",
   "t": {
    "en": "road; way",
    "ko": "길",
    "es": "camino; calle",
    "zh": "路"
   },
   "ex": {
    "jp": "道を聞く",
    "kana": "みちをきく",
    "romaji": "michi o kiku",
    "t": {
     "en": "to ask for directions",
     "ko": "길을 묻다",
     "es": "preguntar el camino",
     "zh": "問路"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-17",
   "cat": "place",
   "jp": "角",
   "kana": "かど",
   "romaji": "kado",
   "t": {
    "en": "corner",
    "ko": "모퉁이",
    "es": "esquina",
    "zh": "轉角"
   },
   "ex": {
    "jp": "次の角を曲がる",
    "kana": "つぎのかどをまがる",
    "romaji": "tsugi no kado o magaru",
    "t": {
     "en": "to turn at the next corner",
     "ko": "다음 모퉁이를 돌다",
     "es": "girar en la próxima esquina",
     "zh": "在下個轉角轉彎"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-18",
   "cat": "place",
   "jp": "信号",
   "kana": "しんごう",
   "romaji": "shingou",
   "t": {
    "en": "traffic light",
    "ko": "신호등",
    "es": "semáforo",
    "zh": "紅綠燈"
   },
   "ex": {
    "jp": "信号を渡る",
    "kana": "しんごうをわたる",
    "romaji": "shingou o wataru",
    "t": {
     "en": "to cross at the light",
     "ko": "신호등을 건너다",
     "es": "cruzar en el semáforo",
     "zh": "在紅綠燈過馬路"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-19",
   "cat": "place",
   "jp": "交差点",
   "kana": "こうさてん",
   "romaji": "kousaten",
   "t": {
    "en": "intersection",
    "ko": "교차로",
    "es": "cruce",
    "zh": "十字路口"
   },
   "ex": {
    "jp": "交差点を渡る",
    "kana": "こうさてんをわたる",
    "romaji": "kousaten o wataru",
    "t": {
     "en": "to cross the intersection",
     "ko": "교차로를 건너다",
     "es": "cruzar el cruce",
     "zh": "通過十字路口"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-20",
   "cat": "place",
   "jp": "橋",
   "kana": "はし",
   "romaji": "hashi",
   "t": {
    "en": "bridge",
    "ko": "다리",
    "es": "puente",
    "zh": "橋"
   },
   "ex": {
    "jp": "橋を渡る",
    "kana": "はしをわたる",
    "romaji": "hashi o wataru",
    "t": {
     "en": "to cross a bridge",
     "ko": "다리를 건너다",
     "es": "cruzar el puente",
     "zh": "過橋"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-21",
   "cat": "place",
   "jp": "通り",
   "kana": "とおり",
   "romaji": "toori",
   "t": {
    "en": "street",
    "ko": "큰길; 거리",
    "es": "calle",
    "zh": "街道"
   },
   "ex": {
    "jp": "この通りをまっすぐ",
    "kana": "このとおりをまっすぐ",
    "romaji": "kono toori o massugu",
    "t": {
     "en": "straight down this street",
     "ko": "이 길을 곧장",
     "es": "todo recto por esta calle",
     "zh": "沿這條街直走"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-22",
   "cat": "place",
   "jp": "右",
   "kana": "みぎ",
   "romaji": "migi",
   "t": {
    "en": "right",
    "ko": "오른쪽",
    "es": "derecha",
    "zh": "右邊"
   },
   "ex": {
    "jp": "右に曲がる",
    "kana": "みぎにまがる",
    "romaji": "migi ni magaru",
    "t": {
     "en": "to turn right",
     "ko": "오른쪽으로 돌다",
     "es": "girar a la derecha",
     "zh": "右轉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-23",
   "cat": "place",
   "jp": "左",
   "kana": "ひだり",
   "romaji": "hidari",
   "t": {
    "en": "left",
    "ko": "왼쪽",
    "es": "izquierda",
    "zh": "左邊"
   },
   "ex": {
    "jp": "左に曲がる",
    "kana": "ひだりにまがる",
    "romaji": "hidari ni magaru",
    "t": {
     "en": "to turn left",
     "ko": "왼쪽으로 돌다",
     "es": "girar a la izquierda",
     "zh": "左轉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-24",
   "cat": "place",
   "jp": "前",
   "kana": "まえ",
   "romaji": "mae",
   "t": {
    "en": "front; before",
    "ko": "앞",
    "es": "delante; antes",
    "zh": "前面"
   },
   "ex": {
    "jp": "駅の前",
    "kana": "えきのまえ",
    "romaji": "eki no mae",
    "t": {
     "en": "in front of the station",
     "ko": "역 앞",
     "es": "frente a la estación",
     "zh": "車站前面"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-25",
   "cat": "place",
   "jp": "後ろ",
   "kana": "うしろ",
   "romaji": "ushiro",
   "t": {
    "en": "behind; back",
    "ko": "뒤",
    "es": "detrás",
    "zh": "後面"
   },
   "ex": {
    "jp": "後ろを振り返る",
    "kana": "うしろをふりかえる",
    "romaji": "ushiro o furikaeru",
    "t": {
     "en": "to look back",
     "ko": "뒤를 돌아보다",
     "es": "mirar hacia atrás",
     "zh": "回頭看"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-26",
   "cat": "place",
   "jp": "隣",
   "kana": "となり",
   "romaji": "tonari",
   "t": {
    "en": "next to; neighbor",
    "ko": "옆",
    "es": "al lado",
    "zh": "旁邊"
   },
   "ex": {
    "jp": "駅の隣",
    "kana": "えきのとなり",
    "romaji": "eki no tonari",
    "t": {
     "en": "next to the station",
     "ko": "역 옆",
     "es": "al lado de la estación",
     "zh": "車站旁邊"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-27",
   "cat": "place",
   "jp": "近く",
   "kana": "ちかく",
   "romaji": "chikaku",
   "t": {
    "en": "nearby",
    "ko": "근처",
    "es": "cerca",
    "zh": "附近"
   },
   "ex": {
    "jp": "近くに住む",
    "kana": "ちかくにすむ",
    "romaji": "chikaku ni sumu",
    "t": {
     "en": "to live nearby",
     "ko": "근처에 살다",
     "es": "vivir cerca",
     "zh": "住在附近"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-28",
   "cat": "place",
   "jp": "入口",
   "kana": "いりぐち",
   "romaji": "iriguchi",
   "t": {
    "en": "entrance",
    "ko": "입구",
    "es": "entrada",
    "zh": "入口"
   },
   "ex": {
    "jp": "入口を探す",
    "kana": "いりぐちをさがす",
    "romaji": "iriguchi o sagasu",
    "t": {
     "en": "to look for the entrance",
     "ko": "입구를 찾다",
     "es": "buscar la entrada",
     "zh": "找入口"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-29",
   "cat": "place",
   "jp": "出口",
   "kana": "でぐち",
   "romaji": "deguchi",
   "t": {
    "en": "exit",
    "ko": "출구",
    "es": "salida",
    "zh": "出口"
   },
   "ex": {
    "jp": "出口を出る",
    "kana": "でぐちをでる",
    "romaji": "deguchi o deru",
    "t": {
     "en": "to go out the exit",
     "ko": "출구로 나가다",
     "es": "salir por la salida",
     "zh": "走出出口"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-30",
   "cat": "place",
   "jp": "階段",
   "kana": "かいだん",
   "romaji": "kaidan",
   "t": {
    "en": "stairs",
    "ko": "계단",
    "es": "escaleras",
    "zh": "樓梯"
   },
   "ex": {
    "jp": "階段を上る",
    "kana": "かいだんをのぼる",
    "romaji": "kaidan o noboru",
    "t": {
     "en": "to go up the stairs",
     "ko": "계단을 오르다",
     "es": "subir las escaleras",
     "zh": "上樓梯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-31",
   "cat": "place",
   "jp": "エレベーター",
   "kana": "エレベーター",
   "romaji": "erebeetaa",
   "t": {
    "en": "elevator",
    "ko": "엘리베이터",
    "es": "ascensor",
    "zh": "電梯"
   },
   "ex": {
    "jp": "エレベーターに乗る",
    "kana": "エレベーターにのる",
    "romaji": "erebeetaa ni noru",
    "t": {
     "en": "to take the elevator",
     "ko": "엘리베이터를 타다",
     "es": "tomar el ascensor",
     "zh": "搭電梯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-32",
   "cat": "place",
   "jp": "エスカレーター",
   "kana": "エスカレーター",
   "romaji": "esukareetaa",
   "t": {
    "en": "escalator",
    "ko": "에스컬레이터",
    "es": "escalera mecánica",
    "zh": "手扶梯"
   },
   "ex": {
    "jp": "エスカレーターを使う",
    "kana": "エスカレーターをつかう",
    "romaji": "esukareetaa o tsukau",
    "t": {
     "en": "to use the escalator",
     "ko": "에스컬레이터를 이용하다",
     "es": "usar la escalera mecánica",
     "zh": "搭手扶梯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-33",
   "cat": "place",
   "jp": "駐車場",
   "kana": "ちゅうしゃじょう",
   "romaji": "chuushajou",
   "t": {
    "en": "parking lot",
    "ko": "주차장",
    "es": "aparcamiento",
    "zh": "停車場"
   },
   "ex": {
    "jp": "駐車場を探す",
    "kana": "ちゅうしゃじょうをさがす",
    "romaji": "chuushajou o sagasu",
    "t": {
     "en": "to look for parking",
     "ko": "주차장을 찾다",
     "es": "buscar aparcamiento",
     "zh": "找停車場"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-34",
   "cat": "place",
   "jp": "自転車",
   "kana": "じてんしゃ",
   "romaji": "jitensha",
   "t": {
    "en": "bicycle",
    "ko": "자전거",
    "es": "bicicleta",
    "zh": "腳踏車"
   },
   "ex": {
    "jp": "自転車に乗る",
    "kana": "じてんしゃにのる",
    "romaji": "jitensha ni noru",
    "t": {
     "en": "to ride a bicycle",
     "ko": "자전거를 타다",
     "es": "montar en bicicleta",
     "zh": "騎腳踏車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-35",
   "cat": "place",
   "jp": "車",
   "kana": "くるま",
   "romaji": "kuruma",
   "t": {
    "en": "car",
    "ko": "차",
    "es": "coche",
    "zh": "車"
   },
   "ex": {
    "jp": "車で行く",
    "kana": "くるまでいく",
    "romaji": "kuruma de iku",
    "t": {
     "en": "to go by car",
     "ko": "차로 가다",
     "es": "ir en coche",
     "zh": "開車去"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-36",
   "cat": "place",
   "jp": "道路",
   "kana": "どうろ",
   "romaji": "douro",
   "t": {
    "en": "road",
    "ko": "도로",
    "es": "carretera",
    "zh": "馬路"
   },
   "ex": {
    "jp": "道路を渡る",
    "kana": "どうろをわたる",
    "romaji": "douro o wataru",
    "t": {
     "en": "to cross the road",
     "ko": "도로를 건너다",
     "es": "cruzar la carretera",
     "zh": "過馬路"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-37",
   "cat": "place",
   "jp": "高速道路",
   "kana": "こうそくどうろ",
   "romaji": "kousokudouro",
   "t": {
    "en": "highway",
    "ko": "고속도로",
    "es": "autopista",
    "zh": "高速公路"
   },
   "ex": {
    "jp": "高速道路を使う",
    "kana": "こうそくどうろをつかう",
    "romaji": "kousokudouro o tsukau",
    "t": {
     "en": "to use the highway",
     "ko": "고속도로를 이용하다",
     "es": "usar la autopista",
     "zh": "走高速公路"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-38",
   "cat": "place",
   "jp": "渋滞",
   "kana": "じゅうたい",
   "romaji": "juutai",
   "t": {
    "en": "traffic jam",
    "ko": "정체",
    "es": "atasco",
    "zh": "塞車"
   },
   "ex": {
    "jp": "渋滞に巻き込まれる",
    "kana": "じゅうたいにまきこまれる",
    "romaji": "juutai ni makikomareru",
    "t": {
     "en": "to get stuck in traffic",
     "ko": "정체에 갇히다",
     "es": "quedar atrapado en el atasco",
     "zh": "遇上塞車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-39",
   "cat": "place",
   "jp": "コンビニ",
   "kana": "コンビニ",
   "romaji": "konbini",
   "t": {
    "en": "convenience store",
    "ko": "편의점",
    "es": "tienda de conveniencia",
    "zh": "便利商店"
   },
   "ex": {
    "jp": "コンビニに寄る",
    "kana": "コンビニによる",
    "romaji": "konbini ni yoru",
    "t": {
     "en": "to stop by a convenience store",
     "ko": "편의점에 들르다",
     "es": "parar en una tienda de conveniencia",
     "zh": "順路去便利商店"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-40",
   "cat": "place",
   "jp": "郵便局",
   "kana": "ゆうびんきょく",
   "romaji": "yuubinkyoku",
   "t": {
    "en": "post office",
    "ko": "우체국",
    "es": "oficina de correos",
    "zh": "郵局"
   },
   "ex": {
    "jp": "郵便局で送る",
    "kana": "ゆうびんきょくでおくる",
    "romaji": "yuubinkyoku de okuru",
    "t": {
     "en": "to send from the post office",
     "ko": "우체국에서 보내다",
     "es": "enviar desde la oficina de correos",
     "zh": "在郵局寄"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-41",
   "cat": "place",
   "jp": "市役所",
   "kana": "しやくしょ",
   "romaji": "shiyakusho",
   "t": {
    "en": "city hall",
    "ko": "시청",
    "es": "ayuntamiento",
    "zh": "市公所"
   },
   "ex": {
    "jp": "市役所に行く",
    "kana": "しやくしょにいく",
    "romaji": "shiyakusho ni iku",
    "t": {
     "en": "to go to city hall",
     "ko": "시청에 가다",
     "es": "ir al ayuntamiento",
     "zh": "去市公所"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-42",
   "cat": "place",
   "jp": "警察署",
   "kana": "けいさつしょ",
   "romaji": "keisatsusho",
   "t": {
    "en": "police station",
    "ko": "경찰서",
    "es": "comisaría",
    "zh": "警察局"
   },
   "ex": {
    "jp": "警察署に届ける",
    "kana": "けいさつしょにどどける",
    "romaji": "keisatsusho ni todokeru",
    "t": {
     "en": "to report to the police",
     "ko": "경찰서에 신고하다",
     "es": "denunciar en la comisaría",
     "zh": "到警察局報案"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-43",
   "cat": "place",
   "jp": "公園",
   "kana": "こうえん",
   "romaji": "kouen",
   "t": {
    "en": "park",
    "ko": "공원",
    "es": "parque",
    "zh": "公園"
   },
   "ex": {
    "jp": "公園を散歩する",
    "kana": "こうえんをさんぽする",
    "romaji": "kouen o sanpo suru",
    "t": {
     "en": "to take a walk in the park",
     "ko": "공원을 산책하다",
     "es": "pasear por el parque",
     "zh": "在公園散步"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-44",
   "cat": "place",
   "jp": "神社",
   "kana": "じんじゃ",
   "romaji": "jinja",
   "t": {
    "en": "shrine",
    "ko": "신사",
    "es": "santuario",
    "zh": "神社"
   },
   "ex": {
    "jp": "神社にお参りする",
    "kana": "じんじゃにおまいりする",
    "romaji": "jinja ni omairi suru",
    "t": {
     "en": "to visit a shrine",
     "ko": "신사에 참배하다",
     "es": "visitar un santuario",
     "zh": "到神社參拜"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-45",
   "cat": "place",
   "jp": "お寺",
   "kana": "おてら",
   "romaji": "otera",
   "t": {
    "en": "temple",
    "ko": "절",
    "es": "templo",
    "zh": "寺廟"
   },
   "ex": {
    "jp": "お寺を見学する",
    "kana": "おてらをけんがくする",
    "romaji": "otera o kengaku suru",
    "t": {
     "en": "to visit a temple",
     "ko": "절을 견학하다",
     "es": "visitar un templo",
     "zh": "參觀寺廟"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-46",
   "cat": "place",
   "jp": "温泉",
   "kana": "おんせん",
   "romaji": "onsen",
   "t": {
    "en": "hot spring",
    "ko": "온천",
    "es": "aguas termales",
    "zh": "溫泉"
   },
   "ex": {
    "jp": "温泉に入る",
    "kana": "おんせんにはいる",
    "romaji": "onsen ni hairu",
    "t": {
     "en": "to soak in a hot spring",
     "ko": "온천에 들어가다",
     "es": "bañarse en un onsen",
     "zh": "泡溫泉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-47",
   "cat": "place",
   "jp": "お手洗い",
   "kana": "おてあらい",
   "romaji": "otearai",
   "t": {
    "en": "restroom",
    "ko": "화장실",
    "es": "baño",
    "zh": "洗手間"
   },
   "ex": {
    "jp": "お手洗いを借りる",
    "kana": "おてあらいをかりる",
    "romaji": "otearai o kariru",
    "t": {
     "en": "to use the restroom",
     "ko": "화장실을 빌리다",
     "es": "usar el baño",
     "zh": "借用洗手間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-48",
   "cat": "place",
   "jp": "観光地",
   "kana": "かんこうち",
   "romaji": "kankouchi",
   "t": {
    "en": "tourist spot",
    "ko": "관광지",
    "es": "lugar turístico",
    "zh": "觀光景點"
   },
   "ex": {
    "jp": "観光地を回る",
    "kana": "かんこうちをまわる",
    "romaji": "kankouchi o mawaru",
    "t": {
     "en": "to tour the sights",
     "ko": "관광지를 돌아다니다",
     "es": "recorrer los sitios turísticos",
     "zh": "逛觀光景點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-49",
   "cat": "place",
   "jp": "港",
   "kana": "みなと",
   "romaji": "minato",
   "t": {
    "en": "harbor; port",
    "ko": "항구",
    "es": "puerto",
    "zh": "港口"
   },
   "ex": {
    "jp": "港を散歩する",
    "kana": "みなとをさんぽする",
    "romaji": "minato o sanpo suru",
    "t": {
     "en": "to stroll around the harbor",
     "ko": "항구를 산책하다",
     "es": "pasear por el puerto",
     "zh": "在港口散步"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-place-50",
   "cat": "place",
   "jp": "島",
   "kana": "しま",
   "romaji": "shima",
   "t": {
    "en": "island",
    "ko": "섬",
    "es": "isla",
    "zh": "島"
   },
   "ex": {
    "jp": "島を観光する",
    "kana": "しまをかんこうする",
    "romaji": "shima o kankou suru",
    "t": {
     "en": "to sightsee on an island",
     "ko": "섬을 관광하다",
     "es": "recorrer una isla",
     "zh": "遊覽島嶼"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-01",
   "cat": "verb",
   "jp": "食べる",
   "kana": "たべる",
   "romaji": "taberu",
   "t": {
    "en": "to eat",
    "ko": "먹다",
    "es": "comer",
    "zh": "吃"
   },
   "ex": {
    "jp": "パンを食べる",
    "kana": "パンをたべる",
    "romaji": "pan o taberu",
    "t": {
     "en": "to eat bread",
     "ko": "빵을 먹다",
     "es": "comer pan",
     "zh": "吃麵包"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-02",
   "cat": "verb",
   "jp": "飲む",
   "kana": "のむ",
   "romaji": "nomu",
   "t": {
    "en": "to drink",
    "ko": "마시다",
    "es": "beber",
    "zh": "喝"
   },
   "ex": {
    "jp": "コーヒーを飲む",
    "kana": "コーヒーをのむ",
    "romaji": "koohii o nomu",
    "t": {
     "en": "to drink coffee",
     "ko": "커피를 마시다",
     "es": "beber café",
     "zh": "喝咖啡"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-03",
   "cat": "verb",
   "jp": "行く",
   "kana": "いく",
   "romaji": "iku",
   "t": {
    "en": "to go",
    "ko": "가다",
    "es": "ir",
    "zh": "去"
   },
   "ex": {
    "jp": "学校に行く",
    "kana": "がっこうにいく",
    "romaji": "gakkou ni iku",
    "t": {
     "en": "to go to school",
     "ko": "학교에 가다",
     "es": "ir a la escuela",
     "zh": "去學校"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-04",
   "cat": "verb",
   "jp": "来る",
   "kana": "くる",
   "romaji": "kuru",
   "t": {
    "en": "to come",
    "ko": "오다",
    "es": "venir",
    "zh": "來"
   },
   "ex": {
    "jp": "友達が来る",
    "kana": "ともだちがくる",
    "romaji": "tomodachi ga kuru",
    "t": {
     "en": "a friend comes over",
     "ko": "친구가 오다",
     "es": "viene un amigo",
     "zh": "朋友來了"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-05",
   "cat": "verb",
   "jp": "帰る",
   "kana": "かえる",
   "romaji": "kaeru",
   "t": {
    "en": "to go home; return",
    "ko": "돌아가다; 집에 가다",
    "es": "volver; irse a casa",
    "zh": "回家"
   },
   "ex": {
    "jp": "家に帰る",
    "kana": "いえにかえる",
    "romaji": "ie ni kaeru",
    "t": {
     "en": "to go home",
     "ko": "집에 가다",
     "es": "volver a casa",
     "zh": "回家"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-verb-06",
   "cat": "verb",
   "jp": "見る",
   "kana": "みる",
   "romaji": "miru",
   "t": {
    "en": "to see; watch",
    "ko": "보다",
    "es": "ver; mirar",
    "zh": "看"
   },
   "ex": {
    "jp": "映画を見る",
    "kana": "えいがをみる",
    "romaji": "eiga o miru",
    "t": {
     "en": "to watch a movie",
     "ko": "영화를 보다",
     "es": "ver una película",
     "zh": "看電影"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-07",
   "cat": "verb",
   "jp": "聞く",
   "kana": "きく",
   "romaji": "kiku",
   "t": {
    "en": "to listen; ask",
    "ko": "듣다; 묻다",
    "es": "escuchar; preguntar",
    "zh": "聽；問"
   },
   "ex": {
    "jp": "音楽を聞く",
    "kana": "おんがくをきく",
    "romaji": "ongaku o kiku",
    "t": {
     "en": "to listen to music",
     "ko": "음악을 듣다",
     "es": "escuchar música",
     "zh": "聽音樂"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-08",
   "cat": "verb",
   "jp": "話す",
   "kana": "はなす",
   "romaji": "hanasu",
   "t": {
    "en": "to speak",
    "ko": "말하다",
    "es": "hablar",
    "zh": "說"
   },
   "ex": {
    "jp": "日本語で話す",
    "kana": "にほんごではなす",
    "romaji": "nihongo de hanasu",
    "t": {
     "en": "to speak in Japanese",
     "ko": "일본어로 말하다",
     "es": "hablar en japonés",
     "zh": "用日語說"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-09",
   "cat": "verb",
   "jp": "読む",
   "kana": "よむ",
   "romaji": "yomu",
   "t": {
    "en": "to read",
    "ko": "읽다",
    "es": "leer",
    "zh": "讀"
   },
   "ex": {
    "jp": "本を読む",
    "kana": "ほんをよむ",
    "romaji": "hon o yomu",
    "t": {
     "en": "to read a book",
     "ko": "책을 읽다",
     "es": "leer un libro",
     "zh": "看書"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-10",
   "cat": "verb",
   "jp": "書く",
   "kana": "かく",
   "romaji": "kaku",
   "t": {
    "en": "to write",
    "ko": "쓰다",
    "es": "escribir",
    "zh": "寫"
   },
   "ex": {
    "jp": "名前を書く",
    "kana": "なまえをかく",
    "romaji": "namae o kaku",
    "t": {
     "en": "to write your name",
     "ko": "이름을 쓰다",
     "es": "escribir el nombre",
     "zh": "寫名字"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-11",
   "cat": "verb",
   "jp": "言う",
   "kana": "いう",
   "romaji": "iu",
   "t": {
    "en": "to say",
    "ko": "말하다",
    "es": "decir",
    "zh": "說"
   },
   "ex": {
    "jp": "もう一度言う",
    "kana": "もういちどいう",
    "romaji": "mou ichido iu",
    "t": {
     "en": "to say it again",
     "ko": "다시 말하다",
     "es": "decirlo otra vez",
     "zh": "再說一次"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-12",
   "cat": "verb",
   "jp": "する",
   "kana": "する",
   "romaji": "suru",
   "t": {
    "en": "to do",
    "ko": "하다",
    "es": "hacer",
    "zh": "做"
   },
   "ex": {
    "jp": "宿題をする",
    "kana": "しゅくだいをする",
    "romaji": "shukudai o suru",
    "t": {
     "en": "to do homework",
     "ko": "숙제를 하다",
     "es": "hacer la tarea",
     "zh": "做作業"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-13",
   "cat": "verb",
   "jp": "買う",
   "kana": "かう",
   "romaji": "kau",
   "t": {
    "en": "to buy",
    "ko": "사다",
    "es": "comprar",
    "zh": "買"
   },
   "ex": {
    "jp": "お土産を買う",
    "kana": "おみやげをかう",
    "romaji": "omiyage o kau",
    "t": {
     "en": "to buy a souvenir",
     "ko": "기념품을 사다",
     "es": "comprar un recuerdo",
     "zh": "買伴手禮"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-14",
   "cat": "verb",
   "jp": "使う",
   "kana": "つかう",
   "romaji": "tsukau",
   "t": {
    "en": "to use",
    "ko": "쓰다; 이용하다",
    "es": "usar",
    "zh": "用"
   },
   "ex": {
    "jp": "スマホを使う",
    "kana": "スマホをつかう",
    "romaji": "sumaho o tsukau",
    "t": {
     "en": "to use a smartphone",
     "ko": "스마트폰을 쓰다",
     "es": "usar el móvil",
     "zh": "用手機"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-15",
   "cat": "verb",
   "jp": "作る",
   "kana": "つくる",
   "romaji": "tsukuru",
   "t": {
    "en": "to make",
    "ko": "만들다",
    "es": "hacer; crear",
    "zh": "做；製作"
   },
   "ex": {
    "jp": "計画を作る",
    "kana": "けいかくをつくる",
    "romaji": "keikaku o tsukuru",
    "t": {
     "en": "to make a plan",
     "ko": "계획을 세우다",
     "es": "hacer un plan",
     "zh": "制定計畫"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-16",
   "cat": "verb",
   "jp": "待つ",
   "kana": "まつ",
   "romaji": "matsu",
   "t": {
    "en": "to wait",
    "ko": "기다리다",
    "es": "esperar",
    "zh": "等"
   },
   "ex": {
    "jp": "少し待つ",
    "kana": "すこしまつ",
    "romaji": "sukoshi matsu",
    "t": {
     "en": "to wait a moment",
     "ko": "잠깐 기다리다",
     "es": "esperar un momento",
     "zh": "等一下"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-17",
   "cat": "verb",
   "jp": "立つ",
   "kana": "たつ",
   "romaji": "tatsu",
   "t": {
    "en": "to stand",
    "ko": "서다",
    "es": "estar de pie",
    "zh": "站"
   },
   "ex": {
    "jp": "窓のそばに立つ",
    "kana": "まどのそばにたつ",
    "romaji": "mado no soba ni tatsu",
    "t": {
     "en": "to stand by the window",
     "ko": "창가에 서다",
     "es": "ponerse junto a la ventana",
     "zh": "站在窗邊"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-18",
   "cat": "verb",
   "jp": "座る",
   "kana": "すわる",
   "romaji": "suwaru",
   "t": {
    "en": "to sit",
    "ko": "앉다",
    "es": "sentarse",
    "zh": "坐"
   },
   "ex": {
    "jp": "椅子に座る",
    "kana": "いすにすわる",
    "romaji": "isu ni suwaru",
    "t": {
     "en": "to sit on a chair",
     "ko": "의자에 앉다",
     "es": "sentarse en una silla",
     "zh": "坐在椅子上"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-19",
   "cat": "verb",
   "jp": "歩く",
   "kana": "あるく",
   "romaji": "aruku",
   "t": {
    "en": "to walk",
    "ko": "걷다",
    "es": "caminar",
    "zh": "走"
   },
   "ex": {
    "jp": "駅まで歩く",
    "kana": "えきまであるく",
    "romaji": "eki made aruku",
    "t": {
     "en": "to walk to the station",
     "ko": "역까지 걷다",
     "es": "caminar hasta la estación",
     "zh": "走到車站"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-20",
   "cat": "verb",
   "jp": "走る",
   "kana": "はしる",
   "romaji": "hashiru",
   "t": {
    "en": "to run",
    "ko": "달리다",
    "es": "correr",
    "zh": "跑"
   },
   "ex": {
    "jp": "速く走る",
    "kana": "はやくはしる",
    "romaji": "hayaku hashiru",
    "t": {
     "en": "to run fast",
     "ko": "빨리 달리다",
     "es": "correr rápido",
     "zh": "跑得快"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-21",
   "cat": "verb",
   "jp": "乗る",
   "kana": "のる",
   "romaji": "noru",
   "t": {
    "en": "to ride; get on",
    "ko": "타다",
    "es": "subir; montar",
    "zh": "搭乘"
   },
   "ex": {
    "jp": "バスに乗る",
    "kana": "バスにのる",
    "romaji": "basu ni noru",
    "t": {
     "en": "to get on the bus",
     "ko": "버스를 타다",
     "es": "subir al autobús",
     "zh": "上公車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-22",
   "cat": "verb",
   "jp": "降りる",
   "kana": "おりる",
   "romaji": "oriru",
   "t": {
    "en": "to get off",
    "ko": "내리다",
    "es": "bajarse",
    "zh": "下車"
   },
   "ex": {
    "jp": "次の駅で降りる",
    "kana": "つぎのえきでおりる",
    "romaji": "tsugi no eki de oriru",
    "t": {
     "en": "to get off at the next station",
     "ko": "다음 역에서 내리다",
     "es": "bajarse en la próxima estación",
     "zh": "在下一站下車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-23",
   "cat": "verb",
   "jp": "入る",
   "kana": "はいる",
   "romaji": "hairu",
   "t": {
    "en": "to enter",
    "ko": "들어가다",
    "es": "entrar",
    "zh": "進入"
   },
   "ex": {
    "jp": "部屋に入る",
    "kana": "へやにはいる",
    "romaji": "heya ni hairu",
    "t": {
     "en": "to enter a room",
     "ko": "방에 들어가다",
     "es": "entrar en una habitación",
     "zh": "進房間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-24",
   "cat": "verb",
   "jp": "出る",
   "kana": "でる",
   "romaji": "deru",
   "t": {
    "en": "to go out; exit",
    "ko": "나가다; 나오다",
    "es": "salir",
    "zh": "出去"
   },
   "ex": {
    "jp": "家を出る",
    "kana": "いえをでる",
    "romaji": "ie o deru",
    "t": {
     "en": "to leave home",
     "ko": "집을 나서다",
     "es": "salir de casa",
     "zh": "出門"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-25",
   "cat": "verb",
   "jp": "開ける",
   "kana": "あける",
   "romaji": "akeru",
   "t": {
    "en": "to open",
    "ko": "열다",
    "es": "abrir",
    "zh": "打開"
   },
   "ex": {
    "jp": "窓を開ける",
    "kana": "まどをあける",
    "romaji": "mado o akeru",
    "t": {
     "en": "to open the window",
     "ko": "창문을 열다",
     "es": "abrir la ventana",
     "zh": "開窗"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-26",
   "cat": "verb",
   "jp": "閉める",
   "kana": "しめる",
   "romaji": "shimeru",
   "t": {
    "en": "to close",
    "ko": "닫다",
    "es": "cerrar",
    "zh": "關上"
   },
   "ex": {
    "jp": "ドアを閉める",
    "kana": "ドアをしめる",
    "romaji": "doa o shimeru",
    "t": {
     "en": "to close the door",
     "ko": "문을 닫다",
     "es": "cerrar la puerta",
     "zh": "關門"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-27",
   "cat": "verb",
   "jp": "取る",
   "kana": "とる",
   "romaji": "toru",
   "t": {
    "en": "to take",
    "ko": "잡다; 들다",
    "es": "tomar",
    "zh": "拿"
   },
   "ex": {
    "jp": "メモを取る",
    "kana": "メモをとる",
    "romaji": "memo o toru",
    "t": {
     "en": "to take notes",
     "ko": "메모를 하다",
     "es": "tomar notas",
     "zh": "做筆記"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-28",
   "cat": "verb",
   "jp": "渡す",
   "kana": "わたす",
   "romaji": "watasu",
   "t": {
    "en": "to hand over",
    "ko": "건네다",
    "es": "entregar",
    "zh": "遞交"
   },
   "ex": {
    "jp": "お金を渡す",
    "kana": "おかねをわたす",
    "romaji": "okane o watasu",
    "t": {
     "en": "to hand over money",
     "ko": "돈을 건네다",
     "es": "entregar el dinero",
     "zh": "遞錢"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-29",
   "cat": "verb",
   "jp": "もらう",
   "kana": "もらう",
   "romaji": "morau",
   "t": {
    "en": "to receive",
    "ko": "받다",
    "es": "recibir",
    "zh": "收到"
   },
   "ex": {
    "jp": "プレゼントをもらう",
    "kana": "プレゼントをもらう",
    "romaji": "purezento o morau",
    "t": {
     "en": "to receive a present",
     "ko": "선물을 받다",
     "es": "recibir un regalo",
     "zh": "收到禮物"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-30",
   "cat": "verb",
   "jp": "あげる",
   "kana": "あげる",
   "romaji": "ageru",
   "t": {
    "en": "to give",
    "ko": "주다",
    "es": "dar; regalar",
    "zh": "給"
   },
   "ex": {
    "jp": "花をあげる",
    "kana": "はなをあげる",
    "romaji": "hana o ageru",
    "t": {
     "en": "to give flowers",
     "ko": "꽃을 주다",
     "es": "regalar flores",
     "zh": "送花"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-31",
   "cat": "verb",
   "jp": "貸す",
   "kana": "かす",
   "romaji": "kasu",
   "t": {
    "en": "to lend",
    "ko": "빌려주다",
    "es": "prestar",
    "zh": "借出"
   },
   "ex": {
    "jp": "傘を貸す",
    "kana": "かさをかす",
    "romaji": "kasa o kasu",
    "t": {
     "en": "to lend an umbrella",
     "ko": "우산을 빌려주다",
     "es": "prestar un paraguas",
     "zh": "借傘給人"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-32",
   "cat": "verb",
   "jp": "借りる",
   "kana": "かりる",
   "romaji": "kariru",
   "t": {
    "en": "to borrow",
    "ko": "빌리다",
    "es": "pedir prestado",
    "zh": "借入"
   },
   "ex": {
    "jp": "本を借りる",
    "kana": "ほんをかりる",
    "romaji": "hon o kariru",
    "t": {
     "en": "to borrow a book",
     "ko": "책을 빌리다",
     "es": "pedir prestado un libro",
     "zh": "借書"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-33",
   "cat": "verb",
   "jp": "返す",
   "kana": "かえす",
   "romaji": "kaesu",
   "t": {
    "en": "to return (something)",
    "ko": "돌려주다",
    "es": "devolver",
    "zh": "歸還"
   },
   "ex": {
    "jp": "お金を返す",
    "kana": "おかねをかえす",
    "romaji": "okane o kaesu",
    "t": {
     "en": "to pay back money",
     "ko": "돈을 돌려주다",
     "es": "devolver el dinero",
     "zh": "還錢"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-34",
   "cat": "verb",
   "jp": "払う",
   "kana": "はらう",
   "romaji": "harau",
   "t": {
    "en": "to pay",
    "ko": "내다; 지불하다",
    "es": "pagar",
    "zh": "支付"
   },
   "ex": {
    "jp": "カードで払う",
    "kana": "カードではらう",
    "romaji": "kaado de harau",
    "t": {
     "en": "to pay by card",
     "ko": "카드로 내다",
     "es": "pagar con tarjeta",
     "zh": "刷卡付錢"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-35",
   "cat": "verb",
   "jp": "送る",
   "kana": "おくる",
   "romaji": "okuru",
   "t": {
    "en": "to send",
    "ko": "보내다",
    "es": "enviar",
    "zh": "寄送"
   },
   "ex": {
    "jp": "メールを送る",
    "kana": "メールをおくる",
    "romaji": "meeru o okuru",
    "t": {
     "en": "to send an email",
     "ko": "메일을 보내다",
     "es": "enviar un correo",
     "zh": "寄電子郵件"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-36",
   "cat": "verb",
   "jp": "届く",
   "kana": "とどく",
   "romaji": "todoku",
   "t": {
    "en": "to arrive; be delivered",
    "ko": "도착하다; 배달되다",
    "es": "llegar; ser entregado",
    "zh": "送到"
   },
   "ex": {
    "jp": "荷物が届く",
    "kana": "にもつがとどく",
    "romaji": "nimotsu ga todoku",
    "t": {
     "en": "a package arrives",
     "ko": "짐이 도착하다",
     "es": "llega un paquete",
     "zh": "包裹送到"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-37",
   "cat": "verb",
   "jp": "探す",
   "kana": "さがす",
   "romaji": "sagasu",
   "t": {
    "en": "to look for",
    "ko": "찾다",
    "es": "buscar",
    "zh": "尋找"
   },
   "ex": {
    "jp": "鍵を探す",
    "kana": "かぎをさがす",
    "romaji": "kagi o sagasu",
    "t": {
     "en": "to look for the key",
     "ko": "열쇠를 찾다",
     "es": "buscar la llave",
     "zh": "找鑰匙"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-38",
   "cat": "verb",
   "jp": "見つける",
   "kana": "みつける",
   "romaji": "mitsukeru",
   "t": {
    "en": "to find",
    "ko": "찾아내다",
    "es": "encontrar",
    "zh": "找到"
   },
   "ex": {
    "jp": "いい店を見つける",
    "kana": "いいみせをみつける",
    "romaji": "ii mise o mitsukeru",
    "t": {
     "en": "to find a good shop",
     "ko": "좋은 가게를 찾다",
     "es": "encontrar una buena tienda",
     "zh": "找到好店"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-39",
   "cat": "verb",
   "jp": "忘れる",
   "kana": "わすれる",
   "romaji": "wasureru",
   "t": {
    "en": "to forget",
    "ko": "잊다",
    "es": "olvidar",
    "zh": "忘記"
   },
   "ex": {
    "jp": "名前を忘れる",
    "kana": "なまえをわすれる",
    "romaji": "namae o wasureru",
    "t": {
     "en": "to forget a name",
     "ko": "이름을 잊다",
     "es": "olvidar un nombre",
     "zh": "忘記名字"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-40",
   "cat": "verb",
   "jp": "覚える",
   "kana": "おぼえる",
   "romaji": "oboeru",
   "t": {
    "en": "to remember; memorize",
    "ko": "외우다; 기억하다",
    "es": "memorizar; recordar",
    "zh": "記住"
   },
   "ex": {
    "jp": "単語を覚える",
    "kana": "たんごをおぼえる",
    "romaji": "tango o oboeru",
    "t": {
     "en": "to memorize vocabulary",
     "ko": "단어를 외우다",
     "es": "memorizar palabras",
     "zh": "背單字"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-41",
   "cat": "verb",
   "jp": "分かる",
   "kana": "わかる",
   "romaji": "wakaru",
   "t": {
    "en": "to understand",
    "ko": "알다; 이해하다",
    "es": "entender",
    "zh": "明白"
   },
   "ex": {
    "jp": "意味が分かる",
    "kana": "いみがわかる",
    "romaji": "imi ga wakaru",
    "t": {
     "en": "to understand the meaning",
     "ko": "뜻을 알다",
     "es": "entender el significado",
     "zh": "懂意思"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-42",
   "cat": "verb",
   "jp": "知る",
   "kana": "しる",
   "romaji": "shiru",
   "t": {
    "en": "to know",
    "ko": "알다",
    "es": "saber",
    "zh": "知道"
   },
   "ex": {
    "jp": "名前を知っている",
    "kana": "なまえをしっている",
    "romaji": "namae o shitte iru",
    "t": {
     "en": "to know the name",
     "ko": "이름을 알고 있다",
     "es": "saber el nombre",
     "zh": "知道名字"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-43",
   "cat": "verb",
   "jp": "思う",
   "kana": "おもう",
   "romaji": "omou",
   "t": {
    "en": "to think",
    "ko": "생각하다",
    "es": "pensar",
    "zh": "覺得"
   },
   "ex": {
    "jp": "いいと思う",
    "kana": "いいとおもう",
    "romaji": "ii to omou",
    "t": {
     "en": "to think it's good",
     "ko": "좋다고 생각하다",
     "es": "pensar que está bien",
     "zh": "覺得不錯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-44",
   "cat": "verb",
   "jp": "考える",
   "kana": "かんがえる",
   "romaji": "kangaeru",
   "t": {
    "en": "to think; consider",
    "ko": "생각하다; 고민하다",
    "es": "pensar; considerar",
    "zh": "考慮"
   },
   "ex": {
    "jp": "よく考える",
    "kana": "よくかんがえる",
    "romaji": "yoku kangaeru",
    "t": {
     "en": "to think it over",
     "ko": "잘 생각하다",
     "es": "pensarlo bien",
     "zh": "好好想想"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-45",
   "cat": "verb",
   "jp": "疲れる",
   "kana": "つかれる",
   "romaji": "tsukareru",
   "t": {
    "en": "to get tired",
    "ko": "피곤해지다",
    "es": "cansarse",
    "zh": "疲累"
   },
   "ex": {
    "jp": "少し疲れる",
    "kana": "すこしつかれる",
    "romaji": "sukoshi tsukareru",
    "t": {
     "en": "to get a little tired",
     "ko": "조금 피로하다",
     "es": "cansarse un poco",
     "zh": "有點累"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-46",
   "cat": "verb",
   "jp": "休む",
   "kana": "やすむ",
   "romaji": "yasumu",
   "t": {
    "en": "to rest",
    "ko": "쉬다",
    "es": "descansar",
    "zh": "休息"
   },
   "ex": {
    "jp": "少し休む",
    "kana": "すこしやすむ",
    "romaji": "sukoshi yasumu",
    "t": {
     "en": "to rest a while",
     "ko": "잠깐 쉬다",
     "es": "descansar un poco",
     "zh": "休息一下"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-47",
   "cat": "verb",
   "jp": "寝る",
   "kana": "ねる",
   "romaji": "neru",
   "t": {
    "en": "to sleep",
    "ko": "자다",
    "es": "dormir",
    "zh": "睡覺"
   },
   "ex": {
    "jp": "早く寝る",
    "kana": "はやくねる",
    "romaji": "hayaku neru",
    "t": {
     "en": "to go to bed early",
     "ko": "일찍 자다",
     "es": "acostarse temprano",
     "zh": "早點睡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-48",
   "cat": "verb",
   "jp": "起きる",
   "kana": "おきる",
   "romaji": "okiru",
   "t": {
    "en": "to wake up; get up",
    "ko": "일어나다",
    "es": "despertarse; levantarse",
    "zh": "起床"
   },
   "ex": {
    "jp": "朝早く起きる",
    "kana": "あさはやくおきる",
    "romaji": "asa hayaku okiru",
    "t": {
     "en": "to get up early in the morning",
     "ko": "아침 일찍 일어나다",
     "es": "levantarse temprano",
     "zh": "早上早起"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-49",
   "cat": "verb",
   "jp": "入れる",
   "kana": "いれる",
   "romaji": "ireru",
   "t": {
    "en": "to put in",
    "ko": "넣다",
    "es": "meter; poner",
    "zh": "放入"
   },
   "ex": {
    "jp": "お茶を入れる",
    "kana": "おちゃをいれる",
    "romaji": "ocha o ireru",
    "t": {
     "en": "to make tea",
     "ko": "차를 우려내다",
     "es": "preparar té",
     "zh": "泡茶"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-verb-50",
   "cat": "verb",
   "jp": "出す",
   "kana": "だす",
   "romaji": "dasu",
   "t": {
    "en": "to take out; put out",
    "ko": "꺼내다; 내놓다",
    "es": "sacar",
    "zh": "拿出"
   },
   "ex": {
    "jp": "ゴミを出す",
    "kana": "ゴミをだす",
    "romaji": "gomi o dasu",
    "t": {
     "en": "to take out the trash",
     "ko": "쓰레기를 내놓다",
     "es": "sacar la basura",
     "zh": "倒垃圾"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-01",
   "cat": "adj",
   "jp": "大きい",
   "kana": "おおきい",
   "romaji": "ookii",
   "t": {
    "en": "big",
    "ko": "크다",
    "es": "grande",
    "zh": "大的"
   },
   "ex": {
    "jp": "大きい部屋",
    "kana": "おおきいへや",
    "romaji": "ookii heya",
    "t": {
     "en": "a big room",
     "ko": "큰 방",
     "es": "una habitación grande",
     "zh": "大房間"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-02",
   "cat": "adj",
   "jp": "小さい",
   "kana": "ちいさい",
   "romaji": "chiisai",
   "t": {
    "en": "small",
    "ko": "작다",
    "es": "pequeño",
    "zh": "小的"
   },
   "ex": {
    "jp": "小さいかばん",
    "kana": "ちいさいかばん",
    "romaji": "chiisai kaban",
    "t": {
     "en": "a small bag",
     "ko": "작은 가방",
     "es": "un bolso pequeño",
     "zh": "小包包"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-03",
   "cat": "adj",
   "jp": "新しい",
   "kana": "あたらしい",
   "romaji": "atarashii",
   "t": {
    "en": "new",
    "ko": "새롭다",
    "es": "nuevo",
    "zh": "新的"
   },
   "ex": {
    "jp": "新しいスマホ",
    "kana": "あたらしいスマホ",
    "romaji": "atarashii sumaho",
    "t": {
     "en": "a new phone",
     "ko": "새 스마트폰",
     "es": "un móvil nuevo",
     "zh": "新手機"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-04",
   "cat": "adj",
   "jp": "古い",
   "kana": "ふるい",
   "romaji": "furui",
   "t": {
    "en": "old",
    "ko": "오래되다",
    "es": "antiguo; viejo",
    "zh": "舊的"
   },
   "ex": {
    "jp": "古いお寺",
    "kana": "ふるいおてら",
    "romaji": "furui otera",
    "t": {
     "en": "an old temple",
     "ko": "오래된 절",
     "es": "un templo antiguo",
     "zh": "古老的寺廟"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-05",
   "cat": "adj",
   "jp": "いい",
   "kana": "いい",
   "romaji": "ii",
   "t": {
    "en": "good",
    "ko": "좋다",
    "es": "bueno",
    "zh": "好的"
   },
   "ex": {
    "jp": "いい天気",
    "kana": "いいてんき",
    "romaji": "ii tenki",
    "t": {
     "en": "nice weather",
     "ko": "좋은 날씨",
     "es": "buen tiempo",
     "zh": "好天氣"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-adj-06",
   "cat": "adj",
   "jp": "悪い",
   "kana": "わるい",
   "romaji": "warui",
   "t": {
    "en": "bad",
    "ko": "나쁘다",
    "es": "malo",
    "zh": "壞的"
   },
   "ex": {
    "jp": "悪い天気",
    "kana": "わるいてんき",
    "romaji": "warui tenki",
    "t": {
     "en": "bad weather",
     "ko": "나쁜 날씨",
     "es": "mal tiempo",
     "zh": "壞天氣"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-07",
   "cat": "adj",
   "jp": "暑い",
   "kana": "あつい",
   "romaji": "atsui",
   "t": {
    "en": "hot (weather)",
    "ko": "덥다",
    "es": "caluroso",
    "zh": "熱（天氣）"
   },
   "ex": {
    "jp": "今日は暑い",
    "kana": "きょうはあつい",
    "romaji": "kyou wa atsui",
    "t": {
     "en": "It's hot today",
     "ko": "오늘은 덥다",
     "es": "Hoy hace calor",
     "zh": "今天很熱"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-08",
   "cat": "adj",
   "jp": "寒い",
   "kana": "さむい",
   "romaji": "samui",
   "t": {
    "en": "cold (weather)",
    "ko": "춥다",
    "es": "frío (tiempo)",
    "zh": "冷（天氣）"
   },
   "ex": {
    "jp": "冬は寒い",
    "kana": "ふゆはさむい",
    "romaji": "fuyu wa samui",
    "t": {
     "en": "Winter is cold",
     "ko": "겨울은 춥다",
     "es": "El invierno es frío",
     "zh": "冬天很冷"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-09",
   "cat": "adj",
   "jp": "熱い",
   "kana": "あつい",
   "romaji": "atsui",
   "t": {
    "en": "hot (to touch)",
    "ko": "뜨겁다",
    "es": "caliente (al tacto)",
    "zh": "燙的"
   },
   "ex": {
    "jp": "熱いお茶",
    "kana": "あついおちゃ",
    "romaji": "atsui ocha",
    "t": {
     "en": "hot tea",
     "ko": "뜨거운 차",
     "es": "té caliente",
     "zh": "熱茶"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-10",
   "cat": "adj",
   "jp": "冷たい",
   "kana": "つめたい",
   "romaji": "tsumetai",
   "t": {
    "en": "cold (to touch)",
    "ko": "차갑다",
    "es": "frío (al tacto)",
    "zh": "冰的"
   },
   "ex": {
    "jp": "冷たい水",
    "kana": "つめたいみず",
    "romaji": "tsumetai mizu",
    "t": {
     "en": "cold water",
     "ko": "차가운 물",
     "es": "agua fría",
     "zh": "冰水"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-11",
   "cat": "adj",
   "jp": "暖かい",
   "kana": "あたたかい",
   "romaji": "atatakai",
   "t": {
    "en": "warm",
    "ko": "따뜻하다",
    "es": "cálido",
    "zh": "溫暖的"
   },
   "ex": {
    "jp": "暖かい春",
    "kana": "あたたかいはる",
    "romaji": "atatakai haru",
    "t": {
     "en": "a warm spring",
     "ko": "따뜻한 봄",
     "es": "una primavera cálida",
     "zh": "溫暖的春天"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-12",
   "cat": "adj",
   "jp": "涼しい",
   "kana": "すずしい",
   "romaji": "suzushii",
   "t": {
    "en": "cool",
    "ko": "시원하다",
    "es": "fresco",
    "zh": "涼爽的"
   },
   "ex": {
    "jp": "涼しい風",
    "kana": "すずしいかぜ",
    "romaji": "suzushii kaze",
    "t": {
     "en": "a cool breeze",
     "ko": "시원한 바람",
     "es": "una brisa fresca",
     "zh": "涼爽的風"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-13",
   "cat": "adj",
   "jp": "忙しい",
   "kana": "いそがしい",
   "romaji": "isogashii",
   "t": {
    "en": "busy",
    "ko": "바쁘다",
    "es": "ocupado",
    "zh": "忙的"
   },
   "ex": {
    "jp": "仕事が忙しい",
    "kana": "しごとがいそがしい",
    "romaji": "shigoto ga isogashii",
    "t": {
     "en": "to be busy with work",
     "ko": "일이 바쁘다",
     "es": "estar ocupado con el trabajo",
     "zh": "工作很忙"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-14",
   "cat": "adj",
   "jp": "楽しい",
   "kana": "たのしい",
   "romaji": "tanoshii",
   "t": {
    "en": "fun; enjoyable",
    "ko": "즐겁다",
    "es": "divertido",
    "zh": "愉快的"
   },
   "ex": {
    "jp": "楽しい旅行",
    "kana": "たのしいりょこう",
    "romaji": "tanoshii ryokou",
    "t": {
     "en": "a fun trip",
     "ko": "즐거운 여행",
     "es": "un viaje divertido",
     "zh": "愉快的旅行"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-15",
   "cat": "adj",
   "jp": "嬉しい",
   "kana": "うれしい",
   "romaji": "ureshii",
   "t": {
    "en": "happy; glad",
    "ko": "기쁘다",
    "es": "contento; feliz",
    "zh": "開心的"
   },
   "ex": {
    "jp": "とても嬉しい",
    "kana": "とてもうれしい",
    "romaji": "totemo ureshii",
    "t": {
     "en": "very happy",
     "ko": "정말 기쁘다",
     "es": "muy contento",
     "zh": "非常開心"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-16",
   "cat": "adj",
   "jp": "悲しい",
   "kana": "かなしい",
   "romaji": "kanashii",
   "t": {
    "en": "sad",
    "ko": "슬프다",
    "es": "triste",
    "zh": "悲傷的"
   },
   "ex": {
    "jp": "悲しい映画",
    "kana": "かなしいえいが",
    "romaji": "kanashii eiga",
    "t": {
     "en": "a sad movie",
     "ko": "슬픈 영화",
     "es": "una película triste",
     "zh": "悲傷的電影"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-17",
   "cat": "adj",
   "jp": "寂しい",
   "kana": "さびしい",
   "romaji": "sabishii",
   "t": {
    "en": "lonely",
    "ko": "외롭다",
    "es": "solitario",
    "zh": "寂寞的"
   },
   "ex": {
    "jp": "少し寂しい",
    "kana": "すこしさびしい",
    "romaji": "sukoshi sabishii",
    "t": {
     "en": "a little lonely",
     "ko": "조금 외롭다",
     "es": "un poco solo",
     "zh": "有點寂寞"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-18",
   "cat": "adj",
   "jp": "怖い",
   "kana": "こわい",
   "romaji": "kowai",
   "t": {
    "en": "scary; afraid",
    "ko": "무섭다",
    "es": "que da miedo",
    "zh": "可怕的"
   },
   "ex": {
    "jp": "怖い話",
    "kana": "こわいはなし",
    "romaji": "kowai hanashi",
    "t": {
     "en": "a scary story",
     "ko": "무서운 이야기",
     "es": "una historia de miedo",
     "zh": "可怕的故事"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-19",
   "cat": "adj",
   "jp": "面白い",
   "kana": "おもしろい",
   "romaji": "omoshiroi",
   "t": {
    "en": "interesting; fun",
    "ko": "재미있다",
    "es": "interesante",
    "zh": "有趣的"
   },
   "ex": {
    "jp": "面白い本",
    "kana": "おもしろいほん",
    "romaji": "omoshiroi hon",
    "t": {
     "en": "an interesting book",
     "ko": "재미있는 책",
     "es": "un libro interesante",
     "zh": "有趣的書"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-20",
   "cat": "adj",
   "jp": "つまらない",
   "kana": "つまらない",
   "romaji": "tsumaranai",
   "t": {
    "en": "boring",
    "ko": "지루하다",
    "es": "aburrido",
    "zh": "無聊的"
   },
   "ex": {
    "jp": "つまらない番組",
    "kana": "つまらないばんぐみ",
    "romaji": "tsumaranai bangumi",
    "t": {
     "en": "a boring show",
     "ko": "지루한 방송",
     "es": "un programa aburrido",
     "zh": "無聊的節目"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-21",
   "cat": "adj",
   "jp": "優しい",
   "kana": "やさしい",
   "romaji": "yasashii",
   "t": {
    "en": "kind",
    "ko": "다정하다",
    "es": "amable",
    "zh": "溫柔的"
   },
   "ex": {
    "jp": "優しい人",
    "kana": "やさしいひと",
    "romaji": "yasashii hito",
    "t": {
     "en": "a kind person",
     "ko": "다정한 사람",
     "es": "una persona amable",
     "zh": "溫柔的人"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-22",
   "cat": "adj",
   "jp": "厳しい",
   "kana": "きびしい",
   "romaji": "kibishii",
   "t": {
    "en": "strict",
    "ko": "엄하다",
    "es": "estricto",
    "zh": "嚴格的"
   },
   "ex": {
    "jp": "厳しい先生",
    "kana": "きびしいせんせい",
    "romaji": "kibishii sensei",
    "t": {
     "en": "a strict teacher",
     "ko": "엄한 선생님",
     "es": "un profesor estricto",
     "zh": "嚴格的老師"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-23",
   "cat": "adj",
   "jp": "難しい",
   "kana": "むずかしい",
   "romaji": "muzukashii",
   "t": {
    "en": "difficult",
    "ko": "어렵다",
    "es": "difícil",
    "zh": "困難的"
   },
   "ex": {
    "jp": "難しい問題",
    "kana": "むずかしいもんだい",
    "romaji": "muzukashii mondai",
    "t": {
     "en": "a difficult question",
     "ko": "어려운 문제",
     "es": "una pregunta difícil",
     "zh": "困難的問題"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-24",
   "cat": "adj",
   "jp": "簡単",
   "kana": "かんたん",
   "romaji": "kantan",
   "t": {
    "en": "easy; simple",
    "ko": "간단하다",
    "es": "sencillo; fácil",
    "zh": "簡單的"
   },
   "ex": {
    "jp": "簡単な料理",
    "kana": "かんたんなりょうり",
    "romaji": "kantan na ryouri",
    "t": {
     "en": "an easy recipe",
     "ko": "간단한 요리",
     "es": "una receta sencilla",
     "zh": "簡單的料理"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-25",
   "cat": "adj",
   "jp": "早い",
   "kana": "はやい",
   "romaji": "hayai",
   "t": {
    "en": "early",
    "ko": "이르다",
    "es": "temprano",
    "zh": "早的"
   },
   "ex": {
    "jp": "朝が早い",
    "kana": "あさがはやい",
    "romaji": "asa ga hayai",
    "t": {
     "en": "to be early in the morning",
     "ko": "아침이 이르다",
     "es": "levantarse temprano",
     "zh": "早上很早"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-26",
   "cat": "adj",
   "jp": "遅い",
   "kana": "おそい",
   "romaji": "osoi",
   "t": {
    "en": "late; slow",
    "ko": "늦다; 느리다",
    "es": "tarde; lento",
    "zh": "晚的；慢的"
   },
   "ex": {
    "jp": "遅い電車",
    "kana": "おそいでんしゃ",
    "romaji": "osoi densha",
    "t": {
     "en": "a slow train",
     "ko": "느린 전철",
     "es": "un tren lento",
     "zh": "慢電車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-27",
   "cat": "adj",
   "jp": "近い",
   "kana": "ちかい",
   "romaji": "chikai",
   "t": {
    "en": "near",
    "ko": "가깝다",
    "es": "cerca",
    "zh": "近的"
   },
   "ex": {
    "jp": "駅に近い",
    "kana": "えきにちかい",
    "romaji": "eki ni chikai",
    "t": {
     "en": "close to the station",
     "ko": "역에서 가깝다",
     "es": "cerca de la estación",
     "zh": "離車站近"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-28",
   "cat": "adj",
   "jp": "遠い",
   "kana": "とおい",
   "romaji": "tooi",
   "t": {
    "en": "far",
    "ko": "멀다",
    "es": "lejos",
    "zh": "遠的"
   },
   "ex": {
    "jp": "少し遠い",
    "kana": "すこしとおい",
    "romaji": "sukoshi tooi",
    "t": {
     "en": "a little far",
     "ko": "조금 멀다",
     "es": "un poco lejos",
     "zh": "有點遠"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-29",
   "cat": "adj",
   "jp": "重い",
   "kana": "おもい",
   "romaji": "omoi",
   "t": {
    "en": "heavy",
    "ko": "무겁다",
    "es": "pesado",
    "zh": "重的"
   },
   "ex": {
    "jp": "重い荷物",
    "kana": "おもいにもつ",
    "romaji": "omoi nimotsu",
    "t": {
     "en": "heavy luggage",
     "ko": "무거운 짐",
     "es": "equipaje pesado",
     "zh": "沉重的行李"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-30",
   "cat": "adj",
   "jp": "軽い",
   "kana": "かるい",
   "romaji": "karui",
   "t": {
    "en": "light (weight)",
    "ko": "가볍다",
    "es": "ligero",
    "zh": "輕的"
   },
   "ex": {
    "jp": "軽い食事",
    "kana": "かるいしょくじ",
    "romaji": "karui shokuji",
    "t": {
     "en": "a light meal",
     "ko": "가벼운 식사",
     "es": "una comida ligera",
     "zh": "輕食"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-31",
   "cat": "adj",
   "jp": "広い",
   "kana": "ひろい",
   "romaji": "hiroi",
   "t": {
    "en": "spacious; wide",
    "ko": "넓다",
    "es": "amplio",
    "zh": "寬敞的"
   },
   "ex": {
    "jp": "広い部屋",
    "kana": "ひろいへや",
    "romaji": "hiroi heya",
    "t": {
     "en": "a spacious room",
     "ko": "넓은 방",
     "es": "una habitación amplia",
     "zh": "寬敞的房間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-32",
   "cat": "adj",
   "jp": "狭い",
   "kana": "せまい",
   "romaji": "semai",
   "t": {
    "en": "narrow; cramped",
    "ko": "좁다",
    "es": "estrecho",
    "zh": "狹窄的"
   },
   "ex": {
    "jp": "狭い道",
    "kana": "せまいみち",
    "romaji": "semai michi",
    "t": {
     "en": "a narrow street",
     "ko": "좁은 길",
     "es": "una calle estrecha",
     "zh": "狹窄的街道"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-33",
   "cat": "adj",
   "jp": "静か",
   "kana": "しずか",
   "romaji": "shizuka",
   "t": {
    "en": "quiet",
    "ko": "조용하다",
    "es": "tranquilo",
    "zh": "安靜的"
   },
   "ex": {
    "jp": "静かな場所",
    "kana": "しずかなばしょ",
    "romaji": "shizuka na basho",
    "t": {
     "en": "a quiet place",
     "ko": "조용한 곳",
     "es": "un lugar tranquilo",
     "zh": "安靜的地方"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-34",
   "cat": "adj",
   "jp": "賑やか",
   "kana": "にぎやか",
   "romaji": "nigiyaka",
   "t": {
    "en": "lively",
    "ko": "번화하다; 활기차다",
    "es": "animado",
    "zh": "熱鬧的"
   },
   "ex": {
    "jp": "賑やかな街",
    "kana": "にぎやかなまち",
    "romaji": "nigiyaka na machi",
    "t": {
     "en": "a lively town",
     "ko": "번화한 거리",
     "es": "una ciudad animada",
     "zh": "熱鬧的街"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-35",
   "cat": "adj",
   "jp": "有名",
   "kana": "ゆうめい",
   "romaji": "yuumei",
   "t": {
    "en": "famous",
    "ko": "유명하다",
    "es": "famoso",
    "zh": "有名的"
   },
   "ex": {
    "jp": "有名な店",
    "kana": "ゆうめいなみせ",
    "romaji": "yuumei na mise",
    "t": {
     "en": "a famous shop",
     "ko": "유명한 가게",
     "es": "una tienda famosa",
     "zh": "有名的店"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-36",
   "cat": "adj",
   "jp": "便利",
   "kana": "べんり",
   "romaji": "benri",
   "t": {
    "en": "convenient",
    "ko": "편리하다",
    "es": "práctico; cómodo",
    "zh": "方便的"
   },
   "ex": {
    "jp": "便利な道具",
    "kana": "べんりなどうぐ",
    "romaji": "benri na dougu",
    "t": {
     "en": "a handy tool",
     "ko": "편리한 도구",
     "es": "una herramienta útil",
     "zh": "方便的工具"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-37",
   "cat": "adj",
   "jp": "不便",
   "kana": "ふべん",
   "romaji": "fuben",
   "t": {
    "en": "inconvenient",
    "ko": "불편하다",
    "es": "poco práctico",
    "zh": "不方便的"
   },
   "ex": {
    "jp": "不便な場所",
    "kana": "ふべんなばしょ",
    "romaji": "fuben na basho",
    "t": {
     "en": "an inconvenient location",
     "ko": "불편한 위치",
     "es": "un lugar poco práctico",
     "zh": "不方便的地點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-38",
   "cat": "adj",
   "jp": "大切",
   "kana": "たいせつ",
   "romaji": "taisetsu",
   "t": {
    "en": "important; precious",
    "ko": "소중하다",
    "es": "valioso; importante",
    "zh": "重要的；珍貴的"
   },
   "ex": {
    "jp": "大切な友達",
    "kana": "たいせつなともだち",
    "romaji": "taisetsu na tomodachi",
    "t": {
     "en": "a precious friend",
     "ko": "소중한 친구",
     "es": "un amigo valioso",
     "zh": "珍貴的朋友"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-39",
   "cat": "adj",
   "jp": "大丈夫",
   "kana": "だいじょうぶ",
   "romaji": "daijoubu",
   "t": {
    "en": "okay; all right",
    "ko": "괜찮다",
    "es": "bien; estar bien",
    "zh": "沒事；不要緊"
   },
   "ex": {
    "jp": "大丈夫ですか",
    "kana": "だいじょうぶですか",
    "romaji": "daijoubu desu ka",
    "t": {
     "en": "Are you okay?",
     "ko": "괜찮아요?",
     "es": "¿Estás bien?",
     "zh": "你還好嗎？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-40",
   "cat": "adj",
   "jp": "好き",
   "kana": "すき",
   "romaji": "suki",
   "t": {
    "en": "liked; favorite",
    "ko": "좋아하다",
    "es": "que le gusta",
    "zh": "喜歡"
   },
   "ex": {
    "jp": "音楽が好き",
    "kana": "おんがくがすき",
    "romaji": "ongaku ga suki",
    "t": {
     "en": "to like music",
     "ko": "음악을 좋아하다",
     "es": "gustarle la música",
     "zh": "喜歡音樂"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-41",
   "cat": "adj",
   "jp": "嫌い",
   "kana": "きらい",
   "romaji": "kirai",
   "t": {
    "en": "disliked",
    "ko": "싫어하다",
    "es": "que no le gusta; odia",
    "zh": "討厭"
   },
   "ex": {
    "jp": "虫が嫌い",
    "kana": "むしがきらい",
    "romaji": "mushi ga kirai",
    "t": {
     "en": "to dislike bugs",
     "ko": "벌레를 싫어하다",
     "es": "odiar los insectos",
     "zh": "討厭蟲子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-42",
   "cat": "adj",
   "jp": "心配",
   "kana": "しんぱい",
   "romaji": "shinpai",
   "t": {
    "en": "worry; worried",
    "ko": "걱정",
    "es": "preocupación",
    "zh": "擔心"
   },
   "ex": {
    "jp": "心配しないで",
    "kana": "しんぱいしないで",
    "romaji": "shinpai shinaide",
    "t": {
     "en": "Don't worry",
     "ko": "걱정하지 마",
     "es": "No te preocupes",
     "zh": "別擔心"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-43",
   "cat": "adj",
   "jp": "元気",
   "kana": "げんき",
   "romaji": "genki",
   "t": {
    "en": "healthy; energetic",
    "ko": "건강하다; 활기차다",
    "es": "sano; con energía",
    "zh": "有精神的"
   },
   "ex": {
    "jp": "元気な子供",
    "kana": "げんきなこども",
    "romaji": "genki na kodomo",
    "t": {
     "en": "an energetic child",
     "ko": "건강한 아이",
     "es": "un niño lleno de energía",
     "zh": "活潑的孩子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-44",
   "cat": "adj",
   "jp": "眠い",
   "kana": "ねむい",
   "romaji": "nemui",
   "t": {
    "en": "sleepy",
    "ko": "졸리다",
    "es": "con sueño",
    "zh": "想睡的"
   },
   "ex": {
    "jp": "とても眠い",
    "kana": "とてもねむい",
    "romaji": "totemo nemui",
    "t": {
     "en": "very sleepy",
     "ko": "너무 졸리다",
     "es": "con mucho sueño",
     "zh": "好睏"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-45",
   "cat": "adj",
   "jp": "痛い",
   "kana": "いたい",
   "romaji": "itai",
   "t": {
    "en": "painful; it hurts",
    "ko": "아프다",
    "es": "que duele",
    "zh": "痛的"
   },
   "ex": {
    "jp": "頭が痛い",
    "kana": "あたまがいたい",
    "romaji": "atama ga itai",
    "t": {
     "en": "to have a headache",
     "ko": "머리가 아프다",
     "es": "me duele la cabeza",
     "zh": "頭痛"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-46",
   "cat": "adj",
   "jp": "恥ずかしい",
   "kana": "はずかしい",
   "romaji": "hazukashii",
   "t": {
    "en": "embarrassed; shy",
    "ko": "부끄럽다",
    "es": "avergonzado",
    "zh": "害羞的"
   },
   "ex": {
    "jp": "ちょっと恥ずかしい",
    "kana": "ちょっとはずかしい",
    "romaji": "chotto hazukashii",
    "t": {
     "en": "a little embarrassing",
     "ko": "조금 부끄럽다",
     "es": "un poco vergonzoso",
     "zh": "有點害羞"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-47",
   "cat": "adj",
   "jp": "羨ましい",
   "kana": "うらやましい",
   "romaji": "urayamashii",
   "t": {
    "en": "envious",
    "ko": "부럽다",
    "es": "envidioso",
    "zh": "羨慕的"
   },
   "ex": {
    "jp": "羨ましいです",
    "kana": "うらやましいです",
    "romaji": "urayamashii desu",
    "t": {
     "en": "I envy you",
     "ko": "부럽네요",
     "es": "Te envidio",
     "zh": "好羨慕"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-48",
   "cat": "adj",
   "jp": "懐かしい",
   "kana": "なつかしい",
   "romaji": "natsukashii",
   "t": {
    "en": "nostalgic",
    "ko": "그립다",
    "es": "nostálgico",
    "zh": "令人懷念的"
   },
   "ex": {
    "jp": "懐かしい歌",
    "kana": "なつかしいうた",
    "romaji": "natsukashii uta",
    "t": {
     "en": "a nostalgic song",
     "ko": "그리운 노래",
     "es": "una canción que trae recuerdos",
     "zh": "令人懷念的歌"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-49",
   "cat": "adj",
   "jp": "美味しい",
   "kana": "おいしい",
   "romaji": "oishii",
   "t": {
    "en": "delicious",
    "ko": "맛있다",
    "es": "delicioso",
    "zh": "美味的"
   },
   "ex": {
    "jp": "美味しい料理",
    "kana": "おいしいりょうり",
    "romaji": "oishii ryouri",
    "t": {
     "en": "delicious food",
     "ko": "맛있는 음식",
     "es": "comida deliciosa",
     "zh": "美味的料理"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-adj-50",
   "cat": "adj",
   "jp": "可愛い",
   "kana": "かわいい",
   "romaji": "kawaii",
   "t": {
    "en": "cute",
    "ko": "귀엽다",
    "es": "adorable",
    "zh": "可愛的"
   },
   "ex": {
    "jp": "可愛い猫",
    "kana": "かわいいねこ",
    "romaji": "kawaii neko",
    "t": {
     "en": "a cute cat",
     "ko": "귀여운 고양이",
     "es": "un gato adorable",
     "zh": "可愛的貓"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-01",
   "cat": "time",
   "jp": "時間",
   "kana": "じかん",
   "romaji": "jikan",
   "t": {
    "en": "time; hour",
    "ko": "시간",
    "es": "tiempo; hora",
    "zh": "時間"
   },
   "ex": {
    "jp": "時間がない",
    "kana": "じかんがない",
    "romaji": "jikan ga nai",
    "t": {
     "en": "to have no time",
     "ko": "시간이 없다",
     "es": "no hay tiempo",
     "zh": "沒時間"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-02",
   "cat": "time",
   "jp": "分",
   "kana": "ふん",
   "romaji": "fun",
   "t": {
    "en": "minute",
    "ko": "분",
    "es": "minuto",
    "zh": "分鐘"
   },
   "ex": {
    "jp": "五分待つ",
    "kana": "ごふんまつ",
    "romaji": "gofun matsu",
    "t": {
     "en": "to wait five minutes",
     "ko": "5분 기다리다",
     "es": "esperar cinco minutos",
     "zh": "等五分鐘"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-03",
   "cat": "time",
   "jp": "秒",
   "kana": "びょう",
   "romaji": "byou",
   "t": {
    "en": "second",
    "ko": "초",
    "es": "segundo",
    "zh": "秒"
   },
   "ex": {
    "jp": "十秒待って",
    "kana": "じゅうびょうまって",
    "romaji": "juubyou matte",
    "t": {
     "en": "wait ten seconds",
     "ko": "10초만 기다려",
     "es": "espera diez segundos",
     "zh": "等十秒"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-04",
   "cat": "time",
   "jp": "日",
   "kana": "ひ",
   "romaji": "hi",
   "t": {
    "en": "day; sun",
    "ko": "날; 해",
    "es": "día; sol",
    "zh": "日；太陽"
   },
   "ex": {
    "jp": "日が長い",
    "kana": "ひがながい",
    "romaji": "hi ga nagai",
    "t": {
     "en": "the days are long",
     "ko": "낮이 길다",
     "es": "los días son largos",
     "zh": "白天很長"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-05",
   "cat": "time",
   "jp": "週",
   "kana": "しゅう",
   "romaji": "shuu",
   "t": {
    "en": "week",
    "ko": "주",
    "es": "semana",
    "zh": "週"
   },
   "ex": {
    "jp": "一週間",
    "kana": "いっしゅうかん",
    "romaji": "isshuukan",
    "t": {
     "en": "one week",
     "ko": "일주일",
     "es": "una semana",
     "zh": "一週"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-time-06",
   "cat": "time",
   "jp": "月",
   "kana": "つき",
   "romaji": "tsuki",
   "t": {
    "en": "month; moon",
    "ko": "달; 월",
    "es": "mes; luna",
    "zh": "月；月份"
   },
   "ex": {
    "jp": "来月",
    "kana": "らいげつ",
    "romaji": "raigetsu",
    "t": {
     "en": "next month",
     "ko": "다음 달",
     "es": "el mes que viene",
     "zh": "下個月"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-07",
   "cat": "time",
   "jp": "年",
   "kana": "とし",
   "romaji": "toshi",
   "t": {
    "en": "year",
    "ko": "해; 년",
    "es": "año",
    "zh": "年"
   },
   "ex": {
    "jp": "今年",
    "kana": "ことし",
    "romaji": "kotoshi",
    "t": {
     "en": "this year",
     "ko": "올해",
     "es": "este año",
     "zh": "今年"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-08",
   "cat": "time",
   "jp": "今日",
   "kana": "きょう",
   "romaji": "kyou",
   "t": {
    "en": "today",
    "ko": "오늘",
    "es": "hoy",
    "zh": "今天"
   },
   "ex": {
    "jp": "今日の予定",
    "kana": "きょうのよてい",
    "romaji": "kyou no yotei",
    "t": {
     "en": "today's schedule",
     "ko": "오늘 일정",
     "es": "planes de hoy",
     "zh": "今天的行程"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-09",
   "cat": "time",
   "jp": "明日",
   "kana": "あした",
   "romaji": "ashita",
   "t": {
    "en": "tomorrow",
    "ko": "내일",
    "es": "mañana",
    "zh": "明天"
   },
   "ex": {
    "jp": "明日会う",
    "kana": "あしたあう",
    "romaji": "ashita au",
    "t": {
     "en": "to meet tomorrow",
     "ko": "내일 만나다",
     "es": "vernos mañana",
     "zh": "明天見面"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-10",
   "cat": "time",
   "jp": "昨日",
   "kana": "きのう",
   "romaji": "kinou",
   "t": {
    "en": "yesterday",
    "ko": "어제",
    "es": "ayer",
    "zh": "昨天"
   },
   "ex": {
    "jp": "昨日の夜",
    "kana": "きのうのよる",
    "romaji": "kinou no yoru",
    "t": {
     "en": "last night",
     "ko": "어젯밤",
     "es": "anoche",
     "zh": "昨晚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-11",
   "cat": "time",
   "jp": "今",
   "kana": "いま",
   "romaji": "ima",
   "t": {
    "en": "now",
    "ko": "지금",
    "es": "ahora",
    "zh": "現在"
   },
   "ex": {
    "jp": "今すぐ",
    "kana": "いますぐ",
    "romaji": "ima sugu",
    "t": {
     "en": "right now",
     "ko": "지금 바로",
     "es": "ahora mismo",
     "zh": "馬上"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-12",
   "cat": "time",
   "jp": "朝",
   "kana": "あさ",
   "romaji": "asa",
   "t": {
    "en": "morning",
    "ko": "아침",
    "es": "mañana (temprano)",
    "zh": "早上"
   },
   "ex": {
    "jp": "朝の散歩",
    "kana": "あさのさんぽ",
    "romaji": "asa no sanpo",
    "t": {
     "en": "a morning walk",
     "ko": "아침 산책",
     "es": "un paseo matutino",
     "zh": "早晨散步"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-13",
   "cat": "time",
   "jp": "昼",
   "kana": "ひる",
   "romaji": "hiru",
   "t": {
    "en": "noon; daytime",
    "ko": "낮; 점심",
    "es": "mediodía",
    "zh": "中午"
   },
   "ex": {
    "jp": "昼休み",
    "kana": "ひるやすみ",
    "romaji": "hiruyasumi",
    "t": {
     "en": "lunch break",
     "ko": "점심시간",
     "es": "pausa del mediodía",
     "zh": "午休"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-14",
   "cat": "time",
   "jp": "夜",
   "kana": "よる",
   "romaji": "yoru",
   "t": {
    "en": "night",
    "ko": "밤",
    "es": "noche",
    "zh": "晚上"
   },
   "ex": {
    "jp": "夜が静か",
    "kana": "よるがしずか",
    "romaji": "yoru ga shizuka",
    "t": {
     "en": "the night is quiet",
     "ko": "밤이 조용하다",
     "es": "la noche es tranquila",
     "zh": "夜晚很安靜"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-15",
   "cat": "time",
   "jp": "夕方",
   "kana": "ゆうがた",
   "romaji": "yuugata",
   "t": {
    "en": "evening",
    "ko": "저녁 무렵",
    "es": "atardecer",
    "zh": "傍晚"
   },
   "ex": {
    "jp": "夕方に会う",
    "kana": "ゆうがたにあう",
    "romaji": "yuugata ni au",
    "t": {
     "en": "to meet in the evening",
     "ko": "저녁쯤 만나다",
     "es": "vernos al atardecer",
     "zh": "傍晚見面"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-16",
   "cat": "time",
   "jp": "午前",
   "kana": "ごぜん",
   "romaji": "gozen",
   "t": {
    "en": "a.m.; morning",
    "ko": "오전",
    "es": "a. m.",
    "zh": "上午"
   },
   "ex": {
    "jp": "午前九時",
    "kana": "ごぜんくじ",
    "romaji": "gozen kuji",
    "t": {
     "en": "9 a.m.",
     "ko": "오전 9시",
     "es": "las nueve de la mañana",
     "zh": "上午九點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-17",
   "cat": "time",
   "jp": "午後",
   "kana": "ごご",
   "romaji": "gogo",
   "t": {
    "en": "p.m.; afternoon",
    "ko": "오후",
    "es": "p. m.",
    "zh": "下午"
   },
   "ex": {
    "jp": "午後三時",
    "kana": "ごごさんじ",
    "romaji": "gogo sanji",
    "t": {
     "en": "3 p.m.",
     "ko": "오후 3시",
     "es": "las tres de la tarde",
     "zh": "下午三點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-18",
   "cat": "time",
   "jp": "一",
   "kana": "いち",
   "romaji": "ichi",
   "t": {
    "en": "one",
    "ko": "하나; 일",
    "es": "uno",
    "zh": "一"
   },
   "ex": {
    "jp": "一から十",
    "kana": "いちからじゅう",
    "romaji": "ichi kara juu",
    "t": {
     "en": "one to ten",
     "ko": "하나부터 열",
     "es": "del uno al diez",
     "zh": "從一到十"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-19",
   "cat": "time",
   "jp": "二",
   "kana": "に",
   "romaji": "ni",
   "t": {
    "en": "two",
    "ko": "둘; 이",
    "es": "dos",
    "zh": "二"
   },
   "ex": {
    "jp": "二人で行く",
    "kana": "ふたりでいく",
    "romaji": "futari de iku",
    "t": {
     "en": "to go as two people",
     "ko": "둘이서 가다",
     "es": "ir entre dos",
     "zh": "兩個人一起去"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-20",
   "cat": "time",
   "jp": "三",
   "kana": "さん",
   "romaji": "san",
   "t": {
    "en": "three",
    "ko": "셋; 삼",
    "es": "tres",
    "zh": "三"
   },
   "ex": {
    "jp": "三人家族",
    "kana": "さんにんかぞく",
    "romaji": "sannin kazoku",
    "t": {
     "en": "a family of three",
     "ko": "세 식구",
     "es": "una familia de tres",
     "zh": "三口之家"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-21",
   "cat": "time",
   "jp": "四",
   "kana": "よん",
   "romaji": "yon",
   "t": {
    "en": "four",
    "ko": "넷; 사",
    "es": "cuatro",
    "zh": "四"
   },
   "ex": {
    "jp": "四時",
    "kana": "よじ",
    "romaji": "yoji",
    "t": {
     "en": "four o'clock",
     "ko": "네 시",
     "es": "las cuatro",
     "zh": "四點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-22",
   "cat": "time",
   "jp": "五",
   "kana": "ご",
   "romaji": "go",
   "t": {
    "en": "five",
    "ko": "다섯; 오",
    "es": "cinco",
    "zh": "五"
   },
   "ex": {
    "jp": "五分後",
    "kana": "ごふんご",
    "romaji": "gofun go",
    "t": {
     "en": "five minutes later",
     "ko": "5분 후",
     "es": "cinco minutos después",
     "zh": "五分鐘後"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-23",
   "cat": "time",
   "jp": "六",
   "kana": "ろく",
   "romaji": "roku",
   "t": {
    "en": "six",
    "ko": "여섯; 육",
    "es": "seis",
    "zh": "六"
   },
   "ex": {
    "jp": "六時",
    "kana": "ろくじ",
    "romaji": "rokuji",
    "t": {
     "en": "six o'clock",
     "ko": "여섯 시",
     "es": "las seis",
     "zh": "六點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-24",
   "cat": "time",
   "jp": "七",
   "kana": "なな",
   "romaji": "nana",
   "t": {
    "en": "seven",
    "ko": "일곱; 칠",
    "es": "siete",
    "zh": "七"
   },
   "ex": {
    "jp": "七時",
    "kana": "しちじ",
    "romaji": "shichiji",
    "t": {
     "en": "seven o'clock",
     "ko": "일곱 시",
     "es": "las siete",
     "zh": "七點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-25",
   "cat": "time",
   "jp": "八",
   "kana": "はち",
   "romaji": "hachi",
   "t": {
    "en": "eight",
    "ko": "여덟; 팔",
    "es": "ocho",
    "zh": "八"
   },
   "ex": {
    "jp": "八時",
    "kana": "はちじ",
    "romaji": "hachiji",
    "t": {
     "en": "eight o'clock",
     "ko": "여덟 시",
     "es": "las ocho",
     "zh": "八點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-26",
   "cat": "time",
   "jp": "九",
   "kana": "きゅう",
   "romaji": "kyuu",
   "t": {
    "en": "nine",
    "ko": "아홉; 구",
    "es": "nueve",
    "zh": "九"
   },
   "ex": {
    "jp": "九時",
    "kana": "くじ",
    "romaji": "kuji",
    "t": {
     "en": "nine o'clock",
     "ko": "아홉 시",
     "es": "las nueve",
     "zh": "九點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-27",
   "cat": "time",
   "jp": "十",
   "kana": "じゅう",
   "romaji": "juu",
   "t": {
    "en": "ten",
    "ko": "열; 십",
    "es": "diez",
    "zh": "十"
   },
   "ex": {
    "jp": "十時",
    "kana": "じゅうじ",
    "romaji": "juuji",
    "t": {
     "en": "ten o'clock",
     "ko": "열 시",
     "es": "las diez",
     "zh": "十點"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-28",
   "cat": "time",
   "jp": "百",
   "kana": "ひゃく",
   "romaji": "hyaku",
   "t": {
    "en": "hundred",
    "ko": "백",
    "es": "cien",
    "zh": "百"
   },
   "ex": {
    "jp": "百円",
    "kana": "ひゃくえん",
    "romaji": "hyaku en",
    "t": {
     "en": "one hundred yen",
     "ko": "100엔",
     "es": "cien yenes",
     "zh": "一百日圓"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-29",
   "cat": "time",
   "jp": "千",
   "kana": "せん",
   "romaji": "sen",
   "t": {
    "en": "thousand",
    "ko": "천",
    "es": "mil",
    "zh": "千"
   },
   "ex": {
    "jp": "千円",
    "kana": "せんえん",
    "romaji": "sen en",
    "t": {
     "en": "one thousand yen",
     "ko": "1,000엔",
     "es": "mil yenes",
     "zh": "一千日圓"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-30",
   "cat": "time",
   "jp": "万",
   "kana": "まん",
   "romaji": "man",
   "t": {
    "en": "ten thousand",
    "ko": "만",
    "es": "diez mil",
    "zh": "萬"
   },
   "ex": {
    "jp": "一万円",
    "kana": "いちまんえん",
    "romaji": "ichiman en",
    "t": {
     "en": "ten thousand yen",
     "ko": "1만 엔",
     "es": "diez mil yenes",
     "zh": "一萬日圓"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-31",
   "cat": "time",
   "jp": "円",
   "kana": "えん",
   "romaji": "en",
   "t": {
    "en": "yen",
    "ko": "엔",
    "es": "yen",
    "zh": "日圓"
   },
   "ex": {
    "jp": "円で払う",
    "kana": "えんではらう",
    "romaji": "en de harau",
    "t": {
     "en": "to pay in yen",
     "ko": "엔으로 내다",
     "es": "pagar en yenes",
     "zh": "用日圓付"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-32",
   "cat": "time",
   "jp": "曜日",
   "kana": "ようび",
   "romaji": "youbi",
   "t": {
    "en": "day of the week",
    "ko": "요일",
    "es": "día de la semana",
    "zh": "星期幾"
   },
   "ex": {
    "jp": "曜日を確認する",
    "kana": "ようびをかくにんする",
    "romaji": "youbi o kakunin suru",
    "t": {
     "en": "to check the day of the week",
     "ko": "요일을 확인하다",
     "es": "comprobar el día de la semana",
     "zh": "確認星期幾"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-33",
   "cat": "time",
   "jp": "月曜日",
   "kana": "げつようび",
   "romaji": "getsuyoubi",
   "t": {
    "en": "Monday",
    "ko": "월요일",
    "es": "lunes",
    "zh": "星期一"
   },
   "ex": {
    "jp": "月曜日に会う",
    "kana": "げつようびにあう",
    "romaji": "getsuyoubi ni au",
    "t": {
     "en": "to meet on Monday",
     "ko": "월요일에 만나다",
     "es": "vernos el lunes",
     "zh": "週一見面"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-34",
   "cat": "time",
   "jp": "火曜日",
   "kana": "かようび",
   "romaji": "kayoubi",
   "t": {
    "en": "Tuesday",
    "ko": "화요일",
    "es": "martes",
    "zh": "星期二"
   },
   "ex": {
    "jp": "火曜日は休み",
    "kana": "かようびはやすみ",
    "romaji": "kayoubi wa yasumi",
    "t": {
     "en": "Tuesday is a day off",
     "ko": "화요일은 쉰다",
     "es": "el martes descanso",
     "zh": "週二休息"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-35",
   "cat": "time",
   "jp": "水曜日",
   "kana": "すいようび",
   "romaji": "suiyoubi",
   "t": {
    "en": "Wednesday",
    "ko": "수요일",
    "es": "miércoles",
    "zh": "星期三"
   },
   "ex": {
    "jp": "水曜日までに",
    "kana": "すいようびまでに",
    "romaji": "suiyoubi made ni",
    "t": {
     "en": "by Wednesday",
     "ko": "수요일까지",
     "es": "para el miércoles",
     "zh": "到週三為止"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-36",
   "cat": "time",
   "jp": "木曜日",
   "kana": "もくようび",
   "romaji": "mokuyoubi",
   "t": {
    "en": "Thursday",
    "ko": "목요일",
    "es": "jueves",
    "zh": "星期四"
   },
   "ex": {
    "jp": "木曜日の午後",
    "kana": "もくようびのごご",
    "romaji": "mokuyoubi no gogo",
    "t": {
     "en": "Thursday afternoon",
     "ko": "목요일 오후",
     "es": "el jueves por la tarde",
     "zh": "週四下午"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-37",
   "cat": "time",
   "jp": "金曜日",
   "kana": "きんようび",
   "romaji": "kinyoubi",
   "t": {
    "en": "Friday",
    "ko": "금요일",
    "es": "viernes",
    "zh": "星期五"
   },
   "ex": {
    "jp": "金曜日の夜",
    "kana": "きんようびのよる",
    "romaji": "kinyoubi no yoru",
    "t": {
     "en": "Friday night",
     "ko": "금요일 밤",
     "es": "el viernes por la noche",
     "zh": "週五晚上"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-38",
   "cat": "time",
   "jp": "土曜日",
   "kana": "どようび",
   "romaji": "doyoubi",
   "t": {
    "en": "Saturday",
    "ko": "토요일",
    "es": "sábado",
    "zh": "星期六"
   },
   "ex": {
    "jp": "土曜日に買い物",
    "kana": "どようびにかいもの",
    "romaji": "doyoubi ni kaimono",
    "t": {
     "en": "shopping on Saturday",
     "ko": "토요일에 쇼핑",
     "es": "compras el sábado",
     "zh": "週六購物"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-39",
   "cat": "time",
   "jp": "日曜日",
   "kana": "にちようび",
   "romaji": "nichiyoubi",
   "t": {
    "en": "Sunday",
    "ko": "일요일",
    "es": "domingo",
    "zh": "星期日"
   },
   "ex": {
    "jp": "日曜日は家で休む",
    "kana": "にちようびはいえでやすむ",
    "romaji": "nichiyoubi wa ie de yasumu",
    "t": {
     "en": "rest at home on Sunday",
     "ko": "일요일엔 집에서 쉰다",
     "es": "el domingo descanso en casa",
     "zh": "週日在家休息"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-40",
   "cat": "time",
   "jp": "半",
   "kana": "はん",
   "romaji": "han",
   "t": {
    "en": "half",
    "ko": "반",
    "es": "media; mitad",
    "zh": "半"
   },
   "ex": {
    "jp": "三時半",
    "kana": "さんじはん",
    "romaji": "sanjihan",
    "t": {
     "en": "half past three",
     "ko": "세 시 반",
     "es": "las tres y media",
     "zh": "三點半"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-41",
   "cat": "time",
   "jp": "今週",
   "kana": "こんしゅう",
   "romaji": "konshuu",
   "t": {
    "en": "this week",
    "ko": "이번 주",
    "es": "esta semana",
    "zh": "這週"
   },
   "ex": {
    "jp": "今週中に",
    "kana": "こんしゅうじゅうに",
    "romaji": "konshuu juu ni",
    "t": {
     "en": "during this week",
     "ko": "이번 주 안에",
     "es": "durante esta semana",
     "zh": "這週之內"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-42",
   "cat": "time",
   "jp": "来週",
   "kana": "らいしゅう",
   "romaji": "raishuu",
   "t": {
    "en": "next week",
    "ko": "다음 주",
    "es": "la semana que viene",
    "zh": "下週"
   },
   "ex": {
    "jp": "来週会う",
    "kana": "らいしゅうあう",
    "romaji": "raishuu au",
    "t": {
     "en": "to meet next week",
     "ko": "다음 주에 만나다",
     "es": "vernos la semana que viene",
     "zh": "下週見面"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-43",
   "cat": "time",
   "jp": "先週",
   "kana": "せんしゅう",
   "romaji": "senshuu",
   "t": {
    "en": "last week",
    "ko": "지난주",
    "es": "la semana pasada",
    "zh": "上週"
   },
   "ex": {
    "jp": "先週の話",
    "kana": "せんしゅうのはなし",
    "romaji": "senshuu no hanashi",
    "t": {
     "en": "last week's talk",
     "ko": "지난주 이야기",
     "es": "la conversación de la semana pasada",
     "zh": "上週的事"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-44",
   "cat": "time",
   "jp": "毎日",
   "kana": "まいにち",
   "romaji": "mainichi",
   "t": {
    "en": "every day",
    "ko": "매일",
    "es": "todos los días",
    "zh": "每天"
   },
   "ex": {
    "jp": "毎日勉強する",
    "kana": "まいにちべんきょうする",
    "romaji": "mainichi benkyou suru",
    "t": {
     "en": "to study every day",
     "ko": "매일 공부하다",
     "es": "estudiar todos los días",
     "zh": "每天學習"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-45",
   "cat": "time",
   "jp": "何時",
   "kana": "なんじ",
   "romaji": "nanji",
   "t": {
    "en": "what time",
    "ko": "몇 시",
    "es": "qué hora",
    "zh": "幾點"
   },
   "ex": {
    "jp": "何時ですか",
    "kana": "なんじですか",
    "romaji": "nanji desu ka",
    "t": {
     "en": "What time is it?",
     "ko": "몇 시예요?",
     "es": "¿Qué hora es?",
     "zh": "幾點？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-46",
   "cat": "time",
   "jp": "何分",
   "kana": "なんぷん",
   "romaji": "nanpun",
   "t": {
    "en": "what minute; how many minutes",
    "ko": "몇 분",
    "es": "qué minuto; cuántos minutos",
    "zh": "幾分鐘"
   },
   "ex": {
    "jp": "何分待つ?",
    "kana": "なんぷんまつ?",
    "romaji": "nanpun matsu?",
    "t": {
     "en": "How many minutes to wait?",
     "ko": "몇 분 기다려?",
     "es": "¿Cuántos minutos esperamos?",
     "zh": "等幾分鐘？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-47",
   "cat": "time",
   "jp": "いつ",
   "kana": "いつ",
   "romaji": "itsu",
   "t": {
    "en": "when",
    "ko": "언제",
    "es": "cuándo",
    "zh": "什麼時候"
   },
   "ex": {
    "jp": "いつ会う?",
    "kana": "いつあう?",
    "romaji": "itsu au?",
    "t": {
     "en": "When shall we meet?",
     "ko": "언제 만날까?",
     "es": "¿Cuándo nos vemos?",
     "zh": "什麼時候見？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-48",
   "cat": "time",
   "jp": "誕生日",
   "kana": "たんじょうび",
   "romaji": "tanjoubi",
   "t": {
    "en": "birthday",
    "ko": "생일",
    "es": "cumpleaños",
    "zh": "生日"
   },
   "ex": {
    "jp": "誕生日を祝う",
    "kana": "たんじょうびをいわう",
    "romaji": "tanjoubi o iwau",
    "t": {
     "en": "to celebrate a birthday",
     "ko": "생일을 축하하다",
     "es": "celebrar un cumpleaños",
     "zh": "慶祝生日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-49",
   "cat": "time",
   "jp": "予約",
   "kana": "よやく",
   "romaji": "yoyaku",
   "t": {
    "en": "reservation",
    "ko": "예약",
    "es": "reserva",
    "zh": "預約"
   },
   "ex": {
    "jp": "レストランを予約する",
    "kana": "レストランをよやくする",
    "romaji": "resutoran o yoyaku suru",
    "t": {
     "en": "to book a restaurant",
     "ko": "레스토랑을 예약하다",
     "es": "reservar un restaurante",
     "zh": "預約餐廳"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-time-50",
   "cat": "time",
   "jp": "期限",
   "kana": "きげん",
   "romaji": "kigen",
   "t": {
    "en": "deadline",
    "ko": "기한",
    "es": "plazo; fecha límite",
    "zh": "期限"
   },
   "ex": {
    "jp": "期限を守る",
    "kana": "きげんをまもる",
    "romaji": "kigen o mamoru",
    "t": {
     "en": "to meet a deadline",
     "ko": "기한을 지키다",
     "es": "cumplir el plazo",
     "zh": "遵守期限"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-01",
   "cat": "home",
   "jp": "家",
   "kana": "いえ",
   "romaji": "ie",
   "t": {
    "en": "house; home",
    "ko": "집",
    "es": "casa; hogar",
    "zh": "家"
   },
   "ex": {
    "jp": "家を建てる",
    "kana": "いえをたてる",
    "romaji": "ie o tateru",
    "t": {
     "en": "to build a house",
     "ko": "집을 짓다",
     "es": "construir una casa",
     "zh": "蓋房子"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-02",
   "cat": "home",
   "jp": "部屋",
   "kana": "へや",
   "romaji": "heya",
   "t": {
    "en": "room",
    "ko": "방",
    "es": "habitación",
    "zh": "房間"
   },
   "ex": {
    "jp": "部屋を掃除する",
    "kana": "へやをそうじする",
    "romaji": "heya o souji suru",
    "t": {
     "en": "to clean a room",
     "ko": "방을 청소하다",
     "es": "limpiar una habitación",
     "zh": "打掃房間"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-03",
   "cat": "home",
   "jp": "ホテル",
   "kana": "ホテル",
   "romaji": "hoteru",
   "t": {
    "en": "hotel",
    "ko": "호텔",
    "es": "hotel",
    "zh": "飯店"
   },
   "ex": {
    "jp": "ホテルに泊まる",
    "kana": "ホテルにとまる",
    "romaji": "hoteru ni tomaru",
    "t": {
     "en": "to stay at a hotel",
     "ko": "호텔에 묵다",
     "es": "alojarse en un hotel",
     "zh": "住飯店"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-04",
   "cat": "home",
   "jp": "旅館",
   "kana": "りょかん",
   "romaji": "ryokan",
   "t": {
    "en": "Japanese inn",
    "ko": "료칸; 여관",
    "es": "ryokan; posada japonesa",
    "zh": "日式旅館"
   },
   "ex": {
    "jp": "旅館でくつろぐ",
    "kana": "りょかんでくつろぐ",
    "romaji": "ryokan de kutsurogu",
    "t": {
     "en": "to relax at a ryokan",
     "ko": "료칸에서 쉬다",
     "es": "relajarse en un ryokan",
     "zh": "在旅館放鬆"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-05",
   "cat": "home",
   "jp": "鍵",
   "kana": "かぎ",
   "romaji": "kagi",
   "t": {
    "en": "key; lock",
    "ko": "열쇠; 잠금",
    "es": "llave; cerradura",
    "zh": "鑰匙；鎖"
   },
   "ex": {
    "jp": "鍵をかける",
    "kana": "かぎをかける",
    "romaji": "kagi o kakeru",
    "t": {
     "en": "to lock up",
     "ko": "문을 잠그다",
     "es": "echar la llave",
     "zh": "上鎖"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-home-06",
   "cat": "home",
   "jp": "ドア",
   "kana": "ドア",
   "romaji": "doa",
   "t": {
    "en": "door",
    "ko": "문",
    "es": "puerta",
    "zh": "門"
   },
   "ex": {
    "jp": "ドアを開ける",
    "kana": "ドアをあける",
    "romaji": "doa o akeru",
    "t": {
     "en": "to open the door",
     "ko": "문을 열다",
     "es": "abrir la puerta",
     "zh": "開門"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-07",
   "cat": "home",
   "jp": "窓",
   "kana": "まど",
   "romaji": "mado",
   "t": {
    "en": "window",
    "ko": "창문",
    "es": "ventana",
    "zh": "窗戶"
   },
   "ex": {
    "jp": "窓を閉める",
    "kana": "まどをしめる",
    "romaji": "mado o shimeru",
    "t": {
     "en": "to close the window",
     "ko": "창문을 닫다",
     "es": "cerrar la ventana",
     "zh": "關窗"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-08",
   "cat": "home",
   "jp": "ベッド",
   "kana": "ベッド",
   "romaji": "beddo",
   "t": {
    "en": "bed",
    "ko": "침대",
    "es": "cama",
    "zh": "床"
   },
   "ex": {
    "jp": "ベッドで寝る",
    "kana": "ベッドでねる",
    "romaji": "beddo de neru",
    "t": {
     "en": "to sleep in a bed",
     "ko": "침대에서 자다",
     "es": "dormir en la cama",
     "zh": "睡在床上"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-09",
   "cat": "home",
   "jp": "布団",
   "kana": "ふとん",
   "romaji": "futon",
   "t": {
    "en": "futon bedding",
    "ko": "이불; 요",
    "es": "futón",
    "zh": "日式被褥"
   },
   "ex": {
    "jp": "布団を敷く",
    "kana": "ふとんをしく",
    "romaji": "futon o shiku",
    "t": {
     "en": "to lay out the futon",
     "ko": "이불을 깔다",
     "es": "tender el futón",
     "zh": "鋪被褥"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-10",
   "cat": "home",
   "jp": "枕",
   "kana": "まくら",
   "romaji": "makura",
   "t": {
    "en": "pillow",
    "ko": "베개",
    "es": "almohada",
    "zh": "枕頭"
   },
   "ex": {
    "jp": "枕が合わない",
    "kana": "まくらがあわない",
    "romaji": "makura ga awanai",
    "t": {
     "en": "the pillow doesn't suit me",
     "ko": "베개가 맞지 않다",
     "es": "la almohada no me va",
     "zh": "枕頭不合"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-11",
   "cat": "home",
   "jp": "毛布",
   "kana": "もうふ",
   "romaji": "moufu",
   "t": {
    "en": "blanket",
    "ko": "담요",
    "es": "manta",
    "zh": "毯子"
   },
   "ex": {
    "jp": "毛布をかける",
    "kana": "もうふをかける",
    "romaji": "moufu o kakeru",
    "t": {
     "en": "to put on a blanket",
     "ko": "담요를 덮다",
     "es": "echarse una manta",
     "zh": "蓋毯子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-12",
   "cat": "home",
   "jp": "タオル",
   "kana": "タオル",
   "romaji": "taoru",
   "t": {
    "en": "towel",
    "ko": "수건",
    "es": "toalla",
    "zh": "毛巾"
   },
   "ex": {
    "jp": "タオルを借りる",
    "kana": "タオルをかりる",
    "romaji": "taoru o kariru",
    "t": {
     "en": "to borrow a towel",
     "ko": "수건을 빌리다",
     "es": "pedir una toalla",
     "zh": "借毛巾"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-13",
   "cat": "home",
   "jp": "お風呂",
   "kana": "おふろ",
   "romaji": "ofuro",
   "t": {
    "en": "bath",
    "ko": "목욕; 욕조",
    "es": "baño; bañera",
    "zh": "浴缸；泡澡"
   },
   "ex": {
    "jp": "お風呂に入る",
    "kana": "おふろにはいる",
    "romaji": "ofuro ni hairu",
    "t": {
     "en": "to take a bath",
     "ko": "목욕하다",
     "es": "darse un baño",
     "zh": "泡澡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-14",
   "cat": "home",
   "jp": "シャワー",
   "kana": "シャワー",
   "romaji": "shawaa",
   "t": {
    "en": "shower",
    "ko": "샤워",
    "es": "ducha",
    "zh": "淋浴"
   },
   "ex": {
    "jp": "シャワーを浴びる",
    "kana": "シャワーをあびる",
    "romaji": "shawaa o abiru",
    "t": {
     "en": "to take a shower",
     "ko": "샤워하다",
     "es": "ducharse",
     "zh": "沖澡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-15",
   "cat": "home",
   "jp": "石鹸",
   "kana": "せっけん",
   "romaji": "sekken",
   "t": {
    "en": "soap",
    "ko": "비누",
    "es": "jabón",
    "zh": "肥皂"
   },
   "ex": {
    "jp": "石鹸で手を洗う",
    "kana": "せっけんでてをあらう",
    "romaji": "sekken de te o arau",
    "t": {
     "en": "to wash hands with soap",
     "ko": "비누로 손을 씻다",
     "es": "lavarse las manos con jabón",
     "zh": "用肥皂洗手"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-16",
   "cat": "home",
   "jp": "歯ブラシ",
   "kana": "はブラシ",
   "romaji": "haburashi",
   "t": {
    "en": "toothbrush",
    "ko": "칫솔",
    "es": "cepillo de dientes",
    "zh": "牙刷"
   },
   "ex": {
    "jp": "歯ブラシを忘れる",
    "kana": "はブラシをわすれる",
    "romaji": "haburashi o wasureru",
    "t": {
     "en": "to forget a toothbrush",
     "ko": "칫솔을 잊다",
     "es": "olvidar el cepillo de dientes",
     "zh": "忘記帶牙刷"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-17",
   "cat": "home",
   "jp": "トイレットペーパー",
   "kana": "トイレットペーパー",
   "romaji": "toirettopeepaa",
   "t": {
    "en": "toilet paper",
    "ko": "두루마리 휴지",
    "es": "papel higiénico",
    "zh": "衛生紙"
   },
   "ex": {
    "jp": "トイレットペーパーを買う",
    "kana": "トイレットペーパーをかう",
    "romaji": "toirettopeepaa o kau",
    "t": {
     "en": "to buy toilet paper",
     "ko": "두루마리 휴지를 사다",
     "es": "comprar papel higiénico",
     "zh": "買衛生紙"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-18",
   "cat": "home",
   "jp": "洗濯",
   "kana": "せんたく",
   "romaji": "sentaku",
   "t": {
    "en": "laundry",
    "ko": "빨래",
    "es": "colada; lavado",
    "zh": "洗衣"
   },
   "ex": {
    "jp": "洗濯をする",
    "kana": "せんたくをする",
    "romaji": "sentaku o suru",
    "t": {
     "en": "to do the laundry",
     "ko": "빨래하다",
     "es": "lavar la ropa",
     "zh": "洗衣服"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-19",
   "cat": "home",
   "jp": "掃除",
   "kana": "そうじ",
   "romaji": "souji",
   "t": {
    "en": "cleaning",
    "ko": "청소",
    "es": "limpieza",
    "zh": "打掃"
   },
   "ex": {
    "jp": "掃除が好き",
    "kana": "そうじがすき",
    "romaji": "souji ga suki",
    "t": {
     "en": "to like cleaning",
     "ko": "청소를 좋아하다",
     "es": "que guste limpiar",
     "zh": "喜歡打掃"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-20",
   "cat": "home",
   "jp": "台所",
   "kana": "だいどころ",
   "romaji": "daidokoro",
   "t": {
    "en": "kitchen",
    "ko": "부엌",
    "es": "cocina",
    "zh": "廚房"
   },
   "ex": {
    "jp": "台所が広い",
    "kana": "だいどころがひろい",
    "romaji": "daidokoro ga hiroi",
    "t": {
     "en": "the kitchen is spacious",
     "ko": "부엌이 넓다",
     "es": "la cocina es amplia",
     "zh": "廚房很寬敞"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-21",
   "cat": "home",
   "jp": "冷蔵庫",
   "kana": "れいぞうこ",
   "romaji": "reizouko",
   "t": {
    "en": "refrigerator",
    "ko": "냉장고",
    "es": "nevera; refrigerador",
    "zh": "冰箱"
   },
   "ex": {
    "jp": "冷蔵庫に入れる",
    "kana": "れいぞうこにいれる",
    "romaji": "reizouko ni ireru",
    "t": {
     "en": "to put in the fridge",
     "ko": "냉장고에 넣다",
     "es": "meter en la nevera",
     "zh": "放進冰箱"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-22",
   "cat": "home",
   "jp": "電子レンジ",
   "kana": "でんしレンジ",
   "romaji": "denshi renji",
   "t": {
    "en": "microwave",
    "ko": "전자레인지",
    "es": "microondas",
    "zh": "微波爐"
   },
   "ex": {
    "jp": "電子レンジで温める",
    "kana": "でんしレンジであたためる",
    "romaji": "denshi renji de atatameru",
    "t": {
     "en": "to heat up in the microwave",
     "ko": "전자레인지로 데우다",
     "es": "calentar en el microondas",
     "zh": "用微波爐加熱"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-23",
   "cat": "home",
   "jp": "エアコン",
   "kana": "エアコン",
   "romaji": "eakon",
   "t": {
    "en": "air conditioner",
    "ko": "에어컨",
    "es": "aire acondicionado",
    "zh": "冷氣"
   },
   "ex": {
    "jp": "エアコンをつける",
    "kana": "エアコンをつける",
    "romaji": "eakon o tsukeru",
    "t": {
     "en": "to turn on the air conditioner",
     "ko": "에어컨을 켜다",
     "es": "encender el aire acondicionado",
     "zh": "開冷氣"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-24",
   "cat": "home",
   "jp": "電気",
   "kana": "でんき",
   "romaji": "denki",
   "t": {
    "en": "electricity; light",
    "ko": "전기; 불",
    "es": "electricidad; luz",
    "zh": "電；燈"
   },
   "ex": {
    "jp": "電気を消す",
    "kana": "でんきをけす",
    "romaji": "denki o kesu",
    "t": {
     "en": "to turn off the light",
     "ko": "불을 끄다",
     "es": "apagar la luz",
     "zh": "關燈"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-25",
   "cat": "home",
   "jp": "テレビ",
   "kana": "テレビ",
   "romaji": "terebi",
   "t": {
    "en": "television",
    "ko": "텔레비전",
    "es": "televisión",
    "zh": "電視"
   },
   "ex": {
    "jp": "テレビを見る",
    "kana": "テレビをみる",
    "romaji": "terebi o miru",
    "t": {
     "en": "to watch TV",
     "ko": "TV를 보다",
     "es": "ver la tele",
     "zh": "看電視"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-26",
   "cat": "home",
   "jp": "ソファ",
   "kana": "ソファ",
   "romaji": "sofa",
   "t": {
    "en": "sofa",
    "ko": "소파",
    "es": "sofá",
    "zh": "沙發"
   },
   "ex": {
    "jp": "ソファで休む",
    "kana": "ソファでやすむ",
    "romaji": "sofa de yasumu",
    "t": {
     "en": "to rest on the sofa",
     "ko": "소파에서 쉬다",
     "es": "descansar en el sofá",
     "zh": "在沙發上休息"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-27",
   "cat": "home",
   "jp": "机",
   "kana": "つくえ",
   "romaji": "tsukue",
   "t": {
    "en": "desk",
    "ko": "책상",
    "es": "escritorio",
    "zh": "書桌"
   },
   "ex": {
    "jp": "机に向かう",
    "kana": "つくえにむかう",
    "romaji": "tsukue ni mukau",
    "t": {
     "en": "to sit at one's desk",
     "ko": "책상에 앉다",
     "es": "sentarse al escritorio",
     "zh": "坐到書桌前"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-28",
   "cat": "home",
   "jp": "椅子",
   "kana": "いす",
   "romaji": "isu",
   "t": {
    "en": "chair",
    "ko": "의자",
    "es": "silla",
    "zh": "椅子"
   },
   "ex": {
    "jp": "椅子を引く",
    "kana": "いすをひく",
    "romaji": "isu o hiku",
    "t": {
     "en": "to pull out a chair",
     "ko": "의자를 빼다",
     "es": "sacar una silla",
     "zh": "拉出椅子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-29",
   "cat": "home",
   "jp": "玄関",
   "kana": "げんかん",
   "romaji": "genkan",
   "t": {
    "en": "entrance hall",
    "ko": "현관",
    "es": "recibidor; entrada",
    "zh": "玄關"
   },
   "ex": {
    "jp": "玄関で靴を脱ぐ",
    "kana": "げんかんでくつをぬぐ",
    "romaji": "genkan de kutsu o nugu",
    "t": {
     "en": "to take off shoes in the entryway",
     "ko": "현관에서 신발을 벗다",
     "es": "quitarse los zapatos en la entrada",
     "zh": "在玄關脫鞋"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-30",
   "cat": "home",
   "jp": "庭",
   "kana": "にわ",
   "romaji": "niwa",
   "t": {
    "en": "garden",
    "ko": "정원; 마당",
    "es": "jardín",
    "zh": "庭院"
   },
   "ex": {
    "jp": "庭を手入れする",
    "kana": "にわをていれする",
    "romaji": "niwa o teire suru",
    "t": {
     "en": "to tend the garden",
     "ko": "정원을 가꾸다",
     "es": "cuidar el jardín",
     "zh": "整理庭院"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-31",
   "cat": "home",
   "jp": "アパート",
   "kana": "アパート",
   "romaji": "apaato",
   "t": {
    "en": "apartment",
    "ko": "아파트; 셋집",
    "es": "apartamento",
    "zh": "公寓"
   },
   "ex": {
    "jp": "アパートに住む",
    "kana": "アパートにすむ",
    "romaji": "apaato ni sumu",
    "t": {
     "en": "to live in an apartment",
     "ko": "아파트에 살다",
     "es": "vivir en un apartamento",
     "zh": "住公寓"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-32",
   "cat": "home",
   "jp": "マンション",
   "kana": "マンション",
   "romaji": "manshon",
   "t": {
    "en": "condo",
    "ko": "맨션; 아파트",
    "es": "piso; bloque de viviendas",
    "zh": "大樓住宅"
   },
   "ex": {
    "jp": "マンションを探す",
    "kana": "マンションをさがす",
    "romaji": "manshon o sagasu",
    "t": {
     "en": "to look for a condo",
     "ko": "맨션을 찾다",
     "es": "buscar un piso",
     "zh": "找大樓住宅"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-33",
   "cat": "home",
   "jp": "住所",
   "kana": "じゅうしょ",
   "romaji": "juusho",
   "t": {
    "en": "address",
    "ko": "주소",
    "es": "dirección",
    "zh": "地址"
   },
   "ex": {
    "jp": "住所を書く",
    "kana": "じゅうしょをかく",
    "romaji": "juusho o kaku",
    "t": {
     "en": "to write your address",
     "ko": "주소를 쓰다",
     "es": "escribir la dirección",
     "zh": "寫地址"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-34",
   "cat": "home",
   "jp": "チェックイン",
   "kana": "チェックイン",
   "romaji": "chekku in",
   "t": {
    "en": "check-in",
    "ko": "체크인",
    "es": "check-in; registro",
    "zh": "入住"
   },
   "ex": {
    "jp": "チェックインをする",
    "kana": "チェックインをする",
    "romaji": "chekku in o suru",
    "t": {
     "en": "to check in",
     "ko": "체크인하다",
     "es": "hacer el check-in",
     "zh": "辦理入住"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-35",
   "cat": "home",
   "jp": "チェックアウト",
   "kana": "チェックアウト",
   "romaji": "chekku auto",
   "t": {
    "en": "check-out",
    "ko": "체크아웃",
    "es": "check-out; salida",
    "zh": "退房"
   },
   "ex": {
    "jp": "チェックアウトの時間",
    "kana": "チェックアウトのじかん",
    "romaji": "chekku auto no jikan",
    "t": {
     "en": "check-out time",
     "ko": "체크아웃 시간",
     "es": "hora de salida",
     "zh": "退房時間"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-36",
   "cat": "home",
   "jp": "空室",
   "kana": "くうしつ",
   "romaji": "kuushitsu",
   "t": {
    "en": "vacancy; available room",
    "ko": "빈방",
    "es": "habitación libre",
    "zh": "空房"
   },
   "ex": {
    "jp": "空室を確認する",
    "kana": "くうしつをかくにんする",
    "romaji": "kuushitsu o kakunin suru",
    "t": {
     "en": "to check for a vacancy",
     "ko": "빈방을 확인하다",
     "es": "comprobar si hay habitación libre",
     "zh": "確認有空房"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-37",
   "cat": "home",
   "jp": "受付",
   "kana": "うけつけ",
   "romaji": "uketsuke",
   "t": {
    "en": "reception",
    "ko": "접수처; 프런트",
    "es": "recepción",
    "zh": "櫃檯"
   },
   "ex": {
    "jp": "受付で聞く",
    "kana": "うけつけできく",
    "romaji": "uketsuke de kiku",
    "t": {
     "en": "to ask at reception",
     "ko": "접수처에서 묻다",
     "es": "preguntar en recepción",
     "zh": "在櫃檯問"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-38",
   "cat": "home",
   "jp": "荷物",
   "kana": "にもつ",
   "romaji": "nimotsu",
   "t": {
    "en": "luggage",
    "ko": "짐",
    "es": "equipaje",
    "zh": "行李"
   },
   "ex": {
    "jp": "荷物を預ける",
    "kana": "にもつをあずける",
    "romaji": "nimotsu o azukeru",
    "t": {
     "en": "to leave luggage in storage",
     "ko": "짐을 맡기다",
     "es": "dejar el equipaje",
     "zh": "寄放行李"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-39",
   "cat": "home",
   "jp": "フロント",
   "kana": "フロント",
   "romaji": "furonto",
   "t": {
    "en": "front desk",
    "ko": "프런트",
    "es": "recepción",
    "zh": "櫃檯"
   },
   "ex": {
    "jp": "フロントに電話する",
    "kana": "フロントにでんわする",
    "romaji": "furonto ni denwa suru",
    "t": {
     "en": "to call the front desk",
     "ko": "프런트에 전화하다",
     "es": "llamar a recepción",
     "zh": "打電話給櫃檯"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-40",
   "cat": "home",
   "jp": "部屋番号",
   "kana": "へやばんごう",
   "romaji": "heyabangou",
   "t": {
    "en": "room number",
    "ko": "방 번호",
    "es": "número de habitación",
    "zh": "房號"
   },
   "ex": {
    "jp": "部屋番号を確認する",
    "kana": "へやばんごうをかくにんする",
    "romaji": "heyabangou o kakunin suru",
    "t": {
     "en": "to check the room number",
     "ko": "방 번호를 확인하다",
     "es": "confirmar el número de habitación",
     "zh": "確認房號"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-41",
   "cat": "home",
   "jp": "禁煙",
   "kana": "きんえん",
   "romaji": "kin'en",
   "t": {
    "en": "non-smoking",
    "ko": "금연",
    "es": "sin humo; no fumadores",
    "zh": "禁菸"
   },
   "ex": {
    "jp": "禁煙の部屋",
    "kana": "きんえんのへや",
    "romaji": "kin'en no heya",
    "t": {
     "en": "a non-smoking room",
     "ko": "금연 객실",
     "es": "una habitación para no fumadores",
     "zh": "禁菸房"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-42",
   "cat": "home",
   "jp": "喫煙",
   "kana": "きつえん",
   "romaji": "kitsuen",
   "t": {
    "en": "smoking",
    "ko": "흡연",
    "es": "fumar",
    "zh": "吸菸"
   },
   "ex": {
    "jp": "喫煙所はどこ?",
    "kana": "きつえんじょはどこ?",
    "romaji": "kitsuenjo wa doko?",
    "t": {
     "en": "Where is the smoking area?",
     "ko": "흡연소는 어디예요?",
     "es": "¿Dónde está la zona de fumadores?",
     "zh": "吸菸區在哪？"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-43",
   "cat": "home",
   "jp": "暖房",
   "kana": "だんぼう",
   "romaji": "danbou",
   "t": {
    "en": "heating",
    "ko": "난방",
    "es": "calefacción",
    "zh": "暖氣"
   },
   "ex": {
    "jp": "暖房をつける",
    "kana": "だんぼうをつける",
    "romaji": "danbou o tsukeru",
    "t": {
     "en": "to turn on the heating",
     "ko": "난방을 켜다",
     "es": "encender la calefacción",
     "zh": "開暖氣"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-44",
   "cat": "home",
   "jp": "冷房",
   "kana": "れいぼう",
   "romaji": "reibou",
   "t": {
    "en": "air conditioning",
    "ko": "냉방",
    "es": "aire acondicionado",
    "zh": "冷氣"
   },
   "ex": {
    "jp": "冷房が強い",
    "kana": "れいぼうがつよい",
    "romaji": "reibou ga tsuyoi",
    "t": {
     "en": "the air conditioning is strong",
     "ko": "냉방이 세다",
     "es": "el aire acondicionado está fuerte",
     "zh": "冷氣太強"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-45",
   "cat": "home",
   "jp": "お湯",
   "kana": "おゆ",
   "romaji": "oyu",
   "t": {
    "en": "hot water",
    "ko": "온수; 뜨거운 물",
    "es": "agua caliente",
    "zh": "熱水"
   },
   "ex": {
    "jp": "お湯が出ない",
    "kana": "おゆがでない",
    "romaji": "oyu ga denai",
    "t": {
     "en": "no hot water comes out",
     "ko": "온수가 안 나오다",
     "es": "no sale agua caliente",
     "zh": "沒有熱水"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-46",
   "cat": "home",
   "jp": "ゴミ",
   "kana": "ゴミ",
   "romaji": "gomi",
   "t": {
    "en": "trash",
    "ko": "쓰레기",
    "es": "basura",
    "zh": "垃圾"
   },
   "ex": {
    "jp": "ゴミを捨てる",
    "kana": "ゴミをすてる",
    "romaji": "gomi o suteru",
    "t": {
     "en": "to throw away trash",
     "ko": "쓰레기를 버리다",
     "es": "tirar la basura",
     "zh": "丟垃圾"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-47",
   "cat": "home",
   "jp": "洗面所",
   "kana": "せんめんじょ",
   "romaji": "senmenjo",
   "t": {
    "en": "washroom",
    "ko": "세면대; 세면실",
    "es": "lavabo",
    "zh": "洗手台"
   },
   "ex": {
    "jp": "洗面所を使う",
    "kana": "せんめんじょをつかう",
    "romaji": "senmenjo o tsukau",
    "t": {
     "en": "to use the washroom",
     "ko": "세면대를 쓰다",
     "es": "usar el lavabo",
     "zh": "用洗手台"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-48",
   "cat": "home",
   "jp": "寝室",
   "kana": "しんしつ",
   "romaji": "shinshitsu",
   "t": {
    "en": "bedroom",
    "ko": "침실",
    "es": "dormitorio",
    "zh": "臥室"
   },
   "ex": {
    "jp": "寝室で休む",
    "kana": "しんしつでやすむ",
    "romaji": "shinshitsu de yasumu",
    "t": {
     "en": "to rest in the bedroom",
     "ko": "침실에서 쉬다",
     "es": "descansar en el dormitorio",
     "zh": "在臥室休息"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-49",
   "cat": "home",
   "jp": "リモコン",
   "kana": "リモコン",
   "romaji": "rimokon",
   "t": {
    "en": "remote control",
    "ko": "리모컨",
    "es": "mando a distancia",
    "zh": "遙控器"
   },
   "ex": {
    "jp": "リモコンを探す",
    "kana": "リモコンをさがす",
    "romaji": "rimokon o sagasu",
    "t": {
     "en": "to look for the remote",
     "ko": "리모컨을 찾다",
     "es": "buscar el mando",
     "zh": "找遙控器"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-home-50",
   "cat": "home",
   "jp": "カーテン",
   "kana": "カーテン",
   "romaji": "kaaten",
   "t": {
    "en": "curtain",
    "ko": "커튼",
    "es": "cortina",
    "zh": "窗簾"
   },
   "ex": {
    "jp": "カーテンを開ける",
    "kana": "カーテンをあける",
    "romaji": "kaaten o akeru",
    "t": {
     "en": "to open the curtains",
     "ko": "커튼을 열다",
     "es": "abrir las cortinas",
     "zh": "拉開窗簾"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-01",
   "cat": "health",
   "jp": "病院",
   "kana": "びょういん",
   "romaji": "byouin",
   "t": {
    "en": "hospital",
    "ko": "병원",
    "es": "hospital",
    "zh": "醫院"
   },
   "ex": {
    "jp": "病院に行く",
    "kana": "びょういんにいく",
    "romaji": "byouin ni iku",
    "t": {
     "en": "to go to the hospital",
     "ko": "병원에 가다",
     "es": "ir al hospital",
     "zh": "去醫院"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-02",
   "cat": "health",
   "jp": "薬局",
   "kana": "やっきょく",
   "romaji": "yakkyoku",
   "t": {
    "en": "pharmacy",
    "ko": "약국",
    "es": "farmacia",
    "zh": "藥局"
   },
   "ex": {
    "jp": "薬局で買う",
    "kana": "やっきょくでかう",
    "romaji": "yakkyoku de kau",
    "t": {
     "en": "to buy at a pharmacy",
     "ko": "약국에서 사다",
     "es": "comprar en la farmacia",
     "zh": "在藥局買"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-03",
   "cat": "health",
   "jp": "薬",
   "kana": "くすり",
   "romaji": "kusuri",
   "t": {
    "en": "medicine",
    "ko": "약",
    "es": "medicina",
    "zh": "藥"
   },
   "ex": {
    "jp": "薬を飲む",
    "kana": "くすりをのむ",
    "romaji": "kusuri o nomu",
    "t": {
     "en": "to take medicine",
     "ko": "약을 먹다",
     "es": "tomar medicina",
     "zh": "吃藥"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-04",
   "cat": "health",
   "jp": "医者",
   "kana": "いしゃ",
   "romaji": "isha",
   "t": {
    "en": "doctor",
    "ko": "의사",
    "es": "médico",
    "zh": "醫生"
   },
   "ex": {
    "jp": "医者に診てもらう",
    "kana": "いしゃにみてもらう",
    "romaji": "isha ni mite morau",
    "t": {
     "en": "to see a doctor",
     "ko": "의사에게 진찰받다",
     "es": "que te vea un médico",
     "zh": "看醫生"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-05",
   "cat": "health",
   "jp": "看護師",
   "kana": "かんごし",
   "romaji": "kangoshi",
   "t": {
    "en": "nurse",
    "ko": "간호사",
    "es": "enfermera",
    "zh": "護理師"
   },
   "ex": {
    "jp": "看護師に聞く",
    "kana": "かんごしにきく",
    "romaji": "kangoshi ni kiku",
    "t": {
     "en": "to ask a nurse",
     "ko": "간호사에게 묻다",
     "es": "preguntar a la enfermera",
     "zh": "問護理師"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-health-06",
   "cat": "health",
   "jp": "風邪",
   "kana": "かぜ",
   "romaji": "kaze",
   "t": {
    "en": "cold (illness)",
    "ko": "감기",
    "es": "resfriado",
    "zh": "感冒"
   },
   "ex": {
    "jp": "風邪をひく",
    "kana": "かぜをひく",
    "romaji": "kaze o hiku",
    "t": {
     "en": "to catch a cold",
     "ko": "감기에 걸리다",
     "es": "resfriarse",
     "zh": "感冒"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-07",
   "cat": "health",
   "jp": "熱",
   "kana": "ねつ",
   "romaji": "netsu",
   "t": {
    "en": "fever",
    "ko": "열",
    "es": "fiebre",
    "zh": "發燒"
   },
   "ex": {
    "jp": "熱を測る",
    "kana": "ねつをはかる",
    "romaji": "netsu o hakaru",
    "t": {
     "en": "to take someone's temperature",
     "ko": "열을 재다",
     "es": "medir la fiebre",
     "zh": "量體溫"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-08",
   "cat": "health",
   "jp": "頭痛",
   "kana": "ずつう",
   "romaji": "zutsuu",
   "t": {
    "en": "headache",
    "ko": "두통",
    "es": "dolor de cabeza",
    "zh": "頭痛"
   },
   "ex": {
    "jp": "頭痛がする",
    "kana": "ずつうがする",
    "romaji": "zutsuu ga suru",
    "t": {
     "en": "to have a headache",
     "ko": "두통이 나다",
     "es": "me duele la cabeza",
     "zh": "頭痛"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-09",
   "cat": "health",
   "jp": "腹痛",
   "kana": "ふくつう",
   "romaji": "fukutsuu",
   "t": {
    "en": "stomachache",
    "ko": "복통",
    "es": "dolor de estómago",
    "zh": "肚子痛"
   },
   "ex": {
    "jp": "腹痛がひどい",
    "kana": "ふくつうがひどい",
    "romaji": "fukutsuu ga hidoi",
    "t": {
     "en": "a bad stomachache",
     "ko": "복통이 심하다",
     "es": "dolor fuerte de estómago",
     "zh": "肚子痛得厲害"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-10",
   "cat": "health",
   "jp": "咳",
   "kana": "せき",
   "romaji": "seki",
   "t": {
    "en": "cough",
    "ko": "기침",
    "es": "tos",
    "zh": "咳嗽"
   },
   "ex": {
    "jp": "咳が出る",
    "kana": "せきがでる",
    "romaji": "seki ga deru",
    "t": {
     "en": "to have a cough",
     "ko": "기침이 나다",
     "es": "tener tos",
     "zh": "咳嗽"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-11",
   "cat": "health",
   "jp": "鼻",
   "kana": "はな",
   "romaji": "hana",
   "t": {
    "en": "nose",
    "ko": "코",
    "es": "nariz",
    "zh": "鼻子"
   },
   "ex": {
    "jp": "鼻水が出る",
    "kana": "はなみずがでる",
    "romaji": "hanamizu ga deru",
    "t": {
     "en": "to have a runny nose",
     "ko": "콧물이 나다",
     "es": "moquear",
     "zh": "流鼻水"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-12",
   "cat": "health",
   "jp": "目",
   "kana": "め",
   "romaji": "me",
   "t": {
    "en": "eye",
    "ko": "눈",
    "es": "ojo",
    "zh": "眼睛"
   },
   "ex": {
    "jp": "目が痛い",
    "kana": "めがいたい",
    "romaji": "me ga itai",
    "t": {
     "en": "my eyes hurt",
     "ko": "눈이 아프다",
     "es": "me duelen los ojos",
     "zh": "眼睛痛"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-13",
   "cat": "health",
   "jp": "耳",
   "kana": "みみ",
   "romaji": "mimi",
   "t": {
    "en": "ear",
    "ko": "귀",
    "es": "oreja; oído",
    "zh": "耳朵"
   },
   "ex": {
    "jp": "耳が遠い",
    "kana": "みみがとおい",
    "romaji": "mimi ga tooi",
    "t": {
     "en": "to be hard of hearing",
     "ko": "귀가 어둡다",
     "es": "oír poco",
     "zh": "重聽"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-14",
   "cat": "health",
   "jp": "口",
   "kana": "くち",
   "romaji": "kuchi",
   "t": {
    "en": "mouth",
    "ko": "입",
    "es": "boca",
    "zh": "嘴巴"
   },
   "ex": {
    "jp": "口をゆすぐ",
    "kana": "くちをゆすぐ",
    "romaji": "kuchi o yusugu",
    "t": {
     "en": "to rinse your mouth",
     "ko": "입을 헹구다",
     "es": "enjuagarse la boca",
     "zh": "漱口"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-15",
   "cat": "health",
   "jp": "歯",
   "kana": "は",
   "romaji": "ha",
   "t": {
    "en": "tooth",
    "ko": "이; 치아",
    "es": "diente",
    "zh": "牙齒"
   },
   "ex": {
    "jp": "歯が痛い",
    "kana": "はがいたい",
    "romaji": "ha ga itai",
    "t": {
     "en": "my tooth hurts",
     "ko": "이가 아프다",
     "es": "me duele una muela",
     "zh": "牙痛"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-16",
   "cat": "health",
   "jp": "手",
   "kana": "て",
   "romaji": "te",
   "t": {
    "en": "hand",
    "ko": "손",
    "es": "mano",
    "zh": "手"
   },
   "ex": {
    "jp": "手を洗う",
    "kana": "てをあらう",
    "romaji": "te o arau",
    "t": {
     "en": "to wash your hands",
     "ko": "손을 씻다",
     "es": "lavarse las manos",
     "zh": "洗手"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-17",
   "cat": "health",
   "jp": "足",
   "kana": "あし",
   "romaji": "ashi",
   "t": {
    "en": "leg; foot",
    "ko": "발; 다리",
    "es": "pierna; pie",
    "zh": "腳；腿"
   },
   "ex": {
    "jp": "足をけがする",
    "kana": "あしをけがする",
    "romaji": "ashi o kega suru",
    "t": {
     "en": "to hurt one's leg",
     "ko": "발을 다치다",
     "es": "lesionarse la pierna",
     "zh": "傷到腳"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-18",
   "cat": "health",
   "jp": "頭",
   "kana": "あたま",
   "romaji": "atama",
   "t": {
    "en": "head",
    "ko": "머리",
    "es": "cabeza",
    "zh": "頭"
   },
   "ex": {
    "jp": "頭を打つ",
    "kana": "あたまをうつ",
    "romaji": "atama o utsu",
    "t": {
     "en": "to bump one's head",
     "ko": "머리를 부딪치다",
     "es": "golpearse la cabeza",
     "zh": "撞到頭"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-19",
   "cat": "health",
   "jp": "顔",
   "kana": "かお",
   "romaji": "kao",
   "t": {
    "en": "face",
    "ko": "얼굴",
    "es": "cara",
    "zh": "臉"
   },
   "ex": {
    "jp": "顔を洗う",
    "kana": "かおをあらう",
    "romaji": "kao o arau",
    "t": {
     "en": "to wash your face",
     "ko": "세수하다",
     "es": "lavarse la cara",
     "zh": "洗臉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-20",
   "cat": "health",
   "jp": "体",
   "kana": "からだ",
   "romaji": "karada",
   "t": {
    "en": "body",
    "ko": "몸",
    "es": "cuerpo",
    "zh": "身體"
   },
   "ex": {
    "jp": "体を休める",
    "kana": "からだをやすめる",
    "romaji": "karada o yasumeru",
    "t": {
     "en": "to rest your body",
     "ko": "몸을 쉬게 하다",
     "es": "dar descanso al cuerpo",
     "zh": "讓身體休息"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-21",
   "cat": "health",
   "jp": "血",
   "kana": "ち",
   "romaji": "chi",
   "t": {
    "en": "blood",
    "ko": "피",
    "es": "sangre",
    "zh": "血"
   },
   "ex": {
    "jp": "血が出る",
    "kana": "ちがでる",
    "romaji": "chi ga deru",
    "t": {
     "en": "to bleed",
     "ko": "피가 나다",
     "es": "sangrar",
     "zh": "流血"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-22",
   "cat": "health",
   "jp": "怪我",
   "kana": "けが",
   "romaji": "kega",
   "t": {
    "en": "injury",
    "ko": "상처; 부상",
    "es": "herida; lesión",
    "zh": "受傷"
   },
   "ex": {
    "jp": "怪我をする",
    "kana": "けがをする",
    "romaji": "kega o suru",
    "t": {
     "en": "to get injured",
     "ko": "다치다",
     "es": "hacerse una herida",
     "zh": "受傷"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-23",
   "cat": "health",
   "jp": "痛み",
   "kana": "いたみ",
   "romaji": "itami",
   "t": {
    "en": "pain",
    "ko": "통증",
    "es": "dolor",
    "zh": "疼痛"
   },
   "ex": {
    "jp": "痛みが消える",
    "kana": "いたみがきえる",
    "romaji": "itami ga kieru",
    "t": {
     "en": "the pain goes away",
     "ko": "통증이 사라지다",
     "es": "desaparece el dolor",
     "zh": "疼痛消失"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-24",
   "cat": "health",
   "jp": "アレルギー",
   "kana": "アレルギー",
   "romaji": "arerugii",
   "t": {
    "en": "allergy",
    "ko": "알레르기",
    "es": "alergia",
    "zh": "過敏"
   },
   "ex": {
    "jp": "アレルギーがある",
    "kana": "アレルギーがある",
    "romaji": "arerugii ga aru",
    "t": {
     "en": "to have an allergy",
     "ko": "알레르기가 있다",
     "es": "tener alergia",
     "zh": "有過敏"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-25",
   "cat": "health",
   "jp": "処方箋",
   "kana": "しょほうせん",
   "romaji": "shohousen",
   "t": {
    "en": "prescription",
    "ko": "처방전",
    "es": "receta médica",
    "zh": "處方箋"
   },
   "ex": {
    "jp": "処方箋をもらう",
    "kana": "しょほうせんをもらう",
    "romaji": "shohousen o morau",
    "t": {
     "en": "to get a prescription",
     "ko": "처방전을 받다",
     "es": "recibir la receta",
     "zh": "拿處方箋"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-26",
   "cat": "health",
   "jp": "救急車",
   "kana": "きゅうきゅうしゃ",
   "romaji": "kyuukyuusha",
   "t": {
    "en": "ambulance",
    "ko": "구급차",
    "es": "ambulancia",
    "zh": "救護車"
   },
   "ex": {
    "jp": "救急車を呼ぶ",
    "kana": "きゅうきゅうしゃをよぶ",
    "romaji": "kyuukyuusha o yobu",
    "t": {
     "en": "to call an ambulance",
     "ko": "구급차를 부르다",
     "es": "llamar a una ambulancia",
     "zh": "叫救護車"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-27",
   "cat": "health",
   "jp": "警察",
   "kana": "けいさつ",
   "romaji": "keisatsu",
   "t": {
    "en": "police",
    "ko": "경찰",
    "es": "policía",
    "zh": "警察"
   },
   "ex": {
    "jp": "警察に届ける",
    "kana": "けいさつにとどける",
    "romaji": "keisatsu ni todokeru",
    "t": {
     "en": "to report to the police",
     "ko": "경찰에 신고하다",
     "es": "denunciar a la policía",
     "zh": "向警方報案"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-28",
   "cat": "health",
   "jp": "交番",
   "kana": "こうばん",
   "romaji": "kouban",
   "t": {
    "en": "police box",
    "ko": "파출소",
    "es": "caseta de policía",
    "zh": "派出所"
   },
   "ex": {
    "jp": "交番で道を聞く",
    "kana": "こうばんでみちをきく",
    "romaji": "kouban de michi o kiku",
    "t": {
     "en": "to ask directions at a police box",
     "ko": "파출소에서 길을 묻다",
     "es": "preguntar el camino en la caseta policial",
     "zh": "在派出所問路"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-29",
   "cat": "health",
   "jp": "火事",
   "kana": "かじ",
   "romaji": "kaji",
   "t": {
    "en": "fire (disaster)",
    "ko": "화재; 불",
    "es": "incendio",
    "zh": "火災"
   },
   "ex": {
    "jp": "火事が起きる",
    "kana": "かじがおきる",
    "romaji": "kaji ga okiru",
    "t": {
     "en": "a fire breaks out",
     "ko": "불이 나다",
     "es": "se produce un incendio",
     "zh": "發生火災"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-30",
   "cat": "health",
   "jp": "地震",
   "kana": "じしん",
   "romaji": "jishin",
   "t": {
    "en": "earthquake",
    "ko": "지진",
    "es": "terremoto",
    "zh": "地震"
   },
   "ex": {
    "jp": "地震に備える",
    "kana": "じしんにそなえる",
    "romaji": "jishin ni sonaeru",
    "t": {
     "en": "to prepare for an earthquake",
     "ko": "지진에 대비하다",
     "es": "prepararse para un terremoto",
     "zh": "為地震做準備"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-31",
   "cat": "health",
   "jp": "台風",
   "kana": "たいふう",
   "romaji": "taifuu",
   "t": {
    "en": "typhoon",
    "ko": "태풍",
    "es": "tifón",
    "zh": "颱風"
   },
   "ex": {
    "jp": "台風が近づく",
    "kana": "たいふうがちかづく",
    "romaji": "taifuu ga chikazuku",
    "t": {
     "en": "a typhoon approaches",
     "ko": "태풍이 다가오다",
     "es": "se acerca un tifón",
     "zh": "颱風接近"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-32",
   "cat": "health",
   "jp": "避難所",
   "kana": "ひなんじょ",
   "romaji": "hinanjo",
   "t": {
    "en": "evacuation shelter",
    "ko": "대피소",
    "es": "refugio; centro de evacuación",
    "zh": "避難所"
   },
   "ex": {
    "jp": "避難所に向かう",
    "kana": "ひなんじょにむかう",
    "romaji": "hinanjo ni mukau",
    "t": {
     "en": "to head to a shelter",
     "ko": "대피소로 향하다",
     "es": "dirigirse al refugio",
     "zh": "前往避難所"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-33",
   "cat": "health",
   "jp": "危ない",
   "kana": "あぶない",
   "romaji": "abunai",
   "t": {
    "en": "dangerous",
    "ko": "위험하다",
    "es": "peligroso",
    "zh": "危險的"
   },
   "ex": {
    "jp": "危ないですよ",
    "kana": "あぶないですよ",
    "romaji": "abunai desu yo",
    "t": {
     "en": "Be careful!",
     "ko": "위험해요",
     "es": "¡Cuidado!",
     "zh": "很危險喔"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-34",
   "cat": "health",
   "jp": "安全",
   "kana": "あんぜん",
   "romaji": "anzen",
   "t": {
    "en": "safety; safe",
    "ko": "안전",
    "es": "seguridad; seguro",
    "zh": "安全"
   },
   "ex": {
    "jp": "安全を確認する",
    "kana": "あんぜんをかくにんする",
    "romaji": "anzen o kakunin suru",
    "t": {
     "en": "to check safety",
     "ko": "안전을 확인하다",
     "es": "comprobar la seguridad",
     "zh": "確認安全"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-35",
   "cat": "health",
   "jp": "注意",
   "kana": "ちゅうい",
   "romaji": "chuui",
   "t": {
    "en": "caution; attention",
    "ko": "주의",
    "es": "atención; cuidado",
    "zh": "注意"
   },
   "ex": {
    "jp": "注意してください",
    "kana": "ちゅういしてください",
    "romaji": "chuui shite kudasai",
    "t": {
     "en": "Please be careful",
     "ko": "주의하세요",
     "es": "Ten cuidado",
     "zh": "請注意"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-36",
   "cat": "health",
   "jp": "緊急",
   "kana": "きんきゅう",
   "romaji": "kinkyuu",
   "t": {
    "en": "emergency",
    "ko": "긴급",
    "es": "emergencia",
    "zh": "緊急"
   },
   "ex": {
    "jp": "緊急の連絡",
    "kana": "きんきゅうのれんらく",
    "romaji": "kinkyuu no renraku",
    "t": {
     "en": "an urgent message",
     "ko": "긴급 연락",
     "es": "un aviso urgente",
     "zh": "緊急聯絡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-37",
   "cat": "health",
   "jp": "連絡先",
   "kana": "れんらくさき",
   "romaji": "renrakusaki",
   "t": {
    "en": "contact information",
    "ko": "연락처",
    "es": "datos de contacto",
    "zh": "聯絡方式"
   },
   "ex": {
    "jp": "連絡先を教える",
    "kana": "れんらくさきをおしえる",
    "romaji": "renrakusaki o oshieru",
    "t": {
     "en": "to give contact details",
     "ko": "연락처를 알려주다",
     "es": "dar los datos de contacto",
     "zh": "告知聯絡方式"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-38",
   "cat": "health",
   "jp": "保険",
   "kana": "ほけん",
   "romaji": "hoken",
   "t": {
    "en": "insurance",
    "ko": "보험",
    "es": "seguro",
    "zh": "保險"
   },
   "ex": {
    "jp": "保険に入る",
    "kana": "ほけんにはいる",
    "romaji": "hoken ni hairu",
    "t": {
     "en": "to take out insurance",
     "ko": "보험에 들다",
     "es": "contratar un seguro",
     "zh": "投保"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-39",
   "cat": "health",
   "jp": "健康保険証",
   "kana": "けんこうほけんしょう",
   "romaji": "kenkou hokenshou",
   "t": {
    "en": "health insurance card",
    "ko": "건강보험증",
    "es": "tarjeta del seguro médico",
    "zh": "健保卡"
   },
   "ex": {
    "jp": "保険証を見せる",
    "kana": "ほけんしょうをみせる",
    "romaji": "hokenshou o miseru",
    "t": {
     "en": "to show your insurance card",
     "ko": "보험증을 보여주다",
     "es": "mostrar la tarjeta del seguro",
     "zh": "出示健保卡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-40",
   "cat": "health",
   "jp": "パスポート",
   "kana": "パスポート",
   "romaji": "pasupooto",
   "t": {
    "en": "passport",
    "ko": "여권",
    "es": "pasaporte",
    "zh": "護照"
   },
   "ex": {
    "jp": "パスポートをなくす",
    "kana": "パスポートをなくす",
    "romaji": "pasupooto o nakusu",
    "t": {
     "en": "to lose your passport",
     "ko": "여권을 잃어버리다",
     "es": "perder el pasaporte",
     "zh": "弄丟護照"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-41",
   "cat": "health",
   "jp": "大使館",
   "kana": "たいしかん",
   "romaji": "taishikan",
   "t": {
    "en": "embassy",
    "ko": "대사관",
    "es": "embajada",
    "zh": "大使館"
   },
   "ex": {
    "jp": "大使館に連絡する",
    "kana": "たいしかんにれんらくする",
    "romaji": "taishikan ni renraku suru",
    "t": {
     "en": "to contact the embassy",
     "ko": "대사관에 연락하다",
     "es": "contactar con la embajada",
     "zh": "聯絡大使館"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-42",
   "cat": "health",
   "jp": "領事館",
   "kana": "りょうじかん",
   "romaji": "ryoujikan",
   "t": {
    "en": "consulate",
    "ko": "영사관",
    "es": "consulado",
    "zh": "領事館"
   },
   "ex": {
    "jp": "領事館を訪ねる",
    "kana": "りょうじかんをおとずれる",
    "romaji": "ryoujikan o otozureru",
    "t": {
     "en": "to visit the consulate",
     "ko": "영사관을 찾아가다",
     "es": "visitar el consulado",
     "zh": "前往領事館"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-43",
   "cat": "health",
   "jp": "遺失物",
   "kana": "いしつぶつ",
   "romaji": "ishitsubutsu",
   "t": {
    "en": "lost property",
    "ko": "유실물",
    "es": "objetos perdidos",
    "zh": "失物"
   },
   "ex": {
    "jp": "遺失物センターに聞く",
    "kana": "いしつぶつセンターにきく",
    "romaji": "ishitsubutsu sentaa ni kiku",
    "t": {
     "en": "to ask at lost and found",
     "ko": "유실물 센터에 묻다",
     "es": "preguntar en objetos perdidos",
     "zh": "問失物招領處"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-44",
   "cat": "health",
   "jp": "迷子",
   "kana": "まいご",
   "romaji": "maigo",
   "t": {
    "en": "lost person; lost child",
    "ko": "미아; 길 잃음",
    "es": "persona perdida",
    "zh": "走失"
   },
   "ex": {
    "jp": "迷子になる",
    "kana": "まいごになる",
    "romaji": "maigo ni naru",
    "t": {
     "en": "to get lost",
     "ko": "길을 잃다",
     "es": "perderse",
     "zh": "走失"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-45",
   "cat": "health",
   "jp": "助けて",
   "kana": "たすけて",
   "romaji": "tasukete",
   "t": {
    "en": "help!",
    "ko": "도와줘!",
    "es": "¡ayuda!",
    "zh": "救命！"
   },
   "ex": {
    "jp": "助けて!",
    "kana": "たすけて!",
    "romaji": "tasukete!",
    "t": {
     "en": "Help!",
     "ko": "도와줘!",
     "es": "¡Ayuda!",
     "zh": "救命！"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-46",
   "cat": "health",
   "jp": "応急処置",
   "kana": "おうきゅうしょち",
   "romaji": "oukyuushochi",
   "t": {
    "en": "first aid",
    "ko": "응급처치",
    "es": "primeros auxilios",
    "zh": "急救"
   },
   "ex": {
    "jp": "応急処置をする",
    "kana": "おうきゅうしょちをする",
    "romaji": "oukyuushochi o suru",
    "t": {
     "en": "to give first aid",
     "ko": "응급처치를 하다",
     "es": "dar primeros auxilios",
     "zh": "做急救"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-47",
   "cat": "health",
   "jp": "症状",
   "kana": "しょうじょう",
   "romaji": "shoujou",
   "t": {
    "en": "symptom",
    "ko": "증상",
    "es": "síntoma",
    "zh": "症狀"
   },
   "ex": {
    "jp": "症状を伝える",
    "kana": "しょうじょうをつたえる",
    "romaji": "shoujou o tsutaeru",
    "t": {
     "en": "to describe your symptoms",
     "ko": "증상을 말하다",
     "es": "describir los síntomas",
     "zh": "說明症狀"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-48",
   "cat": "health",
   "jp": "診察",
   "kana": "しんさつ",
   "romaji": "shinsatsu",
   "t": {
    "en": "medical examination",
    "ko": "진찰",
    "es": "consulta médica",
    "zh": "看診"
   },
   "ex": {
    "jp": "診察を受ける",
    "kana": "しんさつをうける",
    "romaji": "shinsatsu o ukeru",
    "t": {
     "en": "to get an examination",
     "ko": "진찰을 받다",
     "es": "recibir una consulta",
     "zh": "接受看診"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-49",
   "cat": "health",
   "jp": "入院",
   "kana": "にゅういん",
   "romaji": "nyuuin",
   "t": {
    "en": "hospitalization",
    "ko": "입원",
    "es": "hospitalización",
    "zh": "住院"
   },
   "ex": {
    "jp": "入院する",
    "kana": "にゅういんする",
    "romaji": "nyuuin suru",
    "t": {
     "en": "to be hospitalized",
     "ko": "입원하다",
     "es": "ser hospitalizado",
     "zh": "住院"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-health-50",
   "cat": "health",
   "jp": "ワクチン",
   "kana": "ワクチン",
   "romaji": "wakuchin",
   "t": {
    "en": "vaccine",
    "ko": "백신",
    "es": "vacuna",
    "zh": "疫苗"
   },
   "ex": {
    "jp": "ワクチンを打つ",
    "kana": "ワクチンをうつ",
    "romaji": "wakuchin o utsu",
    "t": {
     "en": "to get a vaccine",
     "ko": "백신을 맞다",
     "es": "ponerse la vacuna",
     "zh": "打疫苗"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-01",
   "cat": "people",
   "jp": "人",
   "kana": "ひと",
   "romaji": "hito",
   "t": {
    "en": "person",
    "ko": "사람",
    "es": "persona",
    "zh": "人"
   },
   "ex": {
    "jp": "人が多い",
    "kana": "ひとがおおい",
    "romaji": "hito ga ooi",
    "t": {
     "en": "there are many people",
     "ko": "사람이 많다",
     "es": "hay mucha gente",
     "zh": "人很多"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-02",
   "cat": "people",
   "jp": "友達",
   "kana": "ともだち",
   "romaji": "tomodachi",
   "t": {
    "en": "friend",
    "ko": "친구",
    "es": "amigo",
    "zh": "朋友"
   },
   "ex": {
    "jp": "友達と遊ぶ",
    "kana": "ともだちとあそぶ",
    "romaji": "tomodachi to asobu",
    "t": {
     "en": "to hang out with friends",
     "ko": "친구와 놀다",
     "es": "salir con amigos",
     "zh": "和朋友玩"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-03",
   "cat": "people",
   "jp": "家族",
   "kana": "かぞく",
   "romaji": "kazoku",
   "t": {
    "en": "family",
    "ko": "가족",
    "es": "familia",
    "zh": "家人"
   },
   "ex": {
    "jp": "家族と住む",
    "kana": "かぞくとすむ",
    "romaji": "kazoku to sumu",
    "t": {
     "en": "to live with family",
     "ko": "가족과 살다",
     "es": "vivir con la familia",
     "zh": "和家人住"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-04",
   "cat": "people",
   "jp": "お父さん",
   "kana": "おとうさん",
   "romaji": "otousan",
   "t": {
    "en": "father",
    "ko": "아버지",
    "es": "padre",
    "zh": "爸爸"
   },
   "ex": {
    "jp": "お父さんに電話する",
    "kana": "おとうさんにでんわする",
    "romaji": "otousan ni denwa suru",
    "t": {
     "en": "to call my father",
     "ko": "아버지에게 전화하다",
     "es": "llamar a mi padre",
     "zh": "打電話給爸爸"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-05",
   "cat": "people",
   "jp": "お母さん",
   "kana": "おかあさん",
   "romaji": "okaasan",
   "t": {
    "en": "mother",
    "ko": "어머니",
    "es": "madre",
    "zh": "媽媽"
   },
   "ex": {
    "jp": "お母さんに相談する",
    "kana": "おかあさんにそうだんする",
    "romaji": "okaasan ni soudan suru",
    "t": {
     "en": "to consult my mother",
     "ko": "어머니와 상의하다",
     "es": "consultar a mi madre",
     "zh": "和媽媽商量"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-people-06",
   "cat": "people",
   "jp": "兄",
   "kana": "あに",
   "romaji": "ani",
   "t": {
    "en": "older brother",
    "ko": "형; 오빠",
    "es": "hermano mayor",
    "zh": "哥哥"
   },
   "ex": {
    "jp": "兄がいる",
    "kana": "あにがいる",
    "romaji": "ani ga iru",
    "t": {
     "en": "to have an older brother",
     "ko": "형이 있다",
     "es": "tener un hermano mayor",
     "zh": "有哥哥"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-07",
   "cat": "people",
   "jp": "姉",
   "kana": "あね",
   "romaji": "ane",
   "t": {
    "en": "older sister",
    "ko": "누나; 언니",
    "es": "hermana mayor",
    "zh": "姊姊"
   },
   "ex": {
    "jp": "姉に似ている",
    "kana": "あねににている",
    "romaji": "ane ni nite iru",
    "t": {
     "en": "to look like one's older sister",
     "ko": "누나를 닮다",
     "es": "parecerse a mi hermana mayor",
     "zh": "像姊姊"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-08",
   "cat": "people",
   "jp": "弟",
   "kana": "おとうと",
   "romaji": "otouto",
   "t": {
    "en": "younger brother",
    "ko": "남동생",
    "es": "hermano menor",
    "zh": "弟弟"
   },
   "ex": {
    "jp": "弟と遊ぶ",
    "kana": "おとうととあそぶ",
    "romaji": "otouto to asobu",
    "t": {
     "en": "to play with my little brother",
     "ko": "남동생과 놀다",
     "es": "jugar con mi hermano menor",
     "zh": "和弟弟玩"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-09",
   "cat": "people",
   "jp": "妹",
   "kana": "いもうと",
   "romaji": "imouto",
   "t": {
    "en": "younger sister",
    "ko": "여동생",
    "es": "hermana menor",
    "zh": "妹妹"
   },
   "ex": {
    "jp": "妹が学生",
    "kana": "いもうとががくせい",
    "romaji": "imouto ga gakusei",
    "t": {
     "en": "my little sister is a student",
     "ko": "여동생이 학생이다",
     "es": "mi hermana menor es estudiante",
     "zh": "妹妹是學生"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-10",
   "cat": "people",
   "jp": "おじいさん",
   "kana": "おじいさん",
   "romaji": "ojiisan",
   "t": {
    "en": "grandfather",
    "ko": "할아버지",
    "es": "abuelo",
    "zh": "爺爺"
   },
   "ex": {
    "jp": "おじいさんの家",
    "kana": "おじいさんのいえ",
    "romaji": "ojiisan no ie",
    "t": {
     "en": "my grandfather's house",
     "ko": "할아버지 집",
     "es": "la casa de mi abuelo",
     "zh": "爺爺家"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-11",
   "cat": "people",
   "jp": "おばあさん",
   "kana": "おばあさん",
   "romaji": "obaasan",
   "t": {
    "en": "grandmother",
    "ko": "할머니",
    "es": "abuela",
    "zh": "奶奶"
   },
   "ex": {
    "jp": "おばあさんと散歩",
    "kana": "おばあさんとさんぽ",
    "romaji": "obaasan to sanpo",
    "t": {
     "en": "a walk with grandma",
     "ko": "할머니와 산책",
     "es": "un paseo con la abuela",
     "zh": "和奶奶散步"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-12",
   "cat": "people",
   "jp": "夫",
   "kana": "おっと",
   "romaji": "otto",
   "t": {
    "en": "husband",
    "ko": "남편",
    "es": "marido",
    "zh": "丈夫"
   },
   "ex": {
    "jp": "夫と話す",
    "kana": "おっととはなす",
    "romaji": "otto to hanasu",
    "t": {
     "en": "to talk with my husband",
     "ko": "남편과 이야기하다",
     "es": "hablar con mi marido",
     "zh": "和丈夫說話"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-13",
   "cat": "people",
   "jp": "妻",
   "kana": "つま",
   "romaji": "tsuma",
   "t": {
    "en": "wife",
    "ko": "아내",
    "es": "esposa",
    "zh": "妻子"
   },
   "ex": {
    "jp": "妻を紹介する",
    "kana": "つまをしょうかいする",
    "romaji": "tsuma o shoukai suru",
    "t": {
     "en": "to introduce my wife",
     "ko": "아내를 소개하다",
     "es": "presentar a mi esposa",
     "zh": "介紹妻子"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-14",
   "cat": "people",
   "jp": "子供",
   "kana": "こども",
   "romaji": "kodomo",
   "t": {
    "en": "child",
    "ko": "아이",
    "es": "niño",
    "zh": "小孩"
   },
   "ex": {
    "jp": "子供と遊ぶ",
    "kana": "こどもとあそぶ",
    "romaji": "kodomo to asobu",
    "t": {
     "en": "to play with children",
     "ko": "아이와 놀다",
     "es": "jugar con los niños",
     "zh": "和孩子玩"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-15",
   "cat": "people",
   "jp": "赤ちゃん",
   "kana": "あかちゃん",
   "romaji": "akachan",
   "t": {
    "en": "baby",
    "ko": "아기",
    "es": "bebé",
    "zh": "寶寶"
   },
   "ex": {
    "jp": "赤ちゃんが寝る",
    "kana": "あかちゃんがねる",
    "romaji": "akachan ga neru",
    "t": {
     "en": "the baby sleeps",
     "ko": "아기가 자다",
     "es": "el bebé duerme",
     "zh": "寶寶在睡"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-16",
   "cat": "people",
   "jp": "男",
   "kana": "おとこ",
   "romaji": "otoko",
   "t": {
    "en": "man",
    "ko": "남자",
    "es": "hombre",
    "zh": "男人"
   },
   "ex": {
    "jp": "男の人が待つ",
    "kana": "おとこのひとがまつ",
    "romaji": "otoko no hito ga matsu",
    "t": {
     "en": "a man is waiting",
     "ko": "남자가 기다리다",
     "es": "un hombre espera",
     "zh": "有個男人在等"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-17",
   "cat": "people",
   "jp": "女",
   "kana": "おんな",
   "romaji": "onna",
   "t": {
    "en": "woman",
    "ko": "여자",
    "es": "mujer",
    "zh": "女人"
   },
   "ex": {
    "jp": "女の人が話す",
    "kana": "おんなのひとがはなす",
    "romaji": "onna no hito ga hanasu",
    "t": {
     "en": "a woman is speaking",
     "ko": "여자가 말하다",
     "es": "una mujer habla",
     "zh": "有位女子在說話"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-18",
   "cat": "people",
   "jp": "先生",
   "kana": "せんせい",
   "romaji": "sensei",
   "t": {
    "en": "teacher",
    "ko": "선생님",
    "es": "profesor",
    "zh": "老師"
   },
   "ex": {
    "jp": "先生に質問する",
    "kana": "せんせいにしつもんする",
    "romaji": "sensei ni shitsumon suru",
    "t": {
     "en": "to ask the teacher a question",
     "ko": "선생님께 질문하다",
     "es": "hacer una pregunta al profesor",
     "zh": "問老師問題"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-19",
   "cat": "people",
   "jp": "学生",
   "kana": "がくせい",
   "romaji": "gakusei",
   "t": {
    "en": "student",
    "ko": "학생",
    "es": "estudiante",
    "zh": "學生"
   },
   "ex": {
    "jp": "大学生",
    "kana": "だいがくせい",
    "romaji": "daigakusei",
    "t": {
     "en": "a university student",
     "ko": "대학생",
     "es": "un estudiante universitario",
     "zh": "大學生"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-20",
   "cat": "people",
   "jp": "社長",
   "kana": "しゃちょう",
   "romaji": "shachou",
   "t": {
    "en": "company president",
    "ko": "사장",
    "es": "presidente de la empresa",
    "zh": "社長"
   },
   "ex": {
    "jp": "社長に会う",
    "kana": "しゃちょうにあう",
    "romaji": "shachou ni au",
    "t": {
     "en": "to meet the company president",
     "ko": "사장을 만나다",
     "es": "reunirse con el presidente",
     "zh": "見社長"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-21",
   "cat": "people",
   "jp": "同僚",
   "kana": "どうりょう",
   "romaji": "douryou",
   "t": {
    "en": "colleague",
    "ko": "동료",
    "es": "colega",
    "zh": "同事"
   },
   "ex": {
    "jp": "同僚とランチ",
    "kana": "どうりょうとランチ",
    "romaji": "douryou to ranchi",
    "t": {
     "en": "lunch with colleagues",
     "ko": "동료와 점심",
     "es": "almuerzo con compañeros",
     "zh": "和同事吃午餐"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-22",
   "cat": "people",
   "jp": "上司",
   "kana": "じょうし",
   "romaji": "joushi",
   "t": {
    "en": "boss",
    "ko": "상사",
    "es": "jefe",
    "zh": "上司"
   },
   "ex": {
    "jp": "上司に相談する",
    "kana": "じょうしにそうだんする",
    "romaji": "joushi ni soudan suru",
    "t": {
     "en": "to consult one's boss",
     "ko": "상사와 상담하다",
     "es": "consultar a mi jefe",
     "zh": "和上司商量"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-23",
   "cat": "people",
   "jp": "部下",
   "kana": "ぶか",
   "romaji": "buka",
   "t": {
    "en": "subordinate",
    "ko": "부하",
    "es": "subordinado",
    "zh": "下屬"
   },
   "ex": {
    "jp": "部下を褒める",
    "kana": "ぶかをほめる",
    "romaji": "buka o homeru",
    "t": {
     "en": "to praise a subordinate",
     "ko": "부하를 칭찬하다",
     "es": "elogiar a un subordinado",
     "zh": "稱讚下屬"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-24",
   "cat": "people",
   "jp": "先輩",
   "kana": "せんぱい",
   "romaji": "senpai",
   "t": {
    "en": "senior",
    "ko": "선배",
    "es": "senpai; veterano",
    "zh": "前輩"
   },
   "ex": {
    "jp": "先輩に聞く",
    "kana": "せんぱいにきく",
    "romaji": "senpai ni kiku",
    "t": {
     "en": "to ask a senior",
     "ko": "선배에게 묻다",
     "es": "preguntar a un senpai",
     "zh": "問前輩"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-25",
   "cat": "people",
   "jp": "後輩",
   "kana": "こうはい",
   "romaji": "kouhai",
   "t": {
    "en": "junior",
    "ko": "후배",
    "es": "kouhai; principiante",
    "zh": "後輩"
   },
   "ex": {
    "jp": "後輩を助ける",
    "kana": "こうはいをたすける",
    "romaji": "kouhai o tasukeru",
    "t": {
     "en": "to help a junior",
     "ko": "후배를 돕다",
     "es": "ayudar a un kouhai",
     "zh": "幫助後輩"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-26",
   "cat": "people",
   "jp": "名前",
   "kana": "なまえ",
   "romaji": "namae",
   "t": {
    "en": "name",
    "ko": "이름",
    "es": "nombre",
    "zh": "名字"
   },
   "ex": {
    "jp": "名前を呼ぶ",
    "kana": "なまえをよぶ",
    "romaji": "namae o yobu",
    "t": {
     "en": "to call someone's name",
     "ko": "이름을 부르다",
     "es": "llamar por su nombre",
     "zh": "叫名字"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-27",
   "cat": "people",
   "jp": "挨拶",
   "kana": "あいさつ",
   "romaji": "aisatsu",
   "t": {
    "en": "greeting",
    "ko": "인사",
    "es": "saludo",
    "zh": "打招呼"
   },
   "ex": {
    "jp": "挨拶をする",
    "kana": "あいさつをする",
    "romaji": "aisatsu o suru",
    "t": {
     "en": "to greet someone",
     "ko": "인사하다",
     "es": "saludar",
     "zh": "打招呼"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-28",
   "cat": "people",
   "jp": "自己紹介",
   "kana": "じこしょうかい",
   "romaji": "jikoshoukai",
   "t": {
    "en": "self-introduction",
    "ko": "자기소개",
    "es": "presentación personal",
    "zh": "自我介紹"
   },
   "ex": {
    "jp": "自己紹介をする",
    "kana": "じこしょうかいをする",
    "romaji": "jikoshoukai o suru",
    "t": {
     "en": "to introduce yourself",
     "ko": "자기소개를 하다",
     "es": "presentarse",
     "zh": "自我介紹"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-29",
   "cat": "people",
   "jp": "会話",
   "kana": "かいわ",
   "romaji": "kaiwa",
   "t": {
    "en": "conversation",
    "ko": "대화",
    "es": "conversación",
    "zh": "對話"
   },
   "ex": {
    "jp": "会話を続ける",
    "kana": "かいわをつづける",
    "romaji": "kaiwa o tsuzukeru",
    "t": {
     "en": "to keep a conversation going",
     "ko": "대화를 이어가다",
     "es": "seguir la conversación",
     "zh": "繼續對話"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-30",
   "cat": "people",
   "jp": "話",
   "kana": "はなし",
   "romaji": "hanashi",
   "t": {
    "en": "talk; story",
    "ko": "이야기",
    "es": "historia; charla",
    "zh": "故事；話"
   },
   "ex": {
    "jp": "話を聞く",
    "kana": "はなしをきく",
    "romaji": "hanashi o kiku",
    "t": {
     "en": "to listen to someone's story",
     "ko": "이야기를 듣다",
     "es": "escuchar una historia",
     "zh": "聽人說話"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-31",
   "cat": "people",
   "jp": "声",
   "kana": "こえ",
   "romaji": "koe",
   "t": {
    "en": "voice",
    "ko": "목소리",
    "es": "voz",
    "zh": "聲音"
   },
   "ex": {
    "jp": "声が大きい",
    "kana": "こえがおおきい",
    "romaji": "koe ga ookii",
    "t": {
     "en": "to have a loud voice",
     "ko": "목소리가 크다",
     "es": "tener voz fuerte",
     "zh": "聲音很大"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-32",
   "cat": "people",
   "jp": "笑顔",
   "kana": "えがお",
   "romaji": "egao",
   "t": {
    "en": "smile",
    "ko": "미소; 웃는 얼굴",
    "es": "sonrisa",
    "zh": "笑容"
   },
   "ex": {
    "jp": "笑顔で挨拶する",
    "kana": "えがおであいさつする",
    "romaji": "egao de aisatsu suru",
    "t": {
     "en": "to greet with a smile",
     "ko": "웃으며 인사하다",
     "es": "saludar con una sonrisa",
     "zh": "微笑打招呼"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-33",
   "cat": "people",
   "jp": "気持ち",
   "kana": "きもち",
   "romaji": "kimochi",
   "t": {
    "en": "feeling",
    "ko": "기분; 마음",
    "es": "sentimiento",
    "zh": "心情"
   },
   "ex": {
    "jp": "気持ちを伝える",
    "kana": "きもちをつたえる",
    "romaji": "kimochi o tsutaeru",
    "t": {
     "en": "to express your feelings",
     "ko": "마음을 전하다",
     "es": "expresar los sentimientos",
     "zh": "表達心意"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-34",
   "cat": "people",
   "jp": "気分",
   "kana": "きぶん",
   "romaji": "kibun",
   "t": {
    "en": "mood",
    "ko": "기분",
    "es": "ánimo",
    "zh": "心情"
   },
   "ex": {
    "jp": "気分がいい",
    "kana": "きぶんがいい",
    "romaji": "kibun ga ii",
    "t": {
     "en": "to feel good",
     "ko": "기분이 좋다",
     "es": "sentirse bien",
     "zh": "心情好"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-35",
   "cat": "people",
   "jp": "意見",
   "kana": "いけん",
   "romaji": "iken",
   "t": {
    "en": "opinion",
    "ko": "의견",
    "es": "opinión",
    "zh": "意見"
   },
   "ex": {
    "jp": "意見を言う",
    "kana": "いけんをいう",
    "romaji": "iken o iu",
    "t": {
     "en": "to give one's opinion",
     "ko": "의견을 말하다",
     "es": "dar la opinión",
     "zh": "發表意見"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-36",
   "cat": "people",
   "jp": "約束",
   "kana": "やくそく",
   "romaji": "yakusoku",
   "t": {
    "en": "promise; appointment",
    "ko": "약속",
    "es": "promesa; cita",
    "zh": "約定"
   },
   "ex": {
    "jp": "約束を守る",
    "kana": "やくそくをまもる",
    "romaji": "yakusoku o mamoru",
    "t": {
     "en": "to keep a promise",
     "ko": "약속을 지키다",
     "es": "cumplir una promesa",
     "zh": "遵守約定"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-37",
   "cat": "people",
   "jp": "パーティー",
   "kana": "パーティー",
   "romaji": "paatii",
   "t": {
    "en": "party",
    "ko": "파티",
    "es": "fiesta",
    "zh": "派對"
   },
   "ex": {
    "jp": "パーティーに招待する",
    "kana": "パーティーにしょうたいする",
    "romaji": "paatii ni shoutai suru",
    "t": {
     "en": "to invite to a party",
     "ko": "파티에 초대하다",
     "es": "invitar a una fiesta",
     "zh": "邀請參加派對"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-38",
   "cat": "people",
   "jp": "プレゼント",
   "kana": "プレゼント",
   "romaji": "purezento",
   "t": {
    "en": "present; gift",
    "ko": "선물",
    "es": "regalo",
    "zh": "禮物"
   },
   "ex": {
    "jp": "プレゼントを選ぶ",
    "kana": "プレゼントをえらぶ",
    "romaji": "purezento o erabu",
    "t": {
     "en": "to choose a present",
     "ko": "선물을 고르다",
     "es": "elegir un regalo",
     "zh": "挑禮物"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-39",
   "cat": "people",
   "jp": "お祝い",
   "kana": "おいわい",
   "romaji": "oiwai",
   "t": {
    "en": "celebration; congratulations",
    "ko": "축하",
    "es": "felicitación; celebración",
    "zh": "祝賀"
   },
   "ex": {
    "jp": "お祝いを贈る",
    "kana": "おいわいをおくる",
    "romaji": "oiwai o okuru",
    "t": {
     "en": "to give a celebratory gift",
     "ko": "축하 선물을 보내다",
     "es": "enviar un regalo de felicitación",
     "zh": "送賀禮"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-40",
   "cat": "people",
   "jp": "お礼",
   "kana": "おれい",
   "romaji": "orei",
   "t": {
    "en": "thanks; expression of gratitude",
    "ko": "감사 인사",
    "es": "agradecimiento",
    "zh": "道謝"
   },
   "ex": {
    "jp": "お礼を言う",
    "kana": "おれいをいう",
    "romaji": "orei o iu",
    "t": {
     "en": "to say thank you",
     "ko": "감사 인사를 하다",
     "es": "dar las gracias",
     "zh": "道謝"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-41",
   "cat": "people",
   "jp": "お詫び",
   "kana": "おわび",
   "romaji": "owabi",
   "t": {
    "en": "apology",
    "ko": "사과",
    "es": "disculpa",
    "zh": "道歉"
   },
   "ex": {
    "jp": "お詫びをする",
    "kana": "おわびをする",
    "romaji": "owabi o suru",
    "t": {
     "en": "to apologize",
     "ko": "사과하다",
     "es": "disculparse",
     "zh": "道歉"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-42",
   "cat": "people",
   "jp": "恋人",
   "kana": "こいびと",
   "romaji": "koibito",
   "t": {
    "en": "lover; partner",
    "ko": "연인",
    "es": "pareja; amor",
    "zh": "戀人"
   },
   "ex": {
    "jp": "恋人と過ごす",
    "kana": "こいびととすごす",
    "romaji": "koibito to sugosu",
    "t": {
     "en": "to spend time with one's partner",
     "ko": "연인과 시간을 보내다",
     "es": "pasar tiempo con tu pareja",
     "zh": "和戀人共度"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-43",
   "cat": "people",
   "jp": "彼氏",
   "kana": "かれし",
   "romaji": "kareshi",
   "t": {
    "en": "boyfriend",
    "ko": "남자친구",
    "es": "novio",
    "zh": "男朋友"
   },
   "ex": {
    "jp": "彼氏ができた",
    "kana": "かれしができた",
    "romaji": "kareshi ga dekita",
    "t": {
     "en": "to get a boyfriend",
     "ko": "남자친구가 생기다",
     "es": "tener novio",
     "zh": "交到男朋友"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-44",
   "cat": "people",
   "jp": "彼女",
   "kana": "かのじょ",
   "romaji": "kanojo",
   "t": {
    "en": "girlfriend; she",
    "ko": "여자친구; 그녀",
    "es": "novia; ella",
    "zh": "女朋友；她"
   },
   "ex": {
    "jp": "彼女と会う",
    "kana": "かのじょにあう",
    "romaji": "kanojo ni au",
    "t": {
     "en": "to meet my girlfriend",
     "ko": "여자친구를 만나다",
     "es": "quedar con mi novia",
     "zh": "和女朋友見面"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-45",
   "cat": "people",
   "jp": "結婚",
   "kana": "けっこん",
   "romaji": "kekkon",
   "t": {
    "en": "marriage",
    "ko": "결혼",
    "es": "matrimonio; boda",
    "zh": "結婚"
   },
   "ex": {
    "jp": "結婚を祝う",
    "kana": "けっこんをいわう",
    "romaji": "kekkon o iwau",
    "t": {
     "en": "to celebrate a marriage",
     "ko": "결혼을 축하하다",
     "es": "celebrar una boda",
     "zh": "慶祝結婚"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-46",
   "cat": "people",
   "jp": "デート",
   "kana": "デート",
   "romaji": "deeto",
   "t": {
    "en": "date (outing)",
    "ko": "데이트",
    "es": "cita",
    "zh": "約會"
   },
   "ex": {
    "jp": "デートに誘う",
    "kana": "デートにさそう",
    "romaji": "deeto ni sasou",
    "t": {
     "en": "to ask someone on a date",
     "ko": "데이트 신청하다",
     "es": "invitar a una cita",
     "zh": "約會邀請"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-47",
   "cat": "people",
   "jp": "近所",
   "kana": "きんじょ",
   "romaji": "kinjo",
   "t": {
    "en": "neighborhood; neighbors",
    "ko": "이웃; 근처",
    "es": "vecindario; vecinos",
    "zh": "鄰居；附近"
   },
   "ex": {
    "jp": "近所の人に会う",
    "kana": "きんじょのひとにあう",
    "romaji": "kinjo no hito ni au",
    "t": {
     "en": "to meet a neighbor",
     "ko": "이웃을 만나다",
     "es": "encontrarse con un vecino",
     "zh": "遇到鄰居"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-48",
   "cat": "people",
   "jp": "知り合い",
   "kana": "しりあい",
   "romaji": "shiriai",
   "t": {
    "en": "acquaintance",
    "ko": "아는 사람",
    "es": "conocido",
    "zh": "認識的人"
   },
   "ex": {
    "jp": "知り合いが増える",
    "kana": "しりあいがふえる",
    "romaji": "shiriai ga fueru",
    "t": {
     "en": "to get more acquaintances",
     "ko": "아는 사람이 늘다",
     "es": "hacer más conocidos",
     "zh": "認識更多人"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-49",
   "cat": "people",
   "jp": "仲間",
   "kana": "なかま",
   "romaji": "nakama",
   "t": {
    "en": "companion; fellow",
    "ko": "동료; 친구",
    "es": "compañero",
    "zh": "夥伴"
   },
   "ex": {
    "jp": "仲間と協力する",
    "kana": "なかまときょうりょくする",
    "romaji": "nakama to kyouryoku suru",
    "t": {
     "en": "to cooperate with friends",
     "ko": "동료와 협력하다",
     "es": "cooperar con los compañeros",
     "zh": "和夥伴合作"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-people-50",
   "cat": "people",
   "jp": "関係",
   "kana": "かんけい",
   "romaji": "kankei",
   "t": {
    "en": "relationship",
    "ko": "관계",
    "es": "relación",
    "zh": "關係"
   },
   "ex": {
    "jp": "関係が深まる",
    "kana": "かんけいがふかまる",
    "romaji": "kankei ga fukamaru",
    "t": {
     "en": "a relationship deepens",
     "ko": "관계가 깊어지다",
     "es": "la relación se profundiza",
     "zh": "關係加深"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-01",
   "cat": "work",
   "jp": "仕事",
   "kana": "しごと",
   "romaji": "shigoto",
   "t": {
    "en": "work; job",
    "ko": "일; 직업",
    "es": "trabajo",
    "zh": "工作"
   },
   "ex": {
    "jp": "仕事が終わる",
    "kana": "しごとがおわる",
    "romaji": "shigoto ga owaru",
    "t": {
     "en": "work finishes",
     "ko": "일이 끝나다",
     "es": "el trabajo termina",
     "zh": "工作結束"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-02",
   "cat": "work",
   "jp": "会社",
   "kana": "かいしゃ",
   "romaji": "kaisha",
   "t": {
    "en": "company",
    "ko": "회사",
    "es": "empresa",
    "zh": "公司"
   },
   "ex": {
    "jp": "会社に行く",
    "kana": "かいしゃにいく",
    "romaji": "kaisha ni iku",
    "t": {
     "en": "to go to the office",
     "ko": "회사에 가다",
     "es": "ir a la oficina",
     "zh": "去公司"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-03",
   "cat": "work",
   "jp": "会社員",
   "kana": "かいしゃいん",
   "romaji": "kaishain",
   "t": {
    "en": "company employee",
    "ko": "회사원",
    "es": "empleado de empresa",
    "zh": "上班族"
   },
   "ex": {
    "jp": "会社員になる",
    "kana": "かいしゃいんになる",
    "romaji": "kaishain ni naru",
    "t": {
     "en": "to become a company employee",
     "ko": "회사원이 되다",
     "es": "hacerse empleado de empresa",
     "zh": "成為上班族"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-04",
   "cat": "work",
   "jp": "会議",
   "kana": "かいぎ",
   "romaji": "kaigi",
   "t": {
    "en": "meeting",
    "ko": "회의",
    "es": "reunión",
    "zh": "會議"
   },
   "ex": {
    "jp": "会議が始まる",
    "kana": "かいぎがはじまる",
    "romaji": "kaigi ga hajimaru",
    "t": {
     "en": "the meeting starts",
     "ko": "회의가 시작되다",
     "es": "empieza la reunión",
     "zh": "會議開始"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-05",
   "cat": "work",
   "jp": "資料",
   "kana": "しりょう",
   "romaji": "shiryou",
   "t": {
    "en": "materials; documents",
    "ko": "자료",
    "es": "materiales",
    "zh": "資料"
   },
   "ex": {
    "jp": "資料を準備する",
    "kana": "しりょうをじゅんびする",
    "romaji": "shiryou o junbi suru",
    "t": {
     "en": "to prepare materials",
     "ko": "자료를 준비하다",
     "es": "preparar los materiales",
     "zh": "準備資料"
    }
   },
   "tier": "sample"
  },
  {
   "id": "vc-work-06",
   "cat": "work",
   "jp": "書類",
   "kana": "しょるい",
   "romaji": "shorui",
   "t": {
    "en": "documents; paperwork",
    "ko": "서류",
    "es": "documentos",
    "zh": "文件"
   },
   "ex": {
    "jp": "書類を出す",
    "kana": "しょるいをだす",
    "romaji": "shorui o dasu",
    "t": {
     "en": "to submit documents",
     "ko": "서류를 내다",
     "es": "entregar los documentos",
     "zh": "提交文件"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-07",
   "cat": "work",
   "jp": "メール",
   "kana": "メール",
   "romaji": "meeru",
   "t": {
    "en": "email",
    "ko": "메일",
    "es": "correo electrónico",
    "zh": "電子郵件"
   },
   "ex": {
    "jp": "メールをチェックする",
    "kana": "メールをチェックする",
    "romaji": "meeru o chekku suru",
    "t": {
     "en": "to check email",
     "ko": "메일을 확인하다",
     "es": "revisar el correo",
     "zh": "查看郵件"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-08",
   "cat": "work",
   "jp": "電話",
   "kana": "でんわ",
   "romaji": "denwa",
   "t": {
    "en": "telephone; phone call",
    "ko": "전화",
    "es": "teléfono; llamada",
    "zh": "電話"
   },
   "ex": {
    "jp": "電話をかける",
    "kana": "でんわをかける",
    "romaji": "denwa o kakeru",
    "t": {
     "en": "to make a phone call",
     "ko": "전화를 걸다",
     "es": "hacer una llamada",
     "zh": "打電話"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-09",
   "cat": "work",
   "jp": "番号",
   "kana": "ばんごう",
   "romaji": "bangou",
   "t": {
    "en": "number",
    "ko": "번호",
    "es": "número",
    "zh": "號碼"
   },
   "ex": {
    "jp": "電話番号を教える",
    "kana": "でんわばんごうをおしえる",
    "romaji": "denwa bangou o oshieru",
    "t": {
     "en": "to give a phone number",
     "ko": "전화번호를 알려주다",
     "es": "dar el número de teléfono",
     "zh": "告知電話號碼"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-10",
   "cat": "work",
   "jp": "パソコン",
   "kana": "パソコン",
   "romaji": "pasokon",
   "t": {
    "en": "computer; laptop",
    "ko": "컴퓨터",
    "es": "ordenador",
    "zh": "電腦"
   },
   "ex": {
    "jp": "パソコンを開く",
    "kana": "パソコンをひらく",
    "romaji": "pasokon o hiraku",
    "t": {
     "en": "to open a laptop",
     "ko": "노트북을 열다",
     "es": "abrir el ordenador",
     "zh": "打開電腦"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-11",
   "cat": "work",
   "jp": "スマホ",
   "kana": "スマホ",
   "romaji": "sumaho",
   "t": {
    "en": "smartphone",
    "ko": "스마트폰",
    "es": "móvil; smartphone",
    "zh": "智慧型手機"
   },
   "ex": {
    "jp": "スマホを充電する",
    "kana": "スマホをじゅうでんする",
    "romaji": "sumaho o juuden suru",
    "t": {
     "en": "to charge a smartphone",
     "ko": "스마트폰을 충전하다",
     "es": "cargar el móvil",
     "zh": "幫手機充電"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-12",
   "cat": "work",
   "jp": "アプリ",
   "kana": "アプリ",
   "romaji": "apuri",
   "t": {
    "en": "app",
    "ko": "앱",
    "es": "aplicación",
    "zh": "應用程式"
   },
   "ex": {
    "jp": "アプリを入れる",
    "kana": "アプリをいれる",
    "romaji": "apuri o ireru",
    "t": {
     "en": "to install an app",
     "ko": "앱을 설치하다",
     "es": "instalar una aplicación",
     "zh": "安裝應用程式"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-13",
   "cat": "work",
   "jp": "画面",
   "kana": "がめん",
   "romaji": "gamen",
   "t": {
    "en": "screen",
    "ko": "화면",
    "es": "pantalla",
    "zh": "螢幕"
   },
   "ex": {
    "jp": "画面を見る",
    "kana": "がめんをみる",
    "romaji": "gamen o miru",
    "t": {
     "en": "to look at the screen",
     "ko": "화면을 보다",
     "es": "mirar la pantalla",
     "zh": "看螢幕"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-14",
   "cat": "work",
   "jp": "写真",
   "kana": "しゃしん",
   "romaji": "shashin",
   "t": {
    "en": "photo",
    "ko": "사진",
    "es": "foto",
    "zh": "照片"
   },
   "ex": {
    "jp": "写真を撮る",
    "kana": "しゃしんをとる",
    "romaji": "shashin o toru",
    "t": {
     "en": "to take a photo",
     "ko": "사진을 찍다",
     "es": "hacer una foto",
     "zh": "拍照"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-15",
   "cat": "work",
   "jp": "動画",
   "kana": "どうが",
   "romaji": "douga",
   "t": {
    "en": "video",
    "ko": "동영상",
    "es": "vídeo",
    "zh": "影片"
   },
   "ex": {
    "jp": "動画を見る",
    "kana": "どうがをみる",
    "romaji": "douga o miru",
    "t": {
     "en": "to watch a video",
     "ko": "영상을 보다",
     "es": "ver un vídeo",
     "zh": "看影片"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-16",
   "cat": "work",
   "jp": "音声",
   "kana": "おんせい",
   "romaji": "onsei",
   "t": {
    "en": "audio; voice",
    "ko": "음성",
    "es": "audio; voz",
    "zh": "音訊"
   },
   "ex": {
    "jp": "音声を聞く",
    "kana": "おんせいをきく",
    "romaji": "onsei o kiku",
    "t": {
     "en": "to listen to audio",
     "ko": "음성을 듣다",
     "es": "escuchar el audio",
     "zh": "聽音訊"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-17",
   "cat": "work",
   "jp": "文字",
   "kana": "もじ",
   "romaji": "moji",
   "t": {
    "en": "character; letter",
    "ko": "글자",
    "es": "letra; carácter",
    "zh": "字"
   },
   "ex": {
    "jp": "文字が小さい",
    "kana": "もじがちいさい",
    "romaji": "moji ga chiisai",
    "t": {
     "en": "the letters are small",
     "ko": "글자가 작다",
     "es": "las letras son pequeñas",
     "zh": "字太小"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-18",
   "cat": "work",
   "jp": "言葉",
   "kana": "ことば",
   "romaji": "kotoba",
   "t": {
    "en": "word; language",
    "ko": "말; 단어",
    "es": "palabra; idioma",
    "zh": "詞彙；語言"
   },
   "ex": {
    "jp": "言葉を覚える",
    "kana": "ことばをおぼえる",
    "romaji": "kotoba o oboeru",
    "t": {
     "en": "to learn words",
     "ko": "말을 익히다",
     "es": "aprender palabras",
     "zh": "學詞彙"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-19",
   "cat": "work",
   "jp": "日本語",
   "kana": "にほんご",
   "romaji": "nihongo",
   "t": {
    "en": "Japanese language",
    "ko": "일본어",
    "es": "japonés (idioma)",
    "zh": "日語"
   },
   "ex": {
    "jp": "日本語を勉強する",
    "kana": "にほんごをべんきょうする",
    "romaji": "nihongo o benkyou suru",
    "t": {
     "en": "to study Japanese",
     "ko": "일본어를 공부하다",
     "es": "estudiar japonés",
     "zh": "學日語"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-20",
   "cat": "work",
   "jp": "英語",
   "kana": "えいご",
   "romaji": "eigo",
   "t": {
    "en": "English language",
    "ko": "영어",
    "es": "inglés (idioma)",
    "zh": "英語"
   },
   "ex": {
    "jp": "英語で話す",
    "kana": "えいごではなす",
    "romaji": "eigo de hanasu",
    "t": {
     "en": "to speak in English",
     "ko": "영어로 말하다",
     "es": "hablar en inglés",
     "zh": "用英語說"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-21",
   "cat": "work",
   "jp": "意味",
   "kana": "いみ",
   "romaji": "imi",
   "t": {
    "en": "meaning",
    "ko": "뜻; 의미",
    "es": "significado",
    "zh": "意思"
   },
   "ex": {
    "jp": "意味を調べる",
    "kana": "いみをしらべる",
    "romaji": "imi o shiraberu",
    "t": {
     "en": "to look up the meaning",
     "ko": "뜻을 찾아보다",
     "es": "buscar el significado",
     "zh": "查意思"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-22",
   "cat": "work",
   "jp": "使い方",
   "kana": "つかいかた",
   "romaji": "tsukaikata",
   "t": {
    "en": "how to use",
    "ko": "사용법",
    "es": "modo de uso",
    "zh": "用法"
   },
   "ex": {
    "jp": "使い方を教える",
    "kana": "つかいかたをおしえる",
    "romaji": "tsukaikata o oshieru",
    "t": {
     "en": "to explain how to use it",
     "ko": "사용법을 알려주다",
     "es": "explicar cómo se usa",
     "zh": "說明用法"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-23",
   "cat": "work",
   "jp": "設定",
   "kana": "せってい",
   "romaji": "settei",
   "t": {
    "en": "settings; setup",
    "ko": "설정",
    "es": "configuración",
    "zh": "設定"
   },
   "ex": {
    "jp": "設定を変える",
    "kana": "せっていをかえる",
    "romaji": "settei o kaeru",
    "t": {
     "en": "to change the settings",
     "ko": "설정을 바꾸다",
     "es": "cambiar la configuración",
     "zh": "更改設定"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-24",
   "cat": "work",
   "jp": "登録",
   "kana": "とうろく",
   "romaji": "touroku",
   "t": {
    "en": "registration",
    "ko": "등록",
    "es": "registro",
    "zh": "註冊"
   },
   "ex": {
    "jp": "会員登録をする",
    "kana": "かいいんとうろくをする",
    "romaji": "kaiin touroku o suru",
    "t": {
     "en": "to sign up as a member",
     "ko": "회원가입하다",
     "es": "registrarse como miembro",
     "zh": "註冊會員"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-25",
   "cat": "work",
   "jp": "ログイン",
   "kana": "ログイン",
   "romaji": "roguin",
   "t": {
    "en": "login",
    "ko": "로그인",
    "es": "inicio de sesión",
    "zh": "登入"
   },
   "ex": {
    "jp": "ログインする",
    "kana": "ログインする",
    "romaji": "roguin suru",
    "t": {
     "en": "to log in",
     "ko": "로그인하다",
     "es": "iniciar sesión",
     "zh": "登入"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-26",
   "cat": "work",
   "jp": "パスワード",
   "kana": "パスワード",
   "romaji": "pasuwaado",
   "t": {
    "en": "password",
    "ko": "비밀번호",
    "es": "contraseña",
    "zh": "密碼"
   },
   "ex": {
    "jp": "パスワードを入れる",
    "kana": "パスワードをいれる",
    "romaji": "pasuwaado o ireru",
    "t": {
     "en": "to enter a password",
     "ko": "비밀번호를 입력하다",
     "es": "introducir la contraseña",
     "zh": "輸入密碼"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-27",
   "cat": "work",
   "jp": "ファイル",
   "kana": "ファイル",
   "romaji": "fairu",
   "t": {
    "en": "file",
    "ko": "파일",
    "es": "archivo",
    "zh": "檔案"
   },
   "ex": {
    "jp": "ファイルを送る",
    "kana": "ファイルをおくる",
    "romaji": "fairu o okuru",
    "t": {
     "en": "to send a file",
     "ko": "파일을 보내다",
     "es": "enviar un archivo",
     "zh": "傳送檔案"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-28",
   "cat": "work",
   "jp": "フォルダ",
   "kana": "フォルダ",
   "romaji": "foruda",
   "t": {
    "en": "folder",
    "ko": "폴더",
    "es": "carpeta",
    "zh": "資料夾"
   },
   "ex": {
    "jp": "フォルダを作る",
    "kana": "フォルダをつくる",
    "romaji": "foruda o tsukuru",
    "t": {
     "en": "to create a folder",
     "ko": "폴더를 만들다",
     "es": "crear una carpeta",
     "zh": "建立資料夾"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-29",
   "cat": "work",
   "jp": "データ",
   "kana": "データ",
   "romaji": "deeta",
   "t": {
    "en": "data",
    "ko": "데이터",
    "es": "datos",
    "zh": "資料"
   },
   "ex": {
    "jp": "データを保存する",
    "kana": "データをほぞんする",
    "romaji": "deeta o hozon suru",
    "t": {
     "en": "to save data",
     "ko": "데이터를 저장하다",
     "es": "guardar los datos",
     "zh": "儲存資料"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-30",
   "cat": "work",
   "jp": "ネット",
   "kana": "ネット",
   "romaji": "netto",
   "t": {
    "en": "internet",
    "ko": "인터넷",
    "es": "internet",
    "zh": "網路"
   },
   "ex": {
    "jp": "ネットで買う",
    "kana": "ネットでかう",
    "romaji": "netto de kau",
    "t": {
     "en": "to buy online",
     "ko": "인터넷으로 사다",
     "es": "comprar por internet",
     "zh": "網購"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-31",
   "cat": "work",
   "jp": "サイト",
   "kana": "サイト",
   "romaji": "saito",
   "t": {
    "en": "website",
    "ko": "사이트",
    "es": "sitio web",
    "zh": "網站"
   },
   "ex": {
    "jp": "サイトを開く",
    "kana": "サイトをひらく",
    "romaji": "saito o hiraku",
    "t": {
     "en": "to open a website",
     "ko": "사이트를 열다",
     "es": "abrir una web",
     "zh": "打開網站"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-32",
   "cat": "work",
   "jp": "検索",
   "kana": "けんさく",
   "romaji": "kensaku",
   "t": {
    "en": "search",
    "ko": "검색",
    "es": "búsqueda",
    "zh": "搜尋"
   },
   "ex": {
    "jp": "検索する",
    "kana": "けんさくする",
    "romaji": "kensaku suru",
    "t": {
     "en": "to search",
     "ko": "검색하다",
     "es": "buscar",
     "zh": "搜尋"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-33",
   "cat": "work",
   "jp": "共有",
   "kana": "きょうゆう",
   "romaji": "kyouyuu",
   "t": {
    "en": "sharing",
    "ko": "공유",
    "es": "uso compartido",
    "zh": "分享"
   },
   "ex": {
    "jp": "共有する",
    "kana": "きょうゆうする",
    "romaji": "kyouyuu suru",
    "t": {
     "en": "to share",
     "ko": "공유하다",
     "es": "compartir",
     "zh": "分享"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-34",
   "cat": "work",
   "jp": "送信",
   "kana": "そうしん",
   "romaji": "soushin",
   "t": {
    "en": "sending; transmission",
    "ko": "전송",
    "es": "envío",
    "zh": "傳送"
   },
   "ex": {
    "jp": "送信ボタンを押す",
    "kana": "そうしんボタンをおす",
    "romaji": "soushin botan o osu",
    "t": {
     "en": "to press the send button",
     "ko": "전송 버튼을 누르다",
     "es": "pulsar el botón de enviar",
     "zh": "按下傳送鍵"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-35",
   "cat": "work",
   "jp": "受信",
   "kana": "じゅしん",
   "romaji": "jushin",
   "t": {
    "en": "receiving",
    "ko": "수신",
    "es": "recepción",
    "zh": "接收"
   },
   "ex": {
    "jp": "受信する",
    "kana": "じゅしんする",
    "romaji": "jushin suru",
    "t": {
     "en": "to receive a message",
     "ko": "수신하다",
     "es": "recibir",
     "zh": "接收"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-36",
   "cat": "work",
   "jp": "添付",
   "kana": "てんぷ",
   "romaji": "tenpu",
   "t": {
    "en": "attachment",
    "ko": "첨부",
    "es": "archivo adjunto",
    "zh": "附件"
   },
   "ex": {
    "jp": "ファイルを添付する",
    "kana": "ファイルをてんぷする",
    "romaji": "fairu o tenpu suru",
    "t": {
     "en": "to attach a file",
     "ko": "파일을 첨부하다",
     "es": "adjuntar un archivo",
     "zh": "附加檔案"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-37",
   "cat": "work",
   "jp": "予定",
   "kana": "よてい",
   "romaji": "yotei",
   "t": {
    "en": "plan; schedule",
    "ko": "예정; 일정",
    "es": "plan; agenda",
    "zh": "預定；行程"
   },
   "ex": {
    "jp": "予定を確認する",
    "kana": "よていをかくにんする",
    "romaji": "yotei o kakunin suru",
    "t": {
     "en": "to check the schedule",
     "ko": "일정을 확인하다",
     "es": "comprobar la agenda",
     "zh": "確認行程"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-38",
   "cat": "work",
   "jp": "締め切り",
   "kana": "しめきり",
   "romaji": "shimekiri",
   "t": {
    "en": "deadline",
    "ko": "마감",
    "es": "fecha límite",
    "zh": "截止日"
   },
   "ex": {
    "jp": "締め切りに間に合う",
    "kana": "しめきりにまにあう",
    "romaji": "shimekiri ni maniau",
    "t": {
     "en": "to make the deadline",
     "ko": "마감에 맞추다",
     "es": "llegar al plazo",
     "zh": "趕上截止日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-39",
   "cat": "work",
   "jp": "残業",
   "kana": "ざんぎょう",
   "romaji": "zangyou",
   "t": {
    "en": "overtime",
    "ko": "야근",
    "es": "horas extra",
    "zh": "加班"
   },
   "ex": {
    "jp": "残業をする",
    "kana": "ざんぎょうをする",
    "romaji": "zangyou o suru",
    "t": {
     "en": "to work overtime",
     "ko": "야근하다",
     "es": "hacer horas extra",
     "zh": "加班"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-40",
   "cat": "work",
   "jp": "休み",
   "kana": "やすみ",
   "romaji": "yasumi",
   "t": {
    "en": "break; day off",
    "ko": "휴식; 휴일",
    "es": "descanso; día libre",
    "zh": "休息；假日"
   },
   "ex": {
    "jp": "休みを取る",
    "kana": "やすみをとる",
    "romaji": "yasumi o toru",
    "t": {
     "en": "to take a day off",
     "ko": "휴가를 내다",
     "es": "tomarse un día libre",
     "zh": "請假"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-41",
   "cat": "work",
   "jp": "給料",
   "kana": "きゅうりょう",
   "romaji": "kyuuryou",
   "t": {
    "en": "salary",
    "ko": "월급",
    "es": "sueldo",
    "zh": "薪水"
   },
   "ex": {
    "jp": "給料が上がる",
    "kana": "きゅうりょうがあがる",
    "romaji": "kyuuryou ga agaru",
    "t": {
     "en": "one's salary goes up",
     "ko": "월급이 오르다",
     "es": "subir el sueldo",
     "zh": "加薪"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-42",
   "cat": "work",
   "jp": "名刺",
   "kana": "めいし",
   "romaji": "meishi",
   "t": {
    "en": "business card",
    "ko": "명함",
    "es": "tarjeta de visita",
    "zh": "名片"
   },
   "ex": {
    "jp": "名刺を渡す",
    "kana": "めいしをわたす",
    "romaji": "meishi o watasu",
    "t": {
     "en": "to hand over a business card",
     "ko": "명함을 건네다",
     "es": "entregar una tarjeta de visita",
     "zh": "遞名片"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-43",
   "cat": "work",
   "jp": "契約",
   "kana": "けいやく",
   "romaji": "keiyaku",
   "t": {
    "en": "contract",
    "ko": "계약",
    "es": "contrato",
    "zh": "合約"
   },
   "ex": {
    "jp": "契約を結ぶ",
    "kana": "けいやくをむすぶ",
    "romaji": "keiyaku o musubu",
    "t": {
     "en": "to sign a contract",
     "ko": "계약을 맺다",
     "es": "firmar un contrato",
     "zh": "簽約"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-44",
   "cat": "work",
   "jp": "請求書",
   "kana": "せいきゅうしょ",
   "romaji": "seikyuusho",
   "t": {
    "en": "invoice",
    "ko": "청구서",
    "es": "factura",
    "zh": "請款單"
   },
   "ex": {
    "jp": "請求書を送る",
    "kana": "せいきゅうしょをおくる",
    "romaji": "seikyuusho o okuru",
    "t": {
     "en": "to send an invoice",
     "ko": "청구서를 보내다",
     "es": "enviar una factura",
     "zh": "寄送請款單"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-45",
   "cat": "work",
   "jp": "見積書",
   "kana": "みつもりしょ",
   "romaji": "mitsumorisho",
   "t": {
    "en": "estimate; quote",
    "ko": "견적서",
    "es": "presupuesto",
    "zh": "報價單"
   },
   "ex": {
    "jp": "見積書をもらう",
    "kana": "みつもりしょをもらう",
    "romaji": "mitsumorisho o morau",
    "t": {
     "en": "to get an estimate",
     "ko": "견적서를 받다",
     "es": "recibir un presupuesto",
     "zh": "拿報價單"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-46",
   "cat": "work",
   "jp": "納品",
   "kana": "のうひん",
   "romaji": "nouhin",
   "t": {
    "en": "delivery (of goods)",
    "ko": "납품",
    "es": "entrega de mercancía",
    "zh": "交貨"
   },
   "ex": {
    "jp": "納品の日を決める",
    "kana": "のうひんのひをきめる",
    "romaji": "nouhin no hi o kimeru",
    "t": {
     "en": "to set the delivery date",
     "ko": "납품일을 정하다",
     "es": "fijar la fecha de entrega",
     "zh": "決定交貨日"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-47",
   "cat": "work",
   "jp": "取引",
   "kana": "とりひき",
   "romaji": "torihiki",
   "t": {
    "en": "transaction; business deal",
    "ko": "거래",
    "es": "transacción",
    "zh": "交易"
   },
   "ex": {
    "jp": "取引を始める",
    "kana": "とりひきをはじめる",
    "romaji": "torihiki o hajimeru",
    "t": {
     "en": "to start a business deal",
     "ko": "거래를 시작하다",
     "es": "iniciar una transacción",
     "zh": "開始交易"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-48",
   "cat": "work",
   "jp": "顧客",
   "kana": "こきゃく",
   "romaji": "kokyaku",
   "t": {
    "en": "client; customer",
    "ko": "고객",
    "es": "cliente",
    "zh": "顧客"
   },
   "ex": {
    "jp": "顧客の声を聞く",
    "kana": "こきゃくのこえをきく",
    "romaji": "kokyaku no koe o kiku",
    "t": {
     "en": "to listen to customers",
     "ko": "고객의 목소리를 듣다",
     "es": "escuchar al cliente",
     "zh": "聆聽顧客聲音"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-49",
   "cat": "work",
   "jp": "成長",
   "kana": "せいちょう",
   "romaji": "seichou",
   "t": {
    "en": "growth",
    "ko": "성장",
    "es": "crecimiento",
    "zh": "成長"
   },
   "ex": {
    "jp": "成長を実感する",
    "kana": "せいちょうをじっかんする",
    "romaji": "seichou o jikkan suru",
    "t": {
     "en": "to feel growth",
     "ko": "성장을 실감하다",
     "es": "notar el crecimiento",
     "zh": "感受到成長"
    }
   },
   "tier": "pro"
  },
  {
   "id": "vc-work-50",
   "cat": "work",
   "jp": "目標",
   "kana": "もくひょう",
   "romaji": "mokuhyou",
   "t": {
    "en": "goal",
    "ko": "목표",
    "es": "meta; objetivo",
    "zh": "目標"
   },
   "ex": {
    "jp": "目標を立てる",
    "kana": "もくひょうをたてる",
    "romaji": "mokuhyou o tateru",
    "t": {
     "en": "to set a goal",
     "ko": "목표를 세우다",
     "es": "fijar una meta",
     "zh": "設定目標"
    }
   },
   "tier": "pro"
  }
 ]
};
window.MALPOP_JP_VOCAB_PACKS = window.MALPOP_JP_VOCAB_PACKS || [];
