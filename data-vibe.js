/* MalPop Japanese — 🌡️ Vibe Slider · Politeness Levels (50 everyday trios = 10 categories × 5).
   Each set has 3 social temperatures: casual (friends) → polite (everyday · travel standard) → keigo (formal · business).
   SAMPLE: the first situation in every category (10) · PRO: the other 40.
   Modular: window.MALPOP_JP_VIBE_PACKS is an array — append packs with the same item shape to scale to 100.
   Fields: id, cat, scene{en,ko,es,zh}, levels[{jp, kana, romaji, t{en,ko,es,zh}, note{en,ko,es,zh}} ×3], tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_JP_VIBE = {
 "version": 1,
 "packId": "vibe-50",
 "counts": {
  "total": 50,
  "sample": 10,
  "pro": 40
 },
 "sampleRule": "the first situation in every category is SAMPLE",
 "levels": [
  "casual",
  "polite",
  "keigo"
 ],
 "categories": [
  {
   "id": "greeting",
   "icon": "👋",
   "tint": "sand",
   "name": {
    "en": "Greetings",
    "ko": "인사",
    "es": "Saludos",
    "zh": "問候"
   }
  },
  {
   "id": "cafe",
   "icon": "☕",
   "tint": "coral",
   "name": {
    "en": "Cafe & Dining",
    "ko": "카페·식사",
    "es": "Cafetería y restaurante",
    "zh": "咖啡與用餐"
   }
  },
  {
   "id": "shopping",
   "icon": "🛍️",
   "tint": "pink",
   "name": {
    "en": "Shopping",
    "ko": "쇼핑",
    "es": "Compras",
    "zh": "購物"
   }
  },
  {
   "id": "request",
   "icon": "🙏",
   "tint": "sky",
   "name": {
    "en": "Requests",
    "ko": "부탁",
    "es": "Peticiones",
    "zh": "請求"
   }
  },
  {
   "id": "refusal",
   "icon": "💦",
   "tint": "violet",
   "name": {
    "en": "Apology & Refusal",
    "ko": "사과·거절",
    "es": "Disculpa y negativa",
    "zh": "道歉與拒絕"
   }
  },
  {
   "id": "friends",
   "icon": "💕",
   "tint": "pink",
   "name": {
    "en": "Friends & Dating",
    "ko": "친구·연애",
    "es": "Amistad y citas",
    "zh": "朋友與戀愛"
   }
  },
  {
   "id": "work",
   "icon": "💼",
   "tint": "sky",
   "name": {
    "en": "Work & Business",
    "ko": "직장·비즈니스",
    "es": "Trabajo y negocios",
    "zh": "職場與商務"
   }
  },
  {
   "id": "phone",
   "icon": "📱",
   "tint": "mint",
   "name": {
    "en": "Phone & Messages",
    "ko": "전화·메시지",
    "es": "Teléfono y mensajes",
    "zh": "電話與訊息"
   }
  },
  {
   "id": "travel",
   "icon": "🚉",
   "tint": "sand",
   "name": {
    "en": "Travel & Taxi",
    "ko": "여행·택시",
    "es": "Viajes y taxi",
    "zh": "旅行與計程車"
   }
  },
  {
   "id": "praise",
   "icon": "🌟",
   "tint": "gold",
   "name": {
    "en": "Thanks & Compliments",
    "ko": "감사·칭찬",
    "es": "Gracias y cumplidos",
    "zh": "感謝與讚美"
   }
  }
 ],
 "items": [
  {
   "id": "vb-001",
   "cat": "greeting",
   "scene": {
    "en": "Running into a close friend you haven't seen in a while",
    "ko": "오랜만에 만난 친구에게",
    "es": "Encontrarte con un amigo cercano después de mucho tiempo",
    "zh": "遇到好久不見的親近朋友"
   },
   "levels": [
    {
     "jp": "久しぶり！元気だった？",
     "kana": "ひさしぶり！げんきだった？",
     "romaji": "hisashiburi! genki datta?",
     "t": {
      "en": "Long time no see! How've you been?",
      "ko": "오랜만이야! 잘 지냈어?",
      "es": "¡Cuánto tiempo! ¿Cómo has estado?",
      "zh": "好久不見！過得好嗎？"
     },
     "note": {
      "en": "Casual — close friends only.",
      "ko": "반말 — 친한 친구끼리만.",
      "es": "Informal: solo con amigos cercanos.",
      "zh": "半語——只對親近朋友說。"
     }
    },
    {
     "jp": "お久しぶりです。お元気でしたか。",
     "kana": "おひさしぶりです。おげんきでしたか。",
     "romaji": "ohisashiburi desu. ogenki deshita ka.",
     "t": {
      "en": "It's been a while. Were you well?",
      "ko": "오랜만이에요. 잘 지내셨어요?",
      "es": "Cuánto tiempo. ¿Ha estado bien?",
      "zh": "好久不見。您過得好嗎？"
     },
     "note": {
      "en": "Polite — safe with classmates, colleagues and acquaintances.",
      "ko": "정중 — 동기·동료·아는 분께 안전해요.",
      "es": "Cortés: seguro con compañeros y conocidos.",
      "zh": "禮貌——對同學、同事或認識的人都很安全。"
     }
    },
    {
     "jp": "ご無沙汰しております。お変わりありませんか。",
     "kana": "ごぶさたしております。おかわりありませんか。",
     "romaji": "gobusata shite orimasu. okawari arimasen ka.",
     "t": {
      "en": "I haven't been in touch for so long. How have you been?",
      "ko": "정말 오랜만입니다. 별일 없으셨는지요?",
      "es": "Disculpe la ausencia. ¿Ha cambiado algo en usted?",
      "zh": "久疏問候。您一切都好嗎？"
     },
     "note": {
      "en": "Formal — business contacts, teachers, elders.",
      "ko": "격식 — 거래처·선생님·윗사람에게.",
      "es": "Formal: clientes, profesores y mayores.",
      "zh": "正式——用於商務、老師與長輩。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-002",
   "cat": "greeting",
   "scene": {
    "en": "Greeting a neighbor in the morning",
    "ko": "아침에 이웃에게 인사",
    "es": "Saludar a un vecino por la mañana",
    "zh": "早上向鄰居打招呼"
   },
   "levels": [
    {
     "jp": "おはよう！",
     "kana": "おはよう！",
     "romaji": "ohayou!",
     "t": {
      "en": "Morning!",
      "ko": "좋은 아침!",
      "es": "¡Buenos días!",
      "zh": "早喔！"
     },
     "note": {
      "en": "Casual — family and friends; too abrupt for strangers.",
      "ko": "반말 — 가족·친구에게. 낯선 사람에겐 너무 짧아요.",
      "es": "Informal: familia y amigos; con desconocidos suena brusco.",
      "zh": "半語——家人朋友可用，對陌生人太短。"
     }
    },
    {
     "jp": "おはようございます。",
     "kana": "おはようございます。",
     "romaji": "ohayou gozaimasu.",
     "t": {
      "en": "Good morning.",
      "ko": "좋은 아침입니다.",
      "es": "Buenos días.",
      "zh": "早安。"
     },
     "note": {
      "en": "Polite — standard with neighbors and coworkers.",
      "ko": "정중 — 이웃·동료에게 표준.",
      "es": "Cortés: lo normal con vecinos y compañeros.",
      "zh": "禮貌——對鄰居同事的基本問候。"
     }
    },
    {
     "jp": "おはようございます。今日もいいお天気ですね。",
     "kana": "おはようございます。きょうもいいおてんきですね。",
     "romaji": "ohayou gozaimasu. kyou mo ii otenki desu ne.",
     "t": {
      "en": "Good morning. Lovely weather again today, isn't it?",
      "ko": "좋은 아침입니다. 오늘도 날씨가 좋네요.",
      "es": "Buenos días. Qué buen tiempo hace hoy también, ¿verdad?",
      "zh": "早安。今天天氣也很好呢。"
     },
     "note": {
      "en": "Formal-friendly — great with clients or landlords.",
      "ko": "격식 있는 친근함 — 거래처·집주인에게 좋아요.",
      "es": "Formal y amable: ideal con clientes o caseros.",
      "zh": "正式而親切——適合客戶或房東。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-003",
   "cat": "greeting",
   "scene": {
    "en": "Saying goodbye at the end of the day",
    "ko": "하루 일과를 마치고 헤어질 때",
    "es": "Despedirse al final del día",
    "zh": "一天結束道別時"
   },
   "levels": [
    {
     "jp": "じゃあね！また明日！",
     "kana": "じゃあね！またあした！",
     "romaji": "jaa ne! mata ashita!",
     "t": {
      "en": "See ya! Tomorrow!",
      "ko": "잘 가! 내일 봐!",
      "es": "¡Nos vemos! ¡Hasta mañana!",
      "zh": "掰掰！明天見！"
     },
     "note": {
      "en": "Casual — friends and classmates.",
      "ko": "반말 — 친구·반 친구끼리.",
      "es": "Informal: amigos y compañeros de clase.",
      "zh": "半語——朋友同學之間。"
     }
    },
    {
     "jp": "では、また明日。お先に失礼します。",
     "kana": "では、またあした。おさきにしつれいします。",
     "romaji": "dewa, mata ashita. osaki ni shitsurei shimasu.",
     "t": {
      "en": "Well then, see you tomorrow. I'll be heading off.",
      "ko": "그럼 내일 뵙겠습니다. 먼저 실례하겠습니다.",
      "es": "Bueno, hasta mañana. Me retiro antes.",
      "zh": "那麼明天見。我先告辭了。"
     },
     "note": {
      "en": "Polite — the standard office goodbye.",
      "ko": "정중 — 직장에서 쓰는 기본 작별 인사.",
      "es": "Cortés: la despedida estándar de oficina.",
      "zh": "禮貌——職場的標準道別。"
     }
    },
    {
     "jp": "本日はお疲れさまでした。失礼いたします。",
     "kana": "ほんじつはおつかれさまでした。しつれいいたします。",
     "romaji": "honjitsu wa otsukaresama deshita. shitsurei itashimasu.",
     "t": {
      "en": "Thank you for your hard work today. Excuse me for leaving.",
      "ko": "오늘 수고 많으셨습니다. 실례하겠습니다.",
      "es": "Muchas gracias por su trabajo de hoy. Me despido.",
      "zh": "今天辛苦了。我先告退了。"
     },
     "note": {
      "en": "Formal — clients, managers and elders.",
      "ko": "격식 — 거래처·상사·윗사람에게.",
      "es": "Formal: clientes, jefes y mayores.",
      "zh": "正式——客戶、上司與長輩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-004",
   "cat": "greeting",
   "scene": {
    "en": "Introducing yourself at a new school or workplace",
    "ko": "새 학교·직장에서 자기소개",
    "es": "Presentarte en un nuevo colegio o trabajo",
    "zh": "在新學校或職場自我介紹"
   },
   "levels": [
    {
     "jp": "はじめまして！田中です。よろしく！",
     "kana": "はじめまして！たなかです。よろしく！",
     "romaji": "hajimemashite! tanaka desu. yoroshiku!",
     "t": {
      "en": "Nice to meet you! I'm Tanaka.",
      "ko": "처음 뵙겠습니다! 다나카예요. 잘 부탁해!",
      "es": "¡Encantado! Soy Tanaka.",
      "zh": "初次見面！我是田中，請多指教！"
     },
     "note": {
      "en": "Casual-short — fine among young peers, not for work.",
      "ko": "가벼운 반말체 — 또래끼리만. 직장엔 아껴요.",
      "es": "Informal: entre gente joven, no en el trabajo.",
      "zh": "半語——同輩可以，職場別用。"
     }
    },
    {
     "jp": "はじめまして。田中と申します。よろしくお願いします。",
     "kana": "はじめまして。たなかともうします。よろしくおねがいします。",
     "romaji": "hajimemashite. tanaka to moushimasu. yoroshiku onegai shimasu.",
     "t": {
      "en": "Nice to meet you. My name is Tanaka. Pleased to work with you.",
      "ko": "처음 뵙겠습니다. 다나카라고 합니다. 잘 부탁드립니다.",
      "es": "Encantado. Me llamo Tanaka. Mucho gusto.",
      "zh": "初次見面。我叫田中，請多指教。"
     },
     "note": {
      "en": "Humble-polite — the standard business introduction.",
      "ko": "겸양·정중 — 비즈니스 기본 자기소개.",
      "es": "Humilde y cortés: la presentación estándar.",
      "zh": "謙遜禮貌——商務自我介紹的基本款。"
     }
    },
    {
     "jp": "はじめまして。田中と申します。本日はお時間をいただき、ありがとうございます。",
     "kana": "はじめまして。たなかともうします。ほんじつはおじかんをいただき、ありがとうございます。",
     "romaji": "hajimemashite. tanaka to moushimasu. honjitsu wa ojikan o itadaki, arigatou gozaimasu.",
     "t": {
      "en": "Nice to meet you. I'm Tanaka. Thank you for making time for me today.",
      "ko": "처음 뵙겠습니다. 다나카라고 합니다. 오늘 시간 내 주셔서 감사합니다.",
      "es": "Encantado, soy Tanaka. Gracias por su tiempo hoy.",
      "zh": "初次見面，我是田中。感謝您今天撥冗。"
     },
     "note": {
      "en": "Full formal — interviews, first meetings with clients.",
      "ko": "완전 격식 — 면접·첫 거래처 미팅에.",
      "es": "Formal completo: entrevistas y primeras reuniones.",
      "zh": "完整正式體——面試與首次會議。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-005",
   "cat": "greeting",
   "scene": {
    "en": "Greeting a teacher you haven't seen in a long time",
    "ko": "오랜만에 뵌 선생님께 인사",
    "es": "Saludar a un profesor después de mucho tiempo",
    "zh": "很久沒見，向老師問候"
   },
   "levels": [
    {
     "jp": "先生、久しぶり！元気？",
     "kana": "せんせい、ひさしぶり！げんき？",
     "romaji": "sensei, hisashiburi! genki?",
     "t": {
      "en": "Teacher, long time no see! How are you?",
      "ko": "선생님, 오랜만이에요! 잘 지내요?",
      "es": "¡Profe, cuánto tiempo! ¿Cómo estás?",
      "zh": "老師，好久不見！好嗎？"
     },
     "note": {
      "en": "Casual — only for a friendly teacher you know well.",
      "ko": "반말 — 아주 친한 선생님에게만.",
      "es": "Informal: solo con un profe de confianza.",
      "zh": "半語——只對很熟的老師。"
     }
    },
    {
     "jp": "先生、お久しぶりです。お元気でしたか。",
     "kana": "せんせい、おひさしぶりです。おげんきでしたか。",
     "romaji": "sensei, ohisashiburi desu. ogenki deshita ka.",
     "t": {
      "en": "Teacher, it's been a while. Have you been well?",
      "ko": "선생님, 오랜만이에요. 그동안 잘 지내셨어요?",
      "es": "Profe, cuánto tiempo. ¿Ha estado bien?",
      "zh": "老師，好久不見。您過得好嗎？"
     },
     "note": {
      "en": "Polite — safe and warm toward any former teacher.",
      "ko": "정중 — 어느 선생님께나 따뜻하고 안전해요.",
      "es": "Cortés: seguro y cálido con cualquier profesor.",
      "zh": "禮貌——對任何老師都溫暖安全。"
     }
    },
    {
     "jp": "先生、ご無沙汰しております。お変わりありませんか。",
     "kana": "せんせい、ごぶさたしております。おかわりありませんか。",
     "romaji": "sensei, gobusata shite orimasu. okawari arimasen ka.",
     "t": {
      "en": "Teacher, I've been out of touch. I hope you've been well.",
      "ko": "선생님, 오랫동안 연락 못 드렸습니다. 별일 없으셨는지요?",
      "es": "Profe, hacía mucho que no escribía. ¿Sigue todo bien?",
      "zh": "老師，許久未問候。您一切都好嗎？"
     },
     "note": {
      "en": "Formal — respectful toward mentors and elders.",
      "ko": "격식 — 은사·윗사람께 존경을 담아.",
      "es": "Formal: respeto para mentores y mayores.",
      "zh": "正式——對恩師長輩表達敬意。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-006",
   "cat": "cafe",
   "scene": {
    "en": "Ordering a coffee at a cafe",
    "ko": "카페에서 커피 주문",
    "es": "Pedir un café en una cafetería",
    "zh": "在咖啡店點咖啡"
   },
   "levels": [
    {
     "jp": "コーヒー、ひとつ。",
     "kana": "コーヒー、ひとつ。",
     "romaji": "koohii, hitotsu.",
     "t": {
      "en": "One coffee.",
      "ko": "커피 하나.",
      "es": "Un café.",
      "zh": "咖啡一杯。"
     },
     "note": {
      "en": "Casual — friends or a tiny local cafe; can sound blunt elsewhere.",
      "ko": "반말 — 친구나 동네 작은 카페에서. 다른 곳에선 딱딱하게 들릴 수 있어요.",
      "es": "Informal: amigos o una cafetería de barrio; puede sonar seco.",
      "zh": "半語——朋友或巷口小咖啡店可以，別處會顯生硬。"
     }
    },
    {
     "jp": "コーヒーをひとつお願いします。",
     "kana": "コーヒーをひとつおねがいします。",
     "romaji": "koohii o hitotsu onegai shimasu.",
     "t": {
      "en": "One coffee, please.",
      "ko": "커피 한 잔 부탁합니다.",
      "es": "Un café, por favor.",
      "zh": "請給我一杯咖啡。"
     },
     "note": {
      "en": "Polite — the everyday standard anywhere.",
      "ko": "정중 — 어디서나 통하는 기본 표현.",
      "es": "Cortés: el estándar en cualquier sitio.",
      "zh": "禮貌——到哪都通行的基本說法。"
     }
    },
    {
     "jp": "コーヒーをひとついただけますか。",
     "kana": "コーヒーをひとついただけますか。",
     "romaji": "koohii o hitotsu itadakemasu ka.",
     "t": {
      "en": "Might I have one coffee?",
      "ko": "커피 한 잔 받을 수 있을까요?",
      "es": "¿Podría ponerme un café?",
      "zh": "請問可以給我一杯咖啡嗎？"
     },
     "note": {
      "en": "Extra polite — staff love it, great when you're a guest.",
      "ko": "더 공손 — 손님으로 방문했을 때 좋아요.",
      "es": "Muy cortés: encanta al personal y suena de invitado.",
      "zh": "特別客氣——作客時很得體。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-007",
   "cat": "cafe",
   "scene": {
    "en": "Asking for the recommendation",
    "ko": "추천 메뉴 묻기",
    "es": "Pedir la recomendación",
    "zh": "詢問推薦"
   },
   "levels": [
    {
     "jp": "おすすめ、なに？",
     "kana": "おすすめ、なに？",
     "romaji": "osusume, nani?",
     "t": {
      "en": "What's good here?",
      "ko": "추천 메뉴 뭐야?",
      "es": "¿Qué recomiendas?",
      "zh": "有什麼推薦的？"
     },
     "note": {
      "en": "Casual — friends and casual cafes.",
      "ko": "반말 — 친구·캐주얼한 가게에서.",
      "es": "Informal: amigos y cafés informales.",
      "zh": "半語——朋友或輕鬆小店。"
     }
    },
    {
     "jp": "おすすめは何ですか。",
     "kana": "おすすめはなんですか。",
     "romaji": "osusume wa nan desu ka.",
     "t": {
      "en": "What do you recommend?",
      "ko": "추천 메뉴는 뭐예요?",
      "es": "¿Qué recomienda?",
      "zh": "推薦的是什麼呢？"
     },
     "note": {
      "en": "Polite — perfect for any restaurant.",
      "ko": "정중 — 어느 식당에서나 좋아요.",
      "es": "Cortés: perfecto en cualquier restaurante.",
      "zh": "禮貌——任何餐廳都適用。"
     }
    },
    {
     "jp": "本日のおすすめはございますか。",
     "kana": "ほんじつのおすすめはございますか。",
     "romaji": "honjitsu no osusume wa gozaimasu ka.",
     "t": {
      "en": "Do you have a recommendation for today?",
      "ko": "오늘의 추천 메뉴가 있을까요?",
      "es": "¿Tiene alguna recomendación para hoy?",
      "zh": "請問今天有什麼推薦嗎？"
     },
     "note": {
      "en": "Formal — fine dining and a polished impression.",
      "ko": "격식 — 파인다이닝·격식 있는 자리.",
      "es": "Formal: alta cocina y ocasiones elegantes.",
      "zh": "正式——高級餐廳或正式場合。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-008",
   "cat": "cafe",
   "scene": {
    "en": "Asking for the bill",
    "ko": "계산서 요청",
    "es": "Pedir la cuenta",
    "zh": "請服務生結帳"
   },
   "levels": [
    {
     "jp": "お会計、お願い。",
     "kana": "おかいけい、おねがい。",
     "romaji": "okaikei, onegai.",
     "t": {
      "en": "Check, please.",
      "ko": "계산서 줘.",
      "es": "La cuenta, porfa.",
      "zh": "買單。"
     },
     "note": {
      "en": "Casual — not for a business meal or fine dining.",
      "ko": "반말 — 비즈니스 식사·격식 있는 곳엔 아껴요.",
      "es": "Informal: evítalo en comidas de trabajo o sitios elegantes.",
      "zh": "半語——商務餐敘或高級場所別用。"
     }
    },
    {
     "jp": "お会計をお願いします。",
     "kana": "おかいけいをおねがいします。",
     "romaji": "okaikei o onegai shimasu.",
     "t": {
      "en": "The bill, please.",
      "ko": "계산서 부탁드려요.",
      "es": "La cuenta, por favor.",
      "zh": "請結帳。"
     },
     "note": {
      "en": "Polite — works in 99% of restaurants.",
      "ko": "정중 — 거의 모든 식당에서 통하는 기본형.",
      "es": "Cortés: sirve en el 99% de los restaurantes.",
      "zh": "禮貌——九成九餐廳都適用。"
     }
    },
    {
     "jp": "お会計をお願いできますでしょうか。",
     "kana": "おかいけいをおねがいできますでしょうか。",
     "romaji": "okaikei o onegai dekimasu deshou ka.",
     "t": {
      "en": "Could I ask for the bill, please?",
      "ko": "계산서 부탁드릴 수 있을까요?",
      "es": "¿Sería posible traerme la cuenta?",
      "zh": "不好意思，可以麻煩結帳嗎？"
     },
     "note": {
      "en": "Extra polite — formal dinners and guests.",
      "ko": "더 공손 — 격식 있는 자리·손님 응대에.",
      "es": "Muy cortés: cenas formales e invitados.",
      "zh": "特別客氣——正式餐會與招待客人。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-009",
   "cat": "cafe",
   "scene": {
    "en": "Declining a refill or an upsell",
    "ko": "추가 주문·권유를 정중히 사양",
    "es": "Rechazar amablemente un extra",
    "zh": "客氣婉拒加購或續杯"
   },
   "levels": [
    {
     "jp": "ううん、大丈夫。",
     "kana": "ううん、だいじょうぶ。",
     "romaji": "uun, daijoubu.",
     "t": {
      "en": "Nah, I'm good.",
      "ko": "아니 괜찮아.",
      "es": "No, estoy bien.",
      "zh": "不用了，沒關係。"
     },
     "note": {
      "en": "Casual — friends; slightly informal for staff.",
      "ko": "반말 — 친구에게. 점원에게는 살짝 편해요.",
      "es": "Informal: amigos; un poco relajado para el personal.",
      "zh": "半語——朋友可以，對店員略隨便。"
     }
    },
    {
     "jp": "いえ、大丈夫です。ありがとうございます。",
     "kana": "いえ、だいじょうぶです。ありがとうございます。",
     "romaji": "ie, daijoubu desu. arigatou gozaimasu.",
     "t": {
      "en": "No, I'm fine, thank you.",
      "ko": "아니요, 괜찮아요. 감사합니다.",
      "es": "No, estoy bien, gracias.",
      "zh": "不用了，沒關係，謝謝。"
     },
     "note": {
      "en": "Polite — the safe, friendly decline.",
      "ko": "정중 — 부드럽고 안전한 거절.",
      "es": "Cortés: la negativa segura y amable.",
      "zh": "禮貌——安全又友善的拒絕。"
     }
    },
    {
     "jp": "ありがとうございます。大丈夫でございます。",
     "kana": "ありがとうございます。だいじょうぶでございます。",
     "romaji": "arigatou gozaimasu. daijoubu de gozaimasu.",
     "t": {
      "en": "Thank you very much. I'm quite all right.",
      "ko": "감사합니다. 괜찮습니다.",
      "es": "Muchas gracias. Estoy perfectamente.",
      "zh": "謝謝您，真的不用了。"
     },
     "note": {
      "en": "Formal — polite even to elder customers or hosts.",
      "ko": "격식 — 손님·윗사람에게도 공손.",
      "es": "Formal: cortés con clientes y anfitriones.",
      "zh": "正式——對客人或長輩也客氣。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-010",
   "cat": "cafe",
   "scene": {
    "en": "Complimenting the food to the staff",
    "ko": "음식 칭찬하기",
    "es": "Felicitar la comida al personal",
    "zh": "向店員稱讚餐點"
   },
   "levels": [
    {
     "jp": "これ、うまい！",
     "kana": "これ、うまい！",
     "romaji": "kore, umai!",
     "t": {
      "en": "This is so good!",
      "ko": "이거 맛있다!",
      "es": "¡Qué bueno está esto!",
      "zh": "這個好吃！"
     },
     "note": {
      "en": "Casual, slightly masculine うまい — friends, not staff.",
      "ko": "반말, 살짝 남성적인 うまい — 친구에게만, 점원에겐 아껴요.",
      "es": "Informal y algo masculino: entre amigos, no al personal.",
      "zh": "半語，うまい略偏男性——朋友之間說。"
     }
    },
    {
     "jp": "とても美味しいです。",
     "kana": "とてもおいしいです。",
     "romaji": "totemo oishii desu.",
     "t": {
      "en": "It's really delicious.",
      "ko": "정말 맛있어요.",
      "es": "Está muy rico.",
      "zh": "非常好吃。"
     },
     "note": {
      "en": "Polite — friendly and safe anywhere.",
      "ko": "정중 — 어디서나 안전한 칭찬.",
      "es": "Cortés: amable y seguro en cualquier sitio.",
      "zh": "禮貌——到哪都安全的讚美。"
     }
    },
    {
     "jp": "とても美味しゅうございます。",
     "kana": "とてもおいしゅうございます。",
     "romaji": "totemo oishuu gozaimasu.",
     "t": {
      "en": "It is truly delicious.",
      "ko": "정말 맛있습니다.",
      "es": "Está verdaderamente delicioso.",
      "zh": "真是非常美味。"
     },
     "note": {
      "en": "Very formal — old-fashioned elegance; lovely to an elder host.",
      "ko": "매우 격식 — 윗사람·집대접에 어울려요.",
      "es": "Muy formal: elegancia clásica, ideal con mayores.",
      "zh": "非常正式——對長輩主人很得體。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-011",
   "cat": "shopping",
   "scene": {
    "en": "Asking the price",
    "ko": "가격 묻기",
    "es": "Preguntar el precio",
    "zh": "詢問價格"
   },
   "levels": [
    {
     "jp": "これ、いくら？",
     "kana": "これ、いくら？",
     "romaji": "kore, ikura?",
     "t": {
      "en": "How much is this?",
      "ko": "이거 얼마야?",
      "es": "¿Cuánto cuesta esto?",
      "zh": "這個多少錢？"
     },
     "note": {
      "en": "Casual — friends; too blunt for a shop clerk.",
      "ko": "반말 — 친구에게. 점원에겐 딱딱해요.",
      "es": "Informal: amigos; al dependiente suena seco.",
      "zh": "半語——朋友可以，對店員太直接。"
     }
    },
    {
     "jp": "これはいくらですか。",
     "kana": "これはいくらですか。",
     "romaji": "kore wa ikura desu ka.",
     "t": {
      "en": "How much is this?",
      "ko": "이거 얼마예요?",
      "es": "¿Cuánto vale esto?",
      "zh": "這個多少錢？"
     },
     "note": {
      "en": "Polite — the standard shop question.",
      "ko": "정중 — 가게에서 쓰는 기본 질문.",
      "es": "Cortés: la pregunta estándar en tiendas.",
      "zh": "禮貌——店裡的基本問法。"
     }
    },
    {
     "jp": "こちらはおいくらでございますか。",
     "kana": "こちらはおいくらでございますか。",
     "romaji": "kochira wa oikura de gozaimasu ka.",
     "t": {
      "en": "May I ask the price of this one?",
      "ko": "이쪽은 얼마인가요?",
      "es": "¿Podría decirme el precio de este?",
      "zh": "請問這個是多少錢呢？"
     },
     "note": {
      "en": "Formal — department stores and luxury counters.",
      "ko": "격식 — 백화점·명품 매장에서.",
      "es": "Formal: grandes almacenes y tiendas de lujo.",
      "zh": "正式——百貨公司與精品專櫃。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-012",
   "cat": "shopping",
   "scene": {
    "en": "Asking for a size",
    "ko": "사이즈 묻기",
    "es": "Pedir una talla",
    "zh": "詢問尺寸"
   },
   "levels": [
    {
     "jp": "Mサイズある？",
     "kana": "Mサイズある？",
     "romaji": "emu saizu aru?",
     "t": {
      "en": "Got an M?",
      "ko": "M 사이즈 있어?",
      "es": "¿Hay talla M?",
      "zh": "有 M 號嗎？"
     },
     "note": {
      "en": "Casual — friends; at a shop use ありますか.",
      "ko": "반말 — 친구에게. 가게에선 ありますか.",
      "es": "Informal: amigos; en tienda usa ありますか.",
      "zh": "半語——朋友之間；店裡要說ありますか。"
     }
    },
    {
     "jp": "Mサイズはありますか。",
     "kana": "Mサイズはありますか。",
     "romaji": "emu saizu wa arimasu ka.",
     "t": {
      "en": "Do you have size M?",
      "ko": "M 사이즈 있나요?",
      "es": "¿Tiene la talla M?",
      "zh": "有 M 尺寸嗎？"
     },
     "note": {
      "en": "Polite — safe in every store.",
      "ko": "정중 — 어느 매장에서나 안전해요.",
      "es": "Cortés: seguro en cualquier tienda.",
      "zh": "禮貌——任何商店都安全。"
     }
    },
    {
     "jp": "Mサイズを試着させていただけますか。",
     "kana": "Mサイズをしちゃくさせていただけますか。",
     "romaji": "emu saizu o shichaku sasete itadakemasu ka.",
     "t": {
      "en": "Could I try on size M, if you don't mind?",
      "ko": "M 사이즈 입어 봐도 될까요?",
      "es": "¿Me permitiría probarme la talla M?",
      "zh": "請問可以讓我試穿 M 號嗎？"
     },
     "note": {
      "en": "Extra polite — great at specialty stores and with staff.",
      "ko": "더 공손 — 직원 응대·전문 매장에 좋아요.",
      "es": "Muy cortés: tiendas especializadas y atención personal.",
      "zh": "特別客氣——專櫃與需要店員協助時。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-013",
   "cat": "shopping",
   "scene": {
    "en": "Paying by card",
    "ko": "카드로 결제",
    "es": "Pagar con tarjeta",
    "zh": "刷卡付款"
   },
   "levels": [
    {
     "jp": "カードで。",
     "kana": "カードで。",
     "romaji": "kaado de.",
     "t": {
      "en": "Card.",
      "ko": "카드로.",
      "es": "Con tarjeta.",
      "zh": "刷卡。"
     },
     "note": {
      "en": "Casual — fine among friends, a bit clipped for staff.",
      "ko": "반말 — 친구에겐 좋지만 점원에겐 짧아요.",
      "es": "Informal: entre amigos; un poco seco con el personal.",
      "zh": "半語——朋友可以，對店員偏短。"
     }
    },
    {
     "jp": "カードでお願いします。",
     "kana": "カードでおねがいします。",
     "romaji": "kaado de onegai shimasu.",
     "t": {
      "en": "By card, please.",
      "ko": "카드로 부탁합니다.",
      "es": "Con tarjeta, por favor.",
      "zh": "請刷卡。"
     },
     "note": {
      "en": "Polite — standard at any checkout.",
      "ko": "정중 — 계산대의 기본 표현.",
      "es": "Cortés: lo estándar en cualquier caja.",
      "zh": "禮貌——結帳的基本說法。"
     }
    },
    {
     "jp": "クレジットカードでお願いできますか。",
     "kana": "クレジットカードでおねがいできますか。",
     "romaji": "kurejitto kaado de onegai dekimasu ka.",
     "t": {
      "en": "Would it be possible to pay by credit card?",
      "ko": "신용카드로 결제할 수 있을까요?",
      "es": "¿Sería posible pagar con tarjeta de crédito?",
      "zh": "請問可以刷信用卡嗎？"
     },
     "note": {
      "en": "Formal — handy when unsure if cards are accepted.",
      "ko": "격식 — 카드 가능 여부를 확인할 때 유용.",
      "es": "Formal: útil si no sabes si aceptan tarjeta.",
      "zh": "正式——不確定能否刷卡時很好用。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-014",
   "cat": "shopping",
   "scene": {
    "en": "Asking if tax-free shopping is available",
    "ko": "면세 가능 여부 묻기",
    "es": "Preguntar por el tax-free",
    "zh": "詢問是否免稅"
   },
   "levels": [
    {
     "jp": "免税できる？",
     "kana": "めんぜいできる？",
     "romaji": "menzei dekiru?",
     "t": {
      "en": "Can you do tax-free?",
      "ko": "면세 돼?",
      "es": "¿Se puede tax-free?",
      "zh": "可以免稅嗎？"
     },
     "note": {
      "en": "Casual — better to switch to polite with staff.",
      "ko": "반말 — 직원에겐 정중체로 바꾸는 게 좋아요.",
      "es": "Informal: mejor cambiar a cortés con el personal.",
      "zh": "半語——對店員最好換禮貌體。"
     }
    },
    {
     "jp": "免税はできますか。",
     "kana": "めんぜいはできますか。",
     "romaji": "menzei wa dekimasu ka.",
     "t": {
      "en": "Is tax-free shopping available?",
      "ko": "면세 되나요?",
      "es": "¿Hacen tax-free?",
      "zh": "可以退稅嗎？"
     },
     "note": {
      "en": "Polite — works at most tourist shops.",
      "ko": "정중 — 관광객 많은 가게에서 통해요.",
      "es": "Cortés: sirve en la mayoría de tiendas turísticas.",
      "zh": "禮貌——多數觀光商店都通。"
     }
    },
    {
     "jp": "免税の手続きをお願いできますでしょうか。",
     "kana": "めんぜいのてつづきをおねがいできますでしょうか。",
     "romaji": "menzei no tetsuzuki o onegai dekimasu deshou ka.",
     "t": {
      "en": "Could you assist me with the tax-free procedure?",
      "ko": "면세 수속을 부탁드릴 수 있을까요?",
      "es": "¿Podría ayudarme con el trámite de tax-free?",
      "zh": "可以麻煩您協助辦理免稅手續嗎？"
     },
     "note": {
      "en": "Very polite — department stores and tax-free counters.",
      "ko": "매우 공손 — 백화점·면세 카운터에서.",
      "es": "Muy cortés: grandes almacenes y mostradores tax-free.",
      "zh": "特別客氣——百貨公司與免稅櫃檯。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-015",
   "cat": "shopping",
   "scene": {
    "en": "Returning an item at a store",
    "ko": "매장에서 교환·환불 요청",
    "es": "Devolver un artículo en la tienda",
    "zh": "在店裡退換貨"
   },
   "levels": [
    {
     "jp": "これ、返品したいんだけど。",
     "kana": "これ、へんぴんしたいんだけど。",
     "romaji": "kore, henpin shitai n dakedo.",
     "t": {
      "en": "I want to return this.",
      "ko": "이거 반품하고 싶은데.",
      "es": "Quiero devolver esto.",
      "zh": "這個我想退貨。"
     },
     "note": {
      "en": "Casual — only with a familiar local shop; too soft/blunt for chains.",
      "ko": "반말 — 단골 작은 가게에서만. 체인점엔 부적절.",
      "es": "Informal: solo en una tienda de confianza, no en cadenas.",
      "zh": "半語——只適合熟識的小店，連鎖店不適合。"
     }
    },
    {
     "jp": "すみません、これを返品したいのですが。",
     "kana": "すみません、これをへんぴんしたいのですが。",
     "romaji": "sumimasen, kore o henpin shitai no desu ga.",
     "t": {
      "en": "Excuse me, I'd like to return this.",
      "ko": "실례합니다, 이거 반품하고 싶은데요.",
      "es": "Disculpe, quisiera devolver esto.",
      "zh": "不好意思，我想退這個。"
     },
     "note": {
      "en": "Polite-soft — のですが makes it gentle and safe.",
      "ko": "정중·부드러움 — のですが를 붙이면 부드럽고 안전.",
      "es": "Cortés y suave: のですが lo hace amable.",
      "zh": "禮貌柔和——加のですが更委婉安全。"
     }
    },
    {
     "jp": "お手数ですが、返品の手続きをお願いできますか。",
     "kana": "おてすうですが、へんぴんのてつづきをおねがいできますか。",
     "romaji": "otesuu desu ga, henpin no tetsuzuki o onegai dekimasu ka.",
     "t": {
      "en": "Sorry for the trouble — could you process a return for me?",
      "ko": "번거롭게 해서 죄송하지만, 반품 수속을 부탁드릴 수 있을까요?",
      "es": "Siento molestarlo, ¿podría tramitar una devolución?",
      "zh": "麻煩您了，可以幫我辦理退貨嗎？"
     },
     "note": {
      "en": "Formal — the most polite way to ask a favor.",
      "ko": "격식 — 부탁할 때 가장 공손한 틀.",
      "es": "Formal: la forma más cortés de pedir un favor.",
      "zh": "正式——請人幫忙時最客氣的說法。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-016",
   "cat": "request",
   "scene": {
    "en": "Asking a colleague for a small favor",
    "ko": "동료에게 살짝 부탁",
    "es": "Pedir ayuda a un compañero",
    "zh": "請同事幫個小忙"
   },
   "levels": [
    {
     "jp": "ちょっと手伝って。",
     "kana": "ちょっとてつだって。",
     "romaji": "chotto tetsudatte.",
     "t": {
      "en": "Give me a hand?",
      "ko": "잠깐 도와줘.",
      "es": "¿Me echas una mano?",
      "zh": "幫我一下。"
     },
     "note": {
      "en": "Casual — close peers only.",
      "ko": "반말 — 아주 가까운 동료끼리만.",
      "es": "Informal: solo con compañeros cercanos.",
      "zh": "半語——只對很熟的同事。"
     }
    },
    {
     "jp": "すみません、ちょっと手伝ってもらえますか。",
     "kana": "すみません、ちょっとてつだってもらえますか。",
     "romaji": "sumimasen, chotto tetsudatte moraemasu ka.",
     "t": {
      "en": "Sorry, could you give me a hand for a moment?",
      "ko": "죄송하지만 잠깐 도와주실 수 있나요?",
      "es": "Perdona, ¿podrías ayudarme un momento?",
      "zh": "不好意思，可以幫我一下嗎？"
     },
     "note": {
      "en": "Polite — friendly and natural at work.",
      "ko": "정중 — 직장에서 자연스럽고 친근.",
      "es": "Cortés: natural y amable en el trabajo.",
      "zh": "禮貌——職場上自然又親切。"
     }
    },
    {
     "jp": "お忙しいところ恐れ入りますが、少しお力添えいただけますでしょうか。",
     "kana": "おいそがしいところおそれいりますが、すこしおちからぞえいただけますでしょうか。",
     "romaji": "oisogashii tokoro osoreirimasu ga, sukoshi ochikarazoe itadakemasu deshou ka.",
     "t": {
      "en": "I'm sorry to trouble you while you're busy — could I ask for a little help?",
      "ko": "바쁘신 중에 죄송합니다만, 조금만 힘을 보태주실 수 있을까요?",
      "es": "Siento molestarte tan ocupado, ¿podrías prestarme un poco de ayuda?",
      "zh": "百忙之中打擾，不好意思，能請您稍微幫個忙嗎？"
     },
     "note": {
      "en": "Very formal — written requests or to a senior.",
      "ko": "매우 격식 — 문서 부탁·윗사람에게.",
      "es": "Muy formal: peticiones escritas o a un superior.",
      "zh": "非常正式——書面請託或對長輩。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-017",
   "cat": "request",
   "scene": {
    "en": "Asking someone to wait a moment",
    "ko": "잠깐 기다려 달라고 하기",
    "es": "Pedir que esperen un momento",
    "zh": "請對方稍等"
   },
   "levels": [
    {
     "jp": "ちょっと待って。",
     "kana": "ちょっとまって。",
     "romaji": "chotto matte.",
     "t": {
      "en": "Hold on a sec.",
      "ko": "잠깐만 기다려.",
      "es": "Espera un segundo.",
      "zh": "等一下。"
     },
     "note": {
      "en": "Casual — friends and family.",
      "ko": "반말 — 친구·가족에게.",
      "es": "Informal: amigos y familia.",
      "zh": "半語——朋友家人。"
     }
    },
    {
     "jp": "すみません、少しお待ちください。",
     "kana": "すみません、すこしおまちください。",
     "romaji": "sumimasen, sukoshi omachi kudasai.",
     "t": {
      "en": "Excuse me, please wait a moment.",
      "ko": "죄송하지만 잠시만 기다려 주세요.",
      "es": "Disculpe, espere un momento por favor.",
      "zh": "不好意思，請稍等一下。"
     },
     "note": {
      "en": "Polite — service-counter standard.",
      "ko": "정중 — 창구·응대의 기본.",
      "es": "Cortés: el estándar en atención al público.",
      "zh": "禮貌——櫃檯應對的基本款。"
     }
    },
    {
     "jp": "恐れ入りますが、少々お待ちいただけますでしょうか。",
     "kana": "おそれいりますが、しょうしょうおまちいただけますでしょうか。",
     "romaji": "osoreirimasu ga, shoushou omachi itadakemasu deshou ka.",
     "t": {
      "en": "I'm awfully sorry, but might you wait a moment?",
      "ko": "송구스럽지만, 잠시만 기다려 주실 수 있을까요?",
      "es": "Lamento molestarlo, ¿podría esperar un momentito?",
      "zh": "非常抱歉，可以請您稍候片刻嗎？"
     },
     "note": {
      "en": "Very polite — phone and business settings.",
      "ko": "매우 공손 — 전화·비즈니스에서.",
      "es": "Muy cortés: teléfono y ámbito laboral.",
      "zh": "非常客氣——電話與商務場合。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-018",
   "cat": "request",
   "scene": {
    "en": "Asking someone to take a photo",
    "ko": "사진 찍어 달라고 부탁",
    "es": "Pedir que te hagan una foto",
    "zh": "請人幫忙拍照"
   },
   "levels": [
    {
     "jp": "写真、撮ってくれる？",
     "kana": "しゃしん、とってくれる？",
     "romaji": "shashin, totte kureru?",
     "t": {
      "en": "Can you take a pic?",
      "ko": "사진 좀 찍어 줄래?",
      "es": "¿Me haces una foto?",
      "zh": "幫我拍一張好嗎？"
     },
     "note": {
      "en": "Casual — friends and family only.",
      "ko": "반말 — 친구·가족에게만.",
      "es": "Informal: solo amigos y familia.",
      "zh": "半語——只對朋友家人。"
     }
    },
    {
     "jp": "すみません、写真を撮ってもらえますか。",
     "kana": "すみません、しゃしんをとってもらえますか。",
     "romaji": "sumimasen, shashin o totte moraemasu ka.",
     "t": {
      "en": "Excuse me, could you take our photo?",
      "ko": "죄송하지만 사진 좀 찍어 주실 수 있나요?",
      "es": "Disculpe, ¿podría hacernos una foto?",
      "zh": "不好意思，可以幫我們拍張照嗎？"
     },
     "note": {
      "en": "Polite — the go-to with strangers.",
      "ko": "정중 — 낯선 사람에게 쓰는 기본.",
      "es": "Cortés: lo habitual con desconocidos.",
      "zh": "禮貌——對陌生人求助的基本說法。"
     }
    },
    {
     "jp": "お忙しいところ恐れ入りますが、一枚撮っていただけますでしょうか。",
     "kana": "おいそがしいところおそれいりますが、いちまいとっていただけますでしょうか。",
     "romaji": "oisogashii tokoro osoreirimasu ga, ichimai totte itadakemasu deshou ka.",
     "t": {
      "en": "Sorry to bother you — might I ask you to take one photo?",
      "ko": "바쁘신 중에 죄송하지만, 한 장 찍어 주실 수 있을까요?",
      "es": "Perdone la molestia, ¿podría hacernos una foto?",
      "zh": "百忙之中打擾您，可以幫我拍一張嗎？"
     },
     "note": {
      "en": "Very formal — great for strangers at a formal event.",
      "ko": "매우 공손 — 격식 있는 행사에서.",
      "es": "Muy formal: ideal con desconocidos en eventos.",
      "zh": "非常客氣——正式場合請陌生人幫忙。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-019",
   "cat": "request",
   "scene": {
    "en": "Asking to use the restroom at a shop",
    "ko": "가게에서 화장실 좀 써도 되는지",
    "es": "Pedir usar el baño en una tienda",
    "zh": "在店裡借洗手間"
   },
   "levels": [
    {
     "jp": "トイレ、借りていい？",
     "kana": "トイレ、かりていい？",
     "romaji": "toire, karite ii?",
     "t": {
      "en": "Can I use your toilet?",
      "ko": "화장실 좀 써도 돼?",
      "es": "¿Puedo usar el baño?",
      "zh": "可以借一下洗手間嗎？"
     },
     "note": {
      "en": "Casual — small friendly cafes; too casual for chains.",
      "ko": "반말 — 단골 작은 카페에서. 체인점엔 편해요.",
      "es": "Informal: cafeterías pequeñas; demasiado informal en cadenas.",
      "zh": "半語——熟識的小店可以，連鎖店太隨便。"
     }
    },
    {
     "jp": "すみません、トイレを借りてもいいですか。",
     "kana": "すみません、トイレをかりてもいいですか。",
     "romaji": "sumimasen, toire o karite mo ii desu ka.",
     "t": {
      "en": "Excuse me, may I use the restroom?",
      "ko": "죄송하지만 화장실 좀 써도 될까요?",
      "es": "Disculpe, ¿puedo usar el baño?",
      "zh": "不好意思，可以借用洗手間嗎？"
     },
     "note": {
      "en": "Polite — natural and safe in stores.",
      "ko": "정중 — 가게에서 자연스럽고 안전.",
      "es": "Cortés: natural y seguro en tiendas.",
      "zh": "禮貌——店裡自然又安全。"
     }
    },
    {
     "jp": "恐れ入りますが、お手洗いをお借りできますでしょうか。",
     "kana": "おそれいりますが、おてあらいをおかりできますでしょうか。",
     "romaji": "osoreirimasu ga, otearai o okari dekimasu deshou ka.",
     "t": {
      "en": "I'm sorry to ask, but might I use your restroom?",
      "ko": "죄송하지만 화장실을 잠시 빌릴 수 있을까요?",
      "es": "Disculpe la molestia, ¿podría usar su baño?",
      "zh": "不好意思，請問可以借用洗手間嗎？"
     },
     "note": {
      "en": "Very polite — hotels and formal venues.",
      "ko": "매우 공손 — 호텔·격식 있는 장소에서.",
      "es": "Muy cortés: hoteles y lugares formales.",
      "zh": "非常客氣——飯店與正式場所。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-020",
   "cat": "request",
   "scene": {
    "en": "Asking a favor you feel bad about",
    "ko": "죄송한 부탁을 할 때",
    "es": "Pedir un favor que da apuro",
    "zh": "提出有點不好意思的請求"
   },
   "levels": [
    {
     "jp": "ごめん、これお願いしていい？",
     "kana": "ごめん、これおねがいしていい？",
     "romaji": "gomen, kore onegai shite ii?",
     "t": {
      "en": "Sorry, can I ask you this?",
      "ko": "미안, 이거 부탁해도 돼?",
      "es": "Perdona, ¿te puedo pedir esto?",
      "zh": "抱歉，可以拜託你這個嗎？"
     },
     "note": {
      "en": "Casual — close friends.",
      "ko": "반말 — 가까운 친구에게.",
      "es": "Informal: amigos cercanos.",
      "zh": "半語——親近的朋友。"
     }
    },
    {
     "jp": "申し訳ないのですが、お願いできますか。",
     "kana": "もうしわけないのですが、おねがいできますか。",
     "romaji": "moushiwake nai no desu ga, onegai dekimasu ka.",
     "t": {
      "en": "I'm sorry to ask, but could you do me a favor?",
      "ko": "죄송한데요, 부탁드려도 될까요?",
      "es": "Lo siento mucho, ¿podría pedirle un favor?",
      "zh": "很不好意思，可以拜託您嗎？"
     },
     "note": {
      "en": "Polite-apologetic — softens a big ask.",
      "ko": "정중·미안함 — 부담되는 부탁을 부드럽게.",
      "es": "Cortés y disculpado: suaviza una petición grande.",
      "zh": "禮貌又帶歉意——讓較大的請託更柔和。"
     }
    },
    {
     "jp": "大変恐縮ですが、この件をお願いしてもよろしいでしょうか。",
     "kana": "たいへんきょうしゅくですが、このけんをおねがいしてもよろしいでしょうか。",
     "romaji": "taihen kyoushuku desu ga, kono ken o onegai shite mo yoroshii deshou ka.",
     "t": {
      "en": "I'm very sorry to impose, but would it be all right to ask you about this matter?",
      "ko": "대단히 송구스럽지만, 이 건을 부탁드려도 괜찮을까요?",
      "es": "Me da mucha vergüenza molestar, ¿estaría bien pedirle este asunto?",
      "zh": "實在非常過意不去，這件事可以拜託您嗎？"
     },
     "note": {
      "en": "Business formal — emails and senior requests.",
      "ko": "비즈니스 격식 — 메일·윗사람 부탁.",
      "es": "Formal de empresa: correos y peticiones a superiores.",
      "zh": "商務正式——郵件與對上級請託。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-021",
   "cat": "refusal",
   "scene": {
    "en": "Apologizing for being late",
    "ko": "지각 사과",
    "es": "Disculparse por llegar tarde",
    "zh": "為遲到道歉"
   },
   "levels": [
    {
     "jp": "ごめん、遅れた！",
     "kana": "ごめん、おくれた！",
     "romaji": "gomen, okureta!",
     "t": {
      "en": "Sorry I'm late!",
      "ko": "미안, 늦었어!",
      "es": "¡Perdón, llego tarde!",
      "zh": "抱歉，我遲到了！"
     },
     "note": {
      "en": "Casual — friends and family.",
      "ko": "반말 — 친구·가족에게.",
      "es": "Informal: amigos y familia.",
      "zh": "半語——朋友家人。"
     }
    },
    {
     "jp": "遅れてすみません。",
     "kana": "おくれてすみません。",
     "romaji": "okurete sumimasen.",
     "t": {
      "en": "Sorry for being late.",
      "ko": "늦어서 죄송합니다.",
      "es": "Perdón por el retraso.",
      "zh": "抱歉遲到了。"
     },
     "note": {
      "en": "Polite — fine at school and casual work.",
      "ko": "정중 — 학교·캐주얼한 직장에 좋아요.",
      "es": "Cortés: vale en la universidad y trabajos informales.",
      "zh": "禮貌——學校與一般職場適用。"
     }
    },
    {
     "jp": "遅刻してしまい、誠に申し訳ございません。",
     "kana": "ちこくしてしまい、まことにまうしわけございません。",
     "romaji": "chikoku shite shimai, makoto ni moushiwake gozaimasen.",
     "t": {
      "en": "I sincerely apologize for being late.",
      "ko": "지각하게 되어 정말 죄송합니다.",
      "es": "Lamento profundamente haber llegado tarde.",
      "zh": "遲到了，實在非常抱歉。"
     },
     "note": {
      "en": "Business formal — clients and bosses.",
      "ko": "비즈니스 격식 — 거래처·상사에게.",
      "es": "Formal de empresa: clientes y jefes.",
      "zh": "商務正式——客戶與上司。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-022",
   "cat": "refusal",
   "scene": {
    "en": "Declining an invitation politely",
    "ko": "초대를 정중히 거절",
    "es": "Rechazar una invitación con cortesía",
    "zh": "委婉拒絕邀約"
   },
   "levels": [
    {
     "jp": "ごめん、その日は無理。",
     "kana": "ごめん、そのひはむり。",
     "romaji": "gomen, sono hi wa muri.",
     "t": {
      "en": "Sorry, I can't that day.",
      "ko": "미안, 그날은 안 돼.",
      "es": "Perdona, ese día no puedo.",
      "zh": "抱歉，那天不行。"
     },
     "note": {
      "en": "Casual — very direct; friends only.",
      "ko": "반말 — 아주 직접적. 친구에게만.",
      "es": "Informal y muy directo: solo amigos.",
      "zh": "半語——很直接，只對朋友。"
     }
    },
    {
     "jp": "せっかくですが、その日はちょっと都合が悪いです。",
     "kana": "せっかくですが、そのひはちょっとつごうがわるいです。",
     "romaji": "sekkaku desu ga, sono hi wa chotto tsugou ga warui desu.",
     "t": {
      "en": "Thank you for asking, but that day isn't good for me.",
      "ko": "아쉽지만 그날은 좀 일정이 안 맞아요.",
      "es": "Gracias por invitarme, pero ese día me viene mal.",
      "zh": "你這麼有心，不過那天我剛好不太方便。"
     },
     "note": {
      "en": "Polite-soft — せっかく but … is the classic gentle no.",
      "ko": "정중·부드러움 — せっかく…が…가 고전적 완곡 거절.",
      "es": "Cortés y suave: «せっかく…» es el no amable clásico.",
      "zh": "禮貌委婉——せっかく…是經典的溫柔拒絕。"
     }
    },
    {
     "jp": "お誘いいただきありがとうございます。あいにくその日は都合がつきません。",
     "kana": "おさそいいただきありがとうございます。あいにくそのひはつごうがつきません。",
     "romaji": "osasoi itadaki arigatou gozaimasu. ainiku sono hi wa tsugou ga tsukimasen.",
     "t": {
      "en": "Thank you for the invitation. Unfortunately, I'm unable to make that day.",
      "ko": "초대해 주셔서 감사합니다. 공교롭게도 그날은 시간을 낼 수 없습니다.",
      "es": "Gracias por la invitación. Lamentablemente, ese día no me es posible.",
      "zh": "感謝您的邀請。很遺憾那天我無法安排。"
     },
     "note": {
      "en": "Formal — business invitations and elders.",
      "ko": "격식 — 거래처·윗사람 초대에.",
      "es": "Formal: invitaciones de trabajo y mayores.",
      "zh": "正式——商務邀約與長輩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-023",
   "cat": "refusal",
   "scene": {
    "en": "Refusing a suggestion from a friend",
    "ko": "친구의 제안을 거절",
    "es": "Rechazar la propuesta de un amigo",
    "zh": "婉拒朋友的提議"
   },
   "levels": [
    {
     "jp": "ううん、やめとく。",
     "kana": "ううん、やめとく。",
     "romaji": "uun, yametoku.",
     "t": {
      "en": "Nah, I'll pass.",
      "ko": "아니, 안 할래.",
      "es": "No, paso.",
      "zh": "不要，算了。"
     },
     "note": {
      "en": "Casual — very plain; friends only.",
      "ko": "반말 — 아주 솔직. 친구에게만.",
      "es": "Informal y directo: solo amigos.",
      "zh": "半語——很直白，只跟朋友說。"
     }
    },
    {
     "jp": "うーん、やめておきます。",
     "kana": "うーん、やめておきます。",
     "romaji": "uun, yamete okimasu.",
     "t": {
      "en": "Hmm, I'll pass on that.",
      "ko": "음, 그건 안 할게요.",
      "es": "Mmm, mejor lo dejo pasar.",
      "zh": "嗯，還是算了。"
     },
     "note": {
      "en": "Polite — ておきます softens a no.",
      "ko": "정중 — ておきます가 거절을 부드럽게.",
      "es": "Cortés: ておきます suaviza el no.",
      "zh": "禮貌——ておきます讓拒絕更柔和。"
     }
    },
    {
     "jp": "せっかくのご提案ですが、今回は見送らせていただければと思います。",
     "kana": "せっかくのごていあんですが、こんかいはみおくらせていただければとおもいます。",
     "romaji": "sekkaku no goteian desu ga, konkai wa miokurasete itadakereba to omoimasu.",
     "t": {
      "en": "Thank you for the suggestion, but I'd like to hold off this time.",
      "ko": "좋은 제안이지만, 이번에는 보류하게 해 주시면 좋겠습니다.",
      "es": "Gracias por la propuesta, pero esta vez preferiría dejarlo pasar.",
      "zh": "感謝您的提案，這次希望先暫緩。"
     },
     "note": {
      "en": "Business formal — the graceful corporate no.",
      "ko": "비즈니스 격식 — 우아한 비즈니스 거절.",
      "es": "Formal de empresa: el «no» elegante.",
      "zh": "商務正式——優雅的商務拒絕。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-024",
   "cat": "refusal",
   "scene": {
    "en": "Saying you don't understand",
    "ko": "이해하지 못했을 때",
    "es": "Decir que no has entendido",
    "zh": "表示沒聽懂"
   },
   "levels": [
    {
     "jp": "え、わかんない。",
     "kana": "え、わかんない。",
     "romaji": "e, wakannai.",
     "t": {
      "en": "Huh? I don't get it.",
      "ko": "어, 모르겠어.",
      "es": "Eh, no entiendo.",
      "zh": "咦，聽不懂。"
     },
     "note": {
      "en": "Casual — friends; never to a teacher or client.",
      "ko": "반말 — 친구에게. 선생님·고객엔 절대 금지.",
      "es": "Informal: amigos; nunca a un profesor o cliente.",
      "zh": "半語——朋友可以，老師客戶前別說。"
     }
    },
    {
     "jp": "すみません、よくわかりません。",
     "kana": "すみません、よくわかりません。",
     "romaji": "sumimasen, yoku wakarimasen.",
     "t": {
      "en": "Sorry, I don't quite understand.",
      "ko": "죄송하지만 잘 모르겠어요.",
      "es": "Perdón, no acabo de entenderlo.",
      "zh": "不好意思，我不太明白。"
     },
     "note": {
      "en": "Polite — safe and honest anywhere.",
      "ko": "정중 — 어디서나 정직하고 안전.",
      "es": "Cortés: honesto y seguro en cualquier sitio.",
      "zh": "禮貌——到哪都誠實安全。"
     }
    },
    {
     "jp": "恐れ入りますが、もう一度ご説明いただけますでしょうか。",
     "kana": "おそれいりますが、もういちどごせつめいいただけますでしょうか。",
     "romaji": "osoreirimasu ga, mou ichido gosetumei itadakemasu deshou ka.",
     "t": {
      "en": "I'm sorry, could you please explain that once more?",
      "ko": "송구스럽지만, 한 번 더 설명해 주실 수 있을까요?",
      "es": "Disculpe, ¿podría explicármelo una vez más?",
      "zh": "不好意思，可以再說明一次嗎？"
     },
     "note": {
      "en": "Very polite — meetings and with seniors.",
      "ko": "매우 공손 — 회의·윗사람에게.",
      "es": "Muy cortés: reuniones y superiores.",
      "zh": "非常客氣——會議與對長輩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-025",
   "cat": "refusal",
   "scene": {
    "en": "Apologizing for a small mistake",
    "ko": "작은 실수 사과",
    "es": "Disculparse por un pequeño error",
    "zh": "為小失誤道歉"
   },
   "levels": [
    {
     "jp": "ごめん、まちがえた。",
     "kana": "ごめん、まちがえた。",
     "romaji": "gomen, machigaeta.",
     "t": {
      "en": "Sorry, my bad.",
      "ko": "미안, 내가 틀렸어.",
      "es": "Perdona, me equivoqué.",
      "zh": "抱歉，我弄錯了。"
     },
     "note": {
      "en": "Casual — close friends and family.",
      "ko": "반말 — 가까운 친구·가족에게.",
      "es": "Informal: amigos cercanos y familia.",
      "zh": "半語——親近朋友家人。"
     }
    },
    {
     "jp": "すみません、間違えました。",
     "kana": "すみません、まちがえました。",
     "romaji": "sumimasen, machigaemashita.",
     "t": {
      "en": "Sorry, I made a mistake.",
      "ko": "죄송합니다, 제가 잘못했어요.",
      "es": "Perdón, me he equivocado.",
      "zh": "不好意思，我弄錯了。"
     },
     "note": {
      "en": "Polite — natural at work and shops.",
      "ko": "정중 — 직장·가게에서 자연스러워요.",
      "es": "Cortés: natural en el trabajo y tiendas.",
      "zh": "禮貌——職場與店裡很自然。"
     }
    },
    {
     "jp": "大変申し訳ございません。すぐに訂正いたします。",
     "kana": "たいへんもうしわけございません。すぐにていせいいたします。",
     "romaji": "taihen moushiwake gozaimasen. sugu ni teisei itashimasu.",
     "t": {
      "en": "I'm terribly sorry. I will correct it right away.",
      "ko": "대단히 죄송합니다. 바로 정정하겠습니다.",
      "es": "Lo siento muchísimo. Lo corregiré de inmediato.",
      "zh": "非常抱歉，我馬上更正。"
     },
     "note": {
      "en": "Business formal — the full apology with action.",
      "ko": "비즈니스 격식 — 후속 조치까지 붙인 사과.",
      "es": "Formal de empresa: disculpa completa con acción.",
      "zh": "商務正式——道歉加上立即處理。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-026",
   "cat": "friends",
   "scene": {
    "en": "Asking a friend to hang out",
    "ko": "친구에게 놀자고 하기",
    "es": "Invitar a un amigo a salir",
    "zh": "約朋友出去玩"
   },
   "levels": [
    {
     "jp": "ねえ、遊ぼうよ！",
     "kana": "ねえ、あそぼうよ！",
     "romaji": "nee, asobou yo!",
     "t": {
      "en": "Hey, let's hang out!",
      "ko": "야, 놀자!",
      "es": "¡Oye, vamos a salir!",
      "zh": "喂，一起玩吧！"
     },
     "note": {
      "en": "Casual — close friends.",
      "ko": "반말 — 가까운 친구끼리.",
      "es": "Informal: amigos cercanos.",
      "zh": "半語——親近朋友之間。"
     }
    },
    {
     "jp": "今度、一緒に遊びませんか。",
     "kana": "こんど、いっしょにあそびませんか。",
     "romaji": "kondo, issho ni asobimasen ka.",
     "t": {
      "en": "Would you like to hang out together sometime?",
      "ko": "다음에 같이 놀지 않을래요?",
      "es": "¿Te gustaría que saliéramos juntos algún día?",
      "zh": "下次要不要一起出去玩？"
     },
     "note": {
      "en": "Polite invitation — friendly and low-pressure.",
      "ko": "정중 초대 — 친근하고 부담 없어요.",
      "es": "Invitación cortés: amable y sin presión.",
      "zh": "禮貌邀約——友善無壓力。"
     }
    },
    {
     "jp": "よろしければ、今度お食事でもいかがですか。",
     "kana": "よろしければ、こんどおしょくじでもいかがですか。",
     "romaji": "yoroshikereba, kondo oshokuji demo ikaga desu ka.",
     "t": {
      "en": "If you'd like, how about having a meal together sometime?",
      "ko": "괜찮으시다면, 다음에 식사라도 어떠세요?",
      "es": "Si le parece bien, ¿qué tal si comemos algún día?",
      "zh": "方便的話，下次一起吃個飯如何？"
     },
     "note": {
      "en": "Formal-polite — a date invitation for adults.",
      "ko": "격식·정중 — 어른의 데이트 신청.",
      "es": "Cortés formal: invitación para adultos.",
      "zh": "正式禮貌——成熟大人的約會邀約。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-027",
   "cat": "friends",
   "scene": {
    "en": "Thanking a friend for a gift",
    "ko": "친구의 선물에 감사",
    "es": "Agradecer un regalo de un amigo",
    "zh": "感謝朋友的禮物"
   },
   "levels": [
    {
     "jp": "ありがとう！めっちゃ嬉しい！",
     "kana": "ありがとう！めっちゃうれしい！",
     "romaji": "arigatou! meccha ureshii!",
     "t": {
      "en": "Thanks! I'm so happy!",
      "ko": "고마워! 완전 기뻐!",
      "es": "¡Gracias! ¡Me encanta!",
      "zh": "謝謝！超開心的！"
     },
     "note": {
      "en": "Casual — friends; めっちゃ is very colloquial.",
      "ko": "반말 — 친구끼리. めっちゃ는 매우 구어적.",
      "es": "Informal: amigos; めっちゃ es muy coloquial.",
      "zh": "半語——朋友之間，めっちゃ很口語。"
     }
    },
    {
     "jp": "ありがとうございます。とても嬉しいです。",
     "kana": "ありがとうございます。とてもうれしいです。",
     "romaji": "arigatou gozaimasu. totemo ureshii desu.",
     "t": {
      "en": "Thank you. I'm really happy.",
      "ko": "감사합니다. 정말 기뻐요.",
      "es": "Muchas gracias. Me alegra mucho.",
      "zh": "謝謝，我很開心。"
     },
     "note": {
      "en": "Polite — friends with an age gap, coworkers.",
      "ko": "정중 — 나이 차 있는 친구·동료에게.",
      "es": "Cortés: amigos con diferencia de edad, compañeros.",
      "zh": "禮貌——有年齡差的朋友或同事。"
     }
    },
    {
     "jp": "素敵なお品をいただき、誠にありがとうございます。",
     "kana": "すてきなおしなをいただき、まことにありがとうございます。",
     "romaji": "suteki na oshina o itadaki, makoto ni arigatou gozaimasu.",
     "t": {
      "en": "Thank you very sincerely for such a lovely gift.",
      "ko": "멋진 선물 주셔서 정말 감사합니다.",
      "es": "Muchísimas gracias por un regalo tan bonito.",
      "zh": "承蒙您送這麼好的禮物，由衷感謝。"
     },
     "note": {
      "en": "Formal — business gifts and elders.",
      "ko": "격식 — 거래처·윗사람 선물에.",
      "es": "Formal: regalos de empresa y mayores.",
      "zh": "正式——商務贈禮與長輩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-028",
   "cat": "friends",
   "scene": {
    "en": "Asking someone out for the first time",
    "ko": "첫 데이트 신청",
    "es": "Invitar a salir por primera vez",
    "zh": "第一次約對方出去"
   },
   "levels": [
    {
     "jp": "今度、二人でご飯行かない？",
     "kana": "こんど、ふたりでごはんいかない？",
     "romaji": "kondo, futari de gohan ikanai?",
     "t": {
      "en": "Wanna grab a meal, just the two of us?",
      "ko": "다음에 둘이 밥 먹으러 갈래?",
      "es": "¿Vamos a comer los dos algún día?",
      "zh": "下次要不要兩個人一起吃飯？"
     },
     "note": {
      "en": "Casual — friendly but clearly a date; use with peers.",
      "ko": "반말 — 친근하지만 데이트 느낌. 또래에게.",
      "es": "Informal pero deja claro que es una cita; con pares.",
      "zh": "半語——親切但明確是約會，同輩之間。"
     }
    },
    {
     "jp": "よかったら、今度一緒にご飯に行きませんか。",
     "kana": "よかったら、こんどいっしょにごはんにいきませんか。",
     "romaji": "yokattara, kondo issho ni gohan ni ikimasen ka.",
     "t": {
      "en": "If you'd like, would you like to get dinner together sometime?",
      "ko": "괜찮으면 다음에 같이 밥 먹으러 가지 않을래요?",
      "es": "Si quieres, ¿vamos a cenar juntos algún día?",
      "zh": "方便的話，下次要不要一起吃飯？"
     },
     "note": {
      "en": "Polite — the standard gentle date ask.",
      "ko": "정중 — 가장 기본적이고 부드러운 데이트 신청.",
      "es": "Cortés: la invitación de cita estándar y suave.",
      "zh": "禮貌——最標準溫柔的約會邀約。"
     }
    },
    {
     "jp": "失礼でなければ、今度お食事にご一緒させていただけませんか。",
     "kana": "しつれいでなければ、こんどおしょくじにごいっしょさせていただけませんか。",
     "romaji": "shitsurei de nakereba, kondo oshokuji ni goissho sasete itadakemasen ka.",
     "t": {
      "en": "If I'm not being too forward, might I join you for a meal sometime?",
      "ko": "실례가 아니라면, 다음에 식사 자리를 함께할 수 있을까요?",
      "es": "Si no le parece atrevido, ¿podría acompañarle a comer algún día?",
      "zh": "若不嫌冒昧，下次能否讓我請您一起吃個飯？"
     },
     "note": {
      "en": "Very formal — literary, or appropriate for a senior/executive.",
      "ko": "매우 격식 — 문어체 느낌, 윗사람·임원에게.",
      "es": "Muy formal: literario o para alguien de más nivel.",
      "zh": "非常正式——偏書面，適合對長輩或主管。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-029",
   "cat": "friends",
   "scene": {
    "en": "Breaking up gently",
    "ko": "이별을 조심스럽게 전할 때",
    "es": "Terminar una relación con suavidad",
    "zh": "溫和提出分手"
   },
   "levels": [
    {
     "jp": "ごめん、もう別れよう。",
     "kana": "ごめん、もうわかれよう。",
     "romaji": "gomen, mou wakareyou.",
     "t": {
      "en": "Sorry, let's break up.",
      "ko": "미안, 그만 헤어지자.",
      "es": "Perdona, mejor déjalo.",
      "zh": "抱歉，我們分手吧。"
     },
     "note": {
      "en": "Very casual and blunt — only if you must be direct.",
      "ko": "아주 직설적 반말 — 정말 직설적이어야 할 때만.",
      "es": "Informal y directo: solo si hay que serlo.",
      "zh": "半語且直接——只在必須直說時。"
     }
    },
    {
     "jp": "ごめんね、別れたいと思っています。",
     "kana": "ごめんね、わかれたいとおもっています。",
     "romaji": "gomen ne, wakaretai to omotte imasu.",
     "t": {
      "en": "I'm sorry — I've been thinking I'd like to end this.",
      "ko": "미안해, 우리 헤어지는 게 좋겠다고 생각하고 있어.",
      "es": "Lo siento, he estado pensando que quiero terminar.",
      "zh": "對不起，我在想我們還是分開吧。"
     },
     "note": {
      "en": "Soft-polite — gentle but clear; do it in person.",
      "ko": "부드러운 정중체 — 완곡하지만 분명하게, 직접 만나서.",
      "es": "Cortés y suave: claro pero amable; en persona.",
      "zh": "溫柔禮貌——委婉但明確，當面說。"
     }
    },
    {
     "jp": "大変申し訳ありませんが、この関係を続けることは難しいと考えております。",
     "kana": "たいへんもうしわけありませんが、このかんけいをつづけることはむずかしいとかんがえております。",
     "romaji": "taihen moushiwake arimasen ga, kono kankei o tsuzukeru koto wa muzukashii to kangaete orimasu.",
     "t": {
      "en": "I'm truly sorry, but I believe continuing this relationship would be difficult.",
      "ko": "정말 죄송하지만, 이 관계를 이어가기는 어렵다고 생각하고 있습니다.",
      "es": "Lo siento mucho, pero creo que continuar esta relación sería difícil.",
      "zh": "非常抱歉，我認為要繼續這段關係很困難。"
     },
     "note": {
      "en": "Formal — heavy, serious, final.",
      "ko": "격식 — 무겁고 진지하며 최종적인 표현.",
      "es": "Formal: serio, grave y definitivo.",
      "zh": "正式——沉重、認真且是最終表態。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-030",
   "cat": "friends",
   "scene": {
    "en": "Saying you like someone (confession)",
    "ko": "좋아한다고 고백할 때",
    "es": "Confesar que te gusta alguien",
    "zh": "告白喜歡對方"
   },
   "levels": [
    {
     "jp": "あのさ、君のこと好きなんだ。",
     "kana": "あのさ、きみのことすきなんだ。",
     "romaji": "ano sa, kimi no koto suki nan da.",
     "t": {
      "en": "Hey… I really like you.",
      "ko": "있잖아, 너 좋아해.",
      "es": "Oye… me gustas mucho.",
      "zh": "那個……我喜歡你。"
     },
     "note": {
      "en": "Casual confession — nervous and sincere; one-on-one.",
      "ko": "반말 고백 — 떨리지만 진심. 일대일로.",
      "es": "Confesión informal: nerviosa y sincera, cara a cara.",
      "zh": "半語告白——緊張但真誠，一對一時說。"
     }
    },
    {
     "jp": "あの、お伝えしたいことがあります。あなたのことが好きです。",
     "kana": "あの、おつたえしたいことがあります。あなたのことがすきです。",
     "romaji": "ano, otsutae shitai koto ga arimasu. anata no koto ga suki desu.",
     "t": {
      "en": "Um, there's something I'd like to tell you. I like you.",
      "ko": "저기, 전하고 싶은 말이 있어요. 좋아해요.",
      "es": "Eh, hay algo que quiero decirte. Me gustas.",
      "zh": "那個，有件事想告訴你。我喜歡你。"
     },
     "note": {
      "en": "Polite confession — です/ます makes it respectful and sincere.",
      "ko": "정중 고백 — です/ます로 예의 바르게.",
      "es": "Confesión cortés: です/ます suena respetuoso y sincero.",
      "zh": "禮貌告白——用です/ます顯得誠懇尊重。"
     }
    },
    {
     "jp": "不躾なお願いではございますが、お付き合いいただけますでしょうか。",
     "kana": "ぶしつけなおねがいではございますが、おつきあいいただけますでしょうか。",
     "romaji": "bushitsuke na onegai dewa gozaimasu ga, otsukiai itadakemasu deshou ka.",
     "t": {
      "en": "This may be forward of me, but would you consider seeing me?",
      "ko": "무례를 무릅쓴 부탁입니다만, 사귀어 주실 수 있을까요?",
      "es": "Perdone mi atrevimiento, ¿aceptaría salir conmigo?",
      "zh": "冒昧地請問，您願意和我交往嗎？"
     },
     "note": {
      "en": "Very formal — storybook-like; only in jest or a very formal setting.",
      "ko": "매우 격식 — 소설 같은 표현. 농담이나 아주 격식 있는 자리에서만.",
      "es": "Muy formal: suena a novela; solo en broma o contexto muy formal.",
      "zh": "非常正式——像小說，只在玩笑或極正式場合用。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-031",
   "cat": "work",
   "scene": {
    "en": "Asking a coworker for a moment of their time",
    "ko": "동료에게 잠시 시간 요청",
    "es": "Pedir un momento a un compañero",
    "zh": "請同事撥空"
   },
   "levels": [
    {
     "jp": "ねえ、ちょっと時間ある？",
     "kana": "ねえ、ちょっとじかんある？",
     "romaji": "nee, chotto jikan aru?",
     "t": {
      "en": "Hey, got a minute?",
      "ko": "야, 잠깐 시간 있어?",
      "es": "Oye, ¿tienes un minuto?",
      "zh": "喂，有空嗎？"
     },
     "note": {
      "en": "Casual — only with close peers at work.",
      "ko": "반말 — 직장에서 아주 가까운 동료에게만.",
      "es": "Informal: solo con compañeros muy cercanos.",
      "zh": "半語——只對很熟的同事。"
     }
    },
    {
     "jp": "お忙しいところすみません、少しお時間をいただけますか。",
     "kana": "おいそがしいところすみません、すこしおじかんをいただけますか。",
     "romaji": "oisogashii tokoro sumimasen, sukoshi ojikan o itadakemasu ka.",
     "t": {
      "en": "Sorry to interrupt — do you have a moment?",
      "ko": "바쁘신데 죄송합니다, 잠깐 시간 괜찮으실까요?",
      "es": "Perdón por interrumpir, ¿tiene un momento?",
      "zh": "抱歉打擾，可以耽誤您一點時間嗎？"
     },
     "note": {
      "en": "Polite — the workplace default.",
      "ko": "정중 — 직장에서의 기본.",
      "es": "Cortés: lo estándar en la oficina.",
      "zh": "禮貌——職場的基本說法。"
     }
    },
    {
     "jp": "恐れ入りますが、お時間を少しいただけますでしょうか。",
     "kana": "おそれいりますが、おじかんをすこしいただけますでしょうか。",
     "romaji": "osoreirimasu ga, ojikan o sukoshi itadakemasu deshou ka.",
     "t": {
      "en": "I do apologize for the interruption, but might I have a little of your time?",
      "ko": "송구스럽지만, 시간을 조금 낼 수 있을까요?",
      "es": "Disculpe la molestia, ¿me concedería un poco de su tiempo?",
      "zh": "不好意思，能否耽誤您一點時間呢？"
     },
     "note": {
      "en": "Very polite — to a manager or client.",
      "ko": "매우 공손 — 상사·고객에게.",
      "es": "Muy cortés: a un jefe o cliente.",
      "zh": "非常客氣——對主管或客戶。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-032",
   "cat": "work",
   "scene": {
    "en": "Asking your boss to approve something",
    "ko": "상사에게 결재·승인 요청",
    "es": "Pedir aprobación al jefe",
    "zh": "請上司核准"
   },
   "levels": [
    {
     "jp": "これ、見といて。",
     "kana": "これ、みといて。",
     "romaji": "kore, mitoite.",
     "t": {
      "en": "Look at this, okay?",
      "ko": "이거 봐 줘.",
      "es": "Mira esto.",
      "zh": "看一下這個。"
     },
     "note": {
      "en": "Casual — never use with a boss in Japan; peer-only.",
      "ko": "반말 — 일본에선 상사에게 절대 금지. 동료끼리만.",
      "es": "Informal: nunca con un jefe en Japón; solo pares.",
      "zh": "半語——在日本絕對不能對上司說，僅限同輩。"
     }
    },
    {
     "jp": "確認していただけますか。",
     "kana": "かくにんしていただけますか。",
     "romaji": "kakunin shite itadakemasu ka.",
     "t": {
      "en": "Could you check this, please?",
      "ko": "확인해 주실 수 있나요?",
      "es": "¿Podría revisarlo?",
      "zh": "可以請您確認一下嗎？"
     },
     "note": {
      "en": "Polite — safe and normal with a boss.",
      "ko": "정중 — 상사에게 무난해요.",
      "es": "Cortés: seguro y normal con un jefe.",
      "zh": "禮貌——對上司很穩妥。"
     }
    },
    {
     "jp": "お忙しいところ恐れ入りますが、ご確認のうえ、ご承認いただけますでしょうか。",
     "kana": "おいそがしいところおそれいりますが、ごかくにんのうえ、ごしょうにんいただけますでしょうか。",
     "romaji": "oisogashii tokoro osoreirimasu ga, gokakunin no ue, goshounin itadakemasu deshou ka.",
     "t": {
      "en": "Sorry to trouble you — after you've reviewed it, might I ask for your approval?",
      "ko": "바쁘신 중에 죄송합니다만, 확인 후 승인해 주실 수 있을까요?",
      "es": "Siento molestarlo; tras revisarlo, ¿podría darme su aprobación?",
      "zh": "百忙中不好意思，確認後可以請您批准嗎？"
     },
     "note": {
      "en": "Business formal — emails and approval requests.",
      "ko": "비즈니스 격식 — 메일·결재 요청.",
      "es": "Formal de empresa: correos y solicitudes de aprobación.",
      "zh": "商務正式——郵件與簽核申請。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-033",
   "cat": "work",
   "scene": {
    "en": "Answering the phone at the office",
    "ko": "사무실에서 전화 받기",
    "es": "Contestar el teléfono en la oficina",
    "zh": "在辦公室接電話"
   },
   "levels": [
    {
     "jp": "もしもし？",
     "kana": "もしもし？",
     "romaji": "moshimoshi?",
     "t": {
      "en": "Hello?",
      "ko": "여보세요?",
      "es": "¿Dígame?",
      "zh": "喂？"
     },
     "note": {
      "en": "Casual — friends only; too casual for an office line.",
      "ko": "반말체 — 친구에게만. 사무실 전화엔 편해요.",
      "es": "Informal: solo amigos; demasiado informal para la oficina.",
      "zh": "半語——只對朋友，辦公室電話別用。"
     }
    },
    {
     "jp": "お電話ありがとうございます。◯◯株式会社です。",
     "kana": "おでんわありがとうございます。◯◯かぶしきがいしゃです。",
     "romaji": "odenwa arigatou gozaimasu. ◯◯ kabushiki gaisha desu.",
     "t": {
      "en": "Thank you for calling. This is ◯◯ Corporation.",
      "ko": "전화 주셔서 감사합니다. ◯◯주식회사입니다.",
      "es": "Gracias por llamar. Le habla ◯◯ Corporation.",
      "zh": "感謝來電。這裡是 ◯◯ 股份有限公司。"
     },
     "note": {
      "en": "Polite — standard business phone greeting.",
      "ko": "정중 — 비즈니스 전화의 기본.",
      "es": "Cortés: saludo telefónico estándar.",
      "zh": "禮貌——商務電話的標準問候。"
     }
    },
    {
     "jp": "お電話ありがとうございます。◯◯株式会社の田中でございます。いつもお世話になっております。",
     "kana": "おでんわありがとうございます。◯◯かぶしきがいしゃのたなかでございます。いつもおせわになっております。",
     "romaji": "odenwa arigatou gozaimasu. ◯◯ kabushiki gaisha no tanaka de gozaimasu. itsumo osewa ni natte orimasu.",
     "t": {
      "en": "Thank you for calling. This is Tanaka of ◯◯ Corporation. Thank you for your continued support.",
      "ko": "전화 주셔서 감사합니다. ◯◯주식회사 다나카입니다. 항상 신세 지고 있습니다.",
      "es": "Gracias por llamar. Soy Tanaka de ◯◯ Corporation. Gracias por su continuo apoyo.",
      "zh": "感謝來電。我是 ◯◯ 公司的田中，承蒙關照。"
     },
     "note": {
      "en": "Full business keigo — the textbook office pickup.",
      "ko": "완전 비즈니스 경어 — 교과서적 사무실 응대.",
      "es": "Keigo de oficina completo: el clásico.",
      "zh": "完整商務敬語——標準辦公室應答。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-034",
   "cat": "work",
   "scene": {
    "en": "Talking about a raise or working conditions",
    "ko": "급여·근무 조건 협의",
    "es": "Hablar de sueldo o condiciones",
    "zh": "討論加薪或條件"
   },
   "levels": [
    {
     "jp": "給料、上げてほしいんだけど。",
     "kana": "きゅうりょう、あげてほしいんだけど。",
     "romaji": "kyuuryou, agete hoshii n dakedo.",
     "t": {
      "en": "I'd like a raise.",
      "ko": "월급 좀 올려 줬으면 하는데.",
      "es": "Me gustaría que me subieras el sueldo.",
      "zh": "希望你能幫我加薪。"
     },
     "note": {
      "en": "Casual — too blunt for Japanese workplaces.",
      "ko": "반말 — 일본 직장에선 너무 직설적.",
      "es": "Informal: demasiado directo en la empresa japonesa.",
      "zh": "半語——在日本職場太直接。"
     }
    },
    {
     "jp": "お給料について、少しお話ししたいことがあるのですが。",
     "kana": "おきゅうりょうについて、すこしおはなししたいことがあるのですが。",
     "romaji": "okyuuryou ni tsuite, sukoshi ohanashi shitai koto ga aru no desu ga.",
     "t": {
      "en": "I'd like to talk a little about my salary.",
      "ko": "급여에 대해 잠깐 말씀드리고 싶은 게 있는데요.",
      "es": "Quisiera hablar un poco sobre mi sueldo.",
      "zh": "關於薪水，有些話想跟您聊聊。"
     },
     "note": {
      "en": "Polite — opens the topic; the boss will ask for details.",
      "ko": "정중 — 주제를 꺼내는 표현. 자세한 건 상사가 물어요.",
      "es": "Cortés: abre el tema; el jefe preguntará detalles.",
      "zh": "禮貌——先開話題，細節等上司問。"
     }
    },
    {
     "jp": "お給料の改定について、ご検討いただけますでしょうか。",
     "kana": "おきゅうりょうのかいていについて、ごけんとういただけますでしょうか。",
     "romaji": "okyuuryou no kaitei ni tsuite, gokentou itadakemasu deshou ka.",
     "t": {
      "en": "Would you consider a revision of my salary?",
      "ko": "급여 인상에 대해 검토해 주실 수 있을까요?",
      "es": "¿Consideraría una revisión de mi salario?",
      "zh": "關於調薪，能否請您考慮一下？"
     },
     "note": {
      "en": "Formal — written requests and formal reviews.",
      "ko": "격식 — 문서 요청·공식 인사평가 자리.",
      "es": "Formal: solicitudes por escrito y evaluaciones formales.",
      "zh": "正式——書面申請與正式考核場合。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-035",
   "cat": "work",
   "scene": {
    "en": "Greeting a client at a first meeting",
    "ko": "첫 거래처 미팅 인사",
    "es": "Saludar a un cliente en la primera reunión",
    "zh": "與客戶初次見面問候"
   },
   "levels": [
    {
     "jp": "はじめまして！よろしく！",
     "kana": "はじめまして！よろしく！",
     "romaji": "hajimemashite! yoroshiku!",
     "t": {
      "en": "Hi, nice to meet you!",
      "ko": "처음 뵙겠습니다! 잘 부탁해요!",
      "es": "¡Hola, encantado!",
      "zh": "初次見面！請多指教！"
     },
     "note": {
      "en": "Casual — never with a client in Japan; learn it to recognise it.",
      "ko": "반말 — 일본 고객에겐 절대 금지. 들어만 두세요.",
      "es": "Informal: nunca con un cliente en Japón; solo para reconocerlo.",
      "zh": "半語——在日本絕不能對客戶說，聽懂就好。"
     }
    },
    {
     "jp": "はじめまして。◯◯会社の田中です。よろしくお願いします。",
     "kana": "はじめまして。◯◯かいしゃのたなかです。よろしくおねがいします。",
     "romaji": "hajimemashite. ◯◯ kaisha no tanaka desu. yoroshiku onegai shimasu.",
     "t": {
      "en": "Nice to meet you. I'm Tanaka from ◯◯ Company. Pleased to work with you.",
      "ko": "처음 뵙겠습니다. ◯◯회사 다나카입니다. 잘 부탁드립니다.",
      "es": "Encantado. Soy Tanaka de ◯◯ Company. Un placer.",
      "zh": "初次見面。我是 ◯◯ 公司的田中，請多指教。"
     },
     "note": {
      "en": "Polite — the safe, standard first greeting.",
      "ko": "정중 — 안전하고 기본적인 첫 인사.",
      "es": "Cortés: el primer saludo seguro y estándar.",
      "zh": "禮貌——安全的基本初次問候。"
     }
    },
    {
     "jp": "はじめまして。◯◯会社の田中と申します。本日はお時間をいただき、誠にありがとうございます。",
     "kana": "はじめまして。◯◯かいしゃのたなかともうします。ほんじつはおじかんをいただき、まことにありがとうございます。",
     "romaji": "hajimemashite. ◯◯ kaisha no tanaka to moushimasu. honjitsu wa ojikan o itadaki, makoto ni arigatou gozaimasu.",
     "t": {
      "en": "Nice to meet you. I'm Tanaka of ◯◯ Company. Thank you very much for your time today.",
      "ko": "처음 뵙겠습니다. ◯◯회사 다나카라고 합니다. 오늘 시간 내 주셔서 정말 감사합니다.",
      "es": "Encantado. Soy Tanaka de ◯◯ Company. Muchísimas gracias por su tiempo hoy.",
      "zh": "初次見面，我是 ◯◯ 公司的田中。非常感謝您今天撥冗。"
     },
     "note": {
      "en": "Full keigo — the impressive business handshake line.",
      "ko": "완전 경어 — 인상적인 비즈니스 첫인사.",
      "es": "Keigo completo: la línea de presentación impecable.",
      "zh": "完整敬語——最得體的商務開場。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-036",
   "cat": "phone",
   "scene": {
    "en": "Texting a friend that you'll be late",
    "ko": "친구에게 늦는다고 문자",
    "es": "Avisar a un amigo por mensaje de que llegas tarde",
    "zh": "傳訊息給朋友說會遲到"
   },
   "levels": [
    {
     "jp": "ごめん、少し遅れる！",
     "kana": "ごめん、すこしおくれる！",
     "romaji": "gomen, sukoshi okureru!",
     "t": {
      "en": "Sorry, I'll be a bit late!",
      "ko": "미안, 조금 늦을게!",
      "es": "Perdón, ¡llego un poco tarde!",
      "zh": "抱歉，我會晚一點到！"
     },
     "note": {
      "en": "Casual — friends; fine in texts.",
      "ko": "반말 — 친구에게. 문자에 자연스러워요.",
      "es": "Informal: amigos; normal en mensajes.",
      "zh": "半語——朋友之間，訊息裡很自然。"
     }
    },
    {
     "jp": "すみません、少し遅れます。",
     "kana": "すみません、すこしおくれます。",
     "romaji": "sumimasen, sukoshi okuremasu.",
     "t": {
      "en": "Sorry, I'll be a little late.",
      "ko": "죄송합니다, 조금 늦겠습니다.",
      "es": "Perdón, llegaré un poco tarde.",
      "zh": "不好意思，我會晚一點到。"
     },
     "note": {
      "en": "Polite — safe for work or anyone.",
      "ko": "정중 — 직장·누구에게나 안전.",
      "es": "Cortés: seguro en el trabajo y con cualquiera.",
      "zh": "禮貌——職場或任何人前都安全。"
     }
    },
    {
     "jp": "申し訳ございません。少々遅れますので、ご了承くださいませ。",
     "kana": "もうしわけございません。しょうしょうおくれますので、ごりょうしょうくださいませ。",
     "romaji": "moushiwake gozaimasen. shoushou okuremasu node, goryoushou kudasaimase.",
     "t": {
      "en": "I sincerely apologize. I'll be a little late — thank you for your understanding.",
      "ko": "죄송합니다. 조금 늦을 예정이오니 양해 부탁드립니다.",
      "es": "Lo siento mucho. Llegaré un poco tarde; agradezco su comprensión.",
      "zh": "非常抱歉，會稍晚一些，敬請見諒。"
     },
     "note": {
      "en": "Very formal — clients and superiors.",
      "ko": "매우 격식 — 고객·상사에게.",
      "es": "Muy formal: clientes y superiores.",
      "zh": "非常正式——對客戶與上司。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-037",
   "cat": "phone",
   "scene": {
    "en": "Calling a friend to chat",
    "ko": "친구에게 전화해서 수다",
    "es": "Llamar a un amigo para charlar",
    "zh": "打電話跟朋友聊天"
   },
   "levels": [
    {
     "jp": "もしもし、今大丈夫？",
     "kana": "もしもし、いまだいじょうぶ？",
     "romaji": "moshimoshi, ima daijoubu?",
     "t": {
      "en": "Hey, is now a good time?",
      "ko": "여보세요, 지금 괜찮아?",
      "es": "¿Hola? ¿Ahora te viene bien?",
      "zh": "喂，現在方便嗎？"
     },
     "note": {
      "en": "Casual — friends and family.",
      "ko": "반말 — 친구·가족에게.",
      "es": "Informal: amigos y familia.",
      "zh": "半語——朋友家人。"
     }
    },
    {
     "jp": "もしもし、今お電話大丈夫ですか。",
     "kana": "もしもし、いまおでんわだいじょうぶですか。",
     "romaji": "moshimoshi, ima odenwa daijoubu desu ka.",
     "t": {
      "en": "Hello, is now a good time to talk?",
      "ko": "여보세요, 지금 통화 괜찮으세요?",
      "es": "¿Hola? ¿Ahora es buen momento para hablar?",
      "zh": "喂，現在方便通話嗎？"
     },
     "note": {
      "en": "Polite — respectful of their time.",
      "ko": "정중 — 상대 시간을 존중하는 표현.",
      "es": "Cortés: respeta su tiempo.",
      "zh": "禮貌——尊重對方時間。"
     }
    },
    {
     "jp": "お忙しいところ失礼いたします。今、お電話よろしいでしょうか。",
     "kana": "おいそがしいところしつれいいたします。いま、おでんわよろしいでしょうか。",
     "romaji": "oisogashii tokoro shitsurei itashimasu. ima, odenwa yoroshii deshou ka.",
     "t": {
      "en": "Excuse me for calling at a busy time. Is now a good moment to speak?",
      "ko": "바쁘신 중에 실례합니다. 지금 통화 가능하실까요?",
      "es": "Disculpe la interrupción. ¿Podemos hablar ahora?",
      "zh": "百忙中打擾了。現在方便講電話嗎？"
     },
     "note": {
      "en": "Very formal — business calls.",
      "ko": "매우 격식 — 비즈니스 통화.",
      "es": "Muy formal: llamadas de empresa.",
      "zh": "非常正式——商務通話。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-038",
   "cat": "phone",
   "scene": {
    "en": "Leaving a voicemail",
    "ko": "음성 메시지 남기기",
    "es": "Dejar un mensaje de voz",
    "zh": "留下語音留言"
   },
   "levels": [
    {
     "jp": "あとで折り返してね。",
     "kana": "あとでおりかえしてね。",
     "romaji": "ato de orikaeshite ne.",
     "t": {
      "en": "Call me back later, okay?",
      "ko": "나중에 다시 전화해 줘.",
      "es": "Llámame luego, ¿vale?",
      "zh": "之後回我電話喔。"
     },
     "note": {
      "en": "Casual — friends; too casual for a business line.",
      "ko": "반말 — 친구에게. 비즈니스엔 편해요.",
      "es": "Informal: amigos; demasiado informal para negocios.",
      "zh": "半語——朋友可以，商務太隨便。"
     }
    },
    {
     "jp": "お手数ですが、折り返しお電話をいただけますか。",
     "kana": "おてすうですが、おりかえしおでんわをいただけますか。",
     "romaji": "otesuu desu ga, orikaeshi odenwa o itadakemasu ka.",
     "t": {
      "en": "Sorry to trouble you — could you call me back?",
      "ko": "번거롭겠지만 다시 전화 주실 수 있을까요?",
      "es": "Siento molestarlo, ¿podría devolverme la llamada?",
      "zh": "麻煩您一下，可以請您回電嗎？"
     },
     "note": {
      "en": "Polite — standard voicemail request.",
      "ko": "정중 — 음성메시지의 기본.",
      "es": "Cortés: la petición estándar en un buzón.",
      "zh": "禮貌——語音留言的標準請求。"
     }
    },
    {
     "jp": "お忙しいところ恐れ入りますが、ご都合のよいときにご連絡いただけますと幸いです。",
     "kana": "おいそがしいところおそれいりますが、ごつごうのよいときにごれんらくいただけますとさいわいです。",
     "romaji": "oisogashii tokoro osoreirimasu ga, gotsugou no yoi toki ni gorenraku itadakemasu to saiwai desu.",
     "t": {
      "en": "I'm sorry to trouble you — I'd appreciate it if you could contact me when convenient.",
      "ko": "바쁘신 중에 송구스럽지만, 편하실 때 연락 주시면 감사하겠습니다.",
      "es": "Siento molestarlo; le agradecería que me contactara cuando le venga bien.",
      "zh": "不好意思打擾您，方便的時候請與我聯絡，不勝感激。"
     },
     "note": {
      "en": "Very formal — elegant, polite voicemail.",
      "ko": "매우 공손 — 품격 있는 음성메시지.",
      "es": "Muy cortés: buzón elegante y formal.",
      "zh": "非常客氣——優雅正式的留言。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-039",
   "cat": "phone",
   "scene": {
    "en": "Apologizing for a late reply",
    "ko": "답장이 늦은 것 사과",
    "es": "Disculparse por responder tarde",
    "zh": "為回覆太晚道歉"
   },
   "levels": [
    {
     "jp": "ごめん、返信遅れた！",
     "kana": "ごめん、へんしんおくれた！",
     "romaji": "gomen, henshin okureta!",
     "t": {
      "en": "Sorry for the late reply!",
      "ko": "미안, 답장 늦었어!",
      "es": "¡Perdón por responder tarde!",
      "zh": "抱歉，回晚了！"
     },
     "note": {
      "en": "Casual — friends; very common in texts.",
      "ko": "반말 — 친구끼리 문자에서 흔해요.",
      "es": "Informal: amigos; muy común en mensajes.",
      "zh": "半語——朋友訊息裡很常見。"
     }
    },
    {
     "jp": "返信が遅れてすみません。",
     "kana": "へんしんがおくれてすみません。",
     "romaji": "henshin ga okurete sumimasen.",
     "t": {
      "en": "Sorry for the late reply.",
      "ko": "답장이 늦어서 죄송합니다.",
      "es": "Perdón por responder tarde.",
      "zh": "抱歉回覆晚了。"
     },
     "note": {
      "en": "Polite — works with anyone, texts or email.",
      "ko": "정중 — 문자·메일 어디에나.",
      "es": "Cortés: vale con cualquiera, mensajes o correo.",
      "zh": "禮貌——訊息郵件都適用。"
     }
    },
    {
     "jp": "ご連絡が遅れ、大変申し訳ございません。",
     "kana": "ごれんらくがおくれ、たいへんもうしわけございません。",
     "romaji": "gorenraku ga okure, taihen moushiwake gozaimasen.",
     "t": {
      "en": "I sincerely apologize for my delayed response.",
      "ko": "연락이 늦어 대단히 죄송합니다.",
      "es": "Lamento profundamente haber tardado en responder.",
      "zh": "聯絡晚了，非常抱歉。"
     },
     "note": {
      "en": "Business formal — clients and managers.",
      "ko": "비즈니스 격식 — 고객·상사에게.",
      "es": "Formal de empresa: clientes y jefes.",
      "zh": "商務正式——客戶與上司。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-040",
   "cat": "phone",
   "scene": {
    "en": "Asking someone to send something by email",
    "ko": "이메일로 보내 달라고 부탁",
    "es": "Pedir que envíen algo por correo",
    "zh": "請對方用郵件寄送"
   },
   "levels": [
    {
     "jp": "メールで送ってくれる？",
     "kana": "メールでおくってくれる？",
     "romaji": "meeru de okutte kureru?",
     "t": {
      "en": "Can you email it to me?",
      "ko": "메일로 보내 줄래?",
      "es": "¿Me lo mandas por correo?",
      "zh": "可以寄郵件給我嗎？"
     },
     "note": {
      "en": "Casual — friends and peers.",
      "ko": "반말 — 친구·동료끼리.",
      "es": "Informal: amigos y pares.",
      "zh": "半語——朋友同輩之間。"
     }
    },
    {
     "jp": "メールで送っていただけますか。",
     "kana": "メールでおくっていただけますか。",
     "romaji": "meeru de okutte itadakemasu ka.",
     "t": {
      "en": "Could you send it by email?",
      "ko": "메일로 보내 주실 수 있나요?",
      "es": "¿Podría enviarlo por correo?",
      "zh": "可以請您用郵件寄給我嗎？"
     },
     "note": {
      "en": "Polite — standard work request.",
      "ko": "정중 — 업무 요청의 기본.",
      "es": "Cortés: petición estándar de trabajo.",
      "zh": "禮貌——工作請求的基本款。"
     }
    },
    {
     "jp": "お手数ですが、メールにてお送りいただけますでしょうか。",
     "kana": "おてすうですが、メールにておおくりいただけますでしょうか。",
     "romaji": "otesuu desu ga, meeru nite ookuri itadakemasu deshou ka.",
     "t": {
      "en": "Sorry for the trouble — might you send it by email?",
      "ko": "번거롭겠지만 이메일로 보내 주실 수 있을까요?",
      "es": "Siento molestarlo, ¿podría enviármelo por correo?",
      "zh": "麻煩您，能否請您用電子郵件寄送？"
     },
     "note": {
      "en": "Business formal — にて is written-style “by”.",
      "ko": "비즈니스 격식 — にて는 문어체 ‘~로’.",
      "es": "Formal: にて es el «por» de estilo escrito.",
      "zh": "商務正式——にて是書面體的「以…」。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-041",
   "cat": "travel",
   "scene": {
    "en": "Telling a taxi driver where to go",
    "ko": "택시에서 목적지 말하기",
    "es": "Decirle al taxista a dónde ir",
    "zh": "告訴計程車司機目的地"
   },
   "levels": [
    {
     "jp": "東京駅まで。",
     "kana": "とうきょうえきまで。",
     "romaji": "toukyou eki made.",
     "t": {
      "en": "Tokyo Station.",
      "ko": "도쿄역까지.",
      "es": "A la estación de Tokio.",
      "zh": "到東京車站。"
     },
     "note": {
      "en": "Brief — taxis accept it, but add お願いします to be kind.",
      "ko": "짧은 표현 — 택시에선 통해요. お願いします를 붙이면 더 친절.",
      "es": "Breve: vale con taxistas, pero añade «por favor».",
      "zh": "簡短——計程車聽得懂，加請字更親切。"
     }
    },
    {
     "jp": "すみません、東京駅までお願いします。",
     "kana": "すみません、とうきょうえきまでおねがいします。",
     "romaji": "sumimasen, toukyou eki made onegai shimasu.",
     "t": {
      "en": "Excuse me, to Tokyo Station, please.",
      "ko": "죄송하지만 도쿄역까지 부탁합니다.",
      "es": "Disculpe, a la estación de Tokio, por favor.",
      "zh": "不好意思，請載我到東京車站。"
     },
     "note": {
      "en": "Polite — the classic safe taxi line.",
      "ko": "정중 — 택시에서 안전한 기본.",
      "es": "Cortés: la frase segura del taxi.",
      "zh": "禮貌——計程車安全的基本說法。"
     }
    },
    {
     "jp": "恐れ入りますが、東京駅までお願いできますでしょうか。",
     "kana": "おそれいりますが、とうきょうえきまでおねがいできますでしょうか。",
     "romaji": "osoreirimasu ga, toukyou eki made onegai dekimasu deshou ka.",
     "t": {
      "en": "If you don't mind, could you take me to Tokyo Station?",
      "ko": "죄송하지만 도쿄역까지 가 주실 수 있을까요?",
      "es": "Disculpe, ¿podría llevarme a la estación de Tokio?",
      "zh": "不好意思，可以載我到東京車站嗎？"
     },
     "note": {
      "en": "Very polite — helpful with hotel-arranged cars.",
      "ko": "매우 공손 — 호텔 차량 응대에 좋아요.",
      "es": "Muy cortés: útil con coches de hotel.",
      "zh": "非常客氣——飯店叫車時很得體。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-042",
   "cat": "travel",
   "scene": {
    "en": "Asking if this train stops at a station",
    "ko": "이 전철이 그 역에 서는지 묻기",
    "es": "Preguntar si el tren para en una estación",
    "zh": "問這班車停不停某站"
   },
   "levels": [
    {
     "jp": "これ、新宿止まる？",
     "kana": "これ、しんじゅく止まる？",
     "romaji": "kore, shinjuku tomaru?",
     "t": {
      "en": "Does this stop at Shinjuku?",
      "ko": "이거 신주쿠 서?",
      "es": "¿Este para en Shinjuku?",
      "zh": "這班有停新宿嗎？"
     },
     "note": {
      "en": "Casual — fine among friends; strangers may find it abrupt.",
      "ko": "반말 — 친구끼리. 낯선 사람에겐 다소 딱딱해요.",
      "es": "Informal: entre amigos; a desconocidos suena brusco.",
      "zh": "半語——朋友之間，對陌生人略直接。"
     }
    },
    {
     "jp": "すみません、この電車は新宿に止まりますか。",
     "kana": "すみません、このでんしゃはしんじゅくにとまりますか。",
     "romaji": "sumimasen, kono densha wa shinjuku ni tomarimasu ka.",
     "t": {
      "en": "Excuse me, does this train stop at Shinjuku?",
      "ko": "죄송하지만 이 전철은 신주쿠에 서나요?",
      "es": "Disculpe, ¿este tren para en Shinjuku?",
      "zh": "不好意思，這班電車停新宿嗎？"
     },
     "note": {
      "en": "Polite — the standard platform question.",
      "ko": "정중 — 승강장에서의 기본 질문.",
      "es": "Cortés: la pregunta estándar en el andén.",
      "zh": "禮貌——月台上的基本問法。"
     }
    },
    {
     "jp": "恐れ入りますが、この電車は新宿に停まりますでしょうか。",
     "kana": "おそれいりますが、このでんしゃはしんじゅくにとまりますでしょうか。",
     "romaji": "osoreirimasu ga, kono densha wa shinjuku ni tomarimasu deshou ka.",
     "t": {
      "en": "Excuse me, might this train stop at Shinjuku?",
      "ko": "송구스럽지만, 이 전철 신주쿠에 정차하나요?",
      "es": "Disculpe, ¿este tren hará parada en Shinjuku?",
      "zh": "不好意思，請問這班電車會停新宿嗎？"
     },
     "note": {
      "en": "Very polite — good with station staff.",
      "ko": "매우 공손 — 역무원에게 좋아요.",
      "es": "Muy cortés: ideal con el personal de estación.",
      "zh": "非常客氣——對站務人員很合適。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-043",
   "cat": "travel",
   "scene": {
    "en": "Asking for directions on the street",
    "ko": "길에서 길 묻기",
    "es": "Preguntar cómo llegar en la calle",
    "zh": "在街上問路"
   },
   "levels": [
    {
     "jp": "ねえ、駅どっち？",
     "kana": "ねえ、えきどっち？",
     "romaji": "nee, eki dotchi?",
     "t": {
      "en": "Hey, which way's the station?",
      "ko": "저기, 역 어느 쪽이야?",
      "es": "Oye, ¿por dónde está la estación?",
      "zh": "喂，車站往哪邊？"
     },
     "note": {
      "en": "Casual — only friends; never approach strangers like this.",
      "ko": "반말 — 친구에게만. 낯선 사람에게 이렇게 말하면 안 돼요.",
      "es": "Informal: solo amigos; nunca así a desconocidos.",
      "zh": "半語——只對朋友，別這樣問陌生人。"
     }
    },
    {
     "jp": "すみません、駅はどちらですか。",
     "kana": "すみません、えきはどちらですか。",
     "romaji": "sumimasen, eki wa dochira desu ka.",
     "t": {
      "en": "Excuse me, which way is the station?",
      "ko": "죄송하지만 역은 어느 쪽인가요?",
      "es": "Disculpe, ¿por dónde está la estación?",
      "zh": "不好意思，請問車站在哪個方向？"
     },
     "note": {
      "en": "Polite — gentle and natural with strangers.",
      "ko": "정중 — 낯선 사람에게 부드럽고 자연스러움.",
      "es": "Cortés: suave y natural con desconocidos.",
      "zh": "禮貌——對陌生人溫柔自然。"
     }
    },
    {
     "jp": "お忙しいところ恐れ入りますが、駅への道を教えていただけますでしょうか。",
     "kana": "おいそがしいところおそれいりますが、えきへのみちをおしえていただけますでしょうか。",
     "romaji": "oisogashii tokoro osoreirimasu ga, eki e no michi o oshiete itadakemasu deshou ka.",
     "t": {
      "en": "Sorry to bother you — could you tell me the way to the station?",
      "ko": "바쁘신 중에 송구스럽지만, 역 가는 길을 알려주실 수 있을까요?",
      "es": "Siento molestarle, ¿podría indicarme el camino a la estación?",
      "zh": "百忙中打擾您，可以告訴我到車站的路嗎？"
     },
     "note": {
      "en": "Very formal — appropriate with elders and officials.",
      "ko": "매우 공손 — 어른·공무원에게 적절.",
      "es": "Muy formal: adecuado con mayores y funcionarios.",
      "zh": "非常客氣——對長輩與公務人員很得體。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-044",
   "cat": "travel",
   "scene": {
    "en": "Checking in at a hotel",
    "ko": "호텔 체크인",
    "es": "Hacer el check-in en un hotel",
    "zh": "在飯店辦理入住"
   },
   "levels": [
    {
     "jp": "チェックイン、お願い。",
     "kana": "チェックイン、おねがい。",
     "romaji": "chekku in, onegai.",
     "t": {
      "en": "Check-in, please.",
      "ko": "체크인 할게.",
      "es": "El check-in, por favor.",
      "zh": "辦入住。"
     },
     "note": {
      "en": "Casual — works but sounds curt at a nice hotel.",
      "ko": "반말 — 되긴 하지만 좋은 호텔에선 무뚝뚝해요.",
      "es": "Informal: funciona pero suena seco en un buen hotel.",
      "zh": "半語——可以，但在好飯店略生硬。"
     }
    },
    {
     "jp": "チェックインをお願いします。",
     "kana": "チェックインをおねがいします。",
     "romaji": "chekku in o onegai shimasu.",
     "t": {
      "en": "I'd like to check in, please.",
      "ko": "체크인 부탁드립니다.",
      "es": "Quisiera hacer el check-in, por favor.",
      "zh": "請幫我辦理入住。"
     },
     "note": {
      "en": "Polite — perfect at hotels of any level.",
      "ko": "정중 — 어느 호텔에서나 좋아요.",
      "es": "Cortés: perfecto en hoteles de cualquier nivel.",
      "zh": "禮貌——任何等級飯店都適用。"
     }
    },
    {
     "jp": "チェックインをさせていただきたいのですが、よろしいでしょうか。",
     "kana": "チェックインをさせていただきたいのですが、よろしいでしょうか。",
     "romaji": "chekku in o sasete itadakitai no desu ga, yoroshii deshou ka.",
     "t": {
      "en": "I'd like to check in, if that's all right.",
      "ko": "체크인을 하고 싶은데 괜찮을까요?",
      "es": "Quisiera hacer el check-in, ¿sería posible?",
      "zh": "我想辦理入住，請問方便嗎？"
     },
     "note": {
      "en": "Very polite — luxury hotels and ryokan.",
      "ko": "매우 공손 — 고급 호텔·료칸에서.",
      "es": "Muy cortés: hoteles de lujo y ryokan.",
      "zh": "非常客氣——高級飯店與旅館。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-045",
   "cat": "travel",
   "scene": {
    "en": "Asking a passerby for help when lost",
    "ko": "길을 잃어 행인에게 도움 요청",
    "es": "Pedir ayuda a un transeúnte si te pierdes",
    "zh": "迷路時向路人求助"
   },
   "levels": [
    {
     "jp": "ちょっと迷ったんだけど…",
     "kana": "ちょっとまよったんだけど…",
     "romaji": "chotto mayottan dakedo…",
     "t": {
      "en": "I'm a bit lost…",
      "ko": "잠깐 길을 잃었는데…",
      "es": "Me he perdido un poco…",
      "zh": "我好像迷路了……"
     },
     "note": {
      "en": "Casual — fine with a friendly local, but a polite opening is safer.",
      "ko": "반말 — 친절한 현지인에겐 괜찮지만 정중한 도입이 더 안전.",
      "es": "Informal: vale con un local amable, pero mejor empezar cortés.",
      "zh": "半語——對友善的當地人尚可，但用禮貌開場更安全。"
     }
    },
    {
     "jp": "すみません、道に迷ってしまいました。",
     "kana": "すみません、みちにまよってしまいました。",
     "romaji": "sumimasen, michi ni mayotte shimaimashita.",
     "t": {
      "en": "Excuse me, I've gotten lost.",
      "ko": "죄송하지만 길을 잃어버렸어요.",
      "es": "Disculpe, me he perdido.",
      "zh": "不好意思，我迷路了。"
     },
     "note": {
      "en": "Polite — natural and honest; locals will help.",
      "ko": "정중 — 자연스럽고 솔직해요. 현지인이 도와줘요.",
      "es": "Cortés: natural y honesto; los locales ayudan.",
      "zh": "禮貌——自然誠懇，當地人會幫忙。"
     }
    },
    {
     "jp": "恐れ入りますが、道に迷ってしまいまして、ご案内いただけますでしょうか。",
     "kana": "おそれいりますが、みちにまよってしまいまして、ごあんないいただけますでしょうか。",
     "romaji": "osoreirimasu ga, michi ni mayotte shimaimashite, goannai itadakemasu deshou ka.",
     "t": {
      "en": "I'm so sorry — I've gotten lost; could you kindly show me the way?",
      "ko": "송구스럽지만 길을 잃어서요, 안내해 주실 수 있을까요?",
      "es": "Disculpe la molestia, me he perdido, ¿podría indicarme el camino?",
      "zh": "不好意思，我迷路了，能請您帶個路嗎？"
     },
     "note": {
      "en": "Very formal — respectful even when panicked.",
      "ko": "매우 공손 — 당황한 상황에서도 예의 있게.",
      "es": "Muy formal: respetuoso incluso con desconocidos.",
      "zh": "非常客氣——慌張時仍保有禮數。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-046",
   "cat": "praise",
   "scene": {
    "en": "Thanking a coworker for their help",
    "ko": "동료의 도움에 감사",
    "es": "Agradecer la ayuda de un compañero",
    "zh": "感謝同事幫忙"
   },
   "levels": [
    {
     "jp": "ありがとう、助かった！",
     "kana": "ありがとう、たすかった！",
     "romaji": "arigatou, tasukatta!",
     "t": {
      "en": "Thanks, that saved me!",
      "ko": "고마워, 큰일 났었는데!",
      "es": "¡Gracias, me has salvado!",
      "zh": "謝啦，幫大忙了！"
     },
     "note": {
      "en": "Casual — close coworkers and friends.",
      "ko": "반말 — 가까운 동료·친구에게.",
      "es": "Informal: compañeros cercanos y amigos.",
      "zh": "半語——親近同事朋友。"
     }
    },
    {
     "jp": "ありがとうございます。助かりました。",
     "kana": "ありがとうございます。たすかりました。",
     "romaji": "arigatou gozaimasu. tasukarimashita.",
     "t": {
      "en": "Thank you. That really helped me.",
      "ko": "감사합니다. 큰 도움이 됐어요.",
      "es": "Gracias. Me ha ayudado mucho.",
      "zh": "謝謝，真的幫了大忙。"
     },
     "note": {
      "en": "Polite — the natural office thank-you.",
      "ko": "정중 — 직장에서 자연스러운 감사.",
      "es": "Cortés: el agradecimiento natural de oficina.",
      "zh": "禮貌——職場自然的感謝。"
     }
    },
    {
     "jp": "ご協力いただき、誠にありがとうございます。大変助かりました。",
     "kana": "ごきょうりょくいただき、まことにありがとうございます。たいへんたすかりました。",
     "romaji": "gokyouryoku itadaki, makoto ni arigatou gozaimasu. taihen tasukarimashita.",
     "t": {
      "en": "Thank you very sincerely for your cooperation. It was a great help.",
      "ko": "협조해 주셔서 정말 감사합니다. 큰 도움이 되었습니다.",
      "es": "Muchísimas gracias por su colaboración. Ha sido de gran ayuda.",
      "zh": "非常感謝您的協助，幫了大忙。"
     },
     "note": {
      "en": "Business formal — clients and team thanks.",
      "ko": "비즈니스 격식 — 고객·팀 감사.",
      "es": "Formal de empresa: clientes y equipo.",
      "zh": "商務正式——客戶與團隊感謝。"
     }
    }
   ],
   "tier": "sample"
  },
  {
   "id": "vb-047",
   "cat": "praise",
   "scene": {
    "en": "Complimenting someone's Japanese",
    "ko": "상대 일본어 칭찬",
    "es": "Felicitar el japonés de alguien",
    "zh": "稱讚對方的日語"
   },
   "levels": [
    {
     "jp": "日本語、うまいね！",
     "kana": "にほんご、うまいね！",
     "romaji": "nihongo, umai ne!",
     "t": {
      "en": "Your Japanese is really good!",
      "ko": "일본어 잘한다!",
      "es": "¡Qué bien hablas japonés!",
      "zh": "你日語說得真好！"
     },
     "note": {
      "en": "Casual — friendly and warm; うまい is a bit masculine.",
      "ko": "반말 — 친근하고 따뜻함. うまい는 살짝 남성적.",
      "es": "Informal y cálido; うまい suena algo masculino.",
      "zh": "半語——親切溫暖，うまい略偏男性。"
     }
    },
    {
     "jp": "日本語がお上手ですね。",
     "kana": "にほんごがおじょうずですね。",
     "romaji": "nihongo ga ojouzu desu ne.",
     "t": {
      "en": "Your Japanese is very good.",
      "ko": "일본어를 잘 하시네요.",
      "es": "Habla muy bien japonés.",
      "zh": "您的日語真好。"
     },
     "note": {
      "en": "Polite — the classic compliment; お上手です is respectful.",
      "ko": "정중 — 고전적 칭찬. お上手です는 존중 표현.",
      "es": "Cortés: el cumplido clásico; お上手です es respetuoso.",
      "zh": "禮貌——經典讚美，お上手です很尊重。"
     }
    },
    {
     "jp": "日本語がとてもお上手でいらっしゃいますね。",
     "kana": "にほんごがとてもおじょうずでいらっしゃいますね。",
     "romaji": "nihongo ga totemo ojouzu de irasshaimasu ne.",
     "t": {
      "en": "You speak Japanese remarkably well.",
      "ko": "일본어를 정말 잘하시는군요.",
      "es": "Habla japonés de maravilla.",
      "zh": "您的日語說得真是出色。"
     },
     "note": {
      "en": "Very polite — adds いらっしゃる for extra deference.",
      "ko": "매우 공손 — いらっしゃる로 더 공손하게.",
      "es": "Muy cortés: añade いらっしゃる para más deferencia.",
      "zh": "非常客氣——加いらっしゃる更顯敬重。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-048",
   "cat": "praise",
   "scene": {
    "en": "Complimenting a friend's cooking",
    "ko": "친구의 요리 칭찬",
    "es": "Felicitar la comida de un amigo",
    "zh": "稱讚朋友的廚藝"
   },
   "levels": [
    {
     "jp": "これ、めっちゃうまい！",
     "kana": "これ、めっちゃうまい！",
     "romaji": "kore, meccha umai!",
     "t": {
      "en": "This is crazy good!",
      "ko": "이거 완전 맛있어!",
      "es": "¡Está buenísimo!",
      "zh": "這個超好吃！"
     },
     "note": {
      "en": "Casual — close friends and family only.",
      "ko": "반말 — 가까운 친구·가족끼리만.",
      "es": "Informal: solo amigos cercanos y familia.",
      "zh": "半語——只對親近朋友家人。"
     }
    },
    {
     "jp": "とても美味しいです。レシピを教えてください。",
     "kana": "とてもおいしいです。レシピをおしえてください。",
     "romaji": "totemo oishii desu. reshipi o oshiete kudasai.",
     "t": {
      "en": "It's really delicious. Please tell me the recipe.",
      "ko": "정말 맛있어요. 레시피 알려주세요.",
      "es": "Está muy rico. Pásame la receta, por favor.",
      "zh": "非常好吃，請告訴我食譜。"
     },
     "note": {
      "en": "Polite — warm and flattering.",
      "ko": "정중 — 따뜻하고 기분 좋은 칭찬.",
      "es": "Cortés: cálido y halagador.",
      "zh": "禮貌——溫暖又貼心。"
     }
    },
    {
     "jp": "お料理がとてもお上手で、感動いたしました。",
     "kana": "おりょうりがとてもおじょうずで、かんどういたしました。",
     "romaji": "oryouri ga totemo ojouzu de, kandou itashimashita.",
     "t": {
      "en": "Your cooking is so good — I was truly moved.",
      "ko": "요리를 정말 잘하셔서 감동받았습니다.",
      "es": "Su cocina es excelente; me ha emocionado.",
      "zh": "您的廚藝真好，令人感動。"
     },
     "note": {
      "en": "Very formal — dinner guests and elders.",
      "ko": "매우 격식 — 손님·윗사람 식사 자리.",
      "es": "Muy formal: invitados y mayores.",
      "zh": "非常正式——招待客人與長輩。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-049",
   "cat": "praise",
   "scene": {
    "en": "Congratulating a friend on good news",
    "ko": "친구의 좋은 소식 축하",
    "es": "Felicitar a un amigo por una buena noticia",
    "zh": "祝賀朋友的好消息"
   },
   "levels": [
    {
     "jp": "おめでとう！やったね！",
     "kana": "おめでとう！やったね！",
     "romaji": "omedetou! yatta ne!",
     "t": {
      "en": "Congrats! You did it!",
      "ko": "축하해! 해냈구나!",
      "es": "¡Enhorabuena! ¡Lo lograste!",
      "zh": "恭喜！太棒了！"
     },
     "note": {
      "en": "Casual — friends and family.",
      "ko": "반말 — 친구·가족에게.",
      "es": "Informal: amigos y familia.",
      "zh": "半語——朋友家人。"
     }
    },
    {
     "jp": "おめでとうございます！本当によかったですね。",
     "kana": "おめでとうございます！ほんとうによかったですね。",
     "romaji": "omedetou gozaimasu! hontou ni yokatta desu ne.",
     "t": {
      "en": "Congratulations! I'm so happy for you.",
      "ko": "축하드립니다! 정말 다행이에요.",
      "es": "¡Felicidades! Me alegro mucho por usted.",
      "zh": "恭喜！真是太好了。"
     },
     "note": {
      "en": "Polite — safe for anyone, warm and respectful.",
      "ko": "정중 — 누구에게나 안전하고 따뜻해요.",
      "es": "Cortés: seguro con cualquiera, cálido y respetuoso.",
      "zh": "禮貌——對任何人都安全溫暖。"
     }
    },
    {
     "jp": "誠におめでとうございます。心よりお祝い申し上げます。",
     "kana": "まことにおめでとうございます。こころよりおいわいもうしあげます。",
     "romaji": "makoto ni omedetou gozaimasu. kokoro yori oiwai moushiagemasu.",
     "t": {
      "en": "Please accept my very sincere congratulations. I offer you my heartfelt wishes.",
      "ko": "진심으로 축하드립니다. 마음 깊이 축하의 말씀을 드립니다.",
      "es": "Muchas felicidades de todo corazón. Le deseo lo mejor.",
      "zh": "由衷恭喜您，獻上我最誠摯的祝福。"
     },
     "note": {
      "en": "Ceremonial formal — weddings and big milestones.",
      "ko": "격식의 정점 — 결혼·큰 경사에.",
      "es": "Formal ceremonial: bodas y grandes logros.",
      "zh": "典禮級正式——婚禮與重大喜事。"
     }
    }
   ],
   "tier": "pro"
  },
  {
   "id": "vb-050",
   "cat": "praise",
   "scene": {
    "en": "Saying thank you to a teacher or mentor",
    "ko": "선생님·멘토께 감사",
    "es": "Dar las gracias a un profesor o mentor",
    "zh": "感謝老師或前輩"
   },
   "levels": [
    {
     "jp": "ありがとう、本当に助かったよ。",
     "kana": "ありがとう、ほんとうにたすかったよ。",
     "romaji": "arigatou, hontou ni tasukatta yo.",
     "t": {
      "en": "Thanks — you really saved me.",
      "ko": "고마워, 정말 많이 도움됐어.",
      "es": "Gracias, de verdad me ayudaste mucho.",
      "zh": "謝謝，真的幫了我大忙。"
     },
     "note": {
      "en": "Casual — friendly peers or a very close mentor.",
      "ko": "반말 — 친근한 동료나 아주 가까운 멘토에게.",
      "es": "Informal: pares amistosos o un mentor muy cercano.",
      "zh": "半語——友善同輩或非常親近的導師。"
     }
    },
    {
     "jp": "先生、ありがとうございます。とても勉強になりました。",
     "kana": "せんせい、ありがとうございます。とてもべんきょうになりました。",
     "romaji": "sensei, arigatou gozaimasu. totemo benkyou ni narimashita.",
     "t": {
      "en": "Thank you, Sensei. I learned so much.",
      "ko": "선생님, 감사합니다. 정말 많이 배웠습니다.",
      "es": "Gracias, sensei. He aprendido mucho.",
      "zh": "老師，謝謝您。我學到了很多。"
     },
     "note": {
      "en": "Polite — the perfect line to a teacher or coach.",
      "ko": "정중 — 선생님·코치에게 딱 좋은 말.",
      "es": "Cortés: la frase perfecta para un profesor o coach.",
      "zh": "禮貌——對老師或教練最適合。"
     }
    },
    {
     "jp": "先生、ご指導いただき、誠にありがとうございました。心より感謝申し上げます。",
     "kana": "せんせい、ごしどういただき、まことにありがとうございました。こころよりかんしゃもうしあげます。",
     "romaji": "sensei, goshidou itadaki, makoto ni arigatou gozaimashita. kokoro yori kansha moushiagemasu.",
     "t": {
      "en": "Sensei, thank you sincerely for your guidance. I am grateful from the bottom of my heart.",
      "ko": "선생님, 지도해 주셔서 진심으로 감사합니다. 마음 깊이 감사드립니다.",
      "es": "Sensei, muchas gracias por su orientación. Se lo agradezco de corazón.",
      "zh": "老師，感謝您的指導，由衷向您致謝。"
     },
     "note": {
      "en": "Formal — graduations, retirements, formal letters.",
      "ko": "격식 — 졸업·정년·공식 편지에.",
      "es": "Formal: graduaciones, jubilaciones y cartas formales.",
      "zh": "正式——畢業、退休與正式信函。"
     }
    }
   ],
   "tier": "pro"
  }
 ]
};
window.MALPOP_JP_VIBE_PACKS = window.MALPOP_JP_VIBE_PACKS || [];
