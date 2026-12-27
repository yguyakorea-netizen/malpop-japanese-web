/* MalPop Japanese v1.1 — app logic
   Pure vanilla JS. No external requests, no CDN.
   Data files: data-kana.js · data-survival.js · data-survival-pack2.js · data-patterns.js · data-dialects.js · data-anime.js
   TTS: Web Speech API (ja-JP) with a safe silent fallback. */
(function () {
  'use strict';

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_jp_lang_v1', phon: 'malpop_jp_phon_v1', pro: 'malpop_jp_pro_v1',
    streak: 'malpop_jp_streak_v1', saved: 'malpop_jp_saved_v1', quiz: 'malpop_jp_quiz_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'es', 'zh'];
  var state = {
    lang: 'en', tab: 'kana', phon: true,
    kanaFilter: 'all', kanaSel: 'hira-01',
    survCat: 'all', survQuery: '', survPage: 1,
    patLevel: 'all', patQuery: '', patPage: 1,
    dialRegion: 'all', dialOpen: null,
    saved: {},
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var PAT_PAGE = 10;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n (4 learner UI languages) ═══════════════ */
  var I18N = {
    en: {
      wpText: 'japanese.malpop.com · v1.1',
      langAria: 'Learner language',
      streakOne: '🔥 Day 1 streak', streakMany: '🔥 {n}-day streak',
      heroTitle: 'Speak real Japanese,<br>one pop at a time.',
      heroSub: '{kana} kana · {surv} survival · {pat} patterns · {dial} dialects · {anime} anime vs real',
      phonTitle: 'Romaji', phonSample: '“sumimasen” style',
      tabKana: '🔤 Kana', tabPatterns: '🧩 Patterns ({pat})', tabSurvival: '🧳 Survival ({surv})', tabDialects: '🐙 Dialects ({dial})', tabAnime: '🎬 Anime vs Real ({anime})', tabQuiz: '🎮 Quiz · 5 LV',
      tabAria: 'Modes',
      kanaTitle: 'Kana Chart — {kana} characters', kanaSub: 'Tap any character to hear it. 46 basic Hiragana + 46 basic Katakana, with a sample word and a pronunciation tip.',
      kanaPillAll: 'All · {kana}', kanaPillHira: 'Hiragana · {hira}', kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana', kanaScriptKata: 'Katakana',
      kanaSound: 'Sound', kanaSample: 'Sample word', kanaTip: 'Pronunciation tip',
      kanaListen: 'Listen', kanaSlow: 'Slow 0.8x', kanaWord: 'Hear word',
      kanaFoot: 'Tip: learn the 5 vowels あ い う え お (a·i·u·e·o) first — every other row is just a consonant + one of those vowels.',
      survTitle: 'Travel Survival — {surv} phrases', survSub: '6 real-life situations · {surv} phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.',
      survAll: 'All · {n}', survSaved: '⭐ Saved · {n}', survSearch: 'Search Japanese, romaji or English…', survClear: 'Clear search',
      survCount: '{n} phrases', survCountOne: '1 phrase',
      metaHint: '{s} SAMPLE · {p} PRO · tap 🔊 to hear it',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTE', vibeTag: 'VIBE',
      listen: 'Listen 1.0x', slow: 'Slow 0.8x',
      survLock: '🔒 Unlock with MalPop Pro',
      survSavedOn: 'Saved to your list ⭐', survSavedOff: 'Removed from saved',
      survEmptySearch: 'No phrases match your search. Try another word.',
      survEmptySaved: 'No saved phrases yet — tap ⭐ on any phrase to keep it here.',
      survEmptyCat: 'No phrases in this category yet.',
      survMore: 'Show more · {n} left',
      starAria: 'Save phrase', starAriaOn: 'Remove from saved',
      catAllDesc: 'Every category in one list — filter by situation or search in your language.',
      catSavedDesc: 'Your starred phrases stay on this device (localStorage).',
      dialTitle: 'Dialects — {dial} comparisons', dialSub: 'Tokyo Standard vs Osaka · Kyoto · Hakata · Hokkaido. Same meaning, totally different vibe.',
      dialAll: 'All · {n}', dialTokyo: 'Tokyo Standard', dialMeaning: 'Meaning',
      dialEmpty: 'No comparisons in this region yet.',
      animeTitle: 'Anime vs Real Life — {anime} cards', animeSub: 'What anime characters say… and what Japanese people actually say. Original lines only.',
      animeAnime: 'Anime', animeReal: 'Real life',
      quizTitle: '5-Level Survival Quiz', quizSub: 'Five levels, eight questions each: Kana → Convenience Store → Dining → Kansai Dialect → Anime vs Real. Instant feedback and a shareable result card.',
      quizLvBadge: 'LV {n}', quizLv1Name: 'Kana Basics', quizLv2Name: 'Convenience Store', quizLv3Name: 'Ramen & Dining', quizLv4Name: 'Kansai Dialect', quizLv5Name: 'Anime vs Real',
      quizLv1Desc: '8 questions · match each kana to its sound', quizLv2Desc: '8 questions · find the right phrase for the situation', quizLv3Desc: '8 questions · order, ask and pay like a local', quizLv4Desc: '8 questions · what does that Osaka phrase mean?', quizLv5Desc: '8 questions · what would a real person say?',
      quizStart: 'Start', quizBest: 'Best {s}/{n}', quizNoBest: 'Not played yet',
      quizBack: 'Back to levels', quizQof: '{i} / {n}', quizScore: 'Score {s}',
      quizPromptKana: 'What sound is this kana?', quizPromptMeaning: 'What does this phrase mean?', quizPromptPhrase: 'Which phrase do you use here?', quizPromptKansai: 'What does this Osaka phrase mean?', quizPromptAnime: 'What would a real Japanese person say?',
      quizCorrect: 'Correct! 🎉', quizWrong: 'Not quite — the answer is highlighted.',
      quizNext: 'Next →', quizSeeResult: 'See result →',
      quizResultTitle: 'Level complete!', quizResultScore: '{s} / {n} correct',
      quizResultPerfect: 'Flawless! You speak like a local.', quizResultGreat: 'Excellent — you really know your Japanese.', quizResultGood: 'Nice work — review the SAMPLE cards and try again.', quizResultTry: 'Good start — browse the tab and come back stronger.',
      quizShare: 'Share result', quizShareCopied: 'Copied to clipboard!', quizPlayAgain: 'Play again', quizNextLevel: 'Next level →', quizAllLevels: '← All levels',
      quizShareTitle: 'MalPop Japanese — Survival Quiz', quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Perfect Score', quizRankGreat: 'Almost Perfect', quizRankGood: 'Travel Ready', quizRankLow: 'Rookie Explorer',
      patTitle: 'Core Patterns — {pat} patterns', patSub: 'Beginner · Travel & Daily · Polite & Natural. Plug a word into the slot and speak.',
      patCount: '{n} patterns', patSearch: 'Search patterns, romaji or examples…', patSlot: 'SLOT', patEx: 'EXAMPLES',
      patAllDesc: 'Every level in one list — filter by level, or search the pattern, romaji, examples or your language.',
      patEmptySearch: 'No patterns match your search. Try another word.', patEmptyLevel: 'No patterns in this level yet.',
      proNotePatterns: 'PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns — 8 per level — are open now.',
      proTitle: 'MalPop Pro', proSub: 'Unlock every PRO phrase, pattern, dialect card, anime-vs-real card and future packs.',
      priceMonthly: 'Monthly', priceMonthlySub: 'Cancel anytime', priceYearly: 'Yearly', priceYearlySub: '7-day trial at launch · $4.17/mo', saveBadge: 'SAVE 40%', priceLifetime: 'Launch Lifetime', priceLifetimeSub: 'Launch price · keep forever',
      perMo: '/mo', perYr: '/yr', once: 'once',
      proCta: 'Pro opens at Google Play launch', proFine: 'This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.',
      proNoteGeneric: 'PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.',
      proNoteSurvival: 'PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 6 in every category — are open now.',
      proNoteDialects: 'PRO dialect cards ({dialP} of {dial}) unlock with MalPop Pro. {dialS} SAMPLE cards — 5 per region — are open now.',
      proNoteAnime: 'PRO anime-vs-real cards ({animeP} of {anime}) unlock with MalPop Pro. The first {animeS} SAMPLE cards are open now.',
      qaUnlock: 'QA preview: unlock everything on this device', qaLock: 'QA preview: lock again',
      proUnlockedToast: 'Pro preview is on — every PRO item is unlocked.', proLockedToast: 'Pro preview off — SAMPLE limits restored.',
      soonToast: 'Pro opens at launch — enjoy the SAMPLE items for now.',
      close: 'Close',
      footTerms: 'Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, anime or any publisher.',
      footPrivacy: 'Privacy Policy', footContact: 'Contact', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.1',
      ttsUnsupported: 'Speech is not available on this browser — read the romaji aloud instead.'
    },
    ko: {
      wpText: 'japanese.malpop.com · v1.1',
      langAria: '학습 언어',
      streakOne: '🔥 1일 연속', streakMany: '🔥 {n}일 연속',
      heroTitle: '진짜 일본어를,<br>한 음씩.',
      heroSub: '가나 {kana}자 · 여행 생존 {surv}문장 · 패턴 {pat}개 · 방언 {dial} · 애니 vs 현실 {anime}',
      phonTitle: '로마자', phonSample: '‘스미마셍’ 표기',
      tabKana: '🔤 가나', tabPatterns: '🧩 패턴 ({pat})', tabSurvival: '🧳 생존 회화 ({surv})', tabDialects: '🐙 방언 ({dial})', tabAnime: '🎬 애니 vs 현실 ({anime})', tabQuiz: '🎮 퀴즈 · 5단계',
      tabAria: '모드',
      kanaTitle: '가나 표 — {kana}자', kanaSub: '글자를 탭하면 발음이 들려요. 기본 히라가나 46자 + 가타카나 46자를 예시 단어와 발음 요령까지.',
      kanaPillAll: '전체 · {kana}', kanaPillHira: '히라가나 · {hira}', kanaPillKata: '가타카나 · {kata}',
      kanaScriptHira: '히라가나', kanaScriptKata: '가타카나',
      kanaSound: '발음', kanaSample: '예시 단어', kanaTip: '발음 요령',
      kanaListen: '듣기', kanaSlow: '느리게 0.8x', kanaWord: '단어 듣기',
      kanaFoot: '요령: 모음 5개 あ い う え お(a·i·u·e·o)를 먼저 익히세요. 나머지 행은 자음 + 모음 조합이에요.',
      survTitle: '여행 생존 회화 — {surv}문장', survSub: '실생활 6가지 상황 · {surv}문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.',
      survAll: '전체 · {n}', survSaved: '⭐ 저장 · {n}', survSearch: '일본어·로마자·한국어로 검색…', survClear: '검색 지우기',
      survCount: '{n}문장', survCountOne: '1문장',
      metaHint: 'SAMPLE {s} · PRO {p} · 🔊를 누르면 들려요',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTE', vibeTag: 'VIBE',
      listen: '듣기 1.0x', slow: '느리게 0.8x',
      survLock: '🔒 MalPop Pro로 잠금 해제',
      survSavedOn: '저장했어요 ⭐', survSavedOff: '저장을 취소했어요',
      survEmptySearch: '검색 결과가 없어요. 다른 단어로 찾아보세요.',
      survEmptySaved: '저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기에 모여요.',
      survEmptyCat: '이 카테고리에는 아직 문장이 없어요.',
      survMore: '더 보기 · {n}개 남음',
      starAria: '문장 저장', starAriaOn: '저장 취소',
      catAllDesc: '모든 카테고리를 한 목록에 — 상황별 필터나 내 언어로 검색해 보세요.',
      catSavedDesc: '⭐ 저장한 문장은 이 기기에만 보관돼요(localStorage).',
      dialTitle: '방언 비교 — {dial}가지', dialSub: '도쿄 표준어 vs 오사카 · 교토 · 하카타 · 홋카이도. 같은 뜻, 완전히 다른 분위기.',
      dialAll: '전체 · {n}', dialTokyo: '도쿄 표준어', dialMeaning: '뜻',
      dialEmpty: '이 지역의 비교가 아직 없어요.',
      animeTitle: '애니 vs 현실 — {anime}장', animeSub: '애니 캐릭터의 말투… 그리고 일본인이 실제로 하는 말. 모든 대사는 오리지널이에요.',
      animeAnime: '애니', animeReal: '현실',
      quizTitle: '5단계 생존 퀴즈', quizSub: '5개 레벨, 각 8문제: 가나 → 편의점 → 식당 → 간사이 방언 → 애니 vs 현실. 바로 채점하고 결과 카드를 공유해요.',
      quizLvBadge: 'LV {n}', quizLv1Name: '가나 기초', quizLv2Name: '편의점', quizLv3Name: '라멘·식당', quizLv4Name: '간사이 방언', quizLv5Name: '애니 vs 현실',
      quizLv1Desc: '8문제 · 가나와 발음 짝 맞추기', quizLv2Desc: '8문제 · 상황에 맞는 표현 찾기', quizLv3Desc: '8문제 · 주문·질문·계산을 현지인처럼', quizLv4Desc: '8문제 · 이 오사카 말의 뜻은?', quizLv5Desc: '8문제 · 현실에서 뭐라고 말할까?',
      quizStart: '시작', quizBest: '최고 {s}/{n}', quizNoBest: '아직 안 풀었어요',
      quizBack: '레벨 목록으로', quizQof: '{i} / {n}', quizScore: '점수 {s}',
      quizPromptKana: '이 가나는 무슨 소리일까요?', quizPromptMeaning: '이 표현은 무슨 뜻일까요?', quizPromptPhrase: '이 상황에서 쓰는 표현은?', quizPromptKansai: '이 오사카 말의 뜻은?', quizPromptAnime: '일본인은 현실에서 뭐라고 할까요?',
      quizCorrect: '정답! 🎉', quizWrong: '아쉬워요 — 정답을 표시했어요.',
      quizNext: '다음 →', quizSeeResult: '결과 보기 →',
      quizResultTitle: '레벨 완료!', quizResultScore: '정답 {s} / {n}',
      quizResultPerfect: '완벽해요! 현지인처럼 말하네요.', quizResultGreat: '훌륭해요 — 일본어 실력이 정말 좋아요.', quizResultGood: '잘했어요 — SAMPLE 카드를 복습하고 다시 도전해 봐요.', quizResultTry: '좋은 시작이에요 — 탭을 둘러보고 다시 도전해요.',
      quizShare: '결과 공유', quizShareCopied: '클립보드에 복사했어요!', quizPlayAgain: '다시 풀기', quizNextLevel: '다음 레벨 →', quizAllLevels: '← 전체 레벨',
      quizShareTitle: 'MalPop Japanese — 생존 퀴즈', quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: '만점 달인', quizRankGreat: '거의 만점', quizRankGood: '여행 준비 완료', quizRankLow: '새내기 탐험가',
      patTitle: '핵심 패턴 — {pat}개', patSub: '입문 · 여행·일상 · 공손·자연스러움. 빈칸에 단어를 넣어 바로 말해 보세요.',
      patCount: '{n}개 패턴', patSearch: '패턴·로마자·예문 검색…', patSlot: '빈칸', patEx: '예문',
      patAllDesc: '모든 레벨을 한 목록에 — 레벨별로 거르거나 패턴·로마자·예문·내 언어로 검색하세요.',
      patEmptySearch: '검색 결과가 없어요. 다른 단어로 찾아보세요.', patEmptyLevel: '이 레벨에는 아직 패턴이 없어요.',
      proNotePatterns: 'PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열려요. SAMPLE {patS}개(레벨마다 8개)는 지금 열려 있어요.',
      proTitle: 'MalPop Pro', proSub: '모든 PRO 문장, 패턴, 방언 카드, 애니 vs 현실 카드와 앞으로의 팩을 열어요.',
      priceMonthly: '월간', priceMonthlySub: '언제든 해지', priceYearly: '연간', priceYearlySub: '출시 시 7일 체험 · 월 $4.17', saveBadge: '40% 할인', priceLifetime: '출시 평생권', priceLifetimeSub: '출시가 · 영구 소장',
      perMo: '/월', perYr: '/년', once: '1회',
      proCta: 'Pro는 Google Play 출시와 함께 열려요', proFine: '이 웹 미리보기는 자유롭게 둘러볼 수 있어요. 앱 출시 시 Google Play 결제로 Pro가 열립니다.',
      proNoteGeneric: 'PRO 항목은 출시 시 MalPop Pro로 열려요. SAMPLE 표시된 내용은 지금 바로 볼 수 있어요.',
      proNoteSurvival: 'PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열려요. SAMPLE {survS}개(카테고리마다 6개)는 지금 열려 있어요.',
      proNoteDialects: 'PRO 방언 카드({dial}개 중 {dialP}개)는 MalPop Pro로 열려요. SAMPLE {dialS}개(지역마다 5개)는 지금 열려 있어요.',
      proNoteAnime: 'PRO 애니 vs 현실 카드({anime}개 중 {animeP}개)는 MalPop Pro로 열려요. 앞의 {animeS}개 SAMPLE 카드는 지금 열려 있어요.',
      qaUnlock: 'QA 미리보기: 이 기기에서 전부 잠금 해제', qaLock: 'QA 미리보기: 다시 잠금',
      proUnlockedToast: 'Pro 미리보기가 켜졌어요 — 모든 PRO 항목이 열렸어요.', proLockedToast: 'Pro 미리보기를 껐어요 — SAMPLE 제한이 돌아왔어요.',
      soonToast: 'Pro는 출시와 함께 열려요 — 지금은 SAMPLE 항목을 즐겨 주세요.',
      close: '닫기',
      footTerms: '약관: 교육용 미리보기입니다. SAMPLE 항목은 누구나 볼 수 있고 PRO 항목은 MalPop Pro로 열려요. 모든 문장은 직접 만든 오리지널 콘텐츠이며 교재·애니·출판사의 글을 복제하지 않았어요.',
      footPrivacy: '개인정보처리방침', footContact: '문의', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.1',
      ttsUnsupported: '이 브라우저에서는 음성 재생이 안 돼요 — 로마자를 소리 내어 읽어 보세요.'
    },
    es: {
      wpText: 'japanese.malpop.com · v1.1',
      langAria: 'Idioma de estudio',
      streakOne: '🔥 Racha de 1 día', streakMany: '🔥 Racha de {n} días',
      heroTitle: 'Habla japonés de verdad,<br>pop a pop.',
      heroSub: '{kana} kana · {surv} de supervivencia · {pat} patrones · {dial} dialectos · {anime} anime vs realidad',
      phonTitle: 'Romaji', phonSample: 'estilo «sumimasen»',
      tabKana: '🔤 Kana', tabPatterns: '🧩 Patrones ({pat})', tabSurvival: '🧳 Supervivencia ({surv})', tabDialects: '🐙 Dialectos ({dial})', tabAnime: '🎬 Anime vs Real ({anime})', tabQuiz: '🎮 Quiz · 5 LV',
      tabAria: 'Modos',
      kanaTitle: 'Tabla de kana — {kana} caracteres', kanaSub: 'Toca cualquier carácter para oírlo. 46 hiragana + 46 katakana básicos, con una palabra de ejemplo y un consejo de pronunciación.',
      kanaPillAll: 'Todo · {kana}', kanaPillHira: 'Hiragana · {hira}', kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana', kanaScriptKata: 'Katakana',
      kanaSound: 'Sonido', kanaSample: 'Palabra de ejemplo', kanaTip: 'Consejo de pronunciación',
      kanaListen: 'Escuchar', kanaSlow: 'Lento 0.8x', kanaWord: 'Oír palabra',
      kanaFoot: 'Consejo: aprende primero las 5 vocales あ い う え お (a·i·u·e·o); el resto de filas es una consonante + una de esas vocales.',
      survTitle: 'Supervivencia viajera — {surv} frases', survSub: '6 situaciones reales · {surv} frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.',
      survAll: 'Todas · {n}', survSaved: '⭐ Guardadas · {n}', survSearch: 'Busca en japonés, romaji o español…', survClear: 'Borrar búsqueda',
      survCount: '{n} frases', survCountOne: '1 frase',
      metaHint: '{s} SAMPLE · {p} PRO · toca 🔊 para oírlo',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTA', vibeTag: 'VIBRA',
      listen: 'Escuchar 1.0x', slow: 'Lento 0.8x',
      survLock: '🔒 Desbloquear con MalPop Pro',
      survSavedOn: 'Guardada en tu lista ⭐', survSavedOff: 'Quitada de guardadas',
      survEmptySearch: 'Ninguna frase coincide con tu búsqueda. Prueba otra palabra.',
      survEmptySaved: 'Aún no tienes frases guardadas: toca ⭐ en cualquier frase.',
      survEmptyCat: 'Todavía no hay frases en esta categoría.',
      survMore: 'Ver más · quedan {n}',
      starAria: 'Guardar frase', starAriaOn: 'Quitar de guardadas',
      catAllDesc: 'Todas las categorías en una lista: filtra por situación o busca en tu idioma.',
      catSavedDesc: 'Tus frases marcadas se quedan en este dispositivo (localStorage).',
      dialTitle: 'Dialectos — {dial} comparaciones', dialSub: 'Japonés estándar de Tokio vs Osaka · Kioto · Hakata · Hokkaido. Mismo significado, otra vibra.',
      dialAll: 'Todos · {n}', dialTokyo: 'Estándar de Tokio', dialMeaning: 'Significado',
      dialEmpty: 'Aún no hay comparaciones en esta región.',
      animeTitle: 'Anime vs vida real — {anime} tarjetas', animeSub: 'Lo que dicen los personajes de anime… y lo que dicen de verdad los japoneses. Frases originales.',
      animeAnime: 'Anime', animeReal: 'Vida real',
      quizTitle: 'Quiz de supervivencia en 5 niveles', quizSub: 'Cinco niveles, ocho preguntas cada uno: Kana → Tienda → Comida → Dialecto de Kansai → Anime vs realidad. Corrección al instante y tarjeta de resultado para compartir.',
      quizLvBadge: 'NV {n}', quizLv1Name: 'Kana básico', quizLv2Name: 'Tienda de conveniencia', quizLv3Name: 'Ramen y restaurantes', quizLv4Name: 'Dialecto de Kansai', quizLv5Name: 'Anime vs realidad',
      quizLv1Desc: '8 preguntas · une cada kana con su sonido', quizLv2Desc: '8 preguntas · encuentra la frase correcta', quizLv3Desc: '8 preguntas · pide, pregunta y paga como un local', quizLv4Desc: '8 preguntas · ¿qué significa esa frase de Osaka?', quizLv5Desc: '8 preguntas · ¿qué diría una persona real?',
      quizStart: 'Empezar', quizBest: 'Mejor {s}/{n}', quizNoBest: 'Sin jugar aún',
      quizBack: 'Volver a niveles', quizQof: '{i} / {n}', quizScore: 'Puntos {s}',
      quizPromptKana: '¿Qué sonido es este kana?', quizPromptMeaning: '¿Qué significa esta frase?', quizPromptPhrase: '¿Qué frase usas aquí?', quizPromptKansai: '¿Qué significa esta frase de Osaka?', quizPromptAnime: '¿Qué diría una persona japonesa de verdad?',
      quizCorrect: '¡Correcto! 🎉', quizWrong: 'Casi — te marcamos la respuesta correcta.',
      quizNext: 'Siguiente →', quizSeeResult: 'Ver resultado →',
      quizResultTitle: '¡Nivel completado!', quizResultScore: '{s} / {n} correctas',
      quizResultPerfect: '¡Perfecto! Hablas como un local.', quizResultGreat: 'Excelente, dominas tu japonés.', quizResultGood: 'Buen trabajo: repasa las tarjetas SAMPLE y vuelve a intentarlo.', quizResultTry: 'Buen inicio: explora la pestaña y vuelve con más fuerza.',
      quizShare: 'Compartir resultado', quizShareCopied: '¡Copiado al portapapeles!', quizPlayAgain: 'Jugar otra vez', quizNextLevel: 'Siguiente nivel →', quizAllLevels: '← Todos los niveles',
      quizShareTitle: 'MalPop Japanese — Quiz de supervivencia', quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Puntuación perfecta', quizRankGreat: 'Casi perfecto', quizRankGood: 'Listo para viajar', quizRankLow: 'Explorador novato',
      patTitle: 'Patrones clave — {pat} patrones', patSub: 'Principiante · Viaje y día a día · Cortés y natural. Pon una palabra en la ranura y habla.',
      patCount: '{n} patrones', patSearch: 'Busca patrones, romaji o ejemplos…', patSlot: 'RANURA', patEx: 'EJEMPLOS',
      patAllDesc: 'Todos los niveles en una lista: filtra por nivel o busca el patrón, romaji, ejemplos o tu idioma.',
      patEmptySearch: 'Ningún patrón coincide con tu búsqueda. Prueba otra palabra.', patEmptyLevel: 'Todavía no hay patrones en este nivel.',
      proNotePatterns: 'Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE — 8 por nivel — ya están abiertos.',
      proTitle: 'MalPop Pro', proSub: 'Desbloquea cada frase PRO, patrón, tarjeta de dialecto, tarjeta anime-vs-real y los próximos packs.',
      priceMonthly: 'Mensual', priceMonthlySub: 'Cancela cuando quieras', priceYearly: 'Anual', priceYearlySub: 'Prueba de 7 días al lanzarse · $4.17/mes', saveBadge: 'AHORRA 40%', priceLifetime: 'Vitalicio de lanzamiento', priceLifetimeSub: 'Precio de lanzamiento · para siempre',
      perMo: '/mes', perYr: '/año', once: 'único',
      proCta: 'Pro abre con el lanzamiento en Google Play', proFine: 'Esta vista previa web es libre de explorar. Pro se desbloquea con la facturación de Google Play cuando salga la app.',
      proNoteGeneric: 'Los elementos PRO se desbloquean con MalPop Pro al lanzarse. Todo lo marcado como SAMPLE ya es tuyo.',
      proNoteSurvival: 'Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 6 por categoría — ya están abiertas.',
      proNoteDialects: 'Las tarjetas de dialecto PRO ({dialP} de {dial}) se desbloquean con MalPop Pro. {dialS} SAMPLE — 5 por región — ya están abiertas.',
      proNoteAnime: 'Las tarjetas anime-vs-real PRO ({animeP} de {anime}) se desbloquean con MalPop Pro. Las primeras {animeS} SAMPLE ya están abiertas.',
      qaUnlock: 'Vista previa QA: desbloquear todo en este dispositivo', qaLock: 'Vista previa QA: bloquear de nuevo',
      proUnlockedToast: 'Vista previa Pro activada: todo el contenido PRO está abierto.', proLockedToast: 'Vista previa Pro desactivada: vuelven los límites SAMPLE.',
      soonToast: 'Pro abre en el lanzamiento: disfruta por ahora de los elementos SAMPLE.',
      close: 'Cerrar',
      footTerms: 'Términos: vista previa educativa. Los elementos SAMPLE son de acceso libre; los PRO se desbloquean con MalPop Pro. Todas las frases son contenido original, no copiado de libros, anime ni editoriales.',
      footPrivacy: 'Política de privacidad', footContact: 'Contacto', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.1',
      ttsUnsupported: 'La voz no está disponible en este navegador: lee el romaji en voz alta.'
    },
    zh: {
      wpText: 'japanese.malpop.com · v1.1',
      langAria: '學習語言',
      streakOne: '🔥 連續 1 天', streakMany: '🔥 連續 {n} 天',
      heroTitle: '開口說真正的日語，<br>一次一個音。',
      heroSub: '假名 {kana} 個 · 旅遊生存 {surv} 句 · 句型 {pat} 個 · 方言 {dial} · 動漫 vs 現實 {anime}',
      phonTitle: '羅馬拼音', phonSample: '「sumimasen」式標音',
      tabKana: '🔤 五十音', tabPatterns: '🧩 句型 ({pat})', tabSurvival: '🧳 旅遊生存 ({surv})', tabDialects: '🐙 方言 ({dial})', tabAnime: '🎬 動漫 vs 現實 ({anime})', tabQuiz: '🎮 測驗 · 5級',
      tabAria: '模式',
      kanaTitle: '五十音表 — {kana} 個字', kanaSub: '點任一字就能聽發音。基本平假名 46 字＋片假名 46 字，附例字與發音要訣。',
      kanaPillAll: '全部 · {kana}', kanaPillHira: '平假名 · {hira}', kanaPillKata: '片假名 · {kata}',
      kanaScriptHira: '平假名', kanaScriptKata: '片假名',
      kanaSound: '發音', kanaSample: '例字', kanaTip: '發音要訣',
      kanaListen: '聽發音', kanaSlow: '慢速 0.8x', kanaWord: '聽例字',
      kanaFoot: '小撇步：先記住 5 個母音 あ い う え お（a·i·u·e·o），其他行只是子音加上這些母音。',
      survTitle: '旅遊生存 — {surv} 句', survSub: '6 種實用情境 · {surv} 句。點 🔊 聽發音、🐢 慢速、⭐ 收藏到自己的清單。',
      survAll: '全部 · {n}', survSaved: '⭐ 已收藏 · {n}', survSearch: '搜尋日文、羅馬拼音或中文…', survClear: '清除搜尋',
      survCount: '{n} 句', survCountOne: '1 句',
      metaHint: 'SAMPLE {s} · PRO {p} · 點 🔊 就能聽',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTE', vibeTag: '語氣',
      listen: '聽 1.0x', slow: '慢速 0.8x',
      survLock: '🔒 用 MalPop Pro 解鎖',
      survSavedOn: '已收藏 ⭐', survSavedOff: '已取消收藏',
      survEmptySearch: '找不到符合的句子，換個關鍵字試試。',
      survEmptySaved: '還沒有收藏的句子 — 點句子上的 ⭐ 就會出現在這裡。',
      survEmptyCat: '這個分類還沒有句子。',
      survMore: '顯示更多 · 還有 {n} 句',
      starAria: '收藏句子', starAriaOn: '取消收藏',
      catAllDesc: '所有分類都在同一份清單 — 可用情境篩選，或用你的語言搜尋。',
      catSavedDesc: '⭐ 收藏的句子只存在這台裝置（localStorage）。',
      dialTitle: '方言比較 — {dial} 組', dialSub: '東京標準語 vs 大阪 · 京都 · 博多 · 北海道。同樣的意思，完全不同的語氣。',
      dialAll: '全部 · {n}', dialTokyo: '東京標準語', dialMeaning: '意思',
      dialEmpty: '這個地區還沒有比較卡。',
      animeTitle: '動漫 vs 現實 — {anime} 張卡', animeSub: '動漫角色會這樣說…現實中的日本人其實這樣說。全部為原創台詞。',
      animeAnime: '動漫', animeReal: '現實',
      quizTitle: '5 級生存測驗', quizSub: '5 個等級、每級 8 題：五十音 → 便利商店 → 餐廳 → 關西腔 → 動漫 vs 現實。即時回饋與可分享的成績卡。',
      quizLvBadge: 'LV {n}', quizLv1Name: '五十音基礎', quizLv2Name: '便利商店', quizLv3Name: '拉麵・餐廳', quizLv4Name: '關西腔', quizLv5Name: '動漫 vs 現實',
      quizLv1Desc: '8 題 · 把假名和發音配對', quizLv2Desc: '8 題 · 找出符合情境的句子', quizLv3Desc: '8 題 · 像當地人一樣點餐、發問、結帳', quizLv4Desc: '8 題 · 這句大阪話是什麼意思？', quizLv5Desc: '8 題 · 現實中會怎麼說？',
      quizStart: '開始', quizBest: '最佳 {s}/{n}', quizNoBest: '還沒挑戰過',
      quizBack: '回到等級列表', quizQof: '{i} / {n}', quizScore: '得分 {s}',
      quizPromptKana: '這個假名是什麼發音？', quizPromptMeaning: '這句是什麼意思？', quizPromptPhrase: '這個情境該用哪一句？', quizPromptKansai: '這句大阪話是什麼意思？', quizPromptAnime: '現實中的日本人會怎麼說？',
      quizCorrect: '答對了！🎉', quizWrong: '差一點 — 已標出正確答案。',
      quizNext: '下一題 →', quizSeeResult: '看成績 →',
      quizResultTitle: '完成這一級！', quizResultScore: '答對 {s} / {n} 題',
      quizResultPerfect: '完美！說得像當地人一樣。', quizResultGreat: '太棒了 — 日文很有底子。', quizResultGood: '做得不錯 — 複習 SAMPLE 卡片再來挑戰。', quizResultTry: '好的開始 — 逛逛其他分頁，再回來挑戰。',
      quizShare: '分享成績', quizShareCopied: '已複製到剪貼簿！', quizPlayAgain: '再玩一次', quizNextLevel: '下一級 →', quizAllLevels: '← 全部等級',
      quizShareTitle: 'MalPop Japanese — 生存測驗', quizShareLine: '{lv} {name}：{s}/{n}',
      quizRankPerfect: '滿分達人', quizRankGreat: '接近完美', quizRankGood: '旅行就緒', quizRankLow: '新手探險家',
      patTitle: '核心句型 — {pat} 個', patSub: '入門 · 旅遊日常 · 禮貌自然。把詞放進空格，馬上開口說。',
      patCount: '{n} 個句型', patSearch: '搜尋句型、羅馬拼音或例句…', patSlot: '空格', patEx: '例句',
      patAllDesc: '所有等級都在同一份清單 — 可用等級篩選，或搜尋句型、羅馬拼音、例句與你的語言。',
      patEmptySearch: '找不到符合的句型，換個關鍵字試試。', patEmptyLevel: '這個等級還沒有句型。',
      proNotePatterns: 'PRO 句型（{pat} 個中的 {patP} 個）以 MalPop Pro 解鎖。SAMPLE {patS} 個（每級 8 個）現在就開放。',
      proTitle: 'MalPop Pro', proSub: '解鎖所有 PRO 句子、句型、方言卡、動漫 vs 現實卡與未來的新內容包。',
      priceMonthly: '月繳', priceMonthlySub: '隨時可取消', priceYearly: '年繳', priceYearlySub: '上市時 7 天試用 · 每月 $4.17', saveBadge: '省 40%', priceLifetime: '上市終身版', priceLifetimeSub: '上市價 · 永久擁有',
      perMo: '/月', perYr: '/年', once: '一次',
      proCta: 'Pro 將隨 Google Play 上市開放', proFine: '這個網頁預覽可自由瀏覽。App 上市後將透過 Google Play 結帳開放 Pro。',
      proNoteGeneric: 'PRO 內容會在上市時以 MalPop Pro 解鎖。標示 SAMPLE 的內容現在就能看。',
      proNoteSurvival: 'PRO 句子（{surv} 句中的 {survP} 句）以 MalPop Pro 解鎖。SAMPLE {survS} 句（每個分類 6 句）現在就開放。',
      proNoteDialects: 'PRO 方言卡（{dial} 張中的 {dialP} 張）以 MalPop Pro 解鎖。SAMPLE {dialS} 張（每個地區 5 張）現在就開放。',
      proNoteAnime: 'PRO 動漫 vs 現實卡（{anime} 張中的 {animeP} 張）以 MalPop Pro 解鎖。前 {animeS} 張 SAMPLE 現在就開放。',
      qaUnlock: 'QA 預覽：在這台裝置解鎖全部內容', qaLock: 'QA 預覽：重新上鎖',
      proUnlockedToast: '已開啟 Pro 預覽 — 所有 PRO 內容都已解鎖。', proLockedToast: '已關閉 Pro 預覽 — 恢復 SAMPLE 限制。',
      soonToast: 'Pro 將在上市時開放 — 現在先享受 SAMPLE 內容吧。',
      close: '關閉',
      footTerms: '條款：教育用途預覽。SAMPLE 內容可自由瀏覽，PRO 內容以 MalPop Pro 解鎖。所有句子皆為原創內容，未複製任何教材、動漫或出版社的文字。',
      footPrivacy: '隱私權政策', footContact: '聯絡我們', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.1',
      ttsUnsupported: '這個瀏覽器無法播放語音 — 請試著把羅馬拼音念出來。'
    }
  };

  function t(key) {
    var d = I18N[state.lang] || I18N.en;
    var v = d[key] != null ? d[key] : (I18N.en[key] != null ? I18N.en[key] : key);
    return fmtCounts(v);
  }
  function tFn(key, a, b, c) {
    var s = t(key);
    if (a !== undefined) s = s.replace('{n}', a).replace('{s}', a);
    if (b !== undefined) s = s.replace('{s}', b).replace('{n}', b).replace('{p}', b);
    if (c !== undefined) s = s.replace('{n}', c).replace('{p}', c);
    return s;
  }
  // explicit multi-placeholder formatter
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.en : ''); }

  /* ═══════════════ Data access ═══════════════ */
  function kanaData() { return window.MALPOP_JP_KANA || { hiragana: [], katakana: [] }; }
  function allKana() { var k = kanaData(); return k.hiragana.concat(k.katakana); }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var k = kanaData(), s = survival().items, p = patternData().items, d = dialectData().items, a = animeData().items;
    return {
      kana: k.hiragana.length + k.katakana.length, hira: k.hiragana.length, kata: k.katakana.length,
      surv: s.length, survS: tierCount(s), survP: s.length - tierCount(s),
      pat: p.length, patS: tierCount(p), patP: p.length - tierCount(p),
      dial: d.length, dialS: tierCount(d), dialP: d.length - tierCount(d),
      anime: a.length, animeS: tierCount(a), animeP: a.length - tierCount(a)
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(kana|hira|kata|surv|survS|survP|pat|patS|patP|dial|dialS|dialP|anime|animeS|animeP)\}/g, function (m, k) { return c[k] != null ? c[k] : m; });
  }

  var survCache = null;
  function survival() {
    if (survCache) return survCache;
    var base = window.MALPOP_JP_SURVIVAL || { categories: [], items: [] };
    var cats = (base.categories || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_JP_SURVIVAL_PACKS || []).forEach(function (p) {
      (p.categories || []).forEach(function (c) {
        var found = false; cats.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) cats.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    survCache = { cats: cats, items: items };
    return survCache;
  }
  function survCat(id) { var r = null; survival().cats.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var patCache = null;
  function patternData() {
    if (patCache) return patCache;
    var base = window.MALPOP_JP_PATTERNS || { levels: [], items: [] };
    var lvs = (base.levels || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_JP_PATTERNS_PACKS || []).forEach(function (p) {
      (p.levels || []).forEach(function (c) {
        var found = false; lvs.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) lvs.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    patCache = { levels: lvs, items: items };
    return patCache;
  }
  function patLevel(id) { var r = null; patternData().levels.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function dialectData() { return window.MALPOP_JP_DIALECTS || { regions: [], items: [] }; }
  function animeData() { return window.MALPOP_JP_ANIME || { items: [] }; }

  /* ═══════════════ TTS (Web Speech API ja-JP, safe fallback) ═══════════════ */
  var jaVoice = null;
  function loadVoices() {
    try {
      if (!('speechSynthesis' in window)) return;
      var vs = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < vs.length; i++) {
        if (vs[i] && /^ja/i.test(vs[i].lang)) { jaVoice = vs[i]; break; }
      }
    } catch (e) {}
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) {}
  }
  function speak(text, rate) {
    rate = rate || 1;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (jaVoice == null) loadVoices();
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'ja-JP';
      u.rate = rate;
      u.pitch = 1;
      if (jaVoice) u.voice = jaVoice;
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ Streak ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function updateStreak() {
    var now = new Date(), today = dayStr(now);
    var y = new Date(now.getTime() - 86400000), yesterday = dayStr(y);
    var st = { last: '', count: 0 };
    try { st = JSON.parse(store.get(LS.streak) || 'null') || st; } catch (e) {}
    if (st.last !== today) {
      st.count = (st.last === yesterday) ? (Number(st.count) || 1) + 1 : 1;
      st.last = today;
      store.set(LS.streak, JSON.stringify(st));
    }
    var badge = $('#streakBadge');
    if (badge) badge.textContent = st.count <= 1 ? t('streakOne') : fmt('streakMany', { n: st.count });
  }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderKanaDetail();
    renderPatterns();
    renderSurv();
    renderDialects();
    renderAnime();
    if (!$('#proModal').hidden) updateProView();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = (l === 'zh') ? 'zh-Hant' : l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreak();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab, true);
    renderQuiz();
  }

  /* ═══════════════ Tabs ═══════════════ */
  function renderTab(tab, force) {
    if (force) {
      // re-render the currently visible panel in the new language / state
      if (tab === 'kana') renderKana();
      else if (tab === 'patterns') renderPatterns();
      else if (tab === 'survival') renderSurv();
      else if (tab === 'dialects') renderDialects();
      else if (tab === 'anime') renderAnime();
      else if (tab === 'quiz') renderQuiz();
      return;
    }
    if (tab === 'kana') renderKana();
    else if (tab === 'patterns') renderPatterns();
    else if (tab === 'survival') renderSurv();
    else if (tab === 'dialects') renderDialects();
    else if (tab === 'anime') renderAnime();
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    ['kana', 'patterns', 'survival', 'dialects', 'anime', 'quiz'].forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ KANA ═══════════════ */
  function kanaById(id) {
    var r = null;
    allKana().forEach(function (k) { if (k.id === id) r = k; });
    return r;
  }
  function renderKana() {
    var pills = $('#kanaPills');
    if (pills) {
      var k = kanaData();
      var items = [
        ['all', t('kanaPillAll')], ['hira', t('kanaPillHira')], ['kata', t('kanaPillKata')]
      ];
      pills.innerHTML = items.map(function (p) {
        return '<button class="pill' + (state.kanaFilter === p[0] ? ' is-active' : '') + '" type="button" data-kana-filter="' + p[0] + '" aria-pressed="' + (state.kanaFilter === p[0]) + '">' + esc(p[1]) + '</button>';
      }).join('');
    }
    renderKanaDetail();
    var grid = $('#kanaGrid');
    if (!grid) return;
    var kd = kanaData();
    var html = '';
    function section(scriptId, rows, labelKey) {
      if (state.kanaFilter !== 'all' && state.kanaFilter !== scriptId) return '';
      html += '<div class="kana-sec"><h3 class="kana-sec-title"><span>' + esc(t(labelKey)) + '</span><small>' + rows.length + '</small></h3><div class="kana-grid">';
      rows.forEach(function (it) {
        var on = state.kanaSel === it.id;
        html += '<button class="kana-tile' + (on ? ' is-sel' : '') + '" type="button" data-kana="' + it.id + '" aria-pressed="' + on + '" lang="ja">' +
          '<span class="kt-char">' + esc(it.kana) + '</span><span class="kt-rom">' + esc(it.romaji) + '</span></button>';
      });
      html += '</div></div>';
    }
    section('hira', kd.hiragana, 'kanaScriptHira');
    section('kata', kd.katakana, 'kanaScriptKata');
    grid.innerHTML = html;
  }
  function renderKanaDetail() {
    var box = $('#kanaDetail');
    if (!box) return;
    var it = kanaById(state.kanaSel) || allKana()[0];
    if (!it) { box.innerHTML = ''; return; }
    state.kanaSel = it.id;
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char" lang="ja">' + esc(it.kana) + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(t(it.script === 'hira' ? 'kanaScriptHira' : 'kanaScriptKata')) + '</span>' +
          '<div class="kd-rom">' + esc(it.romaji) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('kanaSample')) + '</span> <b lang="ja">' + esc(it.word) + '</b> <span class="kd-word-rom">' + esc(it.wordRomaji) + '</span> <span class="kd-word-eq">=</span> <span class="kd-word-mean">' + esc(pick(it.meaning)) + '</span></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.kana) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('kanaListen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.kana) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('kanaSlow')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.word) + '" data-rate="1" data-pulse="1">🗣️ ' + esc(t('kanaWord')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('kanaTip')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      // katakana → hiragana (so 「といれ」 finds トイレ)
      if (c >= 0x30A1 && c <= 0x30F6) c -= 0x60;
      var ch = String.fromCharCode(c);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.jp, it.kana, it.romaji, it.t[state.lang], it.t.en, c ? pick(c.name) : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }

  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().cats.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pick(c.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }

  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : t('survSaved').replace('{n}', savedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(pick(c.desc)) + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }

  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big" lang="ja">' + esc(it.jp) + '</div>' +
          '<div class="kana-line" lang="ja">' + esc(it.kana) + '</div>' +
          '<div class="phonetic">' + esc(it.romaji) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.t)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }

  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    if (state.survQuery.trim()) {
      var inp = $('#survSearch');
      if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
      var clr = $('#survSearchClear');
      if (clr) clr.hidden = false;
    }
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : t('survEmptySearch');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ CORE PATTERNS ═══════════════ */
  function patFiltered() {
    var items = patternData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var hay = [it.pattern, it.romaji, it.slot[state.lang], it.slot.en, it.meaning[state.lang], it.meaning.en, it.note[state.lang], lv ? pick(lv.name) : ''];
      (it.examples || []).forEach(function (ex) { hay.push(ex.jp, ex.kana, ex.romaji, ex.t[state.lang], ex.t.en); });
      return norm(hay.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    patternData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pick(lv.name)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var n = patternData().items.filter(function (it) { return it.level === lv.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'violet') + '">' + esc(lv.icon) + '</span><div class="cat-txt"><b>' + esc(pick(lv.name)) + '</b><small>' + esc(pick(lv.desc)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    var exHtml = (it.examples || []).map(function (ex) {
      return '<div class="pat-ex">' +
        '<div class="pat-ex-main">' +
          '<div class="pat-ex-jp" lang="ja">' + esc(ex.jp) + '</div>' +
          '<div class="kana-line" lang="ja">' + esc(ex.kana) + '</div>' +
          '<div class="phonetic">' + esc(ex.romaji) + '</div>' +
        '</div>' +
        '<div class="pat-ex-t">' + esc(pick(ex.t)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(ex.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(ex.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '</div>' +
      '</div>';
    }).join('');
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (lv ? '<span class="chip pat-level">' + esc(lv.icon + ' ' + pick(lv.name)) + '</span>' : '') +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula" lang="ja">' + esc(it.pattern) + '</div>' +
      '<div class="pat-romaji">' + esc(it.romaji) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-tag">' + esc(t('patSlot')) + '</span> <span class="pat-slot-val" lang="ja">' + esc(it.slot[state.lang] || it.slot.en) + '</span></div>' +
      '<div class="meaning">' + esc(pick(it.meaning)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p>' + esc(pick(it.note)) + '</p></div>' +
      '<div class="pat-ex-label">' + esc(t('patEx')) + '</div>' +
      '<div class="pat-examples">' + exHtml + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var box = $('#patList');
    var empty = $('#patEmpty');
    var more = $('#patMore');
    var count = $('#patCount');
    var hint = $('#patHint');
    var all = patternData().items;
    var sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = fmt('patCount', { n: list.length });
    var clr = $('#patSearchClear');
    if (state.patQuery.trim()) {
      var inp = $('#patSearch');
      if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#patSearch')) {
      clr.hidden = true;
    }
    var show = list.slice(0, state.patPage * PAT_PAGE);
    box.innerHTML = show.map(patCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.patQuery.trim() ? t('patEmptySearch') : t('patEmptyLevel');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ DIALECTS ═══════════════ */
  function dialFiltered() {
    var items = dialectData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = null;
    dialectData().regions.forEach(function (x) { if (x.id === id) r = x; });
    if (!r) return id;
    var n = pick(r.name);
    return n.split(' (')[0];
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = dialectData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    dialectData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🗾</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = null;
    dialectData().regions.forEach(function (x) { if (x.id === state.dialRegion) r = x; });
    if (!r) { el.hidden = true; return; }
    var n = dialectData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pick(r.name)) + '</b><small>' + esc(pick(r.desc)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = null;
    dialectData().regions.forEach(function (x) { if (x.id === it.region) reg = x; });
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var num = it.id.split('-').pop();
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(pick(it.scene)) + '</span>' +
          '<span class="cmp-preview" lang="ja">' + esc(it.dialect.jp) + ' · ' + esc(it.dialect.romaji) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-tokyo">' +
          '<span class="cmp-region">🗼 ' + esc(t('dialTokyo')) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp" lang="ja">' + esc(it.tokyo.jp) + '</span><span class="cmp-kana" lang="ja">' + esc(it.tokyo.kana) + '</span><span class="phonetic">' + esc(it.tokyo.romaji) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.tokyo.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen Tokyo">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(flag + ' ' + rname) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp" lang="ja">' + esc(it.dialect.jp) + '</span><span class="cmp-kana" lang="ja">' + esc(it.dialect.kana) + '</span><span class="phonetic">' + esc(it.dialect.romaji) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.dialect.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen dialect">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> ' + esc(pick(it.meaning)) + '</div>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p>' + esc(pick(it.note)) + '</p></div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="dialects">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderDialects() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = dialectData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ ANIME VS REAL ═══════════════ */
  function animeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card an-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip an-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip an-scene">' + esc(pick(it.scene)) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="an-row an-anime">' +
        '<span class="an-tag">🎬 ' + esc(t('animeAnime')) + '</span>' +
        '<div class="an-phrase"><div class="an-jp" lang="ja">' + esc(it.anime.jp) + '</div><div class="kana-line" lang="ja">' + esc(it.anime.kana) + '</div><div class="phonetic">' + esc(it.anime.romaji) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.anime.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen anime line">🔊</button>' +
      '</div>' +
      '<div class="an-row an-real">' +
        '<span class="an-tag">🧑 ' + esc(t('animeReal')) + '</span>' +
        '<div class="an-phrase"><div class="an-jp" lang="ja">' + esc(it.real.jp) + '</div><div class="kana-line" lang="ja">' + esc(it.real.kana) + '</div><div class="phonetic">' + esc(it.real.romaji) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.meaning)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p>' + esc(pick(it.note)) + '</p></div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="anime">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderAnime() {
    if (!$('#animeList')) return;
    var list = animeData().items;
    $('#animeList').innerHTML = list.map(animeCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#animeHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#animeCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '🔤', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'kana' },
    { id: 'lv2', n: 2, icon: '🏪', tint: 'sand', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'conv' },
    { id: 'lv3', n: 3, icon: '🍜', tint: 'coral', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'dining' },
    { id: 'lv4', n: 4, icon: '🐙', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'osaka' },
    { id: 'lv5', n: 5, icon: '🎬', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'anime' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'kana') {
      var pickK = sample(allKana(), QN);
      pickK.forEach(function (it) {
        var pool = allKana().filter(function (x) { return x.romaji !== it.romaji; });
        var distract = sample(pool, 3).map(function (x) { return x.romaji; });
        var opts = shuffle([it.romaji].concat(distract));
        qs.push({
          big: it.kana, bigSub: t(it.script === 'hira' ? 'kanaScriptHira' : 'kanaScriptKata'), bigLang: 'ja',
          prompt: t('quizPromptKana'),
          options: opts.map(function (o) { return { main: o, sub: '' }; }),
          correct: opts.indexOf(it.romaji),
          explain: it.kana + ' → ' + it.romaji + ' · ' + it.word + ' (' + it.wordRomaji + ') = ' + pick(it.meaning)
        });
      });
      return qs;
    }
    if (kind === 'conv' || kind === 'dining') {
      var catId = kind === 'conv' ? 'conv' : 'dining';
      var items = survival().items.filter(function (x) { return x.cat === catId; });
      var cat = survCat(catId);
      var picks = sample(items, QN);
      picks.forEach(function (it, i) {
        var others = sample(items.filter(function (x) { return x.id !== it.id; }), 3);
        if (i % 2 === 0) {
          // meaning → Japanese phrase
          var jpOpts = shuffle([it.jp].concat(others.map(function (x) { return x.jp; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: t('quizPromptPhrase'),
            promptSub: '「' + pick(it.t) + '」 · ' + (cat ? cat.icon + ' ' + pick(cat.name) : ''),
            options: jpOpts.map(function (o) {
              var src = o === it.jp ? it : items.filter(function (x) { return x.jp === o; })[0];
              return { main: o, sub: src ? src.kana + ' · ' + src.romaji : '', lang: 'ja' };
            }),
            correct: jpOpts.indexOf(it.jp),
            explain: it.jp + ' (' + it.romaji + ') = ' + pick(it.t)
          });
        } else {
          // Japanese phrase → meaning
          var mOpts = shuffle([pick(it.t)].concat(others.map(function (x) { return pick(x.t); })));
          qs.push({
            big: it.jp, bigSub: it.kana + ' · ' + it.romaji, bigLang: 'ja',
            prompt: t('quizPromptMeaning'), promptSub: cat ? cat.icon + ' ' + pick(cat.name) : '',
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(pick(it.t)),
            explain: it.jp + ' (' + it.romaji + ') = ' + pick(it.t)
          });
        }
      });
      return qs;
    }
    if (kind === 'osaka') {
      var dItems = dialectData().items.filter(function (x) { return x.region === 'osaka'; });
      var dPicks = sample(dItems, QN);
      dPicks.forEach(function (it) {
        var others = sample(dItems.filter(function (x) { return x.id !== it.id && pick(x.meaning) !== pick(it.meaning); }), 3);
        var mOpts = shuffle([pick(it.meaning)].concat(others.map(function (x) { return pick(x.meaning); })));
        qs.push({
          big: it.dialect.jp, bigSub: it.dialect.romaji, bigLang: 'ja',
          prompt: t('quizPromptKansai'), promptSub: '🐙 ' + regionShort('osaka'),
          options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
          correct: mOpts.indexOf(pick(it.meaning)),
          explain: it.dialect.jp + ' (' + it.dialect.romaji + ') → Tokyo: ' + it.tokyo.jp + ' · ' + pick(it.meaning)
        });
      });
      return qs;
    }
    if (kind === 'anime') {
      var aItems = animeData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id; }), 3);
        var rOpts = shuffle([it.real.jp].concat(others.map(function (x) { return x.real.jp; })));
        qs.push({
          big: it.anime.jp, bigSub: it.anime.romaji, bigLang: 'ja',
          prompt: t('quizPromptAnime'), promptSub: '🎬 ' + pick(it.scene),
          options: rOpts.map(function (o) {
            var src = o === it.real.jp ? it : aItems.filter(function (x) { return x.real.jp === o; })[0];
            return { main: o, sub: src ? src.real.romaji : '', lang: 'ja' };
          }),
          correct: rOpts.indexOf(it.real.jp),
          explain: it.real.jp + ' (' + it.real.romaji + ') — ' + pick(it.note)
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big" lang="' + esc(q.bigLang || 'ja') + '">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? '<div class="qz-bigsub" lang="ja">' + esc(q.bigSub) + '</div>' : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main"' + (o.lang ? ' lang="' + o.lang + '"' : '') + '>' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub"' + (o.lang ? ' lang="ja"' : '') + '>' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p lang="ja">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🍜', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇯🇵 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ Pro modal & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', patterns: 'proNotePatterns', dialects: 'proNoteDialects', anime: 'proNoteAnime', quiz: 'proNoteQuiz', generic: 'proNoteGeneric' };
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() {
    var m = $('#proModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.classList.remove('modal-open');
  }
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  /* ═══════════════ Events ═══════════════ */
  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // pro pill
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      speak(text, rate);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Kana pills
    var kp = tgt.closest('[data-kana-filter]');
    if (kp) { state.kanaFilter = kp.getAttribute('data-kana-filter'); renderKana(); return; }

    // Kana tile → select + speak
    var kt = tgt.closest('[data-kana]');
    if (kt) {
      var id = kt.getAttribute('data-kana');
      state.kanaSel = id;
      renderKana();
      var ki = kanaById(id);
      if (ki) { speak(ki.kana, 1); pulse($('.kana-tile.is-sel')); }
      return;
    }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) {
      state.survCat = sp.getAttribute('data-surv-cat');
      state.survPage = 1;
      renderSurv();
      return;
    }
    // Pattern level pills
    var pp = tgt.closest('[data-pat-level]');
    if (pp) {
      state.patLevel = pp.getAttribute('data-pat-level');
      state.patPage = 1;
      renderPatterns();
      return;
    }
    // Pattern show more / search clear
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = ''; state.patPage = 1;
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      var pclr = $('#patSearchClear'); if (pclr) pclr.hidden = true;
      return;
    }
    // Locked pattern card click (outside interactive children) opens Pro
    var pcard = tgt.closest('.pat-card.is-locked');
    if (pcard && !tgt.closest('button')) { openPro('patterns'); return; }
    // Survival bookmark star
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    // Survival show more
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    // Search clear
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Locked survival card click (outside interactive children) opens Pro
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Dialect pills
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderDialects(); return; }
    // Dialect accordion toggle
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderDialects();
      return;
    }

    // Quiz start / back / share / option / next
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      if (i === state.quiz.qs[state.quiz.idx].correct) state.quiz.score++;
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (tgt && tgt.id === 'survSearch') {
      state.survQuery = tgt.value || '';
      state.survPage = 1;
      renderSurv();
    }
    if (tgt && tgt.id === 'patSearch') {
      state.patQuery = tgt.value || '';
      state.patPage = 1;
      renderPatterns();
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') closePro();
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function init() {
    // restore settings
    var l = store.get(LS.lang);
    state.lang = (l && LANGS.indexOf(l) !== -1) ? l : 'en';
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();

    document.documentElement.lang = (state.lang === 'zh') ? 'zh-Hant' : state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreak();
    updateProPill();

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopJP = {
    state: state,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    openPro: openPro,
    startQuiz: startQuiz,
    patternData: patternData
  };
})();
