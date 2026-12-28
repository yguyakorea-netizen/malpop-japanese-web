/* MalPop Japanese v1.5 — app logic
   Pure vanilla JS. No external requests, no CDN.
   Data files: data-kana.js · data-survival.js · pack2 · pack3 · pack4 (600 phrases)
               · data-patterns.js · pack3 · pack4 · pack5 (1,000 patterns) · data-dialects.js (260) · data-anime.js (100)
               · data-vocab.js · pack2 · pack3 · pack4 · pack5 · pack6 (3,000 words) · data-vibe.js (50 politeness trios) · data-rizz.js (30 flirting/compliment lines)
               · data-places-30.js (30 places) · data-jfood-30.js (30 dishes)
   v1.5: 🔁 Review Notebook (SRS 1·3·7·14·30) · 🌡️ Vibe Lab Quiz (temperature quiz) · global search 5,100 items
   TTS: Web Speech API (ja-JP) with a safe silent fallback. */
(function () {
  'use strict';

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_jp_lang_v1', phon: 'malpop_jp_phon_v1', pro: 'malpop_jp_pro_v1',
    streak: 'malpop_jp_streak_v1', saved: 'malpop_jp_saved_v1', quiz: 'malpop_jp_quiz_v1',
    quest: 'malpop_jp_quest_v1', vocSaved: 'malpop_jp_vocab_saved_v1', vibeSaved: 'malpop_jp_vibe_saved_v1',
    srs: 'malpop_jp_srs_v1', srsDaily: 'malpop_jp_srs_daily_v1'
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
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    placesRegion: 'all', jfoodCat: 'all',
    saved: {},
    quest: { date: '', listen: 0, save: 0, quiz: 0, done: false },
    gsQuery: '',
    srs: {}, srsFilter: 'due', rvQ: null, rvAnswered: false, rvChosen: -1,
    vq: { q: null, answered: false, chosen: -1, score: 0, total: 0 },
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var PAT_PAGE = 10;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;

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
      wpText: 'jp.malpop.com · v1.5',
      langAria: 'Learner language',
      streakOne: '🔥 Day 1 streak', streakMany: '🔥 {n}-day streak',
      heroTitle: 'Speak real Japanese,<br>one pop at a time.',
      heroSub: '{kana} kana · {voc} vocab · {vb} vibe · {rz} rizz · {surv} survival · {pat} patterns · {dial} dialects · {anime} anime vs real · {pl} places · {jf} J-Food',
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
      dialTitle: 'Dialects — {dial} comparisons', dialSub: 'Tokyo Standard vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Same meaning, totally different vibe.',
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
      proNotePatterns: 'PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.',
      proTitle: 'MalPop Pro', proSub: 'Unlock every PRO word, phrase, pattern, dialect card, anime-vs-real card, vibe set, rizz line, place and J-Food card.',
      priceMonthly: 'Monthly', priceMonthlySub: 'Cancel anytime', priceYearly: 'Yearly', priceYearlySub: '7-day trial at launch · $4.17/mo', saveBadge: 'SAVE 40%', priceLifetime: 'Launch Lifetime', priceLifetimeSub: 'Launch price · keep forever',
      perMo: '/mo', perYr: '/yr', once: 'once',
      proCta: 'Pro opens at Google Play launch', proFine: 'This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.',
      proNoteGeneric: 'PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.',
      proNoteSurvival: 'PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 14 in every category — are open now.',
      proNoteDialects: 'PRO dialect cards ({dialP} of {dial}) unlock with MalPop Pro. {dialS} SAMPLE cards — 5 per region — are open now.',
      proNoteAnime: 'PRO anime-vs-real cards ({animeP} of {anime}) unlock with MalPop Pro. The {animeS} cards marked SAMPLE are open now.',
      proNoteVocab: 'PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.',
      proNoteVibe: 'PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.',
      proNoteRizz: 'PRO rizz lines ({rzP} of {rz}) unlock with MalPop Pro. {rzS} SAMPLE lines — 2 per vibe — are open now.',
      qaUnlock: 'QA preview: unlock everything on this device', qaLock: 'QA preview: lock again',
      proUnlockedToast: 'Pro preview is on — every PRO item is unlocked.', proLockedToast: 'Pro preview off — SAMPLE limits restored.',
      soonToast: 'Pro opens at launch — enjoy the SAMPLE items for now.',
      close: 'Close',
      footTerms: 'Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, anime or any publisher.',
      footPrivacy: 'Privacy Policy', footContact: 'Contact', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.5',
      ttsUnsupported: 'Speech is not available on this browser — read the romaji aloud instead.',
      questTitle: '🔥 Daily 3-Min Quest', questAria: 'Daily 3-minute quest', questProgress: '{n} / 3 done',
      questListen: 'Listen 3 times', questSave: 'Save 1 bookmark', questQuiz: 'Finish 1 quiz',
      questDone: 'Quest complete! 🎉 Come back tomorrow.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})', tabPlaces: '🗾 Places ({pl})', tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Vocab — {voc} essential words', vocSub: '10 categories × 300 high-frequency words. Tap 🔊 to hear the word, then the example phrase at 1.0x or 0.8x. ⭐ saves for later.',
      vocSearch: 'Search Japanese, kana, romaji or your language…', vocAll: 'All · {n}', vocSaved: '⭐ Saved · {n}',
      vocCount: '{n} words', vocCountOne: '1 word', vocExLabel: 'EXAMPLE',
      vocEmptySearch: 'No words match your search. Try another word.', vocEmptySaved: 'No saved words yet — tap ⭐ on any word to keep it here.', vocEmptyCat: 'No words in this category yet.',
      proNoteVocab: 'PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.',
      vibeTitle: 'Vibe Slider — {vb} politeness trios', vibeSub: 'One situation at three social temperatures: casual → polite → keigo. Drag the slider and hear the difference.',
      vibeSegAria: 'Vibe section', vibeSegSlider: '🌡️ Slider · {vb}', vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situations', vibeCountOne: '1 situation', vibeEmpty: 'No situations in this category yet.',
      vibeLvCasual: 'Lv 1 · Casual', vibeLvPolite: 'Lv 2 · Polite', vibeLvKeigo: 'Lv 3 · Keigo',
      vibeLvCasualSub: 'friends · casual', vibeLvPoliteSub: 'everyday · travel standard', vibeLvKeigoSub: 'formal · business',
      vibeSliderAria: 'Politeness level: casual, polite or keigo',
      proNoteVibe: 'PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.',
      rizzTitle: '💘 Flirting & Compliments — {rz} lines', rizzSub: 'Tasteful, PG-rated compliments and playful openers in 3 vibes: Cute / Casual · Smooth / Polite · J-Drama Style. Each card tells you when to use it — and when not to.',
      rizzAll: 'All · {n}', rizzSaved: '⭐ Saved · {n}', rizzCount: '{n} lines', rizzCountOne: '1 line', rizzTip: 'WHEN TO USE', rizzEmpty: 'No lines in this vibe yet.',
      proNoteRizz: 'PRO rizz lines ({rzP} of {rz}) unlock with MalPop Pro. {rzS} SAMPLE lines — 2 per vibe — are open now.',
      loop3: '🔁 3x', loop3Aria: 'Play 3 times: 1.0x, 0.8x, 1.0x', loopStopAria: 'Stop repeat',
      gsBtn: 'Search', gsOpenAria: 'Search all words and phrases', gsTitle: 'Search everything',
      gsHint: 'One search across Vocab · Survival · Patterns · Dialects · Anime vs Real · Vibe · Rizz · Places · J-Food.',
      gsPlaceholder: 'Japanese, romaji, kana or your language…', gsTip: 'Tap 🔊 1.0x / 🐢 0.8x to hear it',
      gsEmpty: 'Type a word in Japanese, romaji, kana or English.', gsNoResults: 'No matches for “{q}”. Try a shorter word.',
      gsCount: '{n} matches', gsCountOne: '1 match', gsJump: 'Open in tab →',
      gsTypeVocab: 'Vocab', gsTypeSurvival: 'Survival', gsTypePatterns: 'Patterns', gsTypeDialects: 'Dialects', gsTypeAnime: 'Anime vs Real', gsTypeVibe: 'Vibe Slider', gsTypeRizz: 'Rizz', gsTypePlaces: 'Places', gsTypeJfood: 'J-Food',
      gsMore: '+{n} more in this tab — open a result or try a narrower search',
      placesAll: 'All · {n}', placesCount: '{n} places', placesCountOne: '1 place', placesEmpty: 'No places in this region yet.',
      placesSummary: 'OVERVIEW', placesPhrase: 'LOCAL PHRASE', placesTransit: 'GETTING THERE', placesBest: 'BEST TIME',
      jfoodAll: 'All · {n}', jfoodCount: '{n} dishes', jfoodCountOne: '1 dish', jfoodEmpty: 'No dishes in this category yet.',
      jfoodOrder: 'HOW TO ORDER', jfoodToppings: 'TOPPINGS & EXTRAS', jfoodCheck: 'ALLERGY & SPICE CHECK', jfoodTip: 'HOW TO EAT', jfoodSpice: 'Spice', jfoodAllergens: 'ALLERGENS',
      tabReview: 'Review', tabReviewBadge: 'Review ({n})',
      rvTitle: 'Review Notebook — remember it for good', rvSub: 'Smart spaced review (SRS). Anything you miss in a quiz, or tap 🔁 on to add, comes back after 1 · 3 · 7 · 14 · 30 days. Correct answers level up; a miss resets to 1 day.',
      rvPillDue: 'Due today · {n}', rvPillAll: 'All notes · {n}', rvPillSoon: 'Upcoming · {n}',
      rvEmpty: 'Nothing to review yet. Miss a quiz question or tap 🔁 on any card to add it here.',
      rvBadgeToday: 'Today · {n} to review', rvBadgeNone: 'All caught up!',
      rvPromptMeaning: 'What does this mean?', rvPromptJp: 'Which Japanese matches this meaning?',
      rvCorrect: 'Correct — moved up to box {b}!', rvWrong: 'Not quite — back to a 1-day review.',
      rvNext: 'Next →', rvAgain: 'Review again', rvStart: 'Start review',
      rvBox: 'Box {b}', rvDue: 'Due {d}', rvDueToday: 'Due today', rvAddAria: 'Add to Review Notebook',
      rvSavedOn: 'Added to Review Notebook 🔁', rvSavedOff: 'Removed from Review Notebook',
      rvFreeNote: '10 reviews a day on the basic plan · unlimited with Pro',
      vqTitle: 'Vibe Lab Quiz — guess the temperature', vqSub: 'Read the scene, pick Casual · Polite · Keigo and see why. Wrong answers go straight into your Review Notebook.',
      vqPick: 'Which temperature is this sentence?', vqPickJp: 'Which sentence fits this temperature?', vqCasual: 'Casual / plain', vqPolite: 'Polite', vqKeigo: 'Keigo (extra polite)',
      vqCorrect: 'Correct!', vqWrong: 'Not this one', vqNext: 'Next question →', vqScore: 'Score {s} / {n}', vqAgain: 'New quiz',
      vqNote: 'Why?', vqListen: 'Listen', vqAutoSrs: 'added to Review Notebook 🔁',
      vibeSegQuiz: '🌡️ Quiz · {vb}',
      placesTitle: 'Japan Top 30 Must-See Places', placesSub: 'Tokyo · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Day Trips · Hokuriku · Chubu · Chugoku & Setouchi · Kyushu. 4-language summary, a local phrase you can actually use, and transit tips.',
      jfoodTitle: 'J-Food 30 — Must-Eat Dishes & How to Order', jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki and more. Order phrase, toppings, allergy/spice check and eating tips in 4 languages.',
      proNotePlaces: 'PRO places ({plP} of {pl}) unlock with MalPop Pro. {plS} SAMPLE places are open now.',
      proNoteJfood: 'PRO dishes ({jfP} of {jf}) unlock with MalPop Pro. {jfS} SAMPLE dishes are open now.',
    },
    ko: {
      wpText: 'jp.malpop.com · v1.5',
      langAria: '학습 언어',
      streakOne: '🔥 1일 연속', streakMany: '🔥 {n}일 연속',
      heroTitle: '진짜 일본어를,<br>한 음씩.',
      heroSub: '가나 {kana}자 · 단어 {voc}개 · 말투 {vb} · 리즈 {rz} · 생존 {surv}문장 · 패턴 {pat}개 · 방언 {dial} · 애니 vs 현실 {anime} · 명소 {pl}곳 · J-푸드 {jf}',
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
      dialTitle: '방언 비교 — {dial}가지', dialSub: '도쿄 표준어 vs 오사카 · 교토 · 하카타 · 홋카이도 · 나고야 · 히로시마 · 오키나와 · 도호쿠. 같은 뜻, 완전히 다른 분위기.',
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
      proNotePatterns: 'PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열려요. SAMPLE {patS}개는 지금 열려 있어요.',
      proTitle: 'MalPop Pro', proSub: '모든 PRO 단어, 문장, 패턴, 방언 카드, 애니 vs 현실 카드, 말투 세트, 리즈 멘트, 명소와 J-푸드 카드를 열어요.',
      priceMonthly: '월간', priceMonthlySub: '언제든 해지', priceYearly: '연간', priceYearlySub: '출시 시 7일 체험 · 월 $4.17', saveBadge: '40% 할인', priceLifetime: '출시 평생권', priceLifetimeSub: '출시가 · 영구 소장',
      perMo: '/월', perYr: '/년', once: '1회',
      proCta: 'Pro는 Google Play 출시와 함께 열려요', proFine: '이 웹 미리보기는 자유롭게 둘러볼 수 있어요. 앱 출시 시 Google Play 결제로 Pro가 열립니다.',
      proNoteGeneric: 'PRO 항목은 출시 시 MalPop Pro로 열려요. SAMPLE 표시된 내용은 지금 바로 볼 수 있어요.',
      proNoteSurvival: 'PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열려요. SAMPLE {survS}개(카테고리마다 14개)는 지금 열려 있어요.',
      proNoteDialects: 'PRO 방언 카드({dial}개 중 {dialP}개)는 MalPop Pro로 열려요. SAMPLE {dialS}개(지역마다 5개)는 지금 열려 있어요.',
      proNoteAnime: 'PRO 애니 vs 현실 카드({anime}개 중 {animeP}개)는 MalPop Pro로 열려요. SAMPLE 표시가 붙은 {animeS}개 카드는 지금 열려 있어요.',
      proNoteVocab: 'PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열려요. SAMPLE {vocS}개는 지금 열려 있어요.',
      proNoteVibe: 'PRO 말투 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열려요. SAMPLE {vbS}개(카테고리마다 첫 상황)는 지금 열려 있어요.',
      proNoteRizz: 'PRO 멘트({rz}개 중 {rzP}개)는 MalPop Pro로 열려요. SAMPLE {rzS}개(분위기마다 2개)는 지금 열려 있어요.',
      qaUnlock: 'QA 미리보기: 이 기기에서 전부 잠금 해제', qaLock: 'QA 미리보기: 다시 잠금',
      proUnlockedToast: 'Pro 미리보기가 켜졌어요 — 모든 PRO 항목이 열렸어요.', proLockedToast: 'Pro 미리보기를 껐어요 — SAMPLE 제한이 돌아왔어요.',
      soonToast: 'Pro는 출시와 함께 열려요 — 지금은 SAMPLE 항목을 즐겨 주세요.',
      close: '닫기',
      footTerms: '약관: 교육용 미리보기입니다. SAMPLE 항목은 누구나 볼 수 있고 PRO 항목은 MalPop Pro로 열려요. 모든 문장은 직접 만든 오리지널 콘텐츠이며 교재·애니·출판사의 글을 복제하지 않았어요.',
      footPrivacy: '개인정보처리방침', footContact: '문의', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.5',
      ttsUnsupported: '이 브라우저에서는 음성 재생이 안 돼요 — 로마자를 소리 내어 읽어 보세요.',
      questTitle: '🔥 오늘의 3분 퀘스트', questAria: '오늘의 3분 퀘스트', questProgress: '{n} / 3 완료',
      questListen: '3번 듣기', questSave: '북마크 1개 저장', questQuiz: '퀴즈 1개 완료',
      questDone: '퀘스트 완료! 🎉 내일 또 만나요.',
      tabVocab: '📚 단어 ({voc})', tabVibe: '🌡️ 말투 ({vb})', tabPlaces: '🗾 명소 ({pl})', tabJfood: '🍜 J-푸드 ({jf})',
      vocTitle: '단어장 — 필수 일본어 {voc}개', vocSub: '10개 카테고리 × 300개 고빈도 단어. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐는 저장.',
      vocSearch: '일본어·가나·로마자·내 언어로 검색…', vocAll: '전체 · {n}', vocSaved: '⭐ 저장 · {n}',
      vocCount: '{n}개 단어', vocCountOne: '1개 단어', vocExLabel: '예문',
      vocEmptySearch: '검색 결과가 없어요. 다른 단어로 찾아보세요.', vocEmptySaved: '저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기에 모여요.', vocEmptyCat: '이 카테고리에는 아직 단어가 없어요.',
      proNoteVocab: 'PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열려요. SAMPLE {vocS}개는 지금 열려 있어요.',
      vibeTitle: '말투 슬라이더 — {vb}개 3단계 세트', vibeSub: '한 상황을 세 가지 온도로: 반말 → 정중 → 격식. 슬라이더를 움직이며 차이를 들어 보세요.',
      vibeSegAria: '말투 섹션', vibeSegSlider: '🌡️ 슬라이더 · {vb}', vibeSegRizz: '💘 리즈 · {rz}',
      vibeCount: '{n}개 상황', vibeCountOne: '1개 상황', vibeEmpty: '이 카테고리에는 아직 상황이 없어요.',
      vibeLvCasual: 'Lv 1 · 반말', vibeLvPolite: 'Lv 2 · 정중', vibeLvKeigo: 'Lv 3 · 격식',
      vibeLvCasualSub: '친구·가까운 사이', vibeLvPoliteSub: '일상·여행 표준', vibeLvKeigoSub: '격식·비즈니스',
      vibeSliderAria: '말투 온도: 반말, 정중, 격식',
      proNoteVibe: 'PRO 말투 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열려요. SAMPLE {vbS}개(카테고리마다 첫 상황)는 지금 열려 있어요.',
      rizzTitle: '💘 작업·호감 멘트 — {rz}개', rizzSub: '건전하고 세련된 칭찬과 가벼운 첫 멘트, 3가지 분위기: 귀엽고 캐주얼 · 세련된 정중함 · 일드 감성. 언제 쓰고 언제 피할지도 알려 줘요.',
      rizzAll: '전체 · {n}', rizzSaved: '⭐ 저장 · {n}', rizzCount: '{n}개 멘트', rizzCountOne: '1개 멘트', rizzTip: '사용 팁', rizzEmpty: '이 분위기에는 아직 멘트가 없어요.',
      proNoteRizz: 'PRO 멘트({rz}개 중 {rzP}개)는 MalPop Pro로 열려요. SAMPLE {rzS}개(분위기마다 2개)는 지금 열려 있어요.',
      loop3: '🔁 3회', loop3Aria: '3번 연속 듣기: 1.0x, 0.8x, 1.0x', loopStopAria: '반복 정지',
      gsBtn: '단어 찾기', gsOpenAria: '모든 단어와 문장 검색', gsTitle: '전체 검색',
      gsHint: '단어 · 생존 회화 · 패턴 · 방언 · 애니 vs 현실 · 말투 · 리즈 · 명소 · J-푸드를 한 번에 검색해요.',
      gsPlaceholder: '일본어·로마자·가나·내 언어로 검색…', gsTip: '🔊 1.0x / 🐢 0.8x를 누르면 들려요',
      gsEmpty: '일본어·로마자·가나·한국어로 단어를 입력해 보세요.', gsNoResults: '“{q}” 검색 결과가 없어요. 짧은 단어로 다시 검색해 보세요.',
      gsCount: '{n}개 결과', gsCountOne: '1개 결과', gsJump: '탭에서 열기 →',
      gsTypeVocab: '단어', gsTypeSurvival: '생존 회화', gsTypePatterns: '패턴', gsTypeDialects: '방언', gsTypeAnime: '애니 vs 현실', gsTypeVibe: '말투 슬라이더', gsTypeRizz: '리즈', gsTypePlaces: '명소', gsTypeJfood: 'J-푸드',
      gsMore: '이 탭에 {n}개 더 있어요 — 결과를 열거나 검색어를 좁혀 보세요',
      placesAll: '전체 · {n}', placesCount: '{n}곳', placesCountOne: '1곳', placesEmpty: '이 지역에는 아직 명소가 없어요.',
      placesSummary: '요약', placesPhrase: '현지 실전 한마디', placesTransit: '이동 팁', placesBest: '추천 시간',
      jfoodAll: '전체 · {n}', jfoodCount: '{n}가지', jfoodCountOne: '1가지', jfoodEmpty: '이 분류에는 아직 음식이 없어요.',
      jfoodOrder: '주문법', jfoodToppings: '토핑·추가', jfoodCheck: '알레르기·매운맛 체크', jfoodTip: '먹는 법', jfoodSpice: '매운맛', jfoodAllergens: '알레르기',
      tabReview: '복습', tabReviewBadge: '복습 ({n})',
      rvTitle: '복습 노트북 — 오답노트(SRS)', rvSub: '간격 반복 학습(SRS). 퀴즈에서 틀리거나 카드의 🔁 버튼으로 담은 항목이 1·3·7·14·30일 간격으로 다시 나와요. 맞히면 다음 단계로 승급, 틀리면 1일로 리셋.',
      rvPillDue: '오늘 복습 · {n}', rvPillAll: '전체 노트 · {n}', rvPillSoon: '예정 · {n}',
      rvEmpty: '아직 복습할 항목이 없어요. 퀴즈에서 틀리거나 카드의 🔁 버튼으로 담아 보세요.',
      rvBadgeToday: '오늘 복습할 {n}개', rvBadgeNone: '오늘 복습 완료!',
      rvPromptMeaning: '이 단어·표현의 뜻은?', rvPromptJp: '이 뜻에 맞는 일본어는?',
      rvCorrect: '정답! {b}단계로 올라갔어요.', rvWrong: '아쉬워요 — 내일 다시 복습해요.',
      rvNext: '다음 →', rvAgain: '한 번 더', rvStart: '복습 시작',
      rvBox: '{b}단계', rvDue: '{d} 예정', rvDueToday: '오늘', rvAddAria: '복습 노트북에 담기',
      rvSavedOn: '복습 노트북에 담았어요 🔁', rvSavedOff: '복습 노트북에서 뺐어요',
      rvFreeNote: '기본 플랜은 하루 10개 복습 · Pro는 무제한',
      vqTitle: '말투 온도 퀴즈', vqSub: '상황을 읽고 친근·반말 / 정중 / 극존칭(경어)을 고르면 왜 그런지 설명해 드려요. 틀린 항목은 복습 노트북에 자동 저장.',
      vqPick: '이 문장의 말투 온도는?', vqPickJp: '이 온도에 맞는 문장은?', vqCasual: '친근·반말', vqPolite: '정중', vqKeigo: '극존칭(경어)',
      vqCorrect: '정답!', vqWrong: '이게 아니에요', vqNext: '다음 문제 →', vqScore: '{s} / {n}', vqAgain: '새 퀴즈',
      vqNote: '왜?', vqListen: '듣기', vqAutoSrs: '복습 노트북에 자동 저장 🔁',
      vibeSegQuiz: '🌡️ 온도 퀴즈',
      placesTitle: '일본 필수 명소 TOP 30', placesSub: '도쿄 · 교토 · 오사카 · 후쿠오카 · 홋카이도 · 오키나와 · 근교 여행 · 호쿠리쿠 · 주부 · 주고쿠·세토우치 · 규슈. 4개 언어 요약, 현지에서 바로 쓰는 한마디, 이동 팁까지.',
      jfoodTitle: 'J-푸드 30 — 꼭 먹어야 할 일본 음식과 주문법', jfoodSub: '라멘 · 스시 · 오야코동 · 몬자야키 · 모쓰나베 · 도라야키 등. 주문법, 토핑, 알레르기·매운맛 체크, 먹는 법을 4개 언어로.',
      proNotePlaces: 'PRO 명소({pl}곳 중 {plP}곳)는 MalPop Pro로 열려요. SAMPLE {plS}곳은 지금 열려 있어요.',
      proNoteJfood: 'PRO 음식({jf}개 중 {jfP}개)은 MalPop Pro로 열려요. SAMPLE {jfS}개는 지금 열려 있어요.',
    },
    es: {
      wpText: 'jp.malpop.com · v1.5',
      langAria: 'Idioma de estudio',
      streakOne: '🔥 Racha de 1 día', streakMany: '🔥 Racha de {n} días',
      heroTitle: 'Habla japonés de verdad,<br>pop a pop.',
      heroSub: '{kana} kana · {voc} vocabulario · {vb} vibe · {rz} rizz · {surv} de supervivencia · {pat} patrones · {dial} dialectos · {anime} anime vs realidad · {pl} lugares · {jf} J-Food',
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
      dialTitle: 'Dialectos — {dial} comparaciones', dialSub: 'Japonés estándar de Tokio vs Osaka · Kioto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Mismo significado, otra vibra.',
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
      proNotePatterns: 'Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE ya están abiertos.',
      proTitle: 'MalPop Pro', proSub: 'Desbloquea cada palabra, frase, patrón, tarjeta de dialecto, anime-vs-real, trío de vibe, frase de rizz y tarjeta de lugar y J-Food PRO.',
      priceMonthly: 'Mensual', priceMonthlySub: 'Cancela cuando quieras', priceYearly: 'Anual', priceYearlySub: 'Prueba de 7 días al lanzarse · $4.17/mes', saveBadge: 'AHORRA 40%', priceLifetime: 'Vitalicio de lanzamiento', priceLifetimeSub: 'Precio de lanzamiento · para siempre',
      perMo: '/mes', perYr: '/año', once: 'único',
      proCta: 'Pro abre con el lanzamiento en Google Play', proFine: 'Esta vista previa web es libre de explorar. Pro se desbloquea con la facturación de Google Play cuando salga la app.',
      proNoteGeneric: 'Los elementos PRO se desbloquean con MalPop Pro al lanzarse. Todo lo marcado como SAMPLE ya es tuyo.',
      proNoteSurvival: 'Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 14 por categoría — ya están abiertas.',
      proNoteDialects: 'Las tarjetas de dialecto PRO ({dialP} de {dial}) se desbloquean con MalPop Pro. {dialS} SAMPLE — 5 por región — ya están abiertas.',
      proNoteAnime: 'Las tarjetas anime-vs-real PRO ({animeP} de {anime}) se desbloquean con MalPop Pro. Las {animeS} tarjetas marcadas SAMPLE ya están abiertas.',
      proNoteVocab: 'Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE ya están abiertas.',
      proNoteVibe: 'Los tríos PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} SAMPLE — el primero de cada categoría — ya están abiertos.',
      proNoteRizz: 'Las frases PRO ({rzP} de {rz}) se desbloquean con MalPop Pro. {rzS} SAMPLE — 2 por vibra — ya están abiertas.',
      qaUnlock: 'Vista previa QA: desbloquear todo en este dispositivo', qaLock: 'Vista previa QA: bloquear de nuevo',
      proUnlockedToast: 'Vista previa Pro activada: todo el contenido PRO está abierto.', proLockedToast: 'Vista previa Pro desactivada: vuelven los límites SAMPLE.',
      soonToast: 'Pro abre en el lanzamiento: disfruta por ahora de los elementos SAMPLE.',
      close: 'Cerrar',
      footTerms: 'Términos: vista previa educativa. Los elementos SAMPLE son de acceso libre; los PRO se desbloquean con MalPop Pro. Todas las frases son contenido original, no copiado de libros, anime ni editoriales.',
      footPrivacy: 'Política de privacidad', footContact: 'Contacto', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.5',
      ttsUnsupported: 'La voz no está disponible en este navegador: lee el romaji en voz alta.',
      questTitle: '🔥 Misión diaria de 3 min', questAria: 'Misión diaria de 3 minutos', questProgress: '{n} / 3 hechas',
      questListen: 'Escuchar 3 veces', questSave: 'Guardar 1 favorito', questQuiz: 'Completar 1 quiz',
      questDone: '¡Misión completada! 🎉 Vuelve mañana.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})', tabPlaces: '🗾 Lugares ({pl})', tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Vocab — {voc} palabras esenciales', vocSub: '10 categorías × 300 palabras frecuentes. Toca 🔊 para oír la palabra y la frase de ejemplo a 1.0x o 0.8x. ⭐ guarda para después.',
      vocSearch: 'Busca en japonés, kana, romaji o tu idioma…', vocAll: 'Todas · {n}', vocSaved: '⭐ Guardadas · {n}',
      vocCount: '{n} palabras', vocCountOne: '1 palabra', vocExLabel: 'EJEMPLO',
      vocEmptySearch: 'Ninguna palabra coincide con tu búsqueda. Prueba otra.', vocEmptySaved: 'Aún no tienes palabras guardadas: toca ⭐ en cualquier palabra.', vocEmptyCat: 'Todavía no hay palabras en esta categoría.',
      proNoteVocab: 'Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE ya están abiertas.',
      vibeTitle: 'Vibe Slider — {vb} tríos de cortesía', vibeSub: 'Una situación en tres temperaturas sociales: informal → cortés → keigo. Desliza y escucha la diferencia.',
      vibeSegAria: 'Sección vibe', vibeSegSlider: '🌡️ Deslizador · {vb}', vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situaciones', vibeCountOne: '1 situación', vibeEmpty: 'Aún no hay situaciones en esta categoría.',
      vibeLvCasual: 'Nv 1 · Informal', vibeLvPolite: 'Nv 2 · Cortés', vibeLvKeigo: 'Nv 3 · Keigo',
      vibeLvCasualSub: 'amigos · informal', vibeLvPoliteSub: 'día a día · viaje', vibeLvKeigoSub: 'formal · negocios',
      vibeSliderAria: 'Nivel de cortesía: informal, cortés o keigo',
      proNoteVibe: 'Los tríos PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} SAMPLE — el primero de cada categoría — ya están abiertos.',
      rizzTitle: '💘 Flirteo y cumplidos — {rz} frases', rizzSub: 'Cumplidos y aperturas juguetonas, aptas para todo público, en 3 vibraciones: Tierno / Casual · Elegante / Cortés · Estilo dorama. Cada tarjeta dice cuándo usarla… y cuándo no.',
      rizzAll: 'Todas · {n}', rizzSaved: '⭐ Guardadas · {n}', rizzCount: '{n} frases', rizzCountOne: '1 frase', rizzTip: 'CUÁNDO USARLO', rizzEmpty: 'Aún no hay frases en esta vibra.',
      proNoteRizz: 'Las frases PRO ({rzP} de {rz}) se desbloquean con MalPop Pro. {rzS} SAMPLE — 2 por vibra — ya están abiertas.',
      loop3: '🔁 3x', loop3Aria: 'Reproducir 3 veces: 1.0x, 0.8x, 1.0x', loopStopAria: 'Detener repetición',
      gsBtn: 'Buscar', gsOpenAria: 'Buscar todas las palabras y frases', gsTitle: 'Buscar en todo',
      gsHint: 'Una búsqueda en Vocab · Supervivencia · Patrones · Dialectos · Anime vs Real · Vibe · Rizz · Lugares · J-Food.',
      gsPlaceholder: 'Japonés, romaji, kana o tu idioma…', gsTip: 'Toca 🔊 1.0x / 🐢 0.8x para oírlo',
      gsEmpty: 'Escribe una palabra en japonés, romaji, kana o español.', gsNoResults: 'No hay resultados para «{q}». Prueba con una palabra más corta.',
      gsCount: '{n} resultados', gsCountOne: '1 resultado', gsJump: 'Abrir en pestaña →',
      gsTypeVocab: 'Vocab', gsTypeSurvival: 'Supervivencia', gsTypePatterns: 'Patrones', gsTypeDialects: 'Dialectos', gsTypeAnime: 'Anime vs Real', gsTypeVibe: 'Vibe Slider', gsTypeRizz: 'Rizz', gsTypePlaces: 'Lugares', gsTypeJfood: 'J-Food',
      gsMore: '+{n} más en esta pestaña — abre un resultado o busca de nuevo',
      placesAll: 'Todos · {n}', placesCount: '{n} lugares', placesCountOne: '1 lugar', placesEmpty: 'Aún no hay lugares en esta región.',
      placesSummary: 'RESUMEN', placesPhrase: 'FRASE LOCAL', placesTransit: 'CÓMO LLEGAR', placesBest: 'MEJOR MOMENTO',
      jfoodAll: 'Todos · {n}', jfoodCount: '{n} platos', jfoodCountOne: '1 plato', jfoodEmpty: 'Aún no hay platos en esta categoría.',
      jfoodOrder: 'CÓMO PEDIR', jfoodToppings: 'TOPPINGS Y EXTRAS', jfoodCheck: 'ALÉRGENOS Y PICANTE', jfoodTip: 'CÓMO COMERLO', jfoodSpice: 'Picante', jfoodAllergens: 'ALÉRGENOS',
      tabReview: 'Repaso', tabReviewBadge: 'Repaso ({n})',
      rvTitle: 'Cuaderno de repaso (SRS)', rvSub: 'Repaso espaciado: lo que fallas en un quiz o añades con 🔁 vuelve a los 1 · 3 · 7 · 14 · 30 días. Acertar sube de nivel; fallar reinicia a 1 día.',
      rvPillDue: 'Para hoy · {n}', rvPillAll: 'Todas las notas · {n}', rvPillSoon: 'Próximas · {n}',
      rvEmpty: 'Todavía no hay nada que repasar. Falla una pregunta del quiz o pulsa 🔁 en una tarjeta para añadirla.',
      rvBadgeToday: 'Hoy · {n} por repasar', rvBadgeNone: '¡Todo al día!',
      rvPromptMeaning: '¿Qué significa esto?', rvPromptJp: '¿Qué japonés corresponde a este significado?',
      rvCorrect: '¡Correcto! Subes a la caja {b}.', rvWrong: 'Casi — vuelve al repaso de 1 día.',
      rvNext: 'Siguiente →', rvAgain: 'Repasar otra vez', rvStart: 'Empezar repaso',
      rvBox: 'Caja {b}', rvDue: 'Toca {d}', rvDueToday: 'Hoy', rvAddAria: 'Añadir al cuaderno de repaso',
      rvSavedOn: 'Añadido al cuaderno de repaso 🔁', rvSavedOff: 'Quitado del cuaderno de repaso',
      rvFreeNote: '10 repasos al día en el plan básico · ilimitados con Pro',
      vqTitle: 'Quiz de temperatura (Vibe Lab)', vqSub: 'Lee la escena, elige Informal · Cortés · Keigo y mira por qué. Los fallos entran en tu cuaderno de repaso.',
      vqPick: '¿Qué temperatura tiene esta frase?', vqPickJp: '¿Qué frase encaja con esta temperatura?', vqCasual: 'Informal', vqPolite: 'Cortés', vqKeigo: 'Keigo (muy cortés)',
      vqCorrect: '¡Correcto!', vqWrong: 'No es esa', vqNext: 'Siguiente pregunta →', vqScore: 'Puntos {s} / {n}', vqAgain: 'Nuevo quiz',
      vqNote: '¿Por qué?', vqListen: 'Escuchar', vqAutoSrs: 'añadido al cuaderno de repaso 🔁',
      vibeSegQuiz: '🌡️ Quiz · {vb}',
      placesTitle: '30 lugares imprescindibles de Japón', placesSub: 'Tokio · Kioto · Osaka · Fukuoka · Hokkaido · Okinawa · Excursiones · Hokuriku · Chubu · Chugoku y Setouchi · Kyushu. Resumen en 4 idiomas, una frase local y consejos de transporte.',
      jfoodTitle: 'J-Food 30 — platos imprescindibles y cómo pedirlos', jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki y más. Frase para pedir, toppings, alérgenos y picante, y cómo comerlo en 4 idiomas.',
      proNotePlaces: 'Los lugares PRO ({plP} de {pl}) se desbloquean con MalPop Pro. {plS} lugares SAMPLE ya están abiertos.',
      proNoteJfood: 'Los platos PRO ({jfP} de {jf}) se desbloquean con MalPop Pro. {jfS} platos SAMPLE ya están abiertos.',
    },
    zh: {
      wpText: 'jp.malpop.com · v1.5',
      langAria: '學習語言',
      streakOne: '🔥 連續 1 天', streakMany: '🔥 連續 {n} 天',
      heroTitle: '開口說真正的日語，<br>一次一個音。',
      heroSub: '假名 {kana} 個 · 單字 {voc} 個 · 語氣 {vb} 組 · 撩人金句 {rz} 句 · 旅遊生存 {surv} 句 · 句型 {pat} 個 · 方言 {dial} · 動漫 vs 現實 {anime} · 景點 {pl} 處 · 日式美食 {jf}',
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
      dialTitle: '方言比較 — {dial} 組', dialSub: '東京標準語 vs 大阪 · 京都 · 博多 · 北海道 · 名古屋 · 廣島 · 沖繩 · 東北。同樣的意思，完全不同的語氣。',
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
      proNotePatterns: 'PRO 句型（{pat} 個中的 {patP} 個）以 MalPop Pro 解鎖。SAMPLE {patS} 個現在就開放。',
      proTitle: 'MalPop Pro', proSub: '解鎖所有 PRO 單字、句子、句型、方言卡、動漫 vs 現實卡、語氣組、撩人金句、景點與日式美食卡。',
      priceMonthly: '月繳', priceMonthlySub: '隨時可取消', priceYearly: '年繳', priceYearlySub: '上市時 7 天試用 · 每月 $4.17', saveBadge: '省 40%', priceLifetime: '上市終身版', priceLifetimeSub: '上市價 · 永久擁有',
      perMo: '/月', perYr: '/年', once: '一次',
      proCta: 'Pro 將隨 Google Play 上市開放', proFine: '這個網頁預覽可自由瀏覽。App 上市後將透過 Google Play 結帳開放 Pro。',
      proNoteGeneric: 'PRO 內容會在上市時以 MalPop Pro 解鎖。標示 SAMPLE 的內容現在就能看。',
      proNoteSurvival: 'PRO 句子（{surv} 句中的 {survP} 句）以 MalPop Pro 解鎖。SAMPLE {survS} 句（每個分類 14 句）現在就開放。',
      proNoteDialects: 'PRO 方言卡（{dial} 張中的 {dialP} 張）以 MalPop Pro 解鎖。SAMPLE {dialS} 張（每個地區 5 張）現在就開放。',
      proNoteAnime: 'PRO 動漫 vs 現實卡（{anime} 張中的 {animeP} 張）以 MalPop Pro 解鎖。標示 SAMPLE 的 {animeS} 張現在就開放。',
      proNoteVocab: 'PRO 單字（{voc} 個中的 {vocP} 個）以 MalPop Pro 解鎖。SAMPLE {vocS} 個現在就開放。',
      proNoteVibe: 'PRO 語氣組（{vb} 組中的 {vbP} 組）以 MalPop Pro 解鎖。SAMPLE {vbS} 組（每個分類的第一個）現在就開放。',
      proNoteRizz: 'PRO 金句（{rz} 句中的 {rzP} 句）以 MalPop Pro 解鎖。SAMPLE {rzS} 句（每種風格 2 句）現在就開放。',
      qaUnlock: 'QA 預覽：在這台裝置解鎖全部內容', qaLock: 'QA 預覽：重新上鎖',
      proUnlockedToast: '已開啟 Pro 預覽 — 所有 PRO 內容都已解鎖。', proLockedToast: '已關閉 Pro 預覽 — 恢復 SAMPLE 限制。',
      soonToast: 'Pro 將在上市時開放 — 現在先享受 SAMPLE 內容吧。',
      close: '關閉',
      footTerms: '條款：教育用途預覽。SAMPLE 內容可自由瀏覽，PRO 內容以 MalPop Pro 解鎖。所有句子皆為原創內容，未複製任何教材、動漫或出版社的文字。',
      footPrivacy: '隱私權政策', footContact: '聯絡我們', footCopy: '© 2026 Onvia Trading Inc. · MalPop Japanese v1.5',
      ttsUnsupported: '這個瀏覽器無法播放語音 — 請試著把羅馬拼音念出來。',
      questTitle: '🔥 每日 3 分鐘任務', questAria: '每日 3 分鐘任務', questProgress: '{n} / 3 完成',
      questListen: '聽 3 次', questSave: '收藏 1 個單字', questQuiz: '完成 1 次測驗',
      questDone: '任務完成！🎉 明天再來。',
      tabVocab: '📚 單字 ({voc})', tabVibe: '🌡️ 語氣 ({vb})', tabPlaces: '🗾 景點 ({pl})', tabJfood: '🍜 日式美食 ({jf})',
      vocTitle: '單字庫 — 必備日語 {voc} 字', vocSub: '10 個分類 × 300 個高頻字。點 🔊 聽單字，再用 1.0x／0.8x 聽例句。⭐ 可以收藏。',
      vocSearch: '搜尋日文、假名、羅馬拼音或你的語言…', vocAll: '全部 · {n}', vocSaved: '⭐ 已收藏 · {n}',
      vocCount: '{n} 個單字', vocCountOne: '1 個單字', vocExLabel: '例句',
      vocEmptySearch: '找不到符合的單字，換個關鍵字試試。', vocEmptySaved: '還沒有收藏的單字 — 點單字上的 ⭐ 就會出現在這裡。', vocEmptyCat: '這個分類還沒有單字。',
      proNoteVocab: 'PRO 單字（{voc} 個中的 {vocP} 個）以 MalPop Pro 解鎖。SAMPLE {vocS} 個現在就開放。',
      vibeTitle: '語氣滑桿 — {vb} 組禮貌程度', vibeSub: '同一情境的三種社交溫度：常體 → 禮貌 → 敬語。拖動滑桿聽聽差別。',
      vibeSegAria: '語氣區', vibeSegSlider: '🌡️ 滑桿 · {vb}', vibeSegRizz: '💘 撩人金句 · {rz}',
      vibeCount: '{n} 個情境', vibeCountOne: '1 個情境', vibeEmpty: '這個分類還沒有情境。',
      vibeLvCasual: 'Lv 1 · 常體', vibeLvPolite: 'Lv 2 · 禮貌', vibeLvKeigo: 'Lv 3 · 敬語',
      vibeLvCasualSub: '朋友 · 輕鬆', vibeLvPoliteSub: '日常 · 旅行標準', vibeLvKeigoSub: '正式 · 商務',
      vibeSliderAria: '禮貌程度：常體、禮貌或敬語',
      proNoteVibe: 'PRO 語氣組（{vb} 組中的 {vbP} 組）以 MalPop Pro 解鎖。SAMPLE {vbS} 組（每個分類的第一個）現在就開放。',
      rizzTitle: '💘 撩人金句・讚美 — {rz} 句', rizzSub: '得體又健康的讚美與俏皮開場，三種風格：可愛・輕鬆 · 得體・禮貌 · 日劇情懷。每張卡都告訴你何時能用、何時別用。',
      rizzAll: '全部 · {n}', rizzSaved: '⭐ 已收藏 · {n}', rizzCount: '{n} 句', rizzCountOne: '1 句', rizzTip: '使用時機', rizzEmpty: '這個風格還沒有金句。',
      proNoteRizz: 'PRO 金句（{rz} 句中的 {rzP} 句）以 MalPop Pro 解鎖。SAMPLE {rzS} 句（每種風格 2 句）現在就開放。',
      loop3: '🔁 3次', loop3Aria: '連播 3 次：1.0x、0.8x、1.0x', loopStopAria: '停止重播',
      gsBtn: '搜尋', gsOpenAria: '搜尋所有單字與句子', gsTitle: '全域搜尋',
      gsHint: '一次搜尋單字 · 旅遊生存 · 句型 · 方言 · 動漫 vs 現實 · 語氣 · 撩人金句 · 景點 · 日式美食。',
      gsPlaceholder: '日文、羅馬拼音、假名或你的語言…', gsTip: '點 🔊 1.0x／🐢 0.8x 就能聽',
      gsEmpty: '輸入日文、羅馬拼音、假名或中文單字試試。', gsNoResults: '找不到「{q}」的結果，換短一點的詞試試。',
      gsCount: '{n} 個結果', gsCountOne: '1 個結果', gsJump: '在分頁打開 →',
      gsTypeVocab: '單字庫', gsTypeSurvival: '旅遊生存', gsTypePatterns: '核心句型', gsTypeDialects: '方言', gsTypeAnime: '動漫 vs 現實', gsTypeVibe: '語氣滑桿', gsTypeRizz: '撩人金句', gsTypePlaces: '景點', gsTypeJfood: '日式美食',
      gsMore: '這個分頁還有 {n} 個 — 打開結果或再搜尋',
      placesAll: '全部 · {n}', placesCount: '{n} 處', placesCountOne: '1 處', placesEmpty: '這個地區還沒有景點。',
      placesSummary: '摘要', placesPhrase: '當地實用一句話', placesTransit: '交通方式', placesBest: '最佳時機',
      jfoodAll: '全部 · {n}', jfoodCount: '{n} 道', jfoodCountOne: '1 道', jfoodEmpty: '這個分類還沒有美食。',
      jfoodOrder: '點餐說法', jfoodToppings: '配料與加料', jfoodCheck: '過敏與辣度確認', jfoodTip: '怎麼吃', jfoodSpice: '辣度', jfoodAllergens: '過敏原',
      tabReview: '複習', tabReviewBadge: '複習 ({n})',
      rvTitle: '複習筆記本（SRS 間隔複習）', rvSub: '智慧間隔複習：測驗答錯或用 🔁 加入的項目，會在 1 · 3 · 7 · 14 · 30 天後再出現。答對升一級，答錯重置為 1 天。',
      rvPillDue: '今天要複習 · {n}', rvPillAll: '全部筆記 · {n}', rvPillSoon: '之後 · {n}',
      rvEmpty: '目前沒有要複習的項目。測驗答錯或在卡片按 🔁 就會加到這裡。',
      rvBadgeToday: '今天要複習 {n} 個', rvBadgeNone: '全部複習完了！',
      rvPromptMeaning: '這個的意思是什麼？', rvPromptJp: '這個意思對應哪句日語？',
      rvCorrect: '答對了！升到第 {b} 級。', rvWrong: '差一點 — 回到 1 天後再複習。',
      rvNext: '下一題 →', rvAgain: '再複習一次', rvStart: '開始複習',
      rvBox: '第 {b} 級', rvDue: '{d} 到期', rvDueToday: '今天', rvAddAria: '加入複習筆記本',
      rvSavedOn: '已加入複習筆記本 🔁', rvSavedOff: '已從複習筆記本移除',
      rvFreeNote: '基本方案每天 10 次複習 · Pro 無限制',
      vqTitle: '語氣溫度測驗', vqSub: '看情境，選常體 · 禮貌 · 敬語，並看看為什麼。答錯的項目會自動加入複習筆記本。',
      vqPick: '這句話的語氣溫度是？', vqPickJp: '哪一句符合這個溫度？', vqCasual: '常體·親近', vqPolite: '禮貌', vqKeigo: '敬語（極禮貌）',
      vqCorrect: '答對了！', vqWrong: '不是這個', vqNext: '下一題 →', vqScore: '{s} / {n}', vqAgain: '新測驗',
      vqNote: '為什麼？', vqListen: '聽發音', vqAutoSrs: '已自動存入複習筆記本 🔁',
      vibeSegQuiz: '🌡️ 溫度測驗',
      placesTitle: '日本必去景點 TOP 30', placesSub: '東京 · 京都 · 大阪 · 福岡 · 北海道 · 沖繩 · 近郊一日遊 · 北陸 · 中部 · 中國·瀨戶內 · 九州。4 種語言摘要、當地實用一句話與交通小撇步。',
      jfoodTitle: 'J-Food 30 — 必吃日本美食與點餐法', jfoodSub: '拉麵 · 壽司 · 親子丼 · 文字燒 · 內臟鍋 · 銅鑼燒等。點餐句、配料、過敏與辣度確認、吃法，4 種語言一次看。',
      proNotePlaces: 'PRO 景點（{pl} 處中的 {plP} 處）以 MalPop Pro 解鎖。SAMPLE {plS} 處現在就開放。',
      proNoteJfood: 'PRO 美食（{jf} 道中的 {jfP} 道）以 MalPop Pro 解鎖。SAMPLE {jfS} 道現在就開放。',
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
    for (var k in vars) {
      var v = vars[k];
      if (typeof v === 'number') v = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      s = s.split('{' + k + '}').join(String(v));
    }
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
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var pl = placesData().items, jf = jfoodData().items;
    return {
      kana: k.hiragana.length + k.katakana.length, hira: k.hiragana.length, kata: k.katakana.length,
      surv: s.length, survS: tierCount(s), survP: s.length - tierCount(s),
      pat: p.length, patS: tierCount(p), patP: p.length - tierCount(p),
      dial: d.length, dialS: tierCount(d), dialP: d.length - tierCount(d),
      anime: a.length, animeS: tierCount(a), animeP: a.length - tierCount(a),
      voc: v.length, vocS: tierCount(v), vocP: v.length - tierCount(v),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      pl: pl.length, plS: tierCount(pl), plP: pl.length - tierCount(pl),
      jf: jf.length, jfS: tierCount(jf), jfP: jf.length - tierCount(jf)
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(kana|hira|kata|surv|survS|survP|pat|patS|patP|dial|dialS|dialP|anime|animeS|animeP|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|pl|plS|plP|jf|jfS|jfP)\}/g, function (m, k) { return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m; });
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
  function placesData() { return window.MALPOP_JP_PLACES || { regions: [], items: [] }; }
  function jfoodData() { return window.MALPOP_JP_JFOOD || { categories: [], items: [] }; }
  function placeRegion(id) { var r = null; placesData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function jfoodCat(id) { var r = null; jfoodData().categories.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var vocCache = null;
  function vocabData() {
    if (vocCache) return vocCache;
    var base = window.MALPOP_JP_VOCAB || { categories: [], items: [] };
    var cats = (base.categories || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_JP_VOCAB_PACKS || []).forEach(function (p) {
      (p.categories || []).forEach(function (c) {
        var found = false; cats.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) cats.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    vocCache = { cats: cats, items: items };
    return vocCache;
  }
  function vocCat(id) { var r = null; vocabData().cats.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var vbCache = null;
  function vibeData() {
    if (vbCache) return vbCache;
    var base = window.MALPOP_JP_VIBE || { categories: [], items: [] };
    var cats = (base.categories || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_JP_VIBE_PACKS || []).forEach(function (p) {
      (p.categories || []).forEach(function (c) {
        var found = false; cats.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) cats.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    vbCache = { cats: cats, items: items };
    return vbCache;
  }
  function vibeCat(id) { var r = null; vibeData().cats.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  var rzCache = null;
  function rizzData() {
    if (rzCache) return rzCache;
    var base = window.MALPOP_JP_RIZZ || { groups: [], items: [] };
    var groups = (base.groups || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_JP_RIZZ_PACKS || []).forEach(function (p) {
      (p.groups || []).forEach(function (g) {
        var found = false; groups.forEach(function (x) { if (x.id === g.id) found = true; });
        if (!found) groups.push(g);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    rzCache = { groups: groups, items: items };
    return rzCache;
  }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }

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
      if (loop.active) stopLoop(true);
      if (jaVoice == null) loadVoices();
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'ja-JP';
      u.rate = rate;
      u.pitch = 1;
      if (jaVoice) u.voice = jaVoice;
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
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

  /* ═══════════════ 🔁 3x loop (Cake-style repeat play: 1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0 };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = 'ja-JP'; u.rate = rate; u.pitch = 1;
    if (jaVoice) u.voice = jaVoice;
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    if (jaVoice == null) loadVoices();
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakRaw(text, rate, next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ 🔥 Daily 3-Min Quest (Duolingo-style checklist, persisted per day) ═══════════════ */
  function questToday() { return dayStr(new Date()); }
  function loadQuest() {
    var q = { date: '', listen: 0, save: 0, quiz: 0, done: false };
    try { var s = JSON.parse(store.get(LS.quest) || 'null'); if (s && typeof s === 'object') q = extend(q, s); } catch (e) {}
    if (q.date !== questToday()) {
      q = { date: questToday(), listen: 0, save: 0, quiz: 0, done: false };
      store.set(LS.quest, JSON.stringify(q));
    }
    state.quest = q;
    return q;
  }
  function questSave() {
    state.quest.date = questToday();
    store.set(LS.quest, JSON.stringify(state.quest));
  }
  function questDoneCount() {
    var q = state.quest;
    return (q.listen >= 3 ? 1 : 0) + (q.save >= 1 ? 1 : 0) + (q.quiz >= 1 ? 1 : 0);
  }
  function questStep(kind) {
    var q = loadQuest();
    if (kind === 'listen') { if (q.listen < 3) q.listen++; else return; }
    else if (kind === 'save') { if (q.save < 1) q.save = 1; else return; }
    else if (kind === 'quiz') { if (q.quiz < 1) q.quiz = 1; else return; }
    else return;
    var justDone = false;
    if (!q.done && q.listen >= 3 && q.save >= 1 && q.quiz >= 1) { q.done = true; justDone = true; }
    questSave();
    renderQuest();
    if (justDone) showToast(t('questDone'));
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = loadQuest();
    var done = questDoneCount();
    var steps = [
      { ico: '🔊', ok: q.listen >= 3, label: t('questListen'), num: Math.min(q.listen, 3) + '/3' },
      { ico: '⭐', ok: q.save >= 1, label: t('questSave'), num: (q.save >= 1 ? '1/1' : '0/1') },
      { ico: '🎮', ok: q.quiz >= 1, label: t('questQuiz'), num: (q.quiz >= 1 ? '1/1' : '0/1') }
    ];
    var pct = Math.round((done / 3) * 100);
    box.classList.toggle('is-complete', !!q.done);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-prog' + (q.done ? ' is-done' : '') + '">' + esc(fmt('questProgress', { n: done })) + '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<ul class="quest-steps">' + steps.map(function (s) {
        return '<li class="quest-step' + (s.ok ? ' is-done' : '') + '"><span class="qs-ico" aria-hidden="true">' + (s.ok ? '✅' : s.ico) + '</span><span class="qs-txt">' + esc(s.label) + '</span><span class="qs-num">' + esc(s.num) + '</span></li>';
      }).join('') + '</ul>' +
      (q.done ? '<p class="quest-done">' + esc(t('questDone')) + '</p>' : '');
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
    renderVocab();
    renderVibe();
    renderDialects();
    renderAnime();
    renderPlaces();
    renderJfood();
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
    renderQuest();
    var gsm = $('#searchModal');
    if (gsm && !gsm.hidden) renderGlobalSearch();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'quiz', 'review'];
  function renderTab(tab, force) {
    if (tab === 'kana') renderKana();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') renderPatterns();
    else if (tab === 'survival') renderSurv();
    else if (tab === 'dialects') renderDialects();
    else if (tab === 'anime') renderAnime();
    else if (tab === 'places') renderPlaces();
    else if (tab === 'jfood') renderJfood();
    else if (tab === 'quiz') renderQuiz();
    else if (tab === 'review') renderReview();
  }
  function selectTab(tab) {
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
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
        html += '<button class="kana-tile notranslate' + (on ? ' is-sel' : '') + '" type="button" data-kana="' + it.id + '" aria-pressed="' + on + '" lang="ja" translate="no">' +
          '<span class="kt-char notranslate" translate="no">' + esc(it.kana) + '</span><span class="kt-rom notranslate" translate="no">' + esc(it.romaji) + '</span></button>';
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
        '<div class="kd-char notranslate" translate="no" lang="ja">' + esc(it.kana) + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(t(it.script === 'hira' ? 'kanaScriptHira' : 'kanaScriptKata')) + '</span>' +
          '<div class="kd-rom notranslate" translate="no">' + esc(it.romaji) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('kanaSample')) + '</span> <b class="notranslate" translate="no" lang="ja">' + esc(it.word) + '</b> <span class="kd-word-rom notranslate" translate="no">' + esc(it.wordRomaji) + '</span> <span class="kd-word-eq">=</span> <span class="kd-word-mean">' + esc(pick(it.meaning)) + '</span></div>' +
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
      '<span class="cat-n">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }

  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    var srsOn = !!state.srs['survival:' + it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn srs-btn' + (srsOn ? ' is-on' : '') + '" type="button" data-srs-add="survival:' + esc(it.id) + '" aria-pressed="' + srsOn + '" aria-label="' + esc(t('rvAddAria')) + '">🔁</button>' +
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
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.jp) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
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
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'violet') + '">' + esc(lv.icon) + '</span><div class="cat-txt"><b>' + esc(pick(lv.name)) + '</b><small>' + esc(pick(lv.desc)) + '</small></div><span class="cat-n">' + n + '</span>';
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
          '<button class="act act-loop" type="button" data-loop3="' + esc(ex.jp) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>';
    }).join('');
    var srsOn = !!state.srs['patterns:' + it.id];
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (lv ? '<span class="chip pat-level">' + esc(lv.icon + ' ' + pick(lv.name)) + '</span>' : '') +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn srs-btn' + (srsOn ? ' is-on' : '') + '" type="button" data-srs-add="patterns:' + esc(it.id) + '" aria-pressed="' + srsOn + '" aria-label="' + esc(t('rvAddAria')) + '">🔁</button>' +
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
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pick(r.name)) + '</b><small>' + esc(pick(r.desc)) + '</small></div><span class="cat-n">' + n + '</span>';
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


  /* ═══════════════ 🗾 JAPAN TOP 30 PLACES (v1.5) ═══════════════ */
  function placesFiltered() {
    var items = placesData().items;
    if (state.placesRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.placesRegion; });
  }
  function renderPlacesPills() {
    var box = $('#placePills');
    if (!box) return;
    var items = placesData().items;
    var html = '<button class="pill' + (state.placesRegion === 'all' ? ' is-active' : '') + '" type="button" data-place-region="all">' + esc(fmt('placesAll', { n: items.length })) + '</button>';
    placesData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill' + (state.placesRegion === r.id ? ' is-active' : '') + '" type="button" data-place-region="' + esc(r.id) + '">' + esc(r.icon + ' ' + pick(r.name)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPlacesBanner() {
    var el = $('#placeBanner');
    if (!el) return;
    el.hidden = false; el.className = 'cat-banner';
    if (state.placesRegion === 'all') {
      el.innerHTML = '<span class="cat-ico tint-coral">🗾</span><div class="cat-txt"><b>' + esc(t('placesTitle')) + '</b><small>' + esc(t('placesSub')) + '</small></div>';
      return;
    }
    var r = placeRegion(state.placesRegion);
    if (!r) { el.hidden = true; return; }
    var n = placesData().items.filter(function (it) { return it.region === r.id; }).length;
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.icon) + '</span><div class="cat-txt"><b>' + esc(pick(r.name)) + '</b><small>' + esc(t('placesSub')) + '</small></div><span class="cat-n">' + n + '</span>';
  }
  function placeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var r = placeRegion(it.region);
    var ph = it.phrase;
    return '<article class="card pl-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip pat-num">#' + esc(it.rank) + '</span>' +
        (r ? '<span class="chip region-chip">' + esc(r.icon + ' ' + pick(r.name)) + '</span>' : '') +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big" lang="ja">' + esc(it.jp) + '</div>' +
          '<div class="kana-line" lang="ja">' + esc(it.kana) + '</div>' +
          '<div class="phonetic">' + esc(it.romaji) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(ph.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning pl-name">' + esc(pick(it.name)) + '</div>' +
      '<div class="pl-tagline">' + esc(pick(it.tagline)) + '</div>' +
      '<div class="pl-sec"><div class="pl-sec-tag">' + esc(t('placesSummary')) + '</div><p class="pl-text">' + esc(pick(it.summary)) + '</p></div>' +
      '<div class="pl-sec pl-phrase">' +
        '<div class="pl-sec-tag">' + esc(t('placesPhrase')) + '</div>' +
        '<div class="pl-phrase-jp" lang="ja">' + esc(ph.jp) + '</div>' +
        '<div class="kana-line" lang="ja">' + esc(ph.kana) + '</div>' +
        '<div class="phonetic">' + esc(ph.romaji) + '</div>' +
        '<div class="pl-phrase-t">' + esc(pick(ph.t)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(ph.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(ph.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(ph.jp) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('placesTransit')) + '</span><p>' + esc(pick(it.transit)) + '</p></div>' +
      '<div class="tip-box pl-best"><span class="tip-tag">' + esc(t('placesBest')) + '</span><p>' + esc(pick(it.bestTime)) + '</p></div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="places">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPlaces() {
    if (!$('#placeList')) return;
    renderPlacesPills();
    renderPlacesBanner();
    var list = placesFiltered();
    var all = placesData().items, s = tierCount(all);
    var count = $('#placeCount'), hint = $('#placeHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
    if (count) count.textContent = list.length === 1 ? t('placesCountOne') : fmt('placesCount', { n: list.length });
    $('#placeList').innerHTML = list.map(placeCard).join('');
    var empty = $('#placeEmpty');
    if (empty) empty.hidden = list.length > 0;
  }

  /* ═══════════════ 🍜 J-FOOD 30 (v1.5) ═══════════════ */
  function jfoodFiltered() {
    var items = jfoodData().items;
    if (state.jfoodCat === 'all') return items;
    return items.filter(function (it) { return it.category === state.jfoodCat; });
  }
  function renderJfoodPills() {
    var box = $('#jfoodPills');
    if (!box) return;
    var items = jfoodData().items;
    var html = '<button class="pill' + (state.jfoodCat === 'all' ? ' is-active' : '') + '" type="button" data-jfood-cat="all">' + esc(fmt('jfoodAll', { n: items.length })) + '</button>';
    jfoodData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.category === c.id; }).length;
      html += '<button class="pill' + (state.jfoodCat === c.id ? ' is-active' : '') + '" type="button" data-jfood-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pick(c.name)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderJfoodBanner() {
    var el = $('#jfoodBanner');
    if (!el) return;
    el.hidden = false; el.className = 'cat-banner';
    if (state.jfoodCat === 'all') {
      el.innerHTML = '<span class="cat-ico tint-coral">🍜</span><div class="cat-txt"><b>' + esc(t('jfoodTitle')) + '</b><small>' + esc(t('jfoodSub')) + '</small></div>';
      return;
    }
    var c = jfoodCat(state.jfoodCat);
    if (!c) { el.hidden = true; return; }
    var n = jfoodData().items.filter(function (it) { return it.category === c.id; }).length;
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(t('jfoodSub')) + '</small></div><span class="cat-n">' + n + '</span>';
  }
  function jfoodSpiceHtml(n) {
    var lvl = Math.max(0, Math.min(3, Number(n) || 0));
    var out = '<span class="jf-spice-lbl">' + esc(t('jfoodSpice')) + ' ' + lvl + '/3</span><span class="jf-chili" aria-hidden="true">';
    for (var i = 0; i < 3; i++) out += (i < lvl ? '🌶️' : '·');
    out += '</span>';
    return out;
  }
  function jfoodCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = jfoodCat(it.category);
    var nm = it.name, od = it.order, ck = it.check;
    return '<article class="card jf-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip pat-num">#' + esc(it.rank) + '</span>' +
        (c ? '<span class="chip region-chip">' + esc(c.icon + ' ' + pick(c.name)) + '</span>' : '') +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big" lang="ja">' + esc(nm.jp) + '</div>' +
          '<div class="kana-line" lang="ja">' + esc(nm.kana) + '</div>' +
          '<div class="phonetic">' + esc(nm.romaji) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(od.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning jf-name">' + esc(pick(nm.t)) + '</div>' +
      '<div class="pl-tagline">' + esc(pick(it.tagline)) + '</div>' +
      '<div class="pl-sec jf-block">' +
        '<div class="pl-sec-tag">' + esc(t('jfoodOrder')) + '</div>' +
        '<div class="pl-phrase-jp" lang="ja">' + esc(od.jp) + '</div>' +
        '<div class="kana-line" lang="ja">' + esc(od.kana) + '</div>' +
        '<div class="phonetic">' + esc(od.romaji) + '</div>' +
        '<div class="pl-phrase-t">' + esc(pick(od.t)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(od.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(od.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(od.jp) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="pl-sec jf-toppings"><div class="pl-sec-tag">' + esc(t('jfoodToppings')) + '</div><p class="pl-text">' + esc(pick(it.toppings)) + '</p></div>' +
      '<div class="pl-sec jf-block jf-check">' +
        '<div class="pl-sec-tag">' + esc(t('jfoodCheck')) + '</div>' +
        '<div class="pl-phrase-jp" lang="ja">' + esc(ck.jp) + '</div>' +
        '<div class="kana-line" lang="ja">' + esc(ck.kana) + '</div>' +
        '<div class="phonetic">' + esc(ck.romaji) + '</div>' +
        '<div class="pl-phrase-t">' + esc(pick(ck.t)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(ck.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(ck.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="jf-meta"><div class="jf-spice">' + jfoodSpiceHtml(it.spice) + '</div><div class="jf-allergen"><span class="jf-allergen-lbl">' + esc(t('jfoodAllergens')) + '</span> ' + esc(pick(it.allergens)) + '</div></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('jfoodTip')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="jfood">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderJfood() {
    if (!$('#jfoodList')) return;
    renderJfoodPills();
    renderJfoodBanner();
    var list = jfoodFiltered();
    var all = jfoodData().items, s = tierCount(all);
    var count = $('#jfoodCount'), hint = $('#jfoodHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
    if (count) count.textContent = list.length === 1 ? t('jfoodCountOne') : fmt('jfoodCount', { n: list.length });
    $('#jfoodList').innerHTML = list.map(jfoodCard).join('');
    var empty = $('#jfoodEmpty');
    if (empty) empty.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (3,000) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.jp, it.kana, it.romaji, it.t[state.lang], it.t.en, it.ex.jp, it.ex.kana, it.ex.romaji, it.ex.t[state.lang], it.ex.t.en, c ? pick(c.name) : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().cats.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pick(c.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sand">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(pick(c.desc)) + '</small></div><span class="cat-n">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    var srsOn = !!state.srs['vocab:' + it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn srs-btn' + (srsOn ? ' is-on' : '') + '" type="button" data-srs-add="vocab:' + esc(it.id) + '" aria-pressed="' + srsOn + '" aria-label="' + esc(t('rvAddAria')) + '">🔁</button>' +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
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
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-jp" lang="ja">' + esc(it.ex.jp) + '</div>' +
        '<div class="kana-line" lang="ja">' + esc(it.ex.kana) + '</div>' +
        '<div class="phonetic">' + esc(it.ex.romaji) + '</div>' +
        '<div class="voc-ex-t">' + esc(pick(it.ex.t)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '</div>' +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    renderVocPills();
    renderVocBanner();
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (50) + RIZZ (30) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    var isQuiz = state.vibeMode === 'quiz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : isQuiz ? t('vqTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : isQuiz ? t('vqSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap'), qw = $('#vibeQuizWrap');
    if (sw) sw.hidden = isRizz || isQuiz;
    if (rw) rw.hidden = !isRizz;
    if (qw) qw.hidden = !isQuiz;
    if (isRizz) renderRizz(); else if (isQuiz) renderVibeQuiz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().cats.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pick(c.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-n">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvKeigo'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp" lang="ja">' + esc(L.jp) + '</div>' +
      '<div class="kana-line" lang="ja">' + esc(L.kana) + '</div>' +
      '<div class="phonetic">' + esc(L.romaji) + '</div>' +
      '<div class="meaning">' + esc(pick(L.t)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p>' + esc(pick(L.note)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvKeigoSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene">' + esc(pick(it.scene)) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pick(g.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pick(g.name)) + '</b><small>' + esc(pick(g.desc)) + '</small></div><span class="cat-n">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pick(g.name) : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp" lang="ja">' + esc(it.jp) + '</div>' +
          '<div class="kana-line" lang="ja">' + esc(it.kana) + '</div>' +
          '<div class="phonetic">' + esc(it.romaji) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.t)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.jp) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ 🔁 REVIEW NOTEBOOK (SRS 1·3·7·14·30) — v1.5 ═══════════════ */
  var SRS_INT = [1, 3, 7, 14, 30];
  var SRS_FREE_DAILY = 10;
  function srsDayNum(offset) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + (offset || 0)); return Math.floor(d.getTime() / 86400000); }
  function srsDayOf(num) { var d = new Date(num * 86400000); var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2); return y + '-' + m + '-' + dd; }
  function srsToday() { return srsDayNum(0); }
  function srsLoad() {
    var o = {};
    try { var s = JSON.parse(store.get(LS.srs) || 'null'); if (s && typeof s === 'object' && s.items) o = s.items; } catch (e) {}
    state.srs = o;
    return o;
  }
  function srsSave() { store.set(LS.srs, JSON.stringify({ v: 1, items: state.srs })); }
  function srsEntry(id) { return state.srs[id] || null; }
  function srsAdd(id, wrong) {
    if (!id) return null;
    var cur = state.srs[id], t0 = srsToday();
    if (!cur) cur = { box: 0, due: t0, wrong: 0, seen: 0, added: t0 };
    if (wrong) { cur.box = 0; cur.wrong = (cur.wrong || 0) + 1; cur.due = t0 + 1; }
    state.srs[id] = cur;
    srsSave();
    updateReviewBadge();
    return cur;
  }
  function srsPromote(id) {
    var cur = state.srs[id] || srsAdd(id, false);
    cur.box = Math.min(4, (cur.box || 0) + 1);
    cur.seen = (cur.seen || 0) + 1;
    cur.due = srsToday() + SRS_INT[cur.box];
    state.srs[id] = cur;
    srsSave();
    updateReviewBadge();
    return cur;
  }
  function srsReset(id) {
    var cur = state.srs[id] || srsAdd(id, true);
    cur.box = 0; cur.wrong = (cur.wrong || 0) + 1; cur.seen = (cur.seen || 0) + 1; cur.due = srsToday() + 1;
    state.srs[id] = cur;
    srsSave();
    updateReviewBadge();
    return cur;
  }
  function srsRemove(id) { delete state.srs[id]; srsSave(); updateReviewBadge(); }
  function srsIds() { return Object.keys(state.srs); }
  function srsDueIds() { var t0 = srsToday(); return srsIds().filter(function (id) { return state.srs[id].due <= t0; }); }
  function srsSoonIds() { var t0 = srsToday(); return srsIds().filter(function (id) { return state.srs[id].due > t0; }); }
  function srsDaily() {
    var d = null;
    try { d = JSON.parse(store.get(LS.srsDaily) || 'null'); } catch (e) {}
    var t0 = srsToday();
    if (!d || d.d !== t0) d = { d: t0, n: 0 };
    return d;
  }
  function srsDailyLeft() { if (isPro()) return 999; return Math.max(0, SRS_FREE_DAILY - srsDaily().n); }
  function srsCountReview() { var d = srsDaily(); d.n++; store.set(LS.srsDaily, JSON.stringify(d)); }
  function srsResolve(id) {
    var k = String(id).split(':'), type = k[0], rid = k[1], it = null;
    var jp = '', kana = '', romaji = '', meaning = '', speak = '', tier = 'sample';
    if (type === 'vocab') { vocabData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.jp; kana = it.kana; romaji = it.romaji; meaning = pick(it.t); speak = it.jp; tier = it.tier; } }
    else if (type === 'survival') { survival().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.jp; kana = it.kana; romaji = it.romaji; meaning = pick(it.t); speak = it.jp; tier = it.tier; } }
    else if (type === 'patterns') { patternData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { var ex0 = (it.examples || [])[0] || {}; jp = it.pattern; kana = ''; romaji = it.romaji; meaning = pick(it.meaning); speak = ex0.jp || it.pattern; tier = it.tier; } }
    else if (type === 'dialects') { dialectData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.dialect.jp; kana = it.dialect.kana; romaji = it.dialect.romaji; meaning = pick(it.meaning); speak = it.dialect.jp; tier = it.tier; } }
    else if (type === 'anime') { animeData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.real.jp; kana = it.real.kana; romaji = it.real.romaji; meaning = pick(it.meaning); speak = it.real.jp; tier = it.tier; } }
    else if (type === 'vibe') { vibeData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { var L = (it.levels && it.levels[1]) || {}; jp = L.jp || ''; kana = L.kana || ''; romaji = L.romaji || ''; meaning = pick(it.scene); speak = L.jp || ''; tier = it.tier; } }
    else if (type === 'rizz') { rizzData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.jp; kana = it.kana; romaji = it.romaji; meaning = pick(it.t); speak = it.jp; tier = it.tier; } }
    else if (type === 'places') { placesData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.jp; kana = it.kana; romaji = it.romaji; meaning = pick(it.name); speak = it.phrase.jp; tier = it.tier; } }
    else if (type === 'jfood') { jfoodData().items.forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.name.jp; kana = it.name.kana; romaji = it.name.romaji; meaning = pick(it.name.t); speak = it.order.jp; tier = it.tier; } }
    if (!it) return null;
    return { id: id, type: type, jp: jp, kana: kana, romaji: romaji, meaning: meaning, speak: speak || jp, tier: tier };
  }
  var srsPoolCache = {};
  function srsPool(type) {
    if (srsPoolCache[type]) return srsPoolCache[type];
    var out = [];
    if (type === 'vocab') vocabData().items.forEach(function (x) { out.push({ jp: x.jp, meaning: pick(x.t) }); });
    else if (type === 'survival') survival().items.forEach(function (x) { out.push({ jp: x.jp, meaning: pick(x.t) }); });
    else if (type === 'patterns') patternData().items.forEach(function (x) { out.push({ jp: x.pattern, meaning: pick(x.meaning) }); });
    else if (type === 'dialects') dialectData().items.forEach(function (x) { out.push({ jp: x.dialect.jp, meaning: pick(x.meaning) }); });
    else if (type === 'anime') animeData().items.forEach(function (x) { out.push({ jp: x.real.jp, meaning: pick(x.meaning) }); });
    else if (type === 'vibe') vibeData().items.forEach(function (x) { var L = (x.levels && x.levels[1]) || {}; out.push({ jp: L.jp || '', meaning: pick(x.scene) }); });
    else if (type === 'rizz') rizzData().items.forEach(function (x) { out.push({ jp: x.jp, meaning: pick(x.t) }); });
    else if (type === 'places') placesData().items.forEach(function (x) { out.push({ jp: x.jp, meaning: pick(x.name) }); });
    else if (type === 'jfood') jfoodData().items.forEach(function (x) { out.push({ jp: x.name.jp, meaning: pick(x.name.t) }); });
    srsPoolCache[type] = out;
    return out;
  }
  function buildReviewQ(id) {
    var r = srsResolve(id);
    if (!r) return null;
    var pool = srsPool(r.type).filter(function (x) { return x.jp && x.meaning !== r.meaning && x.jp !== r.jp; });
    var mode = Math.random() < 0.5 ? 'm' : 'j';
    if (mode === 'm') {
      var dm = sample(pool.filter(function (x) { return x.meaning !== r.meaning; }), 3).map(function (x) { return x.meaning; });
      while (dm.length < 3 && dm.length < pool.length) dm.push('— ' + dm.length);
      var o1 = shuffle([r.meaning].concat(dm));
      return { id: id, mode: 'm', prompt: t('rvPromptMeaning'), big: r.jp, bigSub: r.kana + (r.romaji ? ' · ' + r.romaji : ''), options: o1, correct: o1.indexOf(r.meaning), explain: r.jp + ' = ' + r.meaning, speak: r.speak };
    }
    var dj = sample(pool.filter(function (x) { return x.jp !== r.jp; }), 3).map(function (x) { return x.jp; });
    var o2 = shuffle([r.jp].concat(dj));
    return { id: id, mode: 'j', prompt: t('rvPromptJp'), big: r.meaning, bigSub: '', options: o2, correct: o2.indexOf(r.jp), explain: r.jp + ' = ' + r.meaning, speak: r.speak };
  }
  function updateReviewBadge() {
    var n = srsDueIds().length;
    var tab = document.getElementById('tab-review');
    if (tab) tab.textContent = '🔁 ' + (n > 0 ? fmt('tabReviewBadge', { n: n }) : t('tabReview'));
    var badge = $('#rvBadge');
    if (badge) badge.textContent = n > 0 ? fmt('rvBadgeToday', { n: n }) : t('rvBadgeNone');
  }
  function renderReview() {
    if (!$('#panel-review')) return;
    updateReviewBadge();
    var pills = $('#rvPills');
    if (pills) {
      var arr = [['due', fmt('rvPillDue', { n: srsDueIds().length })], ['all', fmt('rvPillAll', { n: srsIds().length })], ['soon', fmt('rvPillSoon', { n: srsSoonIds().length })]];
      pills.innerHTML = arr.map(function (p) {
        return '<button class="pill' + (state.srsFilter === p[0] ? ' is-active' : '') + '" type="button" data-rv-filter="' + p[0] + '">' + esc(p[1]) + '</button>';
      }).join('');
    }
    var note = $('#rvNote');
    if (note) note.textContent = isPro() ? '' : t('rvFreeNote');
    var quiz = $('#rvQuiz'), empty = $('#rvEmpty'), list = $('#rvList');
    var allN = srsIds().length, due = srsDueIds();
    if (quiz) {
      if (!state.rvQ && due.length) { state.rvQ = buildReviewQ(due[0]); state.rvAnswered = false; state.rvChosen = -1; }
      if (state.rvQ) {
        if (srsDailyLeft() <= 0) {
          quiz.innerHTML = '<div class="rv-limit">' + esc(t('rvFreeNote')) + '</div><button class="btn-primary" type="button" data-pro="review">👑 ' + esc(t('pro')) + '</button>';
        } else {
          var q = state.rvQ, keys = ['A', 'B', 'C', 'D'];
          var html = '<div class="rv-card">' +
            '<div class="rv-prompt">' + esc(q.prompt) + '</div>' +
            '<div class="rv-big" lang="ja">' + esc(q.big) + '</div>' +
            (q.bigSub ? '<div class="rv-bigsub" lang="ja">' + esc(q.bigSub) + '</div>' : '') +
            (q.speak ? '<div class="actions"><button class="act act-primary" type="button" data-speak="' + esc(q.speak) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button><button class="act act-soft" type="button" data-speak="' + esc(q.speak) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button></div>' : '') +
            '<div class="qz-opts rv-opts">' + q.options.map(function (o, i) {
              var cls = 'qz-opt';
              if (state.rvAnswered) { if (i === q.correct) cls += ' is-correct'; else if (i === state.rvChosen) cls += ' is-wrong'; else cls += ' is-dim'; }
              return '<button class="' + cls + '" type="button" data-rv-opt="' + i + '"' + (state.rvAnswered ? ' disabled' : '') + '><span class="qz-key">' + keys[i] + '</span><span class="qz-opt-main"' + (q.mode === 'j' ? ' lang="ja"' : '') + '>' + esc(o) + '</span></button>';
            }).join('') + '</div>';
          if (state.rvAnswered) {
            var ok = state.rvChosen === q.correct;
            var ent = srsEntry(q.id);
            html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '"><b>' + esc(ok ? fmt('rvCorrect', { b: (ent ? ent.box + 1 : 1) }) : t('rvWrong')) + '</b><p>' + esc(q.explain) + '</p><button class="btn-primary qz-next" type="button" data-rv-next>' + esc(t('rvNext')) + '</button></div>';
          }
          html += '</div>';
          quiz.innerHTML = html;
        }
      } else {
        quiz.innerHTML = allN ? '<div class="rv-done">' + esc(t('rvBadgeNone')) + ' 🎉</div>' : '';
      }
    }
    if (empty) { if (!allN) { empty.hidden = false; empty.textContent = t('rvEmpty'); } else { empty.hidden = true; } }
    if (list) {
      var filt = state.srsFilter === 'due' ? srsDueIds() : state.srsFilter === 'soon' ? srsSoonIds() : srsIds();
      list.innerHTML = filt.map(function (id) {
        var r = srsResolve(id);
        if (!r) return '';
        var e = state.srs[id];
        return '<article class="card rv-item" data-rv-id="' + esc(id) + '">' +
          '<div class="card-top">' +
            '<span class="chip rv-type">' + GS_ICON[r.type] + ' ' + esc(t(GS_LABEL[r.type])) + '</span>' +
            '<span class="chip rv-box">' + esc(fmt('rvBox', { b: (e.box || 0) + 1 })) + '</span>' +
            '<span class="chip rv-due">' + esc(e.due <= srsToday() ? t('rvDueToday') : fmt('rvDue', { d: srsDayOf(e.due) })) + '</span>' +
            '<button class="star-btn is-on" type="button" data-srs-remove="' + esc(id) + '" aria-label="' + esc(t('rvSavedOff')) + '">✕</button>' +
          '</div>' +
          '<div class="jp-big" lang="ja">' + esc(r.jp) + '</div>' +
          (r.kana ? '<div class="kana-line" lang="ja">' + esc(r.kana) + '</div>' : '') +
          '<div class="meaning">' + esc(r.meaning) + '</div>' +
          '<div class="actions">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(r.speak) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(r.speak) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '</div>' +
        '</article>';
      }).join('');
    }
  }

  /* ═══════════════ 🌡️ VIBE LAB QUIZ (v1.5) ═══════════════ */
  var VQ_KEYS = ['vqCasual', 'vqPolite', 'vqKeigo'];
  function vqPool() {
    var items = vibeData().items || [];
    var unlocked = items.filter(function (it) { return it.tier !== 'pro' || isPro(); });
    return unlocked.length >= 3 ? unlocked : items;
  }
  function vqBuild() {
    var pool = vqPool(), it = pool[Math.floor(Math.random() * pool.length)];
    var lv = Math.floor(Math.random() * 3);
    var L = it.levels[lv];
    if (Math.random() < 0.5) {
      return { kind: 'which-temp', id: it.id, lv: lv, scene: pick(it.scene), jp: L.jp, kana: L.kana, romaji: L.romaji,
        prompt: t('vqPick'), options: [0, 1, 2].map(function (i) { return { main: t(VQ_KEYS[i]), sub: '' }; }), correct: lv,
        explain: L.jp + ' — ' + pick(L.note), note: pick(L.note), speak: L.jp, meaning: pick(L.t) };
    }
    var opts = shuffle([0, 1, 2]);
    return { kind: 'pick-jp', id: it.id, lv: lv, scene: pick(it.scene), jp: L.jp, kana: L.kana, romaji: L.romaji,
      prompt: t('vqPickJp') + ' 「' + t(VQ_KEYS[lv]) + '」',
      options: opts.map(function (i) { var l = it.levels[i]; return { main: l.jp, sub: l.kana + ' · ' + l.romaji }; }), correct: opts.indexOf(lv),
      explain: L.jp + ' — ' + pick(L.note), note: pick(L.note), speak: L.jp, meaning: pick(L.t) };
  }
  function renderVibeQuiz() {
    var box = $('#vibeQuizBox');
    if (!box) return;
    if (!state.vq.q) { state.vq.q = vqBuild(); state.vq.answered = false; state.vq.chosen = -1; }
    var q = state.vq.q, keys = ['A', 'B', 'C'];
    var html = '<div class="vq-card">' +
      '<div class="vq-scene">' + esc(q.scene) + '</div>' +
      '<div class="vq-prompt">' + esc(q.prompt) + '</div>' +
      (q.kind === 'which-temp' ? '<div class="vq-sentence"><div class="vb-jp" lang="ja">' + esc(q.jp) + '</div><div class="kana-line" lang="ja">' + esc(q.kana) + '</div><div class="phonetic">' + esc(q.romaji) + '</div>' +
        '<div class="actions"><button class="act act-primary" type="button" data-speak="' + esc(q.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('vqListen')) + '</button><button class="act act-soft" type="button" data-speak="' + esc(q.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button></div></div>' : '') +
      '<div class="qz-opts vq-opts">' + q.options.map(function (o, i) {
        var cls = 'qz-opt vq-opt';
        if (state.vq.answered) { if (i === q.correct) cls += ' is-correct'; else if (i === state.vq.chosen) cls += ' is-wrong'; else cls += ' is-dim'; }
        return '<button class="' + cls + '" type="button" data-vq-opt="' + i + '"' + (state.vq.answered ? ' disabled' : '') + '><span class="qz-key">' + keys[i] + '</span><span class="qz-opt-main"' + (q.kind === 'pick-jp' ? ' lang="ja"' : '') + '>' + esc(o.main) + '</span>' + (o.sub ? '<span class="qz-opt-sub" lang="ja">' + esc(o.sub) + '</span>' : '') + '</button>';
      }).join('') + '</div>';
    if (state.vq.answered) {
      var ok = state.vq.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('vqCorrect') : t('vqWrong') + ' · ' + t('vqAutoSrs')) + '</b>' +
        '<p lang="ja">' + esc(q.jp) + ' — ' + esc(q.meaning) + '</p>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('vqNote')) + '</span><p>' + esc(q.note) + '</p></div>' +
        '<div class="actions"><button class="act act-primary" type="button" data-speak="' + esc(q.speak) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('vqListen')) + '</button><button class="act act-soft" type="button" data-speak="' + esc(q.speak) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button></div>' +
        '<button class="btn-primary qz-next" type="button" data-vq-next>' + esc(t('vqNext')) + '</button>' +
      '</div>';
    }
    html += '</div>';
    html += '<div class="vq-meta"><span class="vq-score">' + esc(fmt('vqScore', { s: state.vq.score, n: state.vq.total })) + '</span><button class="btn-ghost" type="button" data-vq-restart>' + esc(t('vqAgain')) + '</button></div>';
    box.innerHTML = html;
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
            correct: jpOpts.indexOf(it.jp), srsId: 'survival:' + it.id,
            explain: it.jp + ' (' + it.romaji + ') = ' + pick(it.t)
          });
        } else {
          // Japanese phrase → meaning
          var mOpts = shuffle([pick(it.t)].concat(others.map(function (x) { return pick(x.t); })));
          qs.push({
            big: it.jp, bigSub: it.kana + ' · ' + it.romaji, bigLang: 'ja',
            prompt: t('quizPromptMeaning'), promptSub: cat ? cat.icon + ' ' + pick(cat.name) : '',
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(pick(it.t)), srsId: 'survival:' + it.id,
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
          correct: mOpts.indexOf(pick(it.meaning)), srsId: 'dialects:' + it.id,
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
          correct: rOpts.indexOf(it.real.jp), srsId: 'anime:' + it.id,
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


  /* ═══════════════ 🔍 Global instant search (all tabs) ═══════════════ */
  var GS_ORDER = ['vocab', 'survival', 'patterns', 'dialects', 'anime', 'vibe', 'rizz', 'places', 'jfood'];
  var GS_LABEL = { vocab: 'gsTypeVocab', survival: 'gsTypeSurvival', patterns: 'gsTypePatterns', dialects: 'gsTypeDialects', anime: 'gsTypeAnime', vibe: 'gsTypeVibe', rizz: 'gsTypeRizz', places: 'gsTypePlaces', jfood: 'gsTypeJfood' };
  var GS_ICON = { vocab: '📚', survival: '🧳', patterns: '🧩', dialects: '🐙', anime: '🎬', vibe: '🌡️', rizz: '💘', places: '🗾', jfood: '🍜' };
  var GS_LIMIT = 6;
  var gsCache = null;

  function gsAll4(obj) { return obj ? [obj.en, obj.ko, obj.es, obj.zh].join(' ') : ''; }
  function gsBuildIndex() {
    if (gsCache) return gsCache;
    var out = [];
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      out.push({ type: 'vocab', id: it.id, badge: c ? c.icon + ' ' + pick(c.name) : '',
        jp: it.jp, kana: it.kana, romaji: it.romaji, meaning: pick(it.t),
        sub: it.ex.jp + ' — ' + pick(it.ex.t), speak: it.jp,
        hay: [it.jp, it.kana, it.romaji, gsAll4(it.t), it.ex.jp, it.ex.kana, it.ex.romaji, gsAll4(it.ex.t), c ? gsAll4(c.name) : ''].join(' ') });
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      out.push({ type: 'survival', id: it.id, badge: c ? c.icon + ' ' + pick(c.name) : '',
        jp: it.jp, kana: it.kana, romaji: it.romaji, meaning: pick(it.t), sub: pick(it.tip), speak: it.jp,
        hay: [it.jp, it.kana, it.romaji, gsAll4(it.t), gsAll4(it.tip), c ? gsAll4(c.name) : ''].join(' ') });
    });
    patternData().items.forEach(function (it) {
      var lv = patLevel(it.level); var ex = (it.examples || [])[0] || {};
      out.push({ type: 'patterns', id: it.id, badge: lv ? lv.icon + ' ' + pick(lv.name) : '',
        jp: it.pattern, kana: '', romaji: it.romaji, meaning: pick(it.meaning),
        sub: ex.jp ? (ex.jp + ' — ' + pick(ex.t)) : pick(it.slot), speak: ex.jp || it.pattern,
        hay: [it.pattern, it.romaji, gsAll4(it.slot), gsAll4(it.meaning), gsAll4(it.note), lv ? gsAll4(lv.name) : '']
          .concat((it.examples || []).map(function (e) { return [e.jp, e.kana, e.romaji, gsAll4(e.t)].join(' '); })).join(' ') });
    });
    dialectData().items.forEach(function (it) {
      var reg = null; dialectData().regions.forEach(function (r) { if (r.id === it.region) reg = r; });
      out.push({ type: 'dialects', id: it.id, badge: reg ? reg.flag + ' ' + regionShort(reg.id) : '',
        jp: it.dialect.jp, kana: it.dialect.kana, romaji: it.dialect.romaji, meaning: pick(it.meaning),
        sub: '🗼 ' + it.tokyo.jp + ' — ' + pick(it.scene), speak: it.dialect.jp,
        hay: [it.dialect.jp, it.dialect.kana, it.dialect.romaji, it.tokyo.jp, it.tokyo.kana, it.tokyo.romaji, gsAll4(it.scene), gsAll4(it.meaning), gsAll4(it.note), reg ? gsAll4(reg.name) : ''].join(' ') });
    });
    animeData().items.forEach(function (it) {
      out.push({ type: 'anime', id: it.id, badge: '',
        jp: it.real.jp, kana: it.real.kana, romaji: it.real.romaji, meaning: pick(it.meaning),
        sub: '🎬 ' + it.anime.jp + ' — ' + pick(it.scene), speak: it.real.jp,
        hay: [it.real.jp, it.real.kana, it.real.romaji, it.anime.jp, it.anime.kana, it.anime.romaji, gsAll4(it.scene), gsAll4(it.meaning), gsAll4(it.note)].join(' ') });
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat); var lv = (it.levels && it.levels[1]) || (it.levels && it.levels[0]) || {};
      var hay = [gsAll4(it.scene), c ? gsAll4(c.name) : ''];
      (it.levels || []).forEach(function (L) { hay.push([L.jp, L.kana, L.romaji, gsAll4(L.t), gsAll4(L.note)].join(' ')); });
      out.push({ type: 'vibe', id: it.id, badge: c ? c.icon + ' ' + pick(c.name) : '',
        jp: lv.jp || '', kana: lv.kana || '', romaji: lv.romaji || '', meaning: pick(lv.t || it.scene), sub: pick(it.scene), speak: lv.jp || '',
        hay: hay.join(' ') });
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      out.push({ type: 'rizz', id: it.id, badge: g ? g.icon + ' ' + pick(g.name) : '',
        jp: it.jp, kana: it.kana, romaji: it.romaji, meaning: pick(it.t), sub: pick(it.tip), speak: it.jp,
        hay: [it.jp, it.kana, it.romaji, gsAll4(it.t), gsAll4(it.tip), g ? gsAll4(g.name) : ''].join(' ') });
    });
    placesData().items.forEach(function (it) {
      var reg = placeRegion(it.region);
      out.push({ type: 'places', id: it.id, badge: reg ? reg.icon + ' ' + pick(reg.name) : '',
        jp: it.jp, kana: it.kana, romaji: it.romaji, meaning: pick(it.name),
        sub: pick(it.tagline) + ' — ' + it.phrase.jp, speak: it.phrase.jp,
        hay: [it.jp, it.kana, it.romaji, gsAll4(it.name), gsAll4(it.tagline), gsAll4(it.summary), it.phrase.jp, it.phrase.kana, it.phrase.romaji, gsAll4(it.phrase.t), gsAll4(it.transit), gsAll4(it.bestTime), reg ? gsAll4(reg.name) : ''].join(' ') });
    });
    jfoodData().items.forEach(function (it) {
      var c = jfoodCat(it.category);
      out.push({ type: 'jfood', id: it.id, badge: c ? c.icon + ' ' + pick(c.name) : '',
        jp: it.name.jp, kana: it.name.kana, romaji: it.name.romaji, meaning: pick(it.name.t), sub: pick(it.tagline), speak: it.order.jp,
        hay: [it.name.jp, it.name.kana, it.name.romaji, gsAll4(it.name.t), gsAll4(it.tagline), it.order.jp, it.order.kana, it.order.romaji, gsAll4(it.order.t), gsAll4(it.toppings), it.check.jp, it.check.kana, it.check.romaji, gsAll4(it.check.t), gsAll4(it.tip), gsAll4(it.allergens), c ? gsAll4(c.name) : ''].join(' ') });
    });
    out.forEach(function (it) { it.nhay = norm(it.hay); });
    gsCache = out;
    return out;
  }
  function gsSearch(q) {
    var raw = String(q || '').trim();
    if (!raw) return { total: 0, groups: {}, raw: raw };
    var tokens = raw.toLowerCase().split(/\s+/).map(norm).filter(Boolean);
    if (!tokens.length) return { total: 0, groups: {}, raw: raw };
    var idx = gsBuildIndex(); var groups = {}; var total = 0;
    idx.forEach(function (it) {
      var ok = true;
      for (var i = 0; i < tokens.length; i++) { if (it.nhay.indexOf(tokens[i]) === -1) { ok = false; break; } }
      if (!ok) return;
      total++;
      if (!groups[it.type]) groups[it.type] = [];
      groups[it.type].push(it);
    });
    return { total: total, groups: groups, raw: raw };
  }
  function gsCard(it) {
    var sp = it.speak || '';
    return '<article class="gs-card gs-t-' + esc(it.type) + '" data-gs-id="' + esc(it.id) + '">' +
      '<div class="gs-card-top">' +
        '<span class="chip gs-type-badge">' + GS_ICON[it.type] + ' ' + esc(t(GS_LABEL[it.type])) + '</span>' +
        (it.badge ? '<span class="chip gs-badge">' + esc(it.badge) + '</span>' : '') +
      '</div>' +
      '<div class="gs-card-body">' +
        '<div class="gs-jp" lang="ja">' + esc(it.jp) + '</div>' +
        (it.kana ? '<div class="gs-kana" lang="ja">' + esc(it.kana) + '</div>' : '') +
        (it.romaji ? '<div class="gs-romaji">' + esc(it.romaji) + '</div>' : '') +
        '<div class="gs-mean">' + esc(it.meaning) + '</div>' +
        (it.sub ? '<div class="gs-sub" lang="ja">' + esc(it.sub) + '</div>' : '') +
      '</div>' +
      '<div class="gs-card-acts">' +
        (sp ? '<button class="gs-act gs-act-primary" type="button" data-speak="' + esc(sp) + '" data-rate="1" data-pulse="1">🔊 1.0x</button>' : '') +
        (sp ? '<button class="gs-act gs-act-soft" type="button" data-speak="' + esc(sp) + '" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' : '') +
        '<button class="gs-jump-btn" type="button" data-gs-jump="' + esc(it.type) + '|' + esc(it.id) + '">' + esc(t('gsJump')) + '</button>' +
      '</div>' +
    '</article>';
  }
  function renderGlobalSearch() {
    var modal = $('#searchModal');
    if (!modal || modal.hidden) return;
    var res = gsSearch(state.gsQuery);
    var box = $('#gsResults'); var empty = $('#gsEmpty'); var count = $('#gsCount'); var tip = $('#gsTip'); var clr = $('#gSearchClear');
    if (clr) clr.hidden = !state.gsQuery;
    if (tip) tip.textContent = t('gsTip');
    if (!state.gsQuery.trim()) {
      box.innerHTML = ''; if (empty) { empty.hidden = false; empty.textContent = t('gsEmpty'); }
      if (count) count.textContent = ''; return;
    }
    if (count) count.textContent = res.total === 1 ? t('gsCountOne') : fmt('gsCount', { n: res.total });
    if (!res.total) {
      box.innerHTML = ''; if (empty) { empty.hidden = false; empty.textContent = fmt('gsNoResults', { q: state.gsQuery.trim() }); }
      return;
    }
    if (empty) empty.hidden = true;
    var html = '';
    GS_ORDER.forEach(function (type) {
      var arr = res.groups[type]; if (!arr || !arr.length) return;
      var shown = arr.slice(0, GS_LIMIT);
      html += '<section class="gs-group" data-gs-group="' + type + '">' +
        '<h3 class="gs-group-title"><span>' + GS_ICON[type] + ' ' + esc(t(GS_LABEL[type])) + '</span><small>' + arr.length + '</small></h3>' +
        shown.map(gsCard).join('') +
        (arr.length > shown.length ? '<p class="gs-more">' + esc(fmt('gsMore', { n: arr.length - shown.length })) + '</p>' : '') +
      '</section>';
    });
    box.innerHTML = html;
  }
  function openGlobalSearch() {
    var m = $('#searchModal'); if (!m) return;
    m.hidden = false; document.body.classList.add('modal-open');
    var inp = $('#gSearchInput');
    if (inp) {
      if (inp.value !== state.gsQuery) inp.value = state.gsQuery;
      window.setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }
    renderGlobalSearch();
  }
  function closeGlobalSearch() {
    var m = $('#searchModal'); if (!m || m.hidden) return;
    m.hidden = true; document.body.classList.remove('modal-open');
  }
  function gsJump(type, id) {
    closeGlobalSearch();
    var sel = null;
    if (type === 'vocab') {
      state.vocCat = 'all'; state.vocQuery = ''; var vi = $('#vocSearch'); if (vi) vi.value = '';
      var i1 = 0; vocabData().items.forEach(function (x, k) { if (x.id === id) i1 = k; });
      state.vocPage = Math.floor(i1 / VOC_PAGE) + 1;
      selectTab('vocab'); sel = '.voc-card[data-id="' + id + '"]';
    } else if (type === 'survival') {
      state.survCat = 'all'; state.survQuery = ''; var si = $('#survSearch'); if (si) si.value = '';
      var i2 = 0; survival().items.forEach(function (x, k) { if (x.id === id) i2 = k; });
      state.survPage = Math.floor(i2 / PAGE) + 1;
      selectTab('survival'); sel = '.surv-card[data-id="' + id + '"]';
    } else if (type === 'patterns') {
      state.patLevel = 'all'; state.patQuery = ''; var pi = $('#patSearch'); if (pi) pi.value = '';
      var i3 = 0; patternData().items.forEach(function (x, k) { if (x.id === id) i3 = k; });
      state.patPage = Math.floor(i3 / PAT_PAGE) + 1;
      selectTab('patterns'); sel = '.pat-card[data-id="' + id + '"]';
    } else if (type === 'dialects') {
      state.dialRegion = 'all'; state.dialOpen = id;
      selectTab('dialects'); sel = '.cmp-card[data-dial="' + id + '"]';
    } else if (type === 'anime') {
      selectTab('anime'); sel = '.an-card[data-id="' + id + '"]';
    } else if (type === 'vibe') {
      state.vibeMode = 'slider'; state.vibeCat = 'all';
      var i4 = 0; vibeData().items.forEach(function (x, k) { if (x.id === id) i4 = k; });
      state.vibePage = Math.floor(i4 / VB_PAGE) + 1;
      if (state.vibeSel[id] == null) state.vibeSel[id] = 1;
      selectTab('vibe'); sel = '.vb-card[data-id="' + id + '"]';
    } else if (type === 'rizz') {
      state.vibeMode = 'rizz'; state.rizzGroup = 'all';
      var i5 = 0; rizzData().items.forEach(function (x, k) { if (x.id === id) i5 = k; });
      state.rizzPage = Math.floor(i5 / RZ_PAGE) + 1;
      selectTab('vibe'); sel = '.rz-card[data-id="' + id + '"]';
    } else if (type === 'places') {
      state.placesRegion = 'all';
      selectTab('places'); sel = '.pl-card[data-id="' + id + '"]';
    } else if (type === 'jfood') {
      state.jfoodCat = 'all';
      selectTab('jfood'); sel = '.jf-card[data-id="' + id + '"]';
    }
    if (!sel) return;
    window.setTimeout(function () {
      var el = document.querySelector(sel); if (!el) return;
      try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) {} }
      el.classList.add('gs-flash');
      window.setTimeout(function () { el.classList.remove('gs-flash'); }, 1900);
    }, 90);
  }

  /* ═══════════════ Pro modal & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', patterns: 'proNotePatterns', dialects: 'proNoteDialects', anime: 'proNoteAnime', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', places: 'proNotePlaces', jfood: 'proNoteJfood', quiz: 'proNoteQuiz', generic: 'proNoteGeneric' };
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

    // global search
    if (tgt.closest('#globalSearchBtn')) { openGlobalSearch(); return; }
    if (tgt.closest('#searchCloseBtn') || tgt.closest('#searchBackdrop')) { closeGlobalSearch(); return; }
    var gsj = tgt.closest('[data-gs-jump]');
    if (gsj) { var gsp = gsj.getAttribute('data-gs-jump').split('|'); gsJump(gsp[0], gsp[1]); return; }
    if (tgt.closest('#gSearchClear')) {
      state.gsQuery = ''; var ginp = $('#gSearchInput'); if (ginp) { ginp.value = ''; ginp.focus(); }
      renderGlobalSearch(); return;
    }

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

    // 🔁 3x loop buttons (Survival · Pattern · Rizz)
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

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

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // 🔁 SRS add/remove + Review tab controls (v1.5)
    var srsa = tgt.closest('[data-srs-add]');
    if (srsa) {
      var said = srsa.getAttribute('data-srs-add');
      if (state.srs[said]) { srsRemove(said); showToast(t('rvSavedOff')); }
      else { srsAdd(said, false); questStep('save'); showToast(t('rvSavedOn')); }
      renderTab(state.tab, true);
      return;
    }
    var srsr = tgt.closest('[data-srs-remove]');
    if (srsr) {
      var srid = srsr.getAttribute('data-srs-remove');
      srsRemove(srid);
      if (state.rvQ && state.rvQ.id === srid) { state.rvQ = null; state.rvAnswered = false; state.rvChosen = -1; }
      renderReview();
      return;
    }
    var rvf = tgt.closest('[data-rv-filter]');
    if (rvf) { state.srsFilter = rvf.getAttribute('data-rv-filter'); renderReview(); return; }
    var rvo = tgt.closest('[data-rv-opt]');
    if (rvo) {
      if (state.rvAnswered || !state.rvQ) return;
      var ri = parseInt(rvo.getAttribute('data-rv-opt'), 10);
      state.rvChosen = ri; state.rvAnswered = true;
      srsCountReview();
      if (ri === state.rvQ.correct) { srsPromote(state.rvQ.id); questStep('quiz'); }
      else { srsReset(state.rvQ.id); }
      renderReview();
      return;
    }
    if (tgt.closest('[data-rv-next]')) { state.rvQ = null; state.rvAnswered = false; state.rvChosen = -1; renderReview(); return; }
    // 🌡️ Vibe Lab Quiz controls (v1.5)
    var vqo = tgt.closest('[data-vq-opt]');
    if (vqo) {
      if (state.vq.answered || !state.vq.q) return;
      var vqi = parseInt(vqo.getAttribute('data-vq-opt'), 10);
      state.vq.chosen = vqi; state.vq.answered = true; state.vq.total++;
      if (vqi === state.vq.q.correct) { state.vq.score++; questStep('quiz'); }
      else { srsAdd('vibe:' + state.vq.q.id, true); }
      renderVibeQuiz();
      return;
    }
    if (tgt.closest('[data-vq-next]')) { state.vq.q = null; state.vq.answered = false; state.vq.chosen = -1; renderVibeQuiz(); return; }
    if (tgt.closest('[data-vq-restart]')) { state.vq = { q: null, answered: false, chosen: -1, score: 0, total: 0 }; renderVibeQuiz(); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }
    // Places region pills / J-Food category pills
    var plr = tgt.closest('[data-place-region]');
    if (plr) { state.placesRegion = plr.getAttribute('data-place-region'); renderPlaces(); return; }
    var jfc = tgt.closest('[data-jfood-cat]');
    if (jfc) { state.jfoodCat = jfc.getAttribute('data-jfood-cat'); renderJfood(); return; }
    var plcard = tgt.closest('.pl-card.is-locked');
    if (plcard && !tgt.closest('button')) { openPro('places'); return; }
    var jfcard = tgt.closest('.jf-card.is-locked');
    if (jfcard && !tgt.closest('button')) { openPro('jfood'); return; }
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
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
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
      else if (state.quiz.qs[state.quiz.idx].srsId) srsAdd(state.quiz.qs[state.quiz.idx].srsId, true);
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
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (tgt && tgt.id === 'gSearchInput') {
      state.gsQuery = tgt.value || '';
      renderGlobalSearch();
      return;
    }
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
    if (tgt && tgt.id === 'vocSearch') {
      state.vocQuery = tgt.value || '';
      state.vocPage = 1;
      renderVocab();
    }
    if (tgt && tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      var sm = $('#searchModal');
      if (sm && !sm.hidden) { closeGlobalSearch(); return; }
      if (loop.active) stopLoop(); closePro();
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Auto-translate guard (v1.5) ═══════════════ */
  function markNoTranslate(root) {
    var scope = root || document;
    var els = scope.querySelectorAll('[lang="ja"], .phonetic, .kt-rom, .kd-rom, .kd-word-rom, .pat-romaji, .cmp-kana, .gs-kana, .kana-tile, .kd-char, .kt-char, .pat-formula, .jp-big, .kana-line');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.classList.contains('notranslate')) el.classList.add('notranslate');
      if (el.getAttribute('translate') !== 'no') el.setAttribute('translate', 'no');
    }
  }
  function initNoTranslateGuard() {
    markNoTranslate(document);
    if (typeof MutationObserver === 'undefined') return;
    var pending = null;
    var mo = new MutationObserver(function () {
      if (pending) return;
      pending = requestAnimationFrame(function () { pending = null; markNoTranslate(document); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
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
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = (state.lang === 'zh') ? 'zh-Hant' : state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreak();
    updateProPill();
    loadQuest();
    renderQuest();
    updateReviewBadge();

    initNoTranslateGuard();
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
    speakLoop3: speakLoop3,
    stopLoop: stopLoop,
    openPro: openPro,
    startQuiz: startQuiz,
    patternData: patternData,
    placesData: placesData,
    jfoodData: jfoodData,
    dataCounts: dataCounts,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    questStep: questStep,
    renderQuest: renderQuest,
    openGlobalSearch: openGlobalSearch,
    closeGlobalSearch: closeGlobalSearch,
    gsSearch: gsSearch,
    gsJump: gsJump,
    gsBuildIndex: gsBuildIndex,
    srsAdd: srsAdd, srsPromote: srsPromote, srsReset: srsReset, srsRemove: srsRemove,
    srsLoad: srsLoad, srsDueIds: srsDueIds, srsIds: srsIds, srsToday: srsToday,
    renderReview: renderReview, renderVibeQuiz: renderVibeQuiz, vqBuild: vqBuild,
    updateReviewBadge: updateReviewBadge
  };
})();
