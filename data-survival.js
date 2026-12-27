/* MalPop Japanese — Travel Survival (core pack: 6 categories × 20 = 120 phrases).
   Modular pack schema so it scales to 800+ phrases: append another pack object
   (same shape: { packId, categories?, items }) to window.MALPOP_JP_SURVIVAL_PACKS.
   Fields: id, cat, packId, jp, kana, romaji, t{en,ko,es,zh}, tip{en,ko,es,zh}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_JP_SURVIVAL = {
 "version": 1,
 "packId": "core-120",
 "counts": {
  "total": 120,
  "sample": 24,
  "pro": 96
 },
 "categories": [
  {
   "id": "conv",
   "icon": "🏪",
   "tint": "sand",
   "name": {
    "en": "Convenience Store",
    "ko": "편의점",
    "es": "Tienda de conveniencia",
    "zh": "便利商店"
   },
   "desc": {
    "en": "Bags, heating, ATMs and the 24-hour basics.",
    "ko": "봉투, 전자레인지, ATM 같은 24시간 생활 기본.",
    "es": "Bolsas, microondas, cajeros y lo básico 24 h.",
    "zh": "袋子、加熱、提款機等 24 小時生活大小事。"
   }
  },
  {
   "id": "dining",
   "icon": "🍜",
   "tint": "coral",
   "name": {
    "en": "Ramen & Dining",
    "ko": "라멘·식당",
    "es": "Ramen y restaurantes",
    "zh": "拉麵・餐廳"
   },
   "desc": {
    "en": "Order ramen, ask about spice and pay the bill.",
    "ko": "라멘 주문부터 맵기 확인, 계산까지.",
    "es": "Pedir ramen, preguntar el picante y pagar la cuenta.",
    "zh": "點拉麵、問辣度、結帳一次搞定。"
   }
  },
  {
   "id": "train",
   "icon": "🚉",
   "tint": "sky",
   "name": {
    "en": "Trains & Directions",
    "ko": "전철·길찾기",
    "es": "Trenes y direcciones",
    "zh": "電車・問路"
   },
   "desc": {
    "en": "Platforms, transfers, taxi talk and finding your way.",
    "ko": "승강장, 환승, 택시, 길 묻기까지.",
    "es": "Andenes, transbordos, taxi y cómo llegar.",
    "zh": "月台、轉車、計程車與問路。"
   }
  },
  {
   "id": "shop",
   "icon": "🛍️",
   "tint": "pink",
   "name": {
    "en": "Shopping & Tax-Free",
    "ko": "쇼핑·면세",
    "es": "Compras y tax-free",
    "zh": "購物・免稅"
   },
   "desc": {
    "en": "Try on, compare sizes and do the tax-free step.",
    "ko": "입어 보기, 사이즈 비교, 면세 수속까지.",
    "es": "Probarse, comparar tallas y hacer el tax-free.",
    "zh": "試穿、比尺寸、辦理退稅。"
   }
  },
  {
   "id": "hotel",
   "icon": "🏨",
   "tint": "mint",
   "name": {
    "en": "Hotel & Check-in",
    "ko": "호텔·체크인",
    "es": "Hotel y check-in",
    "zh": "飯店・入住"
   },
   "desc": {
    "en": "Check-in, Wi-Fi, luggage and room requests.",
    "ko": "체크인, 와이파이, 짐 보관, 객실 요청.",
    "es": "Check-in, Wi-Fi, equipaje y peticiones de habitación.",
    "zh": "入住、Wi-Fi、寄放行李與客房需求。"
   }
  },
  {
   "id": "emg",
   "icon": "🆘",
   "tint": "gold",
   "name": {
    "en": "Greeting & Emergency",
    "ko": "인사·긴급 상황",
    "es": "Saludos y emergencias",
    "zh": "問候・緊急"
   },
   "desc": {
    "en": "Greetings, 119 / 110 and asking for help.",
    "ko": "인사, 119·110, 도움 요청.",
    "es": "Saludos, 119 / 110 y pedir ayuda.",
    "zh": "問候、119／110 與求助。"
   }
  }
 ],
 "items": [
  {
   "id": "sv-conv-01",
   "cat": "conv",
   "packId": "core-120",
   "jp": "すみません、トイレはどこですか。",
   "kana": "すみません、といれはどこですか。",
   "romaji": "sumimasen, toire wa doko desu ka",
   "t": {
    "en": "Excuse me, where is the restroom?",
    "ko": "실례합니다, 화장실이 어디예요?",
    "es": "Disculpe, ¿dónde está el baño?",
    "zh": "不好意思，請問廁所在哪裡？"
   },
   "tip": {
    "en": "Japanese restrooms are called お手洗い (otearai) or トイレ. Staff will often walk you there.",
    "ko": "일본에서는 화장실을 お手洗い(오테아라이) 또는 トイレ라고 해요. 점원이 직접 안내해 주는 경우가 많아요.",
    "es": "En Japón el baño se llama お手洗い (otearai) o トイレ. A menudo el personal te acompaña.",
    "zh": "日本的廁所叫「お手洗い」或「トイレ」，店員常常會直接帶你去。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-conv-02",
   "cat": "conv",
   "packId": "core-120",
   "jp": "これ、温めてもらえますか。",
   "kana": "これ、あたためてもらえますか。",
   "romaji": "kore, atatamete moraemasu ka",
   "t": {
    "en": "Could you heat this up for me?",
    "ko": "이거 데워 주실 수 있나요?",
    "es": "¿Podría calentarme esto?",
    "zh": "可以幫我加熱這個嗎？"
   },
   "tip": {
    "en": "Every konbini has a microwave — just hand the item to the staff at the register.",
    "ko": "편의점마다 전자레인지가 있어요. 계산대에서 물건을 건네면 데워 줘요.",
    "es": "Toda tienda de conveniencia tiene microondas: entrega el producto en la caja.",
    "zh": "每間便利商店都有微波爐，結帳時把商品交給店員就好。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-conv-03",
   "cat": "conv",
   "packId": "core-120",
   "jp": "袋をお願いします。",
   "kana": "ふくろをおねがいします。",
   "romaji": "fukuro o onegai shimasu",
   "t": {
    "en": "A bag, please.",
    "ko": "봉투 하나 주세요.",
    "es": "Una bolsa, por favor.",
    "zh": "請給我一個袋子。"
   },
   "tip": {
    "en": "Plastic bags cost a few yen since 2020. Staff often ask 「袋いりますか」 (do you need a bag?).",
    "ko": "2020년부터 비닐봉지가 몇 엔 해요. 점원이 「袋いりますか」라고 묻는 일이 많아요.",
    "es": "Las bolsas cuestan unos yenes desde 2020. Suelen preguntar 「袋いりますか」 (¿necesita bolsa?).",
    "zh": "2020年起塑膠袋要幾塊日圓，店員常會問「袋いりますか」（要袋子嗎？）。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-conv-04",
   "cat": "conv",
   "packId": "core-120",
   "jp": "袋はいりません。",
   "kana": "ふくろはいりません。",
   "romaji": "fukuro wa irimasen",
   "t": {
    "en": "No bag, thanks.",
    "ko": "봉투는 필요 없어요.",
    "es": "No necesito bolsa.",
    "zh": "不用袋子，謝謝。"
   },
   "tip": {
    "en": "Saying this saves a few yen and is eco-friendly — some stores add a small point bonus.",
    "ko": "이렇게 말하면 몇 엔을 아끼고 환경에도 좋아요. 포인트를 주는 매장도 있어요.",
    "es": "Decirlo ahorra unos yenes y ayuda al planeta; algunas tiendas dan puntos extra.",
    "zh": "這麼說省錢又環保，有些店家還會給一點點數。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-conv-05",
   "cat": "conv",
   "packId": "core-120",
   "jp": "お箸をください。",
   "kana": "おはしをください。",
   "romaji": "ohashi o kudasai",
   "t": {
    "en": "Chopsticks, please.",
    "ko": "젓가락 주세요.",
    "es": "Palillos, por favor.",
    "zh": "請給我筷子。"
   },
   "tip": {
    "en": "For cold noodles or desserts staff may ask 「お箸でよろしいですか」 (is chopsticks okay?).",
    "ko": "국수나 디저트에는 점원이 「お箸でよろしいですか」라고 확인하기도 해요.",
    "es": "Para fideos fríos o postres pueden preguntar 「お箸でよろしいですか」 (¿está bien con palillos?).",
    "zh": "買冷麵或甜點時，店員可能會問「お箸でよろしいですか」（用筷子可以嗎？）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-06",
   "cat": "conv",
   "packId": "core-120",
   "jp": "スプーンをもらえますか。",
   "kana": "すぷーんをもらえますか。",
   "romaji": "supuun o moraemasu ka",
   "t": {
    "en": "Could I get a spoon?",
    "ko": "스푼 하나 받을 수 있나요?",
    "es": "¿Me da una cuchara?",
    "zh": "可以給我一湯匙嗎？"
   },
   "tip": {
    "en": "Useful for pudding, ice cream and cup ramen. 「もらえますか」 is a polite way to ask for something.",
    "ko": "푸딩, 아이스크림, 컵라면에 유용해요. 「もらえますか」는 정중하게 달라고 하는 표현이에요.",
    "es": "Útil para pudin, helado o ramen de vaso. 「もらえますか」 pide algo con cortesía.",
    "zh": "吃布丁、冰淇淋、杯麵時很實用；「もらえますか」是客氣索取的說法。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-07",
   "cat": "conv",
   "packId": "core-120",
   "jp": "これは何ですか。",
   "kana": "これはなんですか。",
   "romaji": "kore wa nan desu ka",
   "t": {
    "en": "What is this?",
    "ko": "이건 뭐예요?",
    "es": "¿Qué es esto?",
    "zh": "這是什麼？"
   },
   "tip": {
    "en": "Point at the item while asking — staff are happy to explain snacks and drinks.",
    "ko": "물건을 가리키며 물어보세요. 간식이나 음료를 친절하게 설명해 줘요.",
    "es": "Señala el producto al preguntar: el personal explica gustosamente qué es.",
    "zh": "指著商品問就好，店員會很樂意說明零食或飲料是什麼。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-08",
   "cat": "conv",
   "packId": "core-120",
   "jp": "おすすめはどれですか。",
   "kana": "おすすめはどれですか。",
   "romaji": "osusume wa dore desu ka",
   "t": {
    "en": "Which one do you recommend?",
    "ko": "추천은 뭐예요?",
    "es": "¿Cuál recomienda?",
    "zh": "推薦哪一個？"
   },
   "tip": {
    "en": "A friendly way to find seasonal snacks — staff often point to the newest shelf.",
    "ko": "계절 간식을 찾는 좋은 방법이에요. 점원이 신상품 진열대를 알려 주기도 해요.",
    "es": "Buena forma de descubrir snacks de temporada: suelen señalar la estantería más nueva.",
    "zh": "想找季節限定零食可以這樣問，店員常會指向最新上架的那一排。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-09",
   "cat": "conv",
   "packId": "core-120",
   "jp": "コピー機を使いたいです。",
   "kana": "こぴーきをつかいたいです。",
   "romaji": "kopii-ki o tsukaitai desu",
   "t": {
    "en": "I'd like to use the copier.",
    "ko": "복사기를 쓰고 싶어요.",
    "es": "Quiero usar la fotocopiadora.",
    "zh": "我想用影印機。"
   },
   "tip": {
    "en": "Most konbini copiers take coins or IC cards and have an English menu button.",
    "ko": "편의점 복사기는 동전이나 IC카드를 받고, 영어 메뉴 버튼이 있는 경우가 많아요.",
    "es": "Casi todas las fotocopiadoras aceptan monedas o tarjetas IC y tienen botón de menú en inglés.",
    "zh": "便利商店的影印機多可投幣或刷 IC 卡，通常也有英文選單按鈕。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-10",
   "cat": "conv",
   "packId": "core-120",
   "jp": "チケットを買いたいです。",
   "kana": "ちけっとをかいたいです。",
   "romaji": "chiketto o kaitai desu",
   "t": {
    "en": "I'd like to buy a ticket.",
    "ko": "티켓을 사고 싶어요.",
    "es": "Quiero comprar un billete.",
    "zh": "我想買票。"
   },
   "tip": {
    "en": "Many konbini sell concert, bus and event tickets through the machine beside the counter.",
    "ko": "콘서트, 버스, 이벤트 티켓을 계산대 옆 기기로 파는 편의점이 많아요.",
    "es": "Muchas tiendas venden entradas de conciertos, autobuses y eventos en la máquina junto a la caja.",
    "zh": "很多便利商店可以用結帳台旁的機台買演唱會、巴士或活動門票。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-11",
   "cat": "conv",
   "packId": "core-120",
   "jp": "ATMはありますか。",
   "kana": "ATMはありますか。",
   "romaji": "eitiiemu wa arimasu ka",
   "t": {
    "en": "Is there an ATM?",
    "ko": "ATM 있나요?",
    "es": "¿Hay cajero automático?",
    "zh": "有提款機嗎？"
   },
   "tip": {
    "en": "Konbini ATMs take foreign cards and usually work 24 hours — look for the ATM corner.",
    "ko": "편의점 ATM은 해외 카드를 받고 보통 24시간 열려 있어요. ATM 코너를 찾아보세요.",
    "es": "Los cajeros de konbini aceptan tarjetas extranjeras y suelen abrir 24 h: busca el rincón ATM.",
    "zh": "便利商店的提款機可接受外國卡片，多半 24 小時開放，找 ATM 專區就對了。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-12",
   "cat": "conv",
   "packId": "core-120",
   "jp": "お水はどこにありますか。",
   "kana": "おみずはどこにありますか。",
   "romaji": "omizu wa doko ni arimasu ka",
   "t": {
    "en": "Where is the water?",
    "ko": "물은 어디에 있나요?",
    "es": "¿Dónde está el agua?",
    "zh": "水在哪裡？"
   },
   "tip": {
    "en": "Drink fridges are along the back wall; bottled water tends to sit on the lower shelves.",
    "ko": "음료 냉장고는 안쪽 벽 쪽에 있어요. 생수는 아래 칸에 있는 경우가 많아요.",
    "es": "Las neveras de bebidas están al fondo; el agua suele estar en los estantes bajos.",
    "zh": "飲料冰箱靠後牆，瓶裝水通常放在下層。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-13",
   "cat": "conv",
   "packId": "core-120",
   "jp": "何時まで開いていますか。",
   "kana": "なんじまであいていますか。",
   "romaji": "nanji made aite imasu ka",
   "t": {
    "en": "Until what time are you open?",
    "ko": "몇 시까지 열어요?",
    "es": "¿Hasta qué hora abren?",
    "zh": "營業到幾點？"
   },
   "tip": {
    "en": "Most konbini are open 24 hours, but a few rural stores close at night.",
    "ko": "대부분의 편의점은 24시간 영업하지만, 시골의 작은 지점은 밤에 닫기도 해요.",
    "es": "Casi todas abren 24 h, pero algunas tiendas rurales cierran de noche.",
    "zh": "多數便利商店 24 小時營業，但鄉下的小店晚上會關門。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-14",
   "cat": "conv",
   "packId": "core-120",
   "jp": "税込みですか。",
   "kana": "ぜいこみですか。",
   "romaji": "zeikomi desu ka",
   "t": {
    "en": "Is that with tax included?",
    "ko": "세금 포함인가요?",
    "es": "¿Está incluido el impuesto?",
    "zh": "含稅嗎？"
   },
   "tip": {
    "en": "Shelf labels in Japan usually show both 税込み (with tax) and 税抜き (before tax).",
    "ko": "일본 매장 가격표에는 보통 税込み(세금 포함)과 税抜き(세전)가 함께 적혀 있어요.",
    "es": "Las etiquetas japonesas suelen mostrar 税込み (con impuesto) y 税抜き (sin impuesto).",
    "zh": "日本的標價通常同時寫出「税込み」（含稅）與「税抜き」（未稅）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-15",
   "cat": "conv",
   "packId": "core-120",
   "jp": "PayPayで払えますか。",
   "kana": "PayPayではらえますか。",
   "romaji": "peipei de haraemasu ka",
   "t": {
    "en": "Can I pay with PayPay?",
    "ko": "페이페이로 결제되나요?",
    "es": "¿Puedo pagar con PayPay?",
    "zh": "可以用 PayPay 付款嗎？"
   },
   "tip": {
    "en": "QR-code apps like PayPay are everywhere; the cashier points to the scanner.",
    "ko": "PayPay 같은 QR 결제 앱은 어디에나 있어요. 점원이 스캐너를 가리켜 줘요.",
    "es": "Las apps de código QR como PayPay están por todas partes; el cajero te señala el lector.",
    "zh": "PayPay 這類掃碼付款到處都能用，店員會指給你看掃描器。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-16",
   "cat": "conv",
   "packId": "core-120",
   "jp": "Suicaで払えますか。",
   "kana": "Suicaではらえますか。",
   "romaji": "suika de haraemasu ka",
   "t": {
    "en": "Can I pay with Suica?",
    "ko": "스이카로 결제되나요?",
    "es": "¿Puedo pagar con Suica?",
    "zh": "可以用 Suica 付款嗎？"
   },
   "tip": {
    "en": "IC transit cards like Suica, PASMO and ICOCA work as e-money at konbini and vending machines.",
    "ko": "Suica, PASMO, ICOCA 같은 교통 IC카드는 편의점과 자판기에서도 전자화폐로 쓸 수 있어요.",
    "es": "Tarjetas IC como Suica, PASMO o ICOCA sirven como dinero electrónico en tiendas y máquinas.",
    "zh": "Suica、PASMO、ICOCA 等交通 IC 卡在便利商店和自動販賣機也能當電子錢包。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-17",
   "cat": "conv",
   "packId": "core-120",
   "jp": "レシートをください。",
   "kana": "れしーとをください。",
   "romaji": "reshiito o kudasai",
   "t": {
    "en": "Could I have the receipt?",
    "ko": "영수증 주세요.",
    "es": "¿Me da el recibo?",
    "zh": "請給我收據。"
   },
   "tip": {
    "en": "Some stores print e-receipts now; ask if you need the paper one for a tax refund.",
    "ko": "요즘은 전자 영수증을 쓰는 매장도 있어요. 면세용이라면 종이 영수증을 꼭 요청하세요.",
    "es": "Algunas tiendas ya dan recibo electrónico; pide el de papel si lo necesitas para el tax-free.",
    "zh": "有些店已改用電子收據，要退稅的話記得要紙本收據。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-18",
   "cat": "conv",
   "packId": "core-120",
   "jp": "これ、一つください。",
   "kana": "これ、ひとつください。",
   "romaji": "kore, hitotsu kudasai",
   "t": {
    "en": "One of these, please.",
    "ko": "이거 하나 주세요.",
    "es": "Uno de estos, por favor.",
    "zh": "這個，請給我一個。"
   },
   "tip": {
    "en": "Fingers help for numbers. ひとつ works for any kind of item.",
    "ko": "숫자는 손가락으로 보여 주면 좋아요. ひとつ는 어떤 물건에나 쓸 수 있어요.",
    "es": "Los dedos ayudan con los números. ひとつ sirve para cualquier objeto.",
    "zh": "數字可用手指輔助；「ひとつ」任何東西都能用。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-19",
   "cat": "conv",
   "packId": "core-120",
   "jp": "ありがとう、助かりました。",
   "kana": "ありがとう、たすかりました。",
   "romaji": "arigatou, tasukarimashita",
   "t": {
    "en": "Thanks, that really helped.",
    "ko": "고맙습니다, 큰 도움이 됐어요.",
    "es": "Gracias, me ha ayudado mucho.",
    "zh": "謝謝，幫了大忙。"
   },
   "tip": {
    "en": "「助かりました」 is a warm, natural way to thank someone who went out of their way.",
    "ko": "「助かりました」는 수고해 준 사람에게 따뜻하게 고마움을 전하는 자연스러운 말이에요.",
    "es": "「助かりました」 agradece con calidez a quien se tomó molestias por ti.",
    "zh": "「助かりました」很自然地表達「幫了大忙」，對多費心的店員說特別暖心。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-conv-20",
   "cat": "conv",
   "packId": "core-120",
   "jp": "どちらが新しいですか。",
   "kana": "どちらがあたらしいですか。",
   "romaji": "dochira ga atarashii desu ka",
   "t": {
    "en": "Which one is newer?",
    "ko": "어느 쪽이 더 새로운 거예요?",
    "es": "¿Cuál es más reciente?",
    "zh": "哪一個比較新？"
   },
   "tip": {
    "en": "Handy for onigiri or bento — also check the date printed on the wrapper.",
    "ko": "주먹밥이나 도시락 고를 때 유용해요. 포장지에 찍힌 날짜도 함께 확인하세요.",
    "es": "Práctico para onigiri o bento: mira también la fecha impresa en el envoltorio.",
    "zh": "挑飯糰或便當時很方便，也別忘了看包裝上的日期。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-01",
   "cat": "dining",
   "packId": "core-120",
   "jp": "二人です。",
   "kana": "ふたりです。",
   "romaji": "futari desu",
   "t": {
    "en": "Table for two.",
    "ko": "두 명이요.",
    "es": "Mesa para dos.",
    "zh": "兩位。"
   },
   "tip": {
    "en": "Say the number of people first when you walk in — staff seat you or write your name down.",
    "ko": "들어가자마자 인원수를 먼저 말하세요. 자리를 안내하거나 이름을 적어 두게 해요.",
    "es": "Al entrar di primero cuántos son: te sientan o te apuntan en la lista.",
    "zh": "一進門先說人數，店員會帶位或幫你登記名字。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-dining-02",
   "cat": "dining",
   "packId": "core-120",
   "jp": "空いてる席はありますか。",
   "kana": "あいてるせきはありますか。",
   "romaji": "aiteru seki wa arumasu ka",
   "t": {
    "en": "Is there an open seat?",
    "ko": "빈자리 있나요?",
    "es": "¿Hay alguna mesa libre?",
    "zh": "有空的座位嗎？"
   },
   "tip": {
    "en": "Popular ramen shops use a waiting sheet by the door — write your name and wait.",
    "ko": "인기 라멘집은 문 옆 대기 명단에 이름을 적고 기다려요.",
    "es": "Los ramen populares tienen una hoja de espera en la puerta: escribe tu nombre y espera.",
    "zh": "人氣拉麵店門口有候位表，寫上名字等候即可。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-dining-03",
   "cat": "dining",
   "packId": "core-120",
   "jp": "おすすめのメニューは何ですか。",
   "kana": "おすすめのめにゅーはなんですか。",
   "romaji": "osusume no menyuu wa nan desu ka",
   "t": {
    "en": "What do you recommend?",
    "ko": "추천 메뉴가 뭐예요?",
    "es": "¿Qué me recomienda del menú?",
    "zh": "推薦哪一道菜？"
   },
   "tip": {
    "en": "「おすすめ」 is the chef's pick — many shops also post it on a handwritten sign.",
    "ko": "「おすすめ」는 주방장 추천이라는 뜻이에요. 손글씨 메뉴판에 적어 두는 가게도 많아요.",
    "es": "「おすすめ」 es la recomendación de la casa; suele estar en un cartel escrito a mano.",
    "zh": "「おすすめ」是店家推薦，很多店也會寫在手寫看板上。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-dining-04",
   "cat": "dining",
   "packId": "core-120",
   "jp": "これは辛いですか。",
   "kana": "これはからいですか。",
   "romaji": "kore wa karai desu ka",
   "t": {
    "en": "Is this spicy?",
    "ko": "이거 매워요?",
    "es": "¿Esto pica?",
    "zh": "這個會辣嗎？"
   },
   "tip": {
    "en": "Spice levels vary by shop — also ask 「どのくらい辛いですか」 (how spicy?) if you are sensitive.",
    "ko": "매운 정도는 가게마다 달라요. 민감하다면 「どのくらい辛いですか」(얼마나 매워요?)도 물어보세요.",
    "es": "El picante varía según el local; si eres sensible pregunta también 「どのくらい辛いですか」.",
    "zh": "辣度每家不同，怕辣的話再問「どのくらい辛いですか」（有多辣？）。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-dining-05",
   "cat": "dining",
   "packId": "core-120",
   "jp": "辛さを控えめにできますか。",
   "kana": "からさをひかえめにできますか。",
   "romaji": "karasa o hikaeme ni dekimasu ka",
   "t": {
    "en": "Can you make it less spicy?",
    "ko": "덜 맵게 해 주실 수 있나요?",
    "es": "¿Puede hacerlo menos picante?",
    "zh": "可以做成小辣嗎？"
   },
   "tip": {
    "en": "「控えめ」 means mild; in ramen shops you can also ask for 「辛さ抜き」 (no spice).",
    "ko": "「控えめ」는 약하게라는 뜻이에요. 라멘집에서는 「辛さ抜き」(안 맵게)도 통해요.",
    "es": "「控えめ」 significa suave; en ramen también puedes pedir 「辛さ抜き」 (sin picante).",
    "zh": "「控えめ」是減量、溫和的意思；拉麵店也可以說「辛さ抜き」（不加辣）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-06",
   "cat": "dining",
   "packId": "core-120",
   "jp": "ラーメンを一つお願いします。",
   "kana": "らーめんをひとつおねがいします。",
   "romaji": "raamen o hitotsu onegai shimasu",
   "t": {
    "en": "One ramen, please.",
    "ko": "라멘 하나 주세요.",
    "es": "Un ramen, por favor.",
    "zh": "請給我一碗拉麵。"
   },
   "tip": {
    "en": "At ticket-machine shops (食券機), buy the ticket first and hand it to the staff instead.",
    "ko": "식권기가 있는 가게라면 먼저 표를 사서 직원에게 건네면 돼요.",
    "es": "En las tiendas con máquina de tickets (食券機), compra primero el ticket y entrégalo.",
    "zh": "如果是食券機的店，先買好餐券再交給店員就好。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-07",
   "cat": "dining",
   "packId": "core-120",
   "jp": "麺の硬さは選べますか。",
   "kana": "めんのかたさはえらべますか。",
   "romaji": "men no katasa wa erabemasu ka",
   "t": {
    "en": "Can I choose the noodle firmness?",
    "ko": "면의 익힘 정도를 고를 수 있나요?",
    "es": "¿Puedo elegir la dureza de los fideos?",
    "zh": "可以選麵的硬度嗎？"
   },
   "tip": {
    "en": "Hakata-style ramen lets you pick バリカタ (very firm), カタ (firm) or やわ (soft).",
    "ko": "하카타풍 라멘은 バリカタ(아주 꼬들), カタ(꼬들), やわ(부드러움) 중에 고를 수 있어요.",
    "es": "El ramen estilo Hakata permite elegir バリカタ (muy firme), カタ (firme) o やわ (blando).",
    "zh": "博多風拉麵可以選「バリカタ」（超硬）、「カタ」（硬）或「やわ」（軟）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-08",
   "cat": "dining",
   "packId": "core-120",
   "jp": "大盛りでお願いします。",
   "kana": "おおもりでおねがいします。",
   "romaji": "oomori de onegai shimasu",
   "t": {
    "en": "A large portion, please.",
    "ko": "곱빼기로 주세요.",
    "es": "En ración grande, por favor.",
    "zh": "請給我大碗。"
   },
   "tip": {
    "en": "大盛り is a little extra; 「特盛り」 is even bigger and costs more.",
    "ko": "大盛り는 조금 더 주는 것, 「特盛り」는 더 크고 값도 조금 비싸요.",
    "es": "大盛り es un poco más; 「特盛り」 es aún más grande y cuesta más.",
    "zh": "「大盛り」是加量一點，「特盛り」更大碗、價格也高一些。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-09",
   "cat": "dining",
   "packId": "core-120",
   "jp": "生ビールを一つください。",
   "kana": "なまびーるをひとつください。",
   "romaji": "nama biiru o hitotsu kudasai",
   "t": {
    "en": "One draft beer, please.",
    "ko": "생맥주 하나 주세요.",
    "es": "Una cerveza de barril, por favor.",
    "zh": "請給我一杯生啤酒。"
   },
   "tip": {
    "en": "In Japan you must be 20 to drink — shops may check ID if you look young.",
    "ko": "일본에서는 20세부터 음주가 가능해요. 어려 보이면 신분증을 확인하기도 해요.",
    "es": "En Japón hay que tener 20 años para beber; pueden pedirte identificación.",
    "zh": "日本滿 20 歲才能喝酒，看起來年輕時店家可能會查證件。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-10",
   "cat": "dining",
   "packId": "core-120",
   "jp": "お水をください。",
   "kana": "おみずをください。",
   "romaji": "omizu o kudasai",
   "t": {
    "en": "Water, please.",
    "ko": "물 주세요.",
    "es": "Agua, por favor.",
    "zh": "請給我水。"
   },
   "tip": {
    "en": "Water is often brought automatically and refilled quietly — asking like this is still polite.",
    "ko": "물은 보통 알아서 주고 리필도 조용히 해 줘요. 이렇게 말해도 공손해요.",
    "es": "Suele traerse solo y se rellena sin pedirlo; pedirlo así sigue siendo educado.",
    "zh": "水通常會自動送上也會默默續杯，這樣開口要也很禮貌。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-11",
   "cat": "dining",
   "packId": "core-120",
   "jp": "アレルギーがあります。",
   "kana": "あれるぎーがあります。",
   "romaji": "arerugii ga arimasu",
   "t": {
    "en": "I have an allergy.",
    "ko": "알레르기가 있어요.",
    "es": "Tengo una alergia.",
    "zh": "我有過敏。"
   },
   "tip": {
    "en": "Name the ingredient too: 「そばアレルギーがあります」 (I'm allergic to buckwheat).",
    "ko": "재료도 함께 말하세요: 「そばアレルギーがあります」(메밀 알레르기가 있어요).",
    "es": "Di también el ingrediente: 「そばアレルギーがあります」 (alergia al trigo sarraceno).",
    "zh": "記得說出食材，例如「そばアレルギーがあります」（對蕎麥過敏）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-12",
   "cat": "dining",
   "packId": "core-120",
   "jp": "豚肉は入っていますか。",
   "kana": "ぶたにくははいっていますか。",
   "romaji": "butaniku wa haitte imasu ka",
   "t": {
    "en": "Does it contain pork?",
    "ko": "돼지고기가 들어 있나요?",
    "es": "¿Lleva cerdo?",
    "zh": "裡面有豬肉嗎？"
   },
   "tip": {
    "en": "Useful for ramen broth and gyudon — some light-looking broths are pork-based.",
    "ko": "라멘 국물과 규동에 특히 유용해요. 맑아 보이는 국물도 돼지뼈 육수인 경우가 있어요.",
    "es": "Útil con caldos de ramen y gyudon: algunos caldos claros son de cerdo.",
    "zh": "拉麵湯頭和牛丼都很需要問；看似清爽的湯也可能是豬骨湯。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-13",
   "cat": "dining",
   "packId": "core-120",
   "jp": "ベジタリアン用の料理はありますか。",
   "kana": "べじたりあんようのりょうりはありますか。",
   "romaji": "bejitarian-you no ryouri wa arimasu ka",
   "t": {
    "en": "Do you have vegetarian dishes?",
    "ko": "채식 요리가 있나요?",
    "es": "¿Tienen platos vegetarianos?",
    "zh": "有素食的料理嗎？"
   },
   "tip": {
    "en": "Ask specifically about 「かつおだし」 (bonito stock) — it hides in many soups.",
    "ko": "「かつおだし」(가쓰오 육수)도 꼭 물어보세요. 많은 국물에 숨어 있어요.",
    "es": "Pregunta también por 「かつおだし」 (caldo de bonito): está en muchas sopas.",
    "zh": "要特別問「かつおだし」（柴魚高湯），很多湯底都有它。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-14",
   "cat": "dining",
   "packId": "core-120",
   "jp": "取り皿をください。",
   "kana": "とりざらをください。",
   "romaji": "torizara o kudasai",
   "t": {
    "en": "Could we have small plates for sharing?",
    "ko": "나눠 먹을 접시 주세요.",
    "es": "¿Nos da unos platos para compartir?",
    "zh": "請給我們小盤子。"
   },
   "tip": {
    "en": "Sharing is common in izakaya; 「取り皿」 is the standard word for a serving plate.",
    "ko": "이자카야에서는 나눠 먹는 게 보통이에요. 나눔 접시는 「取り皿」이라고 해요.",
    "es": "En izakaya es normal compartir; 「取り皿」 es el plato para servir.",
    "zh": "居酒屋很常分食，「取り皿」就是分食用的盤子。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-15",
   "cat": "dining",
   "packId": "core-120",
   "jp": "お会計をお願いします。",
   "kana": "おかいけいをおねがいします。",
   "romaji": "okaikei o onegai shimasu",
   "t": {
    "en": "The bill, please.",
    "ko": "계산서 주세요.",
    "es": "La cuenta, por favor.",
    "zh": "請結帳。"
   },
   "tip": {
    "en": "At many restaurants you pay at the register near the exit, not at the table.",
    "ko": "많은 식당에서 계산은 테이블이 아니라 출구 쪽 계산대에서 해요.",
    "es": "En muchos restaurantes se paga en la caja junto a la salida, no en la mesa.",
    "zh": "很多餐廳是到出口旁的收銀台結帳，不是在座位上付。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-16",
   "cat": "dining",
   "packId": "core-120",
   "jp": "別々に払えますか。",
   "kana": "べつべつにはらえますか。",
   "romaji": "betsubetsu ni haraemasu ka",
   "t": {
    "en": "Can we pay separately?",
    "ko": "따로따로 계산할 수 있나요?",
    "es": "¿Podemos pagar por separado?",
    "zh": "可以分開付嗎？"
   },
   "tip": {
    "en": "Some small ramen shops accept only one payment per table — ask before ordering.",
    "ko": "작은 라멘집은 테이블당 한 번만 결제하는 곳도 있어요. 주문 전에 물어보세요.",
    "es": "Algunos ramen pequeños solo aceptan un pago por mesa: pregunta antes de pedir.",
    "zh": "有些小拉麵店一桌只能一起結帳，點餐前先問一下。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-17",
   "cat": "dining",
   "packId": "core-120",
   "jp": "クレジットカードは使えますか。",
   "kana": "くれじっとかーどはつかえますか。",
   "romaji": "kurejitto kaado wa tsukaemasu ka",
   "t": {
    "en": "Do you accept credit cards?",
    "ko": "신용카드 되는 곳인가요?",
    "es": "¿Aceptan tarjeta de crédito?",
    "zh": "可以用信用卡嗎？"
   },
   "tip": {
    "en": "Many ramen shops are cash-only — carry some yen just in case.",
    "ko": "라멘집은 현금만 받는 곳이 많아요. 만약을 위해 현금을 조금 챙기세요.",
    "es": "Muchos ramen son solo efectivo: lleva algo de yenes por si acaso.",
    "zh": "很多拉麵店只收現金，身上最好備點日圓。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-18",
   "cat": "dining",
   "packId": "core-120",
   "jp": "本当においしかったです。",
   "kana": "ほんとうにおいしかったです。",
   "romaji": "hontou ni oishikatta desu",
   "t": {
    "en": "It was really delicious.",
    "ko": "정말 맛있었어요.",
    "es": "Estaba realmente delicioso.",
    "zh": "真的很好吃。"
   },
   "tip": {
    "en": "Telling the chef this on the way out is always a welcome compliment.",
    "ko": "나갈 때 주방에 이렇게 말하면 언제나 기분 좋은 칭찬이에요.",
    "es": "Decírselo al cocinero al salir siempre es un cumplido bien recibido.",
    "zh": "離開時這樣對師傅說，永遠都是受歡迎的讚美。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-19",
   "cat": "dining",
   "packId": "core-120",
   "jp": "持ち帰りはできますか。",
   "kana": "もちかえりはできますか。",
   "romaji": "mochikaeri wa dekimasu ka",
   "t": {
    "en": "Can I get this to go?",
    "ko": "포장되나요?",
    "es": "¿Se puede para llevar?",
    "zh": "可以外帶嗎？"
   },
   "tip": {
    "en": "Takeout is also called 「テイクアウト」; some shops charge a small container fee.",
    "ko": "포장은 「テイクアウト」라고도 해요. 용기 값을 조금 받는 가게도 있어요.",
    "es": "Para llevar también se dice 「テイクアウト」; algunos cobran un pequeño extra por el envase.",
    "zh": "外帶也可以說「テイクアウト」，有些店會收一點容器費。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-dining-20",
   "cat": "dining",
   "packId": "core-120",
   "jp": "ごちそうさまでした。",
   "kana": "ごちそうさまでした。",
   "romaji": "gochisousama deshita",
   "t": {
    "en": "Thank you for the meal.",
    "ko": "잘 먹었습니다.",
    "es": "Gracias por la comida.",
    "zh": "謝謝招待（吃飽了）。"
   },
   "tip": {
    "en": "Say it as you leave — it thanks both the cook and the staff.",
    "ko": "나갈 때 이 한마디를 하세요. 요리사와 직원 모두에게 감사 인사가 돼요.",
    "es": "Dilo al salir: agradece al cocinero y al personal a la vez.",
    "zh": "離開時說這句，對廚師和店員都是感謝。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-01",
   "cat": "train",
   "packId": "core-120",
   "jp": "すみません、駅はどこですか。",
   "kana": "すみません、えきはどこですか。",
   "romaji": "sumimasen, eki wa doko desu ka",
   "t": {
    "en": "Excuse me, where is the station?",
    "ko": "실례합니다, 역이 어디예요?",
    "es": "Disculpe, ¿dónde está la estación?",
    "zh": "不好意思，車站在哪裡？"
   },
   "tip": {
    "en": "Convenience stores and police boxes (交番) are the safest places to ask for directions.",
    "ko": "길을 물을 때는 편의점이나 파출소(交番)가 가장 안전해요.",
    "es": "Las tiendas de conveniencia y las casetas de policía (交番) son los sitios más seguros para preguntar.",
    "zh": "問路時，便利商店和派出所（交番）最讓人安心。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-train-02",
   "cat": "train",
   "packId": "core-120",
   "jp": "新宿駅へはどう行けばいいですか。",
   "kana": "しんじゅくえきへはどういけばいいですか。",
   "romaji": "Shinjuku-eki e wa dou ikeba ii desu ka",
   "t": {
    "en": "How do I get to Shinjuku Station?",
    "ko": "신주쿠역에는 어떻게 가면 돼요?",
    "es": "¿Cómo llego a la estación de Shinjuku?",
    "zh": "請問新宿車站怎麼走？"
   },
   "tip": {
    "en": "Swap 新宿 for any station name — the sentence works everywhere.",
    "ko": "新宿 자리에 아무 역 이름이나 넣으면 어디서나 통하는 문장이에요.",
    "es": "Cambia 新宿 por el nombre de cualquier estación: la frase sirve en todas partes.",
    "zh": "把「新宿」換成任何站名，這句話到處都能用。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-train-03",
   "cat": "train",
   "packId": "core-120",
   "jp": "この電車、渋谷に行きますか。",
   "kana": "このでんしゃ、しぶやにいきますか。",
   "romaji": "kono densha, Shibuya ni ikimasu ka",
   "t": {
    "en": "Does this train go to Shibuya?",
    "ko": "이 전철 시부야에 가나요?",
    "es": "¿Este tren va a Shibuya?",
    "zh": "這班電車有到澀谷嗎？"
   },
   "tip": {
    "en": "Check the line colour and destination sign above the platform before boarding.",
    "ko": "타기 전에 승강장 위 노선 색과 행선지 표시를 확인하세요.",
    "es": "Antes de subir, revisa el color de la línea y el destino en el cartel del andén.",
    "zh": "上車前先看月台上方的路線顏色和終點站指示。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-train-04",
   "cat": "train",
   "packId": "core-120",
   "jp": "何番線ですか。",
   "kana": "なんばんせんですか。",
   "romaji": "nanbansen desu ka",
   "t": {
    "en": "Which platform is it?",
    "ko": "몇 번 승강장이에요?",
    "es": "¿De qué andén sale?",
    "zh": "是幾號月台？"
   },
   "tip": {
    "en": "Platforms are numbered; the sign on the stairs shows the number and line colour.",
    "ko": "승강장은 번호로 표시돼요. 계단 쪽 안내판에 번호와 노선 색이 함께 적혀 있어요.",
    "es": "Los andenes están numerados; el cartel de las escaleras muestra número y color de línea.",
    "zh": "月台有編號，樓梯旁的指標會標出號碼和路線顏色。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-train-05",
   "cat": "train",
   "packId": "core-120",
   "jp": "何時に出発しますか。",
   "kana": "なんじにしゅっぱつしますか。",
   "romaji": "nanji ni shuppatsu shimasu ka",
   "t": {
    "en": "What time does it leave?",
    "ko": "몇 시에 출발해요?",
    "es": "¿A qué hora sale?",
    "zh": "幾點出發？"
   },
   "tip": {
    "en": "Japanese trains are famously on time — the departure time is printed on the platform sign.",
    "ko": "일본 전철은 정시 출발로 유명해요. 승강장 안내판에 출발 시각이 적혀 있어요.",
    "es": "Los trenes japoneses son famosos por su puntualidad; la hora sale en el cartel del andén.",
    "zh": "日本電車以準時出名，月台看板上會寫出發時間。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-06",
   "cat": "train",
   "packId": "core-120",
   "jp": "次は何駅ですか。",
   "kana": "つぎはなにえきですか。",
   "romaji": "tsugi wa nani eki desu ka",
   "t": {
    "en": "What is the next station?",
    "ko": "다음 역은 어디예요?",
    "es": "¿Cuál es la próxima estación?",
    "zh": "下一站是什麼站？"
   },
   "tip": {
    "en": "The onboard screen and announcement both show the next stop in English.",
    "ko": "차내 화면과 안내 방송 모두 다음 역을 영어로도 알려 줘요.",
    "es": "La pantalla y el aviso a bordo muestran la próxima parada también en inglés.",
    "zh": "車廂螢幕和廣播都會用英文告知下一站。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-07",
   "cat": "train",
   "packId": "core-120",
   "jp": "乗り換えは必要ですか。",
   "kana": "のりかえはひつようですか。",
   "romaji": "norikae wa hitsuyou desu ka",
   "t": {
    "en": "Do I need to transfer?",
    "ko": "갈아타야 하나요?",
    "es": "¿Tengo que hacer transbordo?",
    "zh": "需要轉車嗎？"
   },
   "tip": {
    "en": "At big stations follow the coloured signs for your line; your IC card handles the fare difference.",
    "ko": "큰 역에서는 노선 색 표지를 따라가세요. 요금 차액은 IC카드가 자동으로 처리해요.",
    "es": "En estaciones grandes sigue los carteles de color de tu línea; la tarjeta IC ajusta la diferencia.",
    "zh": "大站裡跟著路線顏色走；票價差額 IC 卡會自動扣。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-08",
   "cat": "train",
   "packId": "core-120",
   "jp": "切符はどこで買えますか。",
   "kana": "きっぷはどこでかえますか。",
   "romaji": "kippu wa doko de kaemasu ka",
   "t": {
    "en": "Where can I buy a ticket?",
    "ko": "표는 어디서 살 수 있어요?",
    "es": "¿Dónde puedo comprar el billete?",
    "zh": "車票在哪裡買？"
   },
   "tip": {
    "en": "Ticket machines have an English button in the top corner; IC cards skip the machine entirely.",
    "ko": "발매기 오른쪽 위에 영어 버튼이 있어요. IC카드가 있으면 발매기를 거칠 필요도 없어요.",
    "es": "Las máquinas tienen un botón de inglés arriba a la derecha; con tarjeta IC ni las necesitas.",
    "zh": "售票機右上角有英文按鈕；有 IC 卡的話根本不用買票。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-09",
   "cat": "train",
   "packId": "core-120",
   "jp": "一日乗車券はありますか。",
   "kana": "いちにちじょうしゃけんはありますか。",
   "romaji": "ichinichi joushaken wa arimasu ka",
   "t": {
    "en": "Is there a one-day pass?",
    "ko": "하루권 있나요?",
    "es": "¿Hay pase de un día?",
    "zh": "有一日票嗎？"
   },
   "tip": {
    "en": "Day passes often cover subways and buses too — ask at the ticket office for details.",
    "ko": "하루권은 지하철과 버스까지 되는 경우가 많아요. 역 창구에서 확인하세요.",
    "es": "Los pases de día suelen incluir metro y autobús; pregunta en la taquilla.",
    "zh": "一日票通常也含地鐵和巴士，詳細情形問站務窗口。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-10",
   "cat": "train",
   "packId": "core-120",
   "jp": "この切符は使えますか。",
   "kana": "このきっぷはつかえますか。",
   "romaji": "kono kippu wa tsukaemasu ka",
   "t": {
    "en": "Can I use this ticket?",
    "ko": "이 표 사용할 수 있나요?",
    "es": "¿Sirve este billete?",
    "zh": "這張票可以用嗎？"
   },
   "tip": {
    "en": "If you bought the wrong fare, use a fare-adjustment machine (精算機) at the exit.",
    "ko": "요금이 맞지 않으면 출구의 정산기(精算機)를 이용하세요.",
    "es": "Si el importe no coincide, usa la máquina de ajuste (精算機) en la salida.",
    "zh": "票價不對的話，到出口旁的「精算機」補票就好。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-11",
   "cat": "train",
   "packId": "core-120",
   "jp": "タクシーを呼んでもらえますか。",
   "kana": "たくしーをよんでもらえますか。",
   "romaji": "takushii o yonde moraemasu ka",
   "t": {
    "en": "Could you call a taxi for me?",
    "ko": "택시 좀 불러 주시겠어요?",
    "es": "¿Podría llamarme un taxi?",
    "zh": "可以幫我叫計程車嗎？"
   },
   "tip": {
    "en": "Hotel desks and station staff will gladly call one; many taxis now take cards.",
    "ko": "호텔 데스크나 역 직원이 기꺼이 불러 줘요. 요즘은 카드 되는 택시가 많아요.",
    "es": "En hoteles y estaciones te llaman uno sin problema; muchos taxis ya aceptan tarjeta.",
    "zh": "飯店櫃檯或車站人員都很樂意代叫；現在很多計程車可刷卡。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-12",
   "cat": "train",
   "packId": "core-120",
   "jp": "東京駅までいくらですか。",
   "kana": "とうきょうえきまでいくらですか。",
   "romaji": "Toukyou-eki made ikura desu ka",
   "t": {
    "en": "How much is it to Tokyo Station?",
    "ko": "도쿄역까지 얼마예요?",
    "es": "¿Cuánto cuesta hasta la estación de Tokio?",
    "zh": "到東京車站多少錢？"
   },
   "tip": {
    "en": "For taxis the driver will confirm the destination — show the map on your phone too.",
    "ko": "택시에서는 기사님이 행선지를 다시 확인해요. 휴대폰 지도도 함께 보여 주세요.",
    "es": "En taxi el conductor confirmará el destino; enséñale también el mapa del móvil.",
    "zh": "搭計程車時司機會再確認目的地，可以同時出示手機地圖。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-13",
   "cat": "train",
   "packId": "core-120",
   "jp": "ここで降ります。",
   "kana": "ここでおります。",
   "romaji": "koko de orimasu",
   "t": {
    "en": "I'm getting off here.",
    "ko": "여기서 내릴게요.",
    "es": "Me bajo aquí.",
    "zh": "我在這裡下車。"
   },
   "tip": {
    "en": "In a taxi say this once the stop is clear; in a train just step off with your IC card.",
    "ko": "택시에서는 내릴 곳이 분명해졌을 때 말하세요. 전철은 IC카드로 그냥 내리면 돼요.",
    "es": "En taxi dilo cuando la parada esté clara; en tren solo baja con tu tarjeta IC.",
    "zh": "計程車在確定下車地點時說；電車就刷卡直接下車。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-14",
   "cat": "train",
   "packId": "core-120",
   "jp": "歩いて何分ですか。",
   "kana": "あるいてなんぷんですか。",
   "romaji": "aruite nanpun desu ka",
   "t": {
    "en": "How many minutes on foot?",
    "ko": "걸어서 몇 분이에요?",
    "es": "¿Cuántos minutos a pie?",
    "zh": "走路要幾分鐘？"
   },
   "tip": {
    "en": "Japanese addresses are block-based, so minutes on foot are more useful than street names.",
    "ko": "일본 주소는 블록 단위라서 길 이름보다 도보 몇 분이 더 유용해요.",
    "es": "Las direcciones japonesas van por manzanas: los minutos a pie sirven más que el nombre de la calle.",
    "zh": "日本地址以街廓為單位，問走路幾分鐘比問路名有用。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-15",
   "cat": "train",
   "packId": "core-120",
   "jp": "交差点を右に曲がってください。",
   "kana": "こうさてんをみぎにまがってください。",
   "romaji": "kousaten o migi ni magatte kudasai",
   "t": {
    "en": "Turn right at the intersection.",
    "ko": "교차로에서 오른쪽으로 도세요.",
    "es": "Gire a la derecha en el cruce.",
    "zh": "請在十字路口右轉。"
   },
   "tip": {
    "en": "Drivers understand this easily; 「左」 is left and 「右」 is right.",
    "ko": "택시 기사도 바로 이해해요. 「左」는 왼쪽, 「右」는 오른쪽이에요.",
    "es": "Los conductores lo entienden al instante; 「左」 es izquierda y 「右」 es derecha.",
    "zh": "司機一聽就懂；「左」是左邊，「右」是右邊。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-16",
   "cat": "train",
   "packId": "core-120",
   "jp": "まっすぐ行ってください。",
   "kana": "まっすぐいってください。",
   "romaji": "massugu itte kudasai",
   "t": {
    "en": "Please go straight.",
    "ko": "직진해 주세요.",
    "es": "Siga todo recto, por favor.",
    "zh": "請直走。"
   },
   "tip": {
    "en": "Useful for taxi drivers and for confirming directions you were just given.",
    "ko": "택시 기사에게, 또 방금 들은 길을 확인할 때도 쓸 수 있어요.",
    "es": "Útil con taxistas y para confirmar las indicaciones que acabas de recibir.",
    "zh": "對計程車司機或確認剛剛聽到的路線都很好用。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-17",
   "cat": "train",
   "packId": "core-120",
   "jp": "この地図の場所はどこですか。",
   "kana": "このちずのばしょはどこですか。",
   "romaji": "kono chizu no basho wa doko desu ka",
   "t": {
    "en": "Where is this place on the map?",
    "ko": "이 지도의 장소가 어디예요?",
    "es": "¿Dónde está este lugar del mapa?",
    "zh": "地圖上的這個地方在哪裡？"
   },
   "tip": {
    "en": "Show the map on your phone — staff often point and walk you part of the way.",
    "ko": "휴대폰 지도를 보여 주세요. 직접 손가락으로 가리키거나 일부러 같이 걸어가 주기도 해요.",
    "es": "Enseña el mapa del móvil: suelen señalarlo o acompañarte un trecho.",
    "zh": "出示手機地圖，店員常會指路，甚至陪你走一段。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-18",
   "cat": "train",
   "packId": "core-120",
   "jp": "道に迷いました。",
   "kana": "みちにまよいました。",
   "romaji": "michi ni mayoimashita",
   "t": {
    "en": "I'm lost.",
    "ko": "길을 잃었어요.",
    "es": "Me he perdido.",
    "zh": "我迷路了。"
   },
   "tip": {
    "en": "Police boxes (交番) give directions and help with lost-property reports at any time.",
    "ko": "파출소(交番)는 언제든 길 안내와 분실물 신고를 도와줘요.",
    "es": "Las casetas de policía (交番) orientan y ayudan con partes de pérdida a cualquier hora.",
    "zh": "派出所（交番）隨時能指路，也能幫你報遺失物。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-19",
   "cat": "train",
   "packId": "core-120",
   "jp": "荷物を忘れました。",
   "kana": "にもつをわすれました。",
   "romaji": "nimotsu o wasuremashita",
   "t": {
    "en": "I left my bag behind.",
    "ko": "짐을 두고 내렸어요.",
    "es": "Dejé olvidado mi equipaje.",
    "zh": "我把行李忘在車上了。"
   },
   "tip": {
    "en": "Report it at the station office straight away — they phone the line's lost-and-found desk.",
    "ko": "역 사무소에 바로 알리세요. 노선 유실물 센터에 전화해 확인해 줘요.",
    "es": "Avísalo de inmediato en la oficina de la estación: llaman al servicio de objetos perdidos.",
    "zh": "馬上到車站辦公室通報，他們會打給該路線的失物中心查詢。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-train-20",
   "cat": "train",
   "packId": "core-120",
   "jp": "終電は何時ですか。",
   "kana": "しゅうでんはなんじですか。",
   "romaji": "shuuden wa nanji desu ka",
   "t": {
    "en": "What time is the last train?",
    "ko": "막차는 몇 시예요?",
    "es": "¿A qué hora es el último tren?",
    "zh": "末班車是幾點？"
   },
   "tip": {
    "en": "Last trains in Tokyo often leave between 23:30 and 00:30 — check your line, not just the station.",
    "ko": "도쿄 막차는 보통 23:30~00:30 사이예요. 역이 아니라 내 노선을 확인하세요.",
    "es": "Los últimos trenes en Tokio salen entre las 23:30 y las 00:30: mira tu línea, no solo la estación.",
    "zh": "東京末班車多在 23:30～00:30 之間，要看自己的路線，不是看車站。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-01",
   "cat": "shop",
   "packId": "core-120",
   "jp": "試着してもいいですか。",
   "kana": "しちゃくしてもいいですか。",
   "romaji": "shichaku shite mo ii desu ka",
   "t": {
    "en": "Can I try this on?",
    "ko": "입어 봐도 돼요?",
    "es": "¿Puedo probármelo?",
    "zh": "可以試穿嗎？"
   },
   "tip": {
    "en": "Staff will show you a fitting room; some shops ask you to remove outdoor shoes.",
    "ko": "점원이 피팅룸을 안내해 줘요. 신발을 벗어야 하는 매장도 있어요.",
    "es": "El personal te enseña el probador; algunas tiendas piden quitarse el calzado.",
    "zh": "店員會帶你去試衣間，有些店要脫鞋。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-shop-02",
   "cat": "shop",
   "packId": "core-120",
   "jp": "別のサイズはありますか。",
   "kana": "べつのさいずはありますか。",
   "romaji": "betsu no saizu wa arimasu ka",
   "t": {
    "en": "Do you have another size?",
    "ko": "다른 사이즈 있나요?",
    "es": "¿Tiene otra talla?",
    "zh": "有別的尺碼嗎？"
   },
   "tip": {
    "en": "Sizes are written S/M/L or 号; staff can check the stockroom for you.",
    "ko": "사이즈는 S/M/L 또는 号로 표시돼요. 점원이 창고 재고도 확인해 줘요.",
    "es": "Las tallas van en S/M/L o 号; el personal puede mirar el almacén.",
    "zh": "尺碼用 S/M/L 或「号」標示，店員會幫你查倉庫庫存。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-shop-03",
   "cat": "shop",
   "packId": "core-120",
   "jp": "大きいサイズはありますか。",
   "kana": "おおきいさいずはありますか。",
   "romaji": "ookii saizu wa arimasu ka",
   "t": {
    "en": "Do you have a bigger size?",
    "ko": "더 큰 사이즈 있나요?",
    "es": "¿Tiene una talla más grande?",
    "zh": "有大一點的尺寸嗎？"
   },
   "tip": {
    "en": "Japanese sizing runs small — trying one size up is normal.",
    "ko": "일본 옷은 작게 나오는 편이라 한 사이즈 크게 입어 보는 게 보통이에요.",
    "es": "La talla japonesa es pequeña; probar una talla más es lo normal.",
    "zh": "日本版型偏小，試穿大一號很正常。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-shop-04",
   "cat": "shop",
   "packId": "core-120",
   "jp": "これの色違いはありますか。",
   "kana": "これのいろちがいはありますか。",
   "romaji": "kore no irochigai wa arimasu ka",
   "t": {
    "en": "Do you have this in another colour?",
    "ko": "이거 다른 색 있어요?",
    "es": "¿Tiene esto en otro color?",
    "zh": "這個有其他顏色嗎？"
   },
   "tip": {
    "en": "「色違い」 means a different colour of the same item — very common in shops.",
    "ko": "「色違い」는 같은 물건의 다른 색이라는 뜻으로, 매장에서 아주 자주 쓰는 말이에요.",
    "es": "「色違い」 es el mismo artículo en otro color: muy habitual en tiendas.",
    "zh": "「色違い」是同一款的其他顏色，店裡很常用。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-shop-05",
   "cat": "shop",
   "packId": "core-120",
   "jp": "免税はできますか。",
   "kana": "めんぜいはできますか。",
   "romaji": "menzei wa dekimasu ka",
   "t": {
    "en": "Is tax-free shopping available?",
    "ko": "면세 되나요?",
    "es": "¿Se puede comprar libre de impuestos?",
    "zh": "可以退稅嗎？"
   },
   "tip": {
    "en": "You need a passport and ¥5,000+ in one store; a few shops exclude consumables.",
    "ko": "여권과 한 매장 5,000엔 이상 구매가 필요해요. 소모품은 제외하는 매장도 있어요.",
    "es": "Necesitas pasaporte y ¥5,000 o más en una tienda; algunos excluyen productos consumibles.",
    "zh": "需要護照，且同一家店滿 5,000 日圓；部分店家不含消耗品。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-06",
   "cat": "shop",
   "packId": "core-120",
   "jp": "免税でお願いします。",
   "kana": "めんぜいでおねがいします。",
   "romaji": "menzei de onegai shimasu",
   "t": {
    "en": "Tax-free, please.",
    "ko": "면세로 해 주세요.",
    "es": "Libre de impuestos, por favor.",
    "zh": "我要退稅。"
   },
   "tip": {
    "en": "Say this before paying — the register is set to a separate tax-free counter.",
    "ko": "결제 전에 말하세요. 면세 전용 계산대로 안내해 주는 경우가 많아요.",
    "es": "Dilo antes de pagar: te llevan a una caja especial de tax-free.",
    "zh": "付款前先說，通常會帶你到免稅專用櫃檯。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-07",
   "cat": "shop",
   "packId": "core-120",
   "jp": "免税の手続きはどこですか。",
   "kana": "めんぜいのてつづきはどこですか。",
   "romaji": "menzei no tetsuzuki wa doko desu ka",
   "t": {
    "en": "Where do I do the tax-free procedure?",
    "ko": "면세 수속은 어디서 해요?",
    "es": "¿Dónde se hace el trámite de tax-free?",
    "zh": "要在哪裡辦理退稅？"
   },
   "tip": {
    "en": "Big malls have a tax-free desk on a chosen floor; bring your passport and receipt.",
    "ko": "큰 쇼핑몰은 특정 층에 면세 데스크가 있어요. 여권과 영수증을 챙기세요.",
    "es": "Los centros comerciales tienen mostrador tax-free en un piso concreto: lleva pasaporte y recibo.",
    "zh": "大型商場在特定樓層設有退稅櫃檯，帶護照和收據去。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-08",
   "cat": "shop",
   "packId": "core-120",
   "jp": "これはいくらですか。",
   "kana": "これはいくらですか。",
   "romaji": "kore wa ikura desu ka",
   "t": {
    "en": "How much is this?",
    "ko": "이거 얼마예요?",
    "es": "¿Cuánto cuesta esto?",
    "zh": "這個多少錢？"
   },
   "tip": {
    "en": "Market signs often show yen without the ¥ sign — point and ask to be sure.",
    "ko": "시장 간판은 ¥ 표시 없이 숫자만 적기도 해요. 가리키며 확인하세요.",
    "es": "En los mercados a veces ponen solo el número sin ¥: señala y pregunta.",
    "zh": "市場招牌有時只寫數字不寫 ¥，指一下再確認比較保險。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-09",
   "cat": "shop",
   "packId": "core-120",
   "jp": "少し安くなりますか。",
   "kana": "すこしやすくなりますか。",
   "romaji": "sukoshi yasuku narimasu ka",
   "t": {
    "en": "Can you make it a little cheaper?",
    "ko": "조금 깎아 주실 수 있나요?",
    "es": "¿Puede hacerme un poquito de descuento?",
    "zh": "可以便宜一點嗎？"
   },
   "tip": {
    "en": "Bargaining works at flea markets and some electronics stalls, rarely in big stores.",
    "ko": "벼룩시장이나 일부 전자상가에서만 통하고, 큰 매장에서는 거의 안 통해요.",
    "es": "Regatear funciona en mercadillos y algunos puestos de electrónica, rara vez en grandes tiendas.",
    "zh": "殺價只在跳蚤市場和部分電器攤位行得通，大店幾乎不行。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-10",
   "cat": "shop",
   "packId": "core-120",
   "jp": "これ、ください。",
   "kana": "これ、ください。",
   "romaji": "kore, kudasai",
   "t": {
    "en": "I'll take this, please.",
    "ko": "이거 주세요.",
    "es": "Me llevo esto, por favor.",
    "zh": "我要這個。"
   },
   "tip": {
    "en": "Point while saying it; the cashier will show you the pay counter or payment sheet.",
    "ko": "가리키며 말하세요. 점원이 계산대나 결제 방법을 안내해 줘요.",
    "es": "Señálalo al decirlo; el cajero te indica la caja o el método de pago.",
    "zh": "指著說就好，店員會告訴你到哪個櫃檯或怎麼付款。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-11",
   "cat": "shop",
   "packId": "core-120",
   "jp": "カードで払えますか。",
   "kana": "かーどではらえますか。",
   "romaji": "kaado de haraemasu ka",
   "t": {
    "en": "Can I pay by card?",
    "ko": "카드로 되나요?",
    "es": "¿Puedo pagar con tarjeta?",
    "zh": "可以刷卡嗎？"
   },
   "tip": {
    "en": "Contactless cards are widely accepted, but some small stalls are still cash only.",
    "ko": "비접촉 카드는 널리 쓰이지만, 작은 노점은 아직 현금만 받는 곳도 있어요.",
    "es": "Las tarjetas contactless se aceptan casi siempre, pero algunos puestos son solo efectivo.",
    "zh": "感應刷卡很普遍，但小攤位還是只收現金。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-12",
   "cat": "shop",
   "packId": "core-120",
   "jp": "現金で払います。",
   "kana": "げんきんではらいます。",
   "romaji": "genkin de haraimasu",
   "t": {
    "en": "I'll pay in cash.",
    "ko": "현금으로 낼게요.",
    "es": "Pagaré en efectivo.",
    "zh": "我付現金。"
   },
   "tip": {
    "en": "Cashiers appreciate exact change; the tray at the register is for handing over money and cards.",
    "ko": "잔돈을 맞춰 내면 좋아해요. 계산대 트레이는 돈과 카드를 올려놓는 곳이에요.",
    "es": "Agradecen el cambio justo; la bandejita de la caja es para dejar dinero y tarjetas.",
    "zh": "店員喜歡你備好零錢；櫃檯的小托盤是放錢和卡片的地方。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-13",
   "cat": "shop",
   "packId": "core-120",
   "jp": "領収書をください。",
   "kana": "りょうしゅうしょをください。",
   "romaji": "ryoushuusho o kudasai",
   "t": {
    "en": "Could I have a receipt?",
    "ko": "영수증 주세요.",
    "es": "¿Me da el justificante?",
    "zh": "請給我收據。"
   },
   "tip": {
    "en": "At tax-free counters a 「購入記録票」 is stapled into your passport.",
    "ko": "면세 카운터에서는 「購入記録票」를 여권에 스테이플러로 붙여 줘요.",
    "es": "En tax-free te grapan el 「購入記録票」 (comprobante de compra) en el pasaporte.",
    "zh": "退稅櫃檯會把「購入記録票」訂在護照上。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-14",
   "cat": "shop",
   "packId": "core-120",
   "jp": "返品はできますか。",
   "kana": "へんぴんはできますか。",
   "romaji": "henpin wa dekimasu ka",
   "t": {
    "en": "Can I return this?",
    "ko": "환불되나요?",
    "es": "¿Se puede devolver?",
    "zh": "可以退貨嗎？"
   },
   "tip": {
    "en": "Returns usually need the receipt and must be within a set number of days.",
    "ko": "환불은 보통 영수증이 필요하고 정해진 기간 안에만 돼요.",
    "es": "Las devoluciones suelen exigir recibo y hacerse en un plazo determinado.",
    "zh": "退貨通常要收據，而且要在規定期限內。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-15",
   "cat": "shop",
   "packId": "core-120",
   "jp": "これ、日本語で何と言いますか。",
   "kana": "これ、にほんごでなんといいますか。",
   "romaji": "kore, nihongo de nan to iimasu ka",
   "t": {
    "en": "What is this called in Japanese?",
    "ko": "이거 일본어로 뭐라고 해요?",
    "es": "¿Cómo se dice esto en japonés?",
    "zh": "這個日文怎麼說？"
   },
   "tip": {
    "en": "A great phrase for learners — shop staff are usually happy to teach you the word.",
    "ko": "배우는 사람에게 아주 좋은 문장이에요. 점원들도 보통 기꺼이 알려 줘요.",
    "es": "Frase ideal para estudiantes: al personal suele gustarle enseñarte la palabra.",
    "zh": "學日語的人必備，店員通常都很樂意教你這個字。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-16",
   "cat": "shop",
   "packId": "core-120",
   "jp": "袋をもらえますか。",
   "kana": "ふくろをもらえますか。",
   "romaji": "fukuro o moraemasu ka",
   "t": {
    "en": "Could I have a bag?",
    "ko": "봉투 하나 받을 수 있나요?",
    "es": "¿Me da una bolsa?",
    "zh": "可以給我袋子嗎？"
   },
   "tip": {
    "en": "Bags often cost a few yen; 「袋いりません」 means you don't need one.",
    "ko": "봉투는 몇 엔 하는 경우가 많아요. 「袋いりません」은 봉투 필요 없다는 뜻이에요.",
    "es": "Las bolsas suelen costar unos yenes; 「袋いりません」 significa que no necesitas.",
    "zh": "袋子通常要幾塊日圓；「袋いりません」就是不用袋子。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-17",
   "cat": "shop",
   "packId": "core-120",
   "jp": "友人へのお土産です。",
   "kana": "ゆうじんへのおみやげです。",
   "romaji": "yuujin e no omiyage desu",
   "t": {
    "en": "It's a souvenir for a friend.",
    "ko": "친구에게 줄 선물이에요.",
    "es": "Es un recuerdo para un amigo.",
    "zh": "這是送朋友的伴手禮。"
   },
   "tip": {
    "en": "Staff will gift-wrap most items and add a ribbon on request.",
    "ko": "대부분 선물 포장을 해 주고, 부탁하면 리본도 달아 줘요.",
    "es": "Casi todo se puede envolver para regalo; pide un lazo si lo quieres.",
    "zh": "多數商品可以包裝成禮物，要緞帶也可以請店員加。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-18",
   "cat": "shop",
   "packId": "core-120",
   "jp": "もう一度見せてもらえますか。",
   "kana": "もういちどみせてもらえますか。",
   "romaji": "mou ichido misete moraemasu ka",
   "t": {
    "en": "Could you show me that again?",
    "ko": "한 번 더 보여 주시겠어요?",
    "es": "¿Podría mostrármelo otra vez?",
    "zh": "可以再看一次嗎？"
   },
   "tip": {
    "en": "Natural when you want to compare two items side by side.",
    "ko": "두 물건을 나란히 놓고 비교하고 싶을 때 자연스러워요.",
    "es": "Muy natural cuando quieres comparar dos artículos juntos.",
    "zh": "想把兩件商品放在一起比較時很自然。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-19",
   "cat": "shop",
   "packId": "core-120",
   "jp": "見ているだけです。",
   "kana": "みているだけです。",
   "romaji": "mite iru dake desu",
   "t": {
    "en": "I'm just looking, thanks.",
    "ko": "그냥 구경하는 거예요.",
    "es": "Solo estoy mirando.",
    "zh": "我只是看看。"
   },
   "tip": {
    "en": "A polite, friendly way to say you don't need help yet.",
    "ko": "아직 도움이 필요 없다는 걸 부드럽고 공손하게 말하는 표현이에요.",
    "es": "Una forma amable de decir que todavía no necesitas ayuda.",
    "zh": "客氣又友善地表達「暫時不用幫忙」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-shop-20",
   "cat": "shop",
   "packId": "core-120",
   "jp": "また来ます。",
   "kana": "またきます。",
   "romaji": "mata kimasu",
   "t": {
    "en": "I'll come back again.",
    "ko": "다시 올게요.",
    "es": "Volveré otro día.",
    "zh": "我會再來。"
   },
   "tip": {
    "en": "A warm parting line that leaves shop staff smiling.",
    "ko": "점원이 미소 짓게 하는 따뜻한 작별 인사예요.",
    "es": "Un cálido adiós que deja sonriendo al personal.",
    "zh": "讓店員微笑的溫暖道別語。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-01",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "チェックインをお願いします。",
   "kana": "ちぇっくいんをおねがいします。",
   "romaji": "chekku-in o onegai shimasu",
   "t": {
    "en": "Check-in, please.",
    "ko": "체크인 부탁합니다.",
    "es": "El check-in, por favor.",
    "zh": "我要辦理入住。"
   },
   "tip": {
    "en": "Say your surname and show your passport; staff may ask for a reservation number.",
    "ko": "성함을 말하고 여권을 보여 주세요. 예약 번호를 물어보기도 해요.",
    "es": "Di tu apellido y muestra el pasaporte; pueden pedirte el número de reserva.",
    "zh": "說出姓氏並出示護照，櫃檯可能會問預訂編號。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-hotel-02",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "予約しています。",
   "kana": "よやくしています。",
   "romaji": "yoyaku shite imasu",
   "t": {
    "en": "I have a reservation.",
    "ko": "예약했어요.",
    "es": "Tengo una reserva.",
    "zh": "我有預訂。"
   },
   "tip": {
    "en": "Give your name as written on the booking — Roman letters are fine.",
    "ko": "예약할 때 쓴 이름 그대로 말하세요. 로마자 표기면 충분해요.",
    "es": "Di el nombre tal como está en la reserva; en letras latinas está bien.",
    "zh": "照預訂時的名字說，用羅馬拼音就可以。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-hotel-03",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "荷物を預かってもらえますか。",
   "kana": "にもつをあずかってもらえますか。",
   "romaji": "nimotsu o azukatte moraemasu ka",
   "t": {
    "en": "Could you keep my luggage?",
    "ko": "짐 좀 맡아 주시겠어요?",
    "es": "¿Podría guardar mi equipaje?",
    "zh": "可以寄放行李嗎？"
   },
   "tip": {
    "en": "Hotels store bags before check-in and after check-out at no extra cost.",
    "ko": "호텔은 체크인 전과 체크아웃 후에 짐을 맡아 줘요(추가 요금 없음).",
    "es": "Los hoteles guardan el equipaje antes del check-in y después del check-out sin coste extra.",
    "zh": "飯店在入住前和退房後都可以寄放行李，不收額外費用。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-hotel-04",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "チェックアウトは何時ですか。",
   "kana": "ちぇっくあうとはなんじですか。",
   "romaji": "chekku-auto wa nanji desu ka",
   "t": {
    "en": "What time is check-out?",
    "ko": "체크아웃은 몇 시예요?",
    "es": "¿A qué hora es el check-out?",
    "zh": "退房是幾點？"
   },
   "tip": {
    "en": "Most hotels are 10:00 or 11:00 — late check-out often costs extra.",
    "ko": "대부분 10시나 11시예요. 늦게 체크아웃하면 추가 요금이 붙기도 해요.",
    "es": "Casi todos son a las 10:00 u 11:00; salir más tarde suele costar extra.",
    "zh": "多數是 10 點或 11 點，延後退房通常要加價。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-hotel-05",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "Wi-Fiのパスワードは何ですか。",
   "kana": "わいふぁいのぱすわーどはなんですか。",
   "romaji": "waifai no pasuwaado wa nan desu ka",
   "t": {
    "en": "What is the Wi-Fi password?",
    "ko": "와이파이 비밀번호가 뭐예요?",
    "es": "¿Cuál es la contraseña del Wi-Fi?",
    "zh": "Wi-Fi 密碼是什麼？"
   },
   "tip": {
    "en": "It is usually printed on the card on the desk or shown on the TV screen.",
    "ko": "보통 책상 위 카드나 TV 화면에 적혀 있어요.",
    "es": "Suele estar impresa en la tarjeta del escritorio o en la pantalla de la TV.",
    "zh": "通常印在桌上的小卡或顯示在電視畫面上。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-06",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "部屋を替えてもらえますか。",
   "kana": "へやをかえてもらえますか。",
   "romaji": "heya o kaete moraemasu ka",
   "t": {
    "en": "Could I change rooms?",
    "ko": "방을 바꿀 수 있을까요?",
    "es": "¿Podría cambiarme de habitación?",
    "zh": "可以換房間嗎？"
   },
   "tip": {
    "en": "Mention the reason politely, e.g. 「少しうるさいので」 (it's a bit noisy).",
    "ko": "이유를 정중하게 덧붙이세요. 예: 「少しうるさいので」(조금 시끄러워서요).",
    "es": "Añade el motivo con cortesía, p. ej. 「少しうるさいので」 (hace algo de ruido).",
    "zh": "禮貌地說明原因，例如「少しうるさいので」（有點吵）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-07",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "お湯が出ません。",
   "kana": "おゆがでません。",
   "romaji": "oyu ga demasen",
   "t": {
    "en": "There's no hot water.",
    "ko": "온수가 안 나와요.",
    "es": "No sale agua caliente.",
    "zh": "沒有熱水。"
   },
   "tip": {
    "en": "Front desk staff will come up or move you to another room.",
    "ko": "프런트 직원이 방으로 올라오거나 다른 방으로 옮겨 줘요.",
    "es": "El personal de recepción sube a verlo o te cambia de habitación.",
    "zh": "櫃檯人員會上來查看，或幫你換房間。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-08",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "エアコンの使い方を教えてください。",
   "kana": "えあこんのつかいかたをおしえてください。",
   "romaji": "eakon no tsukaikata o oshiete kudasai",
   "t": {
    "en": "Could you show me how to use the air conditioner?",
    "ko": "에어컨 사용법을 알려 주세요.",
    "es": "¿Me enseña a usar el aire acondicionado?",
    "zh": "請教我冷氣怎麼用。"
   },
   "tip": {
    "en": "Japanese remote controls have 冷房 (cool), 暖房 (heat) and 送風 (fan) buttons.",
    "ko": "일본 리모컨에는 冷房(냉방), 暖房(난방), 送風(송풍) 버튼이 있어요.",
    "es": "Los mandos japoneses tienen 冷房 (frío), 暖房 (calor) y 送風 (ventilador).",
    "zh": "日本遙控器上有「冷房」（冷氣）、「暖房」（暖氣）、「送風」（送風）按鍵。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-09",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "タオルをもう一枚ください。",
   "kana": "たおるをもういちまいください。",
   "romaji": "taoru o mou ichimai kudasai",
   "t": {
    "en": "One more towel, please.",
    "ko": "수건 한 장 더 주세요.",
    "es": "Una toalla más, por favor.",
    "zh": "請再給我一條毛巾。"
   },
   "tip": {
    "en": "Counters matter: 一枚 for towels, 一個 for cups, 一本 for bottles.",
    "ko": "단위를 맞춰야 해요. 수건은 一枚, 컵은 一個, 병은 一本이에요.",
    "es": "Los contadores importan: 一枚 para toallas, 一個 para tazas, 一本 para botellas.",
    "zh": "量詞要對：毛巾用「一枚」、杯子「一個」、瓶子「一本」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-10",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "朝食は何時からですか。",
   "kana": "ちょうしょくはなんじからですか。",
   "romaji": "choushoku wa nanji kara desu ka",
   "t": {
    "en": "What time is breakfast?",
    "ko": "조식은 몇 시부터예요?",
    "es": "¿A qué hora es el desayuno?",
    "zh": "早餐幾點開始？"
   },
   "tip": {
    "en": "Breakfast is often included with the room — check your key card or voucher.",
    "ko": "조식이 숙박에 포함된 경우가 많아요. 키카드나 바우처를 확인하세요.",
    "es": "El desayuno suele estar incluido: mira tu tarjeta-llave o el bono.",
    "zh": "早餐常常包含在房價裡，看一下房卡或早餐券。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-11",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "チェックアウトを延ばせますか。",
   "kana": "ちぇっくあうとをのばせますか。",
   "romaji": "chekku-auto o nobasemasu ka",
   "t": {
    "en": "Can I extend check-out?",
    "ko": "체크아웃을 늦출 수 있나요?",
    "es": "¿Puedo retrasar la salida?",
    "zh": "可以延後退房嗎？"
   },
   "tip": {
    "en": "Ask the night before; some hotels offer a late check-out for a fee.",
    "ko": "전날 밤에 물어보세요. 추가 요금으로 늦은 체크아웃을 해 주는 호텔도 있어요.",
    "es": "Pregunta la noche anterior; algunos hoteles ofrecen salida tardía por un suplemento.",
    "zh": "前一晚就先問，有些飯店可付費延後退房。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-12",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "これは料金に含まれていますか。",
   "kana": "これはりょうきんにふくまれていますか。",
   "romaji": "kore wa ryoukin ni fukumarete imasu ka",
   "t": {
    "en": "Is this included in the price?",
    "ko": "이거 요금에 포함돼 있나요?",
    "es": "¿Está incluido en el precio?",
    "zh": "這個包含在費用裡嗎？"
   },
   "tip": {
    "en": "Good to ask about the onsen tax, mini-bar or breakfast before you use them.",
    "ko": "온천세, 미니바, 조식 등을 이용하기 전에 물어보면 좋아요.",
    "es": "Conviene preguntarlo por el impuesto de onsen, el minibar o el desayuno antes de usarlos.",
    "zh": "溫泉稅、迷你吧、早餐等在使用前先問清楚比較好。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-13",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "ルームサービスはありますか。",
   "kana": "るーむさーびすはありますか。",
   "romaji": "ruumu saabisu wa arimasu ka",
   "t": {
    "en": "Is there room service?",
    "ko": "룸서비스 있나요?",
    "es": "¿Hay servicio de habitaciones?",
    "zh": "有客房服務嗎？"
   },
   "tip": {
    "en": "Smaller hotels often have no room service but a vending corner in the lobby.",
    "ko": "작은 호텔은 룸서비스 대신 로비에 자판기 코너가 있는 경우가 많아요.",
    "es": "Los hoteles pequeños suelen no tenerlo, pero sí una esquina de máquinas expendedoras.",
    "zh": "小飯店通常沒有客房服務，但大廳有自動販賣機區。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-14",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "タクシーを呼んでください。",
   "kana": "たくしーをよんでください。",
   "romaji": "takushii o yonde kudasai",
   "t": {
    "en": "Please call a taxi.",
    "ko": "택시 불러 주세요.",
    "es": "Llame a un taxi, por favor.",
    "zh": "請幫我叫計程車。"
   },
   "tip": {
    "en": "Ask for the time you need it — the front desk will book one for that moment.",
    "ko": "필요한 시각을 말하세요. 프런트가 그 시간에 맞춰 불러 줘요.",
    "es": "Di la hora en que lo necesitas: recepción lo pide para ese momento.",
    "zh": "告訴櫃檯需要的時間，他們會準時幫你叫車。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-15",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "近くにコンビニはありますか。",
   "kana": "ちかくにこんびにがありますか。",
   "romaji": "chikaku ni konbini wa arimasu ka",
   "t": {
    "en": "Is there a convenience store nearby?",
    "ko": "근처에 편의점 있나요?",
    "es": "¿Hay una tienda de conveniencia cerca?",
    "zh": "附近有便利商店嗎？"
   },
   "tip": {
    "en": "Ask for a map too — Japanese addresses can be hard to follow the first time.",
    "ko": "지도도 함께 달라고 하세요. 일본 주소는 처음엔 따라가기 어려울 수 있어요.",
    "es": "Pide también un mapa: las direcciones japonesas cuestan al principio.",
    "zh": "順便索取地圖，日本的地址第一次看會有點難懂。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-16",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "荷物をホテルから送れますか。",
   "kana": "にもつをほてるからおくれますか。",
   "romaji": "nimotsu o hoteru kara okuremasu ka",
   "t": {
    "en": "Can you send my luggage from the hotel?",
    "ko": "호텔에서 짐을 보낼 수 있나요?",
    "es": "¿Pueden enviar mi equipaje desde el hotel?",
    "zh": "可以從飯店寄行李嗎？"
   },
   "tip": {
    "en": "Yamato and Sagawa courier pickups at hotel desks are common and arrive next day.",
    "ko": "호텔 데스크에서 야마토·사가와 택배 접수가 가능하고 보통 다음 날 도착해요.",
    "es": "Las mensajerías Yamato y Sagawa recogen en hoteles y suelen entregar al día siguiente.",
    "zh": "飯店櫃檯常可代寄黑貓、佐川宅急便，通常隔天就到。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-17",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "延泊できますか。",
   "kana": "えんぱくできますか。",
   "romaji": "enpaku dekimasu ka",
   "t": {
    "en": "Can I stay an extra night?",
    "ko": "연박할 수 있나요?",
    "es": "¿Puedo quedarme una noche más?",
    "zh": "可以續住一晚嗎？"
   },
   "tip": {
    "en": "Ask early — rooms fill up at weekends and the rate may change.",
    "ko": "일찍 물어보세요. 주말엔 방이 차고 요금이 바뀔 수 있어요.",
    "es": "Pregunta pronto: los fines de semana se llenan y la tarifa puede cambiar.",
    "zh": "盡早問，週末容易客滿，房價也可能不同。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-18",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "支払いはカードでお願いします。",
   "kana": "しはらいはかーどでおねがいします。",
   "romaji": "shiharai wa kaado de onegai shimasu",
   "t": {
    "en": "I'll pay by card.",
    "ko": "결제는 카드로 할게요.",
    "es": "Pagaré con tarjeta, por favor.",
    "zh": "我想刷卡付款。"
   },
   "tip": {
    "en": "Some traditional ryokan take cash only — check before check-out.",
    "ko": "전통 료칸은 현금만 받는 곳도 있어요. 체크아웃 전에 확인하세요.",
    "es": "Algunos ryokan tradicionales son solo efectivo: confirma antes del check-out.",
    "zh": "傳統旅館有些只收現金，退房前先確認。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-19",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "部屋の鍵をなくしました。",
   "kana": "へやのかぎをなくしました。",
   "romaji": "heya no kagi o nakushimashita",
   "t": {
    "en": "I lost my room key.",
    "ko": "방 키를 잃어버렸어요.",
    "es": "He perdido la llave de la habitación.",
    "zh": "我把房間鑰匙弄丟了。"
   },
   "tip": {
    "en": "Tell the front desk right away; card keys are easy to reissue.",
    "ko": "바로 프런트에 말하세요. 카드키는 다시 발급하기 쉬워요.",
    "es": "Dilo enseguida en recepción; las llaves de tarjeta se rehacen fácilmente.",
    "zh": "馬上告訴櫃檯，卡片鑰匙很容易補發。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-hotel-20",
   "cat": "hotel",
   "packId": "core-120",
   "jp": "ありがとうございました、快適でした。",
   "kana": "ありがとうございました、かいてきでした。",
   "romaji": "arigatou gozaimashita, kaiteki deshita",
   "t": {
    "en": "Thank you, it was a comfortable stay.",
    "ko": "감사합니다, 편안히 쉬었어요.",
    "es": "Gracias, ha sido una estancia muy cómoda.",
    "zh": "謝謝，住得很舒服。"
   },
   "tip": {
    "en": "A short thank-you at check-out makes a lasting impression.",
    "ko": "체크아웃할 때 짧게 감사 인사를 하면 인상이 좋아요.",
    "es": "Un breve agradecimiento al salir deja muy buena impresión.",
    "zh": "退房時短短一句謝謝，會留下好印象。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-01",
   "cat": "emg",
   "packId": "core-120",
   "jp": "こんにちは。",
   "kana": "こんにちは。",
   "romaji": "konnichiwa",
   "t": {
    "en": "Hello.",
    "ko": "안녕하세요.",
    "es": "Hola.",
    "zh": "你好。"
   },
   "tip": {
    "en": "The default daytime greeting — a small bow makes it feel warm.",
    "ko": "낮에 쓰는 기본 인사예요. 고개를 살짝 숙이면 더 다정하게 느껴져요.",
    "es": "El saludo diurno por defecto; una pequeña reverencia lo hace más cálido.",
    "zh": "白天的基本問候，微微點頭會更親切。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-emg-02",
   "cat": "emg",
   "packId": "core-120",
   "jp": "おはようございます。",
   "kana": "おはようございます。",
   "romaji": "ohayou gozaimasu",
   "t": {
    "en": "Good morning.",
    "ko": "안녕하세요 (아침 인사).",
    "es": "Buenos días.",
    "zh": "早安。"
   },
   "tip": {
    "en": "Use it until around 10 a.m.; with friends おはよう is fine.",
    "ko": "오전 10시쯤까지 쓰고, 친구끼리는 おはよう만 써도 돼요.",
    "es": "Se usa hasta las 10 de la mañana; con amigos basta おはよう.",
    "zh": "早上十點前都適用；對朋友說「おはよう」就好。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-emg-03",
   "cat": "emg",
   "packId": "core-120",
   "jp": "こんばんは。",
   "kana": "こんばんは。",
   "romaji": "konbanwa",
   "t": {
    "en": "Good evening.",
    "ko": "안녕하세요 (저녁 인사).",
    "es": "Buenas noches.",
    "zh": "晚上好。"
   },
   "tip": {
    "en": "Used after sunset; おやすみなさい is what you say before bed.",
    "ko": "해가 진 뒤에 쓰고, 자기 전에는 おやすみなさい라고 해요.",
    "es": "Se usa al caer la noche; antes de dormir se dice おやすみなさい.",
    "zh": "天黑後使用；睡前則是說「おやすみなさい」。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-emg-04",
   "cat": "emg",
   "packId": "core-120",
   "jp": "はじめまして、名前はリーです。",
   "kana": "はじめまして、なまえはりーです。",
   "romaji": "hajimemashite, namae wa Rii desu",
   "t": {
    "en": "Nice to meet you, I'm Lee.",
    "ko": "처음 뵙겠습니다, 이름은 리입니다.",
    "es": "Encantado, me llamo Lee.",
    "zh": "初次見面，我叫 Lee。"
   },
   "tip": {
    "en": "Swap in your own name; adding 「よろしくお願いします」 completes the greeting.",
    "ko": "자기 이름을 넣고, 「よろしくお願いします」를 붙이면 인사가 완성돼요.",
    "es": "Cambia el nombre; añadir 「よろしくお願いします」 completa el saludo.",
    "zh": "換成自己的名字，再加上「よろしくお願いします」就完整了。"
   },
   "tier": "sample"
  },
  {
   "id": "sv-emg-05",
   "cat": "emg",
   "packId": "core-120",
   "jp": "日本語が少しだけ話せます。",
   "kana": "にほんごがすこしだけはなせます。",
   "romaji": "nihongo ga sukoshi dake hanasemasu",
   "t": {
    "en": "I speak only a little Japanese.",
    "ko": "일본어는 조금밖에 못해요.",
    "es": "Hablo solo un poco de japonés.",
    "zh": "我只會說一點日文。"
   },
   "tip": {
    "en": "Add 「ゆっくりお願いします」 (please speak slowly) and most people slow down.",
    "ko": "「ゆっくりお願いします」(천천히 말해 주세요)를 덧붙이면 대부분 천천히 말해 줘요.",
    "es": "Añade 「ゆっくりお願いします」 (más despacio, por favor) y casi todos hablan más lento.",
    "zh": "再加上「ゆっくりお願いします」（請說慢一點），對方大多會放慢。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-06",
   "cat": "emg",
   "packId": "core-120",
   "jp": "英語で話してもらえますか。",
   "kana": "えいごではなしてもらえますか。",
   "romaji": "eigo de hanashite moraemasu ka",
   "t": {
    "en": "Could you speak in English?",
    "ko": "영어로 말해 주시겠어요?",
    "es": "¿Podría hablarme en inglés?",
    "zh": "可以說英文嗎？"
   },
   "tip": {
    "en": "Hotel and airport staff usually can; small shops may use a translation app.",
    "ko": "호텔과 공항 직원은 보통 가능하고, 작은 가게는 번역 앱을 쓰기도 해요.",
    "es": "En hoteles y aeropuertos suelen poder; en tiendas pequeñas usarán una app de traducción.",
    "zh": "飯店和機場人員通常可以；小店則可能用翻譯 App。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-07",
   "cat": "emg",
   "packId": "core-120",
   "jp": "もう一度、ゆっくり言ってもらえますか。",
   "kana": "もういちど、ゆっくりいってもらえますか。",
   "romaji": "mou ichido, yukkuri itte moraemasu ka",
   "t": {
    "en": "Could you say that again slowly?",
    "ko": "한 번 더 천천히 말해 주시겠어요?",
    "es": "¿Puede repetirlo más despacio?",
    "zh": "可以再說一次、慢一點嗎？"
   },
   "tip": {
    "en": "One of the most useful sentences for any learner — polite and clear.",
    "ko": "배우는 사람에게 가장 유용한 문장이에요. 공손하고 분명해요.",
    "es": "Una de las frases más útiles para cualquier estudiante: cortés y clara.",
    "zh": "學習者最實用的一句話，禮貌又清楚。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-08",
   "cat": "emg",
   "packId": "core-120",
   "jp": "ありがとうございます。",
   "kana": "ありがとうございます。",
   "romaji": "arigatou gozaimasu",
   "t": {
    "en": "Thank you very much.",
    "ko": "정말 감사합니다.",
    "es": "Muchas gracias.",
    "zh": "非常感謝。"
   },
   "tip": {
    "en": "To a shop clerk, 「ありがとうございます」 is both natural and polite.",
    "ko": "점원에게 「ありがとうございます」는 자연스럽고 공손한 표현이에요.",
    "es": "Con un dependiente, 「ありがとうございます」 es natural y cortés.",
    "zh": "對店員說「ありがとうございます」自然又有禮。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-09",
   "cat": "emg",
   "packId": "core-120",
   "jp": "すみません、助けてください。",
   "kana": "すみません、たすけてください。",
   "romaji": "sumimasen, tasukete kudasai",
   "t": {
    "en": "Excuse me, please help me.",
    "ko": "실례합니다, 도와주세요.",
    "es": "Disculpe, por favor, ayúdeme.",
    "zh": "不好意思，請幫幫我。"
   },
   "tip": {
    "en": "すみません gets attention, then 助けてください says exactly what you need.",
    "ko": "すみません으로 관심을 끌고, 助けてください로 도움을 청해요.",
    "es": "すみません llama la atención y 助けてください pide la ayuda.",
    "zh": "先用「すみません」引起注意，再說「助けてください」請人幫忙。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-10",
   "cat": "emg",
   "packId": "core-120",
   "jp": "救急車を呼んでください!",
   "kana": "きゅうきゅうしゃをよんでください!",
   "romaji": "kyuukyuusha o yonde kudasai",
   "t": {
    "en": "Please call an ambulance!",
    "ko": "구급차를 불러 주세요!",
    "es": "¡Llame a una ambulancia, por favor!",
    "zh": "請叫救護車！"
   },
   "tip": {
    "en": "Dial 119 for fire or ambulance — the call has no charge in Japan.",
    "ko": "불이나 구급차는 119예요. 일본에서는 통화 요금이 없어요.",
    "es": "Marca el 119 para bomberos o ambulancia: la llamada no tiene coste en Japón.",
    "zh": "消防或救護車打 119，在日本打這通電話不用錢。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-11",
   "cat": "emg",
   "packId": "core-120",
   "jp": "警察を呼んでください!",
   "kana": "けいさつをよんでください!",
   "romaji": "keisatsu o yonde kudasai",
   "t": {
    "en": "Please call the police!",
    "ko": "경찰을 불러 주세요!",
    "es": "¡Llame a la policía, por favor!",
    "zh": "請叫警察！"
   },
   "tip": {
    "en": "Dial 110 for the police; every police box (交番) has officers on duty.",
    "ko": "경찰은 110이에요. 파출소(交番)에는 언제나 경찰관이 있어요.",
    "es": "Marca el 110 para la policía; cada caseta (交番) tiene agentes de servicio.",
    "zh": "警察打 110；每個派出所（交番）都有員警值班。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-12",
   "cat": "emg",
   "packId": "core-120",
   "jp": "病院はどこですか。",
   "kana": "びょういんはどこですか。",
   "romaji": "byouin wa doko desu ka",
   "t": {
    "en": "Where is a hospital?",
    "ko": "병원이 어디예요?",
    "es": "¿Dónde hay un hospital?",
    "zh": "醫院在哪裡？"
   },
   "tip": {
    "en": "Look for 病院 on maps; 救急 means emergency care and is open 24 hours.",
    "ko": "지도에서 病院을 찾아보세요. 救急은 응급실이라는 뜻으로 24시간 열려 있어요.",
    "es": "Busca 病院 en el mapa; 救急 significa urgencias y abre 24 h.",
    "zh": "在地圖上找「病院」；「救急」是急診，24 小時開放。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-13",
   "cat": "emg",
   "packId": "core-120",
   "jp": "気分が悪いです。",
   "kana": "きぶんがわるいです。",
   "romaji": "kibun ga warui desu",
   "t": {
    "en": "I feel sick.",
    "ko": "몸이 안 좋아요.",
    "es": "Me encuentro mal.",
    "zh": "我不太舒服。"
   },
   "tip": {
    "en": "Say what hurts: 「おなかが痛い」 (stomach), 「頭が痛い」 (head).",
    "ko": "어디가 아픈지 말하세요: 「おなかが痛い」(배), 「頭が痛い」(머리).",
    "es": "Di qué te duele: 「おなかが痛い」 (estómago), 「頭が痛い」 (cabeza).",
    "zh": "說出哪裡痛：「おなかが痛い」（肚子）、「頭が痛い」（頭）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-14",
   "cat": "emg",
   "packId": "core-120",
   "jp": "財布をなくしました。",
   "kana": "さいふをなくしました。",
   "romaji": "saifu o nakushimashita",
   "t": {
    "en": "I lost my wallet.",
    "ko": "지갑을 잃어버렸어요.",
    "es": "He perdido la cartera.",
    "zh": "我錢包掉了。"
   },
   "tip": {
    "en": "Report it at the nearest 交番 — Japan's lost-and-found returns many items.",
    "ko": "가까운 交番에 신고하세요. 일본 유실물 시스템은 많은 물건을 되찾아 줘요.",
    "es": "Denúncialo en la 交番 más cercana: en Japón se recuperan muchos objetos perdidos.",
    "zh": "到最近的派出所（交番）報案；日本的遺失物系統找回很多東西。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-15",
   "cat": "emg",
   "packId": "core-120",
   "jp": "パスポートをなくしました。",
   "kana": "ぱすぽーとをなくしました。",
   "romaji": "pasupooto o nakushimashita",
   "t": {
    "en": "I lost my passport.",
    "ko": "여권을 잃어버렸어요.",
    "es": "He perdido el pasaporte.",
    "zh": "我的護照不見了。"
   },
   "tip": {
    "en": "Report to the police, then contact your embassy — you'll need the report slip.",
    "ko": "경찰에 신고한 뒤 대사관에 연락하세요. 신고 확인서가 필요해요.",
    "es": "Denuncia en la policía y luego contacta con tu embajada: necesitarás la copia de la denuncia.",
    "zh": "先向警察報案，再聯絡大使館，你需要報案證明。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-16",
   "cat": "emg",
   "packId": "core-120",
   "jp": "大使館に連絡したいです。",
   "kana": "たいしかんにれんらくしたいです。",
   "romaji": "taishikan ni renraku shitai desu",
   "t": {
    "en": "I want to contact my embassy.",
    "ko": "대사관에 연락하고 싶어요.",
    "es": "Quiero contactar con mi embajada.",
    "zh": "我想聯絡大使館。"
   },
   "tip": {
    "en": "Keep your embassy's emergency number saved in your phone before you travel.",
    "ko": "여행 전에 대사관 긴급 번호를 휴대폰에 저장해 두세요.",
    "es": "Guarda el número de emergencia de tu embajada en el móvil antes de viajar.",
    "zh": "出發前先把大使館的緊急電話存進手機。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-17",
   "cat": "emg",
   "packId": "core-120",
   "jp": "日本語がよく分かりません。",
   "kana": "にほんごがよくわかりません。",
   "romaji": "nihongo ga yoku wakarimasen",
   "t": {
    "en": "I don't really understand Japanese.",
    "ko": "일본어를 잘 모르겠어요.",
    "es": "No entiendo bien el japonés.",
    "zh": "我不太懂日文。"
   },
   "tip": {
    "en": "Pair it with 「英語でお願いします」 — staff will find a translator or an app.",
    "ko": "「英語でお願いします」를 덧붙이면 직원이 통역이나 번역 앱을 찾아 줘요.",
    "es": "Acompáñalo de 「英語でお願いします」: buscarán un traductor o una app.",
    "zh": "加上「英語でお願いします」，對方會找翻譯或翻譯 App。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-18",
   "cat": "emg",
   "packId": "core-120",
   "jp": "大丈夫です。",
   "kana": "だいじょうぶです。",
   "romaji": "daijoubu desu",
   "t": {
    "en": "I'm okay, thanks.",
    "ko": "괜찮아요.",
    "es": "Estoy bien, gracias.",
    "zh": "沒關係，我很好。"
   },
   "tip": {
    "en": "This one phrase marks you as fine, declines an offer, or reassures someone — context does the rest.",
    "ko": "괜찮다고 할 때, 거절할 때, 안심시킬 때 다 쓰는 말이에요. 상황이 나머지를 알아서 해요.",
    "es": "Esta frase sirve para decir que estás bien, rechazar algo o tranquilizar: el contexto hace el resto.",
    "zh": "這句話可以表示沒事、婉拒，或安慰對方，依情境而定。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-19",
   "cat": "emg",
   "packId": "core-120",
   "jp": "気をつけて。",
   "kana": "きをつけて。",
   "romaji": "ki o tsukete",
   "t": {
    "en": "Take care.",
    "ko": "조심히 가요.",
    "es": "Cuídate.",
    "zh": "路上小心。"
   },
   "tip": {
    "en": "A kind thing to say when a friend leaves; お大事に is for someone unwell.",
    "ko": "친구가 떠날 때 해 주면 좋은 말이에요. 아픈 사람에게는 お大事に라고 해요.",
    "es": "Bonito detalle al despedir a un amigo; お大事に es para alguien enfermo.",
    "zh": "朋友要離開時很溫暖；對生病的人則說「お大事に」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv-emg-20",
   "cat": "emg",
   "packId": "core-120",
   "jp": "また会いましょう。",
   "kana": "またあいましょう。",
   "romaji": "mata aimashou",
   "t": {
    "en": "Let's meet again.",
    "ko": "또 만나요.",
    "es": "Nos vemos otra vez.",
    "zh": "再見，下次見。"
   },
   "tip": {
    "en": "A friendly closing line — 「またね」 is the casual version with friends.",
    "ko": "친근한 마무리 인사예요. 친구끼리는 「またね」라고 해요.",
    "es": "Un cierre amistoso; con amigos se dice 「またね」.",
    "zh": "友善的收尾語；對朋友說「またね」。"
   },
   "tier": "pro"
  }
 ]
};
window.MALPOP_JP_SURVIVAL_PACKS = window.MALPOP_JP_SURVIVAL_PACKS || [];
