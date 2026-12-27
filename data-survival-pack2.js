/* MalPop Japanese — Travel Survival Pack 2 (+120 phrases · +20 per category → 240 total).
   Real traveler moments: self-checkout, izakaya & allergies, Shinkansen/IC cards, tax-free receipts & sizing,
   hotel luggage drop/late check-out, pharmacy & clinics, natural compliments & polite refusals.
   Modular: window.MALPOP_JP_SURVIVAL_PACKS is an array — append more packs with the same item shape.
   Fields: id, cat, packId, jp, kana, romaji, t{en,ko,es,zh}, tip{en,ko,es,zh}, tier(sample|pro).
   100% original; no textbook text. */
window.MALPOP_JP_SURVIVAL_PACKS = window.MALPOP_JP_SURVIVAL_PACKS || [];
window.MALPOP_JP_SURVIVAL_PACKS.push({
 "packId": "pack2-120",
 "version": 1,
 "counts": {
  "added": 120,
  "sample": 12,
  "pro": 108
 },
 "items": [
  {
   "id": "sv2-conv-01",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "セルフレジはどこですか。",
   "kana": "せるふれじはどこですか。",
   "romaji": "serufu reji wa doko desu ka",
   "t": {
    "en": "Where is the self-checkout?",
    "ko": "셀프 계산대는 어디예요?",
    "es": "¿Dónde está la caja de autoservicio?",
    "zh": "自助結帳機在哪裡？"
   },
   "tip": {
    "en": "Many big-city konbini have self-checkout machines with an English button; staff still help if you wave.",
    "ko": "대도시 편의점엔 영어 버튼이 있는 셀프 계산대가 많아요. 막히면 점원을 불러도 돼요.",
    "es": "Muchos konbini tienen caja de autoservicio con botón en inglés; si te atascas, llama al personal.",
    "zh": "大城市便利商店多有附英文按鈕的自助結帳機；卡住時可呼叫店員。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-conv-02",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "電子レンジを使ってもいいですか。",
   "kana": "でんしれんじをつかってもいいですか。",
   "romaji": "denshi renji o tsukatte mo ii desu ka",
   "t": {
    "en": "May I use the microwave?",
    "ko": "전자레인지를 써도 될까요?",
    "es": "¿Puedo usar el microondas?",
    "zh": "我可以用微波爐嗎？"
   },
   "tip": {
    "en": "At konbini, warm food at the microwave by the counter, then press 「あたため」 (reheat) and wait for the beep.",
    "ko": "편의점 카운터 옆 전자레인지로 데우면 돼요. 「あたため」 버튼을 누르고 삐 소리를 기다리세요.",
    "es": "Calienta la comida en el microondas junto al mostrador: pulsa «あたため» y espera el pitido.",
    "zh": "在櫃檯旁的微波爐加熱，按「あたため」後等提示音。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-conv-03",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "ホットコーヒーをください。",
   "kana": "ほっとこーひーをください。",
   "romaji": "hotto koohii o kudasai",
   "t": {
    "en": "A hot coffee, please.",
    "ko": "따뜻한 커피 한 잔 주세요.",
    "es": "Un café caliente, por favor.",
    "zh": "請給我一杯熱咖啡。"
   },
   "tip": {
    "en": "At a konbini coffee machine, pay at the register first, then pour your cup yourself.",
    "ko": "편의점 커피는 먼저 계산대에서 결제하고, 컵에 직접 내려 마셔요.",
    "es": "En el café de konbini, paga primero en caja y luego sírvete el vaso tú mismo.",
    "zh": "便利商店咖啡先在櫃檯結帳，再自己取杯沖泡。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-04",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "おでんを二つください。",
   "kana": "おでんをふたつください。",
   "romaji": "oden o futatsu kudasai",
   "t": {
    "en": "Two oden items, please.",
    "ko": "오뎅 두 개 주세요.",
    "es": "Dos piezas de oden, por favor.",
    "zh": "請給我兩份關東煮。"
   },
   "tip": {
    "en": "Point at the oden pot and say the number; items like daikon and tamago are counted with 〜つ.",
    "ko": "오뎅 냄비를 가리키며 개수를 말해요. 무·계란 같은 건 〜つ로 세요.",
    "es": "Señala la olla de oden y di cuántas piezas quieres; se cuentan con 〜つ.",
    "zh": "指著關東煮鍋說數量，蘿蔔、蛋等用「〜つ」來數。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-05",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "ホットスナックはまだありますか。",
   "kana": "ほっとすなっくはまだありますか。",
   "romaji": "hotto sunakku wa mada arimasu ka",
   "t": {
    "en": "Are the hot snacks still available?",
    "ko": "핫스낵 아직 있나요?",
    "es": "¿Todavía quedan snacks calientes?",
    "zh": "熱食點心還有嗎？"
   },
   "tip": {
    "en": "Fried chicken and croquettes sit by the counter; ask if you only see an empty tray.",
    "ko": "치킨·고로케는 카운터 옆에 진열돼요. 트레이가 비어 있으면 물어보세요.",
    "es": "El pollo frito y las croquetas están junto al mostrador; pregunta si la bandeja está vacía.",
    "zh": "炸雞、可樂餅擺在櫃檯旁；托盤空著時可以問問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-06",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "ポイントカードはありません。",
   "kana": "ぽいんとかーどはありません。",
   "romaji": "pointo kaado wa arimasen",
   "t": {
    "en": "I don't have a point card.",
    "ko": "포인트 카드는 없어요.",
    "es": "No tengo tarjeta de puntos.",
    "zh": "我沒有集點卡。"
   },
   "tip": {
    "en": "Cashiers often ask for a point card — this one line politely says you don't have one.",
    "ko": "계산할 때 포인트 카드를 자주 묻는데, 이 한마디로 정중히 없다고 말해요.",
    "es": "En caja suelen pedir la tarjeta de puntos; esta frase responde que no tienes.",
    "zh": "結帳時常會被問集點卡，用這句禮貌回答沒有。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-07",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "袋は有料ですか。",
   "kana": "ふくろはゆうりょうですか。",
   "romaji": "fukuro wa yuuryou desu ka",
   "t": {
    "en": "Do bags cost extra?",
    "ko": "봉투는 유료인가요?",
    "es": "¿La bolsa es de pago?",
    "zh": "袋子要收費嗎？"
   },
   "tip": {
    "en": "In Japan plastic bags usually cost 3–10 yen; saying 「袋はいりません」 saves the fee.",
    "ko": "일본 비닐봉투는 보통 3~10엔이에요. 「袋はいりません」라고 하면 안 받아요.",
    "es": "En Japón las bolsas suelen costar de 3 a 10 yenes; di «袋はいりません» para no llevarla.",
    "zh": "日本塑膠袋通常收 3～10 日圓；說「袋はいりません」就不用買。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-08",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "お手洗いを借りられますか。",
   "kana": "おてあらいをかりられますか。",
   "romaji": "otearai o kariraremasu ka",
   "t": {
    "en": "May I use your restroom?",
    "ko": "화장실 좀 써도 될까요?",
    "es": "¿Puedo usar el baño?",
    "zh": "可以借用一下洗手間嗎？"
   },
   "tip": {
    "en": "A polite way to ask a shop to borrow its toilet; staff usually point to the back.",
    "ko": "가게 화장실을 빌리고 싶을 때 쓰는 정중한 표현이에요. 보통 안쪽을 가리켜 줘요.",
    "es": "Forma cortés de pedir el baño a una tienda; suelen señalar el fondo.",
    "zh": "向店家借用洗手間的禮貌說法，店員通常會指後方。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-09",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "トイレットペーパーはどこにありますか。",
   "kana": "といれっとぺーぱーはどこにありますか。",
   "romaji": "toiretto peepaa wa doko ni arimasu ka",
   "t": {
    "en": "Where is the toilet paper?",
    "ko": "두루마리 화장지는 어디에 있나요?",
    "es": "¿Dónde está el papel higiénico?",
    "zh": "衛生紙在哪裡？"
   },
   "tip": {
    "en": "Useful in konbini aisles; add 「〜はどこですか」 with any product name to ask where it is.",
    "ko": "편의점 매대에서 유용해요. 상품 이름 + 「はどこですか」로 무엇이든 위치를 물을 수 있어요.",
    "es": "Útil en los pasillos: «nombre del producto + はどこですか» pregunta dónde está cualquier cosa.",
    "zh": "在便利商店走道很好用；「商品名＋はどこですか」就能問任何東西的位置。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-10",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "充電器を買いたいです。",
   "kana": "じゅうでんきをかいたいです。",
   "romaji": "juudenki o kaitai desu",
   "t": {
    "en": "I'd like to buy a phone charger.",
    "ko": "충전기를 사고 싶어요.",
    "es": "Quiero comprar un cargador.",
    "zh": "我想買充電器。"
   },
   "tip": {
    "en": "Big konbini and electronics shops stock USB chargers; show your plug type if unsure.",
    "ko": "큰 편의점과 전자상가에서 USB 충전기를 팔아요. 플러그 모양을 보여 주면 확실해요.",
    "es": "Los konbini grandes y tiendas de electrónica venden cargadores USB; muestra tu tipo de enchufe si dudas.",
    "zh": "大型便利商店和電器行有賣 USB 充電器；不確定就給店員看插頭。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-11",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "傘はありますか。",
   "kana": "かさはありますか。",
   "romaji": "kasa wa arimasu ka",
   "t": {
    "en": "Do you sell umbrellas?",
    "ko": "우산 있나요?",
    "es": "¿Tienen paraguas?",
    "zh": "有賣雨傘嗎？"
   },
   "tip": {
    "en": "On rainy days konbini keep cheap clear umbrellas right by the door, usually around 500–800 yen.",
    "ko": "비 오는 날 편의점 입구에 500~800엔짜리 투명 우산을 둬요.",
    "es": "En días de lluvia los konbini ponen paraguas transparentes baratos (500–800 yenes) junto a la puerta.",
    "zh": "下雨天便利商店門口會放便宜的透明傘，約 500～800 日圓。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-12",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "この券を使いたいです。",
   "kana": "このけんをつかいたいです。",
   "romaji": "kono ken o tsukaitai desu",
   "t": {
    "en": "I'd like to use this voucher.",
    "ko": "이 쿠폰을 쓰고 싶어요.",
    "es": "Quiero usar este cupón.",
    "zh": "我想用這張券。"
   },
   "tip": {
    "en": "Hand the ticket or coupon to the cashier before paying so they can scan it.",
    "ko": "계산 전에 직원에게 쿠폰을 건네 스캔하게 하세요.",
    "es": "Entrega el cupón antes de pagar para que lo escaneen.",
    "zh": "結帳前先把票券交給店員掃描。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-13",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "レシートは要りません。",
   "kana": "れしーとはいりません。",
   "romaji": "reshiito wa irimasen",
   "t": {
    "en": "I don't need the receipt.",
    "ko": "영수증은 필요 없어요.",
    "es": "No necesito el recibo.",
    "zh": "我不需要收據。"
   },
   "tip": {
    "en": "Say it when the clerk asks 「レシートはいりますか」 — handy for skipping paper waste.",
    "ko": "점원이 「レシートはいりますか」라고 물을 때 이렇게 답해요.",
    "es": "Respóndelo cuando pregunten «レシートはいりますか» (¿quiere recibo?).",
    "zh": "店員問「レシートはいりますか」時這樣回答。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-14",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "バーコードが読み取れません。",
   "kana": "ばーこーどがよみとれません。",
   "romaji": "baakoodo ga yomitoremasen",
   "t": {
    "en": "The barcode won't scan.",
    "ko": "바코드가 인식이 안 돼요.",
    "es": "El código de barras no se lee.",
    "zh": "條碼刷不過。"
   },
   "tip": {
    "en": "At self-checkout, show the barcode flat or wave it to a staff member — they can type the code.",
    "ko": "셀프 계산대에서 바코드를 평평하게 보여 주거나 점원을 불러요. 직접 입력해 줘요.",
    "es": "En autoservicio muestra el código plano o llama al personal, que puede teclearlo.",
    "zh": "自助結帳時把條碼擺平，或叫店員手動輸入。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-15",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "店員さんを呼んでもらえますか。",
   "kana": "てんいんさんをよんでもらえますか。",
   "romaji": "ten'insan o yonde moraemasu ka",
   "t": {
    "en": "Could you call a staff member for me?",
    "ko": "점원을 불러 주시겠어요?",
    "es": "¿Podría llamar a un empleado?",
    "zh": "可以幫我叫店員嗎？"
   },
   "tip": {
    "en": "Polite when you need help and only see other customers around.",
    "ko": "주변에 손님만 있을 때 점원을 불러 달라고 정중히 부탁해요.",
    "es": "Útil cuando solo ves a otros clientes y necesitas ayuda.",
    "zh": "附近只有其他客人時，可以禮貌請對方幫忙叫店員。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-16",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "これ、売り切れですか。",
   "kana": "これ、うりきれですか。",
   "romaji": "kore, urikire desu ka",
   "t": {
    "en": "Is this sold out?",
    "ko": "이거 품절인가요?",
    "es": "¿Esto está agotado?",
    "zh": "這個賣完了嗎？"
   },
   "tip": {
    "en": "Convenience stores restock daily, so ask again tomorrow if a shelf is empty.",
    "ko": "편의점은 매일 입고하니 진열대가 비었으면 내일 다시 물어보세요.",
    "es": "Los konbini reponen a diario; si el estante está vacío, pregunta de nuevo mañana.",
    "zh": "便利商店每天補貨，貨架空著就隔天再問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-17",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "お箸をもう一膳ください。",
   "kana": "おはしをもういちぜんください。",
   "romaji": "ohashi o mou ichizen kudasai",
   "t": {
    "en": "Could I have one more pair of chopsticks?",
    "ko": "젓가락 한 켤레 더 주세요.",
    "es": "¿Me da otro par de palillos?",
    "zh": "請再給我一雙筷子。"
   },
   "tip": {
    "en": "Pairs of chopsticks are counted with 一膳 (ichizen); spoons use 一本 or 一個.",
    "ko": "젓가락 한 켤레는 「一膳」으로 세요. 숟가락은 「一本」 또는 「一個」이에요.",
    "es": "Los palillos se cuentan con 一膳 (ichizen); cucharas con 一本 o 一個.",
    "zh": "筷子一雙用「一膳」數，湯匙用「一本」或「一個」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-18",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "おにぎりはどこにありますか。",
   "kana": "おにぎりはどこにありますか。",
   "romaji": "onigiri wa doko ni arimasu ka",
   "t": {
    "en": "Where can I find the onigiri?",
    "ko": "오니기리는 어디에 있나요?",
    "es": "¿Dónde están los onigiri?",
    "zh": "飯糰在哪裡？"
   },
   "tip": {
    "en": "Onigiri usually sit in the refrigerated case near the register, not the bread shelf.",
    "ko": "오니기리는 보통 계산대 근처 냉장 진열대에 있어요. 빵 코너가 아니에요.",
    "es": "Los onigiri suelen estar en la vitrina refrigerada cerca de caja, no en la zona de pan.",
    "zh": "飯糰通常在收銀台附近的冷藏櫃，不在麵包架。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-19",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "パスポートを見せればいいですか。",
   "kana": "ぱすぽーとをみせればいいですか。",
   "romaji": "pasupooto o misereba ii desu ka",
   "t": {
    "en": "Should I show my passport?",
    "ko": "여권을 보여 주면 되나요?",
    "es": "¿Tengo que mostrar mi pasaporte?",
    "zh": "出示護照就可以了嗎？"
   },
   "tip": {
    "en": "For age checks or tax-free shopping, staff may need your passport — offer it before they ask.",
    "ko": "연령 확인이나 면세 쇼핑 때 여권이 필요한지 먼저 물어보세요.",
    "es": "Para comprobar edad o comprar sin impuestos pueden pedirte el pasaporte; ofrécelo antes.",
    "zh": "年齡確認或免稅購物可能需要護照，先開口問最安心。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-conv-20",
   "cat": "conv",
   "packId": "pack2-120",
   "jp": "一万円札は使えますか。",
   "kana": "いちまんえんさつはつかえますか。",
   "romaji": "ichiman'en satsu wa tsukaemasu ka",
   "t": {
    "en": "Can I use a 10,000-yen bill?",
    "ko": "만 엔 지폐 쓸 수 있나요?",
    "es": "¿Aceptan billetes de 10.000 yenes?",
    "zh": "一萬日圓紙鈔可以用嗎？"
   },
   "tip": {
    "en": "Small shops and vending machines may not take large bills — ask at the register first.",
    "ko": "작은 가게나 자판기는 큰 지폐를 안 받는 경우가 있어요. 계산대에 먼저 물어보세요.",
    "es": "Tiendas pequeñas y máquinas pueden no aceptar billetes grandes; pregunta en caja.",
    "zh": "小店或自動販賣機可能不收大鈔，先問收銀台。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-01",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "予約していませんが、入れますか。",
   "kana": "よやくしていませんが、はいれますか。",
   "romaji": "yoyaku shite imasen ga, hairemasu ka",
   "t": {
    "en": "I don't have a reservation — do you have a table?",
    "ko": "예약은 안 했는데 들어갈 수 있나요?",
    "es": "No tengo reserva, ¿tienen mesa?",
    "zh": "我沒有訂位，可以入座嗎？"
   },
   "tip": {
    "en": "Ask at the door before walking in; busy izakaya often only take same-day walk-ins early.",
    "ko": "문 앞에서 먼저 물어보세요. 인기 이자카야는 예약 없이 이른 시간에만 들어가기 쉬워요.",
    "es": "Pregunta en la puerta antes de entrar; los izakaya llenos suelen aceptar sin reserva solo temprano.",
    "zh": "進店前先問；熱門居酒屋通常只有早點到才能沒預約就入座。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-dining-02",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "お通しは何ですか。",
   "kana": "おとおしはなんですか。",
   "romaji": "otoushi wa nan desu ka",
   "t": {
    "en": "What is the otoshi?",
    "ko": "오토오시는 뭐예요?",
    "es": "¿Qué es el otoshi?",
    "zh": "小菜是什麼？"
   },
   "tip": {
    "en": "The otoshi is a small seat-fee appetizer served automatically at izakaya; it usually costs 300–500 yen.",
    "ko": "오토오시는 이자카야에서 자동으로 나오는 자리값 성격의 작은 안주예요. 보통 300~500엔이에요.",
    "es": "El otoshi es un aperitivo pequeño que los izakaya sirven por asiento (300–500 yenes).",
    "zh": "お通し是居酒屋座位費的小菜，通常 300～500 日圓。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-dining-03",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "生ビールを二つください。",
   "kana": "なまびーるをふたつください。",
   "romaji": "nama biiru o futatsu kudasai",
   "t": {
    "en": "Two draft beers, please.",
    "ko": "생맥주 두 잔 주세요.",
    "es": "Dos cervezas de barril, por favor.",
    "zh": "請給我兩杯生啤酒。"
   },
   "tip": {
    "en": "Say 「とりあえず生ビール」 to start an izakaya round with draft beer.",
    "ko": "이자카야에서 「とりあえず生ビール」라고 하면 일단 생맥주부터 시작해요.",
    "es": "En un izakaya, «とりあえず生ビール» es la forma clásica de empezar con cerveza de barril.",
    "zh": "在居酒屋說「とりあえず生ビール」就是先來杯生啤的開場。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-04",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "ウーロン茶をください。",
   "kana": "うーろんちゃをください。",
   "romaji": "uuroncha o kudasai",
   "t": {
    "en": "Oolong tea, please.",
    "ko": "우롱차 주세요.",
    "es": "Té oolong, por favor.",
    "zh": "請給我烏龍茶。"
   },
   "tip": {
    "en": "Most restaurants in Japan serve oolong tea with meals — ask for it if no one brings any.",
    "ko": "일본 식당은 우롱차를 기본으로 주는 곳이 많아요. 안 주면 이렇게 말해요.",
    "es": "En Japón muchos restaurantes sirven té oolong con la comida; pídelo si no lo traen.",
    "zh": "日本餐廳常附烏龍茶，沒送來就開口要。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-05",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "ハイボールをください。",
   "kana": "はいぼーるをください。",
   "romaji": "haibooru o kudasai",
   "t": {
    "en": "A highball, please.",
    "ko": "하이볼 한 잔 주세요.",
    "es": "Un highball, por favor.",
    "zh": "請給我一杯高球。"
   },
   "tip": {
    "en": "A highball is whisky with soda — the standard easy-drinking order at izakaya.",
    "ko": "하이볼은 위스키 소다. 이자카야에서 부담 없이 마시는 기본 주문이에요.",
    "es": "El highball es whisky con soda, el pedido ligero típico de izakaya.",
    "zh": "高球是威士忌加蘇打，居酒屋最常見的輕鬆飲品。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-06",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "えびとカニは食べられません。",
   "kana": "えびとかにはたべられません。",
   "romaji": "ebi to kani wa taberaremasen",
   "t": {
    "en": "I can't eat shrimp or crab.",
    "ko": "새우와 게는 못 먹어요.",
    "es": "No puedo comer gambas ni cangrejo.",
    "zh": "我不能吃蝦子和螃蟹。"
   },
   "tip": {
    "en": "For a shellfish allergy, also show it in writing — dashi and sauces can hide shrimp.",
    "ko": "갑각류 알레르기는 글로 보여 주는 게 안전해요. 다시·소스에 새우가 숨을 수 있어요.",
    "es": "Con alergia al marisco, muéstralo por escrito; el dashi y las salsas pueden llevar gambas.",
    "zh": "甲殼類過敏最好也寫下來給店家看，高湯、醬汁裡可能有蝦。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-07",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "これは何の肉ですか。",
   "kana": "これはなんのにくですか。",
   "romaji": "kore wa nan no niku desu ka",
   "t": {
    "en": "What kind of meat is this?",
    "ko": "이건 무슨 고기예요?",
    "es": "¿Qué tipo de carne es?",
    "zh": "這是什麼肉？"
   },
   "tip": {
    "en": "「何の肉」 means 'what animal's meat' — useful for pork, chicken or beef checks.",
    "ko": "「何の肉」는 무슨 동물 고기인지 묻는 말이에요. 돼지·닭·소고기 확인에 좋아요.",
    "es": "«何の肉» pregunta de qué animal es la carne: útil para cerdo, pollo o ternera.",
    "zh": "「何の肉」是問什麼肉的，用來確認豬、雞、牛肉。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-08",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "出汁に魚は入っていますか。",
   "kana": "だしにさかなははいっていますか。",
   "romaji": "dashi ni sakana wa haitte imasu ka",
   "t": {
    "en": "Does the broth contain fish?",
    "ko": "다시에 생선이 들어가나요?",
    "es": "¿El caldo lleva pescado?",
    "zh": "高湯裡有魚嗎？"
   },
   "tip": {
    "en": "Japanese dashi is usually made from fish flakes, so vegetarians should ask about it.",
    "ko": "일본 다시는 보통 가쓰오(생선)로 내요. 채식한다면 꼭 물어보세요.",
    "es": "El dashi japonés suele hacerse con pescado; si eres vegetariano, pregunta.",
    "zh": "日本高湯通常用魚乾熬製，吃素的話一定要先問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-09",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "おすすめのお刺身は何ですか。",
   "kana": "おすすめのおさしみはなんですか。",
   "romaji": "osusume no osashimi wa nan desu ka",
   "t": {
    "en": "Which sashimi do you recommend?",
    "ko": "추천 사시미는 뭐예요?",
    "es": "¿Qué sashimi recomienda?",
    "zh": "推薦哪種生魚片？"
   },
   "tip": {
    "en": "「おすすめ」 (recommendation) gets you the day's freshest catch at a seafood izakaya.",
    "ko": "「おすすめ」라고 물으면 그날 가장 신선한 제철 생선을 알려 줘요.",
    "es": "Preguntar por «おすすめ» te consigue lo más fresco del día en una izakaya de pescado.",
    "zh": "問「おすすめ」就能知道海鮮居酒屋當天最新鮮的魚。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-10",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "お酒のメニューを見せてもらえますか。",
   "kana": "おさけのめにゅーをみせてもらえますか。",
   "romaji": "osake no menyuu o misete moraemasu ka",
   "t": {
    "en": "Could I see the drink menu?",
    "ko": "술 메뉴판 보여 주시겠어요?",
    "es": "¿Me enseña la carta de bebidas?",
    "zh": "可以看一下酒單嗎？"
   },
   "tip": {
    "en": "Izakaya menus are often on the wall or a separate sheet; asking for 「お酒のメニュー」 is normal.",
    "ko": "이자카야 메뉴는 벽이나 별도 종이에 있는 경우가 많아요. 술 메뉴를 따로 달라고 해도 돼요.",
    "es": "En izakaya la carta de bebidas suele estar en la pared o en una hoja aparte.",
    "zh": "居酒屋的酒單常在牆上或另外一張紙，直接要酒單很自然。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-11",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "これは一人前ですか。",
   "kana": "これはいちにんまえですか。",
   "romaji": "kore wa ichininmae desu ka",
   "t": {
    "en": "Is this one serving?",
    "ko": "이거 한 인분이에요?",
    "es": "¿Esto es una ración?",
    "zh": "這是一人份嗎？"
   },
   "tip": {
    "en": "一人前 = one portion; ask if a dish looks small or is meant for sharing.",
    "ko": "一人前는 1인분이에요. 양이 적어 보이거나 나눠 먹을지 물어볼 때 써요.",
    "es": "一人前 = una ración; pregunta si un plato parece pequeño o para compartir.",
    "zh": "一人前是一人份；份量看起來小或要分食時可以問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-12",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "ご飯のおかわりはできますか。",
   "kana": "ごはんのおかわりはできますか。",
   "romaji": "gohan no okawari wa dekimasu ka",
   "t": {
    "en": "Can I get a refill of rice?",
    "ko": "밥 리필 되나요?",
    "es": "¿Se puede repetir el arroz?",
    "zh": "可以續飯嗎？"
   },
   "tip": {
    "en": "Some teishoku restaurants offer rice refills (おかわり自由) — ask before you order extra.",
    "ko": "정식집 중엔 밥 무한 리필(おかわり自由)이 있는 곳도 있어요. 추가 주문 전에 물어보세요.",
    "es": "Algunos restaurantes de teishoku ofrecen reposiciones de arroz sin coste (おかわり自由).",
    "zh": "有些定食店可以續飯（おかわり自由），加點前先問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-13",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "少なめでお願いします。",
   "kana": "すくなめでおねがいします。",
   "romaji": "sukuname de onegai shimasu",
   "t": {
    "en": "A smaller portion, please.",
    "ko": "양을 적게 주세요.",
    "es": "Una ración más pequeña, por favor.",
    "zh": "請給我少一點。"
   },
   "tip": {
    "en": "Add 「少なめ」 to any order to ask for less — rice, sauce or noodles.",
    "ko": "주문할 때 「少なめ」를 붙이면 밥·소스·면 양을 적게 달라고 할 수 있어요.",
    "es": "Añade «少なめ» a cualquier pedido para pedir menos cantidad.",
    "zh": "點餐時加上「少なめ」，就能請店家給少一點飯、醬或麵。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-14",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "お醤油をください。",
   "kana": "おしょうゆをください。",
   "romaji": "oshouyu o kudasai",
   "t": {
    "en": "May I have soy sauce?",
    "ko": "간장 좀 주세요.",
    "es": "¿Me da salsa de soja?",
    "zh": "請給我醬油。"
   },
   "tip": {
    "en": "At sushi counters soy sauce is already at the seat; at other places ask like this.",
    "ko": "스시집은 자리에 간장이 있고, 다른 곳은 이렇게 말하면 돼요.",
    "es": "En sushi la soja ya está en el asiento; en otros sitios pídela así.",
    "zh": "壽司店座位已有醬油，其他店這樣要即可。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-15",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "ラストオーダーは何時ですか。",
   "kana": "らすとおーだーはなんじですか。",
   "romaji": "rasuto oodaa wa nanji desu ka",
   "t": {
    "en": "What time is last order?",
    "ko": "라스트 오더는 몇 시예요?",
    "es": "¿A qué hora es el último pedido?",
    "zh": "最後點餐是幾點？"
   },
   "tip": {
    "en": "Izakaya usually close the kitchen 30–60 minutes before the shop shuts — check early.",
    "ko": "이자카야는 보통 마감 30~60분 전에 주문을 끊어요. 미리 확인하세요.",
    "es": "Los izakaya cierran la cocina 30–60 minutos antes; pregunta pronto.",
    "zh": "居酒屋通常打烊前 30～60 分鐘停止點餐，要早點問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-16",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "お席を替えてもらえますか。",
   "kana": "おせきをかえてもらえますか。",
   "romaji": "oseki o kaete moraemasu ka",
   "t": {
    "en": "Could we move to another table?",
    "ko": "자리를 바꿔 주시겠어요?",
    "es": "¿Podríamos cambiar de mesa?",
    "zh": "可以換個座位嗎？"
   },
   "tip": {
    "en": "Polite if the table is wobbly or too close to the door; do it before ordering.",
    "ko": "주문 전에 말하는 게 좋아요. 자리가 흔들리거나 문 쪽이 불편할 때 써요.",
    "es": "Pídelo antes de ordenar si la mesa está cerca de la puerta o no es cómoda.",
    "zh": "最好在點餐前說；位子晃或離門太近時可以用。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-17",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "先にドリンクをお願いします。",
   "kana": "さきにどりんくをおねがいします。",
   "romaji": "saki ni dorinku o onegai shimasu",
   "t": {
    "en": "Could you bring the drinks first?",
    "ko": "음료 먼저 주세요.",
    "es": "¿Nos trae primero las bebidas?",
    "zh": "請先上飲料。"
   },
   "tip": {
    "en": "At izakaya everyone orders a drink first — 「先に」 makes it clear you're ready.",
    "ko": "이자카야는 일단 음료 주문이 먼저예요. 「先に」를 붙이면 먼저 달라는 말이 돼요.",
    "es": "En izakaya primero se pide bebida; «先に» aclara que quieres eso primero.",
    "zh": "居酒屋通常先點飲料；加「先に」就是請先上飲料。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-18",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "領収書をもらえますか。",
   "kana": "りょうしゅうしょをもらえますか。",
   "romaji": "ryoushuusho o moraemasu ka",
   "t": {
    "en": "Could I have a receipt?",
    "ko": "영수증 받을 수 있나요?",
    "es": "¿Me da un recibo?",
    "zh": "可以給我收據嗎？"
   },
   "tip": {
    "en": "Japanese receipts double as official proof for expense claims — ask for 「領収書」.",
    "ko": "일본 영수증은 직장 경비 처리용이라 「領収書」라고 따로 달라고 해요.",
    "es": "El recibo japonés sirve para gastos de empresa: pide «領収書».",
    "zh": "日本的收據可作報帳憑證，要說「領収書」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-19",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "すみません、注文がまだ来ていません。",
   "kana": "すみません、ちゅうもんがまだきていません。",
   "romaji": "sumimasen, chuumon ga mada kite imasen",
   "t": {
    "en": "Excuse me, my order hasn't arrived yet.",
    "ko": "죄송한데 주문한 음식이 아직 안 왔어요.",
    "es": "Perdone, mi pedido aún no ha llegado.",
    "zh": "不好意思，我點的餐還沒來。"
   },
   "tip": {
    "en": "Start with 「すみません」 — it gets attention politely without sounding angry.",
    "ko": "「すみません」으로 시작하면 화내는 것처럼 들리지 않고 정중히 말할 수 있어요.",
    "es": "Empieza con «すみません» para llamar la atención sin sonar enfadado.",
    "zh": "先說「すみません」比較客氣，不會聽起來像在生氣。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-dining-20",
   "cat": "dining",
   "packId": "pack2-120",
   "jp": "これは私の注文ではありません。",
   "kana": "これはわたしのちゅうもんではありません。",
   "romaji": "kore wa watashi no chuumon dewa arimasen",
   "t": {
    "en": "This isn't what I ordered.",
    "ko": "이건 제가 주문한 게 아니에요.",
    "es": "Esto no es lo que pedí.",
    "zh": "這不是我點的。"
   },
   "tip": {
    "en": "Say it calmly when the wrong dish lands on your table; staff will swap it right away.",
    "ko": "다른 음식이 나왔을 때 차분히 말하면 바로 바꿔 줘요.",
    "es": "Dilo con calma si traen el plato equivocado; lo cambiarán enseguida.",
    "zh": "上錯菜時冷靜說一句，店員馬上會換。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-01",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "ICカードはどこで買えますか。",
   "kana": "あいしーかーどはどこでかえますか。",
   "romaji": "aishii kaado wa doko de kaemasu ka",
   "t": {
    "en": "Where can I buy an IC card?",
    "ko": "IC 카드는 어디서 살 수 있나요?",
    "es": "¿Dónde puedo comprar una tarjeta IC?",
    "zh": "在哪裡可以買 IC 卡？"
   },
   "tip": {
    "en": "Suica and ICOCA are sold at station ticket machines; big stations also sell a Welcome Suica for visitors.",
    "ko": "Suica·ICOCA는 역 자동발매기에서 팔아요. 큰 역에선 Welcome Suica도 있어요.",
    "es": "Suica e ICOCA se venden en las máquinas de la estación; en estaciones grandes hay Welcome Suica.",
    "zh": "Suica、ICOCA 在車站售票機販售，大站也有 Welcome Suica。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-train-02",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "このICカードにチャージしたいです。",
   "kana": "このあいしーかーどにちゃーじしたいです。",
   "romaji": "kono aishii kaado ni chaaji shitai desu",
   "t": {
    "en": "I'd like to top up this IC card.",
    "ko": "이 IC 카드에 충전하고 싶어요.",
    "es": "Quiero recargar esta tarjeta IC.",
    "zh": "我想幫這張 IC 卡儲值。"
   },
   "tip": {
    "en": "Use the ticket machine with the IC mark and choose 「チャージ」; many machines take cash only.",
    "ko": "IC 표시가 있는 자동발매기에서 「チャージ」를 누르세요. 현금만 되는 기계도 많아요.",
    "es": "Usa la máquina con el logo IC y elige «チャージ»; muchas solo aceptan efectivo.",
    "zh": "找有 IC 標誌的售票機按「チャージ」，很多只收現金。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-train-03",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "新幹線のホームはどこですか。",
   "kana": "しんかんせんのほーむはどこですか。",
   "romaji": "shinkansen no hoomu wa doko desu ka",
   "t": {
    "en": "Where is the Shinkansen platform?",
    "ko": "신칸센 승강장은 어디예요?",
    "es": "¿Dónde está el andén del Shinkansen?",
    "zh": "新幹線月台在哪裡？"
   },
   "tip": {
    "en": "At Tokyo Station the Shinkansen gates are separate from local trains — follow the yellow signs.",
    "ko": "도쿄역 신칸센 개찰구는 일반 전철과 따로 있어요. 노란 안내판을 따라가세요.",
    "es": "En la estación de Tokio el Shinkansen tiene acceso aparte; sigue los carteles amarillos.",
    "zh": "東京站的新幹線剪票口和一般電車分開，跟著黃色標示走。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-04",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "自由席はありますか。",
   "kana": "じゆうせきはありますか。",
   "romaji": "jiyuuseki wa arimasu ka",
   "t": {
    "en": "Are there unreserved seats?",
    "ko": "자유석 있나요?",
    "es": "¿Hay asientos sin reserva?",
    "zh": "有自由座嗎？"
   },
   "tip": {
    "en": "On the Shinkansen, unreserved cars are usually 1–3; look for the 「自由席」 sign on the platform.",
    "ko": "신칸센 자유석 칸은 보통 1~3호차예요. 승강장의 「自由席」 표시를 보세요.",
    "es": "En el Shinkansen los vagones sin reserva suelen ser 1–3; busca el cartel «自由席».",
    "zh": "新幹線自由座車廂通常是 1～3 號，找月台上的「自由席」標示。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-05",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "この席は指定席ですか。",
   "kana": "このせきはしていせきですか。",
   "romaji": "kono seki wa shiteiseki desu ka",
   "t": {
    "en": "Is this seat reserved?",
    "ko": "이 자리 지정석인가요?",
    "es": "¿Este asiento es reservado?",
    "zh": "這個座位是對號座嗎？"
   },
   "tip": {
    "en": "If someone shows you a reserved-seat ticket for your spot, move to an empty unreserved car.",
    "ko": "누가 지정석 표를 보여 주면 자유석 빈자리로 옮기면 돼요.",
    "es": "Si alguien muestra un billete reservado para tu asiento, muévete a un vagón sin reserva.",
    "zh": "如果有人出示對號座車票，就換到自由座的空位。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-06",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "これは快速ですか、各駅停車ですか。",
   "kana": "これはかいそくですか、かくえきていしゃですか。",
   "romaji": "kore wa kaisoku desu ka, kakuekiteisha desu ka",
   "t": {
    "en": "Is this a rapid or a local train?",
    "ko": "이거 급행이에요, 보통이에요?",
    "es": "¿Este es rápido o local?",
    "zh": "這是快速車還是一站一站停的普通車？"
   },
   "tip": {
    "en": "Local trains (各駅停車) stop everywhere; rapids (快速) skip smaller stations — check before boarding.",
    "ko": "각역정차는 모든 역에 서고, 쾌속은 작은 역을 건너뛰어요. 타기 전에 확인하세요.",
    "es": "El local (各駅停車) para en todas; el rápido (快速) salta estaciones pequeñas.",
    "zh": "普通車（各駅停車）每站都停，快速車會跳過小站，上車前先確認。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-07",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "この電車は次の駅に止まりますか。",
   "kana": "このでんしゃはつぎのえきにとまりますか。",
   "romaji": "kono densha wa tsugi no eki ni tomarimasu ka",
   "t": {
    "en": "Does this train stop at the next station?",
    "ko": "이 전철 다음 역에 서나요?",
    "es": "¿Este tren para en la próxima estación?",
    "zh": "這班車下一站停嗎？"
   },
   "tip": {
    "en": "Express trains sometimes pass your stop — this one question saves a long detour.",
    "ko": "급행이 내릴 역을 그냥 지나칠 때가 있어요. 이 한마디로 큰 우회를 막아요.",
    "es": "Los expresos a veces pasan de largo tu parada; esta pregunta evita un gran rodeo.",
    "zh": "特急有時會直接過站，問這句能省下大繞路。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-08",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "この電車は遅れていますか。",
   "kana": "このでんしゃはおくれていますか。",
   "romaji": "kono densha wa okurete imasu ka",
   "t": {
    "en": "Is this train delayed?",
    "ko": "이 전철 지연되고 있나요?",
    "es": "¿Este tren lleva retraso?",
    "zh": "這班車誤點了嗎？"
   },
   "tip": {
    "en": "Check the platform display for 「遅れ」 or 「運転見合わせ」 (suspended) on rainy or busy days.",
    "ko": "비 오거나 붐비는 날엔 승강장 표시의 「遅れ」(지연)·「運転見合わせ」(운행 중지)를 확인하세요.",
    "es": "En días de lluvia mira el panel: «遅れ» (retraso) o «運転見合わせ» (suspendido).",
    "zh": "下雨或尖峰時看月台顯示的「遅れ」（誤點）或「運転見合わせ」（停駛）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-09",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "乗り越しの精算はどこでできますか。",
   "kana": "のりこしのせいさんはどこでできますか。",
   "romaji": "norikoshi no seisan wa doko de dekimasu ka",
   "t": {
    "en": "Where can I pay the extra fare for going past my stop?",
    "ko": "내릴 역을 지났을 때 차액 정산은 어디서 하나요?",
    "es": "¿Dónde puedo pagar el suplemento por pasarme de parada?",
    "zh": "坐過站要補差額在哪裡辦？"
   },
   "tip": {
    "en": "Use the fare adjustment machine (精算機) inside the gates before exiting.",
    "ko": "개찰구 안쪽의 정산기(精算機)에서 차액을 내고 나가세요.",
    "es": "Paga en la máquina de ajuste (精算機) dentro de los tornos antes de salir.",
    "zh": "在剪票口內的補票機（精算機）補差額後再出站。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-10",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "改札口はどこですか。",
   "kana": "かいさつぐちはどこですか。",
   "romaji": "kaisatsuguchi wa doko desu ka",
   "t": {
    "en": "Where is the ticket gate?",
    "ko": "개찰구는 어디예요?",
    "es": "¿Dónde está el torno de salida?",
    "zh": "剪票口在哪裡？"
   },
   "tip": {
    "en": "In big stations the gates are on the upper floors — check the floor map near the exits.",
    "ko": "큰 역은 개찰구가 위층에 있기도 해요. 출구 근처 안내도를 보세요.",
    "es": "En estaciones grandes los tornos están en pisos superiores; mira el mapa de la estación.",
    "zh": "大車站的剪票口常在樓上，看一下出口附近的樓層圖。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-11",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "この出口は北口ですか、南口ですか。",
   "kana": "このでぐちはきたぐちですか、みなみぐちですか。",
   "romaji": "kono deguchi wa kitaguchi desu ka, minamiguchi desu ka",
   "t": {
    "en": "Is this exit the north or south exit?",
    "ko": "이 출구는 북쪽 출구예요, 남쪽 출구예요?",
    "es": "¿Esta salida es la norte o la sur?",
    "zh": "這個出口是北口還是南口？"
   },
   "tip": {
    "en": "Exits in Japan are often named by direction, not by number — match the name on your map.",
    "ko": "일본 출구는 번호보다 방향 이름이 많아요. 지도에 적힌 이름과 맞춰 보세요.",
    "es": "Las salidas suelen llamarse por dirección, no por número; compara con tu mapa.",
    "zh": "日本出口常以方向命名而非編號，和地圖上的名稱對一下。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-12",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "トランクはどこに置けばいいですか。",
   "kana": "とらんくはどこにおけばいいですか。",
   "romaji": "toranku wa doko ni okeba ii desu ka",
   "t": {
    "en": "Where should I put my suitcase?",
    "ko": "캐리어는 어디에 두면 되나요?",
    "es": "¿Dónde puedo poner mi maleta?",
    "zh": "行李箱該放哪裡？"
   },
   "tip": {
    "en": "On the Shinkansen, big bags go in the overhead rack or the space behind the last seat row.",
    "ko": "신칸센에선 머리 위 선반이나 마지막 좌석 뒤 공간에 두면 돼요.",
    "es": "En el Shinkansen las maletas grandes van en la parrilla superior o detrás de la última fila.",
    "zh": "新幹線的大行李可放頭頂行李架或最後一排座位後方。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-13",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "指定席を一枚お願いします。",
   "kana": "していせきをいちまいおねがいします。",
   "romaji": "shiteiseki o ichimai onegai shimasu",
   "t": {
    "en": "One reserved seat, please.",
    "ko": "지정석 한 장 주세요.",
    "es": "Un asiento reservado, por favor.",
    "zh": "請給我一張對號座。"
   },
   "tip": {
    "en": "Buy at the JR ticket office (みどりの窓口) or the reserved-seat machines.",
    "ko": "JR 매표소(みどりの窓口)나 지정석 발매기에서 사세요.",
    "es": "Compra en la taquilla JR (みどりの窓口) o en las máquinas de asiento reservado.",
    "zh": "在 JR 售票處（みどりの窓口）或對號座售票機購買。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-14",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "窓側の席をお願いします。",
   "kana": "まどがわのせきをおねがいします。",
   "romaji": "madogawa no seki o onegai shimasu",
   "t": {
    "en": "A window seat, please.",
    "ko": "창가 자리 주세요.",
    "es": "Un asiento de ventana, por favor.",
    "zh": "請給我靠窗的座位。"
   },
   "tip": {
    "en": "Train seats also come as aisle (通路側) or middle; say the type you want.",
    "ko": "통로 쪽은 「通路側」, 가운데는 「真ん中」이라고 해요.",
    "es": "También existen pasillo (通路側) y centro; pide el que prefieras.",
    "zh": "也有走道側（通路側）和中間座位，說出想要的類型即可。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-15",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "グリーン車はどの車両ですか。",
   "kana": "ぐりーんしゃはどのしゃりょうですか。",
   "romaji": "guriinsha wa dono sharyou desu ka",
   "t": {
    "en": "Which car is the Green Car?",
    "ko": "그린차는 몇 호차예요?",
    "es": "¿En qué vagón está el Green Car?",
    "zh": "綠色車廂是第幾節？"
   },
   "tip": {
    "en": "The Green Car is the first-class car; a separate fee applies, and you can buy the upgrade on board.",
    "ko": "그린차는 1등석 차량이에요. 요금이 따로 있고 차내에서도 업그레이드 표를 살 수 있어요.",
    "es": "El Green Car es el vagón de primera clase; tiene suplemento y se puede pagar a bordo.",
    "zh": "綠色車廂是頭等車廂，需另付費用，車上也能補票。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-16",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "この切符は払い戻せますか。",
   "kana": "このきっぷははらいもどせますか。",
   "romaji": "kono kippu wa haraimodosemasu ka",
   "t": {
    "en": "Can I get a refund on this ticket?",
    "ko": "이 표 환불되나요?",
    "es": "¿Puedo reembolsar este billete?",
    "zh": "這張車票可以退嗎？"
   },
   "tip": {
    "en": "Unused tickets can usually be refunded at the ticket office with a small fee before departure.",
    "ko": "안 쓴 표는 출발 전까지 매표소에서 수수료를 내고 환불받을 수 있어요.",
    "es": "Los billetes sin usar suelen reembolsarse en taquilla con una pequeña comisión antes de salir.",
    "zh": "未使用的車票通常在出發前到售票處付少量手續費就能退。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-17",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "バスの乗り場はどこですか。",
   "kana": "ばすののりばはどこですか。",
   "romaji": "basu no noriba wa doko desu ka",
   "t": {
    "en": "Where is the bus stop?",
    "ko": "버스 타는 곳은 어디예요?",
    "es": "¿Dónde está la parada del autobús?",
    "zh": "公車站在哪裡？"
   },
   "tip": {
    "en": "Bus stops in Japan display route numbers and a timetable; check the number before boarding.",
    "ko": "일본 버스 정류장엔 노선 번호와 시간표가 있어요. 타기 전에 번호를 확인하세요.",
    "es": "Las paradas japonesas muestran número de línea y horario; confirma la línea antes de subir.",
    "zh": "日本公車站有路線號碼和時刻表，上車前先確認號碼。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-18",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "このバスは京都駅に行きますか。",
   "kana": "このばすはきょうとえきにいきますか。",
   "romaji": "kono basu wa Kyouto-eki ni ikimasu ka",
   "t": {
    "en": "Does this bus go to Kyoto Station?",
    "ko": "이 버스 교토역 가나요?",
    "es": "¿Este autobús va a la estación de Kioto?",
    "zh": "這班公車到京都站嗎？"
   },
   "tip": {
    "en": "In Kyoto take a numbered bus and check the board — many routes share the same stop.",
    "ko": "교토 버스는 노선 번호를 확인하세요. 같은 정류장에 많은 노선이 서요.",
    "es": "En Kioto comprueba el número: muchas líneas comparten la misma parada.",
    "zh": "京都公車要看路線號碼，同一個站牌常有好幾條路線。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-19",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "降りる時、ボタンを押せばいいですか。",
   "kana": "おりるとき、ぼたんをおせばいいですか。",
   "romaji": "oriru toki, botan o oseba ii desu ka",
   "t": {
    "en": "Do I press the button when I get off?",
    "ko": "내릴 때 버튼을 누르면 되나요?",
    "es": "¿Hay que pulsar el botón al bajar?",
    "zh": "下車時按按鈕就可以了嗎？"
   },
   "tip": {
    "en": "On many local buses you board at the back, take a numbered ticket, and press the bell before your stop.",
    "ko": "일반 버스는 뒤문으로 타서 번호표를 뽑고, 내릴 역 전에 벨을 누르세요.",
    "es": "En muchos buses locales subes por atrás, tomas número y pulsas el timbre antes de tu parada.",
    "zh": "很多公車從後門上車、抽號碼牌，到站前按鈴。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-train-20",
   "cat": "train",
   "packId": "pack2-120",
   "jp": "傘を電車に忘れました。",
   "kana": "かさをでんしゃにわすれました。",
   "romaji": "kasa o densha ni wasuremashita",
   "t": {
    "en": "I left my umbrella on the train.",
    "ko": "우산을 전철에 두고 내렸어요.",
    "es": "Dejé mi paraguas en el tren.",
    "zh": "我把雨傘忘在電車上了。"
   },
   "tip": {
    "en": "Report it at the station office (駅事務室) with the line, car and time — lost items usually return.",
    "ko": "역 사무실에 노선·칸·시간을 말하세요. 분실물은 대부분 돌아와요.",
    "es": "Avísalo en la oficina de la estación con línea, vagón y hora; casi siempre lo recuperan.",
    "zh": "到車站辦公室告知路線、車廂和時間，遺失物多半能找回。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-01",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "免税にはパスポートが必要ですか。",
   "kana": "めんぜいにはぱすぽーとがひつようですか。",
   "romaji": "menzei ni wa pasupooto ga hitsuyou desu ka",
   "t": {
    "en": "Do I need my passport for tax-free?",
    "ko": "면세 받으려면 여권이 필요한가요?",
    "es": "¿Hace falta el pasaporte para comprar sin impuestos?",
    "zh": "免稅需要護照嗎？"
   },
   "tip": {
    "en": "Yes — Japan's tax-free rule requires the physical passport of the visitor, not a copy or photo.",
    "ko": "네. 일본 면세는 여권 원본이 필요해요. 사본·사진은 안 돼요.",
    "es": "Sí: la ley japonesa exige el pasaporte físico del visitante, no copia ni foto.",
    "zh": "是的，日本免稅規定要旅客護照正本，影本或照片不行。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-shop-02",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "これは免税の対象ですか。",
   "kana": "これはめんぜいのたいしょうですか。",
   "romaji": "kore wa menzei no taishou desu ka",
   "t": {
    "en": "Is this eligible for tax-free?",
    "ko": "이거 면세 대상인가요?",
    "es": "¿Esto tiene derecho a desgravación?",
    "zh": "這個可以免稅嗎？"
   },
   "tip": {
    "en": "Consumables like cosmetics and snacks must total at least 5,000 yen; general goods also qualify.",
    "ko": "화장품·과자 같은 소모품은 5,000엔 이상이어야 해요. 일반품도 대상이에요.",
    "es": "Cosméticos y snacks (consumibles) deben sumar al menos 5.000 yenes; los bienes generales también cuentan.",
    "zh": "化妝品、零食等消耗品要合計 5,000 日圓以上，一般品也適用。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-shop-03",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "免税の金額はいくらからですか。",
   "kana": "めんぜいのきんがくはいくらからですか。",
   "romaji": "menzei no kingaku wa ikura kara desu ka",
   "t": {
    "en": "What is the minimum amount for tax-free?",
    "ko": "면세는 얼마부터 되나요?",
    "es": "¿A partir de qué importe es la exención?",
    "zh": "免稅要滿多少錢？"
   },
   "tip": {
    "en": "The threshold is 5,000 yen (pre-tax) per shop per day in the same tax-free store.",
    "ko": "같은 면세 가게에서 하루 5,000엔(세전) 이상이면 돼요.",
    "es": "El mínimo es 5.000 yenes (sin impuestos) por tienda y día.",
    "zh": "同一家免稅店當日消費滿 5,000 日圓（未稅）即可。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-04",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "免税の書類をなくしました。",
   "kana": "めんぜいのしょるいをなくしました。",
   "romaji": "menzei no shorui o nakushimashita",
   "t": {
    "en": "I lost my tax-free paperwork.",
    "ko": "면세 서류를 잃어버렸어요.",
    "es": "Perdí los documentos de la compra sin impuestos.",
    "zh": "我把免稅文件弄丟了。"
   },
   "tip": {
    "en": "Ask the shop where you bought it — they can sometimes reissue the purchase record.",
    "ko": "산 가게에 문의하세요. 구매 기록을 다시 발급해 줄 수 있어요.",
    "es": "Pregunta en la tienda donde compraste; a veces reemiten el registro.",
    "zh": "去購買的店家問問，有時可以重新開立購買紀錄。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-05",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "これは日本製ですか。",
   "kana": "これはにほんせいですか。",
   "romaji": "kore wa nihonsei desu ka",
   "t": {
    "en": "Is this made in Japan?",
    "ko": "이건 일본제인가요?",
    "es": "¿Esto es fabricado en Japón?",
    "zh": "這是日本製的嗎？"
   },
   "tip": {
    "en": "Souvenir hunters love this one — look for 「日本製」 on the label too.",
    "ko": "기념품 살 때 자주 쓰는 말이에요. 라벨의 「日本製」도 확인해 보세요.",
    "es": "Muy útil para souvenirs: busca «日本製» en la etiqueta.",
    "zh": "買伴手禮常用；標籤上的「日本製」也能確認。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-06",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "Mサイズはありますか。",
   "kana": "えむさいずはありますか。",
   "romaji": "emu saizu wa arimasu ka",
   "t": {
    "en": "Do you have this in M?",
    "ko": "M 사이즈 있나요?",
    "es": "¿Tienen talla M?",
    "zh": "有 M 尺寸嗎？"
   },
   "tip": {
    "en": "Japanese sizes run small — try one size up for jackets and shoes.",
    "ko": "일본 사이즈는 작은 편이에요. 재킷·신발은 한 사이즈 크게 입어 보세요.",
    "es": "Las tallas japonesas son pequeñas; prueba una talla más en chaquetas y zapatos.",
    "zh": "日本尺碼偏小，外套和鞋子建議拿大一號。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-07",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "Lサイズを試着してもいいですか。",
   "kana": "えるさいずをしちゃくしてもいいですか。",
   "romaji": "eru saizu o shichaku shite mo ii desu ka",
   "t": {
    "en": "May I try on the L size?",
    "ko": "L 사이즈 입어 봐도 될까요?",
    "es": "¿Puedo probarme la talla L?",
    "zh": "可以試穿 L 號嗎？"
   },
   "tip": {
    "en": "Take off your shoes in the fitting room if there's a mat; staff may hand you a face cover.",
    "ko": "피팅룸에 매트가 있으면 신발을 벗어요. 직원이 얼굴 가리개를 줄 수도 있어요.",
    "es": "Quítate los zapatos en el probador si hay alfombrilla; pueden darte una funda facial.",
    "zh": "試衣間有墊子的話要脫鞋，店員可能會給你面罩。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-08",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "これは縮みますか。",
   "kana": "これはちぢみますか。",
   "romaji": "kore wa chijimimasu ka",
   "t": {
    "en": "Will this shrink?",
    "ko": "이거 줄어드나요?",
    "es": "¿Esto encoge?",
    "zh": "這件會縮水嗎？"
   },
   "tip": {
    "en": "Cotton and wool can shrink in hot water — check the wash tag before buying.",
    "ko": "면·울은 뜨거운 물에서 줄 수 있어요. 세탁 표시를 확인하세요.",
    "es": "El algodón y la lana pueden encoger con agua caliente; mira la etiqueta.",
    "zh": "棉、羊毛遇熱水可能縮水，買前看一下洗標。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-09",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "洗濯機で洗えますか。",
   "kana": "せんたくきであらえますか。",
   "romaji": "sentakuki de araemasu ka",
   "t": {
    "en": "Is this machine-washable?",
    "ko": "세탁기로 빨아도 되나요?",
    "es": "¿Se puede lavar a máquina?",
    "zh": "可以用洗衣機洗嗎？"
   },
   "tip": {
    "en": "Look for the laundry symbols on the tag — a tub with a hand means hand-wash only.",
    "ko": "라벨의 세탁 기호를 보세요. 손 모양이 있으면 손세탁만 돼요.",
    "es": "Mira los símbolos de la etiqueta: una cubeta con mano significa solo a mano.",
    "zh": "看標籤上的洗滌符號，水盆加手就是只能手洗。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-10",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "これは何の素材ですか。",
   "kana": "これはなんのそざいですか。",
   "romaji": "kore wa nan no sozai desu ka",
   "t": {
    "en": "What material is this?",
    "ko": "이건 무슨 재질이에요?",
    "es": "¿De qué material es esto?",
    "zh": "這是什麼材質？"
   },
   "tip": {
    "en": "Material words: 綿 (cotton), 麻 (linen), 絹 (silk), 毛 (wool), 合成皮革 (faux leather).",
    "ko": "재질 단어: 綿(면), 麻(마), 絹(실크), 毛(울), 合成皮革(인조가죽).",
    "es": "Palabras: 綿 (algodón), 麻 (lino), 絹 (seda), 毛 (lana), 合成皮革 (cuero sintético).",
    "zh": "材質用語：綿（棉）、麻、絹（絲）、毛（羊毛）、合成皮革。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-11",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "プレゼント用に包んでもらえますか。",
   "kana": "ぷれぜんとようにつつんでもらえますか。",
   "romaji": "purezento-you ni tsutsunde moraemasu ka",
   "t": {
    "en": "Could you gift-wrap this?",
    "ko": "선물용으로 포장해 주시겠어요?",
    "es": "¿Puede envolverlo para regalo?",
    "zh": "可以幫我包成禮物嗎？"
   },
   "tip": {
    "en": "Many stores offer gift wrapping (包装) at the register — ask before paying.",
    "ko": "선물 포장을 해 주는 가게가 많아요. 계산 전에 물어보세요.",
    "es": "Muchas tiendas envuelven para regalo; pregúntalo antes de pagar.",
    "zh": "很多店家提供禮物包裝，結帳前先問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-12",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "壊れ物です。気をつけてください。",
   "kana": "こわれものです。きをつけてください。",
   "romaji": "kowaremono desu. ki o tsukete kudasai",
   "t": {
    "en": "It's fragile — please be careful.",
    "ko": "깨지는 물건이에요. 조심해 주세요.",
    "es": "Es frágil, tenga cuidado.",
    "zh": "這是易碎品，請小心。"
   },
   "tip": {
    "en": "Say it when packing ceramics or bottles so the cashier wraps them with extra paper.",
    "ko": "도자기·병을 살 때 말하면 종이를 더 감아 줘요.",
    "es": "Dilo al comprar cerámica o botellas para que lo envuelvan con más papel.",
    "zh": "買陶瓷或瓶子時說一句，店員會多包一層紙。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-13",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "海外に発送できますか。",
   "kana": "かいがいにはっそうできますか。",
   "romaji": "kaigai ni hassou dekimasu ka",
   "t": {
    "en": "Can you ship this overseas?",
    "ko": "해외로 배송되나요?",
    "es": "¿Pueden enviarlo al extranjero?",
    "zh": "可以寄到海外嗎？"
   },
   "tip": {
    "en": "Large stores like Loft and Don Quijote partner with overseas shipping services at the counter.",
    "ko": "Loft·돈키호테 같은 큰 매장은 카운터에서 해외 배송 서비스를 연결해 줘요.",
    "es": "Tiendas grandes como Loft o Don Quijote ofrecen envío internacional en caja.",
    "zh": "Loft、唐吉訶德等大店在櫃檯提供海外寄送服務。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-14",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "レジはどこですか。",
   "kana": "れじはどこですか。",
   "romaji": "reji wa doko desu ka",
   "t": {
    "en": "Where is the checkout?",
    "ko": "계산대는 어디예요?",
    "es": "¿Dónde está la caja?",
    "zh": "收銀台在哪裡？"
   },
   "tip": {
    "en": "In some stores you pay at a central counter; in drugstores the registers are near the entrance.",
    "ko": "가운데 계산대로 모으는 매장도 있어요. 드러그스토어는 입구 근처 계산대가 많아요.",
    "es": "En algunas tiendas se paga en una caja central; en droguerías suele estar junto a la entrada.",
    "zh": "有些店集中在中央櫃檯結帳，藥妝店收銀台多在入口附近。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-15",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "割引はありますか。",
   "kana": "わりびきはありますか。",
   "romaji": "waribiki wa arimasu ka",
   "t": {
    "en": "Are there any discounts?",
    "ko": "할인 있나요?",
    "es": "¿Tienen descuentos?",
    "zh": "有折扣嗎？"
   },
   "tip": {
    "en": "Souvenir shops rarely bargain, but look for 「セール」 or 「割引」 tags.",
    "ko": "기념품점은 흥정이 거의 없어요. 「セール」·「割引」 표시를 찾아보세요.",
    "es": "Los souvenirs casi no se regatean; busca etiquetas «セール» o «割引».",
    "zh": "伴手禮店多半不議價，找找「セール」或「割引」標示。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-16",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "ポイントカードは作れますか。",
   "kana": "ぽいんとかーどはつくれますか。",
   "romaji": "pointo kaado wa tsukuremasu ka",
   "t": {
    "en": "Can I sign up for a point card?",
    "ko": "포인트 카드 만들 수 있나요?",
    "es": "¿Puedo abrir una tarjeta de puntos?",
    "zh": "可以辦集點卡嗎？"
   },
   "tip": {
    "en": "Some cards need a Japanese address or phone number; ask before filling the form.",
    "ko": "일본 주소·전화번호가 필요한 카드도 있어요. 신청서 쓰기 전에 물어보세요.",
    "es": "Algunas piden dirección o teléfono japonés; pregunta antes de rellenar el formulario.",
    "zh": "有些集點卡需要日本地址或電話，填表前先問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-17",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "返品は何日以内ですか。",
   "kana": "へんぴんはなんにちいないですか。",
   "romaji": "henpin wa nannichi inai desu ka",
   "t": {
    "en": "Within how many days can I return this?",
    "ko": "반품은 며칠 이내인가요?",
    "es": "¿En cuántos días puedo devolverlo?",
    "zh": "幾天內可以退貨？"
   },
   "tip": {
    "en": "Many Japanese shops allow returns within 7–14 days with the receipt and original packaging.",
    "ko": "영수증과 원래 포장이 있으면 7~14일 이내 반품을 받아 주는 곳이 많아요.",
    "es": "Muchas tiendas aceptan devoluciones en 7–14 días con recibo y embalaje original.",
    "zh": "很多日本店家在 7～14 天內憑收據和原包裝可退貨。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-18",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "レシートがないと返品できませんか。",
   "kana": "れしーとがないとへんぴんできませんか。",
   "romaji": "reshiito ga nai to henpin dekimasen ka",
   "t": {
    "en": "Can't I return this without a receipt?",
    "ko": "영수증 없으면 반품 못 하나요?",
    "es": "¿No se puede devolver sin recibo?",
    "zh": "沒有收據就不能退貨嗎？"
   },
   "tip": {
    "en": "Most stores require the receipt, but a card statement sometimes works — ask politely.",
    "ko": "대부분 영수증이 필요해요. 카드 내역으로 되는지 정중히 물어보세요.",
    "es": "Casi siempre piden el recibo, pero a veces sirve el extracto de la tarjeta; pregunta con amabilidad.",
    "zh": "多數店家要收據，有時信用卡明細也可以，禮貌問問看。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-19",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "試着室はどこですか。",
   "kana": "しちゃくしつはどこですか。",
   "romaji": "shichakushitsu wa doko desu ka",
   "t": {
    "en": "Where is the fitting room?",
    "ko": "피팅룸은 어디예요?",
    "es": "¿Dónde está el probador?",
    "zh": "試衣間在哪裡？"
   },
   "tip": {
    "en": "Fitting rooms are often marked 試着室; some shops limit how many items you can take in.",
    "ko": "피팅룸은 「試着室」라고 써 있어요. 한 번에 가져갈 수 있는 옷 수를 제한하기도 해요.",
    "es": "Suelen estar marcados como 試着室; algunas tiendas limitan cuántas prendas puedes llevar.",
    "zh": "試衣間常寫著「試着室」，有些店限制一次帶進去的件數。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-shop-20",
   "cat": "shop",
   "packId": "pack2-120",
   "jp": "箱をもらえますか。",
   "kana": "はこをもらえますか。",
   "romaji": "hako o moraemasu ka",
   "t": {
    "en": "Could I have a box for this?",
    "ko": "상자 하나 주시겠어요?",
    "es": "¿Me da una caja?",
    "zh": "可以給我一個盒子嗎？"
   },
   "tip": {
    "en": "Ask for a box when buying a gift or fragile item so it survives the trip home.",
    "ko": "선물·깨지는 물건을 살 때 상자를 달라고 하면 귀국길에 안전해요.",
    "es": "Pide una caja al comprar un regalo o algo frágil para que sobreviva el viaje.",
    "zh": "買禮物或易碎品時可以要個盒子，帶回家比較安全。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-01",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "チェックイン前に荷物を預けてもいいですか。",
   "kana": "ちぇっくいんまえににもつをあずけてもいいですか。",
   "romaji": "chekku-in mae ni nimotsu o azukete mo ii desu ka",
   "t": {
    "en": "May I leave my luggage before check-in?",
    "ko": "체크인 전에 짐을 맡겨도 될까요?",
    "es": "¿Puedo dejar mi equipaje antes del check-in?",
    "zh": "入住前可以先寄放行李嗎？"
   },
   "tip": {
    "en": "Almost every hotel holds your bags at no charge before check-in — just ask at the front desk.",
    "ko": "거의 모든 호텔이 체크인 전에 짐을 보관해 줘요. 프런트에 말하면 돼요.",
    "es": "Casi todos los hoteles guardan el equipaje sin coste antes del check-in; pídelo en recepción.",
    "zh": "幾乎所有飯店入住前都可寄放行李，跟櫃檯說一聲就好。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-hotel-02",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "チェックアウト後に荷物を預かってもらえますか。",
   "kana": "ちぇっくあうとごににもつをあずかってもらえますか。",
   "romaji": "chekku-auto go ni nimotsu o azukatte moraemasu ka",
   "t": {
    "en": "Could you keep my luggage after check-out?",
    "ko": "체크아웃 후에 짐을 맡아 주실 수 있나요?",
    "es": "¿Podrían guardar mi equipaje después del check-out?",
    "zh": "退房後可以寄放行李嗎？"
   },
   "tip": {
    "en": "Most hotels hold bags until the evening after check-out — great for a last shopping day.",
    "ko": "체크아웃 후 저녁까지 짐을 맡아 주는 호텔이 많아요. 마지막 쇼핑 날에 좋아요.",
    "es": "Muchos guardan el equipaje hasta la tarde tras el check-out; ideal para el último día de compras.",
    "zh": "很多飯店退房後可寄放到傍晚，最後一天購物很方便。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-hotel-03",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "大浴場は何時までですか。",
   "kana": "だいよくじょうはなんじまでですか。",
   "romaji": "daiyokujou wa nanji made desu ka",
   "t": {
    "en": "Until what time is the public bath open?",
    "ko": "대욕장은 몇 시까지예요?",
    "es": "¿Hasta qué hora está abierto el baño público?",
    "zh": "大浴場開到幾點？"
   },
   "tip": {
    "en": "Onsen and hotel baths usually close around 23:00–24:00 and reopen early morning.",
    "ko": "호텔 대욕장·온천은 보통 23~24시에 닫고 이른 아침에 다시 열어요.",
    "es": "Los baños de hotel suelen cerrar sobre las 23:00–24:00 y abrir temprano.",
    "zh": "飯店大浴場、溫泉通常 23～24 點關，清晨再開。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-04",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "部屋に金庫はありますか。",
   "kana": "へやにきんこはありますか。",
   "romaji": "heya ni kinko wa arimasu ka",
   "t": {
    "en": "Is there a safe in the room?",
    "ko": "객실에 금고 있나요?",
    "es": "¿Hay caja fuerte en la habitación?",
    "zh": "房間裡有保險箱嗎？"
   },
   "tip": {
    "en": "Business hotels often have a small safe in the closet for passports and cash.",
    "ko": "비즈니스 호텔은 옷장 안에 여권·현금용 작은 금고가 있는 경우가 많아요.",
    "es": "Los hoteles de negocios suelen tener una caja pequeña en el armario para pasaporte y efectivo.",
    "zh": "商務旅館的衣櫃裡常有小保險箱，可放護照和現金。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-05",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "毛布をもう一枚ください。",
   "kana": "もうふをもういちまいください。",
   "romaji": "moufu o mou ichimai kudasai",
   "t": {
    "en": "One more blanket, please.",
    "ko": "담요 한 장 더 주세요.",
    "es": "Una manta más, por favor.",
    "zh": "請再給我一條毯子。"
   },
   "tip": {
    "en": "Blankets are counted with 一枚 (ichimai); towels use 枚 too.",
    "ko": "담요는 「一枚」로 세요. 수건도 「枚」를 써요.",
    "es": "Las mantas se cuentan con 一枚 (ichimai), igual que las toallas.",
    "zh": "毯子用「一枚」數，毛巾也是。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-06",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "枕を替えてもらえますか。",
   "kana": "まくらをかえてもらえますか。",
   "romaji": "makura o kaete moraemasu ka",
   "t": {
    "en": "Could I get a different pillow?",
    "ko": "베개를 바꿔 주시겠어요?",
    "es": "¿Pueden cambiarme la almohada?",
    "zh": "可以幫我換個枕頭嗎？"
   },
   "tip": {
    "en": "Some hotels offer a pillow menu with soft, firm or low pillows — ask at the desk.",
    "ko": "베개 종류를 고를 수 있는 호텔도 있어요. 프런트에 물어보세요.",
    "es": "Algunos hoteles tienen menú de almohadas (blanda, firme, baja); pregunta en recepción.",
    "zh": "有些飯店有枕頭可選（軟、硬、低），問櫃檯就知。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-07",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "隣の部屋がうるさいです。",
   "kana": "となりのへやがうるさいです。",
   "romaji": "tonari no heya ga urusai desu",
   "t": {
    "en": "The room next door is noisy.",
    "ko": "옆방이 시끄러워요.",
    "es": "La habitación de al lado hace ruido.",
    "zh": "隔壁房間很吵。"
   },
   "tip": {
    "en": "Call the front desk and ask for help rather than knocking on the neighbour's door.",
    "ko": "옆방 문을 두드리기보다 프런트에 전화해 도움을 요청하세요.",
    "es": "Llama a recepción pidiendo ayuda en vez de tocar la puerta del vecino.",
    "zh": "打給櫃檯請他們處理，比敲隔壁的門好。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-08",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "連泊です。掃除はお願いできますか。",
   "kana": "れんぱくです。そうじはおねがいできますか。",
   "romaji": "renpaku desu. souji wa onegai dekimasu ka",
   "t": {
    "en": "I'm staying several nights — could you clean the room?",
    "ko": "연박이에요. 청소 부탁드릴 수 있나요?",
    "es": "Me quedo varias noches, ¿pueden limpiar la habitación?",
    "zh": "我連住好幾晚，可以打掃房間嗎？"
   },
   "tip": {
    "en": "Many hotels skip cleaning on certain days; ask the front desk to be sure.",
    "ko": "호텔 중엔 특정 날에 청소를 건너뛰기도 해요. 프런트에 확인하세요.",
    "es": "Algunos hoteles no limpian ciertos días; confírmalo en recepción.",
    "zh": "有些飯店特定日子不打掃，跟櫃檯確認一下。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-09",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "レイトチェックアウトはいくらですか。",
   "kana": "れいとちぇっくあうとはいくらですか。",
   "romaji": "reito chekku-auto wa ikura desu ka",
   "t": {
    "en": "How much is late check-out?",
    "ko": "레이트 체크아웃은 얼마예요?",
    "es": "¿Cuánto cuesta el late check-out?",
    "zh": "延遲退房要多少錢？"
   },
   "tip": {
    "en": "Late check-out usually costs 1,000–3,000 yen per hour or 10–30% of the nightly rate.",
    "ko": "레이트 체크아웃은 보통 한 시간에 1,000~3,000엔이거나 1박 요금의 10~30%예요.",
    "es": "Suele costar 1.000–3.000 yenes por hora o un 10–30 % de la tarifa.",
    "zh": "延遲退房通常每小時 1,000～3,000 日圓，或房價的 10～30%。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-10",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "朝食はビュッフェですか。",
   "kana": "ちょうしょくはびゅっふぇですか。",
   "romaji": "choushoku wa byuffe desu ka",
   "t": {
    "en": "Is breakfast a buffet?",
    "ko": "조식은 뷔페인가요?",
    "es": "¿El desayuno es bufé?",
    "zh": "早餐是自助式嗎？"
   },
   "tip": {
    "en": "Hotel breakfast on your ticket may be a set meal instead — ask before you go down.",
    "ko": "조식권이 뷔페가 아니라 정식일 수도 있어요. 내려가기 전에 물어보세요.",
    "es": "El desayuno puede ser menú fijo en vez de bufé; pregunta antes de bajar.",
    "zh": "早餐可能是套餐不是自助，下去前先問。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-11",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "何時までにチェックインすればいいですか。",
   "kana": "なんじまでにちぇっくいんすればいいですか。",
   "romaji": "nanji made ni chekku-in sureba ii desu ka",
   "t": {
    "en": "By what time do I need to check in?",
    "ko": "몇 시까지 체크인하면 되나요?",
    "es": "¿Hasta qué hora tengo que hacer el check-in?",
    "zh": "最晚幾點前要入住？"
   },
   "tip": {
    "en": "If you'll arrive late, call or message the hotel so they don't cancel your room.",
    "ko": "늦게 도착하면 호텔에 미리 연락해 예약이 취소되지 않게 하세요.",
    "es": "Si llegas tarde, avisa al hotel para que no cancelen tu reserva.",
    "zh": "會晚到的話先通知飯店，免得訂房被取消。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-12",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "カードキーが部屋に置いたままです。",
   "kana": "かーどきーがへやにおいたままです。",
   "romaji": "kaado kii ga heya ni oita mama desu",
   "t": {
    "en": "I left my key card inside the room.",
    "ko": "카드키를 방 안에 두고 나왔어요.",
    "es": "Dejé la tarjeta llave dentro de la habitación.",
    "zh": "我把房卡忘在房間裡了。"
   },
   "tip": {
    "en": "The front desk can make a new key card after checking your ID.",
    "ko": "프런트에서 신분 확인 후 새 카드키를 다시 발급해 줘요.",
    "es": "Recepción puede hacerte una tarjeta nueva tras comprobar tu identidad.",
    "zh": "櫃檯確認身分後會補發新的房卡。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-13",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "カードキーが使えません。",
   "kana": "かーどきーがつかえません。",
   "romaji": "kaado kii ga tsukaemasen",
   "t": {
    "en": "My key card isn't working.",
    "ko": "카드키가 안 열려요.",
    "es": "Mi tarjeta llave no funciona.",
    "zh": "房卡打不開。"
   },
   "tip": {
    "en": "Card keys lose their code next to phones — keep them apart.",
    "ko": "카드키는 휴대폰 옆에 두면 자기가 풀려요. 떨어뜨려 두세요.",
    "es": "Las tarjetas llave se desmagnetizan junto al móvil; mantenlas separadas.",
    "zh": "房卡放在手機旁容易消磁，要分開放。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-14",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "お湯の出し方が分かりません。",
   "kana": "おゆのだしかたがわかりません。",
   "romaji": "oyu no dashikata ga wakarimasen",
   "t": {
    "en": "I can't figure out how to make the hot water run.",
    "ko": "온수 나오는 방법을 모르겠어요.",
    "es": "No sé cómo hacer salir el agua caliente.",
    "zh": "我不知道怎麼開熱水。"
   },
   "tip": {
    "en": "Japanese showers often turn on with a push button, not the tap — check the wall panel.",
    "ko": "일본 샤워는 수도꼭지가 아니라 벽의 버튼으로 켜는 경우가 많아요.",
    "es": "En Japón la ducha suele encenderse con un botón en la pared, no con el grifo.",
    "zh": "日本淋浴常是按牆上按鈕才出熱水，不是轉水龍頭。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-15",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "洗濯機はどこにありますか。",
   "kana": "せんたくきはどこにありますか。",
   "romaji": "sentakuki wa doko ni arimasu ka",
   "t": {
    "en": "Where is the washing machine?",
    "ko": "세탁기는 어디에 있나요?",
    "es": "¿Dónde está la lavadora?",
    "zh": "洗衣機在哪裡？"
   },
   "tip": {
    "en": "Coin laundries in hotels often need a 100-yen coin and accept no change.",
    "ko": "호텔 빨래방은 100엔 동전이 필요하고 거스름돈이 안 나와요.",
    "es": "Las lavanderías de hotel suelen necesitar monedas de 100 yenes y no dan cambio.",
    "zh": "飯店洗衣機常要 100 日圓硬幣，而且不找零。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-16",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "近くに温泉はありますか。",
   "kana": "ちかくにおんせんはありますか。",
   "romaji": "chikaku ni onsen wa arimasu ka",
   "t": {
    "en": "Is there a hot spring nearby?",
    "ko": "근처에 온천 있나요?",
    "es": "¿Hay un onsen cerca?",
    "zh": "附近有溫泉嗎？"
   },
   "tip": {
    "en": "Ask the front desk for a day-use onsen (日帰り温泉) map if you don't want to stay overnight.",
    "ko": "숙박 없이 당일 이용 가능한 온천(日帰り温泉) 안내도를 프런트에 부탁해 보세요.",
    "es": "Pide en recepción un mapa de onsen de día (日帰り温泉).",
    "zh": "不想過夜的話，可向櫃檯要當日來回溫泉（日帰り温泉）的地圖。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-17",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "荷物を空港に送りたいです。",
   "kana": "にもつをくうこうにおくりたいです。",
   "romaji": "nimotsu o kuukou ni okuritai desu",
   "t": {
    "en": "I'd like to send my luggage to the airport.",
    "ko": "짐을 공항으로 보내고 싶어요.",
    "es": "Quiero enviar mi equipaje al aeropuerto.",
    "zh": "我想把行李寄到機場。"
   },
   "tip": {
    "en": "Hotels can arrange same-day airport delivery with Yamato; drop it off by morning.",
    "ko": "호텔에서 야마토 택배로 당일 공항 배송을 잡아 줘요. 오전에 맡기세요.",
    "es": "El hotel puede enviar el equipaje al aeropuerto el mismo día con Yamato; entrégalo por la mañana.",
    "zh": "飯店可安排黑貓宅急便當天送到機場，早上前交寄。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-18",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "タクシーを予約してもらえますか。",
   "kana": "たくしーをよやくしてもらえますか。",
   "romaji": "takushii o yoyaku shite moraemasu ka",
   "t": {
    "en": "Could you reserve a taxi for me?",
    "ko": "택시 좀 예약해 주시겠어요?",
    "es": "¿Podrían reservarme un taxi?",
    "zh": "可以幫我叫計程車嗎？"
   },
   "tip": {
    "en": "Reserving a taxi the night before is best for early flights or famous spots.",
    "ko": "이른 비행기나 인기 명소는 전날 밤에 미리 예약하는 게 좋아요.",
    "es": "Reserva el taxi la noche anterior para vuelos tempranos o sitios populares.",
    "zh": "要趕早班機或去熱門景點，最好前一晚就預約。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-19",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "フロントは何階ですか。",
   "kana": "ふろんとはなんがいですか。",
   "romaji": "furonto wa nangai desu ka",
   "t": {
    "en": "Which floor is the front desk on?",
    "ko": "프런트는 몇 층이에요?",
    "es": "¿En qué planta está la recepción?",
    "zh": "櫃檯在幾樓？"
   },
   "tip": {
    "en": "In capsule hotels and city hotels the front desk is often on the top floor or 2F.",
    "ko": "캡슐호텔·시티호텔은 프런트가 꼭대기층이나 2층에 있는 경우가 많아요.",
    "es": "En cápsulas y hoteles urbanos la recepción suele estar en el último piso o en la 2.ª planta.",
    "zh": "膠囊旅館和都市飯店的櫃檯常在頂樓或 2 樓。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-hotel-20",
   "cat": "hotel",
   "packId": "pack2-120",
   "jp": "チェックアウトの領収書をください。",
   "kana": "ちぇっくあうとのりょうしゅうしょをください。",
   "romaji": "chekku-auto no ryoushuusho o kudasai",
   "t": {
    "en": "A receipt for the stay, please.",
    "ko": "숙박 영수증 주세요.",
    "es": "Un recibo de la estancia, por favor.",
    "zh": "請給我住宿收據。"
   },
   "tip": {
    "en": "Ask for 「領収書」 at check-out when the bill is paid by card or cash for expense records.",
    "ko": "체크아웃할 때 경비 처리를 위해 「領収書」를 따로 달라고 하세요.",
    "es": "Pide «領収書» al hacer el check-out, con tarjeta o efectivo, para gastos.",
    "zh": "退房時索取「領収書」，信用卡或現金付款都可作報帳用。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-01",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "近くに薬局はありますか。",
   "kana": "ちかくにやっきょくはありますか。",
   "romaji": "chikaku ni yakkyoku wa arimasu ka",
   "t": {
    "en": "Is there a pharmacy nearby?",
    "ko": "근처에 약국 있나요?",
    "es": "¿Hay una farmacia cerca?",
    "zh": "附近有藥局嗎？"
   },
   "tip": {
    "en": "Look for the green-and-white くすり sign; big drugstores also have English-speaking staff.",
    "ko": "초록·흰색 「くすり」 간판을 찾으세요. 큰 드러그스토어에는 영어 가능 직원도 있어요.",
    "es": "Busca el cartel くすり verde y blanco; las droguerías grandes suelen tener personal que habla inglés.",
    "zh": "找綠白色的「くすり」招牌，大藥妝店常有會說英文的店員。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-emg-02",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "風邪薬を買いたいです。",
   "kana": "かぜぐすりをかいたいです。",
   "romaji": "kazegusuri o kaitai desu",
   "t": {
    "en": "I'd like to buy cold medicine.",
    "ko": "감기약을 사고 싶어요.",
    "es": "Quiero comprar medicamento para el resfriado.",
    "zh": "我想買感冒藥。"
   },
   "tip": {
    "en": "Show your symptoms at the counter — staff will pick the right medicine for you.",
    "ko": "증상을 말하면 약사가 맞는 약을 골라 줘요.",
    "es": "Explica los síntomas en el mostrador y te elegirán el medicamento adecuado.",
    "zh": "在櫃檯說明症狀，店員會幫你挑適合的藥。"
   },
   "tier": "sample"
  },
  {
   "id": "sv2-emg-03",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "この薬は1日何回飲みますか。",
   "kana": "このくすりはいちにちなんかいのみますか。",
   "romaji": "kono kusuri wa ichinichi nankai nomimasu ka",
   "t": {
    "en": "How many times a day do I take this medicine?",
    "ko": "이 약은 하루에 몇 번 먹나요?",
    "es": "¿Cuántas veces al día se toma este medicamento?",
    "zh": "這個藥一天吃幾次？"
   },
   "tip": {
    "en": "Check the dosage with this line — 「食後」 means after meals and 「寝る前」 means before bed.",
    "ko": "복용법을 꼭 확인하세요. 「食後」는 식후, 「寝る前」은 자기 전이에요.",
    "es": "Confirma la pauta: «食後» es después de comer y «寝る前» antes de dormir.",
    "zh": "順便確認吃法：「食後」是飯後，「寝る前」是睡前。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-04",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "頭が痛いです。",
   "kana": "あたまがいたいです。",
   "romaji": "atama ga itai desu",
   "t": {
    "en": "I have a headache.",
    "ko": "머리가 아파요.",
    "es": "Me duele la cabeza.",
    "zh": "我頭痛。"
   },
   "tip": {
    "en": "Say the body part + 「が痛いです」 for any pain: おなか, のど, 歯.",
    "ko": "아픈 부위 + 「が痛いです」로 말해요. おなか(배), のど(목), 歯(이).",
    "es": "Di la parte del cuerpo + «が痛いです»: おなか (estómago), のど (garganta), 歯 (diente).",
    "zh": "身體部位＋「が痛いです」：おなか（肚子）、のど（喉嚨）、歯（牙齒）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-05",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "おなかが痛いです。",
   "kana": "おなかがいたいです。",
   "romaji": "onaka ga itai desu",
   "t": {
    "en": "I have a stomachache.",
    "ko": "배가 아파요.",
    "es": "Me duele el estómago.",
    "zh": "我肚子痛。"
   },
   "tip": {
    "en": "If the pain is severe or lasts, ask 「救急外来はどこですか」 (where is the emergency clinic).",
    "ko": "통증이 심하거나 계속되면 「救急外来はどこですか」(응급진료는 어디예요)라고 물어보세요.",
    "es": "Si el dolor es fuerte o dura, pregunta «救急外来はどこですか» (¿dónde está urgencias?).",
    "zh": "痛得很厲害或持續時，問「救急外来はどこですか」（急診在哪裡）。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-06",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "熱があります。",
   "kana": "ねつがあります。",
   "romaji": "netsu ga arimasu",
   "t": {
    "en": "I have a fever.",
    "ko": "열이 나요.",
    "es": "Tengo fiebre.",
    "zh": "我發燒了。"
   },
   "tip": {
    "en": "Tell the clinic your fever temperature if you know it: 「38度あります」.",
    "ko": "체온을 안다면 「38度あります」처럼 온도를 덧붙이세요.",
    "es": "Añade la temperatura si la sabes: «38度あります» (tengo 38 grados).",
    "zh": "知道體溫的話可加上「38度あります」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-07",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "ここが痛いです。",
   "kana": "ここがいたいです。",
   "romaji": "koko ga itai desu",
   "t": {
    "en": "It hurts right here.",
    "ko": "여기가 아파요.",
    "es": "Me duele aquí.",
    "zh": "這裡痛。"
   },
   "tip": {
    "en": "Point at the spot — doctors appreciate it when you can show exactly where.",
    "ko": "손으로 가리키며 말하세요. 의사가 정확히 알기 쉬워요.",
    "es": "Señala con el dedo; al médico le ayuda ver el punto exacto.",
    "zh": "用手指著說，醫生比較容易判斷。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-08",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "予約なしでも診てもらえますか。",
   "kana": "よやくなしでもみてもらえますか。",
   "romaji": "yoyaku nashi demo mite moraemasu ka",
   "t": {
    "en": "Can I see a doctor without an appointment?",
    "ko": "예약 없이 진료받을 수 있나요?",
    "es": "¿Puedo que me vean sin cita?",
    "zh": "沒有預約也可以看診嗎？"
   },
   "tip": {
    "en": "Walk-in clinics (クリニック) often accept patients; bring your passport and insurance card.",
    "ko": "동네 클리닉은 예약 없이 받는 곳이 많아요. 여권·보험증을 챙기세요.",
    "es": "Clínicas pequeñas (クリニック) suelen aceptar sin cita; lleva pasaporte y tarjeta de seguro.",
    "zh": "小診所（クリニック）常接受無預約，帶護照和保險卡。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-09",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "この近くにクリニックはありますか。",
   "kana": "このちかくにくりにっくはありますか。",
   "romaji": "kono chikaku ni kurinikku wa arimasu ka",
   "t": {
    "en": "Is there a clinic nearby?",
    "ko": "이 근처에 클리닉 있나요?",
    "es": "¿Hay una clínica cerca?",
    "zh": "這附近有診所嗎？"
   },
   "tip": {
    "en": "Ask hotel staff — they know the nearest clinic that accepts foreign nationals.",
    "ko": "호텔 직원에게 물어보세요. 외국인을 받는 가까운 클리닉을 알아요.",
    "es": "Pregunta en el hotel: conocen la clínica más cercana que atiende a extranjeros.",
    "zh": "問飯店人員，他們知道最近、會接外國人的診所。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-10",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "海外旅行保険に入っています。",
   "kana": "かいがいりょこうほけんにはいっています。",
   "romaji": "kaigai ryokou hoken ni haitte imasu",
   "t": {
    "en": "I have travel insurance.",
    "ko": "해외여행보험에 가입했어요.",
    "es": "Tengo seguro de viaje.",
    "zh": "我有海外旅遊保險。"
   },
   "tip": {
    "en": "Keep the insurance hotline and policy number on your phone for clinics.",
    "ko": "보험사 핫라인과 증권 번호를 휴대폰에 저장해 두세요.",
    "es": "Guarda en el móvil la línea de tu seguro y el número de póliza.",
    "zh": "把保險專線和保單號碼存進手機。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-11",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "どういたしまして。",
   "kana": "どういたしまして。",
   "romaji": "dou itashimashite",
   "t": {
    "en": "You're welcome.",
    "ko": "천만에요.",
    "es": "De nada.",
    "zh": "不客氣。"
   },
   "tip": {
    "en": "A formal reply to thanks; in daily life 「いえいえ」 is a softer, casual choice.",
    "ko": "감사 인사에 대한 정중한 답이에요. 일상에선 「いえいえ」가 더 가벼워요.",
    "es": "Respuesta formal a un gracias; en el día a día, «いえいえ» suena más natural.",
    "zh": "正式回應感謝；日常說「いえいえ」更輕鬆。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-12",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "おかげさまで元気です。",
   "kana": "おかげさまでげんきです。",
   "romaji": "okagesama de genki desu",
   "t": {
    "en": "I'm doing well, thank you.",
    "ko": "덕분에 잘 지내요.",
    "es": "Estoy bien, gracias a usted.",
    "zh": "託您的福，我很好。"
   },
   "tip": {
    "en": "「おかげさまで」 adds warmth when someone asks how you or your family are.",
    "ko": "안부를 묻는 말에 「おかげさまで」를 붙이면 따뜻하게 들려요.",
    "es": "Añadir «おかげさまで» suena cálido cuando te preguntan cómo estás.",
    "zh": "別人問候時加上「おかげさまで」會顯得更親切。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-13",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "それはいいですね。",
   "kana": "それはいいですね。",
   "romaji": "sore wa ii desu ne",
   "t": {
    "en": "That's great!",
    "ko": "그거 좋네요.",
    "es": "¡Qué bien!",
    "zh": "那真不錯。"
   },
   "tip": {
    "en": "A natural reply to good news — similar to 「よかったですね」.",
    "ko": "좋은 소식에 반응하는 자연스러운 말이에요. 「よかったですね」와 비슷해요.",
    "es": "Respuesta natural a buenas noticias, parecida a «よかったですね».",
    "zh": "對好消息的自然的回應，近似「よかったですね」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-14",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "お上手ですね。",
   "kana": "おじょうずですね。",
   "romaji": "ojouzu desu ne",
   "t": {
    "en": "You're really good at that!",
    "ko": "잘하시네요!",
    "es": "¡Qué bien lo haces!",
    "zh": "您真厲害！"
   },
   "tip": {
    "en": "A safe compliment for cooking, Japanese or music — 「上手」 means skilful.",
    "ko": "요리·일본어·음악 실력을 칭찬할 때 안전하게 쓸 수 있는 말이에요.",
    "es": "Cumplido seguro para cocina, japonés o música; «上手» es hábil.",
    "zh": "稱讚廚藝、日文或音樂都很安全，「上手」就是擅長。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-15",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "おしゃれですね。",
   "kana": "おしゃれですね。",
   "romaji": "oshare desu ne",
   "t": {
    "en": "What a stylish look!",
    "ko": "멋지시네요!",
    "es": "¡Qué estiloso/a!",
    "zh": "真時髦！"
   },
   "tip": {
    "en": "Complimenting clothes or hair with 「おしゃれ」 is friendly and never rude.",
    "ko": "옷·머리 스타일을 「おしゃれ」로 칭찬하면 친근하고 실례가 안 돼요.",
    "es": "Elogiar ropa o peinado con «おしゃれ» es amable y nunca descortés.",
    "zh": "用「おしゃれ」稱讚穿搭或髮型，親切又不得罪人。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-16",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "素敵ですね。",
   "kana": "すてきですね。",
   "romaji": "suteki desu ne",
   "t": {
    "en": "How lovely!",
    "ko": "멋지네요!",
    "es": "¡Qué bonito!",
    "zh": "真棒！"
   },
   "tip": {
    "en": "「素敵」 works for views, gifts and people — a warm all-purpose compliment.",
    "ko": "「素敵」는 풍경·선물·사람 모두에 쓸 수 있는 따뜻한 칭찬이에요.",
    "es": "«素敵» sirve para paisajes, regalos y personas: un elogio cálido y versátil.",
    "zh": "「素敵」可用在風景、禮物、人，是萬用的溫暖讚美。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-17",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "遠慮しておきます。",
   "kana": "えんりょしておきます。",
   "romaji": "enryo shite okimasu",
   "t": {
    "en": "I'll pass, thanks.",
    "ko": "사양할게요.",
    "es": "Mejor no, gracias.",
    "zh": "我先不要了，謝謝。"
   },
   "tip": {
    "en": "A polite refusal — softer than a flat 「いりません」.",
    "ko": "정중한 거절 표현이에요. 「いりません」보다 부드러워요.",
    "es": "Un rechazo cortés, más suave que un «いりません» seco.",
    "zh": "禮貌拒絕，比直接說「いりません」柔和。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-18",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "大丈夫です、結構です。",
   "kana": "だいじょうぶです、けっこうです。",
   "romaji": "daijoubu desu, kekkou desu",
   "t": {
    "en": "I'm fine, thank you.",
    "ko": "괜찮아요, 사양할게요.",
    "es": "Estoy bien, gracias.",
    "zh": "不用了，謝謝。"
   },
   "tip": {
    "en": "「結構です」 politely means 'no thank you' when a clerk offers you something.",
    "ko": "점원이 뭔가 권할 때 「結構です」는 정중한 '괜찮아요'예요.",
    "es": "Cuando un dependiente te ofrece algo, «結構です» es un 'no, gracias' cortés.",
    "zh": "店員推銷時，「結構です」就是禮貌的「不用了，謝謝」。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-19",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "また連絡します。",
   "kana": "またれんらくします。",
   "romaji": "mata renraku shimasu",
   "t": {
    "en": "I'll get in touch again.",
    "ko": "다시 연락할게요.",
    "es": "Me pondré en contacto de nuevo.",
    "zh": "我會再聯絡。"
   },
   "tip": {
    "en": "A handy closing when you don't want to fix a date right now.",
    "ko": "날짜를 바로 정하기 부담스러울 때 쓰기 좋은 마무리 말이에요.",
    "es": "Buen cierre cuando no quieres fijar fecha todavía.",
    "zh": "還不想敲定日期時，這句很好收尾。"
   },
   "tier": "pro"
  },
  {
   "id": "sv2-emg-20",
   "cat": "emg",
   "packId": "pack2-120",
   "jp": "お世話になりました。",
   "kana": "おせわになりました。",
   "romaji": "osewa ni narimashita",
   "t": {
    "en": "Thank you for everything.",
    "ko": "신세 많이 졌습니다.",
    "es": "Muchas gracias por todo.",
    "zh": "承蒙照顧了。"
   },
   "tip": {
    "en": "Say it when leaving a hotel, homestay or workplace — warmer than a simple goodbye.",
    "ko": "호텔·홈스테이·회사를 떠날 때 쓰는 인사예요. 단순 작별보다 따뜻해요.",
    "es": "Se dice al dejar un hotel, familia anfitriona o trabajo; más cálido que un adiós.",
    "zh": "離開飯店、寄宿家庭或公司時說，比單純道別更溫暖。"
   },
   "tier": "pro"
  }
 ]
});
