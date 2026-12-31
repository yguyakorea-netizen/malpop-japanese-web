/* MalPop Japanese v2.4 — app logic
   Pure vanilla JS. No external requests, no CDN.
   Data files: data-kana.js · data-survival.js · pack2 · pack3 · pack4 · pack5 (1,000 phrases)
               · data-patterns.js · pack3 · pack4 · pack5 · data-patterns-ext2k.js · data-patterns-ext3k.js (4,000 patterns · 15 categories) · data-dialects.js (500) · data-anime.js (300)
               · data-vocab.js · pack2–7 · data-vocab-ext1k.js · data-vocab-ext2k.js · data-vocab-ext3k.js (7,000 words · 50 categories) · data-vibe.js (50 politeness trios) + data-vibe-pack2.js (+50 → 100) · data-rizz.js (200 flirting/compliment lines)
               · data-places-30.js (30 places) · data-jfood-30.js (30 dishes)
   v1.5: 🔁 Review Notebook (SRS 1·3·7·14·30) · 🌡️ Vibe Lab Quiz (temperature quiz) · global search 5,100 items
   v2.0: 💼 Business 140 · 😂 Humor & Hidden Meaning 300 · 🔄 Literal vs Natural 200 · 🧩 Patterns 1,000 → 3,000 (data-patterns-ext2k.js) · global search 7,740 items · 14 tabs
   v2.1: 🎧 Hands-Free continuous listening (3-line preview → Pro · ja 1.0x → 0.8s → meaning → 0.8s → ja 0.8x → next) · 💘 Love & Rizz 30 → 200 (5×40, 20 SAMPLE / 180 PRO) · 🎟️ Klook affiliate banner (Places · J-Food · Survival) · global search 7,910 items
   v2.2: 🌡️ Vibe Slider 50 → 100 (+50 original trios · 10 new categories · data-vibe-pack2.js · 20 SAMPLE / 80 PRO) · 🐙 Dialects 260 → 300 (+40 · 5 per region) · global search 8,000 items
   v2.3: 🔗 Glue Words 100 (connectors · adverbs · particles · fillers · casual↔polite pairs · data-connectors-100.js · 15 SAMPLE / 85 PRO) · global search 8,100 items · 15 tabs
   v2.4: 📚 Vocab 3,000 → 4,000 (+1,000 · 10 new categories · data-vocab-pack7.js) · 🧳 Survival 600 → 1,000 (+400 · data-survival-pack5.js · 8 categories) · 🎬 Anime vs Real 100 → 300 (+200) · 🐙 Dialects 300 → 500 (+200) · 🔗 Glue Words 100 → 200 (+100) · global search 10,000 items · 1만 클럽
   v2.5: 📚 Vocab 4,000 → 5,000 (+1,000 · 10 new categories × 100 · data-vocab-ext1k.js lazily loaded · 10 UI-language meanings) · 🃏 3D swipe flashcard (3D flip · swipe ←/→ → SRS · shuffle · auto-play · N/M progress · category filter) · global search expanded
   v2.6: 📚 Vocab 5,000 → 6,000 (+1,000 · 10 new categories × 100 · data-vocab-ext2k.js lazily loaded · 10 UI-language meanings) · 🧳 Survival 1,000 → 2,000 (+1,000 · 10 new categories × 100 · data-survival-pack6.js lazily loaded · 10 UI-language meanings & tips)
   v2.7: 📚 Vocab 6,000 → 7,000 (+1,000 · 10 new categories × 100 · data-vocab-ext3k.js lazily loaded) · 🧳 Survival 2,000 → 3,000 (+1,000 · 10 new categories × 100 · data-survival-pack7.js lazily loaded) · 🧩 Patterns 3,000 → 4,000 (+1,000 · 5 new categories × 200 · data-patterns-ext3k.js lazily loaded) · global search 16,000 items · 🔊 smart TTS voice picker (exact locale 1000 + quality +40 / eSpeak·compact −80 · voiceschanged safe binding · session-once ttsNoVoice toast ×10)
   TTS: Web Speech API (ja-JP smart voice picker) with a safe silent fallback. */
(function () {
  'use strict';

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_jp_lang_v1', phon: 'malpop_jp_phon_v1', pro: 'malpop_jp_pro_v1',
    streak: 'malpop_jp_streak_v1', saved: 'malpop_jp_saved_v1', quiz: 'malpop_jp_quiz_v1',
    quest: 'malpop_jp_quest_v1', vocSaved: 'malpop_jp_vocab_saved_v1', vibeSaved: 'malpop_jp_vibe_saved_v1',
    srs: 'malpop_jp_srs_v1', srsDaily: 'malpop_jp_srs_daily_v1',
    glueSaved: 'malpop_jp_glue_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt'];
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
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 },
    bizCat: 'all', humCat: 'all', litCat: 'all', bizPage: 1, humPage: 1, litPage: 1,
    glueCat: 'all', gluePage: 1, glueSaved: {}
  };
  var PAGE = 12;
  var PAT_PAGE = 10;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PARITY_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n (10 learner UI languages) ═══════════════ */
  var I18N = {
    en: {
      wpText: 'jp.malpop.com · v2.0',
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
      survTitle: 'Travel Survival — {surv} phrases', survSub: '9 real-life situations · {surv} phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.',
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
      footPrivacy: 'Privacy Policy', footContact: 'Contact', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'Speech is not available on this browser — read the romaji aloud instead.',
      questTitle: '🔥 Daily 3-Min Quest', questAria: 'Daily 3-minute quest', questProgress: '{n} / 3 done',
      questListen: 'Listen 3 times', questSave: 'Save 1 bookmark', questQuiz: 'Finish 1 quiz',
      questDone: 'Quest complete! 🎉 Come back tomorrow.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})', tabPlaces: '🗾 Places ({pl})', tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Vocab — {voc} essential words', vocSub: '20 categories · {voc} high-frequency words. Tap 🔊 to hear the word, then the example phrase at 1.0x or 0.8x. ⭐ saves for later.',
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
      placesTitle: 'Japan Top 30 Must-See Places', placesSub: 'Tokyo · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Day Trips · Hokuriku · Chubu · Chugoku & Setouchi · Kyushu. Summary (EN · KO · ES · 繁中), a local phrase you can actually use, and transit tips.',
      jfoodTitle: 'J-Food 30 — Must-Eat Dishes & How to Order', jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki and more. Order phrase, toppings, allergy/spice check and eating tips in 4 languages (EN · KO · ES · 繁中).',
      proNotePlaces: 'PRO places ({plP} of {pl}) unlock with MalPop Pro. {plS} SAMPLE places are open now.',
      proNoteJfood: 'PRO dishes ({jfP} of {jf}) unlock with MalPop Pro. {jfS} SAMPLE dishes are open now.',
      emgTitle: 'Emergency & travel phone numbers — tap to call',
      emgAria: 'Emergency and travel phone numbers',
      emgPoliceName: 'Police',
      emgPoliceSub: '24 hours · Japan',
      emgFireName: 'Fire / Ambulance',
      emgFireSub: '24 hours · Japan',
      emgJntoName: 'JNTO Japan Visitor Hotline',
      emgJntoSub: '24h · English · Chinese · Korean · Japanese',
      emgJntoAlt: 'From abroad: +81-50-3816-2787',
      emgLostName: 'Police Lost & Found (Tokyo)',
      emgLostSub: 'Mon–Fri 8:30–17:15',
      emgInfoName: 'Police consultation for foreign nationals (Tokyo)',
      emgInfoSub: 'Mon–Fri 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Tap a number to call. From abroad or a foreign SIM, dial +81 and drop the first 0 (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Travel emergency lock-screen wallpaper (9:16)',
      wlSub: '1080×1920 PNG · the top 28% stays clear for the lock-screen clock.',
      wlChkPeanut: 'No peanuts',
      wlChkPork: 'No pork',
      wlChkSeafood: 'Seafood allergy',
      wlChkSpicy: 'Not spicy',
      wlChkVeg: 'Vegetarian',
      wlAddrLabel: 'Hotel / lodging address (optional)',
      wlAddrPh: 'Paste your hotel name or address…',
      wlAddrHint: 'Shown together with 「ここへお願いします」 — please take me here.',
      wlBtn: 'Save wallpaper PNG · 1080×1920',
      wlPreviewAria: 'Wallpaper preview',
      wlSavedToast: 'Wallpaper saved — check your downloads.',
      wlHint: 'Emergency numbers are always included. Tick the phrases you need and they appear in big Japanese right on your lock screen.',
      wlPhPeanut: 'No peanuts, please',
      wlPhPork: 'I can’t eat pork',
      wlPhSeafood: 'I have a shellfish & seafood allergy',
      wlPhSpicy: 'Not spicy, please',
      wlPhVeg: 'I’m vegetarian',
      wlShare: 'Share wallpaper',
      micAria: 'Voice search',
      micListening: 'Listening…',
      micUnsupported: 'Voice search is not supported on this browser — type your search instead.',
      micDenied: 'Microphone access was blocked — allow the mic or type your search.',
      micError: 'Couldn’t hear that — please try again or type your search.',
      micDone: 'Voice captured — showing matches.',
      proNoteMic: '🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.',
      proNoteQuiz: 'PRO quiz questions unlock with MalPop Pro. The SAMPLE rounds are open now.',
    },
    ko: {
      wpText: 'jp.malpop.com · v2.0',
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
      survTitle: '여행 생존 회화 — {surv}문장', survSub: '실생활 9가지 상황 · {surv}문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.',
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
      footPrivacy: '개인정보처리방침', footContact: '문의', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: '이 브라우저에서는 음성 재생이 안 돼요 — 로마자를 소리 내어 읽어 보세요.',
      questTitle: '🔥 오늘의 3분 퀘스트', questAria: '오늘의 3분 퀘스트', questProgress: '{n} / 3 완료',
      questListen: '3번 듣기', questSave: '북마크 1개 저장', questQuiz: '퀴즈 1개 완료',
      questDone: '퀘스트 완료! 🎉 내일 또 만나요.',
      tabVocab: '📚 단어 ({voc})', tabVibe: '🌡️ 말투 ({vb})', tabPlaces: '🗾 명소 ({pl})', tabJfood: '🍜 J-푸드 ({jf})',
      vocTitle: '단어장 — 필수 일본어 {voc}개', vocSub: '20개 카테고리 · 고빈도 단어 {voc}개. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐는 저장.',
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
      placesTitle: '일본 필수 명소 TOP 30', placesSub: '도쿄 · 교토 · 오사카 · 후쿠오카 · 홋카이도 · 오키나와 · 근교 여행 · 호쿠리쿠 · 주부 · 주고쿠·세토우치 · 규슈. 요약(영·한·서·중번체), 현지에서 바로 쓰는 한마디, 이동 팁까지.',
      jfoodTitle: 'J-푸드 30 — 꼭 먹어야 할 일본 음식과 주문법', jfoodSub: '라멘 · 스시 · 오야코동 · 몬자야키 · 모쓰나베 · 도라야키 등. 주문법, 토핑, 알레르기·매운맛 체크, 먹는 법을 4개 언어(영·한·서·중번체)로.',
      proNotePlaces: 'PRO 명소({pl}곳 중 {plP}곳)는 MalPop Pro로 열려요. SAMPLE {plS}곳은 지금 열려 있어요.',
      proNoteJfood: 'PRO 음식({jf}개 중 {jfP}개)은 MalPop Pro로 열려요. SAMPLE {jfS}개는 지금 열려 있어요.',
      emgTitle: '긴급·여행 전화번호 — 눌러서 바로 전화',
      emgAria: '긴급 및 여행 전화번호',
      emgPoliceName: '경찰',
      emgPoliceSub: '24시간 · 일본',
      emgFireName: '소방·구급',
      emgFireSub: '24시간 · 일본',
      emgJntoName: 'JNTO 24시간 여행자 핫라인',
      emgJntoSub: '24시간 · 영어·중국어·한국어·일본어',
      emgJntoAlt: '해외에서: +81-50-3816-2787',
      emgLostName: '경찰 분실물 센터(도쿄)',
      emgLostSub: '월–금 8:30–17:15',
      emgInfoName: '경찰 외국어 상담(도쿄)',
      emgInfoSub: '월–금 8:30–17:15 · 영·중·한·베·필·스·태·페·우르두',
      emgNote: '번호를 누르면 바로 전화가 걸려요. 해외 또는 외국 유심에서는 맨 앞 0을 빼고 +81을 붙여요 (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 여행 비상 잠금화면 배경화면 (9:16)',
      wlSub: '1080×1920 PNG · 상단 28%는 잠금화면 시계 자리로 비워 둬요.',
      wlChkPeanut: '땅콩 빼기',
      wlChkPork: '돼지고기 빼기',
      wlChkSeafood: '해산물 알레르기',
      wlChkSpicy: '안 맵게',
      wlChkVeg: '채식',
      wlAddrLabel: '숙소·호텔 주소 (선택)',
      wlAddrPh: '호텔 이름이나 주소를 붙여넣어 주세요…',
      wlAddrHint: '「ここへお願いします」(여기로 부탁합니다)와 함께 표시돼요.',
      wlBtn: '배경화면 PNG 저장 · 1080×1920',
      wlPreviewAria: '배경화면 미리보기',
      wlSavedToast: '배경화면을 저장했어요 — 다운로드를 확인해 주세요.',
      wlHint: '긴급 전화번호는 항상 들어가요. 필요한 문구를 체크하면 잠금화면에 일본어 큰 글씨로 바로 표시돼요.',
      wlPhPeanut: '땅콩 빼주세요',
      wlPhPork: '돼지고기는 못 먹어요',
      wlPhSeafood: '갑각류·해산물 알레르기가 있어요',
      wlPhSpicy: '안 맵게 해주세요',
      wlPhVeg: '채식주의자예요',
      wlShare: '배경화면 공유',
      micAria: '음성 검색',
      micListening: '듣고 있어요…',
      micUnsupported: '이 브라우저는 음성 검색을 지원하지 않아요 — 직접 입력해 주세요.',
      micDenied: '마이크 권한이 막혀 있어요 — 마이크를 허용하거나 직접 입력해 주세요.',
      micError: '잘 듣지 못했어요 — 다시 말하거나 직접 입력해 주세요.',
      micDone: '음성을 인식했어요 — 검색 결과를 보여 줄게요.',
      proNoteMic: '🎙️ 음성 문장 찾기는 MalPop Pro 기능이에요. 출시 시 MalPop Pro로 열려요.',
      proNoteQuiz: 'PRO 퀴즈 문항은 MalPop Pro로 열려요. SAMPLE 문제는 지금 바로 풀 수 있어요.',
    },
    es: {
      wpText: 'jp.malpop.com · v2.0',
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
      survTitle: 'Supervivencia viajera — {surv} frases', survSub: '9 situaciones reales · {surv} frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.',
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
      footPrivacy: 'Política de privacidad', footContact: 'Contacto', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'La voz no está disponible en este navegador: lee el romaji en voz alta.',
      questTitle: '🔥 Misión diaria de 3 min', questAria: 'Misión diaria de 3 minutos', questProgress: '{n} / 3 hechas',
      questListen: 'Escuchar 3 veces', questSave: 'Guardar 1 favorito', questQuiz: 'Completar 1 quiz',
      questDone: '¡Misión completada! 🎉 Vuelve mañana.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})', tabPlaces: '🗾 Lugares ({pl})', tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Vocab — {voc} palabras esenciales', vocSub: '20 categorías · {voc} palabras frecuentes. Toca 🔊 para oír la palabra y la frase de ejemplo a 1.0x o 0.8x. ⭐ guarda para después.',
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
      placesTitle: '30 lugares imprescindibles de Japón', placesSub: 'Tokio · Kioto · Osaka · Fukuoka · Hokkaido · Okinawa · Excursiones · Hokuriku · Chubu · Chugoku y Setouchi · Kyushu. Resumen (EN · KO · ES · 繁中), una frase local y consejos de transporte.',
      jfoodTitle: 'J-Food 30 — platos imprescindibles y cómo pedirlos', jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki y más. Frase para pedir, toppings, alérgenos y picante, y cómo comerlo en 4 idiomas (EN · KO · ES · 繁中).',
      proNotePlaces: 'Los lugares PRO ({plP} de {pl}) se desbloquean con MalPop Pro. {plS} lugares SAMPLE ya están abiertos.',
      proNoteJfood: 'Los platos PRO ({jfP} de {jf}) se desbloquean con MalPop Pro. {jfS} platos SAMPLE ya están abiertos.',
      emgTitle: 'Teléfonos de emergencia y viaje — toca para llamar',
      emgAria: 'Teléfonos de emergencia y de viaje',
      emgPoliceName: 'Policía',
      emgPoliceSub: '24 horas · Japón',
      emgFireName: 'Bomberos / Ambulancia',
      emgFireSub: '24 horas · Japón',
      emgJntoName: 'JNTO Japan Visitor Hotline',
      emgJntoSub: '24 h · inglés · chino · coreano · japonés',
      emgJntoAlt: 'Desde el extranjero: +81-50-3816-2787',
      emgLostName: 'Objetos perdidos de la policía (Tokio)',
      emgLostSub: 'lun–vie 8:30–17:15',
      emgInfoName: 'Consulta policial para extranjeros (Tokio)',
      emgInfoSub: 'lun–vie 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Toca un número para llamar. Desde el extranjero o con una SIM extranjera, marca +81 y quita el primer 0 (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Fondo de pantalla de emergencia para viaje (9:16)',
      wlSub: 'PNG de 1080×1920 · el 28 % superior queda libre para el reloj de la pantalla de bloqueo.',
      wlChkPeanut: 'Sin cacahuetes',
      wlChkPork: 'Sin cerdo',
      wlChkSeafood: 'Alergia a mariscos',
      wlChkSpicy: 'No picante',
      wlChkVeg: 'Vegetariano',
      wlAddrLabel: 'Dirección del hotel o alojamiento (opcional)',
      wlAddrPh: 'Pega el nombre o la dirección de tu hotel…',
      wlAddrHint: 'Se muestra junto con 「ここへお願いします」 — lléveme aquí, por favor.',
      wlBtn: 'Guardar fondo PNG · 1080×1920',
      wlPreviewAria: 'Vista previa del fondo',
      wlSavedToast: 'Fondo guardado — revisa tus descargas.',
      wlHint: 'Los números de emergencia siempre se incluyen. Marca las frases que necesitas y aparecerán en japonés grande en tu pantalla de bloqueo.',
      wlPhPeanut: 'Sin cacahuetes, por favor',
      wlPhPork: 'No como cerdo',
      wlPhSeafood: 'Tengo alergia a mariscos y pescado',
      wlPhSpicy: 'No picante, por favor',
      wlPhVeg: 'Soy vegetariano/a',
      wlShare: 'Compartir fondo',
      micAria: 'Búsqueda por voz',
      micListening: 'Escuchando…',
      micUnsupported: 'Este navegador no admite la búsqueda por voz: escribe tu búsqueda.',
      micDenied: 'Se bloqueó el acceso al micrófono: permite el micrófono o escribe tu búsqueda.',
      micError: 'No se entendió: inténtalo de nuevo o escribe tu búsqueda.',
      micDone: 'Voz captada: mostrando resultados.',
      proNoteMic: '🎙️ La búsqueda por voz es una función de MalPop Pro. Se desbloquea con MalPop Pro al lanzarse.',
      proNoteQuiz: 'Las preguntas PRO del quiz se desbloquean con MalPop Pro. Las rondas SAMPLE ya están abiertas.',
    },
    zh: {
      wpText: 'jp.malpop.com · v2.0',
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
      survTitle: '旅遊生存 — {surv} 句', survSub: '9 種實用情境 · {surv} 句。點 🔊 聽發音、🐢 慢速、⭐ 收藏到自己的清單。',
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
      footPrivacy: '隱私權政策', footContact: '聯絡我們', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: '這個瀏覽器無法播放語音 — 請試著把羅馬拼音念出來。',
      questTitle: '🔥 每日 3 分鐘任務', questAria: '每日 3 分鐘任務', questProgress: '{n} / 3 完成',
      questListen: '聽 3 次', questSave: '收藏 1 個單字', questQuiz: '完成 1 次測驗',
      questDone: '任務完成！🎉 明天再來。',
      tabVocab: '📚 單字 ({voc})', tabVibe: '🌡️ 語氣 ({vb})', tabPlaces: '🗾 景點 ({pl})', tabJfood: '🍜 日式美食 ({jf})',
      vocTitle: '單字庫 — 必備日語 {voc} 字', vocSub: '20 個分類 · {voc} 個高頻字。點 🔊 聽單字，再用 1.0x／0.8x 聽例句。⭐ 可以收藏。',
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
      placesTitle: '日本必去景點 TOP 30', placesSub: '東京 · 京都 · 大阪 · 福岡 · 北海道 · 沖繩 · 近郊一日遊 · 北陸 · 中部 · 中國·瀨戶內 · 九州。摘要（英·韓·西·繁中）、當地實用一句話與交通小撇步。',
      jfoodTitle: 'J-Food 30 — 必吃日本美食與點餐法', jfoodSub: '拉麵 · 壽司 · 親子丼 · 文字燒 · 內臟鍋 · 銅鑼燒等。點餐句、配料、過敏與辣度確認、吃法，4 種語言（英·韓·西·繁中）一次看。',
      proNotePlaces: 'PRO 景點（{pl} 處中的 {plP} 處）以 MalPop Pro 解鎖。SAMPLE {plS} 處現在就開放。',
      proNoteJfood: 'PRO 美食（{jf} 道中的 {jfP} 道）以 MalPop Pro 解鎖。SAMPLE {jfS} 道現在就開放。',
      emgTitle: '緊急與旅遊電話 — 點一下直接撥打',
      emgAria: '緊急與旅遊電話號碼',
      emgPoliceName: '警察',
      emgPoliceSub: '24 小時 · 日本',
      emgFireName: '消防・救護車',
      emgFireSub: '24 小時 · 日本',
      emgJntoName: 'JNTO 24 小時訪日旅客熱線',
      emgJntoSub: '24 小時 · 英文・中文・韓文・日文',
      emgJntoAlt: '海外撥打：+81-50-3816-2787',
      emgLostName: '警察遺失物中心（東京）',
      emgLostSub: '週一至週五 8:30–17:15',
      emgInfoName: '警察外國人諮詢專線（東京）',
      emgInfoSub: '週一至週五 8:30–17:15 · 英・中・韓・越・菲・西・泰・波斯・烏爾都',
      emgNote: '點號碼即可撥打。在海外或使用外國 SIM 卡時，請加 +81 並去掉開頭的 0（050-3816-2787 → +81-50-3816-2787）。',
      wlTitle: '📱 旅遊緊急鎖定螢幕桌布（9:16）',
      wlSub: '1080×1920 PNG · 上方 28% 留白給鎖定螢幕時鐘。',
      wlChkPeanut: '不要花生',
      wlChkPork: '不吃豬肉',
      wlChkSeafood: '海鮮過敏',
      wlChkSpicy: '不要太辣',
      wlChkVeg: '素食',
      wlAddrLabel: '飯店／住宿地址（選填）',
      wlAddrPh: '貼上飯店名稱或地址…',
      wlAddrHint: '會與「ここへお願いします」一起顯示 — 請帶我到這裡。',
      wlBtn: '儲存桌布 PNG · 1080×1920',
      wlPreviewAria: '桌布預覽',
      wlSavedToast: '桌布已儲存 — 請查看下載項目。',
      wlHint: '緊急電話一定會顯示。勾選需要的句子，就會以大大日文出現在你的鎖定螢幕上。',
      wlPhPeanut: '請不要花生',
      wlPhPork: '我不能吃豬肉',
      wlPhSeafood: '我對甲殼類和海鮮過敏',
      wlPhSpicy: '請給我不要太辣的',
      wlPhVeg: '我吃素',
      wlShare: '分享桌布',
      micAria: '語音搜尋',
      micListening: '正在聆聽…',
      micUnsupported: '此瀏覽器不支援語音搜尋 — 請直接輸入。',
      micDenied: '麥克風權限被封鎖 — 請允許麥克風或直接輸入。',
      micError: '沒聽清楚 — 請再說一次或直接輸入。',
      micDone: '已收到語音 — 顯示搜尋結果。',
      proNoteMic: '🎙️ 語音搜尋是 MalPop Pro 功能，將於上市時以 MalPop Pro 解鎖。',
      proNoteQuiz: 'PRO 測驗題目以 MalPop Pro 解鎖，SAMPLE 題組現在就能玩。',
    },
    vi: {
      wpText: 'jp.malpop.com · v2.0',
      langAria: 'Ngôn ngữ học',
      streakOne: '🔥 Chuỗi 1 ngày',
      streakMany: '🔥 Chuỗi {n} ngày',
      heroTitle: 'Nói tiếng Nhật thật,<br>từng chút một.',
      heroSub: '{kana} kana · {voc} từ vựng · {vb} sắc thái · {rz} rizz · {surv} sinh tồn · {pat} mẫu câu · {dial} phương ngữ · {anime} anime vs đời thực · {pl} địa điểm · {jf} J-Food',
      phonTitle: 'Romaji',
      phonSample: 'kiểu “sumimasen”',
      tabKana: '🔤 Kana',
      tabPatterns: '🧩 Mẫu câu ({pat})',
      tabSurvival: '🧳 Sinh tồn ({surv})',
      tabDialects: '🐙 Phương ngữ ({dial})',
      tabAnime: '🎬 Anime vs Đời thực ({anime})',
      tabQuiz: '🎮 Trắc nghiệm · 5 cấp',
      tabAria: 'Chế độ',
      kanaTitle: 'Bảng kana — {kana} chữ',
      kanaSub: 'Chạm vào bất kỳ chữ nào để nghe. 46 Hiragana cơ bản + 46 Katakana cơ bản, kèm từ ví dụ và mẹo phát âm.',
      kanaPillAll: 'Tất cả · {kana}',
      kanaPillHira: 'Hiragana · {hira}',
      kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana',
      kanaScriptKata: 'Katakana',
      kanaSound: 'Âm',
      kanaSample: 'Từ ví dụ',
      kanaTip: 'Mẹo phát âm',
      kanaListen: 'Nghe',
      kanaSlow: 'Chậm 0.8x',
      kanaWord: 'Nghe từ',
      kanaFoot: 'Mẹo: học 5 nguyên âm あ い う え お (a·i·u·e·o) trước — mọi hàng khác chỉ là một phụ âm cộng với một trong các nguyên âm đó.',
      survTitle: 'Sinh tồn du lịch — {surv} câu',
      survSub: '9 tình huống thực tế · {surv} câu. Chạm 🔊 để nghe, 🐢 để nghe chậm, ⭐ để lưu lại.',
      survAll: 'Tất cả · {n}',
      survSaved: '⭐ Đã lưu · {n}',
      survSearch: 'Tìm bằng tiếng Nhật, romaji hoặc tiếng Việt…',
      survClear: 'Xóa tìm kiếm',
      survCount: '{n} câu',
      survCountOne: '1 câu',
      metaHint: '{s} SAMPLE · {p} PRO · chạm 🔊 để nghe',
      sample: 'SAMPLE',
      pro: 'PRO',
      tipTag: 'MẸO',
      noteTag: 'GHI CHÚ',
      vibeTag: 'SẮC THÁI',
      listen: 'Nghe 1.0x',
      slow: 'Chậm 0.8x',
      survLock: '🔒 Mở khóa với MalPop Pro',
      survSavedOn: 'Đã lưu vào danh sách ⭐',
      survSavedOff: 'Đã bỏ khỏi danh sách đã lưu',
      survEmptySearch: 'Không có câu nào khớp. Hãy thử từ khác.',
      survEmptySaved: 'Chưa có câu nào được lưu — chạm ⭐ vào bất kỳ câu nào để giữ lại đây.',
      survEmptyCat: 'Chủ đề này chưa có câu nào.',
      survMore: 'Xem thêm · còn {n}',
      starAria: 'Lưu câu',
      starAriaOn: 'Bỏ khỏi đã lưu',
      catAllDesc: 'Mọi chủ đề trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.',
      catSavedDesc: 'Các câu bạn gắn ⭐ chỉ nằm trên thiết bị này (localStorage).',
      dialTitle: 'Phương ngữ — {dial} so sánh',
      dialSub: 'Chuẩn Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Cùng nghĩa, sắc thái hoàn toàn khác.',
      dialAll: 'Tất cả · {n}',
      dialTokyo: 'Chuẩn Tokyo',
      dialMeaning: 'Nghĩa',
      dialEmpty: 'Vùng này chưa có so sánh nào.',
      animeTitle: 'Anime vs Đời thực — {anime} thẻ',
      animeSub: 'Nhân vật anime nói gì… và người Nhật thật sự nói gì. Toàn bộ lời thoại đều là nội dung nguyên bản.',
      animeAnime: 'Anime',
      animeReal: 'Đời thực',
      quizTitle: 'Trắc nghiệm sinh tồn 5 cấp',
      quizSub: 'Năm cấp, mỗi cấp tám câu: Kana → Cửa hàng tiện lợi → Ăn uống → Phương ngữ Kansai → Anime vs Đời thực. Chấm ngay và có thẻ kết quả để chia sẻ.',
      quizLvBadge: 'CẤP {n}',
      quizLv1Name: 'Kana cơ bản',
      quizLv2Name: 'Cửa hàng tiện lợi',
      quizLv3Name: 'Ramen & ăn uống',
      quizLv4Name: 'Phương ngữ Kansai',
      quizLv5Name: 'Anime vs Đời thực',
      quizLv1Desc: '8 câu · ghép mỗi kana với âm của nó',
      quizLv2Desc: '8 câu · tìm câu phù hợp với tình huống',
      quizLv3Desc: '8 câu · gọi món, hỏi và thanh toán như người địa phương',
      quizLv4Desc: '8 câu · câu tiếng Osaka này nghĩa là gì?',
      quizLv5Desc: '8 câu · người thật sẽ nói gì?',
      quizStart: 'Bắt đầu',
      quizBest: 'Cao nhất {s}/{n}',
      quizNoBest: 'Chưa chơi',
      quizBack: 'Về danh sách cấp',
      quizQof: '{i} / {n}',
      quizScore: 'Điểm {s}',
      quizPromptKana: 'Kana này phát âm là gì?',
      quizPromptMeaning: 'Câu này có nghĩa là gì?',
      quizPromptPhrase: 'Bạn dùng câu nào ở đây?',
      quizPromptKansai: 'Câu tiếng Osaka này nghĩa là gì?',
      quizPromptAnime: 'Người Nhật thật sẽ nói gì?',
      quizCorrect: 'Chính xác! 🎉',
      quizWrong: 'Chưa đúng — đáp án đúng đã được tô sáng.',
      quizNext: 'Tiếp →',
      quizSeeResult: 'Xem kết quả →',
      quizResultTitle: 'Hoàn thành cấp!',
      quizResultScore: 'Đúng {s} / {n}',
      quizResultPerfect: 'Tuyệt đối! Bạn nói như người bản xứ.',
      quizResultGreat: 'Xuất sắc — tiếng Nhật của bạn rất cứng.',
      quizResultGood: 'Khá lắm — xem lại các thẻ SAMPLE rồi thử lại nhé.',
      quizResultTry: 'Khởi đầu tốt — dạo qua các tab rồi quay lại mạnh hơn.',
      quizShare: 'Chia sẻ kết quả',
      quizShareCopied: 'Đã sao chép vào bộ nhớ tạm!',
      quizPlayAgain: 'Chơi lại',
      quizNextLevel: 'Cấp tiếp →',
      quizAllLevels: '← Tất cả cấp',
      quizShareTitle: 'MalPop Japanese — Trắc nghiệm sinh tồn',
      quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Điểm tuyệt đối',
      quizRankGreat: 'Suýt tuyệt đối',
      quizRankGood: 'Sẵn sàng du lịch',
      quizRankLow: 'Nhà thám hiểm mới',
      patTitle: 'Mẫu câu cốt lõi — {pat} mẫu',
      patSub: 'Nhập môn · Du lịch & hằng ngày · Lịch sự & tự nhiên. Đặt một từ vào chỗ trống và nói ngay.',
      patCount: '{n} mẫu câu',
      patSearch: 'Tìm mẫu câu, romaji hoặc ví dụ…',
      patSlot: 'CHỖ TRỐNG',
      patEx: 'VÍ DỤ',
      patAllDesc: 'Mọi cấp trong một danh sách — lọc theo cấp, hoặc tìm mẫu câu, romaji, ví dụ hay ngôn ngữ của bạn.',
      patEmptySearch: 'Không có mẫu câu nào khớp. Hãy thử từ khác.',
      patEmptyLevel: 'Cấp này chưa có mẫu câu nào.',
      proNotePatterns: 'Mẫu câu PRO ({patP} trong {pat}) mở khóa với MalPop Pro. {patS} mẫu câu SAMPLE đang mở ngay bây giờ.',
      proTitle: 'MalPop Pro',
      proSub: 'Mở khóa mọi từ, câu, mẫu câu, thẻ phương ngữ, thẻ anime-vs-đời thực, bộ sắc thái, lời rizz, địa điểm và thẻ J-Food PRO.',
      priceMonthly: 'Hàng tháng',
      priceMonthlySub: 'Hủy bất cứ lúc nào',
      priceYearly: 'Hàng năm',
      priceYearlySub: 'Dùng thử 7 ngày khi ra mắt · $4.17/tháng',
      saveBadge: 'TIẾT KIỆM 40%',
      priceLifetime: 'Trọn đời ra mắt',
      priceLifetimeSub: 'Giá ra mắt · giữ mãi mãi',
      perMo: '/tháng',
      perYr: '/năm',
      once: 'một lần',
      proCta: 'Pro mở khi ra mắt trên Google Play',
      proFine: 'Bản xem trước web này mở tự do để khám phá. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.',
      proNoteGeneric: 'Các mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ gắn nhãn SAMPLE đều có thể khám phá ngay.',
      proNoteSurvival: 'Câu PRO ({survP} trong {surv}) mở khóa với MalPop Pro. {survS} câu SAMPLE — 14 câu mỗi chủ đề — đang mở ngay.',
      proNoteDialects: 'Thẻ phương ngữ PRO ({dialP} trong {dial}) mở khóa với MalPop Pro. {dialS} thẻ SAMPLE — 5 thẻ mỗi vùng — đang mở ngay.',
      proNoteAnime: 'Thẻ anime-vs-đời thực PRO ({animeP} trong {anime}) mở khóa với MalPop Pro. {animeS} thẻ gắn nhãn SAMPLE đang mở ngay.',
      proNoteVocab: 'Từ PRO ({vocP} trong {voc}) mở khóa với MalPop Pro. {vocS} từ SAMPLE đang mở ngay.',
      proNoteVibe: 'Bộ sắc thái PRO ({vbP} trong {vb}) mở khóa với MalPop Pro. {vbS} bộ SAMPLE — bộ đầu tiên của mỗi chủ đề — đang mở ngay.',
      proNoteRizz: 'Lời rizz PRO ({rzP} trong {rz}) mở khóa với MalPop Pro. {rzS} lời SAMPLE — 2 lời mỗi sắc thái — đang mở ngay.',
      qaUnlock: 'Xem trước QA: mở khóa mọi thứ trên thiết bị này',
      qaLock: 'Xem trước QA: khóa lại',
      proUnlockedToast: 'Đã bật xem trước Pro — mọi mục PRO đều được mở khóa.',
      proLockedToast: 'Đã tắt xem trước Pro — giới hạn SAMPLE được khôi phục.',
      soonToast: 'Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.',
      close: 'Đóng',
      footTerms: 'Điều khoản: bản xem trước giáo dục. Mục SAMPLE mở tự do để xem; mục PRO mở khóa với MalPop Pro. Mọi câu đều là nội dung nguyên bản, không sao chép từ giáo trình, anime hay nhà xuất bản nào.',
      footPrivacy: 'Chính sách quyền riêng tư',
      footContact: 'Liên hệ',
      footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'Trình duyệt này không phát được giọng nói — hãy đọc to romaji thay thế.',
      questTitle: '🔥 Nhiệm vụ 3 phút mỗi ngày',
      questAria: 'Nhiệm vụ 3 phút mỗi ngày',
      questProgress: 'Đã xong {n} / 3',
      questListen: 'Nghe 3 lần',
      questSave: 'Lưu 1 dấu trang',
      questQuiz: 'Hoàn thành 1 bài trắc nghiệm',
      questDone: 'Hoàn thành nhiệm vụ! 🎉 Hẹn gặp lại ngày mai.',
      tabVocab: '📚 Từ vựng ({voc})',
      tabVibe: '🌡️ Sắc thái ({vb})',
      tabPlaces: '🗾 Địa điểm ({pl})',
      tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Từ vựng — {voc} từ thiết yếu',
      vocSub: '20 chủ đề · {voc} từ thường gặp. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở tốc độ 1.0x hoặc 0.8x. ⭐ để lưu.',
      vocSearch: 'Tìm bằng tiếng Nhật, kana, romaji hoặc ngôn ngữ của bạn…',
      vocAll: 'Tất cả · {n}',
      vocSaved: '⭐ Đã lưu · {n}',
      vocCount: '{n} từ',
      vocCountOne: '1 từ',
      vocExLabel: 'VÍ DỤ',
      vocEmptySearch: 'Không có từ nào khớp. Hãy thử từ khác.',
      vocEmptySaved: 'Chưa có từ nào được lưu — chạm ⭐ vào bất kỳ từ nào để giữ lại đây.',
      vocEmptyCat: 'Chủ đề này chưa có từ nào.',
      vibeTitle: 'Thanh trượt sắc thái — {vb} bộ ba độ lịch sự',
      vibeSub: 'Một tình huống ở ba mức xã giao: thân mật → lịch sự → kính ngữ. Kéo thanh trượt và nghe sự khác biệt.',
      vibeSegAria: 'Phần sắc thái',
      vibeSegSlider: '🌡️ Thanh trượt · {vb}',
      vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} tình huống',
      vibeCountOne: '1 tình huống',
      vibeEmpty: 'Chủ đề này chưa có tình huống nào.',
      vibeLvCasual: 'Cấp 1 · Thân mật',
      vibeLvPolite: 'Cấp 2 · Lịch sự',
      vibeLvKeigo: 'Cấp 3 · Kính ngữ',
      vibeLvCasualSub: 'bạn bè · thân mật',
      vibeLvPoliteSub: 'hằng ngày · chuẩn du lịch',
      vibeLvKeigoSub: 'trang trọng · công việc',
      vibeSliderAria: 'Mức lịch sự: thân mật, lịch sự hoặc kính ngữ',
      rizzTitle: '💘 Tán tỉnh & khen ngợi — {rz} câu',
      rizzSub: 'Những lời khen và câu mở đầu tinh tế, phù hợp mọi lứa tuổi, ở 3 sắc thái: Dễ thương / Thân mật · Ngọt ngào / Lịch sự · Phong cách J-Drama. Mỗi thẻ cho biết khi nào nên dùng — và khi nào không.',
      rizzAll: 'Tất cả · {n}',
      rizzSaved: '⭐ Đã lưu · {n}',
      rizzCount: '{n} câu',
      rizzCountOne: '1 câu',
      rizzTip: 'KHI NÀO DÙNG',
      rizzEmpty: 'Sắc thái này chưa có câu nào.',
      loop3: '🔁 3 lần',
      loop3Aria: 'Phát 3 lần: 1.0x, 0.8x, 1.0x',
      loopStopAria: 'Dừng lặp',
      gsBtn: 'Tìm kiếm',
      gsOpenAria: 'Tìm mọi từ và câu',
      gsTitle: 'Tìm kiếm tất cả',
      gsHint: 'Một lần tìm trên Từ vựng · Sinh tồn · Mẫu câu · Phương ngữ · Anime vs Đời thực · Sắc thái · Rizz · Địa điểm · J-Food.',
      gsPlaceholder: 'Tiếng Nhật, romaji, kana hoặc ngôn ngữ của bạn…',
      gsTip: 'Chạm 🔊 1.0x / 🐢 0.8x để nghe',
      gsEmpty: 'Nhập một từ bằng tiếng Nhật, romaji, kana hoặc tiếng Việt.',
      gsNoResults: 'Không có kết quả cho “{q}”. Hãy thử từ ngắn hơn.',
      gsCount: '{n} kết quả',
      gsCountOne: '1 kết quả',
      gsJump: 'Mở trong tab →',
      gsTypeVocab: 'Từ vựng',
      gsTypeSurvival: 'Sinh tồn',
      gsTypePatterns: 'Mẫu câu',
      gsTypeDialects: 'Phương ngữ',
      gsTypeAnime: 'Anime vs Đời thực',
      gsTypeVibe: 'Thanh trượt sắc thái',
      gsTypeRizz: 'Rizz',
      gsTypePlaces: 'Địa điểm',
      gsTypeJfood: 'J-Food',
      gsMore: '+{n} nữa trong tab này — mở một kết quả hoặc thu hẹp tìm kiếm',
      placesAll: 'Tất cả · {n}',
      placesCount: '{n} địa điểm',
      placesCountOne: '1 địa điểm',
      placesEmpty: 'Vùng này chưa có địa điểm nào.',
      placesSummary: 'TỔNG QUAN',
      placesPhrase: 'CÂU ĐỊA PHƯƠNG',
      placesTransit: 'CÁCH ĐI',
      placesBest: 'THỜI ĐIỂM ĐẸP NHẤT',
      jfoodAll: 'Tất cả · {n}',
      jfoodCount: '{n} món',
      jfoodCountOne: '1 món',
      jfoodEmpty: 'Danh mục này chưa có món nào.',
      jfoodOrder: 'CÁCH GỌI MÓN',
      jfoodToppings: 'TOPPING & MÓN THÊM',
      jfoodCheck: 'KIỂM TRA DỊ ỨNG & ĐỘ CAY',
      jfoodTip: 'CÁCH ĂN',
      jfoodSpice: 'Độ cay',
      jfoodAllergens: 'CHẤT GÂY DỊ ỨNG',
      tabReview: 'Ôn tập',
      tabReviewBadge: 'Ôn tập ({n})',
      rvTitle: 'Sổ ôn tập — nhớ lâu dài',
      rvSub: 'Ôn tập giãn cách thông minh (SRS). Nội dung bạn làm sai trong trắc nghiệm, hoặc bấm 🔁 để thêm, sẽ quay lại sau 1 · 3 · 7 · 14 · 30 ngày. Trả lời đúng thì lên bậc; sai thì về lại 1 ngày.',
      rvPillDue: 'Đến hạn hôm nay · {n}',
      rvPillAll: 'Tất cả ghi chú · {n}',
      rvPillSoon: 'Sắp tới · {n}',
      rvEmpty: 'Chưa có gì để ôn tập. Hãy làm sai một câu trắc nghiệm hoặc bấm 🔁 trên bất kỳ thẻ nào để thêm vào đây.',
      rvBadgeToday: 'Hôm nay · {n} cần ôn',
      rvBadgeNone: 'Đã ôn hết!',
      rvPromptMeaning: 'Nội dung này nghĩa là gì?',
      rvPromptJp: 'Tiếng Nhật nào khớp với nghĩa này?',
      rvCorrect: 'Đúng rồi — đã lên hộp {b}!',
      rvWrong: 'Chưa đúng — quay lại ôn sau 1 ngày.',
      rvNext: 'Tiếp →',
      rvAgain: 'Ôn lại',
      rvStart: 'Bắt đầu ôn',
      rvBox: 'Hộp {b}',
      rvDue: 'Đến hạn {d}',
      rvDueToday: 'Đến hạn hôm nay',
      rvAddAria: 'Thêm vào Sổ ôn tập',
      rvSavedOn: 'Đã thêm vào Sổ ôn tập 🔁',
      rvSavedOff: 'Đã xóa khỏi Sổ ôn tập',
      rvFreeNote: 'Gói cơ bản ôn 10 lượt mỗi ngày · không giới hạn với Pro',
      vqTitle: 'Trắc nghiệm nhiệt độ sắc thái — đoán mức',
      vqSub: 'Đọc tình huống, chọn Thân mật · Lịch sự · Kính ngữ và xem vì sao. Câu sai sẽ vào thẳng Sổ ôn tập của bạn.',
      vqPick: 'Câu này có nhiệt độ sắc thái nào?',
      vqPickJp: 'Câu nào hợp với nhiệt độ này?',
      vqCasual: 'Thân mật / thường',
      vqPolite: 'Lịch sự',
      vqKeigo: 'Kính ngữ (rất lịch sự)',
      vqCorrect: 'Chính xác!',
      vqWrong: 'Không phải câu này',
      vqNext: 'Câu tiếp →',
      vqScore: 'Điểm {s} / {n}',
      vqAgain: 'Bài mới',
      vqNote: 'Vì sao?',
      vqListen: 'Nghe',
      vqAutoSrs: 'đã thêm vào Sổ ôn tập 🔁',
      vibeSegQuiz: '🌡️ Trắc nghiệm · {vb}',
      placesTitle: '30 địa điểm nhất định phải ghé ở Nhật',
      placesSub: 'Tokyo · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Đi trong ngày · Hokuriku · Chubu · Chugoku & Setouchi · Kyushu. Tóm tắt (EN · KO · ES · 繁中), một câu tiếng địa phương dùng được ngay và mẹo di chuyển.',
      jfoodTitle: 'J-Food 30 — món phải ăn & cách gọi món',
      jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki và nhiều món khác. Câu gọi món, topping, kiểm tra dị ứng & độ cay và mẹo ăn uống bằng 4 ngôn ngữ (EN · KO · ES · 繁中).',
      proNotePlaces: 'Địa điểm PRO ({plP} trong {pl}) mở khóa với MalPop Pro. {plS} địa điểm SAMPLE đang mở ngay.',
      proNoteJfood: 'Món PRO ({jfP} trong {jf}) mở khóa với MalPop Pro. {jfS} món SAMPLE đang mở ngay.',
      emgTitle: 'Số điện thoại khẩn cấp & du lịch — chạm để gọi',
      emgAria: 'Số điện thoại khẩn cấp và du lịch',
      emgPoliceName: 'Cảnh sát',
      emgPoliceSub: '24 giờ · Nhật Bản',
      emgFireName: 'Cứu hỏa / Cứu thương',
      emgFireSub: '24 giờ · Nhật Bản',
      emgJntoName: 'Đường dây nóng du khách JNTO',
      emgJntoSub: '24 giờ · tiếng Anh · Trung · Hàn · Nhật',
      emgJntoAlt: 'Gọi từ nước ngoài: +81-50-3816-2787',
      emgLostName: 'Trung tâm thất lạc của cảnh sát (Tokyo)',
      emgLostSub: 'Thứ Hai–Thứ Sáu 8:30–17:15',
      emgInfoName: 'Tư vấn cảnh sát cho người nước ngoài (Tokyo)',
      emgInfoSub: 'Thứ Hai–Thứ Sáu 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Chạm vào số để gọi. Gọi từ nước ngoài hoặc SIM nước ngoài: thêm +81 và bỏ số 0 đầu (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Hình nền khóa máy khẩn cấp du lịch (9:16)',
      wlSub: 'PNG 1080×1920 · 28% phía trên để trống cho đồng hồ màn hình khóa.',
      wlChkPeanut: 'Không đậu phộng',
      wlChkPork: 'Không thịt heo',
      wlChkSeafood: 'Dị ứng hải sản',
      wlChkSpicy: 'Không cay',
      wlChkVeg: 'Ăn chay',
      wlAddrLabel: 'Địa chỉ khách sạn / chỗ ở (không bắt buộc)',
      wlAddrPh: 'Dán tên hoặc địa chỉ khách sạn…',
      wlAddrHint: 'Hiển thị cùng 「ここへお願いします」 — làm ơn đưa tôi đến đây.',
      wlBtn: 'Lưu hình nền PNG · 1080×1920',
      wlPreviewAria: 'Xem trước hình nền',
      wlSavedToast: 'Đã lưu hình nền — kiểm tra mục tải xuống nhé.',
      wlHint: 'Số khẩn cấp luôn được đưa vào. Tích các câu bạn cần và chúng sẽ hiện bằng tiếng Nhật cỡ lớn ngay trên màn hình khóa.',
      wlPhPeanut: 'Không đậu phộng, làm ơn',
      wlPhPork: 'Tôi không ăn được thịt heo',
      wlPhSeafood: 'Tôi bị dị ứng hải sản và có vỏ',
      wlPhSpicy: 'Không cay, làm ơn',
      wlPhVeg: 'Tôi ăn chay',
      wlShare: 'Chia sẻ hình nền',
      micAria: 'Tìm kiếm bằng giọng nói',
      micListening: 'Đang nghe…',
      micUnsupported: 'Trình duyệt này không hỗ trợ tìm kiếm bằng giọng nói — hãy gõ nội dung tìm kiếm.',
      micDenied: 'Quyền micro đã bị chặn — hãy cho phép micro hoặc gõ nội dung tìm kiếm.',
      micError: 'Không nghe rõ — hãy thử lại hoặc gõ nội dung tìm kiếm.',
      micDone: 'Đã nhận giọng nói — đang hiển thị kết quả.',
      proNoteMic: '🎙️ Tìm kiếm bằng giọng nói là tính năng MalPop Pro. Mở khóa với MalPop Pro khi ra mắt.',
      proNoteQuiz: 'Câu hỏi trắc nghiệm PRO mở khóa với MalPop Pro. Các vòng SAMPLE đang mở ngay.',
    },
    th: {
      wpText: 'jp.malpop.com · v2.0',
      langAria: 'ภาษาที่ใช้เรียน',
      streakOne: '🔥 ต่อเนื่อง 1 วัน',
      streakMany: '🔥 ต่อเนื่อง {n} วัน',
      heroTitle: 'พูดญี่ปุ่นได้จริง<br>ทีละคำ',
      heroSub: '{kana} ตัวคานะ · {voc} คำศัพท์ · {vb} โทนภาษา · {rz} ริซซ์ · {surv} เอาตัวรอด · {pat} สำนวน · {dial} ภาษาถิ่น · {anime} อนิเมะ vs ชีวิตจริง · {pl} สถานที่ · {jf} J-Food',
      phonTitle: 'โรมาจิ',
      phonSample: 'แบบ “ซูมามาเซ็น”',
      tabKana: '🔤 คานะ',
      tabPatterns: '🧩 สำนวน ({pat})',
      tabSurvival: '🧳 เอาตัวรอด ({surv})',
      tabDialects: '🐙 ภาษาถิ่น ({dial})',
      tabAnime: '🎬 อนิเมะ vs ชีวิตจริง ({anime})',
      tabQuiz: '🎮 แบบทดสอบ · 5 ระดับ',
      tabAria: 'โหมด',
      kanaTitle: 'ตารางคานะ — {kana} ตัว',
      kanaSub: 'แตะตัวอักษรใดก็ได้เพื่อฟังเสียง ฮิรางานะพื้นฐาน 46 ตัว + คาตาคานะพื้นฐาน 46 ตัว พร้อมคำตัวอย่างและเคล็ดลับการออกเสียง',
      kanaPillAll: 'ทั้งหมด · {kana}',
      kanaPillHira: 'ฮิรางานะ · {hira}',
      kanaPillKata: 'คาตาคานะ · {kata}',
      kanaScriptHira: 'ฮิรางานะ',
      kanaScriptKata: 'คาตาคานะ',
      kanaSound: 'เสียง',
      kanaSample: 'คำตัวอย่าง',
      kanaTip: 'เคล็ดลับการออกเสียง',
      kanaListen: 'ฟัง',
      kanaSlow: 'ช้า 0.8x',
      kanaWord: 'ฟังคำ',
      kanaFoot: 'เคล็ดลับ: เรียนสระ 5 ตัว あ い う え お (a·i·u·e·o) ก่อน — แถวอื่น ๆ เป็นเพียงพยัญชนะ + สระตัวใดตัวหนึ่ง',
      survTitle: 'เอาตัวรอดเมื่อเดินทาง — {surv} ประโยค',
      survSub: '9 สถานการณ์จริง · {surv} ประโยค แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึกไว้ดูทีหลัง',
      survAll: 'ทั้งหมด · {n}',
      survSaved: '⭐ บันทึกแล้ว · {n}',
      survSearch: 'ค้นหาด้วยภาษาญี่ปุ่น โรมาจิ หรือภาษาไทย…',
      survClear: 'ล้างคำค้นหา',
      survCount: '{n} ประโยค',
      survCountOne: '1 ประโยค',
      metaHint: '{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง',
      sample: 'SAMPLE',
      pro: 'PRO',
      tipTag: 'เกร็ด',
      noteTag: 'หมายเหตุ',
      vibeTag: 'โทนภาษา',
      listen: 'ฟัง 1.0x',
      slow: 'ช้า 0.8x',
      survLock: '🔒 ปลดล็อกด้วย MalPop Pro',
      survSavedOn: 'บันทึกในรายการแล้ว ⭐',
      survSavedOff: 'นำออกจากรายการที่บันทึกแล้ว',
      survEmptySearch: 'ไม่พบประโยคที่ตรงกับการค้นหา ลองคำอื่นดูนะ',
      survEmptySaved: 'ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้เพื่อเก็บไว้ที่นี่',
      survEmptyCat: 'หมวดนี้ยังไม่มีประโยค',
      survMore: 'แสดงเพิ่มเติม · เหลือ {n}',
      starAria: 'บันทึกประโยค',
      starAriaOn: 'นำออกจากรายการบันทึก',
      catAllDesc: 'ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาในภาษาของคุณ',
      catSavedDesc: 'ประโยคที่ติด ⭐ ไว้จะอยู่บนอุปกรณ์นี้เท่านั้น (localStorage)',
      dialTitle: 'ภาษาถิ่น — {dial} การเปรียบเทียบ',
      dialSub: 'โตเกียวมาตรฐาน vs โอซาก้า · เกียวโต · ฮากาตะ · ฮอกไกโด · นาโกยา · ฮิโรชิมะ · โอกินาว่า · โทโฮคุ ความหมายเดียวกัน แต่โทนต่างกันสิ้นเชิง',
      dialAll: 'ทั้งหมด · {n}',
      dialTokyo: 'โตเกียวมาตรฐาน',
      dialMeaning: 'ความหมาย',
      dialEmpty: 'ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ',
      animeTitle: 'อนิเมะ vs ชีวิตจริง — {anime} การ์ด',
      animeSub: 'ตัวละครอนิเมะพูดอะไร… และคนญี่ปุ่นพูดจริง ๆ ว่าอะไร ทุกประโยคเป็นเนื้อหาต้นฉบับ',
      animeAnime: 'อนิเมะ',
      animeReal: 'ชีวิตจริง',
      quizTitle: 'แบบทดสอบเอาตัวรอด 5 ระดับ',
      quizSub: 'ห้าระดับ ระดับละแปดข้อ: คานะ → ร้านสะดวกซื้อ → การรับประทานอาหาร → ภาษาถิ่นคันไซ → อนิเมะ vs ชีวิตจริง ตรวจผลทันทีและมีการ์ดผลลัพธ์ให้แชร์',
      quizLvBadge: 'ระดับ {n}',
      quizLv1Name: 'คานะพื้นฐาน',
      quizLv2Name: 'ร้านสะดวกซื้อ',
      quizLv3Name: 'ราเมง & อาหาร',
      quizLv4Name: 'ภาษาถิ่นคันไซ',
      quizLv5Name: 'อนิเมะ vs ชีวิตจริง',
      quizLv1Desc: '8 ข้อ · จับคู่คานะกับเสียง',
      quizLv2Desc: '8 ข้อ · หาประโยคที่เหมาะกับสถานการณ์',
      quizLv3Desc: '8 ข้อ · สั่งอาหาร ถาม และจ่ายเงินแบบคนท้องถิ่น',
      quizLv4Desc: '8 ข้อ · คำพูดโอซาก้านี้หมายถึงอะไร?',
      quizLv5Desc: '8 ข้อ · คนจริง ๆ จะพูดว่าอะไร?',
      quizStart: 'เริ่ม',
      quizBest: 'ดีที่สุด {s}/{n}',
      quizNoBest: 'ยังไม่ได้เล่น',
      quizBack: 'กลับไปหน้าระดับ',
      quizQof: '{i} / {n}',
      quizScore: 'คะแนน {s}',
      quizPromptKana: 'คานะตัวนี้ออกเสียงว่าอะไร?',
      quizPromptMeaning: 'ประโยคนี้หมายถึงอะไร?',
      quizPromptPhrase: 'สถานการณ์นี้ใช้ประโยคไหน?',
      quizPromptKansai: 'คำพูดโอซาก้านี้หมายถึงอะไร?',
      quizPromptAnime: 'คนญี่ปุ่นจริง ๆ จะพูดว่าอะไร?',
      quizCorrect: 'ถูกต้อง! 🎉',
      quizWrong: 'ยังไม่ถูก — ไฮไลต์คำตอบที่ถูกให้แล้ว',
      quizNext: 'ถัดไป →',
      quizSeeResult: 'ดูผลลัพธ์ →',
      quizResultTitle: 'ผ่านระดับแล้ว!',
      quizResultScore: 'ตอบถูก {s} / {n}',
      quizResultPerfect: 'สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น',
      quizResultGreat: 'ยอดเยี่ยม — ญี่ปุ่นของคุณแน่นมาก',
      quizResultGood: 'ดีมาก — ทบทวนการ์ด SAMPLE แล้วลองใหม่นะ',
      quizResultTry: 'เริ่มต้นได้ดี — ลองดูแท็บอื่นแล้วกลับมาอีกครั้ง',
      quizShare: 'แชร์ผลลัพธ์',
      quizShareCopied: 'คัดลอกไปยังคลิปบอร์ดแล้ว!',
      quizPlayAgain: 'เล่นอีกครั้ง',
      quizNextLevel: 'ระดับถัดไป →',
      quizAllLevels: '← ทุกระดับ',
      quizShareTitle: 'MalPop Japanese — แบบทดสอบเอาตัวรอด',
      quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'คะแนนเต็ม',
      quizRankGreat: 'เกือบสมบูรณ์แบบ',
      quizRankGood: 'พร้อมเดินทาง',
      quizRankLow: 'นักสำรวจมือใหม่',
      patTitle: 'สำนวนหลัก — {pat} สำนวน',
      patSub: 'เริ่มต้น · ท่องเที่ยวและชีวิตประจำวัน · สุภาพและเป็นธรรมชาติ ใส่คำลงในช่องว่างแล้วพูดได้เลย',
      patCount: '{n} สำนวน',
      patSearch: 'ค้นหาสำนวน โรมาจิ หรือตัวอย่าง…',
      patSlot: 'ช่องว่าง',
      patEx: 'ตัวอย่าง',
      patAllDesc: 'ทุกระดับในรายการเดียว — กรองตามระดับ หรือค้นหาสำนวน โรมาจิ ตัวอย่าง หรือภาษาของคุณ',
      patEmptySearch: 'ไม่พบสำนวนที่ตรงกับการค้นหา ลองคำอื่นดูนะ',
      patEmptyLevel: 'ระดับนี้ยังไม่มีสำนวน',
      proNotePatterns: 'สำนวน PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูสำนวน SAMPLE {patS} สำนวน',
      proTitle: 'MalPop Pro',
      proSub: 'ปลดล็อกทุกคำ ประโยค สำนวน การ์ดภาษาถิ่น การ์ดอนิเมะ-vs-ชีวิตจริง ชุดโทนภาษา ริซซ์ สถานที่ และการ์ด J-Food ระดับ PRO',
      priceMonthly: 'รายเดือน',
      priceMonthlySub: 'ยกเลิกได้ทุกเมื่อ',
      priceYearly: 'รายปี',
      priceYearlySub: 'ทดลอง 7 วันเมื่อเปิดตัว · $4.17/เดือน',
      saveBadge: 'ประหยัด 40%',
      priceLifetime: 'Lifetime รุ่นเปิดตัว',
      priceLifetimeSub: 'ราคาเปิดตัว · ใช้ได้ตลอดไป',
      perMo: '/เดือน',
      perYr: '/ปี',
      once: 'ครั้งเดียว',
      proCta: 'Pro เปิดพร้อมการเปิดตัวบน Google Play',
      proFine: 'เว็บพรีวิวนี้เปิดให้สำรวจได้ตามสบาย Pro จะปลดล็อกผ่านการชำระเงินของ Google Play เมื่อแอปเปิดตัว',
      proNoteGeneric: 'รายการ PRO จะปลดล็อกด้วย MalPop Pro เมื่อเปิดตัว ทุกอย่างที่ติดป้าย SAMPLE สำรวจได้แล้วตอนนี้',
      proNoteSurvival: 'ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูประโยค SAMPLE {survS} ประโยค — 14 ประโยคในทุกหมวด',
      proNoteDialects: 'การ์ดภาษาถิ่น PRO ({dialP} จาก {dial}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูการ์ด SAMPLE {dialS} ใบ — 5 ใบต่อภูมิภาค',
      proNoteAnime: 'การ์ดอนิเมะ-vs-ชีวิตจริง PRO ({animeP} จาก {anime}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูการ์ด {animeS} ใบที่ติดป้าย SAMPLE',
      proNoteVocab: 'คำศัพท์ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูคำ SAMPLE {vocS} คำ',
      proNoteVibe: 'ชุดโทนภาษา PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูชุด SAMPLE {vbS} ชุด — ชุดแรกของทุกหมวด',
      proNoteRizz: 'ริซซ์ PRO ({rzP} จาก {rz}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดู SAMPLE {rzS} ประโยค — 2 ประโยคต่อโทน',
      qaUnlock: 'QA พรีวิว: ปลดล็อกทุกอย่างบนอุปกรณ์นี้',
      qaLock: 'QA พรีวิว: ล็อกอีกครั้ง',
      proUnlockedToast: 'เปิดพรีวิว Pro แล้ว — รายการ PRO ทุกอย่างปลดล็อกแล้ว',
      proLockedToast: 'ปิดพรีวิว Pro แล้ว — กลับสู่ขีดจำกัด SAMPLE',
      soonToast: 'Pro จะเปิดเมื่อเปิดตัว — ตอนนี้เพลิดเพลินกับรายการ SAMPLE ไปก่อนนะ',
      close: 'ปิด',
      footTerms: 'เงื่อนไข: พรีวิวเพื่อการศึกษา รายการ SAMPLE เปิดให้ดูได้ทุกคน ส่วนรายการ PRO ปลดล็อกด้วย MalPop Pro ประโยคทั้งหมดเป็นเนื้อหาต้นฉบับ ไม่ได้คัดลอกจากตำรา อนิเมะ หรือสำนักพิมพ์ใด',
      footPrivacy: 'นโยบายความเป็นส่วนตัว',
      footContact: 'ติดต่อ',
      footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'เบราว์เซอร์นี้เล่นเสียงพูดไม่ได้ — ลองอ่านโรมาจิออกเสียงแทน',
      questTitle: '🔥 ภารกิจ 3 นาทีประจำวัน',
      questAria: 'ภารกิจ 3 นาทีประจำวัน',
      questProgress: 'เสร็จแล้ว {n} / 3',
      questListen: 'ฟัง 3 ครั้ง',
      questSave: 'บันทึก 1 รายการ',
      questQuiz: 'ทำแบบทดสอบ 1 ชุดให้จบ',
      questDone: 'ภารกิจสำเร็จ! 🎉 เจอกันพรุ่งนี้',
      tabVocab: '📚 คำศัพท์ ({voc})',
      tabVibe: '🌡️ โทนภาษา ({vb})',
      tabPlaces: '🗾 สถานที่ ({pl})',
      tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'คำศัพท์ — {voc} คำจำเป็น',
      vocSub: '20 หมวด · {voc} คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังประโยคตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ดูทีหลัง',
      vocSearch: 'ค้นหาด้วยภาษาญี่ปุ่น คานะ โรมาจิ หรือภาษาของคุณ…',
      vocAll: 'ทั้งหมด · {n}',
      vocSaved: '⭐ บันทึกแล้ว · {n}',
      vocCount: '{n} คำ',
      vocCountOne: '1 คำ',
      vocExLabel: 'ตัวอย่าง',
      vocEmptySearch: 'ไม่พบคำที่ตรงกับการค้นหา ลองคำอื่นดูนะ',
      vocEmptySaved: 'ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้เพื่อเก็บไว้ที่นี่',
      vocEmptyCat: 'หมวดนี้ยังไม่มีคำ',
      vibeTitle: 'แถบเลื่อนโทนภาษา — {vb} ชุดสามระดับความสุภาพ',
      vibeSub: 'หนึ่งสถานการณ์ในสามระดับทางสังคม: สนิท → สุภาพ → คีโกะ เลื่อนแถบแล้วฟังความต่าง',
      vibeSegAria: 'ส่วนโทนภาษา',
      vibeSegSlider: '🌡️ แถบเลื่อน · {vb}',
      vibeSegRizz: '💘 ริซซ์ · {rz}',
      vibeCount: '{n} สถานการณ์',
      vibeCountOne: '1 สถานการณ์',
      vibeEmpty: 'หมวดนี้ยังไม่มีสถานการณ์',
      vibeLvCasual: 'ระดับ 1 · สนิท',
      vibeLvPolite: 'ระดับ 2 · สุภาพ',
      vibeLvKeigo: 'ระดับ 3 · คีโกะ',
      vibeLvCasualSub: 'เพื่อน · สนิท',
      vibeLvPoliteSub: 'ชีวิตประจำวัน · มาตรฐานการเดินทาง',
      vibeLvKeigoSub: 'ทางการ · ธุรกิจ',
      vibeSliderAria: 'ระดับความสุภาพ: สนิท สุภาพ หรือคีโกะ',
      rizzTitle: '💘 จีบและชม — {rz} ประโยค',
      rizzSub: 'คำชมและคำเปิดบทที่สุภาพ เหมาะกับทุกวัย ใน 3 โทน: น่ารัก / สนิท · ละมุน / สุภาพ · สไตล์ละครญี่ปุ่น ทุกการ์ดบอกว่าใช้เมื่อไร — และไม่ควรใช้เมื่อไร',
      rizzAll: 'ทั้งหมด · {n}',
      rizzSaved: '⭐ บันทึกแล้ว · {n}',
      rizzCount: '{n} ประโยค',
      rizzCountOne: '1 ประโยค',
      rizzTip: 'ใช้เมื่อไร',
      rizzEmpty: 'โทนนี้ยังไม่มีประโยค',
      loop3: '🔁 3 ครั้ง',
      loop3Aria: 'เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x',
      loopStopAria: 'หยุดเล่นซ้ำ',
      gsBtn: 'ค้นหา',
      gsOpenAria: 'ค้นหาทุกคำและประโยค',
      gsTitle: 'ค้นหาทั้งหมด',
      gsHint: 'ค้นครั้งเดียวทั่ว คำศัพท์ · เอาตัวรอด · สำนวน · ภาษาถิ่น · อนิเมะ vs ชีวิตจริง · โทนภาษา · ริซซ์ · สถานที่ · J-Food',
      gsPlaceholder: 'ญี่ปุ่น โรมาจิ คานะ หรือภาษาของคุณ…',
      gsTip: 'แตะ 🔊 1.0x / 🐢 0.8x เพื่อฟัง',
      gsEmpty: 'พิมพ์คำเป็นภาษาญี่ปุ่น โรมาจิ คานะ หรือภาษาไทย',
      gsNoResults: 'ไม่พบผลลัพธ์สำหรับ “{q}” ลองใช้คำที่สั้นลง',
      gsCount: '{n} ผลลัพธ์',
      gsCountOne: '1 ผลลัพธ์',
      gsJump: 'เปิดในแท็บ →',
      gsTypeVocab: 'คำศัพท์',
      gsTypeSurvival: 'เอาตัวรอด',
      gsTypePatterns: 'สำนวน',
      gsTypeDialects: 'ภาษาถิ่น',
      gsTypeAnime: 'อนิเมะ vs ชีวิตจริง',
      gsTypeVibe: 'แถบเลื่อนโทนภาษา',
      gsTypeRizz: 'ริซซ์',
      gsTypePlaces: 'สถานที่',
      gsTypeJfood: 'J-Food',
      gsMore: 'มีอีก +{n} ในแท็บนี้ — เปิดผลลัพธ์หรือค้นให้แคบลง',
      placesAll: 'ทั้งหมด · {n}',
      placesCount: '{n} สถานที่',
      placesCountOne: '1 สถานที่',
      placesEmpty: 'ภูมิภาคนี้ยังไม่มีสถานที่',
      placesSummary: 'ภาพรวม',
      placesPhrase: 'ประโยคท้องถิ่น',
      placesTransit: 'วิธีเดินทาง',
      placesBest: 'ช่วงเวลาที่ดีที่สุด',
      jfoodAll: 'ทั้งหมด · {n}',
      jfoodCount: '{n} เมนู',
      jfoodCountOne: '1 เมนู',
      jfoodEmpty: 'หมวดนี้ยังไม่มีเมนู',
      jfoodOrder: 'วิธีสั่ง',
      jfoodToppings: 'ท็อปปิ้งและของเสริม',
      jfoodCheck: 'ตรวจสอบสารก่อภูมิแพ้และความเผ็ด',
      jfoodTip: 'วิธีรับประทาน',
      jfoodSpice: 'ความเผ็ด',
      jfoodAllergens: 'สารก่อภูมิแพ้',
      tabReview: 'ทบทวน',
      tabReviewBadge: 'ทบทวน ({n})',
      rvTitle: 'สมุดทบทวน — จำได้อย่างมั่นคง',
      rvSub: 'การทบทวนแบบเว้นระยะอัจฉริยะ (SRS) สิ่งที่คุณตอบผิดในแบบทดสอบ หรือกด 🔁 เพื่อเพิ่ม จะกลับมาอีกครั้งใน 1 · 3 · 7 · 14 · 30 วัน ตอบถูกจะเลื่อนขั้น ตอบผิดจะรีเซ็ตเป็น 1 วัน',
      rvPillDue: 'ครบกำหนดวันนี้ · {n}',
      rvPillAll: 'โน้ตทั้งหมด · {n}',
      rvPillSoon: 'กำลังจะถึง · {n}',
      rvEmpty: 'ยังไม่มีอะไรให้ทบทวน ตอบผิดในแบบทดสอบหรือกด 🔁 บนการ์ดใดก็ได้เพื่อเพิ่มที่นี่',
      rvBadgeToday: 'วันนี้ · ต้องทบทวน {n}',
      rvBadgeNone: 'ทบทวนครบแล้ว!',
      rvPromptMeaning: 'คำหรือประโยคนี้หมายถึงอะไร?',
      rvPromptJp: 'ภาษาญี่ปุ่นใดตรงกับความหมายนี้?',
      rvCorrect: 'ถูกต้อง — เลื่อนขึ้นกล่อง {b}!',
      rvWrong: 'ยังไม่ถูก — กลับไปทบทวนใน 1 วัน',
      rvNext: 'ถัดไป →',
      rvAgain: 'ทบทวนอีกครั้ง',
      rvStart: 'เริ่มทบทวน',
      rvBox: 'กล่อง {b}',
      rvDue: 'กำหนด {d}',
      rvDueToday: 'ครบกำหนดวันนี้',
      rvAddAria: 'เพิ่มในสมุดทบทวน',
      rvSavedOn: 'เพิ่มในสมุดทบทวนแล้ว 🔁',
      rvSavedOff: 'นำออกจากสมุดทบทวนแล้ว',
      rvFreeNote: 'แบบพื้นฐานทบทวนได้ 10 ครั้งต่อวัน · ไม่จำกัดเมื่อใช้ Pro',
      vqTitle: 'แบบทดสอบอุณหภูมิโทนภาษา — ทายระดับ',
      vqSub: 'อ่านสถานการณ์ เลือก สนิท · สุภาพ · คีโกะ แล้วดูเหตุผล ข้อที่ตอบผิดจะเข้าสมุดทบทวนทันที',
      vqPick: 'ประโยคนี้มีโทนระดับไหน?',
      vqPickJp: 'ประโยคใดเข้ากับโทนนี้?',
      vqCasual: 'สนิท / ธรรมดา',
      vqPolite: 'สุภาพ',
      vqKeigo: 'คีโกะ (สุภาพมาก)',
      vqCorrect: 'ถูกต้อง!',
      vqWrong: 'ไม่ใช่ข้อนี้',
      vqNext: 'ข้อถัดไป →',
      vqScore: 'คะแนน {s} / {n}',
      vqAgain: 'ชุดใหม่',
      vqNote: 'ทำไม?',
      vqListen: 'ฟัง',
      vqAutoSrs: 'เพิ่มในสมุดทบทวนอัตโนมัติ 🔁',
      vibeSegQuiz: '🌡️ แบบทดสอบ · {vb}',
      placesTitle: '30 สถานที่ต้องไปในญี่ปุ่น',
      placesSub: 'โตเกียว · เกียวโต · โอซาก้า · ฟุกุโอกะ · ฮอกไกโด · โอกินาว่า · เที่ยววันเดียว · โฮคุริคุ · ชูบุ · ชูโกคุ & เซโตอุจิ · คิวชู สรุป (EN · KO · ES · 繁中) ประโยคท้องถิ่นที่ใช้ได้จริง และเคล็ดลับการเดินทาง',
      jfoodTitle: 'J-Food 30 — เมนูต้องกินและวิธีสั่ง',
      jfoodSub: 'ราเมง · ซูชิ · โอยาโกะดง · มอนจายากิ · โมสึนาเบะ · โดรายากิ และอีกมากมาย ประโยคสั่งอาหาร ท็อปปิ้ง การตรวจสอบสารก่อภูมิแพ้/ความเผ็ด และวิธีรับประทาน ใน 4 ภาษา (EN · KO · ES · 繁中)',
      proNotePlaces: 'สถานที่ PRO ({plP} จาก {pl}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูสถานที่ SAMPLE {plS} แห่ง',
      proNoteJfood: 'เมนู PRO ({jfP} จาก {jf}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดูเมนู SAMPLE {jfS} เมนู',
      emgTitle: 'เบอร์ฉุกเฉินและท่องเที่ยว — แตะเพื่อโทร',
      emgAria: 'เบอร์โทรฉุกเฉินและท่องเที่ยว',
      emgPoliceName: 'ตำรวจ',
      emgPoliceSub: '24 ชั่วโมง · ญี่ปุ่น',
      emgFireName: 'ดับเพลิง / รถพยาบาล',
      emgFireSub: '24 ชั่วโมง · ญี่ปุ่น',
      emgJntoName: 'สายด่วนนักท่องเที่ยว JNTO',
      emgJntoSub: '24 ชม. · อังกฤษ · จีน · เกาหลี · ญี่ปุ่น',
      emgJntoAlt: 'โทรจากต่างประเทศ: +81-50-3816-2787',
      emgLostName: 'ศูนย์ของหายของตำรวจ (โตเกียว)',
      emgLostSub: 'จ–ศ 8:30–17:15',
      emgInfoName: 'สายให้คำปรึกษาตำรวจสำหรับชาวต่างชาติ (โตเกียว)',
      emgInfoSub: 'จ–ศ 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'แตะที่เบอร์เพื่อโทร หากโทรจากต่างประเทศหรือซิมต่างชาติ ให้ใส่ +81 และตัด 0 ตัวแรกออก (050-3816-2787 → +81-50-3816-2787)',
      wlTitle: '📱 วอลเปเปอร์หน้าจอล็อกฉุกเฉินสำหรับเดินทาง (9:16)',
      wlSub: 'PNG 1080×1920 · เว้นด้านบน 28% ไว้ให้นาฬิกาบนหน้าจอล็อก',
      wlChkPeanut: 'ไม่ใส่ถั่วลิสง',
      wlChkPork: 'ไม่ใส่หมู',
      wlChkSeafood: 'แพ้อาหารทะเล',
      wlChkSpicy: 'ไม่เผ็ด',
      wlChkVeg: 'มังสวิรัติ',
      wlAddrLabel: 'ที่อยู่โรงแรม / ที่พัก (ไม่บังคับ)',
      wlAddrPh: 'วางชื่อหรือที่อยู่โรงแรม…',
      wlAddrHint: 'แสดงพร้อม 「ここへお願いします」 — กรุณาพาไปที่นี่',
      wlBtn: 'บันทึกวอลเปเปอร์ PNG · 1080×1920',
      wlPreviewAria: 'ตัวอย่างวอลเปเปอร์',
      wlSavedToast: 'บันทึกวอลเปเปอร์แล้ว — ตรวจสอบไฟล์ดาวน์โหลด',
      wlHint: 'เบอร์ฉุกเฉินจะอยู่ในภาพเสมอ ติ๊กประโยคที่ต้องการ แล้วประโยคจะขึ้นเป็นภาษาญี่ปุ่นตัวใหญ่บนหน้าจอล็อก',
      wlPhPeanut: 'งดถั่วลิสง',
      wlPhPork: 'ฉันกินหมูไม่ได้',
      wlPhSeafood: 'ฉันแพ้สัตว์น้ำมีเปลือกและอาหารทะเล',
      wlPhSpicy: 'ขอแบบไม่เผ็ด',
      wlPhVeg: 'ฉันกินมังสวิรัติ',
      wlShare: 'แชร์วอลเปเปอร์',
      micAria: 'ค้นหาด้วยเสียง',
      micListening: 'กำลังฟัง…',
      micUnsupported: 'เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง — พิมพ์คำค้นหาแทน',
      micDenied: 'สิทธิ์ไมโครโฟนถูกบล็อก — อนุญาตไมโครโฟนหรือพิมพ์คำค้นหา',
      micError: 'ฟังไม่ชัด — ลองอีกครั้งหรือพิมพ์คำค้นหา',
      micDone: 'รับเสียงแล้ว — กำลังแสดงผลการค้นหา',
      proNoteMic: '🎙️ การค้นหาด้วยเสียงเป็นฟีเจอร์ของ MalPop Pro จะปลดล็อกด้วย MalPop Pro เมื่อเปิดตัว',
      proNoteQuiz: 'ข้อสอบ PRO ปลดล็อกด้วย MalPop Pro ส่วนชุด SAMPLE เปิดให้เล่นแล้วตอนนี้',
    },
    fr: {
      wpText: 'jp.malpop.com · v2.0',
      langAria: 'Langue d’apprentissage',
      streakOne: '🔥 Série de 1 jour',
      streakMany: '🔥 Série de {n} jours',
      heroTitle: 'Parlez un vrai japonais,<br>pop après pop.',
      heroSub: '{kana} kana · {voc} mots de vocabulaire · {vb} vibe · {rz} rizz · {surv} survie · {pat} structures · {dial} dialectes · {anime} anime vs réalité · {pl} lieux · {jf} J-Food',
      phonTitle: 'Romaji',
      phonSample: 'style « sumimasen »',
      tabKana: '🔤 Kana',
      tabPatterns: '🧩 Structures ({pat})',
      tabSurvival: '🧳 Survie ({surv})',
      tabDialects: '🐙 Dialectes ({dial})',
      tabAnime: '🎬 Anime vs Réalité ({anime})',
      tabQuiz: '🎮 Quiz · 5 niv.',
      tabAria: 'Modes',
      kanaTitle: 'Tableau kana — {kana} caractères',
      kanaSub: 'Touchez n’importe quel caractère pour l’entendre. 46 hiragana de base + 46 katakana de base, avec un mot d’exemple et une astuce de prononciation.',
      kanaPillAll: 'Tout · {kana}',
      kanaPillHira: 'Hiragana · {hira}',
      kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana',
      kanaScriptKata: 'Katakana',
      kanaSound: 'Son',
      kanaSample: 'Mot d’exemple',
      kanaTip: 'Astuce de prononciation',
      kanaListen: 'Écouter',
      kanaSlow: 'Lent 0.8x',
      kanaWord: 'Écouter le mot',
      kanaFoot: 'Astuce : apprenez d’abord les 5 voyelles あ い う え お (a·i·u·e·o) — toutes les autres lignes ne sont qu’une consonne + l’une de ces voyelles.',
      survTitle: 'Survie en voyage — {surv} phrases',
      survSub: '9 situations réelles · {surv} phrases. Touchez 🔊 pour écouter, 🐢 pour le ralenti, ⭐ pour garder pour plus tard.',
      survAll: 'Toutes · {n}',
      survSaved: '⭐ Enregistrées · {n}',
      survSearch: 'Cherchez en japonais, romaji ou français…',
      survClear: 'Effacer la recherche',
      survCount: '{n} phrases',
      survCountOne: '1 phrase',
      metaHint: '{s} SAMPLE · {p} PRO · touchez 🔊 pour écouter',
      sample: 'SAMPLE',
      pro: 'PRO',
      tipTag: 'ASTUCE',
      noteTag: 'NOTE',
      vibeTag: 'VIBE',
      listen: 'Écouter 1.0x',
      slow: 'Lent 0.8x',
      survLock: '🔒 Débloquer avec MalPop Pro',
      survSavedOn: 'Ajoutée à votre liste ⭐',
      survSavedOff: 'Retirée des enregistrements',
      survEmptySearch: 'Aucune phrase ne correspond à votre recherche. Essayez un autre mot.',
      survEmptySaved: 'Aucune phrase enregistrée — touchez ⭐ sur une phrase pour la garder ici.',
      survEmptyCat: 'Pas encore de phrases dans cette catégorie.',
      survMore: 'Afficher plus · {n} restantes',
      starAria: 'Enregistrer la phrase',
      starAriaOn: 'Retirer des enregistrements',
      catAllDesc: 'Toutes les catégories dans une seule liste — filtrez par situation ou cherchez dans votre langue.',
      catSavedDesc: 'Vos phrases ⭐ restent sur cet appareil (localStorage).',
      dialTitle: 'Dialectes — {dial} comparaisons',
      dialSub: 'Japonais standard de Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Même sens, ambiance totalement différente.',
      dialAll: 'Tous · {n}',
      dialTokyo: 'Standard de Tokyo',
      dialMeaning: 'Sens',
      dialEmpty: 'Pas encore de comparaisons dans cette région.',
      animeTitle: 'Anime vs vie réelle — {anime} cartes',
      animeSub: 'Ce que disent les personnages d’anime… et ce que disent vraiment les Japonais. Lignes originales uniquement.',
      animeAnime: 'Anime',
      animeReal: 'Vie réelle',
      quizTitle: 'Quiz de survie en 5 niveaux',
      quizSub: 'Cinq niveaux, huit questions chacun : Kana → Supérette → Restauration → Dialecte du Kansai → Anime vs réalité. Correction immédiate et carte de résultat à partager.',
      quizLvBadge: 'NIV. {n}',
      quizLv1Name: 'Bases des kana',
      quizLv2Name: 'Supérette',
      quizLv3Name: 'Ramen & restauration',
      quizLv4Name: 'Dialecte du Kansai',
      quizLv5Name: 'Anime vs réalité',
      quizLv1Desc: '8 questions · associez chaque kana à son son',
      quizLv2Desc: '8 questions · trouvez la phrase adaptée à la situation',
      quizLv3Desc: '8 questions · commandez, demandez et payez comme un local',
      quizLv4Desc: '8 questions · que veut dire cette phrase d’Osaka ?',
      quizLv5Desc: '8 questions · que dirait une vraie personne ?',
      quizStart: 'Commencer',
      quizBest: 'Meilleur {s}/{n}',
      quizNoBest: 'Pas encore joué',
      quizBack: 'Retour aux niveaux',
      quizQof: '{i} / {n}',
      quizScore: 'Score {s}',
      quizPromptKana: 'Quel son est ce kana ?',
      quizPromptMeaning: 'Que veut dire cette phrase ?',
      quizPromptPhrase: 'Quelle phrase utiliser ici ?',
      quizPromptKansai: 'Que veut dire cette phrase d’Osaka ?',
      quizPromptAnime: 'Que dirait un vrai Japonais ?',
      quizCorrect: 'Correct ! 🎉',
      quizWrong: 'Pas tout à fait — la bonne réponse est surlignée.',
      quizNext: 'Suivant →',
      quizSeeResult: 'Voir le résultat →',
      quizResultTitle: 'Niveau terminé !',
      quizResultScore: '{s} / {n} bonnes réponses',
      quizResultPerfect: 'Impeccable ! Vous parlez comme un local.',
      quizResultGreat: 'Excellent — vous maîtrisez vraiment votre japonais.',
      quizResultGood: 'Bien joué — révisez les cartes SAMPLE et réessayez.',
      quizResultTry: 'Bon début — parcourez l’onglet et revenez plus fort.',
      quizShare: 'Partager le résultat',
      quizShareCopied: 'Copié dans le presse-papiers !',
      quizPlayAgain: 'Rejouer',
      quizNextLevel: 'Niveau suivant →',
      quizAllLevels: '← Tous les niveaux',
      quizShareTitle: 'MalPop Japanese — Quiz de survie',
      quizShareLine: '{lv} {name} : {s}/{n}',
      quizRankPerfect: 'Score parfait',
      quizRankGreat: 'Presque parfait',
      quizRankGood: 'Prêt à voyager',
      quizRankLow: 'Explorateur débutant',
      patTitle: 'Structures clés — {pat} structures',
      patSub: 'Débutant · Voyage & quotidien · Poli & naturel. Glissez un mot dans l’emplacement et parlez.',
      patCount: '{n} structures',
      patSearch: 'Cherchez une structure, un romaji ou un exemple…',
      patSlot: 'EMPLACEMENT',
      patEx: 'EXEMPLES',
      patAllDesc: 'Tous les niveaux dans une liste — filtrez par niveau ou cherchez la structure, le romaji, les exemples ou votre langue.',
      patEmptySearch: 'Aucune structure ne correspond. Essayez un autre mot.',
      patEmptyLevel: 'Pas encore de structures dans ce niveau.',
      proNotePatterns: 'Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont déjà ouvertes.',
      proTitle: 'MalPop Pro',
      proSub: 'Débloquez chaque mot, phrase, structure, carte de dialecte, carte anime-vs-réel, trio de vibe, ligne de rizz, lieu et carte J-Food PRO.',
      priceMonthly: 'Mensuel',
      priceMonthlySub: 'Résiliez à tout moment',
      priceYearly: 'Annuel',
      priceYearlySub: 'Essai de 7 jours au lancement · 4,17 $/mois',
      saveBadge: '−40 %',
      priceLifetime: 'À vie (lancement)',
      priceLifetimeSub: 'Prix de lancement · à vie',
      perMo: '/mois',
      perYr: '/an',
      once: 'paiement unique',
      proCta: 'Pro ouvre au lancement sur Google Play',
      proFine: 'Cet aperçu web est librement explorable. Pro se débloque avec la facturation Google Play au lancement de l’application.',
      proNoteGeneric: 'Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui porte la mention SAMPLE est à explorer dès maintenant.',
      proNoteSurvival: 'Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 14 par catégorie — sont déjà ouvertes.',
      proNoteDialects: 'Les cartes de dialecte PRO ({dialP} sur {dial}) se débloquent avec MalPop Pro. {dialS} cartes SAMPLE — 5 par région — sont déjà ouvertes.',
      proNoteAnime: 'Les cartes anime-vs-réel PRO ({animeP} sur {anime}) se débloquent avec MalPop Pro. Les {animeS} cartes marquées SAMPLE sont déjà ouvertes.',
      proNoteVocab: 'Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont déjà ouverts.',
      proNoteVibe: 'Les trios PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} SAMPLE — le premier de chaque catégorie — sont déjà ouverts.',
      proNoteRizz: 'Les lignes rizz PRO ({rzP} sur {rz}) se débloquent avec MalPop Pro. {rzS} SAMPLE — 2 par vibe — sont déjà ouvertes.',
      qaUnlock: 'Aperçu QA : tout débloquer sur cet appareil',
      qaLock: 'Aperçu QA : reverrouiller',
      proUnlockedToast: 'Aperçu Pro activé — tous les éléments PRO sont débloqués.',
      proLockedToast: 'Aperçu Pro désactivé — les limites SAMPLE sont rétablies.',
      soonToast: 'Pro ouvre au lancement — profitez des éléments SAMPLE en attendant.',
      close: 'Fermer',
      footTerms: 'Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts à tous ; les éléments PRO se débloquent avec MalPop Pro. Toutes les phrases sont du contenu original, non copié de manuels, d’animes ou d’éditeurs.',
      footPrivacy: 'Politique de confidentialité',
      footContact: 'Contact',
      footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'La synthèse vocale n’est pas disponible sur ce navigateur — lisez le romaji à voix haute à la place.',
      questTitle: '🔥 Quête quotidienne de 3 min',
      questAria: 'Quête quotidienne de 3 minutes',
      questProgress: '{n} / 3 faites',
      questListen: 'Écouter 3 fois',
      questSave: 'Enregistrer 1 favori',
      questQuiz: 'Terminer 1 quiz',
      questDone: 'Quête terminée ! 🎉 Revenez demain.',
      tabVocab: '📚 Vocabulaire ({voc})',
      tabVibe: '🌡️ Vibe ({vb})',
      tabPlaces: '🗾 Lieux ({pl})',
      tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Vocabulaire — {voc} mots essentiels',
      vocSub: '20 catégories · {voc} mots fréquents. Touchez 🔊 pour entendre le mot, puis la phrase d’exemple à 1.0x ou 0.8x. ⭐ garde pour plus tard.',
      vocSearch: 'Cherchez en japonais, kana, romaji ou dans votre langue…',
      vocAll: 'Tous · {n}',
      vocSaved: '⭐ Enregistrés · {n}',
      vocCount: '{n} mots',
      vocCountOne: '1 mot',
      vocExLabel: 'EXEMPLE',
      vocEmptySearch: 'Aucun mot ne correspond. Essayez un autre mot.',
      vocEmptySaved: 'Aucun mot enregistré — touchez ⭐ sur un mot pour le garder ici.',
      vocEmptyCat: 'Pas encore de mots dans cette catégorie.',
      vibeTitle: 'Curseur Vibe — {vb} trios de politesse',
      vibeSub: 'Une situation à trois températures sociales : familier → poli → keigo. Faites glisser le curseur et entendez la différence.',
      vibeSegAria: 'Section vibe',
      vibeSegSlider: '🌡️ Curseur · {vb}',
      vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situations',
      vibeCountOne: '1 situation',
      vibeEmpty: 'Pas encore de situations dans cette catégorie.',
      vibeLvCasual: 'Niv. 1 · Familier',
      vibeLvPolite: 'Niv. 2 · Poli',
      vibeLvKeigo: 'Niv. 3 · Keigo',
      vibeLvCasualSub: 'amis · familier',
      vibeLvPoliteSub: 'quotidien · standard voyage',
      vibeLvKeigoSub: 'formel · affaires',
      vibeSliderAria: 'Niveau de politesse : familier, poli ou keigo',
      rizzTitle: '💘 Drague & compliments — {rz} lignes',
      rizzSub: 'Des compliments et des ouvertures ludiques, tout public, en 3 vibes : Mignon / Familier · Doux / Poli · Style J-Drama. Chaque carte vous dit quand l’utiliser — et quand l’éviter.',
      rizzAll: 'Toutes · {n}',
      rizzSaved: '⭐ Enregistrées · {n}',
      rizzCount: '{n} lignes',
      rizzCountOne: '1 ligne',
      rizzTip: 'QUAND L’UTILISER',
      rizzEmpty: 'Pas encore de lignes dans cette vibe.',
      loop3: '🔁 3x',
      loop3Aria: 'Lire 3 fois : 1.0x, 0.8x, 1.0x',
      loopStopAria: 'Arrêter la répétition',
      gsBtn: 'Rechercher',
      gsOpenAria: 'Rechercher tous les mots et phrases',
      gsTitle: 'Rechercher partout',
      gsHint: 'Une recherche dans Vocabulaire · Survie · Structures · Dialectes · Anime vs Réalité · Vibe · Rizz · Lieux · J-Food.',
      gsPlaceholder: 'Japonais, romaji, kana ou votre langue…',
      gsTip: 'Touchez 🔊 1.0x / 🐢 0.8x pour écouter',
      gsEmpty: 'Saisissez un mot en japonais, romaji, kana ou en français.',
      gsNoResults: 'Aucun résultat pour « {q} ». Essayez un mot plus court.',
      gsCount: '{n} résultats',
      gsCountOne: '1 résultat',
      gsJump: 'Ouvrir dans l’onglet →',
      gsTypeVocab: 'Vocabulaire',
      gsTypeSurvival: 'Survie',
      gsTypePatterns: 'Structures',
      gsTypeDialects: 'Dialectes',
      gsTypeAnime: 'Anime vs Réalité',
      gsTypeVibe: 'Curseur Vibe',
      gsTypeRizz: 'Rizz',
      gsTypePlaces: 'Lieux',
      gsTypeJfood: 'J-Food',
      gsMore: '+{n} de plus dans cet onglet — ouvrez un résultat ou affinez la recherche',
      placesAll: 'Tous · {n}',
      placesCount: '{n} lieux',
      placesCountOne: '1 lieu',
      placesEmpty: 'Pas encore de lieux dans cette région.',
      placesSummary: 'APERÇU',
      placesPhrase: 'PHRASE LOCALE',
      placesTransit: 'S’Y RENDRE',
      placesBest: 'MEILLEUR MOMENT',
      jfoodAll: 'Tous · {n}',
      jfoodCount: '{n} plats',
      jfoodCountOne: '1 plat',
      jfoodEmpty: 'Pas encore de plats dans cette catégorie.',
      jfoodOrder: 'COMMENT COMMANDER',
      jfoodToppings: 'GARNITURES & EXTRA',
      jfoodCheck: 'ALLERGÈNES & ÉPICES',
      jfoodTip: 'COMMENT MANGER',
      jfoodSpice: 'Épice',
      jfoodAllergens: 'ALLERGÈNES',
      tabReview: 'Révision',
      tabReviewBadge: 'Révision ({n})',
      rvTitle: 'Carnet de révision — mémorisez pour de bon',
      rvSub: 'Révision espacée intelligente (SRS). Ce que vous ratez dans un quiz, ou ajoutez avec 🔁, revient après 1 · 3 · 7 · 14 · 30 jours. Une bonne réponse fait monter de niveau ; une erreur remet à 1 jour.',
      rvPillDue: 'À revoir aujourd’hui · {n}',
      rvPillAll: 'Toutes les notes · {n}',
      rvPillSoon: 'À venir · {n}',
      rvEmpty: 'Rien à réviser pour l’instant. Ratez une question de quiz ou touchez 🔁 sur une carte pour l’ajouter ici.',
      rvBadgeToday: 'Aujourd’hui · {n} à revoir',
      rvBadgeNone: 'Tout est à jour !',
      rvPromptMeaning: 'Que veut dire ceci ?',
      rvPromptJp: 'Quel japonais correspond à ce sens ?',
      rvCorrect: 'Correct — passé à la boîte {b} !',
      rvWrong: 'Pas tout à fait — retour à une révision dans 1 jour.',
      rvNext: 'Suivant →',
      rvAgain: 'Réviser encore',
      rvStart: 'Commencer la révision',
      rvBox: 'Boîte {b}',
      rvDue: 'Échéance {d}',
      rvDueToday: 'À revoir aujourd’hui',
      rvAddAria: 'Ajouter au carnet de révision',
      rvSavedOn: 'Ajouté au carnet de révision 🔁',
      rvSavedOff: 'Retiré du carnet de révision',
      rvFreeNote: '10 révisions par jour avec l’offre de base · illimité avec Pro',
      vqTitle: 'Quiz de température — devinez le ton',
      vqSub: 'Lisez la scène, choisissez Familier · Poli · Keigo et voyez pourquoi. Les erreurs vont directement dans votre carnet de révision.',
      vqPick: 'Quelle température a cette phrase ?',
      vqPickJp: 'Quelle phrase correspond à cette température ?',
      vqCasual: 'Familier / neutre',
      vqPolite: 'Poli',
      vqKeigo: 'Keigo (très poli)',
      vqCorrect: 'Correct !',
      vqWrong: 'Pas celle-ci',
      vqNext: 'Question suivante →',
      vqScore: 'Score {s} / {n}',
      vqAgain: 'Nouveau quiz',
      vqNote: 'Pourquoi ?',
      vqListen: 'Écouter',
      vqAutoSrs: 'ajouté au carnet de révision 🔁',
      vibeSegQuiz: '🌡️ Quiz · {vb}',
      placesTitle: 'Top 30 des lieux incontournables du Japon',
      placesSub: 'Tokyo · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Excursions à la journée · Hokuriku · Chubu · Chugoku & Setouchi · Kyushu. Résumé (EN · KO · ES · 繁中), une phrase locale vraiment utile et des conseils de transport.',
      jfoodTitle: 'J-Food 30 — plats à goûter et comment commander',
      jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki et plus. Phrase pour commander, garnitures, allergènes/épices et conseils pour manger, en 4 langues (EN · KO · ES · 繁中).',
      proNotePlaces: 'Les lieux PRO ({plP} sur {pl}) se débloquent avec MalPop Pro. {plS} lieux SAMPLE sont déjà ouverts.',
      proNoteJfood: 'Les plats PRO ({jfP} sur {jf}) se débloquent avec MalPop Pro. {jfS} plats SAMPLE sont déjà ouverts.',
      emgTitle: 'Numéros d’urgence et de voyage — touchez pour appeler',
      emgAria: 'Numéros d’urgence et de voyage',
      emgPoliceName: 'Police',
      emgPoliceSub: '24 h · Japon',
      emgFireName: 'Pompiers / Ambulance',
      emgFireSub: '24 h · Japon',
      emgJntoName: 'Hotline JNTO pour les visiteurs',
      emgJntoSub: '24 h · anglais · chinois · coréen · japonais',
      emgJntoAlt: 'Depuis l’étranger : +81-50-3816-2787',
      emgLostName: 'Objets trouvés de la police (Tokyo)',
      emgLostSub: 'lun–ven 8:30–17:15',
      emgInfoName: 'Consultation policière pour étrangers (Tokyo)',
      emgInfoSub: 'lun–ven 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Touchez un numéro pour appeler. Depuis l’étranger ou avec une SIM étrangère, composez +81 sans le premier 0 (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Fond d’écran d’urgence de voyage (9:16)',
      wlSub: 'PNG 1080×1920 · les 28 % du haut restent libres pour l’horloge de l’écran verrouillé.',
      wlChkPeanut: 'Sans arachides',
      wlChkPork: 'Sans porc',
      wlChkSeafood: 'Allergie aux fruits de mer',
      wlChkSpicy: 'Pas épicé',
      wlChkVeg: 'Végétarien',
      wlAddrLabel: 'Adresse de l’hôtel / hébergement (facultatif)',
      wlAddrPh: 'Collez le nom ou l’adresse de votre hôtel…',
      wlAddrHint: 'Affiché avec 「ここへお願いします」 — merci de m’y emmener.',
      wlBtn: 'Enregistrer le fond d’écran PNG · 1080×1920',
      wlPreviewAria: 'Aperçu du fond d’écran',
      wlSavedToast: 'Fond d’écran enregistré — vérifiez vos téléchargements.',
      wlHint: 'Les numéros d’urgence sont toujours inclus. Cochez les phrases dont vous avez besoin : elles s’affichent en gros japonais sur votre écran verrouillé.',
      wlPhPeanut: 'Sans arachides, s’il vous plaît',
      wlPhPork: 'Je ne mange pas de porc',
      wlPhSeafood: 'Je suis allergique aux crustacés et fruits de mer',
      wlPhSpicy: 'Pas épicé, s’il vous plaît',
      wlPhVeg: 'Je suis végétarien',
      wlShare: 'Partager le fond d’écran',
      micAria: 'Recherche vocale',
      micListening: 'Écoute en cours…',
      micUnsupported: 'La recherche vocale n’est pas prise en charge par ce navigateur — saisissez votre recherche.',
      micDenied: 'L’accès au micro a été bloqué — autorisez le micro ou saisissez votre recherche.',
      micError: 'Je n’ai pas bien entendu — réessayez ou saisissez votre recherche.',
      micDone: 'Voix captée — affichage des résultats.',
      proNoteMic: '🎙️ La recherche vocale est une fonction MalPop Pro. Débloquez-la avec MalPop Pro au lancement.',
      proNoteQuiz: 'Les questions PRO du quiz se débloquent avec MalPop Pro. Les séries SAMPLE sont déjà ouvertes.',
    },
    de: {
      wpText: 'jp.malpop.com · v2.0',
      langAria: 'Lernsprache',
      streakOne: '🔥 1 Tag in Folge',
      streakMany: '🔥 {n} Tage in Folge',
      heroTitle: 'Sprich echtes Japanisch,<br>Pop für Pop.',
      heroSub: '{kana} Kana · {voc} Vokabeln · {vb} Vibe · {rz} Rizz · {surv} Survival · {pat} Muster · {dial} Dialekte · {anime} Anime vs Realität · {pl} Orte · {jf} J-Food',
      phonTitle: 'Romaji',
      phonSample: '„sumimasen“-Stil',
      tabKana: '🔤 Kana',
      tabPatterns: '🧩 Muster ({pat})',
      tabSurvival: '🧳 Survival ({surv})',
      tabDialects: '🐙 Dialekte ({dial})',
      tabAnime: '🎬 Anime vs Realität ({anime})',
      tabQuiz: '🎮 Quiz · 5 Stufen',
      tabAria: 'Modi',
      kanaTitle: 'Kana-Tabelle — {kana} Zeichen',
      kanaSub: 'Tippe auf ein Zeichen, um es zu hören. 46 Hiragana + 46 Katakana (Grundformen), mit Beispielwort und Aussprache-Tipp.',
      kanaPillAll: 'Alle · {kana}',
      kanaPillHira: 'Hiragana · {hira}',
      kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana',
      kanaScriptKata: 'Katakana',
      kanaSound: 'Laut',
      kanaSample: 'Beispielwort',
      kanaTip: 'Aussprache-Tipp',
      kanaListen: 'Anhören',
      kanaSlow: 'Langsam 0.8x',
      kanaWord: 'Wort anhören',
      kanaFoot: 'Tipp: Lerne zuerst die 5 Vokale あ い う え お (a·i·u·e·o) — jede andere Reihe ist nur ein Konsonant + einer dieser Vokale.',
      survTitle: 'Reise-Survival — {surv} Sätze',
      survSub: '9 echte Situationen · {surv} Sätze. Tippe 🔊 zum Anhören, 🐢 für langsam, ⭐ zum Speichern.',
      survAll: 'Alle · {n}',
      survSaved: '⭐ Gespeichert · {n}',
      survSearch: 'Suche in Japanisch, Romaji oder Deutsch…',
      survClear: 'Suche löschen',
      survCount: '{n} Sätze',
      survCountOne: '1 Satz',
      metaHint: '{s} SAMPLE · {p} PRO · tippe 🔊 zum Anhören',
      sample: 'SAMPLE',
      pro: 'PRO',
      tipTag: 'TIPP',
      noteTag: 'NOTIZ',
      vibeTag: 'VIBE',
      listen: 'Anhören 1.0x',
      slow: 'Langsam 0.8x',
      survLock: '🔒 Mit MalPop Pro freischalten',
      survSavedOn: 'In deiner Liste gespeichert ⭐',
      survSavedOff: 'Aus Gespeichert entfernt',
      survEmptySearch: 'Keine Sätze passen zu deiner Suche. Versuch ein anderes Wort.',
      survEmptySaved: 'Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.',
      survEmptyCat: 'In dieser Kategorie gibt es noch keine Sätze.',
      survMore: 'Mehr anzeigen · {n} übrig',
      starAria: 'Satz speichern',
      starAriaOn: 'Aus Gespeichert entfernen',
      catAllDesc: 'Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.',
      catSavedDesc: 'Deine ⭐-Sätze bleiben nur auf diesem Gerät (localStorage).',
      dialTitle: 'Dialekte — {dial} Vergleiche',
      dialSub: 'Tokio-Standard vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Gleiche Bedeutung, ganz anderes Gefühl.',
      dialAll: 'Alle · {n}',
      dialTokyo: 'Tokio-Standard',
      dialMeaning: 'Bedeutung',
      dialEmpty: 'In dieser Region gibt es noch keine Vergleiche.',
      animeTitle: 'Anime vs echtes Leben — {anime} Karten',
      animeSub: 'Was Anime-Figuren sagen… und was Japaner wirklich sagen. Nur eigene Zeilen.',
      animeAnime: 'Anime',
      animeReal: 'Echtes Leben',
      quizTitle: 'Survival-Quiz in 5 Stufen',
      quizSub: 'Fünf Stufen mit je acht Fragen: Kana → Convenience Store → Essen → Kansai-Dialekt → Anime vs Realität. Sofortiges Feedback und eine teilbare Ergebniskarte.',
      quizLvBadge: 'STUFE {n}',
      quizLv1Name: 'Kana-Grundlagen',
      quizLv2Name: 'Convenience Store',
      quizLv3Name: 'Ramen & Essen',
      quizLv4Name: 'Kansai-Dialekt',
      quizLv5Name: 'Anime vs Realität',
      quizLv1Desc: '8 Fragen · ordne jedes Kana seinem Laut zu',
      quizLv2Desc: '8 Fragen · finde den passenden Satz zur Situation',
      quizLv3Desc: '8 Fragen · bestelle, frage und bezahle wie ein Einheimischer',
      quizLv4Desc: '8 Fragen · was bedeutet dieser Osaka-Satz?',
      quizLv5Desc: '8 Fragen · was würde eine echte Person sagen?',
      quizStart: 'Starten',
      quizBest: 'Bestes {s}/{n}',
      quizNoBest: 'Noch nicht gespielt',
      quizBack: 'Zurück zu den Stufen',
      quizQof: '{i} / {n}',
      quizScore: 'Punkte {s}',
      quizPromptKana: 'Welcher Laut ist dieses Kana?',
      quizPromptMeaning: 'Was bedeutet dieser Satz?',
      quizPromptPhrase: 'Welchen Satz benutzt du hier?',
      quizPromptKansai: 'Was bedeutet dieser Osaka-Satz?',
      quizPromptAnime: 'Was würde ein echter Japaner sagen?',
      quizCorrect: 'Richtig! 🎉',
      quizWrong: 'Nicht ganz — die richtige Antwort ist markiert.',
      quizNext: 'Weiter →',
      quizSeeResult: 'Ergebnis ansehen →',
      quizResultTitle: 'Stufe geschafft!',
      quizResultScore: '{s} / {n} richtig',
      quizResultPerfect: 'Perfekt! Du sprichst wie ein Einheimischer.',
      quizResultGreat: 'Ausgezeichnet — dein Japanisch sitzt.',
      quizResultGood: 'Gut gemacht — wiederhole die SAMPLE-Karten und versuch es noch einmal.',
      quizResultTry: 'Guter Start — stöbere im Tab und komm stärker zurück.',
      quizShare: 'Ergebnis teilen',
      quizShareCopied: 'In die Zwischenablage kopiert!',
      quizPlayAgain: 'Nochmal spielen',
      quizNextLevel: 'Nächste Stufe →',
      quizAllLevels: '← Alle Stufen',
      quizShareTitle: 'MalPop Japanese — Survival-Quiz',
      quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Perfekte Punktzahl',
      quizRankGreat: 'Fast perfekt',
      quizRankGood: 'Reisebereit',
      quizRankLow: 'Neuling-Entdecker',
      patTitle: 'Kernmuster — {pat} Muster',
      patSub: 'Anfänger · Reise & Alltag · Höflich & natürlich. Setze ein Wort in die Lücke und sprich.',
      patCount: '{n} Muster',
      patSearch: 'Suche nach Mustern, Romaji oder Beispielen…',
      patSlot: 'LÜCKE',
      patEx: 'BEISPIELE',
      patAllDesc: 'Alle Stufen in einer Liste — filtere nach Stufe oder suche nach Muster, Romaji, Beispielen oder deiner Sprache.',
      patEmptySearch: 'Keine Muster passen zu deiner Suche. Versuch ein anderes Wort.',
      patEmptyLevel: 'In dieser Stufe gibt es noch keine Muster.',
      proNotePatterns: 'PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind schon offen.',
      proTitle: 'MalPop Pro',
      proSub: 'Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Dialektkarte, Anime-vs-Realität-Karte, jedes Vibe-Set, jede Rizz-Zeile, jeden Ort und jede J-Food-Karte frei.',
      priceMonthly: 'Monatlich',
      priceMonthlySub: 'Jederzeit kündbar',
      priceYearly: 'Jährlich',
      priceYearlySub: '7 Tage testen bei Launch · 4,17 $/Monat',
      saveBadge: '40 % SPAREN',
      priceLifetime: 'Launch Lifetime',
      priceLifetimeSub: 'Launch-Preis · für immer',
      perMo: '/Mon.',
      perYr: '/Jahr',
      once: 'einmalig',
      proCta: 'Pro öffnet zum Google-Play-Launch',
      proFine: 'Diese Web-Vorschau ist frei zugänglich. Pro wird beim App-Launch über Google-Play-Abrechnung freigeschaltet.',
      proNoteGeneric: 'PRO-Elemente werden mit MalPop Pro zum Launch freigeschaltet. Alles mit SAMPLE-Markierung kannst du jetzt erkunden.',
      proNoteSurvival: 'PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 14 pro Kategorie — sind schon offen.',
      proNoteDialects: 'PRO-Dialektkarten ({dialP} von {dial}) werden mit MalPop Pro freigeschaltet. {dialS} SAMPLE-Karten — 5 pro Region — sind schon offen.',
      proNoteAnime: 'PRO-Karten Anime vs Realität ({animeP} von {anime}) werden mit MalPop Pro freigeschaltet. Die {animeS} mit SAMPLE markierten Karten sind schon offen.',
      proNoteVocab: 'PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind schon offen.',
      proNoteVibe: 'PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste jeder Kategorie — sind schon offen.',
      proNoteRizz: 'PRO-Rizz-Zeilen ({rzP} von {rz}) werden mit MalPop Pro freigeschaltet. {rzS} SAMPLE-Zeilen — 2 pro Vibe — sind schon offen.',
      qaUnlock: 'QA-Vorschau: alles auf diesem Gerät freischalten',
      qaLock: 'QA-Vorschau: wieder sperren',
      proUnlockedToast: 'Pro-Vorschau an — alle PRO-Elemente sind freigeschaltet.',
      proLockedToast: 'Pro-Vorschau aus — SAMPLE-Grenzen wieder aktiv.',
      soonToast: 'Pro öffnet zum Launch — genieße bis dahin die SAMPLE-Elemente.',
      close: 'Schließen',
      footTerms: 'Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind frei zugänglich; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Animes oder Verlagen kopiert.',
      footPrivacy: 'Datenschutzerklärung',
      footContact: 'Kontakt',
      footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'Sprachausgabe ist in diesem Browser nicht verfügbar — lies das Romaji stattdessen laut.',
      questTitle: '🔥 Tägliche 3-Minuten-Quest',
      questAria: 'Tägliche 3-Minuten-Quest',
      questProgress: '{n} / 3 erledigt',
      questListen: '3× anhören',
      questSave: '1 Lesezeichen speichern',
      questQuiz: '1 Quiz abschließen',
      questDone: 'Quest geschafft! 🎉 Komm morgen wieder.',
      tabVocab: '📚 Wortschatz ({voc})',
      tabVibe: '🌡️ Vibe ({vb})',
      tabPlaces: '🗾 Orte ({pl})',
      tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Wortschatz — {voc} wichtige Wörter',
      vocSub: '20 Kategorien · {voc} häufige Wörter. Tippe 🔊 für das Wort und höre dann den Beispielsatz bei 1.0x oder 0.8x. ⭐ speichert für später.',
      vocSearch: 'Suche in Japanisch, Kana, Romaji oder deiner Sprache…',
      vocAll: 'Alle · {n}',
      vocSaved: '⭐ Gespeichert · {n}',
      vocCount: '{n} Wörter',
      vocCountOne: '1 Wort',
      vocExLabel: 'BEISPIEL',
      vocEmptySearch: 'Keine Wörter passen zu deiner Suche. Versuch ein anderes.',
      vocEmptySaved: 'Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.',
      vocEmptyCat: 'In dieser Kategorie gibt es noch keine Wörter.',
      vibeTitle: 'Vibe-Regler — {vb} Höflichkeits-Trios',
      vibeSub: 'Eine Situation in drei sozialen Temperaturen: locker → höflich → Keigo. Zieh den Regler und hör den Unterschied.',
      vibeSegAria: 'Vibe-Bereich',
      vibeSegSlider: '🌡️ Regler · {vb}',
      vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} Situationen',
      vibeCountOne: '1 Situation',
      vibeEmpty: 'In dieser Kategorie gibt es noch keine Situationen.',
      vibeLvCasual: 'Lv 1 · Locker',
      vibeLvPolite: 'Lv 2 · Höflich',
      vibeLvKeigo: 'Lv 3 · Keigo',
      vibeLvCasualSub: 'Freunde · locker',
      vibeLvPoliteSub: 'Alltag · Reise-Standard',
      vibeLvKeigoSub: 'formell · Business',
      vibeSliderAria: 'Höflichkeitsstufe: locker, höflich oder Keigo',
      rizzTitle: '💘 Flirten & Komplimente — {rz} Zeilen',
      rizzSub: 'Geschmackvolle, jugendfreie Komplimente und spielerische Anmachsprüche in 3 Vibes: Süß / Locker · Sanft / Höflich · J-Drama-Stil. Jede Karte sagt dir, wann du sie einsetzt — und wann nicht.',
      rizzAll: 'Alle · {n}',
      rizzSaved: '⭐ Gespeichert · {n}',
      rizzCount: '{n} Zeilen',
      rizzCountOne: '1 Zeile',
      rizzTip: 'WANN NUTZEN',
      rizzEmpty: 'In diesem Vibe gibt es noch keine Zeilen.',
      loop3: '🔁 3×',
      loop3Aria: '3× abspielen: 1.0x, 0.8x, 1.0x',
      loopStopAria: 'Wiederholung stoppen',
      gsBtn: 'Suchen',
      gsOpenAria: 'Alle Wörter und Sätze durchsuchen',
      gsTitle: 'Alles durchsuchen',
      gsHint: 'Eine Suche über Wortschatz · Survival · Muster · Dialekte · Anime vs Realität · Vibe · Rizz · Orte · J-Food.',
      gsPlaceholder: 'Japanisch, Romaji, Kana oder deine Sprache…',
      gsTip: 'Tippe 🔊 1.0x / 🐢 0.8x zum Anhören',
      gsEmpty: 'Gib ein Wort auf Japanisch, Romaji, Kana oder Deutsch ein.',
      gsNoResults: 'Keine Treffer für „{q}“. Versuch ein kürzeres Wort.',
      gsCount: '{n} Treffer',
      gsCountOne: '1 Treffer',
      gsJump: 'Im Tab öffnen →',
      gsTypeVocab: 'Wortschatz',
      gsTypeSurvival: 'Survival',
      gsTypePatterns: 'Muster',
      gsTypeDialects: 'Dialekte',
      gsTypeAnime: 'Anime vs Realität',
      gsTypeVibe: 'Vibe-Regler',
      gsTypeRizz: 'Rizz',
      gsTypePlaces: 'Orte',
      gsTypeJfood: 'J-Food',
      gsMore: '+{n} weitere in diesem Tab — öffne einen Treffer oder suche genauer',
      placesAll: 'Alle · {n}',
      placesCount: '{n} Orte',
      placesCountOne: '1 Ort',
      placesEmpty: 'In dieser Region gibt es noch keine Orte.',
      placesSummary: 'ÜBERBLICK',
      placesPhrase: 'LOKALER SATZ',
      placesTransit: 'ANFAHRT',
      placesBest: 'BESTE ZEIT',
      jfoodAll: 'Alle · {n}',
      jfoodCount: '{n} Gerichte',
      jfoodCountOne: '1 Gericht',
      jfoodEmpty: 'In dieser Kategorie gibt es noch keine Gerichte.',
      jfoodOrder: 'SO BESTELLST DU',
      jfoodToppings: 'TOPPINGS & EXTRAS',
      jfoodCheck: 'ALLERGENE & SCHÄRFE CHECK',
      jfoodTip: 'SO ISST DU',
      jfoodSpice: 'Schärfe',
      jfoodAllergens: 'ALLERGENE',
      tabReview: 'Wiederholen',
      tabReviewBadge: 'Wiederholen ({n})',
      rvTitle: 'Wiederholungsheft — dauerhaft merken',
      rvSub: 'Intelligente verteilte Wiederholung (SRS). Was du im Quiz verpasst oder mit 🔁 hinzufügst, kommt nach 1 · 3 · 7 · 14 · 30 Tagen zurück. Richtige Antworten steigen auf; ein Fehler setzt auf 1 Tag zurück.',
      rvPillDue: 'Heute fällig · {n}',
      rvPillAll: 'Alle Notizen · {n}',
      rvPillSoon: 'Demnächst · {n}',
      rvEmpty: 'Noch nichts zu wiederholen. Verpasse eine Quizfrage oder tippe 🔁 auf eine Karte, um sie hier hinzuzufügen.',
      rvBadgeToday: 'Heute · {n} zu wiederholen',
      rvBadgeNone: 'Alles erledigt!',
      rvPromptMeaning: 'Was bedeutet das?',
      rvPromptJp: 'Welches Japanisch passt zu dieser Bedeutung?',
      rvCorrect: 'Richtig — aufgestiegen in Box {b}!',
      rvWrong: 'Nicht ganz — zurück zur Wiederholung in 1 Tag.',
      rvNext: 'Weiter →',
      rvAgain: 'Nochmal wiederholen',
      rvStart: 'Wiederholung starten',
      rvBox: 'Box {b}',
      rvDue: 'Fällig {d}',
      rvDueToday: 'Heute fällig',
      rvAddAria: 'Zum Wiederholungsheft hinzufügen',
      rvSavedOn: 'Zum Wiederholungsheft hinzugefügt 🔁',
      rvSavedOff: 'Aus dem Wiederholungsheft entfernt',
      rvFreeNote: '10 Wiederholungen pro Tag im Basistarif · unbegrenzt mit Pro',
      vqTitle: 'Vibe-Temperatur-Quiz — erraten den Ton',
      vqSub: 'Lies die Szene, wähle Locker · Höflich · Keigo und sieh, warum. Falsche Antworten landen direkt in deinem Wiederholungsheft.',
      vqPick: 'Welche Temperatur hat dieser Satz?',
      vqPickJp: 'Welcher Satz passt zu dieser Temperatur?',
      vqCasual: 'Locker / neutral',
      vqPolite: 'Höflich',
      vqKeigo: 'Keigo (extra höflich)',
      vqCorrect: 'Richtig!',
      vqWrong: 'Nicht dieser',
      vqNext: 'Nächste Frage →',
      vqScore: 'Punkte {s} / {n}',
      vqAgain: 'Neues Quiz',
      vqNote: 'Warum?',
      vqListen: 'Anhören',
      vqAutoSrs: 'ins Wiederholungsheft übernommen 🔁',
      vibeSegQuiz: '🌡️ Quiz · {vb}',
      placesTitle: 'Japan Top 30 – Sehenswürdigkeiten',
      placesSub: 'Tokio · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Tagesausflüge · Hokuriku · Chubu · Chugoku & Setouchi · Kyushu. Zusammenfassung (EN · KO · ES · 繁中), ein echter lokaler Satz und Tipps für die Anreise.',
      jfoodTitle: 'J-Food 30 — Gerichte, die du probieren musst, und wie man bestellt',
      jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki und mehr. Bestellsatz, Toppings, Allergene/Schärfe-Check und Esstipps in 4 Sprachen (EN · KO · ES · 繁中).',
      proNotePlaces: 'PRO-Orte ({plP} von {pl}) werden mit MalPop Pro freigeschaltet. {plS} SAMPLE-Orte sind schon offen.',
      proNoteJfood: 'PRO-Gerichte ({jfP} von {jf}) werden mit MalPop Pro freigeschaltet. {jfS} SAMPLE-Gerichte sind schon offen.',
      emgTitle: 'Notruf- & Reise-Telefonnummern — zum Anrufen tippen',
      emgAria: 'Notruf- und Reise-Telefonnummern',
      emgPoliceName: 'Polizei',
      emgPoliceSub: '24 Stunden · Japan',
      emgFireName: 'Feuerwehr / Krankenwagen',
      emgFireSub: '24 Stunden · Japan',
      emgJntoName: 'JNTO-Besucherhotline',
      emgJntoSub: '24 h · Englisch · Chinesisch · Koreanisch · Japanisch',
      emgJntoAlt: 'Aus dem Ausland: +81-50-3816-2787',
      emgLostName: 'Fundbüro der Polizei (Tokio)',
      emgLostSub: 'Mo–Fr 8:30–17:15',
      emgInfoName: 'Polizeiliche Beratung für Ausländer (Tokio)',
      emgInfoSub: 'Mo–Fr 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Tippe auf eine Nummer, um anzurufen. Aus dem Ausland oder mit ausländischer SIM: +81 wählen und die erste 0 weglassen (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Reise-Notruf-Sperrbildschirm-Hintergrund (9:16)',
      wlSub: 'PNG 1080×1920 · die oberen 28 % bleiben für die Uhrzeit auf dem Sperrbildschirm frei.',
      wlChkPeanut: 'Ohne Erdnüsse',
      wlChkPork: 'Ohne Schweinefleisch',
      wlChkSeafood: 'Meeresfrüchte-Allergie',
      wlChkSpicy: 'Nicht scharf',
      wlChkVeg: 'Vegetarisch',
      wlAddrLabel: 'Hotel- / Unterkunftsadresse (optional)',
      wlAddrPh: 'Hotelnamen oder Adresse einfügen…',
      wlAddrHint: 'Wird zusammen mit 「ここへお願いします」 angezeigt — bitte bringen Sie mich hierhin.',
      wlBtn: 'Hintergrundbild PNG speichern · 1080×1920',
      wlPreviewAria: 'Vorschau des Hintergrundbilds',
      wlSavedToast: 'Hintergrundbild gespeichert — sieh in deinen Downloads nach.',
      wlHint: 'Notrufnummern sind immer enthalten. Wähle die Sätze, die du brauchst — sie erscheinen groß auf Japanisch auf deinem Sperrbildschirm.',
      wlPhPeanut: 'Bitte ohne Erdnüsse',
      wlPhPork: 'Ich esse kein Schweinefleisch',
      wlPhSeafood: 'Ich habe eine Allergie gegen Krustentiere und Meeresfrüchte',
      wlPhSpicy: 'Bitte nicht scharf',
      wlPhVeg: 'Ich esse vegetarisch',
      wlShare: 'Hintergrundbild teilen',
      micAria: 'Sprachsuche',
      micListening: 'Hört zu…',
      micUnsupported: 'Sprachsuche wird von diesem Browser nicht unterstützt — tippe deine Suche ein.',
      micDenied: 'Mikrofonzugriff wurde blockiert — erlaube das Mikrofon oder tippe deine Suche ein.',
      micError: 'Das war nicht zu verstehen — versuch es noch einmal oder tippe deine Suche ein.',
      micDone: 'Stimme erfasst — Treffer werden angezeigt.',
      proNoteMic: '🎙️ Die Sprachsuche ist eine MalPop-Pro-Funktion. Schalte sie mit MalPop Pro zum Launch frei.',
      proNoteQuiz: 'PRO-Quizfragen werden mit MalPop Pro freigeschaltet. Die SAMPLE-Runden sind schon offen.',
    },
    id: {
      wpText: 'jp.malpop.com · v2.0',
      langAria: 'Bahasa belajar',
      streakOne: '🔥 Streak 1 hari',
      streakMany: '🔥 Streak {n} hari',
      heroTitle: 'Bicara bahasa Jepang asli,<br>sedikit demi sedikit.',
      heroSub: '{kana} kana · {voc} kosakata · {vb} vibe · {rz} rizz · {surv} darurat · {pat} pola · {dial} dialek · {anime} anime vs nyata · {pl} tempat · {jf} J-Food',
      phonTitle: 'Romaji',
      phonSample: 'gaya “sumimasen”',
      tabKana: '🔤 Kana',
      tabPatterns: '🧩 Pola ({pat})',
      tabSurvival: '🧳 Darurat ({surv})',
      tabDialects: '🐙 Dialek ({dial})',
      tabAnime: '🎬 Anime vs Nyata ({anime})',
      tabQuiz: '🎮 Kuis · 5 LV',
      tabAria: 'Mode',
      kanaTitle: 'Tabel kana — {kana} karakter',
      kanaSub: 'Ketuk karakter mana pun untuk mendengarnya. 46 hiragana dasar + 46 katakana dasar, lengkap dengan kata contoh dan tips pelafalan.',
      kanaPillAll: 'Semua · {kana}',
      kanaPillHira: 'Hiragana · {hira}',
      kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana',
      kanaScriptKata: 'Katakana',
      kanaSound: 'Bunyi',
      kanaSample: 'Kata contoh',
      kanaTip: 'Tips pelafalan',
      kanaListen: 'Dengar',
      kanaSlow: 'Lambat 0.8x',
      kanaWord: 'Dengar kata',
      kanaFoot: 'Tips: pelajari dulu 5 vokal あ い う え お (a·i·u·e·o) — semua baris lain hanyalah konsonan + salah satu vokal itu.',
      survTitle: 'Frasa darurat perjalanan — {surv} frasa',
      survSub: '9 situasi nyata · {surv} frasa. Ketuk 🔊 untuk mendengar, 🐢 untuk lambat, ⭐ untuk menyimpan.',
      survAll: 'Semua · {n}',
      survSaved: '⭐ Tersimpan · {n}',
      survSearch: 'Cari dalam bahasa Jepang, romaji, atau Indonesia…',
      survClear: 'Hapus pencarian',
      survCount: '{n} frasa',
      survCountOne: '1 frasa',
      metaHint: '{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar',
      sample: 'SAMPLE',
      pro: 'PRO',
      tipTag: 'TIPS',
      noteTag: 'CATATAN',
      vibeTag: 'VIBE',
      listen: 'Dengar 1.0x',
      slow: 'Lambat 0.8x',
      survLock: '🔒 Buka dengan MalPop Pro',
      survSavedOn: 'Disimpan ke daftarmu ⭐',
      survSavedOff: 'Dihapus dari yang tersimpan',
      survEmptySearch: 'Tidak ada frasa yang cocok. Coba kata lain.',
      survEmptySaved: 'Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun untuk menyimpannya di sini.',
      survEmptyCat: 'Belum ada frasa di kategori ini.',
      survMore: 'Tampilkan lebih · sisa {n}',
      starAria: 'Simpan frasa',
      starAriaOn: 'Hapus dari tersimpan',
      catAllDesc: 'Semua kategori dalam satu daftar — saring berdasarkan situasi atau cari dalam bahasamu.',
      catSavedDesc: 'Frasa bertanda ⭐ hanya tersimpan di perangkat ini (localStorage).',
      dialTitle: 'Dialek — {dial} perbandingan',
      dialSub: 'Jepang standar Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Arti sama, rasanya sangat berbeda.',
      dialAll: 'Semua · {n}',
      dialTokyo: 'Standar Tokyo',
      dialMeaning: 'Arti',
      dialEmpty: 'Belum ada perbandingan di wilayah ini.',
      animeTitle: 'Anime vs Dunia Nyata — {anime} kartu',
      animeSub: 'Yang dikatakan karakter anime… dan yang benar-benar dikatakan orang Jepang. Semua kalimat orisinal.',
      animeAnime: 'Anime',
      animeReal: 'Dunia nyata',
      quizTitle: 'Kuis bertahan hidup 5 level',
      quizSub: 'Lima level, masing-masing delapan soal: Kana → Minimarket → Makanan → Dialek Kansai → Anime vs Nyata. Umpan balik langsung dan kartu hasil yang bisa dibagikan.',
      quizLvBadge: 'LV {n}',
      quizLv1Name: 'Dasar Kana',
      quizLv2Name: 'Minimarket',
      quizLv3Name: 'Ramen & Makanan',
      quizLv4Name: 'Dialek Kansai',
      quizLv5Name: 'Anime vs Nyata',
      quizLv1Desc: '8 soal · cocokkan setiap kana dengan bunyinya',
      quizLv2Desc: '8 soal · temukan frasa yang tepat untuk situasinya',
      quizLv3Desc: '8 soal · pesan, tanya, dan bayar seperti orang lokal',
      quizLv4Desc: '8 soal · apa arti kalimat Osaka ini?',
      quizLv5Desc: '8 soal · apa yang akan dikatakan orang asli?',
      quizStart: 'Mulai',
      quizBest: 'Terbaik {s}/{n}',
      quizNoBest: 'Belum dimainkan',
      quizBack: 'Kembali ke level',
      quizQof: '{i} / {n}',
      quizScore: 'Skor {s}',
      quizPromptKana: 'Kana ini bunyinya apa?',
      quizPromptMeaning: 'Apa arti frasa ini?',
      quizPromptPhrase: 'Frasa mana yang kamu pakai di sini?',
      quizPromptKansai: 'Apa arti kalimat Osaka ini?',
      quizPromptAnime: 'Apa yang akan dikatakan orang Jepang asli?',
      quizCorrect: 'Benar! 🎉',
      quizWrong: 'Belum tepat — jawaban benar sudah disorot.',
      quizNext: 'Berikutnya →',
      quizSeeResult: 'Lihat hasil →',
      quizResultTitle: 'Level selesai!',
      quizResultScore: '{s} / {n} benar',
      quizResultPerfect: 'Sempurna! Kamu berbicara seperti orang lokal.',
      quizResultGreat: 'Luar biasa — bahasa Jepangmu sangat bagus.',
      quizResultGood: 'Kerja bagus — ulangi kartu SAMPLE lalu coba lagi.',
      quizResultTry: 'Awal yang baik — jelajahi tab lalu kembali lebih kuat.',
      quizShare: 'Bagikan hasil',
      quizShareCopied: 'Disalin ke papan klip!',
      quizPlayAgain: 'Main lagi',
      quizNextLevel: 'Level berikutnya →',
      quizAllLevels: '← Semua level',
      quizShareTitle: 'MalPop Japanese — Kuis Bertahan Hidup',
      quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Skor sempurna',
      quizRankGreat: 'Hampir sempurna',
      quizRankGood: 'Siap traveling',
      quizRankLow: 'Penjelajah pemula',
      patTitle: 'Pola inti — {pat} pola',
      patSub: 'Pemula · Travel & harian · Sopan & alami. Masukkan kata ke dalam slot dan langsung bicara.',
      patCount: '{n} pola',
      patSearch: 'Cari pola, romaji, atau contoh…',
      patSlot: 'SLOT',
      patEx: 'CONTOH',
      patAllDesc: 'Semua level dalam satu daftar — saring berdasarkan level, atau cari pola, romaji, contoh, atau bahasamu.',
      patEmptySearch: 'Tidak ada pola yang cocok. Coba kata lain.',
      patEmptyLevel: 'Belum ada pola di level ini.',
      proNotePatterns: 'Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE sudah terbuka sekarang.',
      proTitle: 'MalPop Pro',
      proSub: 'Buka semua kata, frasa, pola, kartu dialek, kartu anime-vs-nyata, set vibe, kalimat rizz, tempat, dan kartu J-Food PRO.',
      priceMonthly: 'Bulanan',
      priceMonthlySub: 'Batal kapan saja',
      priceYearly: 'Tahunan',
      priceYearlySub: 'Uji coba 7 hari saat rilis · $4,17/bln',
      saveBadge: 'HEMAT 40%',
      priceLifetime: 'Lifetime Peluncuran',
      priceLifetimeSub: 'Harga peluncuran · simpan selamanya',
      perMo: '/bln',
      perYr: '/thn',
      once: 'sekali bayar',
      proCta: 'Pro terbuka saat rilis di Google Play',
      proFine: 'Pratinjau web ini terbuka bebas dijelajahi. Pro terbuka lewat penagihan Google Play saat aplikasi rilis.',
      proNoteGeneric: 'Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa dijelajahi sekarang.',
      proNoteSurvival: 'Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 14 di setiap kategori — sudah terbuka sekarang.',
      proNoteDialects: 'Kartu dialek PRO ({dialP} dari {dial}) terbuka dengan MalPop Pro. {dialS} kartu SAMPLE — 5 per wilayah — sudah terbuka sekarang.',
      proNoteAnime: 'Kartu anime-vs-nyata PRO ({animeP} dari {anime}) terbuka dengan MalPop Pro. {animeS} kartu bertanda SAMPLE sudah terbuka sekarang.',
      proNoteVocab: 'Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE sudah terbuka sekarang.',
      proNoteVibe: 'Set vibe PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di setiap kategori — sudah terbuka sekarang.',
      proNoteRizz: 'Kalimat rizz PRO ({rzP} dari {rz}) terbuka dengan MalPop Pro. {rzS} kalimat SAMPLE — 2 per vibe — sudah terbuka sekarang.',
      qaUnlock: 'Pratinjau QA: buka semuanya di perangkat ini',
      qaLock: 'Pratinjau QA: kunci lagi',
      proUnlockedToast: 'Pratinjau Pro aktif — semua item PRO sudah terbuka.',
      proLockedToast: 'Pratinjau Pro nonaktif — batas SAMPLE kembali berlaku.',
      soonToast: 'Pro terbuka saat rilis — nikmati item SAMPLE dulu sekarang.',
      close: 'Tutup',
      footTerms: 'Ketentuan: pratinjau edukasi. Item SAMPLE terbuka untuk dilihat; item PRO terbuka dengan MalPop Pro. Semua frasa adalah konten orisinal, tidak disalin dari buku pelajaran, anime, atau penerbit mana pun.',
      footPrivacy: 'Kebijakan Privasi',
      footContact: 'Kontak',
      footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'Browser ini tidak mendukung suara — baca romajinya dengan lantang saja.',
      questTitle: '🔥 Misi 3 Menit Harian',
      questAria: 'Misi 3 menit harian',
      questProgress: '{n} / 3 selesai',
      questListen: 'Dengar 3 kali',
      questSave: 'Simpan 1 bookmark',
      questQuiz: 'Selesaikan 1 kuis',
      questDone: 'Misi selesai! 🎉 Kembali lagi besok.',
      tabVocab: '📚 Kosakata ({voc})',
      tabVibe: '🌡️ Vibe ({vb})',
      tabPlaces: '🗾 Tempat ({pl})',
      tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Kosakata — {voc} kata penting',
      vocSub: '20 kategori · {voc} kata yang sering dipakai. Ketuk 🔊 untuk mendengar katanya, lalu frasa contohnya di 1.0x atau 0.8x. ⭐ untuk menyimpan.',
      vocSearch: 'Cari dalam bahasa Jepang, kana, romaji, atau bahasamu…',
      vocAll: 'Semua · {n}',
      vocSaved: '⭐ Tersimpan · {n}',
      vocCount: '{n} kata',
      vocCountOne: '1 kata',
      vocExLabel: 'CONTOH',
      vocEmptySearch: 'Tidak ada kata yang cocok. Coba kata lain.',
      vocEmptySaved: 'Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun untuk menyimpannya di sini.',
      vocEmptyCat: 'Belum ada kata di kategori ini.',
      vibeTitle: 'Penggeser Vibe — {vb} trio kesopanan',
      vibeSub: 'Satu situasi dalam tiga suhu sosial: akrab → sopan → keigo. Geser penggeser dan dengar bedanya.',
      vibeSegAria: 'Bagian vibe',
      vibeSegSlider: '🌡️ Penggeser · {vb}',
      vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situasi',
      vibeCountOne: '1 situasi',
      vibeEmpty: 'Belum ada situasi di kategori ini.',
      vibeLvCasual: 'Lv 1 · Akrab',
      vibeLvPolite: 'Lv 2 · Sopan',
      vibeLvKeigo: 'Lv 3 · Keigo',
      vibeLvCasualSub: 'teman · akrab',
      vibeLvPoliteSub: 'sehari-hari · standar traveling',
      vibeLvKeigoSub: 'formal · bisnis',
      vibeSliderAria: 'Tingkat kesopanan: akrab, sopan, atau keigo',
      rizzTitle: '💘 Merayu & Pujian — {rz} kalimat',
      rizzSub: 'Pujian dan pembuka percakapan yang sopan dan ramah segala usia, dalam 3 vibe: Manis / Akrab · Lembut / Sopan · Gaya J-Drama. Setiap kartu memberi tahu kapan memakainya — dan kapan tidak.',
      rizzAll: 'Semua · {n}',
      rizzSaved: '⭐ Tersimpan · {n}',
      rizzCount: '{n} kalimat',
      rizzCountOne: '1 kalimat',
      rizzTip: 'KAPAN DIPAKAI',
      rizzEmpty: 'Belum ada kalimat di vibe ini.',
      loop3: '🔁 3x',
      loop3Aria: 'Putar 3 kali: 1.0x, 0.8x, 1.0x',
      loopStopAria: 'Hentikan pengulangan',
      gsBtn: 'Cari',
      gsOpenAria: 'Cari semua kata dan frasa',
      gsTitle: 'Cari semuanya',
      gsHint: 'Satu pencarian di Kosakata · Darurat · Pola · Dialek · Anime vs Nyata · Vibe · Rizz · Tempat · J-Food.',
      gsPlaceholder: 'Jepang, romaji, kana, atau bahasamu…',
      gsTip: 'Ketuk 🔊 1.0x / 🐢 0.8x untuk mendengar',
      gsEmpty: 'Ketik kata dalam bahasa Jepang, romaji, kana, atau Indonesia.',
      gsNoResults: 'Tidak ada hasil untuk “{q}”. Coba kata yang lebih pendek.',
      gsCount: '{n} hasil',
      gsCountOne: '1 hasil',
      gsJump: 'Buka di tab →',
      gsTypeVocab: 'Kosakata',
      gsTypeSurvival: 'Darurat',
      gsTypePatterns: 'Pola',
      gsTypeDialects: 'Dialek',
      gsTypeAnime: 'Anime vs Nyata',
      gsTypeVibe: 'Penggeser Vibe',
      gsTypeRizz: 'Rizz',
      gsTypePlaces: 'Tempat',
      gsTypeJfood: 'J-Food',
      gsMore: '+{n} lagi di tab ini — buka salah satu hasil atau perjelas pencarian',
      placesAll: 'Semua · {n}',
      placesCount: '{n} tempat',
      placesCountOne: '1 tempat',
      placesEmpty: 'Belum ada tempat di wilayah ini.',
      placesSummary: 'IKHTISAR',
      placesPhrase: 'FRASA LOKAL',
      placesTransit: 'CARA KE SANA',
      placesBest: 'WAKTU TERBAIK',
      jfoodAll: 'Semua · {n}',
      jfoodCount: '{n} hidangan',
      jfoodCountOne: '1 hidangan',
      jfoodEmpty: 'Belum ada hidangan di kategori ini.',
      jfoodOrder: 'CARA MEMESAN',
      jfoodToppings: 'TOPPING & TAMBAHAN',
      jfoodCheck: 'CEK ALERGEN & PEDAS',
      jfoodTip: 'CARA MAKAN',
      jfoodSpice: 'Pedas',
      jfoodAllergens: 'ALERGEN',
      tabReview: 'Ulasan',
      tabReviewBadge: 'Ulasan ({n})',
      rvTitle: 'Buku Catatan Ulasan — ingat selamanya',
      rvSub: 'Ulasan berjarak pintar (SRS). Yang kamu salah di kuis, atau tambahkan dengan 🔁, akan muncul lagi setelah 1 · 3 · 7 · 14 · 30 hari. Jawaban benar naik tingkat; salah direset ke 1 hari.',
      rvPillDue: 'Jatuh tempo hari ini · {n}',
      rvPillAll: 'Semua catatan · {n}',
      rvPillSoon: 'Akan datang · {n}',
      rvEmpty: 'Belum ada yang diulas. Salah di kuis atau ketuk 🔁 pada kartu mana pun untuk menambahkannya di sini.',
      rvBadgeToday: 'Hari ini · {n} untuk diulas',
      rvBadgeNone: 'Semua sudah beres!',
      rvPromptMeaning: 'Apa artinya ini?',
      rvPromptJp: 'Bahasa Jepang mana yang cocok dengan arti ini?',
      rvCorrect: 'Benar — naik ke kotak {b}!',
      rvWrong: 'Belum tepat — kembali diulas 1 hari lagi.',
      rvNext: 'Berikutnya →',
      rvAgain: 'Ulas lagi',
      rvStart: 'Mulai ulasan',
      rvBox: 'Kotak {b}',
      rvDue: 'Jatuh tempo {d}',
      rvDueToday: 'Jatuh tempo hari ini',
      rvAddAria: 'Tambah ke Buku Catatan Ulasan',
      rvSavedOn: 'Ditambahkan ke Buku Catatan Ulasan 🔁',
      rvSavedOff: 'Dihapus dari Buku Catatan Ulasan',
      rvFreeNote: '10 ulasan sehari di paket dasar · tanpa batas dengan Pro',
      vqTitle: 'Kuis Suhu Vibe — tebak tingkatannya',
      vqSub: 'Baca situasinya, pilih Akrab · Sopan · Keigo dan lihat alasannya. Jawaban salah langsung masuk ke Buku Catatan Ulasan.',
      vqPick: 'Apa suhu kalimat ini?',
      vqPickJp: 'Kalimat mana yang cocok dengan suhu ini?',
      vqCasual: 'Akrab / biasa',
      vqPolite: 'Sopan',
      vqKeigo: 'Keigo (sangat sopan)',
      vqCorrect: 'Benar!',
      vqWrong: 'Bukan yang ini',
      vqNext: 'Soal berikutnya →',
      vqScore: 'Skor {s} / {n}',
      vqAgain: 'Kuis baru',
      vqNote: 'Kenapa?',
      vqListen: 'Dengar',
      vqAutoSrs: 'ditambahkan ke Buku Catatan Ulasan 🔁',
      vibeSegQuiz: '🌡️ Kuis · {vb}',
      placesTitle: '30 Tempat Wajib Dikunjungi di Jepang',
      placesSub: 'Tokyo · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Sehari jalan · Hokuriku · Chubu · Chugoku & Setouchi · Kyushu. Ringkasan (EN · KO · ES · 繁中), frasa lokal yang bisa langsung dipakai, dan tips transportasi.',
      jfoodTitle: 'J-Food 30 — Hidangan wajib coba & cara memesan',
      jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki dan lainnya. Frasa pesan, topping, cek alergen & pedas, dan cara makan dalam 4 bahasa (EN · KO · ES · 繁中).',
      proNotePlaces: 'Tempat PRO ({plP} dari {pl}) terbuka dengan MalPop Pro. {plS} tempat SAMPLE sudah terbuka sekarang.',
      proNoteJfood: 'Hidangan PRO ({jfP} dari {jf}) terbuka dengan MalPop Pro. {jfS} hidangan SAMPLE sudah terbuka sekarang.',
      emgTitle: 'Nomor telepon darurat & perjalanan — ketuk untuk menelepon',
      emgAria: 'Nomor telepon darurat dan perjalanan',
      emgPoliceName: 'Polisi',
      emgPoliceSub: '24 jam · Jepang',
      emgFireName: 'Pemadam Kebakaran / Ambulans',
      emgFireSub: '24 jam · Jepang',
      emgJntoName: 'Hotline wisatawan JNTO',
      emgJntoSub: '24 jam · Inggris · Mandarin · Korea · Jepang',
      emgJntoAlt: 'Dari luar negeri: +81-50-3816-2787',
      emgLostName: 'Pusat barang hilang polisi (Tokyo)',
      emgLostSub: 'Sen–Jum 8:30–17:15',
      emgInfoName: 'Konsultasi polisi untuk warga asing (Tokyo)',
      emgInfoSub: 'Sen–Jum 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Ketuk nomor untuk menelepon. Dari luar negeri atau SIM asing, tambahkan +81 dan hapus 0 di depan (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Wallpaper layar kunci darurat perjalanan (9:16)',
      wlSub: 'PNG 1080×1920 · 28% bagian atas dikosongkan untuk jam di layar kunci.',
      wlChkPeanut: 'Tanpa kacang',
      wlChkPork: 'Tanpa babi',
      wlChkSeafood: 'Alergi seafood',
      wlChkSpicy: 'Tidak pedas',
      wlChkVeg: 'Vegetarian',
      wlAddrLabel: 'Alamat hotel / penginapan (opsional)',
      wlAddrPh: 'Tempel nama atau alamat hotel…',
      wlAddrHint: 'Ditampilkan bersama 「ここへお願いします」 — tolong antar saya ke sini.',
      wlBtn: 'Simpan wallpaper PNG · 1080×1920',
      wlPreviewAria: 'Pratinjau wallpaper',
      wlSavedToast: 'Wallpaper tersimpan — cek folder unduhan.',
      wlHint: 'Nomor darurat selalu disertakan. Centang frasa yang kamu perlukan dan frasa itu muncul dalam bahasa Jepang ukuran besar di layar kunci.',
      wlPhPeanut: 'Tanpa kacang, tolong',
      wlPhPork: 'Saya tidak bisa makan babi',
      wlPhSeafood: 'Saya alergi kerang dan seafood',
      wlPhSpicy: 'Tidak pedas, tolong',
      wlPhVeg: 'Saya vegetarian',
      wlShare: 'Bagikan wallpaper',
      micAria: 'Pencarian suara',
      micListening: 'Mendengarkan…',
      micUnsupported: 'Browser ini tidak mendukung pencarian suara — ketik pencarianmu.',
      micDenied: 'Akses mikrofon diblokir — izinkan mikrofon atau ketik pencarianmu.',
      micError: 'Tidak terdengar jelas — coba lagi atau ketik pencarianmu.',
      micDone: 'Suara diterima — menampilkan hasil.',
      proNoteMic: '🎙️ Pencarian suara adalah fitur MalPop Pro. Buka dengan MalPop Pro saat rilis.',
      proNoteQuiz: 'Soal kuis PRO terbuka dengan MalPop Pro. Babak SAMPLE sudah terbuka sekarang.',
    },
    pt: {
      wpText: 'jp.malpop.com · v2.0',
      langAria: 'Idioma de estudo',
      streakOne: '🔥 Sequência de 1 dia',
      streakMany: '🔥 Sequência de {n} dias',
      heroTitle: 'Fale japonês de verdade,<br>um pop de cada vez.',
      heroSub: '{kana} kana · {voc} vocabulário · {vb} vibe · {rz} rizz · {surv} sobrevivência · {pat} padrões · {dial} dialetos · {anime} anime vs real · {pl} lugares · {jf} J-Food',
      phonTitle: 'Romaji',
      phonSample: 'estilo “sumimasen”',
      tabKana: '🔤 Kana',
      tabPatterns: '🧩 Padrões ({pat})',
      tabSurvival: '🧳 Sobrevivência ({surv})',
      tabDialects: '🐙 Dialetos ({dial})',
      tabAnime: '🎬 Anime vs Real ({anime})',
      tabQuiz: '🎮 Quiz · 5 níveis',
      tabAria: 'Modos',
      kanaTitle: 'Tabela de kana — {kana} caracteres',
      kanaSub: 'Toque em qualquer caractere para ouvir. 46 hiragana básicos + 46 katakana básicos, com uma palavra de exemplo e uma dica de pronúncia.',
      kanaPillAll: 'Tudo · {kana}',
      kanaPillHira: 'Hiragana · {hira}',
      kanaPillKata: 'Katakana · {kata}',
      kanaScriptHira: 'Hiragana',
      kanaScriptKata: 'Katakana',
      kanaSound: 'Som',
      kanaSample: 'Palavra de exemplo',
      kanaTip: 'Dica de pronúncia',
      kanaListen: 'Ouvir',
      kanaSlow: 'Lento 0.8x',
      kanaWord: 'Ouvir palavra',
      kanaFoot: 'Dica: aprenda primeiro as 5 vogais あ い う え お (a·i·u·e·o) — todas as outras linhas são só uma consoante + uma dessas vogais.',
      survTitle: 'Sobrevivência em viagem — {surv} frases',
      survSub: '9 situações reais · {surv} frases. Toque em 🔊 para ouvir, 🐢 para lento e ⭐ para guardar.',
      survAll: 'Todas · {n}',
      survSaved: '⭐ Salvas · {n}',
      survSearch: 'Busque em japonês, romaji ou português…',
      survClear: 'Limpar busca',
      survCount: '{n} frases',
      survCountOne: '1 frase',
      metaHint: '{s} SAMPLE · {p} PRO · toque em 🔊 para ouvir',
      sample: 'SAMPLE',
      pro: 'PRO',
      tipTag: 'DICA',
      noteTag: 'NOTA',
      vibeTag: 'VIBE',
      listen: 'Ouvir 1.0x',
      slow: 'Lento 0.8x',
      survLock: '🔒 Desbloqueie com MalPop Pro',
      survSavedOn: 'Salva na sua lista ⭐',
      survSavedOff: 'Removida das salvas',
      survEmptySearch: 'Nenhuma frase corresponde à sua busca. Tente outra palavra.',
      survEmptySaved: 'Nenhuma frase salva ainda — toque em ⭐ em qualquer frase para guardá-la aqui.',
      survEmptyCat: 'Ainda não há frases nesta categoria.',
      survMore: 'Mostrar mais · restam {n}',
      starAria: 'Salvar frase',
      starAriaOn: 'Remover das salvas',
      catAllDesc: 'Todas as categorias em uma lista — filtre por situação ou busque no seu idioma.',
      catSavedDesc: 'Suas frases ⭐ ficam só neste aparelho (localStorage).',
      dialTitle: 'Dialetos — {dial} comparações',
      dialSub: 'Japonês padrão de Tóquio vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku. Mesmo sentido, vibra totalmente diferente.',
      dialAll: 'Todos · {n}',
      dialTokyo: 'Padrão de Tóquio',
      dialMeaning: 'Significado',
      dialEmpty: 'Ainda não há comparações nesta região.',
      animeTitle: 'Anime vs vida real — {anime} cartas',
      animeSub: 'O que personagens de anime dizem… e o que os japoneses realmente dizem. Só falas originais.',
      animeAnime: 'Anime',
      animeReal: 'Vida real',
      quizTitle: 'Quiz de sobrevivência em 5 níveis',
      quizSub: 'Cinco níveis, oito perguntas cada: Kana → Loja de conveniência → Comida → Dialeto de Kansai → Anime vs Real. Correção na hora e cartão de resultado para compartilhar.',
      quizLvBadge: 'NV {n}',
      quizLv1Name: 'Básico de kana',
      quizLv2Name: 'Loja de conveniência',
      quizLv3Name: 'Ramen e restaurantes',
      quizLv4Name: 'Dialeto de Kansai',
      quizLv5Name: 'Anime vs real',
      quizLv1Desc: '8 perguntas · associe cada kana ao seu som',
      quizLv2Desc: '8 perguntas · encontre a frase certa para a situação',
      quizLv3Desc: '8 perguntas · peça, pergunte e pague como um local',
      quizLv4Desc: '8 perguntas · o que significa essa frase de Osaka?',
      quizLv5Desc: '8 perguntas · o que uma pessoa de verdade diria?',
      quizStart: 'Começar',
      quizBest: 'Melhor {s}/{n}',
      quizNoBest: 'Ainda não jogado',
      quizBack: 'Voltar aos níveis',
      quizQof: '{i} / {n}',
      quizScore: 'Pontos {s}',
      quizPromptKana: 'Que som é este kana?',
      quizPromptMeaning: 'O que esta frase significa?',
      quizPromptPhrase: 'Qual frase você usa aqui?',
      quizPromptKansai: 'O que significa essa frase de Osaka?',
      quizPromptAnime: 'O que um japonês de verdade diria?',
      quizCorrect: 'Acertou! 🎉',
      quizWrong: 'Quase — a resposta certa está destacada.',
      quizNext: 'Próxima →',
      quizSeeResult: 'Ver resultado →',
      quizResultTitle: 'Nível concluído!',
      quizResultScore: '{s} / {n} acertos',
      quizResultPerfect: 'Perfeito! Você fala como um local.',
      quizResultGreat: 'Excelente — você manda muito bem no japonês.',
      quizResultGood: 'Muito bem — revise as cartas SAMPLE e tente de novo.',
      quizResultTry: 'Bom começo — explore a aba e volte mais forte.',
      quizShare: 'Compartilhar resultado',
      quizShareCopied: 'Copiado para a área de transferência!',
      quizPlayAgain: 'Jogar de novo',
      quizNextLevel: 'Próximo nível →',
      quizAllLevels: '← Todos os níveis',
      quizShareTitle: 'MalPop Japanese — Quiz de sobrevivência',
      quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Pontuação perfeita',
      quizRankGreat: 'Quase perfeito',
      quizRankGood: 'Pronto para viajar',
      quizRankLow: 'Explorador iniciante',
      patTitle: 'Padrões essenciais — {pat} padrões',
      patSub: 'Iniciante · Viagem e dia a dia · Educado e natural. Encaixe uma palavra no espaço e fale.',
      patCount: '{n} padrões',
      patSearch: 'Busque padrões, romaji ou exemplos…',
      patSlot: 'ESPAÇO',
      patEx: 'EXEMPLOS',
      patAllDesc: 'Todos os níveis em uma lista — filtre por nível ou busque o padrão, romaji, exemplos ou o seu idioma.',
      patEmptySearch: 'Nenhum padrão corresponde à sua busca. Tente outra palavra.',
      patEmptyLevel: 'Ainda não há padrões neste nível.',
      proNotePatterns: 'Os padrões PRO ({patP} de {pat}) desbloqueiam com MalPop Pro. {patS} padrões SAMPLE já estão abertos.',
      proTitle: 'MalPop Pro',
      proSub: 'Desbloqueie cada palavra, frase, padrão, carta de dialeto, carta anime-vs-real, conjunto de vibe, fala de rizz, lugar e carta J-Food PRO.',
      priceMonthly: 'Mensal',
      priceMonthlySub: 'Cancele quando quiser',
      priceYearly: 'Anual',
      priceYearlySub: 'Teste de 7 dias no lançamento · US$ 4,17/mês',
      saveBadge: 'ECONOMIZE 40%',
      priceLifetime: 'Vitalício de lançamento',
      priceLifetimeSub: 'Preço de lançamento · para sempre',
      perMo: '/mês',
      perYr: '/ano',
      once: 'pagamento único',
      proCta: 'O Pro abre no lançamento na Google Play',
      proFine: 'Esta prévia web está aberta para explorar. O Pro desbloqueia com a cobrança do Google Play quando o app for lançado.',
      proNoteGeneric: 'Os itens PRO desbloqueiam com MalPop Pro no lançamento. Tudo marcado como SAMPLE é seu para explorar agora.',
      proNoteSurvival: 'As frases PRO ({survP} de {surv}) desbloqueiam com MalPop Pro. {survS} frases SAMPLE — 14 por categoria — já estão abertas.',
      proNoteDialects: 'As cartas de dialeto PRO ({dialP} de {dial}) desbloqueiam com MalPop Pro. {dialS} cartas SAMPLE — 5 por região — já estão abertas.',
      proNoteAnime: 'As cartas anime-vs-real PRO ({animeP} de {anime}) desbloqueiam com MalPop Pro. As {animeS} cartas marcadas como SAMPLE já estão abertas.',
      proNoteVocab: 'As palavras PRO ({vocP} de {voc}) desbloqueiam com MalPop Pro. {vocS} palavras SAMPLE já estão abertas.',
      proNoteVibe: 'Os conjuntos PRO ({vbP} de {vb}) desbloqueiam com MalPop Pro. {vbS} SAMPLE — o primeiro de cada categoria — já estão abertos.',
      proNoteRizz: 'As falas de rizz PRO ({rzP} de {rz}) desbloqueiam com MalPop Pro. {rzS} SAMPLE — 2 por vibe — já estão abertas.',
      qaUnlock: 'Prévia de QA: desbloquear tudo neste aparelho',
      qaLock: 'Prévia de QA: bloquear de novo',
      proUnlockedToast: 'Prévia do Pro ativada — todo item PRO está desbloqueado.',
      proLockedToast: 'Prévia do Pro desativada — limites SAMPLE restaurados.',
      soonToast: 'O Pro abre no lançamento — por enquanto, aproveite os itens SAMPLE.',
      close: 'Fechar',
      footTerms: 'Termos: prévia educacional. Itens SAMPLE são livres para explorar; itens PRO desbloqueiam com MalPop Pro. Todas as frases são conteúdo original, não copiado de livros didáticos, animes ou editoras.',
      footPrivacy: 'Política de Privacidade',
      footContact: 'Contato',
      footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.0',
      ttsUnsupported: 'A voz não está disponível neste navegador — leia o romaji em voz alta.',
      questTitle: '🔥 Missão diária de 3 min',
      questAria: 'Missão diária de 3 minutos',
      questProgress: '{n} / 3 feitas',
      questListen: 'Ouvir 3 vezes',
      questSave: 'Salvar 1 favorito',
      questQuiz: 'Concluir 1 quiz',
      questDone: 'Missão concluída! 🎉 Volte amanhã.',
      tabVocab: '📚 Vocabulário ({voc})',
      tabVibe: '🌡️ Vibe ({vb})',
      tabPlaces: '🗾 Lugares ({pl})',
      tabJfood: '🍜 J-Food ({jf})',
      vocTitle: 'Vocabulário — {voc} palavras essenciais',
      vocSub: '20 categorias · {voc} palavras frequentes. Toque em 🔊 para ouvir a palavra e depois a frase de exemplo em 1.0x ou 0.8x. ⭐ guarda para depois.',
      vocSearch: 'Busque em japonês, kana, romaji ou no seu idioma…',
      vocAll: 'Todas · {n}',
      vocSaved: '⭐ Salvas · {n}',
      vocCount: '{n} palavras',
      vocCountOne: '1 palavra',
      vocExLabel: 'EXEMPLO',
      vocEmptySearch: 'Nenhuma palavra corresponde à sua busca. Tente outra.',
      vocEmptySaved: 'Nenhuma palavra salva ainda — toque em ⭐ em qualquer palavra para guardá-la aqui.',
      vocEmptyCat: 'Ainda não há palavras nesta categoria.',
      vibeTitle: 'Controle de Vibe — {vb} trios de cortesia',
      vibeSub: 'Uma situação em três temperaturas sociais: informal → educado → keigo. Arraste o controle e ouça a diferença.',
      vibeSegAria: 'Seção de vibe',
      vibeSegSlider: '🌡️ Controle · {vb}',
      vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situações',
      vibeCountOne: '1 situação',
      vibeEmpty: 'Ainda não há situações nesta categoria.',
      vibeLvCasual: 'Nv 1 · Informal',
      vibeLvPolite: 'Nv 2 · Educado',
      vibeLvKeigo: 'Nv 3 · Keigo',
      vibeLvCasualSub: 'amigos · informal',
      vibeLvPoliteSub: 'dia a dia · padrão de viagem',
      vibeLvKeigoSub: 'formal · negócios',
      vibeSliderAria: 'Nível de cortesia: informal, educado ou keigo',
      rizzTitle: '💘 Paquera e elogios — {rz} falas',
      rizzSub: 'Elogios e aberturas espirituosas, de bom gosto e para todas as idades, em 3 vibes: Fofo / Informal · Suave / Educado · Estilo dorama. Cada carta diz quando usar — e quando não usar.',
      rizzAll: 'Todas · {n}',
      rizzSaved: '⭐ Salvas · {n}',
      rizzCount: '{n} falas',
      rizzCountOne: '1 fala',
      rizzTip: 'QUANDO USAR',
      rizzEmpty: 'Ainda não há falas nesta vibe.',
      loop3: '🔁 3x',
      loop3Aria: 'Tocar 3 vezes: 1.0x, 0.8x, 1.0x',
      loopStopAria: 'Parar repetição',
      gsBtn: 'Buscar',
      gsOpenAria: 'Buscar todas as palavras e frases',
      gsTitle: 'Buscar tudo',
      gsHint: 'Uma busca em Vocabulário · Sobrevivência · Padrões · Dialetos · Anime vs Real · Vibe · Rizz · Lugares · J-Food.',
      gsPlaceholder: 'Japonês, romaji, kana ou o seu idioma…',
      gsTip: 'Toque em 🔊 1.0x / 🐢 0.8x para ouvir',
      gsEmpty: 'Digite uma palavra em japonês, romaji, kana ou português.',
      gsNoResults: 'Nenhum resultado para “{q}”. Tente uma palavra mais curta.',
      gsCount: '{n} resultados',
      gsCountOne: '1 resultado',
      gsJump: 'Abrir na aba →',
      gsTypeVocab: 'Vocabulário',
      gsTypeSurvival: 'Sobrevivência',
      gsTypePatterns: 'Padrões',
      gsTypeDialects: 'Dialetos',
      gsTypeAnime: 'Anime vs Real',
      gsTypeVibe: 'Controle de Vibe',
      gsTypeRizz: 'Rizz',
      gsTypePlaces: 'Lugares',
      gsTypeJfood: 'J-Food',
      gsMore: '+{n} mais nesta aba — abra um resultado ou refine a busca',
      placesAll: 'Todos · {n}',
      placesCount: '{n} lugares',
      placesCountOne: '1 lugar',
      placesEmpty: 'Ainda não há lugares nesta região.',
      placesSummary: 'VISÃO GERAL',
      placesPhrase: 'FRASE LOCAL',
      placesTransit: 'COMO CHEGAR',
      placesBest: 'MELHOR ÉPOCA',
      jfoodAll: 'Todos · {n}',
      jfoodCount: '{n} pratos',
      jfoodCountOne: '1 prato',
      jfoodEmpty: 'Ainda não há pratos nesta categoria.',
      jfoodOrder: 'COMO PEDIR',
      jfoodToppings: 'TOPPINGS E EXTRAS',
      jfoodCheck: 'ALERGÊNICOS E PICÂNCIA',
      jfoodTip: 'COMO COMER',
      jfoodSpice: 'Picância',
      jfoodAllergens: 'ALERGÊNICOS',
      tabReview: 'Revisão',
      tabReviewBadge: 'Revisão ({n})',
      rvTitle: 'Caderno de revisão — lembre para sempre',
      rvSub: 'Revisão espaçada inteligente (SRS). O que você erra em um quiz, ou adiciona com 🔁, volta depois de 1 · 3 · 7 · 14 · 30 dias. Acertos sobem de nível; um erro volta para 1 dia.',
      rvPillDue: 'Para hoje · {n}',
      rvPillAll: 'Todas as notas · {n}',
      rvPillSoon: 'Em breve · {n}',
      rvEmpty: 'Nada para revisar ainda. Erre uma pergunta do quiz ou toque em 🔁 em qualquer carta para adicionar aqui.',
      rvBadgeToday: 'Hoje · {n} para revisar',
      rvBadgeNone: 'Tudo em dia!',
      rvPromptMeaning: 'O que isso significa?',
      rvPromptJp: 'Qual japonês corresponde a este significado?',
      rvCorrect: 'Acertou — subiu para a caixa {b}!',
      rvWrong: 'Quase — volta para revisão em 1 dia.',
      rvNext: 'Próxima →',
      rvAgain: 'Revisar de novo',
      rvStart: 'Começar revisão',
      rvBox: 'Caixa {b}',
      rvDue: 'Para {d}',
      rvDueToday: 'Para hoje',
      rvAddAria: 'Adicionar ao Caderno de revisão',
      rvSavedOn: 'Adicionado ao Caderno de revisão 🔁',
      rvSavedOff: 'Removido do Caderno de revisão',
      rvFreeNote: '10 revisões por dia no plano básico · ilimitado com Pro',
      vqTitle: 'Quiz de temperatura da vibe — adivinhe o tom',
      vqSub: 'Leia a cena, escolha Informal · Educado · Keigo e veja por quê. Respostas erradas vão direto para o seu Caderno de revisão.',
      vqPick: 'Qual é a temperatura desta frase?',
      vqPickJp: 'Qual frase combina com esta temperatura?',
      vqCasual: 'Informal / simples',
      vqPolite: 'Educado',
      vqKeigo: 'Keigo (bem educado)',
      vqCorrect: 'Acertou!',
      vqWrong: 'Não é esta',
      vqNext: 'Próxima pergunta →',
      vqScore: 'Pontos {s} / {n}',
      vqAgain: 'Novo quiz',
      vqNote: 'Por quê?',
      vqListen: 'Ouvir',
      vqAutoSrs: 'adicionado ao Caderno de revisão 🔁',
      vibeSegQuiz: '🌡️ Quiz · {vb}',
      placesTitle: '30 lugares imperdíveis do Japão',
      placesSub: 'Tóquio · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Bate-voltas · Hokuriku · Chubu · Chugoku e Setouchi · Kyushu. Resumo (EN · KO · ES · 繁中), uma frase local que você pode usar de verdade e dicas de transporte.',
      jfoodTitle: 'J-Food 30 — Pratos imperdíveis e como pedir',
      jfoodSub: 'Ramen · Sushi · Oyako-don · Monjayaki · Motsunabe · Dorayaki e mais. Frase para pedir, toppings, checagem de alergênicos/picância e dicas de como comer em 4 idiomas (EN · KO · ES · 繁中).',
      proNotePlaces: 'Os lugares PRO ({plP} de {pl}) desbloqueiam com MalPop Pro. {plS} lugares SAMPLE já estão abertos.',
      proNoteJfood: 'Os pratos PRO ({jfP} de {jf}) desbloqueiam com MalPop Pro. {jfS} pratos SAMPLE já estão abertos.',
      emgTitle: 'Telefones de emergência e viagem — toque para ligar',
      emgAria: 'Telefones de emergência e de viagem',
      emgPoliceName: 'Polícia',
      emgPoliceSub: '24 horas · Japão',
      emgFireName: 'Bombeiros / Ambulância',
      emgFireSub: '24 horas · Japão',
      emgJntoName: 'Central de ajuda ao visitante JNTO',
      emgJntoSub: '24 h · inglês · chinês · coreano · japonês',
      emgJntoAlt: 'Do exterior: +81-50-3816-2787',
      emgLostName: 'Achados e perdidos da polícia (Tóquio)',
      emgLostSub: 'seg–sex 8:30–17:15',
      emgInfoName: 'Consultoria policial para estrangeiros (Tóquio)',
      emgInfoSub: 'seg–sex 8:30–17:15 · EN·ZH·KO·VI·TL·ES·TH·FA·UR',
      emgNote: 'Toque em um número para ligar. Do exterior ou com chip estrangeiro, disque +81 e tire o 0 inicial (050-3816-2787 → +81-50-3816-2787).',
      wlTitle: '📱 Papel de parede de emergência para viagem (9:16)',
      wlSub: 'PNG 1080×1920 · os 28% superiores ficam livres para o relógio da tela de bloqueio.',
      wlChkPeanut: 'Sem amendoim',
      wlChkPork: 'Sem carne de porco',
      wlChkSeafood: 'Alergia a frutos do mar',
      wlChkSpicy: 'Não picante',
      wlChkVeg: 'Vegetariano',
      wlAddrLabel: 'Endereço do hotel / hospedagem (opcional)',
      wlAddrPh: 'Cole o nome ou o endereço do hotel…',
      wlAddrHint: 'Aparece junto com 「ここへお願いします」 — por favor, leve-me até aqui.',
      wlBtn: 'Salvar papel de parede PNG · 1080×1920',
      wlPreviewAria: 'Prévia do papel de parede',
      wlSavedToast: 'Papel de parede salvo — confira seus downloads.',
      wlHint: 'Os números de emergência entram sempre. Marque as frases que precisar e elas aparecem em japonês bem grande na tela de bloqueio.',
      wlPhPeanut: 'Sem amendoim, por favor',
      wlPhPork: 'Não como carne de porco',
      wlPhSeafood: 'Tenho alergia a crustáceos e frutos do mar',
      wlPhSpicy: 'Não picante, por favor',
      wlPhVeg: 'Sou vegetariano',
      wlShare: 'Compartilhar papel de parede',
      micAria: 'Busca por voz',
      micListening: 'Ouvindo…',
      micUnsupported: 'Este navegador não oferece busca por voz — digite sua busca.',
      micDenied: 'O acesso ao microfone foi bloqueado — permita o microfone ou digite sua busca.',
      micError: 'Não entendi — tente de novo ou digite sua busca.',
      micDone: 'Voz captada — mostrando resultados.',
      proNoteMic: '🎙️ A busca por voz é um recurso do MalPop Pro. Desbloqueie com o MalPop Pro no lançamento.',
      proNoteQuiz: 'As perguntas PRO do quiz desbloqueiam com MalPop Pro. As rodadas SAMPLE já estão abertas.',
    }
  };

  /* ═══════════════ v2.0 i18n — 💼 Business 140 · 😂 Humor 300 · 🔄 Natural 200 · 🔍 search labels (10 UI languages) ═══════════════ */
  var I18N_V2 = {"en":{"tabBusiness":"💼 Business (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Literal→Natural (200)","srcBusiness":"Business","srcHumor":"Humor","srcLiteral":"Natural","bizHeroKicker":"💼 BUSINESS JAPANESE · 140 LINES","bizHeroTitle":"Business Japanese that sounds right at work","bizHeroSub":"140 workplace lines — emails & messengers, meetings & reports, schedules & refusals, negotiation & requests, titles & honorifics.","bizHeroStats":"140 lines · 5 categories · 20 sample lines","bizCountTpl":"{n} lines","bizMetaHint":"20 sample lines open to try · 120 more with Pro","bizMetaPro":"All 140 lines unlocked with Pro","bizDataNote":"Usage tips are shown in English.","bizProNoteT":"Unlock the other 120 lines with Pro","bizProNoteS":"20 sample lines are open to try — 120 more across 5 workplace categories.","bizLockAria":"Unlock this line and 119 more with MalPop Pro","bizTipTag":"💡 How to use it","bizEmpty":"No lines match that filter.","bizCat_email":"Email & Messenger","bizCat_meeting":"Meetings & Reports","bizCat_schedule":"Schedules & Refusals","bizCat_negotiation":"Negotiation & Requests","bizCat_titles":"Titles & Honorifics","humHeroKicker":"😂 HUMOR & HIDDEN MEANING · 300 LINES","humHeroTitle":"What Japanese people really mean","humHeroSub":"300 lines of kuuki, irony, banter and soft refusals — the surface meaning and the real one, side by side.","humHeroStats":"300 lines · 6 categories · 30 sample lines","humCountTpl":"{n} lines","humMetaHint":"30 sample lines open to try · 270 more with Pro","humMetaPro":"All 300 lines unlocked with Pro","humDataNote":"Surface meanings, hidden meanings and kuuki points are shown in English.","humProNoteT":"Unlock the other 270 lines with Pro","humProNoteS":"30 sample lines are open to try — 270 more across 6 categories.","humLockAria":"Unlock this line and 269 more with MalPop Pro","humSurfaceTag":"👀 Surface meaning","humRealTag":"💡 What they really mean","humNunchiTag":"👃 Kuuki point","humEmpty":"No lines match that filter.","humCat_softno":"Soft refusal","humCat_irony":"Irony","humCat_banter":"Banter & teasing","humCat_kuuki":"Kuuki · honne & tatemae","humCat_idiom":"Idioms","humCat_social":"Social life","litHeroKicker":"🔄 LITERAL vs NATURAL · 200 PAIRS","litHeroTitle":"Don't translate word for word","litHeroSub":"200 pairs — the awkward literal Japanese and the natural Japanese, with one line on why.","litHeroStats":"200 pairs · 5 categories · 20 sample pairs","litCountTpl":"{n} pairs","litMetaHint":"20 sample pairs open to try · 180 more with Pro","litMetaPro":"All 200 pairs unlocked with Pro","litDataNote":"Explanations are shown in English.","litProNoteT":"Unlock the other 180 pairs with Pro","litProNoteS":"20 sample pairs are open to try — 180 more across 5 categories.","litLockAria":"Unlock this pair and 179 more with MalPop Pro","litWrongTag":"❌ Literal (sounds off)","litRightTag":"✅ Natural Japanese","litWhyTag":"💡 Why","litEmpty":"No pairs match that filter.","litCat_grammar":"Particles & Grammar","litCat_honorific":"Honorifics","litCat_wordorder":"Word Order & Omission","litCat_vocab":"Word Choice","litCat_idiom":"Natural Phrasing","gsHintV2":"One search across Vocab · Survival · Patterns (3,000) · Business · Humor · Natural · Dialects · Anime vs Real · Vibe · Rizz."},"ko":{"tabBusiness":"💼 비즈니스 (140)","tabHumor":"😂 유머 (300)","tabLiteral":"🔄 직역→자연 (200)","srcBusiness":"비즈니스","srcHumor":"유머","srcLiteral":"직역→자연","bizHeroKicker":"💼 비즈니스 일본어 · 140라인","bizHeroTitle":"직장에 딱 맞는 비즈니스 일본어","bizHeroSub":"140개 직장 라인 — 이메일 및 메신저, 회의 및 보고서, 일정 및 거부, 협상 및 요청, 직위 및 명예.","bizHeroStats":"140개 라인 · 5개 카테고리 · 20개 샘플 라인","bizCountTpl":"{n} 라인","bizMetaHint":"시험해 볼 수 있는 20개 샘플 라인 · Pro의 경우 120개 이상","bizMetaPro":"Pro로 140개 라인 모두 잠금 해제","bizDataNote":"사용 팁은 영어로 표시됩니다.","bizProNoteT":"Pro로 나머지 120개 라인 잠금 해제","bizProNoteS":"20개의 샘플 라인이 열려 있으며 5개 작업장 카테고리에 걸쳐 120개가 더 있습니다.","bizLockAria":"MalPop Pro로 이 라인과 119개 이상의 라인을 잠금 해제하세요","bizTipTag":"💡 사용 방법","bizEmpty":"해당 필터와 일치하는 라인이 없습니다.","bizCat_email":"이메일 및 메신저","bizCat_meeting":"회의 및 보고서","bizCat_schedule":"일정 및 거부","bizCat_negotiation":"협상 및 요청","bizCat_titles":"직함 및 명예","humHeroKicker":"😂 유머와 숨겨진 의미 · 300줄","humHeroTitle":"일본 사람들이 실제로 의미하는 바는 무엇입니까?","humHeroSub":"300줄의 쿠우키, 아이러니, 농담, 부드러운 거절 — 표면적인 의미와 실제적인 의미가 나란히 있습니다.","humHeroStats":"300개 라인 · 6개 카테고리 · 30개 샘플 라인","humCountTpl":"{n} 라인","humMetaHint":"시험해 볼 수 있는 30개 샘플 라인 · Pro의 경우 270개 이상","humMetaPro":"Pro로 300개 라인 모두 잠금 해제","humDataNote":"표면적인 의미, 숨겨진 의미, 쿠우키 포인트가 영어로 표시됩니다.","humProNoteT":"Pro로 나머지 270개 라인 잠금 해제","humProNoteS":"30개의 샘플 라인이 열려 있으며, 6개 카테고리에 걸쳐 270개가 더 있습니다.","humLockAria":"MalPop Pro로 이 라인과 269개 이상의 라인을 잠금 해제하세요","humSurfaceTag":"🙌 표면적 의미","humRealTag":"💡 실제로 의미하는 것","humNunchiTag":"👃 쿠우키 포인트","humEmpty":"해당 필터와 일치하는 라인이 없습니다.","humCat_softno":"부드러운 거절","humCat_irony":"아이러니","humCat_banter":"농담과 놀림","humCat_kuuki":"쿠우키 · 혼네 & 다테마에","humCat_idiom":"숙어","humCat_social":"사회생활","litHeroKicker":"🔄 LITERAL 대 NATURAL · 200쌍","litHeroTitle":"단어 그대로 번역하지 마세요","litHeroSub":"200쌍 — 어색한 문자 그대로의 일본어와 자연스러운 일본어, 그 이유를 한 줄로 설명합니다.","litHeroStats":"200개 쌍 · 5개 범주 · 20개 샘플 쌍","litCountTpl":"{n} 쌍","litMetaHint":"시험해 볼 수 있는 20개 샘플 쌍 · Pro의 경우 180개 이상","litMetaPro":"Pro로 200쌍 모두 잠금 해제","litDataNote":"설명은 영어로 표시됩니다.","litProNoteT":"Pro로 나머지 180쌍 잠금 해제","litProNoteS":"20개의 샘플 쌍이 열려 있으며, 5개 카테고리에 걸쳐 180개가 더 있습니다.","litLockAria":"MalPop Pro로 이 쌍과 179개 이상의 쌍을 잠금 해제하세요","litWrongTag":"❌ 리터럴(소리가 나지 않음)","litRightTag":"✅ 자연스러운 일본어","litWhyTag":"💡 왜","litEmpty":"해당 필터와 일치하는 쌍이 없습니다.","litCat_grammar":"입자 및 문법","litCat_honorific":"명예","litCat_wordorder":"어순 및 생략","litCat_vocab":"단어 선택","litCat_idiom":"자연스러운 표현","gsHintV2":"어휘 · 생존 · 패턴(3,000) · 비즈니스 · 유머 · 자연 · 방언 · 애니메이션 대 실제 · 바이브 · Rizz에 대한 단일 검색."},"zh":{"tabBusiness":"💼 商務 (140)","tabHumor":"😂 幽默 (300)","tabLiteral":"🔄 直译→自然 (200)","srcBusiness":"商務","srcHumor":"幽默","srcLiteral":"道地日語","bizHeroKicker":"💼 商務日語 · 140句","bizHeroTitle":"在職場說得自然的商務日語","bizHeroSub":"郵件與訊息、會議與報告、行程與婉拒、協商與請求、職稱與敬語，共140句。","bizHeroStats":"140句 · 5類 · 20句試看","bizCountTpl":"{n} 句","bizMetaHint":"20句可試看 · 其餘120句以 Pro 解鎖","bizMetaPro":"Pro 已解鎖全部 140 句","bizDataNote":"用法提示以英文顯示。","bizProNoteT":"以 Pro 解鎖其餘 120 句","bizProNoteS":"20句試看已開放 — 其餘120句橫跨 5 個職場分類。","bizLockAria":"以 MalPop Pro 解鎖這句與其餘 119 句","bizTipTag":"💡 用法","bizEmpty":"沒有符合篩選的句子。","bizCat_email":"郵件與訊息","bizCat_meeting":"會議與報告","bizCat_schedule":"行程與婉拒","bizCat_negotiation":"協商與請求","bizCat_titles":"職稱與敬語","humHeroKicker":"😂 幽默與潛台詞 · 300句","humHeroTitle":"日本人真正想說的意思","humHeroSub":"讀空氣、反話、玩笑、婉拒，共300句 — 表面意思與真正含義並排看。","humHeroStats":"300句 · 6類 · 30句試看","humCountTpl":"{n} 句","humMetaHint":"30句可試看 · 其餘270句以 Pro 解鎖","humMetaPro":"Pro 已解鎖全部 300 句","humDataNote":"表面意思、真正含義與讀空氣要點以英文顯示。","humProNoteT":"以 Pro 解鎖其餘 270 句","humProNoteS":"30句試看已開放 — 其餘270句橫跨 6 個分類。","humLockAria":"以 MalPop Pro 解鎖這句與其餘 269 句","humSurfaceTag":"👀 表面意思","humRealTag":"💡 真正含義","humNunchiTag":"👃 讀空氣要點","humEmpty":"沒有符合篩選的句子。","humCat_softno":"婉拒","humCat_irony":"反話・諷刺","humCat_banter":"玩笑・嘴砲","humCat_kuuki":"Kuuki · 真心話與場面話","humCat_idiom":"慣用語・俗諺","humCat_social":"聚會・社交","litHeroKicker":"🔄 直譯 vs 道地日語 · 200組","litHeroTitle":"逐字翻譯，聽起來就是怪","litHeroSub":"200組不自然的直譯日語與道地日語 — 每組附一行原因說明。","litHeroStats":"200組 · 5類 · 20組試看","litCountTpl":"{n} 組","litMetaHint":"20組可試看 · 其餘180組以 Pro 解鎖","litMetaPro":"Pro 已解鎖全部 200 組","litDataNote":"解說以英文顯示。","litProNoteT":"以 Pro 解鎖其餘 180 組","litProNoteS":"20組試看已開放 — 其餘180組橫跨 5 個分類。","litLockAria":"以 MalPop Pro 解鎖這組與其餘 179 組","litWrongTag":"❌ 直譯（不自然）","litRightTag":"✅ 道地日語","litWhyTag":"💡 原因","litEmpty":"沒有符合篩選的組別。","litCat_grammar":"助詞與文法","litCat_honorific":"敬語與尊稱","litCat_wordorder":"語序與省略","litCat_vocab":"用詞選擇","litCat_idiom":"自然說法","gsHintV2":"一次搜尋詞彙·生存·模式（3,000）·商業·幽默·自然·方言·動漫與現實·氛圍·Rizz。"},"es":{"tabBusiness":"💼 Negocios (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Literal→Natural (200)","srcBusiness":"Negocios","srcHumor":"Humor","srcLiteral":"Natural","bizHeroKicker":"💼 JAPONÉS DE NEGOCIOS · 140 FRASES","bizHeroTitle":"Japonés de trabajo que suena natural","bizHeroSub":"140 frases de oficina: correos y mensajería, reuniones e informes, agendas y negativas, negociación y peticiones, cargos y tratamientos.","bizHeroStats":"140 frases · 5 categorías · 20 de muestra","bizCountTpl":"{n} frases","bizMetaHint":"20 frases de muestra abiertas para probar · 120 más con Pro","bizMetaPro":"Las 140 frases desbloqueadas con Pro","bizDataNote":"Los consejos de uso se muestran en inglés.","bizProNoteT":"Desbloquea las otras 120 frases con Pro","bizProNoteS":"20 frases de muestra abiertas para probar — 120 más en 5 categorías de oficina.","bizLockAria":"Desbloquea esta frase y 119 más con MalPop Pro","bizTipTag":"💡 Cómo usarla","bizEmpty":"Ninguna frase coincide con ese filtro.","bizCat_email":"Correo y mensajería","bizCat_meeting":"Reuniones e informes","bizCat_schedule":"Agendas y negativas","bizCat_negotiation":"Negociación y peticiones","bizCat_titles":"Cargos y tratamientos","humHeroKicker":"😂 HUMOR Y SIGNIFICADO OCULTO · 300 FRASES","humHeroTitle":"Lo que los japoneses realmente quieren decir","humHeroSub":"300 frases de kuuki, ironía, bromas y negativas suaves: el significado superficial y el real, lado a lado.","humHeroStats":"300 frases · 6 categorías · 30 de muestra","humCountTpl":"{n} frases","humMetaHint":"30 frases de muestra abiertas para probar · 270 más con Pro","humMetaPro":"Las 300 frases desbloqueadas con Pro","humDataNote":"Los significados superficiales, el real y las notas de kuuki se muestran en inglés.","humProNoteT":"Desbloquea las otras 270 frases con Pro","humProNoteS":"30 frases de muestra abiertas para probar — 270 más en 6 categorías.","humLockAria":"Desbloquea esta frase y 269 más con MalPop Pro","humSurfaceTag":"👀 Significado superficial","humRealTag":"💡 Lo que realmente dicen","humNunchiTag":"👃 Punto de kuuki","humEmpty":"Ninguna frase coincide con ese filtro.","humCat_softno":"Negativa suave","humCat_irony":"Ironía","humCat_banter":"Bromas y chistes","humCat_kuuki":"Kuuki · honne y tatemae","humCat_idiom":"Modismos","humCat_social":"Vida social","litHeroKicker":"🔄 LITERAL vs NATURAL · 200 PARES","litHeroTitle":"No traduzcas palabra por palabra","litHeroSub":"200 pares: el japonés literal que suena raro y el japonés natural, con una línea de por qué.","litHeroStats":"200 pares · 5 categorías · 20 de muestra","litCountTpl":"{n} pares","litMetaHint":"20 pares de muestra abiertos para probar · 180 más con Pro","litMetaPro":"Los 200 pares desbloqueados con Pro","litDataNote":"Las explicaciones se muestran en inglés.","litProNoteT":"Desbloquea los otros 180 pares con Pro","litProNoteS":"20 pares de muestra abiertos para probar — 180 más en 5 categorías.","litLockAria":"Desbloquea este par y 179 más con MalPop Pro","litWrongTag":"❌ Literal (suena raro)","litRightTag":"✅ Japonés natural","litWhyTag":"💡 Por qué","litEmpty":"Ningún par coincide con ese filtro.","litCat_grammar":"Partículas y gramática","litCat_honorific":"Honoríficos","litCat_wordorder":"Orden y omisión","litCat_vocab":"Elección de palabra","litCat_idiom":"Expresión natural","gsHintV2":"Una búsqueda en Vocab · Supervivencia · Patrones (3000) · Negocios · Humor · Natural · Dialectos · Anime vs Real · Vibra · Rizz."},"vi":{"tabBusiness":"💼 Công sở (140)","tabHumor":"😂 Hài hước (300)","tabLiteral":"🔄 Dịch thô→Tự nhiên (200)","srcBusiness":"Công sở","srcHumor":"Hài hước","srcLiteral":"Tự nhiên","bizHeroKicker":"💼 TIẾNG NHẬT CÔNG SỞ · 140 CÂU","bizHeroTitle":"Tiếng Nhật công sở nghe tự nhiên nơi làm việc","bizHeroSub":"140 câu công sở — email & tin nhắn, họp & báo cáo, lịch & từ chối, đàm phán & nhờ vả, chức danh & kính ngữ.","bizHeroStats":"140 câu · 5 nhóm · 20 câu xem thử","bizCountTpl":"{n} câu","bizMetaHint":"20 câu xem thử · 120 câu nữa với Pro","bizMetaPro":"Đã mở khóa cả 140 câu với Pro","bizDataNote":"Mẹo sử dụng được hiển thị bằng tiếng Anh.","bizProNoteT":"Mở khóa 120 câu còn lại với Pro","bizProNoteS":"20 câu xem thử đang mở — 120 câu nữa thuộc 5 nhóm công sở.","bizLockAria":"Mở khóa câu này và 119 câu nữa với MalPop Pro","bizTipTag":"💡 Cách dùng","bizEmpty":"Không có câu nào khớp bộ lọc đó.","bizCat_email":"Email & Tin nhắn","bizCat_meeting":"Họp & Báo cáo","bizCat_schedule":"Lịch & Từ chối","bizCat_negotiation":"Đàm phán & Nhờ vả","bizCat_titles":"Chức danh & Kính ngữ","humHeroKicker":"😂 HÀI HƯỚC & ẨN Ý · 300 CÂU","humHeroTitle":"Người Nhật thực sự muốn nói gì","humHeroSub":"300 câu về kuuki, nói ngược, đùa giỡn và từ chối khéo — nghĩa bề mặt và nghĩa thật đặt cạnh nhau.","humHeroStats":"300 câu · 6 nhóm · 30 câu xem thử","humCountTpl":"{n} câu","humMetaHint":"30 câu xem thử · 270 câu nữa với Pro","humMetaPro":"Đã mở khóa cả 300 câu với Pro","humDataNote":"Nghĩa bề mặt, nghĩa thật và điểm kuuki được hiển thị bằng tiếng Anh.","humProNoteT":"Mở khóa 270 câu còn lại với Pro","humProNoteS":"30 câu xem thử đang mở — 270 câu nữa thuộc 6 nhóm.","humLockAria":"Mở khóa câu này và 269 câu nữa với MalPop Pro","humSurfaceTag":"👀 Nghĩa bề mặt","humRealTag":"💡 Ý thật sự","humNunchiTag":"👃 Điểm kuuki","humEmpty":"Không có câu nào khớp bộ lọc đó.","humCat_softno":"Từ chối khéo","humCat_irony":"Nói ngược","humCat_banter":"Đùa giỡn","humCat_kuuki":"Kuuki · honne & tatemae","humCat_idiom":"Thành ngữ","humCat_social":"Đời sống xã hội","litHeroKicker":"🔄 DỊCH SÁT vs TỰ NHIÊN · 200 CẶP","litHeroTitle":"Đừng dịch từng chữ","litHeroSub":"200 cặp — tiếng Nhật dịch sát nghe gượng và tiếng Nhật tự nhiên, kèm một dòng lý do.","litHeroStats":"200 cặp · 5 nhóm · 20 cặp xem thử","litCountTpl":"{n} cặp","litMetaHint":"20 cặp xem thử · 180 cặp nữa với Pro","litMetaPro":"Đã mở khóa cả 200 cặp với Pro","litDataNote":"Giải thích được hiển thị bằng tiếng Anh.","litProNoteT":"Mở khóa 180 cặp còn lại với Pro","litProNoteS":"20 cặp xem thử đang mở — 180 cặp nữa thuộc 5 nhóm.","litLockAria":"Mở khóa cặp này và 179 cặp nữa với MalPop Pro","litWrongTag":"❌ Dịch sát (nghe gượng)","litRightTag":"✅ Tiếng Nhật tự nhiên","litWhyTag":"💡 Vì sao","litEmpty":"Không có cặp nào khớp bộ lọc đó.","litCat_grammar":"Tiểu từ & Ngữ pháp","litCat_honorific":"Kính ngữ","litCat_wordorder":"Trật tự & Lược bỏ","litCat_vocab":"Chọn từ","litCat_idiom":"Cách nói tự nhiên","gsHintV2":"Một tìm kiếm trên Vocab · Survival · Patterns (3.000) · Kinh doanh · Hài hước · Tự nhiên · Phương ngữ · Anime vs Real · Vibe · Rizz."},"th":{"tabBusiness":"💼 ธุรกิจ (140)","tabHumor":"😂 อารมณ์ขัน (300)","tabLiteral":"🔄 แปลตรง→เป็นธรรมชาติ (200)","srcBusiness":"ธุรกิจ","srcHumor":"อารมณ์ขัน","srcLiteral":"เป็นธรรมชาติ","bizHeroKicker":"💼 ภาษาญี่ปุ่นธุรกิจ · 140 ประโยค","bizHeroTitle":"ภาษาญี่ปุ่นธุรกิจที่ฟังดูเป็นธรรมชาติในที่ทำงาน","bizHeroSub":"140 ประโยคในที่ทำงาน — อีเมลและแชต การประชุมและรายงาน ตารางเวลาและการปฏิเสธ การเจรจาและการขอร้อง ตำแหน่งและคำสุภาพ","bizHeroStats":"140 ประโยค · 5 หมวด · 20 ตัวอย่าง","bizCountTpl":"{n} ประโยค","bizMetaHint":"20 ประโยคทดลองได้ · อีก 120 ด้วย Pro","bizMetaPro":"ปลดล็อกครบทั้ง 140 ประโยคด้วย Pro","bizDataNote":"เคล็ดลับการใช้แสดงเป็นภาษาอังกฤษ","bizProNoteT":"ปลดล็อกอีก 120 ประโยคด้วย Pro","bizProNoteS":"20 ประโยคตัวอย่างเปิดให้ทดลอง — อีก 120 อยู่ใน 5 หมวดที่ทำงาน","bizLockAria":"ปลดล็อกประโยคนี้และอีก 119 ด้วย MalPop Pro","bizTipTag":"💡 วิธีใช้","bizEmpty":"ไม่มีประโยคที่ตรงกับตัวกรองนี้","bizCat_email":"อีเมลและแชต","bizCat_meeting":"การประชุมและรายงาน","bizCat_schedule":"ตารางเวลาและการปฏิเสธ","bizCat_negotiation":"การเจรจาและการขอร้อง","bizCat_titles":"ตำแหน่งและคำสุภาพ","humHeroKicker":"😂 อารมณ์ขันและความหมายแฝง · 300 ประโยค","humHeroTitle":"สิ่งที่คนญี่ปุ่นหมายถึงจริง ๆ","humHeroSub":"300 ประโยคทั้งนุนชิ การพูดประชด การเล่นมุก และการปฏิเสธแบบนุ่มนวล — ความหมายผิวเผินกับความหมายจริงวางคู่กัน","humHeroStats":"300 ประโยค · 6 หมวด · 30 ตัวอย่าง","humCountTpl":"{n} ประโยค","humMetaHint":"30 ประโยคทดลองได้ · อีก 270 ด้วย Pro","humMetaPro":"ปลดล็อกครบทั้ง 300 ประโยคด้วย Pro","humDataNote":"ความหมายผิวเผิน ความหมายจริง และจุดนุนชิแสดงเป็นภาษาอังกฤษ","humProNoteT":"ปลดล็อกอีก 270 ประโยคด้วย Pro","humProNoteS":"30 ประโยคตัวอย่างเปิดให้ทดลอง — อีก 270 อยู่ใน 6 หมวด","humLockAria":"ปลดล็อกประโยคนี้และอีก 269 ด้วย MalPop Pro","humSurfaceTag":"👀 ความหมายผิวเผิน","humRealTag":"💡 ความหมายจริง","humNunchiTag":"👃 จุดนุนชิ","humEmpty":"ไม่มีประโยคที่ตรงกับตัวกรองนี้","humCat_softno":"ปฏิเสธแบบนุ่มนวล","humCat_irony":"พูดประชด","humCat_banter":"มุกขำ ๆ","humCat_kuuki":"Kuuki · ฮนเนะกับทาเทมาเอะ","humCat_idiom":"สำนวน","humCat_social":"ชีวิตสังคมนัดหมาย","litHeroKicker":"🔄 แปลตรงตัว vs เป็นธรรมชาติ · 200 คู่","litHeroTitle":"อย่าแปลทีละคำ","litHeroSub":"200 คู่ — ภาษาญี่ปุ่นแปลตรงตัวที่ฟังดูไม่เป็นธรรมชาติ กับภาษาญี่ปุ่นที่เป็นธรรมชาติ พร้อมเหตุผลหนึ่งบรรทัด","litHeroStats":"200 คู่ · 5 หมวด · 20 ตัวอย่าง","litCountTpl":"{n} คู่","litMetaHint":"20 คู่ทดลองได้ · อีก 180 ด้วย Pro","litMetaPro":"ปลดล็อกครบทั้ง 200 คู่ด้วย Pro","litDataNote":"คำอธิบายแสดงเป็นภาษาอังกฤษ","litProNoteT":"ปลดล็อกอีก 180 คู่ด้วย Pro","litProNoteS":"20 คู่ตัวอย่างเปิดให้ทดลอง — อีก 180 อยู่ใน 5 หมวด","litLockAria":"ปลดล็อกคู่นี้และอีก 179 ด้วย MalPop Pro","litWrongTag":"❌ แปลตรงตัว (ฟังดูแปลก)","litRightTag":"✅ ภาษาญี่ปุ่นเป็นธรรมชาติ","litWhyTag":"💡 เพราะอะไร","litEmpty":"ไม่มีคู่ที่ตรงกับตัวกรองนี้","litCat_grammar":"คำช่วยและไวยากรณ์","litCat_honorific":"คำสุภาพ","litCat_wordorder":"ลำดับคำและการละคำ","litCat_vocab":"การเลือกคำ","litCat_idiom":"สำนวนที่เป็นธรรมชาติ","gsHintV2":"การค้นหาครั้งเดียวทั่วทั้งคำศัพท์ · การเอาชีวิตรอด · รูปแบบ (3,000) · ธุรกิจ · อารมณ์ขัน · เป็นธรรมชาติ · ภาษาถิ่น · อะนิเมะเทียบกับเรื่องจริง · กลิ่นอาย · Rizz"},"fr":{"tabBusiness":"💼 Affaires (140)","tabHumor":"😂 Humour (300)","tabLiteral":"🔄 Littéral→Naturel (200)","srcBusiness":"Affaires","srcHumor":"Humour","srcLiteral":"Naturel","bizHeroKicker":"💼 JAPONAIS DES AFFAIRES · 140 PHRASES","bizHeroTitle":"Un japonais professionnel qui sonne juste au travail","bizHeroSub":"140 phrases de bureau — e-mails et messagerie, réunions et rapports, plannings et refus, négociation et demandes, titres et formules de politesse.","bizHeroStats":"140 phrases · 5 catégories · 20 aperçus","bizCountTpl":"{n} phrases","bizMetaHint":"20 phrases d'aperçu à essayer · 120 de plus avec Pro","bizMetaPro":"Les 140 phrases débloquées avec Pro","bizDataNote":"Les conseils d'usage sont affichés en anglais.","bizProNoteT":"Débloquez les 120 autres phrases avec Pro","bizProNoteS":"20 phrases d'aperçu ouvertes à l'essai — 120 de plus dans 5 catégories de bureau.","bizLockAria":"Débloquez cette phrase et 119 autres avec MalPop Pro","bizTipTag":"💡 Comment l'utiliser","bizEmpty":"Aucune phrase ne correspond à ce filtre.","bizCat_email":"E-mail et messagerie","bizCat_meeting":"Réunions et rapports","bizCat_schedule":"Plannings et refus","bizCat_negotiation":"Négociation et demandes","bizCat_titles":"Titres et formules de politesse","humHeroKicker":"😂 HUMOUR ET SENS CACHÉ · 300 PHRASES","humHeroTitle":"Ce que les Japonais veulent vraiment dire","humHeroSub":"300 phrases de kuuki, d'ironie, de blagues et de refus polis — le sens de surface et le vrai sens, côte à côte.","humHeroStats":"300 phrases · 6 catégories · 30 aperçus","humCountTpl":"{n} phrases","humMetaHint":"30 phrases d'aperçu à essayer · 270 de plus avec Pro","humMetaPro":"Les 300 phrases débloquées avec Pro","humDataNote":"Les sens de surface, le vrai sens et les notes de kuuki sont affichés en anglais.","humProNoteT":"Débloquez les 270 autres phrases avec Pro","humProNoteS":"30 phrases d'aperçu ouvertes à l'essai — 270 de plus dans 6 catégories.","humLockAria":"Débloquez cette phrase et 269 autres avec MalPop Pro","humSurfaceTag":"👀 Sens de surface","humRealTag":"💡 Ce qu'ils veulent vraiment dire","humNunchiTag":"👃 Point de kuuki","humEmpty":"Aucune phrase ne correspond à ce filtre.","humCat_softno":"Refus poli","humCat_irony":"Ironie","humCat_banter":"Blagues et taquineries","humCat_kuuki":"Kuuki · honne & tatemae","humCat_idiom":"Expressions","humCat_social":"Vie sociale","litHeroKicker":"🔄 LITTÉRAL vs NATUREL · 200 PAIRES","litHeroTitle":"Ne traduisez pas mot à mot","litHeroSub":"200 paires — le japonais littéral qui sonne faux et le japonais naturel, avec une ligne d'explication.","litHeroStats":"200 paires · 5 catégories · 20 aperçus","litCountTpl":"{n} paires","litMetaHint":"20 paires d'aperçu à essayer · 180 de plus avec Pro","litMetaPro":"Les 200 paires débloquées avec Pro","litDataNote":"Les explications sont affichées en anglais.","litProNoteT":"Débloquez les 180 autres paires avec Pro","litProNoteS":"20 paires d'aperçu ouvertes à l'essai — 180 de plus dans 5 catégories.","litLockAria":"Débloquez cette paire et 179 autres avec MalPop Pro","litWrongTag":"❌ Littéral (sonne faux)","litRightTag":"✅ Japonais naturel","litWhyTag":"💡 Pourquoi","litEmpty":"Aucune paire ne correspond à ce filtre.","litCat_grammar":"Particules et grammaire","litCat_honorific":"Formules de politesse","litCat_wordorder":"Ordre et omission","litCat_vocab":"Choix du mot","litCat_idiom":"Tournure naturelle","gsHintV2":"Une recherche dans Vocabulaire · Survie · Modèles (3 000) · Affaires · Humour · Naturel · Dialectes · Anime vs Réel · Ambiance · Rizz."},"de":{"tabBusiness":"💼 Business (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Wörtlich→Natürlich (200)","srcBusiness":"Business","srcHumor":"Humor","srcLiteral":"Natürlich","bizHeroKicker":"💼 BUSINESS-JAPANISCH · 140 SÄTZE","bizHeroTitle":"Business-Japanisch, das bei der Arbeit richtig klingt","bizHeroSub":"140 Sätze fürs Büro — E-Mails & Messenger, Meetings & Berichte, Termine & Absagen, Verhandeln & Bitten, Titel & Höflichkeitsformen.","bizHeroStats":"140 Sätze · 5 Kategorien · 20 Proben","bizCountTpl":"{n} Sätze","bizMetaHint":"20 Probensätze zum Ausprobieren · 120 weitere mit Pro","bizMetaPro":"Alle 140 Sätze mit Pro freigeschaltet","bizDataNote":"Anwendungstipps werden auf Englisch angezeigt.","bizProNoteT":"Die anderen 120 Sätze mit Pro freischalten","bizProNoteS":"20 Probensätze sind offen zum Ausprobieren — 120 weitere in 5 Büro-Kategorien.","bizLockAria":"Diesen Satz und 119 weitere mit MalPop Pro freischalten","bizTipTag":"💡 So verwendest du es","bizEmpty":"Keine Sätze passen zu diesem Filter.","bizCat_email":"E-Mail & Messenger","bizCat_meeting":"Meetings & Berichte","bizCat_schedule":"Termine & Absagen","bizCat_negotiation":"Verhandeln & Bitten","bizCat_titles":"Titel & Höflichkeitsformen","humHeroKicker":"😂 HUMOR & VERSTECKTE BEDEUTUNG · 300 SÄTZE","humHeroTitle":"Was Japaner wirklich meinen","humHeroSub":"300 Sätze voller Kuuki, Ironie, Sprüche und sanfter Absagen — wörtliche Bedeutung und eigentliche Bedeutung nebeneinander.","humHeroStats":"300 Sätze · 6 Kategorien · 30 Proben","humCountTpl":"{n} Sätze","humMetaHint":"30 Probensätze zum Ausprobieren · 270 weitere mit Pro","humMetaPro":"Alle 300 Sätze mit Pro freigeschaltet","humDataNote":"Oberflächenbedeutung, eigentliche Bedeutung und Kuuki-Hinweise werden auf Englisch angezeigt.","humProNoteT":"Die anderen 270 Sätze mit Pro freischalten","humProNoteS":"30 Probensätze sind offen zum Ausprobieren — 270 weitere in 6 Kategorien.","humLockAria":"Diesen Satz und 269 weitere mit MalPop Pro freischalten","humSurfaceTag":"👀 Wörtliche Bedeutung","humRealTag":"💡 Was sie wirklich meinen","humNunchiTag":"👃 Kuuki-Hinweis","humEmpty":"Keine Sätze passen zu diesem Filter.","humCat_softno":"Sanfte Absage","humCat_irony":"Ironie","humCat_banter":"Sprüche & Neckerei","humCat_kuuki":"Kuuki · Honne & Tatemae","humCat_idiom":"Redewendungen","humCat_social":"Geselliges Leben","litHeroKicker":"🔄 WÖRTLICH vs NATÜRLICH · 200 PAARE","litHeroTitle":"Nicht Wort für Wort übersetzen","litHeroSub":"200 Paare — das holprige wörtliche Japanisch und das natürliche Japanisch, mit einer Zeile Begründung.","litHeroStats":"200 Paare · 5 Kategorien · 20 Proben","litCountTpl":"{n} Paare","litMetaHint":"20 Probenpaare zum Ausprobieren · 180 weitere mit Pro","litMetaPro":"Alle 200 Paare mit Pro freigeschaltet","litDataNote":"Erklärungen werden auf Englisch angezeigt.","litProNoteT":"Die anderen 180 Paare mit Pro freischalten","litProNoteS":"20 Probenpaare sind offen zum Ausprobieren — 180 weitere in 5 Kategorien.","litLockAria":"Dieses Paar und 179 weitere mit MalPop Pro freischalten","litWrongTag":"❌ Wörtlich (klingt seltsam)","litRightTag":"✅ Natürliches Japanisch","litWhyTag":"💡 Warum","litEmpty":"Keine Paare passen zu diesem Filter.","litCat_grammar":"Partikeln & Grammatik","litCat_honorific":"Höflichkeitsformen","litCat_wordorder":"Wortstellung & Weglassen","litCat_vocab":"Wortwahl","litCat_idiom":"Natürliche Formulierung","gsHintV2":"Eine Suche in Vokabeln · Überleben · Muster (3.000) · Business · Humor · Natürlich · Dialekte · Anime vs Real · Vibe · Rizz."},"id":{"tabBusiness":"💼 Bisnis (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Harfiah→Alami (200)","srcBusiness":"Bisnis","srcHumor":"Humor","srcLiteral":"Alami","bizHeroKicker":"💼 BAHASA JEPANG BISNIS · 140 KALIMAT","bizHeroTitle":"Bahasa Jepang bisnis yang terdengar pas di kantor","bizHeroSub":"140 kalimat kerja — email & pesan, rapat & laporan, jadwal & penolakan, negosiasi & permintaan, jabatan & sapaan hormat.","bizHeroStats":"140 kalimat · 5 kategori · 20 contoh","bizCountTpl":"{n} kalimat","bizMetaHint":"20 kalimat contoh bisa dicoba · 120 lagi dengan Pro","bizMetaPro":"Semua 140 kalimat terbuka dengan Pro","bizDataNote":"Tips penggunaan ditampilkan dalam bahasa Inggris.","bizProNoteT":"Buka 120 kalimat lainnya dengan Pro","bizProNoteS":"20 kalimat contoh terbuka untuk dicoba — 120 lagi di 5 kategori kerja.","bizLockAria":"Buka kalimat ini dan 119 lainnya dengan MalPop Pro","bizTipTag":"💡 Cara pakai","bizEmpty":"Tidak ada kalimat yang cocok dengan filter itu.","bizCat_email":"Email & Pesan","bizCat_meeting":"Rapat & Laporan","bizCat_schedule":"Jadwal & Penolakan","bizCat_negotiation":"Negosiasi & Permintaan","bizCat_titles":"Jabatan & Sapaan Hormat","humHeroKicker":"😂 HUMOR & MAKNA TERSEMBUNYI · 300 KALIMAT","humHeroTitle":"Apa yang sebenarnya dimaksud orang Jepang","humHeroSub":"300 kalimat berisi kuuki, ironi, candaan, dan penolakan halus — makna permukaan dan makna asli berdampingan.","humHeroStats":"300 kalimat · 6 kategori · 30 contoh","humCountTpl":"{n} kalimat","humMetaHint":"30 kalimat contoh bisa dicoba · 270 lagi dengan Pro","humMetaPro":"Semua 300 kalimat terbuka dengan Pro","humDataNote":"Makna permukaan, makna asli, dan poin kuuki ditampilkan dalam bahasa Inggris.","humProNoteT":"Buka 270 kalimat lainnya dengan Pro","humProNoteS":"30 kalimat contoh terbuka untuk dicoba — 270 lagi di 6 kategori.","humLockAria":"Buka kalimat ini dan 269 lainnya dengan MalPop Pro","humSurfaceTag":"👀 Makna permukaan","humRealTag":"💡 Maksud sebenarnya","humNunchiTag":"👃 Poin kuuki","humEmpty":"Tidak ada kalimat yang cocok dengan filter itu.","humCat_softno":"Penolakan halus","humCat_irony":"Ironi","humCat_banter":"Candaan & Godaan","humCat_kuuki":"Kuuki · honne & tatemae","humCat_idiom":"Idiom","humCat_social":"Kehidupan sosial","litHeroKicker":"🔄 HARFIAH vs ALAMI · 200 PASANG","litHeroTitle":"Jangan terjemahkan kata per kata","litHeroSub":"200 pasang — bahasa Jepang harfiah yang canggung dan bahasa Jepang alami, dengan satu baris alasannya.","litHeroStats":"200 pasang · 5 kategori · 20 contoh","litCountTpl":"{n} pasang","litMetaHint":"20 pasang contoh bisa dicoba · 180 lagi dengan Pro","litMetaPro":"Semua 200 pasang terbuka dengan Pro","litDataNote":"Penjelasan ditampilkan dalam bahasa Inggris.","litProNoteT":"Buka 180 pasang lainnya dengan Pro","litProNoteS":"20 pasang contoh terbuka untuk dicoba — 180 lagi di 5 kategori.","litLockAria":"Buka pasangan ini dan 179 lainnya dengan MalPop Pro","litWrongTag":"❌ Harfiah (terdengar aneh)","litRightTag":"✅ Bahasa Jepang alami","litWhyTag":"💡 Kenapa","litEmpty":"Tidak ada pasangan yang cocok dengan filter itu.","litCat_grammar":"Partikel & Tata Bahasa","litCat_honorific":"Bentuk Hormat","litCat_wordorder":"Urutan & Penghilangan","litCat_vocab":"Pilihan Kata","litCat_idiom":"Ungkapan Alami","gsHintV2":"Satu pencarian di Vocab · Survival · Pola (3.000) · Bisnis · Humor · Natural · Dialek · Anime vs Nyata · Getaran · Rizz."},"pt":{"tabBusiness":"💼 Negócios (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Literal→Natural (200)","srcBusiness":"Negócios","srcHumor":"Humor","srcLiteral":"Natural","bizHeroKicker":"💼 JAPONÊS DE NEGÓCIOS · 140 FRASES","bizHeroTitle":"Japonês de trabalho que soa natural","bizHeroSub":"140 frases de trabalho — e-mails e mensagens, reuniões e relatórios, agenda e recusas, negociação e pedidos, cargos e tratamentos.","bizHeroStats":"140 frases · 5 categorias · 20 amostras","bizCountTpl":"{n} frases","bizMetaHint":"20 frases de amostra abertas para testar · 120 mais com Pro","bizMetaPro":"As 140 frases liberadas com Pro","bizDataNote":"As dicas de uso são exibidas em inglês.","bizProNoteT":"Libere as outras 120 frases com Pro","bizProNoteS":"20 frases de amostra abertas para testar — 120 mais em 5 categorias de trabalho.","bizLockAria":"Libere esta frase e mais 119 com MalPop Pro","bizTipTag":"💡 Como usar","bizEmpty":"Nenhuma frase corresponde a esse filtro.","bizCat_email":"E-mail e mensagens","bizCat_meeting":"Reuniões e relatórios","bizCat_schedule":"Agenda e recusas","bizCat_negotiation":"Negociação e pedidos","bizCat_titles":"Cargos e tratamentos","humHeroKicker":"😂 HUMOR E SIGNIFICADO OCULTO · 300 FRASES","humHeroTitle":"O que os japoneses realmente querem dizer","humHeroSub":"300 frases de kuuki, ironia, brincadeiras e recusas sutis — o significado de superfície e o real, lado a lado.","humHeroStats":"300 frases · 6 categorias · 30 amostras","humCountTpl":"{n} frases","humMetaHint":"30 frases de amostra abertas para testar · 270 mais com Pro","humMetaPro":"As 300 frases liberadas com Pro","humDataNote":"Significados de superfície, o significado real e as notas de kuuki são exibidos em inglês.","humProNoteT":"Libere as outras 270 frases com Pro","humProNoteS":"30 frases de amostra abertas para testar — 270 mais em 6 categorias.","humLockAria":"Libere esta frase e mais 269 com MalPop Pro","humSurfaceTag":"👀 Significado de superfície","humRealTag":"💡 O que realmente querem dizer","humNunchiTag":"👃 Ponto de kuuki","humEmpty":"Nenhuma frase corresponde a esse filtro.","humCat_softno":"Recusa sutil","humCat_irony":"Ironia","humCat_banter":"Brincadeiras e piadas","humCat_kuuki":"Kuuki · honne & tatemae","humCat_idiom":"Expressões","humCat_social":"Vida social","litHeroKicker":"🔄 LITERAL vs NATURAL · 200 PARES","litHeroTitle":"Não traduza palavra por palavra","litHeroSub":"200 pares — o japonês literal que soa estranho e o japonês natural, com uma linha explicando por quê.","litHeroStats":"200 pares · 5 categorias · 20 amostras","litCountTpl":"{n} pares","litMetaHint":"20 pares de amostra abertos para testar · 180 mais com Pro","litMetaPro":"Os 200 pares liberados com Pro","litDataNote":"As explicações são exibidas em inglês.","litProNoteT":"Libere os outros 180 pares com Pro","litProNoteS":"20 pares de amostra abertos para testar — 180 mais em 5 categorias.","litLockAria":"Libere este par e mais 179 com MalPop Pro","litWrongTag":"❌ Literal (soa estranho)","litRightTag":"✅ Japonês natural","litWhyTag":"💡 Por quê","litEmpty":"Nenhum par corresponde a esse filtro.","litCat_grammar":"Partículas e gramática","litCat_honorific":"Tratamentos honoríficos","litCat_wordorder":"Ordem e omissão","litCat_vocab":"Escolha de palavra","litCat_idiom":"Fraseado natural","gsHintV2":"Uma pesquisa em Vocab · Sobrevivência · Padrões (3.000) · Negócios · Humor · Natural · Dialetos · Anime vs Real · Vibe · Rizz."}};
  LANGS.forEach(function (l) {
    if (!I18N_V2[l]) return;
    Object.keys(I18N_V2[l]).forEach(function (k) { I18N[l][k] = I18N_V2[l][k]; });
    I18N[l].proNoteBusiness = (I18N[l].bizProNoteT || '') + ' ' + (I18N[l].bizProNoteS || '');
    I18N[l].proNoteHumor = (I18N[l].humProNoteT || '') + ' ' + (I18N[l].humProNoteS || '');
    I18N[l].proNoteLiteral = (I18N[l].litProNoteT || '') + ' ' + (I18N[l].litProNoteS || '');
  });

  /* ═══════════════ v2.1 i18n — 🎧 Hands-Free · 💘 Love & Rizz 200 · 🎟️ Klook affiliate · v2.1 (10 UI languages) ═══════════════ */
  var I18N_V21 = {"en":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} kana · {voc} vocab · {vb} vibe · {rz} love & rizz · {surv} survival · {pat} patterns · {dial} dialects · {anime} anime vs real · {pl} places · {jf} J-Food","vibeSegRizz":"💘 Love & Rizz · {rz}","rizzTitle":"💘 Love & Rizz — {rz} PG-rated lines","rizzSub":"{rz} PG-rated lines in 5 vibes: Cute Compliments · Crush & Butterflies · Flirting · Confession & Sincerity · Date & Couple. Each card tells you when to use it — and when to skip it.","rizzEmpty":"No lines in this category yet.","proNoteRizz":"PRO Love & Rizz lines ({rzP} of {rz}) unlock with MalPop Pro. {rzS} SAMPLE lines — 4 per category — are open now.","gsTypeRizz":"Love & Rizz","rizzMetaPro":"All 200 lines unlocked with Pro","hfBtn":"Hands-Free","hfBtnSub":"Tap to listen · 3-line preview","hfBtnPro":"Endless listening","hfAria":"Hands-Free listening — hear this tab with your eyes closed","hfKicker":"🎧 HANDS-FREE","hfPrev":"Prev","hfNext":"Next","hfPlay":"Play","hfPause":"Pause","hfSpeed":"Speed","hfSpeedAria":"Speed {s} — tap to switch to {n}","hfClose":"Close","hfPhaseMeaning":"💬 Meaning","hfPhaseSlow":"🐢 Slow 0.8x","hfPhasePaused":"⏸ Paused","hfPhaseReady":"▶ Tap play","hfQuota":"Preview {n} / {max} lines today","hfQuotaPro":"👑 Pro · endless listening","hfLimitNote":"Today's 3-line preview is done — Pro keeps the listening going.","hfEmpty":"No lines to play in this tab.","proNoteHandsFree":"Hands-Free listening: 3 lines a day are open to preview — Pro unlocks endless continuous listening across every tab.","proF11t":"Hands-Free listening — endless playback","proF11s":"3 lines a day to preview · unlimited continuous play with Pro","klookTitle":"Book Japan trains, passes & tickets on Klook","klookSub":"Shinkansen · JR Pass · airport transfers · eSIM · attraction tickets","klookCta":"Book on Klook","klookNotice":"Some travel links (such as Klook) are affiliate links — we may earn a small commission at no extra cost to you."},"ko":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"가나 {kana}자 · 단어 {voc}개 · 말투 {vb} · 러브 & 리즈 {rz} · 생존 {surv}문장 · 패턴 {pat}개 · 방언 {dial} · 애니 vs 현실 {anime} · 명소 {pl}곳 · J-푸드 {jf}","vibeSegRizz":"💘 러브 & 리즈 · {rz}","rizzTitle":"💘 러브 & 리즈 — {rz}개 (건전한 등급)","rizzSub":"건전한 {rz}개 멘트, 5가지 분위기: 귀여운 칭찬 · 썸 & 설렘 · 플러팅 · 고백 & 진심 · 데이트 & 커플. 언제 쓰고 언제 피할지도 알려 줘요.","rizzEmpty":"이 분류에는 아직 멘트가 없어요.","proNoteRizz":"PRO 러브 & 리즈 멘트({rz}개 중 {rzP}개)는 MalPop Pro로 열려요. SAMPLE {rzS}개(분류마다 4개)는 지금 열려 있어요.","gsTypeRizz":"러브 & 리즈","rizzMetaPro":"Pro로 200개 멘트 모두 열림","hfBtn":"핸즈프리","hfBtnSub":"탭해서 듣기 · 3문장 맛보기","hfBtnPro":"끝없는 연속 듣기","hfAria":"핸즈프리 연속 듣기 — 눈을 감고 이 탭을 이어서 들어요","hfKicker":"🎧 핸즈프리","hfPrev":"이전","hfNext":"다음","hfPlay":"재생","hfPause":"일시정지","hfSpeed":"속도","hfSpeedAria":"속도 {s} — 탭해서 {n}로 전환","hfClose":"닫기","hfPhaseMeaning":"💬 뜻","hfPhaseSlow":"🐢 느리게 0.8x","hfPhasePaused":"⏸ 일시정지됨","hfPhaseReady":"▶ 재생을 눌러요","hfQuota":"오늘 맛보기 {n} / {max}문장","hfQuotaPro":"👑 Pro · 끝없는 연속 듣기","hfLimitNote":"오늘의 3문장 맛보기가 끝났어요 — Pro면 연속 재생이 계속돼요.","hfEmpty":"이 탭에는 재생할 문장이 없어요.","proNoteHandsFree":"핸즈프리 연속 듣기: 하루 3문장까지 맛보기 — Pro는 모든 탭에서 끝없이 이어서 들어요.","proF11t":"핸즈프리 연속 듣기 — 끝없는 재생","proF11s":"하루 3문장 맛보기 · Pro로 무제한 연속 재생","klookTitle":"클룩에서 일본 열차·패스·입장권 예약","klookSub":"신칸센 · JR 패스 · 공항 이동 · eSIM · 명소 입장권","klookCta":"클룩에서 예약","klookNotice":"일부 여행 링크(클룩 등)는 제휴 링크로, 예약 시 추가 비용 없이 소정의 수수료를 제공받을 수 있습니다."},"zh":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"假名 {kana} 個 · 單字 {voc} 個 · 語氣 {vb} 組 · 戀愛撩人 {rz} 句 · 旅遊生存 {surv} 句 · 句型 {pat} 個 · 方言 {dial} · 動漫 vs 現實 {anime} · 景點 {pl} 處 · 日式美食 {jf}","vibeSegRizz":"💘 戀愛撩人 · {rz}","rizzTitle":"💘 戀愛撩人 — {rz} 句（健康分級）","rizzSub":"健康得體的 {rz} 句，五種心情：可愛誇獎 · 暗戀心動 · 撩人 · 告白真心 · 約會情侶。每張卡都告訴你何時能用、何時別用。","rizzEmpty":"這個分類還沒有句子。","proNoteRizz":"PRO 戀愛撩人（{rz} 句中的 {rzP} 句）以 MalPop Pro 解鎖。SAMPLE {rzS} 句（每類 4 句）現在就開放。","gsTypeRizz":"戀愛撩人","rizzMetaPro":"Pro 已解鎖全部 200 句","hfBtn":"免提","hfBtnSub":"點擊收聽 · 試聽 3 句","hfBtnPro":"無限連聽","hfAria":"免提連續收聽 — 閉上眼睛連續聽這個分頁","hfKicker":"🎧 免提","hfPrev":"上一句","hfNext":"下一句","hfPlay":"播放","hfPause":"暫停","hfSpeed":"速度","hfSpeedAria":"速度 {s} — 點擊切換為 {n}","hfClose":"關閉","hfPhaseMeaning":"💬 釋義","hfPhaseSlow":"🐢 慢速 0.8x","hfPhasePaused":"⏸ 已暫停","hfPhaseReady":"▶ 點擊播放","hfQuota":"今日試聽 {n} / {max} 句","hfQuotaPro":"👑 Pro · 無限連聽","hfLimitNote":"今天的 3 句試聽已用完 — 升級 Pro 可繼續連續播放。","hfEmpty":"此分頁沒有可播放的句子。","proNoteHandsFree":"免提連續收聽：每天可試聽 3 句 — Pro 解鎖所有分頁的無限連聽。","proF11t":"免提連續收聽 — 無限連聽","proF11s":"每天試聽 3 句 · Pro 無限連聽","klookTitle":"在 Klook 預訂日本列車、周遊券與門票","klookSub":"新幹線 · JR Pass · 機場接送 · eSIM · 景點門票","klookCta":"在 Klook 預訂","klookNotice":"部分旅遊連結（如 Klook）為聯盟連結——您預訂時不會加收任何費用，我們可能獲得少量佣金。"},"es":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} kana · {voc} vocabulario · {vb} vibe · {rz} amor & rizz · {surv} de supervivencia · {pat} patrones · {dial} dialectos · {anime} anime vs realidad · {pl} lugares · {jf} J-Food","vibeSegRizz":"💘 Amor & Rizz · {rz}","rizzTitle":"💘 Amor & Rizz — {rz} frases aptas para todo público","rizzSub":"{rz} frases aptas para todo público en 5 vibraciones: Cumplidos tiernos · Flechazo y mariposas · Coqueteo · Confesión y sinceridad · Cita y pareja. Cada tarjeta dice cuándo usarla… y cuándo no.","rizzEmpty":"Aún no hay frases en esta categoría.","proNoteRizz":"Las frases PRO de Amor & Rizz ({rzP} de {rz}) se desbloquean con MalPop Pro. {rzS} SAMPLE — 4 por categoría — ya están abiertas.","gsTypeRizz":"Amor & Rizz","rizzMetaPro":"As 200 frases liberadas com Pro","hfBtn":"Manos libres","hfBtnSub":"Toca para escuchar · 3 frases de vista previa","hfBtnPro":"Escucha sin fin","hfAria":"Escucha manos libres: oye esta pestaña con los ojos cerrados","hfKicker":"🎧 MANOS LIBRES","hfPrev":"Anterior","hfNext":"Siguiente","hfPlay":"Reproducir","hfPause":"Pausa","hfSpeed":"Velocidad","hfSpeedAria":"Velocidad {s}: toca para cambiar a {n}","hfClose":"Cerrar","hfPhaseMeaning":"💬 Significado","hfPhaseSlow":"🐢 Lento 0.8x","hfPhasePaused":"⏸ En pausa","hfPhaseReady":"▶ Toca reproducir","hfQuota":"Vista previa de hoy: {n} / {max} frases","hfQuotaPro":"👑 Pro · escucha sin fin","hfLimitNote":"Ya escuchaste las 3 frases de hoy — con Pro la escucha sigue.","hfEmpty":"No hay frases para reproducir en esta pestaña.","proNoteHandsFree":"Escucha manos libres: cada día puedes probar 3 frases — Pro desbloquea la escucha continua sin fin en todas las pestañas.","proF11t":"Escucha manos libres — reproducción sin fin","proF11s":"3 frases al día de vista previa · reproducción continua ilimitada con Pro","klookTitle":"Reserva trenes, pases y entradas de Japón en Klook","klookSub":"Shinkansen · JR Pass · traslados al aeropuerto · eSIM · entradas a atracciones","klookCta":"Reservar en Klook","klookNotice":"Algunos enlaces de viaje (como Klook) son enlaces de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti."},"vi":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} kana · {voc} từ vựng · {vb} sắc thái · {rz} tình yêu & rizz · {surv} sinh tồn · {pat} mẫu câu · {dial} phương ngữ · {anime} anime vs đời thực · {pl} địa điểm · {jf} J-Food","vibeSegRizz":"💘 Tình yêu & Rizz · {rz}","rizzTitle":"💘 Tình yêu & Rizz — {rz} câu trong sáng","rizzSub":"{rz} câu trong sáng, phù hợp mọi lứa tuổi, ở 5 sắc thái: Lời khen dễ thương · Crush & rung rinh · Thả thính · Tỏ tình & chân thành · Hẹn hò & cặp đôi. Mỗi thẻ cho biết khi nào nên dùng — và khi nào không.","rizzEmpty":"Nhóm này chưa có câu nào.","proNoteRizz":"Lời Tình yêu & Rizz PRO ({rzP} trong {rz}) mở khóa với MalPop Pro. {rzS} lời SAMPLE — 4 lời mỗi nhóm — đang mở ngay.","gsTypeRizz":"Tình yêu & Rizz","rizzMetaPro":"Đã mở khóa cả 200 câu với Pro","hfBtn":"Rảnh tay","hfBtnSub":"Chạm để nghe · xem trước 3 câu","hfBtnPro":"Nghe liên tục","hfAria":"Nghe rảnh tay — nghe liên tục tab này mà không cần nhìn","hfKicker":"🎧 RẢNH TAY","hfPrev":"Trước","hfNext":"Tiếp","hfPlay":"Phát","hfPause":"Tạm dừng","hfSpeed":"Tốc độ","hfSpeedAria":"Tốc độ {s} — chạm để chuyển sang {n}","hfClose":"Đóng","hfPhaseMeaning":"💬 Nghĩa","hfPhaseSlow":"🐢 Chậm 0.8x","hfPhasePaused":"⏸ Đã tạm dừng","hfPhaseReady":"▶ Chạm phát","hfQuota":"Xem trước hôm nay: {n} / {max} câu","hfQuotaPro":"👑 Pro · nghe liên tục","hfLimitNote":"Hôm nay đã nghe hết 3 câu xem trước — Pro sẽ phát tiếp liên tục.","hfEmpty":"Tab này không có câu nào để phát.","proNoteHandsFree":"Nghe rảnh tay: mỗi ngày được nghe thử 3 câu — Pro mở khóa nghe liên tục ở mọi tab.","proF11t":"Nghe rảnh tay — phát liên tục","proF11s":"3 câu mỗi ngày để xem trước · phát liên tục không giới hạn với Pro","klookTitle":"Đặt tàu, thẻ thông hành và vé Nhật Bản trên Klook","klookSub":"Shinkansen · JR Pass · đưa đón sân bay · eSIM · vé tham quan","klookCta":"Đặt trên Klook","klookNotice":"Một số liên kết du lịch (như Klook) là liên kết tiếp thị — chúng tôi có thể nhận một khoản hoa hồng nhỏ mà bạn không phải trả thêm."},"th":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} ตัวคานะ · {voc} คำศัพท์ · {vb} โทนภาษา · {rz} ความรัก & ริซซ์ · {surv} เอาตัวรอด · {pat} สำนวน · {dial} ภาษาถิ่น · {anime} อนิเมะ vs ชีวิตจริง · {pl} สถานที่ · {jf} J-Food","vibeSegRizz":"💘 ความรัก & ริซซ์ · {rz}","rizzTitle":"💘 ความรัก & ริซซ์ — {rz} ประโยคสุภาพทุกวัย","rizzSub":"{rz} ประโยคสุภาพทุกวัย ใน 5 อารมณ์: คำชมน่ารัก · แอบชอบ & หวั่นไหว · จีบ · สารภาพ & จริงใจ · เดต & คู่รัก ทุกการ์ดบอกว่าใช้เมื่อไร — และไม่ควรใช้เมื่อไร","rizzEmpty":"หมวดนี้ยังไม่มีประโยค","proNoteRizz":"ความรัก & ริซซ์ PRO ({rzP} จาก {rz}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดู SAMPLE {rzS} ประโยค — 4 ประโยคต่อหมวด","gsTypeRizz":"ความรัก & ริซซ์","rizzMetaPro":"ปลดล็อกครบทั้ง 200 ประโยคด้วย Pro","hfBtn":"มือว่าง","hfBtnSub":"แตะเพื่อฟัง · ตัวอย่าง 3 ประโยค","hfBtnPro":"ฟังต่อเนื่องไม่จบ","hfAria":"ฟังแบบมือว่าง — ฟังแท็บนี้ต่อเนื่องโดยไม่ต้องมองจอ","hfKicker":"🎧 มือว่าง","hfPrev":"ก่อนหน้า","hfNext":"ถัดไป","hfPlay":"เล่น","hfPause":"หยุดชั่วคราว","hfSpeed":"ความเร็ว","hfSpeedAria":"ความเร็ว {s} — แตะเพื่อเปลี่ยนเป็น {n}","hfClose":"ปิด","hfPhaseMeaning":"💬 ความหมาย","hfPhaseSlow":"🐢 ช้า 0.8x","hfPhasePaused":"⏸ หยุดชั่วคราว","hfPhaseReady":"▶ แตะเล่น","hfQuota":"ตัวอย่างวันนี้: {n} / {max} ประโยค","hfQuotaPro":"👑 Pro · ฟังต่อเนื่องไม่จบ","hfLimitNote":"ตัวอย่าง 3 ประโยคของวันนี้ครบแล้ว — Pro ฟังต่อเนื่องได้ไม่จบ","hfEmpty":"แท็บนี้ไม่มีประโยคให้เล่น","proNoteHandsFree":"ฟังแบบมือว่าง: ฟังตัวอย่างได้วันละ 3 ประโยค — Pro ปลดล็อกการฟังต่อเนื่องไม่จบในทุกแท็บ","proF11t":"ฟังแบบมือว่าง — เล่นต่อเนื่องไม่จบ","proF11s":"ตัวอย่างวันละ 3 ประโยค · เล่นต่อเนื่องไม่จำกัดด้วย Pro","klookTitle":"จองรถไฟ บัตรโดยสาร และตั๋วญี่ปุ่นบน Klook","klookSub":"ชินคันเซ็น · JR Pass · รถรับส่งสนามบิน · eSIM · ตั๋วสถานที่เที่ยว","klookCta":"จองบน Klook","klookNotice":"ลิงก์การเดินทางบางส่วน (เช่น Klook) เป็นลิงก์ affiliate — เราอาจได้รับค่าคอมมิชชันเล็กน้อยโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ"},"fr":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} kana · {voc} mots de vocabulaire · {vb} vibe · {rz} amour & rizz · {surv} survie · {pat} structures · {dial} dialectes · {anime} anime vs réalité · {pl} lieux · {jf} J-Food","vibeSegRizz":"💘 Amour & Rizz · {rz}","rizzTitle":"💘 Amour & Rizz — {rz} phrases tout public","rizzSub":"{rz} phrases tout public en 5 ambiances : Compliments mignons · Crush et papillons · Drague · Déclaration et sincérité · Rendez-vous et couple. Chaque carte dit quand l’utiliser — et quand l’éviter.","rizzEmpty":"Pas encore de phrases dans cette catégorie.","proNoteRizz":"Les phrases Amour & Rizz PRO ({rzP} sur {rz}) se débloquent avec MalPop Pro. {rzS} SAMPLE — 4 par catégorie — sont déjà ouvertes.","gsTypeRizz":"Amour & Rizz","rizzMetaPro":"Les 200 phrases débloquées avec Pro","hfBtn":"Mains libres","hfBtnSub":"Appuie pour écouter · aperçu de 3 phrases","hfBtnPro":"Écoute sans fin","hfAria":"Écoute mains libres — écoute cet onglet les yeux fermés","hfKicker":"🎧 MAINS LIBRES","hfPrev":"Précédent","hfNext":"Suivant","hfPlay":"Lire","hfPause":"Pause","hfSpeed":"Vitesse","hfSpeedAria":"Vitesse {s} — appuie pour passer à {n}","hfClose":"Fermer","hfPhaseMeaning":"💬 Sens","hfPhaseSlow":"🐢 Lent 0.8x","hfPhasePaused":"⏸ En pause","hfPhaseReady":"▶ Appuie sur lire","hfQuota":"Aperçu du jour : {n} / {max} phrases","hfQuotaPro":"👑 Pro · écoute sans fin","hfLimitNote":"L’aperçu de 3 phrases du jour est terminé — avec Pro, l’écoute continue.","hfEmpty":"Aucune phrase à lire dans cet onglet.","proNoteHandsFree":"Écoute mains libres : 3 phrases par jour à essayer — Pro débloque l’écoute continue sans fin dans tous les onglets.","proF11t":"Écoute mains libres — lecture sans fin","proF11s":"3 phrases par jour en aperçu · lecture continue illimitée avec Pro","klookTitle":"Réservez trains, pass et billets pour le Japon sur Klook","klookSub":"Shinkansen · JR Pass · transferts aéroport · eSIM · billets d’attractions","klookCta":"Réserver sur Klook","klookNotice":"Certains liens de voyage (comme Klook) sont des liens d’affiliation — nous pouvons percevoir une petite commission, sans frais supplémentaires pour vous."},"de":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} Kana · {voc} Vokabeln · {vb} Vibe · {rz} Liebe & Rizz · {surv} Survival · {pat} Muster · {dial} Dialekte · {anime} Anime vs Realität · {pl} Orte · {jf} J-Food","vibeSegRizz":"💘 Liebe & Rizz · {rz}","rizzTitle":"💘 Liebe & Rizz — {rz} jugendfreie Sätze","rizzSub":"{rz} jugendfreie Sätze in 5 Stimmungen: Süße Komplimente · Crush & Schmetterlinge · Flirten · Geständnis & Ehrlichkeit · Date & Paar. Jede Karte sagt dir, wann du sie einsetzt — und wann nicht.","rizzEmpty":"In dieser Kategorie gibt es noch keine Sätze.","proNoteRizz":"PRO-Liebe-&-Rizz-Zeilen ({rzP} von {rz}) werden mit MalPop Pro freigeschaltet. {rzS} SAMPLE-Sätze — 4 pro Kategorie — sind schon offen.","gsTypeRizz":"Liebe & Rizz","rizzMetaPro":"Alle 200 Sätze mit Pro freigeschaltet","hfBtn":"Freisprechen","hfBtnSub":"Tippen zum Hören · 3 Sätze Vorschau","hfBtnPro":"Endlos zuhören","hfAria":"Freisprech-Hören — hör dir diesen Tab mit geschlossenen Augen an","hfKicker":"🎧 FREISPRECHEN","hfPrev":"Zurück","hfNext":"Weiter","hfPlay":"Abspielen","hfPause":"Pause","hfSpeed":"Tempo","hfSpeedAria":"Tempo {s} — tippen für {n}","hfClose":"Schließen","hfPhaseMeaning":"💬 Bedeutung","hfPhaseSlow":"🐢 Langsam 0.8x","hfPhasePaused":"⏸ Pausiert","hfPhaseReady":"▶ Tippe auf Abspielen","hfQuota":"Vorschau heute: {n} / {max} Sätze","hfQuotaPro":"👑 Pro · Endlos zuhören","hfLimitNote":"Die 3 Vorschau-Sätze von heute sind gehört — mit Pro läuft das Zuhören weiter.","hfEmpty":"In diesem Tab gibt es keine Sätze zum Abspielen.","proNoteHandsFree":"Freisprech-Hören: 3 Sätze pro Tag zum Ausprobieren — mit Pro läuft die Wiedergabe endlos in jedem Tab weiter.","proF11t":"Freisprech-Hören — Endlos-Wiedergabe","proF11s":"3 Sätze pro Tag als Vorschau · unbegrenzte Wiedergabe mit Pro","klookTitle":"Züge, Pässe & Tickets für Japan auf Klook buchen","klookSub":"Shinkansen · JR Pass · Flughafentransfer · eSIM · Attraktionstickets","klookCta":"Auf Klook buchen","klookNotice":"Einige Reise-Links (wie Klook) sind Affiliate-Links — wir erhalten möglicherweise eine kleine Provision, ohne dass für dich zusätzliche Kosten entstehen."},"id":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} kana · {voc} kosakata · {vb} vibe · {rz} cinta & rizz · {surv} darurat · {pat} pola · {dial} dialek · {anime} anime vs nyata · {pl} tempat · {jf} J-Food","vibeSegRizz":"💘 Cinta & Rizz · {rz}","rizzTitle":"💘 Cinta & Rizz — {rz} kalimat ramah segala usia","rizzSub":"{rz} kalimat ramah segala usia dalam 5 suasana: Pujian manis · Gebetan & deg-degan · Rayuan · Pengakuan & ketulusan · Kencan & pasangan. Setiap kartu memberi tahu kapan memakainya — dan kapan tidak.","rizzEmpty":"Belum ada kalimat di kategori ini.","proNoteRizz":"Kalimat Cinta & Rizz PRO ({rzP} dari {rz}) terbuka dengan MalPop Pro. {rzS} kalimat SAMPLE — 4 per kategori — sudah terbuka sekarang.","gsTypeRizz":"Cinta & Rizz","rizzMetaPro":"Semua 200 kalimat terbuka dengan Pro","hfBtn":"Bebas tangan","hfBtnSub":"Ketuk untuk dengar · pratinjau 3 kalimat","hfBtnPro":"Dengar tanpa henti","hfAria":"Dengar bebas tangan — dengarkan tab ini dengan mata terpejam","hfKicker":"🎧 BEBAS TANGAN","hfPrev":"Sebelumnya","hfNext":"Berikutnya","hfPlay":"Putar","hfPause":"Jeda","hfSpeed":"Kecepatan","hfSpeedAria":"Kecepatan {s} — ketuk untuk ganti ke {n}","hfClose":"Tutup","hfPhaseMeaning":"💬 Arti","hfPhaseSlow":"🐢 Pelan 0.8x","hfPhasePaused":"⏸ Dijeda","hfPhaseReady":"▶ Ketuk putar","hfQuota":"Pratinjau hari ini: {n} / {max} kalimat","hfQuotaPro":"👑 Pro · dengar tanpa henti","hfLimitNote":"Pratinjau 3 kalimat hari ini sudah habis — Pro melanjutkan pendengaran tanpa henti.","hfEmpty":"Tidak ada kalimat untuk diputar di tab ini.","proNoteHandsFree":"Dengar bebas tangan: 3 kalimat sehari untuk pratinjau — Pro membuka pendengaran terus-menerus tanpa henti di semua tab.","proF11t":"Dengar bebas tangan — pemutaran tanpa henti","proF11s":"3 kalimat sehari untuk pratinjau · putar terus tanpa batas dengan Pro","klookTitle":"Pesan kereta, pass, dan tiket Jepang di Klook","klookSub":"Shinkansen · JR Pass · antar-jemput bandara · eSIM · tiket atraksi","klookCta":"Pesan di Klook","klookNotice":"Beberapa tautan perjalanan (seperti Klook) adalah tautan afiliasi — kami mungkin mendapat komisi kecil tanpa biaya tambahan untuk Anda."},"pt":{"wpText":"jp.malpop.com · v2.2","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.2","heroSub":"{kana} kana · {voc} vocabulário · {vb} vibe · {rz} amor & rizz · {surv} sobrevivência · {pat} padrões · {dial} dialetos · {anime} anime vs real · {pl} lugares · {jf} J-Food","vibeSegRizz":"💘 Amor & Rizz · {rz}","rizzTitle":"💘 Amor & Rizz — {rz} frases para todas as idades","rizzSub":"{rz} frases para todas as idades em 5 vibes: Elogios fofos · Crush e borboletas · Flerte · Declaração e sinceridade · Encontro e casal. Cada carta diz quando usar — e quando não usar.","rizzEmpty":"Ainda não há frases nesta categoria.","proNoteRizz":"As falas de Amor & Rizz PRO ({rzP} de {rz}) desbloqueiam com MalPop Pro. {rzS} SAMPLE — 4 por categoria — já estão abertas.","gsTypeRizz":"Amor & Rizz","rizzMetaPro":"As 200 frases liberadas com Pro","hfBtn":"Mãos livres","hfBtnSub":"Toque para ouvir · prévia de 3 frases","hfBtnPro":"Escuta sem fim","hfAria":"Escuta mãos livres — ouça esta aba com os olhos fechados","hfKicker":"🎧 MÃOS LIVRES","hfPrev":"Anterior","hfNext":"Próxima","hfPlay":"Reproduzir","hfPause":"Pausar","hfSpeed":"Velocidade","hfSpeedAria":"Velocidade {s} — toque para mudar para {n}","hfClose":"Fechar","hfPhaseMeaning":"💬 Significado","hfPhaseSlow":"🐢 Lento 0.8x","hfPhasePaused":"⏸ Pausado","hfPhaseReady":"▶ Toque reproduzir","hfQuota":"Prévia de hoje: {n} / {max} frases","hfQuotaPro":"👑 Pro · escuta sem fim","hfLimitNote":"A prévia de 3 frases de hoje acabou — com o Pro a escuta continua.","hfEmpty":"Não há frases para tocar nesta aba.","proNoteHandsFree":"Escuta mãos livres: 3 frases por dia para experimentar — o Pro libera a escuta contínua sem fim em todas as abas.","proF11t":"Escuta mãos livres — reprodução sem fim","proF11s":"3 frases por dia para prévia · reprodução contínua ilimitada com Pro","klookTitle":"Reserve trens, passes e ingressos do Japão na Klook","klookSub":"Shinkansen · JR Pass · traslados de aeroporto · eSIM · ingressos de atrações","klookCta":"Reservar na Klook","klookNotice":"Alguns links de viagem (como a Klook) são links de afiliados — podemos ganhar uma pequena comissão sem custo extra para você."}};
  LANGS.forEach(function (l) {
    if (!I18N_V21[l]) return;
    Object.keys(I18N_V21[l]).forEach(function (k) { I18N[l][k] = I18N_V21[l][k]; });
  });

  /* ═══════════════ v2.3 i18n — 🔗 Glue Words 100 (connectors · adverbs · particles · fillers · casual↔polite pairs · 10 UI languages) ═══════════════ */
  var I18N_V23 = {"en":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Glue Words (200)","gsTypeGlue":"Glue Words","glueHeroKicker":"🔗 GLUE WORDS · 200 CONNECTORS, ADVERBS & PARTICLES","glueHeroTitle":"The little words that glue a sentence together","glueHeroSub":"200 glue words — connectors, adverbs, particles, fillers and casual ↔ polite pairs. Each card gives a one-line plain meaning and a real example.","glueHeroStats":"200 glue words · 5 categories · 15 sample words","glueCountTpl":"{n} words","glueMetaHint":"15 sample words open to try · 185 more with Pro","glueMetaPro":"All 200 glue words unlocked with Pro","glueDataNote":"One-line meanings and examples are shown in English.","glueProNoteT":"Unlock the other 185 glue words with Pro","glueProNoteS":"15 sample words are open to try — 185 more across 5 categories.","glueLockAria":"Unlock this word and 184 more with MalPop Pro","glueGuideTitle":"🔎 What is it? — plain and simple","glueCat_connector":"Connectors","glueCat_adverb":"Adverbs","glueCat_particle":"Particles","glueCat_filler":"Fillers","glueCat_pair":"Casual ↔ Polite","glueGuide_connector":"Sentence glue — words like でも and だから that stick two sentences together, like glue.","glueGuide_adverb":"A light touch that lightly decorates an action or feeling — like ちょっと or すごく.","glueGuide_particle":"A role tag stuck after a word — like は (topic) or を (object).","glueGuide_filler":"A natural cushion word while you get your words out — like えっと or まあ.","glueGuide_pair":"The same word as casual and polite side by side — けど ↔ ですけど.","glueEasyTag":"💡 In plain words","glueExTag":"🗣️ Example","glueCasualTag":"😎 Casual","gluePoliteTag":"🙇 Polite","glueEmpty":"No glue words match that filter.","gsHintV2":"One search across Vocab · Survival · Patterns (3,000) · Business · Humor · Natural · Glue Words · Dialects · Anime vs Real · Vibe · Rizz."},"ko":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 연결어 (200)","gsTypeGlue":"연결어","glueHeroKicker":"🔗 연결어 200 · 접속사·부사·조사·추임새·반말↔존댓말","glueHeroTitle":"문장을 이어 주는 작은 말들","glueHeroSub":"연결어 200개 — 접속사·부사·조사·추임새, 반말 ↔ 존댓말 짝까지. 카드마다 한 줄 쉬운 뜻풀이와 실전 예문이 있어요.","glueHeroStats":"연결어 200개 · 5개 분류 · 샘플 15개","glueCountTpl":"{n}개","glueMetaHint":"샘플 15개는 지금 열려 있어요 · 185개는 Pro로","glueMetaPro":"Pro로 200개 연결어 모두 열림","glueDataNote":"한 줄 뜻풀이와 예문은 영어로 표시됩니다.","glueProNoteT":"Pro로 나머지 185개 연결어 잠금 해제","glueProNoteS":"샘플 15개가 열려 있어요 — 5개 분류에 185개가 더 있어요.","glueLockAria":"MalPop Pro로 이 단어와 나머지 184개를 잠금 해제하세요","glueGuideTitle":"🔎 이게 뭐예요? — 딱딱한 용어 없이 쉽게","glueCat_connector":"접속사","glueCat_adverb":"부사","glueCat_particle":"조사","glueCat_filler":"추임새","glueCat_pair":"반말 ↔ 존댓말","glueGuide_connector":"문장 사이를 이어 주는 '풀(접착제) 같은 말'","glueGuide_adverb":"동작·느낌을 '살짝 꾸며 주는 말'","glueGuide_particle":"단어 뒤에 붙는 '역할 꼬리표'","glueGuide_filler":"말 꺼낼 때 숨 돌리는 '자연스러운 쿠션 말'","glueGuide_pair":"같은 말을 반말과 존댓말로 나란히 — けど ↔ ですけど","glueEasyTag":"💡 쉬운 뜻풀이","glueExTag":"🗣️ 실전 예문","glueCasualTag":"😎 반말","gluePoliteTag":"🙇 존댓말","glueEmpty":"이 분류에는 연결어가 없어요.","gsHintV2":"어휘 · 생존 · 패턴(3,000) · 비즈니스 · 유머 · 자연 · 연결어 · 방언 · 애니 vs 실제 · 바이브 · Rizz를 한 번에 검색."},"zh":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 連接詞 (200)","gsTypeGlue":"連接詞","glueHeroKicker":"🔗 連接詞 200 · 連接詞・副詞・助詞・語助詞・常體↔敬體","glueHeroTitle":"把句子黏在一起的小詞","glueHeroSub":"200 個連接詞——連接詞、副詞、助詞、語助詞，還有常體 ↔ 敬體的對照。每張卡都有一行白話意思和一個實例。","glueHeroStats":"200 個連接詞 · 5 類 · 15 個試看","glueCountTpl":"{n} 個","glueMetaHint":"15 個試看已開放 · 其餘 185 個以 Pro 解鎖","glueMetaPro":"Pro 已解鎖全部 200 個連接詞","glueDataNote":"一行意思與例句以英文顯示。","glueProNoteT":"以 Pro 解鎖其餘 185 個連接詞","glueProNoteS":"15 個試看已開放 — 其餘 185 個橫跨 5 個分類。","glueLockAria":"以 MalPop Pro 解鎖這個詞與其餘 184 個","glueGuideTitle":"🔎 這是什麼？——用白話說清楚","glueCat_connector":"連接詞","glueCat_adverb":"副詞","glueCat_particle":"助詞","glueCat_filler":"語助詞","glueCat_pair":"常體 ↔ 敬體","glueGuide_connector":"把句子黏在一起的「膠水詞」——像 でも、だから 這樣連接兩句的詞。","glueGuide_adverb":"輕輕點綴動作或感覺的「小修飾詞」——像 ちょっと、すごく。","glueGuide_particle":"貼在詞後面的「角色標籤」——像 は（主題）、を（受詞）。","glueGuide_filler":"開口時用來緩衝的「自然墊語」——像 えっと、まあ。","glueGuide_pair":"同一個詞的常體與敬體並排——けど ↔ ですけど。","glueEasyTag":"💡 白話意思","glueExTag":"🗣️ 實際例句","glueCasualTag":"😎 常體","gluePoliteTag":"🙇 敬體","glueEmpty":"沒有符合篩選的連接詞。","gsHintV2":"一次搜尋詞彙 · 生存 · 模式（3,000）· 商業 · 幽默 · 自然 · 連接詞 · 方言 · 動漫與現實 · 氛圍 · Rizz。"},"es":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Conectores (200)","gsTypeGlue":"Conectores","glueHeroKicker":"🔗 CONECTORES · 200 CONECTORES, ADVERBIOS Y PARTÍCULAS","glueHeroTitle":"Las palabritas que unen la frase","glueHeroSub":"200 palabras de enlace: conectores, adverbios, partículas, muletillas y pares informal ↔ formal. Cada tarjeta trae una explicación sencilla en una línea y un ejemplo real.","glueHeroStats":"200 palabras de enlace · 5 categorías · 15 de muestra","glueCountTpl":"{n} palabras","glueMetaHint":"15 palabras de muestra abiertas para probar · 185 más con Pro","glueMetaPro":"Las 200 palabras de enlace desbloqueadas con Pro","glueDataNote":"Las explicaciones y los ejemplos se muestran en inglés.","glueProNoteT":"Desbloquea las otras 185 palabras de enlace con Pro","glueProNoteS":"15 palabras de muestra abiertas para probar — 185 más en 5 categorías.","glueLockAria":"Desbloquea esta palabra y 184 más con MalPop Pro","glueGuideTitle":"🔎 ¿Qué es? — en palabras sencillas","glueCat_connector":"Conectores","glueCat_adverb":"Adverbios","glueCat_particle":"Partículas","glueCat_filler":"Muletillas","glueCat_pair":"Informal ↔ Formal","glueGuide_connector":"El pegamento de la frase: palabras como でも y だから que unen dos frases, como cola.","glueGuide_adverb":"Un toque ligero que decora una acción o un sentimiento: como ちょっと o すごく.","glueGuide_particle":"Una etiqueta de papel pegada tras una palabra: como は (tema) o を (objeto).","glueGuide_filler":"Una palabra cojín natural mientras empiezas a hablar: como えっと o まあ.","glueGuide_pair":"La misma palabra en informal y formal, lado a lado: けど ↔ ですけど.","glueEasyTag":"💡 En palabras sencillas","glueExTag":"🗣️ Ejemplo","glueCasualTag":"😎 Informal","gluePoliteTag":"🙇 Formal","glueEmpty":"Ninguna palabra coincide con ese filtro.","gsHintV2":"Una búsqueda en Vocab · Supervivencia · Patrones (3000) · Negocios · Humor · Natural · Conectores · Dialectos · Anime vs Real · Vibra · Rizz."},"vi":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Từ nối (200)","gsTypeGlue":"Từ nối","glueHeroKicker":"🔗 TỪ NỐI · 200 TỪ NỐI, TRẠNG TỪ & TRỢ TỪ","glueHeroTitle":"Những từ nhỏ nối câu lại với nhau","glueHeroSub":"200 từ nối — từ nối, trạng từ, trợ từ, từ đệm và các cặp thân mật ↔ lịch sự. Mỗi thẻ có một dòng nghĩa bình thường và một ví dụ thực tế.","glueHeroStats":"200 từ nối · 5 nhóm · 15 từ xem thử","glueCountTpl":"{n} từ","glueMetaHint":"15 từ xem thử · 185 từ nữa với Pro","glueMetaPro":"Đã mở khóa cả 200 từ nối với Pro","glueDataNote":"Nghĩa một dòng và ví dụ được hiển thị bằng tiếng Anh.","glueProNoteT":"Mở khóa 185 từ nối còn lại với Pro","glueProNoteS":"15 từ xem thử đang mở — 185 từ nữa thuộc 5 nhóm.","glueLockAria":"Mở khóa từ này và 184 từ nữa với MalPop Pro","glueGuideTitle":"🔎 Đây là gì? — nói thật đơn giản","glueCat_connector":"Từ nối","glueCat_adverb":"Trạng từ","glueCat_particle":"Trợ từ","glueCat_filler":"Từ đệm","glueCat_pair":"Thân mật ↔ Lịch sự","glueGuide_connector":"Keo dính của câu — những từ như でも, だから nối hai câu lại với nhau.","glueGuide_adverb":"Một nét nhẹ tô điểm cho hành động hay cảm xúc — như ちょっと, すごく.","glueGuide_particle":"Nhãn vai trò dán sau một từ — như は (chủ đề) hay を (tân ngữ).","glueGuide_filler":"Từ đệm tự nhiên khi bạn bắt đầu nói — như えっと, まあ.","glueGuide_pair":"Cùng một từ ở dạng thân mật và lịch sự đặt cạnh nhau — けど ↔ ですけど.","glueEasyTag":"💡 Nghĩa đơn giản","glueExTag":"🗣️ Ví dụ","glueCasualTag":"😎 Thân mật","gluePoliteTag":"🙇 Lịch sự","glueEmpty":"Không có từ nối nào khớp bộ lọc đó.","gsHintV2":"Một tìm kiếm trên Vocab · Survival · Patterns (3.000) · Kinh doanh · Hài hước · Tự nhiên · Từ nối · Phương ngữ · Anime vs Real · Vibe · Rizz."},"th":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 คำเชื่อม (200)","gsTypeGlue":"คำเชื่อม","glueHeroKicker":"🔗 คำเชื่อม · 200 คำเชื่อม คำวิเศษณ์ และคำช่วย","glueHeroTitle":"คำเล็ก ๆ ที่คอยเชื่อมประโยคเข้าด้วยกัน","glueHeroSub":"200 คำเชื่อม — คำเชื่อม คำวิเศษณ์ คำช่วย คำเติม และคู่กันเอง ↔ สุภาพ แต่ละการ์ดมีคำอธิบายสั้น ๆ หนึ่งบรรทัดและตัวอย่างจริง","glueHeroStats":"200 คำเชื่อม · 5 หมวด · 15 ตัวอย่าง","glueCountTpl":"{n} คำ","glueMetaHint":"15 คำตัวอย่างเปิดให้ลอง · อีก 185 ด้วย Pro","glueMetaPro":"ปลดล็อกครบทั้ง 200 คำเชื่อมด้วย Pro","glueDataNote":"คำอธิบายและตัวอย่างแสดงเป็นภาษาอังกฤษ","glueProNoteT":"ปลดล็อกอีก 185 คำเชื่อมด้วย Pro","glueProNoteS":"15 คำตัวอย่างเปิดให้ลอง — อีก 185 อยู่ใน 5 หมวด","glueLockAria":"ปลดล็อกคำนี้และอีก 184 ด้วย MalPop Pro","glueGuideTitle":"🔎 นี่คืออะไร? — อธิบายแบบง่าย ๆ","glueCat_connector":"คำเชื่อม","glueCat_adverb":"คำวิเศษณ์","glueCat_particle":"คำช่วย","glueCat_filler":"คำเติม","glueCat_pair":"กันเอง ↔ สุภาพ","glueGuide_connector":"กาวเชื่อมประโยค — คำอย่าง でも หรือ だから ที่เชื่อมสองประโยคเข้าด้วยกัน","glueGuide_adverb":"คำที่คอยแต่งการกระทำหรือความรู้สึกเบา ๆ — อย่าง ちょっと หรือ すごく","glueGuide_particle":"ป้ายบอกบทบาทที่ต่อท้ายคำ — อย่าง は (หัวเรื่อง) หรือ を (กรรม)","glueGuide_filler":"คำถ่วงเวลาธรรมชาติตอนเริ่มพูด — อย่าง えっと หรือ まあ","glueGuide_pair":"คำเดียวกันในแบบกันเองและสุภาพวางเคียงกัน — けど ↔ ですけど","glueEasyTag":"💡 ความหมายแบบง่าย","glueExTag":"🗣️ ตัวอย่าง","glueCasualTag":"😎 กันเอง","gluePoliteTag":"🙇 สุภาพ","glueEmpty":"ไม่มีคำเชื่อมที่ตรงกับตัวกรองนี้","gsHintV2":"การค้นหาครั้งเดียวทั่วทั้งคำศัพท์ · การเอาชีวิตรอด · รูปแบบ (3,000) · ธุรกิจ · อารมณ์ขัน · เป็นธรรมชาติ · คำเชื่อม · ภาษาถิ่น · อะนิเมะเทียบกับเรื่องจริง · กลิ่นอาย · Rizz"},"fr":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Mots-liens (200)","gsTypeGlue":"Mots-liens","glueHeroKicker":"🔗 MOTS-LIENS · 200 CONNECTEURS, ADVERBES ET PARTICULES","glueHeroTitle":"Les petits mots qui collent la phrase","glueHeroSub":"200 mots-liens — connecteurs, adverbes, particules, tics de langage et paires familier ↔ poli. Chaque carte donne une explication simple en une ligne et un exemple réel.","glueHeroStats":"200 mots-liens · 5 catégories · 15 aperçus","glueCountTpl":"{n} mots","glueMetaHint":"15 mots d'aperçu à essayer · 185 de plus avec Pro","glueMetaPro":"Les 200 mots-liens débloqués avec Pro","glueDataNote":"Les explications et les exemples sont affichés en anglais.","glueProNoteT":"Débloquez les 185 autres mots-liens avec Pro","glueProNoteS":"15 mots d'aperçu ouverts à l'essai — 185 de plus dans 5 catégories.","glueLockAria":"Débloquez ce mot et 184 autres avec MalPop Pro","glueGuideTitle":"🔎 C'est quoi ? — en mots simples","glueCat_connector":"Connecteurs","glueCat_adverb":"Adverbes","glueCat_particle":"Particules","glueCat_filler":"Tics de langage","glueCat_pair":"Familier ↔ Poli","glueGuide_connector":"La colle de la phrase — des mots comme でも ou だから qui relient deux phrases, comme de la colle.","glueGuide_adverb":"Une touche légère qui décore une action ou un sentiment — comme ちょっと ou すごく.","glueGuide_particle":"Une étiquette de rôle collée après un mot — comme は (thème) ou を (objet).","glueGuide_filler":"Un mot coussin naturel quand on commence à parler — comme えっと ou まあ.","glueGuide_pair":"Le même mot en familier et en poli côte à côte — けど ↔ ですけど.","glueEasyTag":"💡 En mots simples","glueExTag":"🗣️ Exemple","glueCasualTag":"😎 Familier","gluePoliteTag":"🙇 Poli","glueEmpty":"Aucun mot ne correspond à ce filtre.","gsHintV2":"Une recherche dans Vocabulaire · Survie · Modèles (3 000) · Affaires · Humour · Naturel · Mots-liens · Dialectes · Anime vs Réel · Ambiance · Rizz."},"de":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Bindewörter (200)","gsTypeGlue":"Bindewörter","glueHeroKicker":"🔗 BINDEWÖRTER · 200 KONNEKTOREN, ADVERBIEN & PARTIKELN","glueHeroTitle":"Die kleinen Wörter, die einen Satz zusammenkleben","glueHeroSub":"200 Bindewörter — Konnektoren, Adverbien, Partikeln, Füllwörter und Paare Umgang ↔ Höflich. Jede Karte gibt eine einfache Erklärung in einer Zeile und ein echtes Beispiel.","glueHeroStats":"200 Bindewörter · 5 Kategorien · 15 Proben","glueCountTpl":"{n} Wörter","glueMetaHint":"15 Probenwörter zum Ausprobieren · 185 weitere mit Pro","glueMetaPro":"Alle 200 Bindewörter mit Pro freigeschaltet","glueDataNote":"Erklärungen und Beispiele werden auf Englisch angezeigt.","glueProNoteT":"Die anderen 185 Bindewörter mit Pro freischalten","glueProNoteS":"15 Probenwörter sind offen zum Ausprobieren — 185 weitere in 5 Kategorien.","glueLockAria":"Dieses Wort und 184 weitere mit MalPop Pro freischalten","glueGuideTitle":"🔎 Was ist das? — ganz einfach erklärt","glueCat_connector":"Konnektoren","glueCat_adverb":"Adverbien","glueCat_particle":"Partikeln","glueCat_filler":"Füllwörter","glueCat_pair":"Umgang ↔ Höflich","glueGuide_connector":"Der Satz-Kleber — Wörter wie でも und だから, die zwei Sätze wie Kleber verbinden.","glueGuide_adverb":"Ein leichter Pinselstrich, der eine Handlung oder ein Gefühl schmückt — wie ちょっと oder すごく.","glueGuide_particle":"Ein Rollen-Etikett hinter einem Wort — wie は (Thema) oder を (Objekt).","glueGuide_filler":"Ein natürliches Polsterwort, wenn du anfängst zu sprechen — wie えっと oder まあ.","glueGuide_pair":"Dasselbe Wort umgangssprachlich und höflich nebeneinander — けど ↔ ですけど.","glueEasyTag":"💡 Einfach erklärt","glueExTag":"🗣️ Beispiel","glueCasualTag":"😎 Umgang","gluePoliteTag":"🙇 Höflich","glueEmpty":"Keine Wörter passen zu diesem Filter.","gsHintV2":"Eine Suche in Vokabeln · Überleben · Muster (3.000) · Business · Humor · Natürlich · Bindewörter · Dialekte · Anime vs Real · Vibe · Rizz."},"id":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Kata Sambung (200)","gsTypeGlue":"Kata Sambung","glueHeroKicker":"🔗 KATA SAMBUNG · 200 KATA SAMBUNG, KATA KETERANGAN & PARTIKEL","glueHeroTitle":"Kata-kata kecil yang menyambung kalimat","glueHeroSub":"200 kata sambung — kata sambung, kata keterangan, partikel, kata pengisi, dan pasangan santai ↔ sopan. Tiap kartu memberi penjelasan singkat satu baris dan contoh nyata.","glueHeroStats":"200 kata sambung · 5 kategori · 15 contoh","glueCountTpl":"{n} kata","glueMetaHint":"15 kata contoh bisa dicoba · 185 lagi dengan Pro","glueMetaPro":"Semua 200 kata sambung terbuka dengan Pro","glueDataNote":"Penjelasan dan contoh ditampilkan dalam bahasa Inggris.","glueProNoteT":"Buka 185 kata sambung lainnya dengan Pro","glueProNoteS":"15 kata contoh terbuka untuk dicoba — 185 lagi di 5 kategori.","glueLockAria":"Buka kata ini dan 184 lainnya dengan MalPop Pro","glueGuideTitle":"🔎 Apa ini? — dijelaskan dengan sederhana","glueCat_connector":"Kata Sambung","glueCat_adverb":"Kata Keterangan","glueCat_particle":"Partikel","glueCat_filler":"Kata Pengisi","glueCat_pair":"Santai ↔ Sopan","glueGuide_connector":"Perekat kalimat — kata seperti でも dan だから yang menyambung dua kalimat, seperti lem.","glueGuide_adverb":"Sentuhan ringan yang menghiasi tindakan atau perasaan — seperti ちょっと atau すごく.","glueGuide_particle":"Label peran yang menempel setelah kata — seperti は (topik) atau を (objek).","glueGuide_filler":"Kata bantalan alami saat mulai berbicara — seperti えっと atau まあ.","glueGuide_pair":"Kata yang sama dalam bentuk santai dan sopan berdampingan — けど ↔ ですけど.","glueEasyTag":"💡 Arti sederhana","glueExTag":"🗣️ Contoh","glueCasualTag":"😎 Santai","gluePoliteTag":"🙇 Sopan","glueEmpty":"Tidak ada kata sambung yang cocok dengan filter itu.","gsHintV2":"Satu pencarian di Vocab · Survival · Pola (3.000) · Bisnis · Humor · Natural · Kata Sambung · Dialek · Anime vs Nyata · Vibe · Rizz."},"pt":{"wpText":"jp.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.4","tabConnectors":"🔗 Conectivos (200)","gsTypeGlue":"Conectivos","glueHeroKicker":"🔗 CONECTIVOS · 200 CONECTIVOS, ADVÉRBIOS E PARTÍCULAS","glueHeroTitle":"As palavrinhas que colam a frase","glueHeroSub":"200 conectivos — conectivos, advérbios, partículas, muletas e pares informal ↔ formal. Cada carta traz uma explicação simples em uma linha e um exemplo real.","glueHeroStats":"200 conectivos · 5 categorias · 15 amostras","glueCountTpl":"{n} palavras","glueMetaHint":"15 palavras de amostra abertas para testar · 185 mais com Pro","glueMetaPro":"As 200 palavras liberadas com Pro","glueDataNote":"As explicações e os exemplos são exibidos em inglês.","glueProNoteT":"Libere os outros 185 conectivos com Pro","glueProNoteS":"15 palavras de amostra abertas para testar — 185 mais em 5 categorias.","glueLockAria":"Libere esta palavra e mais 184 com MalPop Pro","glueGuideTitle":"🔎 O que é? — em palavras simples","glueCat_connector":"Conectivos","glueCat_adverb":"Advérbios","glueCat_particle":"Partículas","glueCat_filler":"Muletas","glueCat_pair":"Informal ↔ Formal","glueGuide_connector":"A cola da frase — palavras como でも e だから que ligam duas frases, como cola.","glueGuide_adverb":"Um toque leve que enfeita uma ação ou um sentimento — como ちょっと ou すごく.","glueGuide_particle":"Uma etiqueta de papel colada depois de uma palavra — como は (tema) ou を (objeto).","glueGuide_filler":"Uma palavra-coxim natural quando você começa a falar — como えっと ou まあ.","glueGuide_pair":"A mesma palavra no informal e no formal lado a lado — けど ↔ ですけど.","glueEasyTag":"💡 Em palavras simples","glueExTag":"🗣️ Exemplo","glueCasualTag":"😎 Informal","gluePoliteTag":"🙇 Formal","glueEmpty":"Nenhuma palavra corresponde a esse filtro.","gsHintV2":"Uma pesquisa em Vocab · Sobrevivência · Padrões (3.000) · Negócios · Humor · Natural · Conectivos · Dialetos · Anime vs Real · Vibe · Rizz."}};
  LANGS.forEach(function (l) {
    if (!I18N_V23[l]) return;
    Object.keys(I18N_V23[l]).forEach(function (k) { I18N[l][k] = I18N_V23[l][k]; });
    I18N[l].proNoteConnectors = (I18N[l].glueProNoteT || '') + ' ' + (I18N[l].glueProNoteS || '');
  });

  /* ═══════════════ v2.5 i18n — 📚 Vocab 5,000 · 🃏 3D swipe flashcard (10 UI languages) ═══════════════ */
  var I18N_V25 = {"en":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 categories · {voc} high-frequency words. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves · 🃏 flips into 3D flashcards.","vocModeList":"📋 List","vocModeFlash":"🃏 Flashcard","vocFlashConfused":"Still confused","vocFlashGotIt":"Got it!","vocFlashSwipeHint":"← Still confused · Got it! →","vocFlashSwipeAria":"Swipe the card left for Still confused, right for Got it — or use the ← → keys","vocFlashShuffle":"🔀 Shuffle","vocFlashAuto":"▶ Auto-play","vocFlashAutoStop":"⏸ Stop auto-play","vocFlashProgAria":"Card progress","vocFlashToolsAria":"Flashcard tools","vocFlashAddedSrs":"Added to Review Notebook — see you again tomorrow.","vocFlashGotItToast":"Got it! Next card →","vocFlashFlipHint":"Tap to flip","vocFlashPrev":"Previous card","vocFlashNext":"Next card","vocViewAria":"Vocabulary view"},"ko":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30개 카테고리 · 고빈도 단어 {voc}개. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐ 저장 · 🃏 3D 플래시카드.","vocModeList":"📋 목록","vocModeFlash":"🃏 플래시카드","vocFlashConfused":"아직 헷갈려","vocFlashGotIt":"외웠어!","vocFlashSwipeHint":"← 아직 헷갈려 · 외웠어! →","vocFlashSwipeAria":"카드를 왼쪽으로 밀면 아직 헷갈려, 오른쪽으로 밀면 외웠어로 넘어가요 — ← → 키도 돼요","vocFlashShuffle":"🔀 셔플","vocFlashAuto":"▶ 자동 재생","vocFlashAutoStop":"⏸ 자동 재생 멈춤","vocFlashProgAria":"카드 진행","vocFlashToolsAria":"플래시카드 도구","vocFlashAddedSrs":"복습 노트북에 담았어요 — 내일 다시 만나요.","vocFlashGotItToast":"외웠어! 다음 카드 →","vocFlashFlipHint":"탭해서 뒤집기","vocFlashPrev":"이전 카드","vocFlashNext":"다음 카드","vocViewAria":"단어장 보기"},"zh":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 個分類 · {voc} 個高頻字。點 🔊 聽單字，再用 1.0x／0.8x 聽例句。⭐ 收藏 · 🃏 切換 3D 單字卡。","vocModeList":"📋 列表","vocModeFlash":"🃏 單字卡","vocFlashConfused":"還不太熟","vocFlashGotIt":"記住了！","vocFlashSwipeHint":"← 還不太熟 · 記住了！ →","vocFlashSwipeAria":"卡片向左滑是「還不太熟」，向右滑是「記住了！」— 也可用 ← → 鍵操作","vocFlashShuffle":"🔀 隨機排序","vocFlashAuto":"▶ 自動播放","vocFlashAutoStop":"⏸ 停止自動播放","vocFlashProgAria":"卡片進度","vocFlashToolsAria":"單字卡工具","vocFlashAddedSrs":"已加入複習筆記本 — 明天再見一次。","vocFlashGotItToast":"記住了！下一張 →","vocFlashFlipHint":"點一下翻面","vocFlashPrev":"上一張","vocFlashNext":"下一張","vocViewAria":"單字庫檢視"},"es":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 categorías · {voc} palabras frecuentes. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda · 🃏 tarjetas 3D.","vocModeList":"📋 Lista","vocModeFlash":"🃏 Tarjeta","vocFlashConfused":"Aún dudo","vocFlashGotIt":"¡Lo sé!","vocFlashSwipeHint":"← Aún dudo · ¡Lo sé! →","vocFlashSwipeAria":"Desliza la tarjeta a la izquierda para «Aún dudo» y a la derecha para «¡Lo sé!» — también puedes usar ← →","vocFlashShuffle":"🔀 Mezclar","vocFlashAuto":"▶ Reproducción auto","vocFlashAutoStop":"⏸ Detener auto","vocFlashProgAria":"Progreso de tarjetas","vocFlashToolsAria":"Herramientas de tarjetas","vocFlashAddedSrs":"Añadida al cuaderno de repaso — nos vemos mañana.","vocFlashGotItToast":"¡Lo sé! Siguiente tarjeta →","vocFlashFlipHint":"Toca para girar","vocFlashPrev":"Tarjeta anterior","vocFlashNext":"Tarjeta siguiente","vocViewAria":"Vista de vocabulario"},"vi":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 chủ đề · {voc} từ thường gặp. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở 1.0x hoặc 0.8x. ⭐ lưu · 🃏 thẻ 3D.","vocModeList":"📋 Danh sách","vocModeFlash":"🃏 Thẻ nhớ","vocFlashConfused":"Còn phân vân","vocFlashGotIt":"Đã thuộc!","vocFlashSwipeHint":"← Còn phân vân · Đã thuộc! →","vocFlashSwipeAria":"Vuốt thẻ sang trái nếu còn phân vân, sang phải nếu đã thuộc — hoặc dùng phím ← →","vocFlashShuffle":"🔀 Xáo trộn","vocFlashAuto":"▶ Tự động phát","vocFlashAutoStop":"⏸ Dừng tự động","vocFlashProgAria":"Tiến độ thẻ","vocFlashToolsAria":"Công cụ thẻ nhớ","vocFlashAddedSrs":"Đã vào Sổ ôn tập — mai gặp lại nhé.","vocFlashGotItToast":"Đã thuộc! Thẻ tiếp theo →","vocFlashFlipHint":"Chạm để lật","vocFlashPrev":"Thẻ trước","vocFlashNext":"Thẻ tiếp","vocViewAria":"Chế độ xem từ vựng"},"th":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 หมวด · {voc} คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังประโยคตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึก · 🃏 บัตรคำ 3D","vocModeList":"📋 รายการ","vocModeFlash":"🃏 แฟลชการ์ด","vocFlashConfused":"ยังไม่แน่ใจ","vocFlashGotIt":"จำได้แล้ว!","vocFlashSwipeHint":"← ยังไม่แน่ใจ · จำได้แล้ว! →","vocFlashSwipeAria":"ปัดการ์ดไปทางซ้ายสำหรับยังไม่แน่ใจ ไปทางขวาสำหรับจำได้แล้ว — หรือใช้ปุ่ม ← →","vocFlashShuffle":"🔀 สุ่ม","vocFlashAuto":"▶ เล่นอัตโนมัติ","vocFlashAutoStop":"⏸ หยุดเล่นอัตโนมัติ","vocFlashProgAria":"ความคืบหน้าการ์ด","vocFlashToolsAria":"เครื่องมือแฟลชการ์ด","vocFlashAddedSrs":"เพิ่มในสมุดทบทวนแล้ว — เจอกันพรุ่งนี้","vocFlashGotItToast":"จำได้แล้ว! การ์ดถัดไป →","vocFlashFlipHint":"แตะเพื่อพลิก","vocFlashPrev":"การ์ดก่อนหน้า","vocFlashNext":"การ์ดถัดไป","vocViewAria":"มุมมองคำศัพท์"},"fr":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 catégories · {voc} mots fréquents. Touchez 🔊 pour entendre le mot, puis l’exemple à 1.0x ou 0.8x. ⭐ garde · 🃏 cartes 3D.","vocModeList":"📋 Liste","vocModeFlash":"🃏 Flashcard","vocFlashConfused":"Encore hésitant","vocFlashGotIt":"C’est acquis !","vocFlashSwipeHint":"← Encore hésitant · C’est acquis ! →","vocFlashSwipeAria":"Glisse la carte à gauche pour Encore hésitant, à droite pour C’est acquis ! — ou utilise les touches ← →","vocFlashShuffle":"🔀 Mélanger","vocFlashAuto":"▶ Lecture auto","vocFlashAutoStop":"⏸ Arrêter l’auto","vocFlashProgAria":"Progression des cartes","vocFlashToolsAria":"Outils de cartes","vocFlashAddedSrs":"Ajouté au carnet de révision — à demain.","vocFlashGotItToast":"C’est acquis ! Carte suivante →","vocFlashFlipHint":"Appuie pour retourner","vocFlashPrev":"Carte précédente","vocFlashNext":"Carte suivante","vocViewAria":"Vue du vocabulaire"},"de":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 Kategorien · {voc} häufige Wörter. Tippe 🔊 für das Wort und höre dann den Beispielsatz bei 1.0x oder 0.8x. ⭐ speichert · 🃏 3D-Karteikarten.","vocModeList":"📋 Liste","vocModeFlash":"🃏 Karteikarte","vocFlashConfused":"Noch unsicher","vocFlashGotIt":"Gelernt!","vocFlashSwipeHint":"← Noch unsicher · Gelernt! →","vocFlashSwipeAria":"Wische die Karte links für Noch unsicher, rechts für Gelernt — oder nutze ← →","vocFlashShuffle":"🔀 Mischen","vocFlashAuto":"▶ Autoplay","vocFlashAutoStop":"⏸ Autoplay stoppen","vocFlashProgAria":"Kartenfortschritt","vocFlashToolsAria":"Karteikarten-Werkzeuge","vocFlashAddedSrs":"Zum Wiederholungsheft hinzugefügt — bis morgen.","vocFlashGotItToast":"Gelernt! Nächste Karte →","vocFlashFlipHint":"Tippen zum Umdrehen","vocFlashPrev":"Vorherige Karte","vocFlashNext":"Nächste Karte","vocViewAria":"Wortschatz-Ansicht"},"id":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 kategori · {voc} kata yang sering dipakai. Ketuk 🔊 untuk mendengar katanya, lalu contohnya di 1.0x atau 0.8x. ⭐ simpan · 🃏 kartu flash 3D.","vocModeList":"📋 Daftar","vocModeFlash":"🃏 Kartu Flash","vocFlashConfused":"Masih bingung","vocFlashGotIt":"Sudah hafal!","vocFlashSwipeHint":"← Masih bingung · Sudah hafal! →","vocFlashSwipeAria":"Geser kartu ke kiri untuk Masih bingung, ke kanan untuk Sudah hafal — atau pakai tombol ← →","vocFlashShuffle":"🔀 Acak","vocFlashAuto":"▶ Putar otomatis","vocFlashAutoStop":"⏸ Hentikan otomatis","vocFlashProgAria":"Kemajuan kartu","vocFlashToolsAria":"Alat kartu flash","vocFlashAddedSrs":"Masuk Buku Ulasan — ketemu lagi besok.","vocFlashGotItToast":"Sudah hafal! Kartu berikutnya →","vocFlashFlipHint":"Ketuk untuk membalik","vocFlashPrev":"Kartu sebelumnya","vocFlashNext":"Kartu berikutnya","vocViewAria":"Tampilan kosakata"},"pt":{"wpText":"jp.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.5","vocSub":"30 categorias · {voc} palavras frequentes. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1.0x ou 0.8x. ⭐ guarda · 🃏 cartões 3D.","vocModeList":"📋 Lista","vocModeFlash":"🃏 Cartão Flash","vocFlashConfused":"Ainda confuso","vocFlashGotIt":"Decorei!","vocFlashSwipeHint":"← Ainda confuso · Decorei! →","vocFlashSwipeAria":"Deslize o cartão para a esquerda para Ainda confuso e para a direita para Decorei — ou use ← →","vocFlashShuffle":"🔀 Embaralhar","vocFlashAuto":"▶ Reprodução automática","vocFlashAutoStop":"⏸ Parar automático","vocFlashProgAria":"Progresso dos cartões","vocFlashToolsAria":"Ferramentas de cartões","vocFlashAddedSrs":"Adicionado ao caderno de revisão — até amanhã.","vocFlashGotItToast":"Decorei! Próximo cartão →","vocFlashFlipHint":"Toque para virar","vocFlashPrev":"Cartão anterior","vocFlashNext":"Próximo cartão","vocViewAria":"Visualização do vocabulário"}};
  LANGS.forEach(function (l) {
    if (!I18N_V25[l]) return;
    Object.keys(I18N_V25[l]).forEach(function (k) { I18N[l][k] = I18N_V25[l][k]; });
  });


  /* ═══════════════ v2.7 i18n — 📚 Vocab 7,000 (50 categories) · 🧳 Survival 3,000 (29 situations) · 🧩 Patterns 4,000 · 16,000 search · 🔊 smart voice ═══════════════ */
  var I18N_V27 = {"en": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 categories · {voc} high-frequency words. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves · 🃏 flips into 3D flashcards.", "survSub": "29 real-life situations · {surv} phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.", "ttsNoVoice": "No voice is available on this device — read the romaji aloud instead."}, "ko": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "40개 카테고리 · 고빈도 단어 {voc}개. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐ 저장 · 🃏 3D 플래시카드.", "survSub": "실생활 19가지 상황 · {surv}문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.", "ttsNoVoice": "이 기기에서 쓸 수 있는 음성이 없어요 — 로마자를 소리 내어 읽어 보세요."}, "zh": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 個分類 · {voc} 個高頻字。點 🔊 聽單字，再用 1.0x／0.8x 聽例句。⭐ 收藏 · 🃏 切換 3D 單字卡。", "survSub": "29 種實用情境 · {surv} 句。點 🔊 聽發音、🐢 慢速、⭐ 收藏到自己的清單。", "ttsNoVoice": "這台裝置上沒有可用的語音 — 請試著把羅馬拼音念出來。"}, "es": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 categorías · {voc} palabras frecuentes. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda · 🃏 tarjetas 3D.", "survSub": "29 situaciones reales · {surv} frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.", "ttsNoVoice": "No hay voces disponibles en este dispositivo: lee el romaji en voz alta."}, "vi": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 chủ đề · {voc} từ thường gặp. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở tốc độ 1.0x hoặc 0.8x. ⭐ lưu · 🃏 thẻ 3D.", "survSub": "29 tình huống thực tế · {surv} câu. Chạm 🔊 để nghe, 🐢 để nghe chậm, ⭐ để lưu lại.", "ttsNoVoice": "Thiết bị này không có giọng đọc khả dụng — hãy đọc to romaji thay thế."}, "th": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 หมวด · {voc} คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังประโยคตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึก · 🃏 บัตรคำ 3D", "survSub": "29 สถานการณ์จริง · {surv} ประโยค แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึกไว้ดูทีหลัง", "ttsNoVoice": "อุปกรณ์นี้ไม่มีเสียงอ่านที่ใช้ได้ — ลองอ่านโรมาจิออกเสียงแทน"}, "fr": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 catégories · {voc} mots fréquents. Touchez 🔊 pour entendre le mot, puis l’exemple à 1.0x ou 0.8x. ⭐ garde · 🃏 cartes 3D.", "survSub": "29 situations réelles · {surv} phrases. Touchez 🔊 pour écouter, 🐢 pour le ralenti, ⭐ pour garder pour plus tard.", "ttsNoVoice": "Aucune voix n’est disponible sur cet appareil — lisez le romaji à voix haute à la place."}, "de": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 Kategorien · {voc} häufige Wörter. Tippe 🔊 für das Wort und höre dann den Beispielsatz bei 1.0x oder 0.8x. ⭐ speichert · 🃏 3D-Karteikarten.", "survSub": "29 echte Situationen · {surv} Sätze. Tippe 🔊 zum Anhören, 🐢 für langsam, ⭐ zum Speichern.", "ttsNoVoice": "Auf diesem Gerät ist keine Stimme verfügbar — lies stattdessen das Romaji laut vor."}, "id": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 kategori · {voc} kata yang sering dipakai. Ketuk 🔊 untuk mendengar katanya, lalu contohnya di 1.0x atau 0.8x. ⭐ simpan · 🃏 kartu flash 3D.", "survSub": "29 situasi nyata · {surv} frasa. Ketuk 🔊 untuk mendengar, 🐢 untuk lambat, ⭐ untuk menyimpan.", "ttsNoVoice": "Tidak ada suara yang tersedia di perangkat ini — baca romajinya dengan lantang saja."}, "pt": {"wpText": "jp.malpop.com · v2.7", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7", "vocSub": "50 categorias · {voc} palavras frequentes. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1.0x ou 0.8x. ⭐ guarda · 🃏 cartões 3D.", "survSub": "29 situações reais · {surv} frases. Toque em 🔊 para ouvir, 🐢 para lento e ⭐ para guardar.", "ttsNoVoice": "A voz não está disponível neste aparelho — leia o romaji em voz alta."}};
  LANGS.forEach(function (l) {
    if (!I18N_V27[l]) return;
    Object.keys(I18N_V27[l]).forEach(function (k) { I18N[l][k] = I18N_V27[l][k]; });
  });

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
    var ext = window.MALPOP_JP_PATTERNS_EXT;
    if (ext && ext.items && ext.items.length) {
      var haveId = {}; items.forEach(function (it) { haveId[it.id] = true; });
      ext.items.forEach(function (it) { if (it && it.id && !haveId[it.id]) items.push(it); });
    }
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
  /* 🃏 v2.5 — data-vocab-ext1k.js (Vocab 4,000 → 5,000, +10 categories × 100): lazy-loaded the first time the Vocab tab or 🔍 search needs it. */
  var vocExtLoading = false, vocExtWaiters = [];
  function vocExtLoaded() {
    var ps = window.MALPOP_JP_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext1k-1000') return true;
    return false;
  }
  function ensureVocabExt(cb) {
    if (vocExtLoaded()) { if (cb) cb(); return; }
    if (cb) vocExtWaiters.push(cb);
    if (vocExtLoading) return;
    vocExtLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-vocab-ext1k.js'; sc.async = true;
    sc.onload = function () {
      vocExtLoading = false;
      vocCache = null; gsCache = null; srsPoolCache = {};
      parityAfterLoad();
      var ws = vocExtWaiters; vocExtWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext]', e); } });
      if (state.tab === 'vocab') renderVocab();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { vocExtLoading = false; console.error('MalPop Japanese: data-vocab-ext1k.js failed to load'); };
    document.head.appendChild(sc);
  }

  /* 📚 v2.6 — data-vocab-ext2k.js (+10 categories × 100): lazy-loaded the first time the Vocab tab or 🔍 search needs it. */
  var vocExt2Loading = false, vocExt2Waiters = [];
  function vocExt2Loaded() {
    var ps = window.MALPOP_JP_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext2k-1000') return true;
    return false;
  }
  function ensureVocabExt2(cb) {
    if (vocExt2Loaded()) { if (cb) cb(); return; }
    if (cb) vocExt2Waiters.push(cb);
    if (vocExt2Loading) return;
    vocExt2Loading = true;
    var sc = document.createElement('script');
    sc.src = 'data-vocab-ext2k.js'; sc.async = true;
    sc.onload = function () {
      vocExt2Loading = false;
      vocCache = null; gsCache = null; srsPoolCache = {};
      parityAfterLoad();
      var ws = vocExt2Waiters; vocExt2Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext2k]', e); } });
      if (state.tab === 'vocab') renderVocab();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { vocExt2Loading = false; console.error('MalPop Japanese: data-vocab-ext2k.js failed to load'); };
    document.head.appendChild(sc);
  }
  /* 🧳 v2.6 — data-survival-pack6.js (+10 categories × 100): lazy-loaded the first time the Survival tab or 🔍 search needs it. */
  var survExtLoading = false, survExtWaiters = [];
  function survExtLoaded() {
    var ps = window.MALPOP_JP_SURVIVAL_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'pack6-1000') return true;
    return false;
  }
  function ensureSurvivalExt(cb) {
    if (survExtLoaded()) { if (cb) cb(); return; }
    if (cb) survExtWaiters.push(cb);
    if (survExtLoading) return;
    survExtLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-survival-pack6.js'; sc.async = true;
    sc.onload = function () {
      survExtLoading = false;
      survCache = null; gsCache = null; srsPoolCache = {};
      parityAfterLoad();
      var ws = survExtWaiters; survExtWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[survival-pack6]', e); } });
      if (state.tab === 'survival') renderSurv();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { survExtLoading = false; console.error('MalPop Japanese: data-survival-pack6.js failed to load'); };
    document.head.appendChild(sc);
  }

  /* 📚 v2.7 — data-vocab-ext3k.js (+1,000 words · 10 categories × 100 → 7,000): lazy-loaded the first time the Vocab tab or 🔍 search needs it. */
  var vocExt3Loading = false, vocExt3Waiters = [];
  function vocExt3Loaded() {
    var ps = window.MALPOP_JP_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext3k-1000') return true;
    return false;
  }
  function ensureVocabExt3(cb) {
    if (vocExt3Loaded()) { if (cb) cb(); return; }
    if (cb) vocExt3Waiters.push(cb);
    if (vocExt3Loading) return;
    vocExt3Loading = true;
    var sc = document.createElement('script');
    sc.src = 'data-vocab-ext3k.js'; sc.async = true;
    sc.onload = function () {
      vocExt3Loading = false;
      vocCache = null; gsCache = null; srsPoolCache = {};
      parityAfterLoad();
      var ws = vocExt3Waiters; vocExt3Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext3k]', e); } });
      if (state.tab === 'vocab') renderVocab();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { vocExt3Loading = false; console.error('MalPop Japanese: data-vocab-ext3k.js failed to load'); };
    document.head.appendChild(sc);
  }
  /* 🧳 v2.7 — data-survival-pack7.js (+1,000 phrases · 10 categories × 100 → 3,000): lazy-loaded the first time the Survival tab or 🔍 search needs it. */
  var survExt2Loading = false, survExt2Waiters = [];
  function survExt2Loaded() {
    var ps = window.MALPOP_JP_SURVIVAL_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'pack7-1000') return true;
    return false;
  }
  function ensureSurvivalExt2(cb) {
    if (survExt2Loaded()) { if (cb) cb(); return; }
    if (cb) survExt2Waiters.push(cb);
    if (survExt2Loading) return;
    survExt2Loading = true;
    var sc = document.createElement('script');
    sc.src = 'data-survival-pack7.js'; sc.async = true;
    sc.onload = function () {
      survExt2Loading = false;
      survCache = null; gsCache = null; srsPoolCache = {};
      parityAfterLoad();
      var ws = survExt2Waiters; survExt2Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[survival-pack7]', e); } });
      if (state.tab === 'survival') renderSurv();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { survExt2Loading = false; console.error('MalPop Japanese: data-survival-pack7.js failed to load'); };
    document.head.appendChild(sc);
  }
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

  /* ═══════════════ 🔊 SAMPLE native MP3 map (audio/sample/*.mp3 · 357 clips · Kore · 157 (v2.6) + 200 core-200 (2026-12-30: Survival +100 · Patterns +100) 24 kHz mono 48 kbps −16 LUFS)
     First-exposure SAMPLE cards across the site — Kana first 5 hiragana + 5 katakana × (sound + word) ·
     Vocab 40 categories × first word · Survival 19 situations × first phrase · Patterns 3 levels × first 2 × 2 examples ·
     Vibe 3 sets × 3 temperatures · Rizz 5 groups · Dialects 8 regions × (Tokyo + dialect) · Anime vs Real 4 × 2 ·
     Glue Words 5 categories · Places 5 · J-Food 4 · Business 5 · Humor 6 · Literal vs Natural 5 —
     maps the exact card text (data-speak / data-loop3) → audio/sample/<id>.mp3.
     MP3-first playback (playbackRate 1.0x / 0.8x / 0.75x, pitch preserved); any missing/failed clip falls back to Web Speech ja-JP TTS.
     +12,514 clips (2026-12-30…2027-01-01 · wave 1 500 + wave 2 1,000 + wave 3 1,000 + wave 4 1,000 + 🔗 Glue word 14 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 + wave 13 1,000) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS). ═══════════════ */
  var SAMPLE_AUDIO_BASE = 'audio/sample/';
  var SAMPLE_AUDIO_MAP = {
    "あ": "kana-hira-01.mp3",
    "あめ": "kana-hira-01-word.mp3",
    "い": "kana-hira-02.mp3",
    "いぬ": "kana-hira-02-word.mp3",
    "う": "kana-hira-03.mp3",
    "うみ": "kana-hira-03-word.mp3",
    "え": "kana-hira-04.mp3",
    "えき": "kana-hira-04-word.mp3",
    "お": "kana-hira-05.mp3",
    "おにぎり": "kana-hira-05-word.mp3",
    "ア": "kana-kata-01.mp3",
    "アイス": "kana-kata-01-word.mp3",
    "イ": "kana-kata-02.mp3",
    "イタリア": "kana-kata-02-word.mp3",
    "ウ": "kana-kata-03.mp3",
    "ウィスキー": "kana-kata-03-word.mp3",
    "エ": "kana-kata-04.mp3",
    "エレベーター": "kana-kata-04-word.mp3",
    "オ": "kana-kata-05.mp3",
    "オレンジ": "kana-kata-05-word.mp3",
    "ご飯": "voc-food-01.mp3",
    "お金": "voc-shop-01.mp3",
    "駅": "voc-place-01.mp3",
    "食べる": "voc-verb-01.mp3",
    "大きい": "voc-adj-01.mp3",
    "時間": "voc-time-01.mp3",
    "家": "voc-home-01.mp3",
    "病院": "voc-health-01.mp3",
    "人": "voc-people-01.mp3",
    "仕事": "voc-work-01.mp3",
    "起床": "voc-daily-01.mp3",
    "旅先": "voc-travel-01.mp3",
    "商談": "voc-biz-01.mp3",
    "拡散": "voc-sns-01.mp3",
    "スキンケア": "voc-beauty-01.mp3",
    "一目惚れ": "voc-love-01.mp3",
    "服薬": "voc-med-01.mp3",
    "初詣": "voc-culture-01.mp3",
    "見直す": "voc-verbadj-01.mp3",
    "顔が広い": "voc-idiom-01.mp3",
    "区役所": "voc-seikatsu-01.mp3",
    "出入国在留管理局": "voc-gaikoku-01.mp3",
    "天気": "voc-jlpt45-01.mp3",
    "状況": "voc-jlpt32-01.mp3",
    "ツアー": "voc-ryokou-01.mp3",
    "大盛り": "voc-shokuji-01.mp3",
    "アルバイト": "voc-shigoto-01.mp3",
    "いらっしゃる": "voc-keigo-01.mp3",
    "推し": "voc-trend-01.mp3",
    "天気予報": "voc-tenki-01.mp3",
    "ぐらぐら": "voc-onoma-01.mp3",
    "講義": "voc-school-01.mp3",
    "仲介手数料": "voc-rent-01.mp3",
    "菜箸": "voc-cook-01.mp3",
    "野球": "voc-sport-01.mp3",
    "子犬": "voc-pet-01.mp3",
    "タイヤ": "voc-car-01.mp3",
    "ギター": "voc-music-01.mp3",
    "ゲーム": "voc-game-01.mp3",
    "母子手帳": "voc-kids-01.mp3",
    "すみません、トイレはどこですか。": "sv-conv-01.mp3",
    "二人です。": "sv-dining-01.mp3",
    "すみません、駅はどこですか。": "sv-train-01.mp3",
    "試着してもいいですか。": "sv-shop-01.mp3",
    "チェックインをお願いします。": "sv-hotel-01.mp3",
    "こんにちは。": "sv-emg-01.mp3",
    "チェックインカウンターはどこですか。": "sv-airport-01.mp3",
    "近くに病院はありますか。": "sv-clinic-01.mp3",
    "予約をお願いします。": "sv-reserve-01.mp3",
    "地震です。大きな地震です。": "sv-disaster-01.mp3",
    "郵便局はどこですか。": "sv-delivery-01.mp3",
    "銀行はどこですか。": "sv-bank-01.mp3",
    "ゴミの出し方を教えてください。": "sv-gomi-01.mp3",
    "温泉はどこですか。": "sv-onsen-01.mp3",
    "美容室の予約をしたいです。": "sv-salon-01.mp3",
    "警察を呼んでもらえますか。": "sv-police-01.mp3",
    "携帯電話を契約したいです。": "sv-mobile-01.mp3",
    "今夜居酒屋に行きませんか。": "sv-izakaya-01.mp3",
    "引っ越しをしたいです。": "sv-moving-01.mp3",
    "私は学生です。": "pt-001-ex1.mp3",
    "これはお土産です。": "pt-001-ex2.mp3",
    "水をください。": "pt-002-ex1.mp3",
    "このお菓子を三つください。": "pt-002-ex2.mp3",
    "富士山に行きたいです。": "pt-061-ex1.mp3",
    "渋谷に行きたいです。": "pt-061-ex2.mp3",
    "東京駅へはどう行けばいいですか。": "pt-062-ex1.mp3",
    "このホテルへはどう行けばいいですか。": "pt-062-ex2.mp3",
    "写真を撮ってもいいでしょうか。": "pt-121-ex1.mp3",
    "こちらに座ってもいいでしょうか。": "pt-121-ex2.mp3",
    "少し待っていただけますか。": "pt-122-ex1.mp3",
    "もう一度説明していただけますか。": "pt-122-ex2.mp3",
    "久しぶり！元気だった？": "vb-001-lv0.mp3",
    "お久しぶりです。お元気でしたか。": "vb-001-lv1.mp3",
    "ご無沙汰しております。お変わりありませんか。": "vb-001-lv2.mp3",
    "コーヒー、ひとつ。": "vb-006-lv0.mp3",
    "コーヒーをひとつお願いします。": "vb-006-lv1.mp3",
    "コーヒーをひとついただけますか。": "vb-006-lv2.mp3",
    "これ、いくら？": "vb-011-lv0.mp3",
    "これはいくらですか。": "vb-011-lv1.mp3",
    "こちらはおいくらでございますか。": "vb-011-lv2.mp3",
    "笑顔がかわいいね。": "rz-cute-01.mp3",
    "連絡くれると、ちょっと嬉しい。": "rz-crush-01.mp3",
    "その笑顔、ずるいよ。": "rz-flirting-01.mp3",
    "好きです。付き合ってください。": "rz-confess-01.mp3",
    "今日、会えて嬉しい。": "rz-couple-01.mp3",
    "ありがとうございます": "dl-osaka-tokyo.mp3",
    "おおきに": "dl-osaka-dial.mp3",
    "いらっしゃいませ": "dl-kyoto-tokyo.mp3",
    "おこしやす": "dl-kyoto-dial.mp3",
    "でも": "dl-hakata-tokyo.mp3",
    "ばってん": "dl-hakata-dial.mp3",
    "とても": "dl-hokkaido-tokyo.mp3",
    "なまら": "dl-hokkaido-dial.mp3",
    "お久しぶりですね": "dl-nagoya-tokyo.mp3",
    "やっとかめだなも": "dl-nagoya-dial.mp3",
    "とてもおいしいですね": "dl-hiroshima-tokyo.mp3",
    "ぶちうまいのう": "dl-hiroshima-dial.mp3",
    "こんにちは、元気ですか": "dl-okinawa-tokyo.mp3",
    "はいさい、元気やいびーん？": "dl-okinawa-dial.mp3",
    "そうですね": "dl-tohoku-tokyo.mp3",
    "んだ、んだ": "dl-tohoku-dial.mp3",
    "な、なんだってー!?": "an-an-01-anime.mp3",
    "え、マジで?": "an-an-01-real.mp3",
    "おい、相棒!": "an-an-02-anime.mp3",
    "ねえ、ちょっと": "an-an-02-real.mp3",
    "一生の不覚…!": "an-an-03-anime.mp3",
    "すみませんでした": "an-an-03-real.mp3",
    "す、好きです!付き合ってください!": "an-an-04-anime.mp3",
    "今度、ごはんでもどうですか?": "an-an-04-real.mp3",
    "この店は安いですけど、おいしいです。": "gl-connector-01.mp3",
    "やっぱり、家が一番安心します。": "gl-adverb-01.mp3",
    "えっと、名前は何でしたっけ。": "gl-filler-01.mp3",
    "この服、かわいいけど、高いね。": "gl-pair-01.mp3",
    "おみくじはどこで引けますか。": "pl-pl-01.mp3",
    "山頂まで何分かかりますか。": "pl-pl-06.mp3",
    "天守閣の入場券を二枚ください。": "pl-pl-09.mp3",
    "お土産におすすめのお菓子はどれですか。": "pl-pl-16.mp3",
    "鹿せんべいはどこで買えますか。": "pl-pl-19.mp3",
    "ラーメンを一つ、味玉トッピングでお願いします。": "jf-jf-01.mp3",
    "おすすめのにぎりを六貫でお願いします。": "jf-jf-04.mp3",
    "豚玉を一人前、マヨネーズ多めでお願いします。": "jf-jf-08.mp3",
    "とりあえず生を三つと、おすすめの前菜をお願いします。": "jf-jf-11.mp3",
    "お世話になっております。田中商事の山田です。": "bz-email-01.mp3",
    "それでは、会議を始めさせていただきます。": "bz-meeting-01.mp3",
    "お忙しいところ恐れ入りますが、来週の火曜日はいかがでしょうか。": "bz-schedule-01.mp3",
    "ご検討いただき、ありがとうございます。": "bz-negotiation-01.mp3",
    "はじめまして。営業部の佐藤と申します。": "bz-titles-01.mp3",
    "考えておきます。": "hm-softno-01.mp3",
    "すごいですね…": "hm-irony-01.mp3",
    "それ、本気で言ってる？": "hm-banter-01.mp3",
    "空気を読んで。": "hm-kuuki-01.mp3",
    "顔が広い。": "hm-idiom-01.mp3",
    "今度ご飯でも行きましょう。": "hm-social-01.mp3",
    "先生に伺いました。": "lt-honorific-01.mp3",
    "私は映画を見ました。": "lt-wordorder-01.mp3",
    "病院に行きます。": "lt-vocab-01.mp3",
    "お疲れさまです。": "lt-idiom-01.mp3",
    "これ、温めてもらえますか。": "sv-conv-02.mp3",
    "袋をお願いします。": "sv-conv-03.mp3",
    "袋はいりません。": "sv-conv-04.mp3",
    "空いてる席はありますか。": "sv-dining-02.mp3",
    "おすすめのメニューは何ですか。": "sv-dining-03.mp3",
    "これは辛いですか。": "sv-dining-04.mp3",
    "新宿駅へはどう行けばいいですか。": "sv-train-02.mp3",
    "この電車、渋谷に行きますか。": "sv-train-03.mp3",
    "何番線ですか。": "sv-train-04.mp3",
    "別のサイズはありますか。": "sv-shop-02.mp3",
    "大きいサイズはありますか。": "sv-shop-03.mp3",
    "これの色違いはありますか。": "sv-shop-04.mp3",
    "予約しています。": "sv-hotel-02.mp3",
    "荷物を預かってもらえますか。": "sv-hotel-03.mp3",
    "チェックアウトは何時ですか。": "sv-hotel-04.mp3",
    "おはようございます。": "sv-emg-02.mp3",
    "こんばんは。": "sv-emg-03.mp3",
    "はじめまして、名前はリーです。": "sv-emg-04.mp3",
    "セルフレジはどこですか。": "sv2-conv-01.mp3",
    "電子レンジを使ってもいいですか。": "sv2-conv-02.mp3",
    "予約していませんが、入れますか。": "sv2-dining-01.mp3",
    "お通しは何ですか。": "sv2-dining-02.mp3",
    "ICカードはどこで買えますか。": "sv2-train-01.mp3",
    "このICカードにチャージしたいです。": "sv2-train-02.mp3",
    "免税にはパスポートが必要ですか。": "sv2-shop-01.mp3",
    "これは免税の対象ですか。": "sv2-shop-02.mp3",
    "チェックイン前に荷物を預けてもいいですか。": "sv2-hotel-01.mp3",
    "チェックアウト後に荷物を預かってもらえますか。": "sv2-hotel-02.mp3",
    "近くに薬局はありますか。": "sv2-emg-01.mp3",
    "風邪薬を買いたいです。": "sv2-emg-02.mp3",
    "この近くに深夜まで開いているコンビニはありますか。": "sv3-conv-01.mp3",
    "夜中にATMを使いたいです。": "sv3-conv-02.mp3",
    "コーヒーマシンの使い方を教えてください。": "sv3-conv-03.mp3",
    "温かい飲み物はどこにありますか。": "sv3-conv-04.mp3",
    "居酒屋を予約したいです。": "sv3-dining-01.mp3",
    "深夜まで営業している居酒屋はありますか。": "sv3-dining-02.mp3",
    "飲み放題のコースはありますか。": "sv3-dining-03.mp3",
    "一人でも入れますか。": "sv3-dining-04.mp3",
    "新幹線の指定席を取りたいです。": "sv3-train-01.mp3",
    "のぞみの自由席は混んでいますか。": "sv3-train-02.mp3",
    "この切符で新幹線に乗れますか。": "sv3-train-03.mp3",
    "新幹線の車内でお弁当を食べてもいいですか。": "sv3-train-04.mp3",
    "ドン・キホーテはどこにありますか。": "sv3-shop-01.mp3",
    "ドン・キホーテは何時まで開いていますか。": "sv3-shop-02.mp3",
    "免税カウンターはどこですか。": "sv3-shop-03.mp3",
    "免税の最低金額はいくらですか。": "sv3-shop-04.mp3",
    "露天風呂は何時までですか。": "sv3-hotel-01.mp3",
    "大浴場に入る時に注意することはありますか。": "sv3-hotel-02.mp3",
    "タオルは浴場に持っていけますか。": "sv3-hotel-03.mp3",
    "温泉に入る前に体を洗います。": "sv3-hotel-04.mp3",
    "近くの診療所を教えてください。": "sv3-emg-01.mp3",
    "英語の話せるお医者さんはいますか。": "sv3-emg-02.mp3",
    "今日診てもらえますか。": "sv3-emg-03.mp3",
    "保険証を持っていません。": "sv3-emg-04.mp3",
    "新商品はどれですか。": "sv4-conv-01.mp3",
    "このおにぎりは何味ですか。": "sv4-conv-02.mp3",
    "お弁当を二つください。": "sv4-conv-03.mp3",
    "サンドイッチはありますか。": "sv4-conv-04.mp3",
    "席を予約したいです。": "sv4-dining-01.mp3",
    "カウンター席でもいいです。": "sv4-dining-02.mp3",
    "四人用の席はありますか。": "sv4-dining-03.mp3",
    "この店は何料理ですか。": "sv4-dining-04.mp3",
    "この電車は大阪駅に止まりますか。": "sv4-train-01.mp3",
    "快速電車は何番線ですか。": "sv4-train-02.mp3",
    "特急券はどこで買えますか。": "sv4-train-03.mp3",
    "指定席を二枚お願いします。": "sv4-train-04.mp3",
    "これは試供品ですか。": "sv4-shop-01.mp3",
    "この商品は在庫がありますか。": "sv4-shop-02.mp3",
    "他の店舗にもありますか。": "sv4-shop-03.mp3",
    "取り置きはできますか。": "sv4-shop-04.mp3",
    "部屋の予約を確認したいです。": "sv4-hotel-01.mp3",
    "二人部屋はありますか。": "sv4-hotel-02.mp3",
    "禁煙ルームはありますか。": "sv4-hotel-03.mp3",
    "部屋から富士山が見えますか。": "sv4-hotel-04.mp3",
    "お久しぶりです。": "sv4-emg-01.mp3",
    "お元気ですか。": "sv4-emg-02.mp3",
    "いただきます。": "sv4-emg-03.mp3",
    "いってきます。": "sv4-emg-04.mp3",
    "窓側の席に座りたいです。": "sv5-airport-02.mp3",
    "通路側の席でも大丈夫です。": "sv5-airport-03.mp3",
    "荷物をここに預けます。": "sv5-airport-04.mp3",
    "荷物を受け取ってもらえますか。": "sv5-hotel-01.mp3",
    "チェックインの時間より早く着きました。": "sv5-hotel-02.mp3",
    "早めにチェックインできますか。": "sv5-hotel-03.mp3",
    "部屋は何階ですか。": "sv5-hotel-04.mp3",
    "お店は何時までですか。": "sv5-dining-01.mp3",
    "予約は必要ですか。": "sv5-dining-02.mp3",
    "予約なしでも入れますか。": "sv5-dining-03.mp3",
    "二人ですが、待ち時間はどのくらいですか。": "sv5-dining-04.mp3",
    "これはどこにありますか。": "sv5-conv-01.mp3",
    "お手洗いを借りてもいいですか。": "sv5-conv-02.mp3",
    "お湯をもらえますか。": "sv5-conv-03.mp3",
    "電子レンジで温めてもらえますか。": "sv5-conv-04.mp3",
    "新幹線の切符を買いたいです。": "sv5-train-01.mp3",
    "東京まで新幹線で何時間かかりますか。": "sv5-train-02.mp3",
    "この新幹線は博多まで行きますか。": "sv5-train-03.mp3",
    "指定席と自由席、どちらが安いですか。": "sv5-train-04.mp3",
    "英語の話せる医者はいますか。": "sv5-clinic-02.mp3",
    "予約をしたいです。": "sv5-clinic-03.mp3",
    "今日は予約なしでも診てもらえますか。": "sv5-clinic-04.mp3",
    "トイレはどこですか。": "pt-003-ex1.mp3",
    "駅はどこですか。": "pt-003-ex2.mp3",
    "大阪までいくらですか。": "pt-063-ex1.mp3",
    "空港までいくらですか。": "pt-063-ex2.mp3",
    "写真を撮っていただけないでしょうか。": "pt-123-ex1.mp3",
    "この住所を教えていただけないでしょうか。": "pt-123-ex2.mp3",
    "新しいかばんがほしいです。": "pt-004-ex1.mp3",
    "もっと時間がほしいです。": "pt-004-ex2.mp3",
    "駅まで何分ですか。": "pt-064-ex1.mp3",
    "バスで何分ですか。": "pt-064-ex2.mp3",
    "ここに署名してくださいますか。": "pt-124-ex1.mp3",
    "少し手伝ってくださいますか。": "pt-124-ex2.mp3",
    "寿司を食べたいです。": "pt-005-ex1.mp3",
    "日本へ行きたいです。": "pt-005-ex2.mp3",
    "駅の近くにありますか。": "pt-065-ex1.mp3",
    "このホテルの近くにありますか。": "pt-065-ex2.mp3",
    "ご返信いただければ幸いです。": "pt-125-ex1.mp3",
    "確認していただければ幸いです。": "pt-125-ex2.mp3",
    "写真を撮ってもいいですか。": "pt-006-ex1.mp3",
    "ここに座ってもいいですか。": "pt-006-ex2.mp3",
    "このお土産はどこで買えますか。": "pt-066-ex1.mp3",
    "切符はどこで買えますか。": "pt-066-ex2.mp3",
    "ただいま準備しております。": "pt-126-ex1.mp3",
    "部屋で待っております。": "pt-126-ex2.mp3",
    "もう一度言ってください。": "pt-007-ex1.mp3",
    "ここに名前を書いてください。": "pt-007-ex2.mp3",
    "お酒はどこにありますか。": "pt-067-ex1.mp3",
    "お茶はどこにありますか。": "pt-067-ex2.mp3",
    "先に予約しておきます。": "pt-127-ex1.mp3",
    "お湯を沸かしておきます。": "pt-127-ex2.mp3",
    "ここで写真を撮らないでください。": "pt-008-ex1.mp3",
    "心配しないでください。": "pt-008-ex2.mp3",
    "これを見せてください。": "pt-068-ex1.mp3",
    "メニューを見せてください。": "pt-068-ex2.mp3",
    "財布を忘れてしまいました。": "pt-128-ex1.mp3",
    "ケーキを全部食べてしまいました。": "pt-128-ex2.mp3",
    "今、電車を待っています。": "pt-009-ex1.mp3",
    "彼は東京に住んでいます。": "pt-009-ex2.mp3",
    "このコートを試着してもいいですか。": "pt-069-ex1.mp3",
    "この靴を試着してもいいですか。": "pt-069-ex2.mp3",
    "日本語で話してみます。": "pt-129-ex1.mp3",
    "この料理を食べてみます。": "pt-129-ex2.mp3",
    "昨日、映画を見ました。": "pt-010-ex1.mp3",
    "昼ご飯を食べましたか。": "pt-010-ex2.mp3",
    "Mサイズはありますか。": "pt-070-ex1.mp3",
    "もっと大きいサイズはありますか。": "pt-070-ex2.mp3",
    "一度行ってみたいです。": "pt-130-ex1.mp3",
    "着物を着てみたいです。": "pt-130-ex2.mp3",
    "お酒は飲みません。": "pt-011-ex1.mp3",
    "今日は行きません。": "pt-011-ex2.mp3",
    "このシャツの色違いはありますか。": "pt-071-ex1.mp3",
    "このバッグの色違いはありますか。": "pt-071-ex2.mp3",
    "薬を飲まなければなりません。": "pt-131-ex1.mp3",
    "明日までに返さなければなりません。": "pt-131-ex2.mp3",
    "もう昼ご飯を食べましたか。": "pt-012-ex1.mp3",
    "昨日は何時に寝ましたか。": "pt-012-ex2.mp3",
    "これを包んでもらえますか。": "pt-072-ex1.mp3",
    "プレゼント用に包んでもらえますか。": "pt-072-ex2.mp3",
    "今日は来なくてもいいです。": "pt-132-ex1.mp3",
    "靴を脱がなくてもいいです。": "pt-132-ex2.mp3",
    "近くにコンビニはありますか。": "pt-013-ex1.mp3",
    "英語のメニューはありますか。": "pt-013-ex2.mp3",
    "りんごを三つください。": "pt-073-ex1.mp3",
    "おにぎりを五つください。": "pt-073-ex2.mp3",
    "もう行かないといけません。": "pt-133-ex1.mp3",
    "傘を持っていかないといけません。": "pt-133-ex2.mp3",
    "日本の料理が好きです。": "pt-014-ex1.mp3",
    "どんな音楽が好きですか。": "pt-014-ex2.mp3",
    "お弁当はまだありますか。": "pt-074-ex1.mp3",
    "扇風機はまだありますか。": "pt-074-ex2.mp3",
    "富士山に登ったことがあります。": "pt-134-ex1.mp3",
    "日本料理を作ったことがあります。": "pt-134-ex2.mp3",
    "苦い薬が嫌いです。": "pt-015-ex1.mp3",
    "混んでいる電車が嫌いです。": "pt-015-ex2.mp3",
    "このチケットは売り切れですか。": "pt-075-ex1.mp3",
    "この商品は売り切れですか。": "pt-075-ex2.mp3",
    "早く寝たほうがいいです。": "pt-135-ex1.mp3",
    "病院に行ったほうがいいです。": "pt-135-ex2.mp3",
    "田中さんは日本語が上手です。": "pt-016-ex1.mp3",
    "とてもお上手ですね。": "pt-016-ex2.mp3",
    "この値段は税込みですか。": "pt-076-ex1.mp3",
    "千円は税込みですか。": "pt-076-ex2.mp3",
    "お酒は飲まないほうがいいです。": "pt-136-ex1.mp3",
    "今夜は出かけないほうがいいです。": "pt-136-ex2.mp3",
    "日本語が少し分かります。": "pt-017-ex1.mp3",
    "この意味が分かりません。": "pt-017-ex2.mp3",
    "ランチはいくらからですか。": "pt-077-ex1.mp3",
    "このプランはいくらからですか。": "pt-077-ex2.mp3",
    "来年、日本へ行くつもりです。": "pt-137-ex1.mp3",
    "今日は家で休むつもりです。": "pt-137-ex2.mp3",
    "部屋にテレビがあります。": "pt-018-ex1.mp3",
    "公園に子どもがいます。": "pt-018-ex2.mp3",
    "これは持ち帰りできますか。": "pt-078-ex1.mp3",
    "ラーメンは持ち帰りできますか。": "pt-078-ex2.mp3",
    "明日、東京へ行く予定です。": "pt-138-ex1.mp3",
    "会議は三時からの予定です。": "pt-138-ex2.mp3",
    "入場料はいくらですか。": "pt-019-ex2.mp3",
    "これを温めてもらえますか。": "pt-079-ex1.mp3",
    "お弁当を温めてもらえますか。": "pt-079-ex2.mp3",
    "明日は雨が降るかもしれません。": "pt-139-ex1.mp3"
  };
  function sampleKey(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (japanese/audio/b2/<id>.mp3 · 12,514 clips · 2026-12-30…2027-01-01 · ja-JP-NanamiNeural · edge-tts)
     1st wave 500: Patterns 250 (125 complete PRO patterns × 2 examples: beginner pt-020 … pt-186 · travel pt-080 … pt-226 ·
       polite pt-140 … pt-180; pt-042 · pt-102 skipped) + Survival 250 (PRO phrases in list order: sv-conv-05 … sv3-train-20).
     2nd wave 1,000: Patterns 500 (250 complete PRO patterns × 2 examples, round-robin continuing the wave-1 cursors:
       beginner pt-187 … pt-354 · travel pt-227 … pt-455 · polite pt-265 … pt-551; pt-251 · pt-434 skipped)
       + Survival 500 (PRO phrases in list order: sv3-train-21 … sv5-clinic-30).
     3rd wave 1,000: Patterns 500 (250 complete PRO patterns × 2 examples, round-robin continuing the wave-2 cursors:
       beginner pt-355 … pt-643 · travel pt-456 … pt-776 · polite pt-552 … pt-905)
       + Survival 500 (PRO phrases in list order: sv5-clinic-31 … sv6-onsen-15).
     4th wave 1,000: Patterns 500 (250 complete PRO patterns × 2 examples, round-robin continuing the wave-3 cursors:
       beginner pt-644 … pt-727 · travel pt-778 … pt-860 · polite pt-906 … pt-988; pt-777 skipped)
       + Survival 500 (PRO phrases in list order: sv6-onsen-16 … sv6-moving-40).
     5th wave 1,000: Patterns 500 (474 PRO patterns, round-robin continuing the wave-4 cursors — 26 remaining 2-example
       PRO patterns × 2 examples (beginner pt-728 … pt-734 · travel pt-861 … pt-867 · polite pt-989 … pt-1000) + 448
       single-example PRO patterns × 1 example (beginner pt-1001 … · travel pt-1801 … · polite pt-1201 …);
       pt-1005 · pt-1904 skipped) + Survival 500 (PRO phrases in list order: sv6-moving-41 … sv7-pets-65).
     6th wave 1,000: Patterns 500 (500 single-example PRO patterns × 1 example, round-robin continuing the wave-5 cursors —
       beginner pt-1153 … pt-1519 · travel pt-1953 … pt-2519 · polite pt-1347 … pt-2712) + Survival 500 (PRO phrases in list order:
       sv7-pets-66 … sv7-camp-90).
     7th wave 1,000: Patterns 990 (990 single-example PRO patterns × 1 example, round-robin continuing the wave-6 cursors —
       beginner pt-1520 … pt-2049 · travel pt-2520 … pt-3449 · polite pt-2713 … pt-3043; pt-2835 skipped) + Survival 10
       (the last PRO phrases: sv7-camp-91 … sv7-camp-100 → Survival PRO 100%).
     8th wave 1,000: Patterns 1,000 (1,000 single-example PRO patterns × 1 example, round-robin continuing the wave-7
       cursors — beginner pt-2050 … pt-3943 · travel pt-3450 … pt-3600 · polite pt-3044 … pt-3200; pt-2081 · pt-2249 skipped)
       + Survival 0 (Survival PRO already 100% in wave 7).
     9th wave 1,000: Patterns 64 (every remaining unmapped PRO example — pt-3944 … pt-4000 + the 7 skipped second examples
       pt-042-ex1 · pt-102-ex2 · pt-139-ex2 · pt-251-ex2 · pt-380-ex2 · pt-434-ex2 · pt-777-ex2 → Patterns PRO 100%)
       + Rizz PRO 178 (rz-cute-05 … rz-couple-40 → Rizz PRO 100%) + Vibe PRO 231 (vb-002-lv0 … vb-100-lv2 → Vibe PRO 100%)
       + Glue PRO 399 (words 220 gl-word-004 … gl-word-200 + examples 179 gl-ex-004 … gl-ex-200 → Glue PRO 100%)
       + Business PRO 117 (jb-005 … jb-140 → Business PRO 100%) + Humor PRO 11 (jh-006 … jh-016 · 244 Humor PRO left for wave 10)
       + Survival 0 (already 100%).
     10th wave 1,000: Places PRO 24 (every remaining PRO phrase pl-02-phrase … pl-30-phrase → Places PRO 100%)
       + J-Food PRO 52 (order 26 + check 26 jf-02-order … jf-30-check → J-Food PRO 100%)
       + Literal PRO 166 (every remaining natural sentence jl-005 … jl-200 — wrong line stays silent by design → Literal PRO 100%)
       + Humor PRO 239 (every remaining unmapped PRO line jh-018 … jh-300 → Humor PRO 100%)
       + Anime PRO 519 (first 261 remaining PRO items an-09 … an-281 · anime + real · 3 already-spoken real lines skipped
       → Anime PRO 261/280 items · an-282 … an-300 (19 items · 38 clips) left for wave 11).
     11th wave 1,000: Anime PRO 38 (every remaining PRO line an-282 … an-300 · anime + real → Anime PRO 100%)
       + Dialects PRO 822 (every remaining unique PRO line — tokyo + dialect · dl-osaka-06-tokyo … dl-tohoku-40-dialect ·
       459 items · 50 duplicate tokyo lines share the first clip · 48 already spoken elsewhere → Dialects PRO 100%)
       + Vocab PRO 140 (first vocabulary batch: 70 PRO items vc-food-06 … vc-shop-30 × word + example · next cursor vc-shop-31)
       · TTS reading = the data's `kana` guide where it differs from the displayed text (558 clips) + 何時→なんじ dict (0) · no retake.
     12th wave 1,000: Vocab PRO 1,000 (next vocabulary batch in pool order — 510 PRO items vc-shop-31 … vc2-place-46 ×
       word + example = 497 words + 503 examples · 20 lines already spoken elsewhere share an earlier clip ·
       shop 65 · place 84 · verb 42 · adj 37 · time 44 · home 45 · health 45 · people 45 · work 45 · food 45 words ·
       next cursor vc2-place-47 · 5,871 words + 5,895 examples (5,915 items) left) · TTS reading = the data's `kana` guide
       where it differs from the displayed text (908 clips) + 何時→なんじ dict (0) · no retake.
     13th wave 1,000: Vocab PRO 1,000 (next vocabulary batch in pool order — 509 PRO items vc2-place-47 … vc3-adj-15 ×
       word + example = 499 words + 501 examples · already-spoken lines across the pool (1,234) share an earlier clip ·
       place 49 · verb 86 · adj 54 · time 43 · home 45 · health 45 · people 43 · work 45 · food 45 · shop 44 words ·
       next cursor vc3-adj-16 · 5,372 words + 5,394 examples (5,406 items) left) · TTS reading = the data's `kana` guide
       where it differs from the displayed text (966 clips) + 何時→なんじ dict (0) · no retake.
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/japanese/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Glue word 14 (2026-12-31): 🔗 Glue Words SAMPLE 15장의 한 단어 — gl-word-001 ですけど · 003 だから · 021 やっぱり · 022 ちょっと · 023 すごく ·
       041 は (TTS만 わ) · 042 が · 043 を · 061 えっと · 062 あのう · 063 まあ · 081 けど · 082-polite ですから · 083-polite ですが
       (でも → 기존 로컬 샘플 dl-hakata-tokyo.mp3 재사용 · だから는 cn-003·cn-082 공용 · 저장소 MP3 추가 0).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 357 clips) FIRST → B2 stream (this map · 12,514 clips) → smart ja-JP TTS.
     Mirror of audio/b2_map.json (12,514 keys). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/japanese/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "これは何ですか。": "pt-020-ex1",
    "日本の代表的な料理は何ですか。": "pt-020-ex2",
    "豚肉は入っていますか。": "pt-080-ex1",
    "ナッツは入っていますか。": "pt-080-ex2",
    "明日は晴れるでしょう。": "pt-140-ex1",
    "それは高いでしょう。": "pt-140-ex2",
    "あの人はだれですか。": "pt-021-ex1",
    "この写真の人はだれですか。": "pt-021-ex2",
    "このカレーは辛いですか。": "pt-081-ex1",
    "このラーメンは辛いですか。": "pt-081-ex2",
    "明日は晴れると思います。": "pt-141-ex1",
    "この店はいいと思います。": "pt-141-ex2",
    "今、何時ですか。": "pt-022-ex1",
    "昼ご飯は何時ですか。": "pt-022-ex2",
    "玉ねぎを抜いてもらえますか。": "pt-082-ex1",
    "氷を抜いてもらえますか。": "pt-082-ex2",
    "彼は明日来ると言っていました。": "pt-142-ex1",
    "先生はもう帰ったと言っていました。": "pt-142-ex2",
    "このレストランはどうですか。": "pt-023-ex1",
    "お茶はどうですか。": "pt-023-ex2",
    "カードでお願いします。": "pt-083-ex1",
    "これでお願いします。": "pt-083-ex2",
    "明日は雪が降るそうです。": "pt-143-ex1",
    "この店は人気があるそうです。": "pt-143-ex2",
    "私の荷物はどれですか。": "pt-024-ex1",
    "おすすめはどれですか。": "pt-024-ex2",
    "アイスコーヒーにしてください。": "pt-084-ex1",
    "二つにしてください。": "pt-084-ex2",
    "このケーキはおいしそうです。": "pt-144-ex1",
    "雨が降りそうです。": "pt-144-ex2",
    "どんな部屋ですか。": "pt-025-ex1",
    "日本の春はどんな季節ですか。": "pt-025-ex2",
    "この帽子は似合いますか。": "pt-085-ex1",
    "この色は似合いますか。": "pt-085-ex2",
    "外は寒いようです。": "pt-145-ex1",
    "誰か来たようです。": "pt-145-ex2",
    "どうして笑っていますか。": "pt-026-ex1",
    "どうして日本へ来ましたか。": "pt-026-ex2",
    "東京タワーはどの駅で降りますか。": "pt-086-ex1",
    "このホテルはどの駅で降りますか。": "pt-086-ex2",
    "風邪みたいです。": "pt-146-ex1",
    "夢みたいです。": "pt-146-ex2",
    "東京から大阪まで新幹線で行きます。": "pt-027-ex1",
    "店は9時から8時まで開いています。": "pt-027-ex2",
    "新宿で乗り換えます。": "pt-087-ex1",
    "次の駅で乗り換えます。": "pt-087-ex2",
    "あの店は安いらしいです。": "pt-147-ex1",
    "田中さんは来ないらしいです。": "pt-147-ex2",
    "パンと牛乳を買いました。": "pt-028-ex1",
    "父と母は旅行中です。": "pt-028-ex2",
    "京都行きはどれですか。": "pt-088-ex1",
    "空港行きはどれですか。": "pt-088-ex2",
    "もっと勉強するべきです。": "pt-148-ex1",
    "約束は守るべきです。": "pt-148-ex2",
    "おみやげに抹茶や和菓子などを買いました。": "pt-029-ex1",
    "机の上に本やペンなどがあります。": "pt-029-ex2",
    "大阪行きの電車は何番線ですか。": "pt-089-ex1",
    "成田空港行きの電車は何番線ですか。": "pt-089-ex2",
    "雨が降っているのに、出かけました。": "pt-149-ex1",
    "薬を飲んだのに、まだ痛いです。": "pt-149-ex2",
    "私も行きます。": "pt-030-ex1",
    "これもください。": "pt-030-ex2",
    "新宿まで何駅ですか。": "pt-090-ex1",
    "空港まで何駅ですか。": "pt-090-ex2",
    "雨が降っているので、出かけません。": "pt-150-ex1",
    "用事があるので、早く帰ります。": "pt-150-ex2",
    "水を一つだけください。": "pt-031-ex1",
    "見ているだけです。": "pt-031-ex2",
    "次のバスは何時に出ますか。": "pt-091-ex1",
    "新幹線は何時に出ますか。": "pt-091-ex2",
    "行きたいけれども、時間がありません。": "pt-151-ex1",
    "高いけれども、買いました。": "pt-151-ex2",
    "駅まで十分ぐらいです。": "pt-032-ex1",
    "三千円ぐらいかかりました。": "pt-032-ex2",
    "この電車は新宿に止まりますか。": "pt-092-ex1",
    "このバスは京都駅に止まりますか。": "pt-092-ex2",
    "この店は安いし、おいしいし、よく行きます。": "pt-152-ex1",
    "今日は時間がないし、お金もないし、家にいます。": "pt-152-ex2",
    "電車よりバスのほうが安いです。": "pt-033-ex1",
    "夏より冬のほうが好きです。": "pt-033-ex2",
    "大阪に着くのは何時ですか。": "pt-093-ex1",
    "東京駅に着くのは何時ですか。": "pt-093-ex2",
    "休みの日は本を読んだり、散歩したりします。": "pt-153-ex1",
    "夜は音楽を聞いたり、テレビを見たりします。": "pt-153-ex2",
    "果物の中でりんごがいちばん好きです。": "pt-034-ex1",
    "日本で富士山がいちばん高い山です。": "pt-034-ex2",
    "レストランを予約したいです。": "pt-094-ex1",
    "部屋を予約したいです。": "pt-094-ex2",
    "音楽を聞きながら勉強します。": "pt-154-ex1",
    "歩きながら話しましょう。": "pt-154-ex2",
    "こっちのほうがいいです。": "pt-035-ex1",
    "赤より青のほうがいいです。": "pt-035-ex2",
    "チケットを一つお願いします。": "pt-095-ex1",
    "これを一つお願いします。": "pt-095-ex2",
    "寝る前に歯を磨きます。": "pt-155-ex1",
    "出かける前に連絡してください。": "pt-155-ex2",
    "春になると、暖かくなります。": "pt-036-ex1",
    "田中さんは先生になりました。": "pt-036-ex2",
    "二泊でお願いします。": "pt-096-ex1",
    "一泊でお願いします。": "pt-096-ex2",
    "ご飯を食べた後で、散歩します。": "pt-156-ex1",
    "授業が終わった後で、図書館に行きます。": "pt-156-ex2",
    "私はコーヒーにします。": "pt-037-ex1",
    "飲み物は何にしますか。": "pt-037-ex2",
    "空いている部屋はありますか。": "pt-097-ex1",
    "七時に空いていますか。": "pt-097-ex2",
    "手を洗ってから、ご飯を食べます。": "pt-157-ex1",
    "宿題をしてから、遊びます。": "pt-157-ex2",
    "明日、京都に行きます。": "pt-038-ex1",
    "昼ご飯を食べに行きます。": "pt-038-ex2",
    "朝ご飯は何時からですか。": "pt-098-ex1",
    "チェックインは何時からですか。": "pt-098-ex2",
    "日本に行くとき、カメラを買いました。": "pt-158-ex1",
    "時間があるとき、映画を見ます。": "pt-158-ex2",
    "会社まで電車で行きます。": "pt-039-ex1",
    "空港まで何で行きますか。": "pt-039-ex2",
    "営業は何時までですか。": "pt-099-ex1",
    "お風呂は何時までですか。": "pt-099-ex2",
    "私にやらせてください。": "pt-159-ex1",
    "ここで写真を撮らせてください。": "pt-159-ex2",
    "東京駅で新幹線に乗ります。": "pt-040-ex1",
    "どの電車に乗ればいいですか。": "pt-040-ex2",
    "自転車を借りたいです。": "pt-100-ex1",
    "車を借りたいです。": "pt-100-ex2",
    "ここに置かせてもらえますか。": "pt-160-ex1",
    "少し考えさせてもらえますか。": "pt-160-ex2",
    "次の駅で降ります。": "pt-041-ex1",
    "新宿でバスを降ります。": "pt-041-ex2",
    "ここに荷物を置いてもいいですか。": "pt-101-ex1",
    "ここに傘を置いてもいいですか。": "pt-101-ex2",
    "ご連絡させていただきます。": "pt-161-ex1",
    "説明させていただきます。": "pt-161-ex2",
    "私は日本語が少しできます。": "pt-043-ex1",
    "ここで写真を撮ることができます。": "pt-043-ex2",
    "タクシーを呼んでもらえますか。": "pt-103-ex1",
    "お医者さんを呼んでもらえますか。": "pt-103-ex2",
    "毎日野菜を食べるようにしています。": "pt-162-ex1",
    "朝早く起きるようにしています。": "pt-162-ex2",
    "英語ができません。": "pt-044-ex1",
    "今日は来ることができません。": "pt-044-ex2",
    "ホテルまで送ってもらえますか。": "pt-104-ex1",
    "駅まで送ってもらえますか。": "pt-104-ex2",
    "日本語が話せるようになりました。": "pt-163-ex1",
    "毎日運動するようになりました。": "pt-163-ex2",
    "日本語を話すのは楽しいです。": "pt-045-ex1",
    "早起きするのは大変です。": "pt-045-ex2",
    "東京駅までお願いします。": "pt-105-ex1",
    "この住所までお願いします。": "pt-105-ex2",
    "忘れないようにしてください。": "pt-164-ex1",
    "毎日薬を飲むようにしてください。": "pt-164-ex2",
    "音楽を聞くのが好きです。": "pt-046-ex1",
    "旅行するのが好きです。": "pt-046-ex2",
    "コンビニに寄りたいです。": "pt-106-ex1",
    "トイレに寄りたいです。": "pt-106-ex2",
    "旅行するためにお金をためています。": "pt-165-ex1",
    "家族のために料理を作ります。": "pt-165-ex2",
    "財布を持ってくるのを忘れました。": "pt-047-ex1",
    "鍵をかけるのを忘れました。": "pt-047-ex2",
    "駅に連れて行ってください。": "pt-107-ex1",
    "病院に連れて行ってください。": "pt-107-ex2",
    "忘れないように、メモします。": "pt-166-ex1",
    "よく聞こえるように、前の席に座りました。": "pt-166-ex2",
    "この漢字の読み方を教えてください。": "pt-048-ex1",
    "おすすめの店を教えてください。": "pt-048-ex2",
    "駅に行く道を教えてください。": "pt-108-ex1",
    "このホテルに行く道を教えてください。": "pt-108-ex2",
    "お金があれば、旅行します。": "pt-167-ex1",
    "安ければ、買います。": "pt-167-ex2",
    "友達を待っています。": "pt-049-ex1",
    "ここでバスを待っています。": "pt-049-ex2",
    "駅はここから歩いて何分ですか。": "pt-109-ex1",
    "お城はここから歩いて何分ですか。": "pt-109-ex2",
    "時間があったら、連絡してください。": "pt-168-ex1",
    "雨が降ったら、行きません。": "pt-168-ex2",
    "トイレを探しています。": "pt-050-ex1",
    "この近くのホテルを探しています。": "pt-050-ex2",
    "カードで払えますか。": "pt-110-ex1",
    "PayPayで払えますか。": "pt-110-ex2",
    "京都なら、桜がきれいです。": "pt-169-ex1",
    "私なら大丈夫です。": "pt-169-ex2",
    "パスポートを持っています。": "pt-051-ex1",
    "現金を持っていますか。": "pt-051-ex2",
    "このクレジットカードは使えますか。": "pt-111-ex1",
    "この券は使えますか。": "pt-111-ex2",
    "雨が降っても、行きます。": "pt-170-ex1",
    "お金を払っても、見られません。": "pt-170-ex2",
    "この店を知っていますか。": "pt-052-ex1",
    "日本の桜を知っていますか。": "pt-052-ex2",
    "小さいサイズはないですか。": "pt-112-ex1",
    "安いのはないですか。": "pt-112-ex2",
    "日本に来たばかりです。": "pt-171-ex1",
    "ご飯を食べたばかりです。": "pt-171-ex2",
    "傘が要りますか。": "pt-053-ex1",
    "現金が要ります。": "pt-053-ex2",
    "財布を忘れました。": "pt-113-ex1",
    "傘を電車に忘れました。": "pt-113-ex2",
    "今から出かけるところです。": "pt-172-ex1",
    "今、食べているところです。": "pt-172-ex2",
    "お水はもういいです。": "pt-054-ex1",
    "ご飯はもういいです。": "pt-054-ex2",
    "パスポートをなくしました。": "pt-114-ex1",
    "スマホをなくしました。": "pt-114-ex2",
    "彼は来るはずです。": "pt-173-ex1",
    "この店は安いはずです。": "pt-173-ex2",
    "大きいサイズがいいです。": "pt-055-ex1",
    "窓側の席がいいです。": "pt-055-ex2",
    "日本のお茶が欲しいんですが。": "pt-115-ex1",
    "大きいスーツケースが欲しいんですが。": "pt-115-ex2",
    "嫌いなわけではありません。": "pt-174-ex1",
    "全部悪いわけではありません。": "pt-174-ex2",
    "頭が痛いです。": "pt-056-ex1",
    "のどが痛いです。": "pt-056-ex2",
    "写真をお願いできますか。": "pt-116-ex1",
    "注文をお願いできますか。": "pt-116-ex2",
    "私がご案内いたします。": "pt-175-ex1",
    "すぐに確認いたします。": "pt-175-ex2",
    "この地図は分かりやすいです。": "pt-057-ex1",
    "この店は入りやすいです。": "pt-057-ex2",
    "これは英語で何と言いますか。": "pt-117-ex1",
    "「おおきに」は英語で何と言いますか。": "pt-117-ex2",
    "よろしければ、こちらをお使いください。": "pt-176-ex1",
    "よろしければ、一緒にどうですか。": "pt-176-ex2",
    "この字は読みにくいです。": "pt-058-ex1",
    "この箸は使いにくいです。": "pt-058-ex2",
    "これはどういう意味ですか。": "pt-118-ex1",
    "「割り勘」はどういう意味ですか。": "pt-118-ex2",
    "恐縮ですが、少しお時間をいただけますか。": "pt-177-ex1",
    "恐縮ですが、確認お願いいたします。": "pt-177-ex2",
    "ソウルに住んでいます。": "pt-059-ex1",
    "日本に住んでいます。": "pt-059-ex2",
    "すみません、もう一度言ってもらえますか。": "pt-119-ex1",
    "ゆっくりもう一度言ってもらえますか。": "pt-119-ex2",
    "先生のおかげで、合格しました。": "pt-178-ex1",
    "皆さんのおかげで、成功しました。": "pt-178-ex2",
    "私はキムと言います。": "pt-060-ex1",
    "これは日本語で何と言いますか。": "pt-060-ex2",
    "京都駅はどこで降りればいいですか。": "pt-120-ex1",
    "このホテルはどこで降りればいいですか。": "pt-120-ex2",
    "お金が千円しかありません。": "pt-179-ex1",
    "一つしか残っていません。": "pt-179-ex2",
    "昨日は寒くなかったです。": "pt-185-ex1",
    "テストは難しくなかったです。": "pt-185-ex2",
    "この店は今日開いていますか。": "pt-225-ex1",
    "博物館は今日開いていますか。": "pt-225-ex2",
    "肉ばかり食べています。": "pt-180-ex1",
    "この店は若い人ばかりです。": "pt-180-ex2",
    "この店は安くておいしいです。": "pt-186-ex1",
    "部屋は広くて明るいです。": "pt-186-ex2",
    "この電車で終点まで乗ります。": "pt-226-ex1",
    "大阪駅まで乗ります。": "pt-226-ex2",
    "お箸をください。": "sv-conv-05",
    "スプーンをもらえますか。": "sv-conv-06",
    "コピー機を使いたいです。": "sv-conv-09",
    "チケットを買いたいです。": "sv-conv-10",
    "ATMはありますか。": "sv-conv-11",
    "お水はどこにありますか。": "sv-conv-12",
    "何時まで開いていますか。": "sv-conv-13",
    "税込みですか。": "sv-conv-14",
    "Suicaで払えますか。": "sv-conv-16",
    "レシートをください。": "sv-conv-17",
    "これ、一つください。": "sv-conv-18",
    "ありがとう、助かりました。": "sv-conv-19",
    "どちらが新しいですか。": "sv-conv-20",
    "辛さを控えめにできますか。": "sv-dining-05",
    "ラーメンを一つお願いします。": "sv-dining-06",
    "麺の硬さは選べますか。": "sv-dining-07",
    "大盛りでお願いします。": "sv-dining-08",
    "生ビールを一つください。": "sv-dining-09",
    "お水をください。": "sv-dining-10",
    "アレルギーがあります。": "sv-dining-11",
    "ベジタリアン用の料理はありますか。": "sv-dining-13",
    "取り皿をください。": "sv-dining-14",
    "お会計をお願いします。": "sv-dining-15",
    "別々に払えますか。": "sv-dining-16",
    "クレジットカードは使えますか。": "sv-dining-17",
    "本当においしかったです。": "sv-dining-18",
    "持ち帰りはできますか。": "sv-dining-19",
    "ごちそうさまでした。": "sv-dining-20",
    "何時に出発しますか。": "sv-train-05",
    "次は何駅ですか。": "sv-train-06",
    "乗り換えは必要ですか。": "sv-train-07",
    "一日乗車券はありますか。": "sv-train-09",
    "この切符は使えますか。": "sv-train-10",
    "東京駅までいくらですか。": "sv-train-12",
    "ここで降ります。": "sv-train-13",
    "歩いて何分ですか。": "sv-train-14",
    "交差点を右に曲がってください。": "sv-train-15",
    "まっすぐ行ってください。": "sv-train-16",
    "この地図の場所はどこですか。": "sv-train-17",
    "道に迷いました。": "sv-train-18",
    "荷物を忘れました。": "sv-train-19",
    "終電は何時ですか。": "sv-train-20",
    "免税はできますか。": "sv-shop-05",
    "免税でお願いします。": "sv-shop-06",
    "免税の手続きはどこですか。": "sv-shop-07",
    "少し安くなりますか。": "sv-shop-09",
    "これ、ください。": "sv-shop-10",
    "現金で払います。": "sv-shop-12",
    "領収書をください。": "sv-shop-13",
    "返品はできますか。": "sv-shop-14",
    "これ、日本語で何と言いますか。": "sv-shop-15",
    "袋をもらえますか。": "sv-shop-16",
    "友人へのお土産です。": "sv-shop-17",
    "もう一度見せてもらえますか。": "sv-shop-18",
    "また来ます。": "sv-shop-20",
    "Wi-Fiのパスワードは何ですか。": "sv-hotel-05",
    "部屋を替えてもらえますか。": "sv-hotel-06",
    "お湯が出ません。": "sv-hotel-07",
    "エアコンの使い方を教えてください。": "sv-hotel-08",
    "タオルをもう一枚ください。": "sv-hotel-09",
    "朝食は何時からですか。": "sv-hotel-10",
    "チェックアウトを延ばせますか。": "sv-hotel-11",
    "これは料金に含まれていますか。": "sv-hotel-12",
    "ルームサービスはありますか。": "sv-hotel-13",
    "タクシーを呼んでください。": "sv-hotel-14",
    "荷物をホテルから送れますか。": "sv-hotel-16",
    "延泊できますか。": "sv-hotel-17",
    "支払いはカードでお願いします。": "sv-hotel-18",
    "部屋の鍵をなくしました。": "sv-hotel-19",
    "ありがとうございました、快適でした。": "sv-hotel-20",
    "日本語が少しだけ話せます。": "sv-emg-05",
    "英語で話してもらえますか。": "sv-emg-06",
    "もう一度、ゆっくり言ってもらえますか。": "sv-emg-07",
    "ありがとうございます。": "sv-emg-08",
    "すみません、助けてください。": "sv-emg-09",
    "救急車を呼んでください!": "sv-emg-10",
    "警察を呼んでください!": "sv-emg-11",
    "病院はどこですか。": "sv-emg-12",
    "気分が悪いです。": "sv-emg-13",
    "財布をなくしました。": "sv-emg-14",
    "大使館に連絡したいです。": "sv-emg-16",
    "日本語がよく分かりません。": "sv-emg-17",
    "大丈夫です。": "sv-emg-18",
    "気をつけて。": "sv-emg-19",
    "また会いましょう。": "sv-emg-20",
    "ホットコーヒーをください。": "sv2-conv-03",
    "おでんを二つください。": "sv2-conv-04",
    "ホットスナックはまだありますか。": "sv2-conv-05",
    "ポイントカードはありません。": "sv2-conv-06",
    "袋は有料ですか。": "sv2-conv-07",
    "お手洗いを借りられますか。": "sv2-conv-08",
    "トイレットペーパーはどこにありますか。": "sv2-conv-09",
    "充電器を買いたいです。": "sv2-conv-10",
    "傘はありますか。": "sv2-conv-11",
    "この券を使いたいです。": "sv2-conv-12",
    "レシートは要りません。": "sv2-conv-13",
    "バーコードが読み取れません。": "sv2-conv-14",
    "店員さんを呼んでもらえますか。": "sv2-conv-15",
    "これ、売り切れですか。": "sv2-conv-16",
    "お箸をもう一膳ください。": "sv2-conv-17",
    "おにぎりはどこにありますか。": "sv2-conv-18",
    "パスポートを見せればいいですか。": "sv2-conv-19",
    "一万円札は使えますか。": "sv2-conv-20",
    "生ビールを二つください。": "sv2-dining-03",
    "ウーロン茶をください。": "sv2-dining-04",
    "ハイボールをください。": "sv2-dining-05",
    "えびとカニは食べられません。": "sv2-dining-06",
    "これは何の肉ですか。": "sv2-dining-07",
    "出汁に魚は入っていますか。": "sv2-dining-08",
    "おすすめのお刺身は何ですか。": "sv2-dining-09",
    "お酒のメニューを見せてもらえますか。": "sv2-dining-10",
    "これは一人前ですか。": "sv2-dining-11",
    "ご飯のおかわりはできますか。": "sv2-dining-12",
    "少なめでお願いします。": "sv2-dining-13",
    "お醤油をください。": "sv2-dining-14",
    "ラストオーダーは何時ですか。": "sv2-dining-15",
    "お席を替えてもらえますか。": "sv2-dining-16",
    "先にドリンクをお願いします。": "sv2-dining-17",
    "領収書をもらえますか。": "sv2-dining-18",
    "すみません、注文がまだ来ていません。": "sv2-dining-19",
    "これは私の注文ではありません。": "sv2-dining-20",
    "新幹線のホームはどこですか。": "sv2-train-03",
    "自由席はありますか。": "sv2-train-04",
    "この席は指定席ですか。": "sv2-train-05",
    "これは快速ですか、各駅停車ですか。": "sv2-train-06",
    "この電車は次の駅に止まりますか。": "sv2-train-07",
    "この電車は遅れていますか。": "sv2-train-08",
    "乗り越しの精算はどこでできますか。": "sv2-train-09",
    "改札口はどこですか。": "sv2-train-10",
    "この出口は北口ですか、南口ですか。": "sv2-train-11",
    "トランクはどこに置けばいいですか。": "sv2-train-12",
    "指定席を一枚お願いします。": "sv2-train-13",
    "窓側の席をお願いします。": "sv2-train-14",
    "グリーン車はどの車両ですか。": "sv2-train-15",
    "この切符は払い戻せますか。": "sv2-train-16",
    "バスの乗り場はどこですか。": "sv2-train-17",
    "このバスは京都駅に行きますか。": "sv2-train-18",
    "降りる時、ボタンを押せばいいですか。": "sv2-train-19",
    "免税の金額はいくらからですか。": "sv2-shop-03",
    "免税の書類をなくしました。": "sv2-shop-04",
    "これは日本製ですか。": "sv2-shop-05",
    "Lサイズを試着してもいいですか。": "sv2-shop-07",
    "これは縮みますか。": "sv2-shop-08",
    "洗濯機で洗えますか。": "sv2-shop-09",
    "これは何の素材ですか。": "sv2-shop-10",
    "壊れ物です。気をつけてください。": "sv2-shop-12",
    "海外に発送できますか。": "sv2-shop-13",
    "レジはどこですか。": "sv2-shop-14",
    "割引はありますか。": "sv2-shop-15",
    "ポイントカードは作れますか。": "sv2-shop-16",
    "返品は何日以内ですか。": "sv2-shop-17",
    "レシートがないと返品できませんか。": "sv2-shop-18",
    "試着室はどこですか。": "sv2-shop-19",
    "箱をもらえますか。": "sv2-shop-20",
    "大浴場は何時までですか。": "sv2-hotel-03",
    "部屋に金庫はありますか。": "sv2-hotel-04",
    "毛布をもう一枚ください。": "sv2-hotel-05",
    "枕を替えてもらえますか。": "sv2-hotel-06",
    "隣の部屋がうるさいです。": "sv2-hotel-07",
    "連泊です。掃除はお願いできますか。": "sv2-hotel-08",
    "レイトチェックアウトはいくらですか。": "sv2-hotel-09",
    "朝食はビュッフェですか。": "sv2-hotel-10",
    "何時までにチェックインすればいいですか。": "sv2-hotel-11",
    "カードキーが部屋に置いたままです。": "sv2-hotel-12",
    "カードキーが使えません。": "sv2-hotel-13",
    "お湯の出し方が分かりません。": "sv2-hotel-14",
    "洗濯機はどこにありますか。": "sv2-hotel-15",
    "近くに温泉はありますか。": "sv2-hotel-16",
    "荷物を空港に送りたいです。": "sv2-hotel-17",
    "タクシーを予約してもらえますか。": "sv2-hotel-18",
    "フロントは何階ですか。": "sv2-hotel-19",
    "チェックアウトの領収書をください。": "sv2-hotel-20",
    "この薬は1日何回飲みますか。": "sv2-emg-03",
    "おなかが痛いです。": "sv2-emg-05",
    "熱があります。": "sv2-emg-06",
    "ここが痛いです。": "sv2-emg-07",
    "予約なしでも診てもらえますか。": "sv2-emg-08",
    "この近くにクリニックはありますか。": "sv2-emg-09",
    "海外旅行保険に入っています。": "sv2-emg-10",
    "どういたしまして。": "sv2-emg-11",
    "おかげさまで元気です。": "sv2-emg-12",
    "それはいいですね。": "sv2-emg-13",
    "お上手ですね。": "sv2-emg-14",
    "おしゃれですね。": "sv2-emg-15",
    "素敵ですね。": "sv2-emg-16",
    "遠慮しておきます。": "sv2-emg-17",
    "大丈夫です、結構です。": "sv2-emg-18",
    "また連絡します。": "sv2-emg-19",
    "お世話になりました。": "sv2-emg-20",
    "おでんの出汁を多めにしてください。": "sv3-conv-05",
    "肉まんを一つください。": "sv3-conv-06",
    "フライドチキンを一つください。": "sv3-conv-07",
    "イートインで食べてもいいですか。": "sv3-conv-08",
    "ゴミ箱はどこにありますか。": "sv3-conv-09",
    "傘を袋に入れてもらえますか。": "sv3-conv-10",
    "宅配便を出したいです。": "sv3-conv-11",
    "荷物を受け取れますか。": "sv3-conv-12",
    "ガチャガチャはありますか。": "sv3-conv-13",
    "深夜のコンビニで買えるものを探しています。": "sv3-conv-14",
    "店内Wi-Fiは使えますか。": "sv3-conv-15",
    "番号札をもらえますか。": "sv3-conv-16",
    "レジの列に並びます。": "sv3-conv-17",
    "支払いは現金だけですか。": "sv3-conv-18",
    "お釣りはいりません。": "sv3-conv-19",
    "クレジットカードのタッチ決済はできますか。": "sv3-conv-20",
    "挽きたてコーヒーをください。": "sv3-conv-21",
    "カフェの電源を借りてもいいですか。": "sv3-conv-22",
    "席を確保してもらえますか。": "sv3-conv-23",
    "充電できるカフェを探しています。": "sv3-conv-25",
    "深夜でも開いているカフェはありますか。": "sv3-conv-26",
    "レシートは電子でもらえますか。": "sv3-conv-27",
    "おすすめの串焼きを三本ください。": "sv3-dining-05",
    "日本酒の飲み比べはできますか。": "sv3-dining-06",
    "焼酎のお湯割りをください。": "sv3-dining-07",
    "とりあえず生を四つください。": "sv3-dining-08",
    "お会計を三人で分けたいです。": "sv3-dining-09",
    "お酒を控えめにしてください。": "sv3-dining-10",
    "閉店時間は何時ですか。": "sv3-dining-11",
    "深夜でも入れるラーメン屋はありますか。": "sv3-dining-12",
    "東京タワーの近くで写真が映えるカフェを教えてください。": "sv3-dining-13",
    "大阪の道頓堀で写真を撮れる場所はどこですか。": "sv3-dining-14",
    "京都で静かに写真を撮れるお寺はありますか。": "sv3-dining-15",
    "このカフェは写真撮影ができますか。": "sv3-dining-16",
    "人気のカフェは何時ごろ空いていますか。": "sv3-dining-17",
    "抹茶ラテと和菓子のセットをください。": "sv3-dining-18",
    "テラス席はありますか。": "sv3-dining-19",
    "写真が映えるデザートは何ですか。": "sv3-dining-20",
    "深夜カフェでゆっくりしたいです。": "sv3-dining-21",
    "コーヒーのおかわりはできますか。": "sv3-dining-22",
    "写真を撮ってもらえますか。": "sv3-dining-23",
    "この席は予約できますか。": "sv3-dining-24",
    "深夜の居酒屋で静かな席はありますか。": "sv3-dining-25",
    "お酒を飲まない人向けのメニューはありますか。": "sv3-dining-26",
    "写真に写りやすい明るいカフェを探しています。": "sv3-dining-27",
    "駅弁はどこで買えますか。": "sv3-train-05",
    "新幹線のホームは何階ですか。": "sv3-train-06",
    "Suicaを買いたいです。": "sv3-train-07",
    "Suicaに五千円チャージしてください。": "sv3-train-08",
    "このICカードは関西でも使えますか。": "sv3-train-09",
    "ICOCAはどこで買えますか。": "sv3-train-10",
    "チャージ機はどこにありますか。": "sv3-train-11",
    "残高はいくらですか。": "sv3-train-12",
    "この券売機は英語に対応していますか。": "sv3-train-13",
    "窓側の席に変更できますか。": "sv3-train-14",
    "荷物を新幹線の棚に載せてもいいですか。": "sv3-train-15",
    "タクシー乗り場はどこですか。": "sv3-train-16",
    "東京駅から浅草寺への行き方を教えてください。": "sv3-train-17",
    "大阪城公園駅は何番出口ですか。": "sv3-train-18",
    "伏見稲荷大社へのバスはどこから出ますか。": "sv3-train-19",
    "京都駅から清水寺まで歩いて何分ですか。": "sv3-train-20",
    "この町は静かで便利です。": "pt-187-ex1",
    "彼は学生で、友達です。": "pt-187-ex2",
    "クレジットカードで払いたいです。": "pt-227-ex1",
    "現金で払いたいです。": "pt-227-ex2",
    "今夜は大雨のおそれがあります。": "pt-265-ex1",
    "電車が遅れるおそれがあります。": "pt-265-ex2",
    "朝起きて、顔を洗います。": "pt-188-ex1",
    "駅に着いて、電話します。": "pt-188-ex2",
    "温泉旅館に泊まりたいです。": "pt-228-ex1",
    "駅の近くのホテルに泊まりたいです。": "pt-228-ex2",
    "その値段ではお売りしかねます。": "pt-266-ex1",
    "私からはお答えしかねます。": "pt-266-ex2",
    "この店は高いですが、おいしいです。": "pt-189-ex1",
    "日本語は難しいですが、楽しいです。": "pt-189-ex2",
    "このプランは朝食付きですか。": "pt-229-ex1",
    "その部屋は朝食付きですか。": "pt-229-ex2",
    "そんなに薄着だと風邪をひきかねません。": "pt-267-ex1",
    "雨で中止になりかねません。": "pt-267-ex2",
    "雨ですから、行きません。": "pt-190-ex1",
    "明日は休みですから、ゆっくり寝ます。": "pt-190-ex2",
    "そのホテルは駅から近いですか。": "pt-230-ex1",
    "この神社は駅から近いですか。": "pt-230-ex2",
    "冬は風邪をひきがちです。": "pt-268-ex1",
    "彼は会議に遅れがちです。": "pt-268-ex2",
    "今日は暑いですね。": "pt-191-ex1",
    "このお茶、おいしいですね。": "pt-191-ex2",
    "駅まで歩いて行けますか。": "pt-231-ex1",
    "ホテルまで歩いて行けますか。": "pt-231-ex2",
    "風邪気味なので早く寝ます。": "pt-269-ex1",
    "少し疲れ気味です。": "pt-269-ex2",
    "この店は安いですよ。": "pt-192-ex1",
    "明日は休みですよ。": "pt-192-ex2",
    "京都に行ってみたいです。": "pt-232-ex1",
    "その温泉に行ってみたいです。": "pt-232-ex2",
    "彼は忘れっぽいです。": "pt-270-ex1",
    "このデザインは子供っぽいです。": "pt-270-ex2",
    "コーヒーかお茶をください。": "pt-193-ex1",
    "電車かバスで行きます。": "pt-193-ex2",
    "今、電車は混んでいますか。": "pt-233-ex1",
    "この辺りはいつも混んでいますか。": "pt-233-ex2",
    "服が泥だらけになりました。": "pt-271-ex1",
    "レポートに間違いだらけです。": "pt-271-ex2",
    "これは私の本です。": "pt-194-ex1",
    "日本の電車は時間に正確です。": "pt-194-ex2",
    "このカフェは何時ごろ空いていますか。": "pt-234-ex1",
    "お風呂は何時ごろ空いていますか。": "pt-234-ex2",
    "これは子供向けの本です。": "pt-272-ex1",
    "海外向けの商品を開発します。": "pt-272-ex2",
    "トイレは二階にあります。": "pt-195-ex1",
    "鍵は机の上にあります。": "pt-195-ex2",
    "お茶はどこに置いてありますか。": "pt-235-ex1",
    "カトラリーはどこに置いてありますか。": "pt-235-ex2",
    "この本は初心者向きです。": "pt-273-ex1",
    "この部屋は家族向きです。": "pt-273-ex2",
    "母は台所にいます。": "pt-196-ex1",
    "犬は庭にいます。": "pt-196-ex2",
    "部屋はいくつありますか。": "pt-236-ex1",
    "席はいくつありますか。": "pt-236-ex2",
    "支払いは済みです。": "pt-274-ex1",
    "この席は予約済みです。": "pt-274-ex2",
    "駅で待ちましょう。": "pt-197-ex1",
    "一緒に行きましょう。": "pt-197-ex2",
    "あのお菓子はまだ残っていますか。": "pt-237-ex1",
    "席はまだ残っていますか。": "pt-237-ex2",
    "課長は会議中です。": "pt-275-ex1",
    "ただいま営業中です。": "pt-275-ex2",
    "荷物を持ちましょうか。": "pt-198-ex1",
    "そろそろ行きましょうか。": "pt-198-ex2",
    "ビールを追加でお願いします。": "pt-238-ex1",
    "ライスを追加でお願いします。": "pt-238-ex2",
    "エアコンをつけたまま寝ました。": "pt-276-ex1",
    "立ったまま待ちます。": "pt-276-ex2",
    "一緒に昼ご飯を食べませんか。": "pt-199-ex1",
    "今度お茶しませんか。": "pt-199-ex2",
    "ねぎを抜きでお願いします。": "pt-239-ex1",
    "氷を抜きでお願いします。": "pt-239-ex2",
    "朝ご飯を食べないまま出かけました。": "pt-277-ex1",
    "宿題をしないまま寝ました。": "pt-277-ex2",
    "友達に本を貸してあげます。": "pt-200-ex1",
    "子供に写真を見せてあげます。": "pt-200-ex2",
    "明日の時間は大丈夫ですか。": "pt-240-ex1",
    "この支払い方法は大丈夫ですか。": "pt-240-ex2",
    "日本に来て以来、毎日日本語を勉強しています。": "pt-278-ex1",
    "卒業して以来、会っていません。": "pt-278-ex2",
    "友達に駅まで送ってもらいます。": "pt-201-ex1",
    "店員に包んでもらいます。": "pt-201-ex2",
    "エビにアレルギーがあります。": "pt-241-ex1",
    "そばにアレルギーがあります。": "pt-241-ex2",
    "日本に行くたびに新しい店を見つけます。": "pt-279-ex1",
    "この曲を聞くたびに思い出します。": "pt-279-ex2",
    "母が弁当を作ってくれます。": "pt-202-ex1",
    "友達が道を教えてくれました。": "pt-202-ex2",
    "このラーメンは辛さを選べますか。": "pt-242-ex1",
    "カレーは辛さを選べますか。": "pt-242-ex2",
    "冷めないうちに食べてください。": "pt-280-ex1",
    "若いうちに旅行したいです。": "pt-280-ex2",
    "昨日は食べすぎました。": "pt-203-ex1",
    "この靴は高すぎます。": "pt-203-ex2",
    "このスープは温かいですか。": "pt-243-ex1",
    "お茶は温かいですか。": "pt-243-ex2",
    "日本にいるうちは、たくさん旅行したいです。": "pt-281-ex1",
    "若いうちは経験が大事です。": "pt-281-ex2",
    "窓から海が見えます。": "pt-204-ex1",
    "富士山がきれいに見えます。": "pt-204-ex2",
    "この弁当は電子レンジで温められますか。": "pt-244-ex1",
    "このスープは電子レンジで温められますか。": "pt-244-ex2",
    "ドアを開けたとたん、雨が降り始めました。": "pt-282-ex1",
    "家に着いたとたん、寝てしまいました。": "pt-282-ex2",
    "鳥の声が聞こえます。": "pt-205-ex1",
    "駅のアナウンスが聞こえますか。": "pt-205-ex2",
    "ゴミ箱に入れてもいいですか。": "pt-245-ex1",
    "この袋に入れてもいいですか。": "pt-245-ex2",
    "会議の最中に電話が来ました。": "pt-283-ex1",
    "食事の最中に地震がありました。": "pt-283-ex2",
    "部屋を明るくします。": "pt-206-ex1",
    "もう少し安くしてください。": "pt-206-ex2",
    "この箱を捨ててもいいですか。": "pt-246-ex1",
    "ここにゴミを捨ててもいいですか。": "pt-246-ex2",
    "お越しの際にはご連絡ください。": "pt-284-ex1",
    "購入の際にパスポートが必要です。": "pt-284-ex2",
    "私は日本に行ったことがないです。": "pt-207-ex1",
    "この料理は食べたことがないです。": "pt-207-ex2",
    "この椅子が壊れています。": "pt-247-ex1",
    "傘が壊れています。": "pt-247-ex2",
    "開店にあたって挨拶をします。": "pt-285-ex1",
    "入学にあたって準備が必要です。": "pt-285-ex2",
    "駅まで十分ほどかかります。": "pt-208-ex1",
    "死ぬほど疲れました。": "pt-208-ex2",
    "このエレベーターが動きません。": "pt-248-ex1",
    "この自動販売機が動きません。": "pt-248-ex2",
    "会議において決定しました。": "pt-286-ex1",
    "東京において開催されます。": "pt-286-ex2",
    "「おでん」って何ですか。": "pt-209-ex1",
    "「PayPay」って何ですか。": "pt-209-ex2",
    "部屋にタオルがありません。": "pt-249-ex1",
    "小銭がありません。": "pt-249-ex2",
    "その件に関して質問があります。": "pt-287-ex1",
    "料金に関して説明します。": "pt-287-ex2",
    "お茶をどうぞ。": "pt-210-ex1",
    "お席をどうぞ。": "pt-210-ex2",
    "この本を返したいです。": "pt-250-ex1",
    "レンタルした傘を返したいです。": "pt-250-ex2",
    "お客様に対して丁寧に話します。": "pt-288-ex1",
    "彼の意見に対して反対です。": "pt-288-ex2",
    "私は歌が下手です。": "pt-211-ex1",
    "彼は運転が下手です。": "pt-211-ex2",
    "サービス料は含まれていますか。": "pt-252-ex1",
    "朝食は含まれていますか。": "pt-252-ex2",
    "私にとって日本語は楽しいです。": "pt-289-ex1",
    "子供にとって安全が一番です。": "pt-289-ex2",
    "私は納豆が好きじゃないです。": "pt-212-ex1",
    "辛い物が好きじゃないです。": "pt-212-ex2",
    "タオルは別料金ですか。": "pt-253-ex1",
    "朝食は別料金ですか。": "pt-253-ex2",
    "人によって考え方が違います。": "pt-290-ex1",
    "天気によって予定が変わります。": "pt-290-ex2",
    "お茶はいかがですか。": "pt-213-ex1",
    "もう一ついかがですか。": "pt-213-ex2",
    "荷物はどこで受け取れますか。": "pt-254-ex1",
    "チケットはどこで受け取れますか。": "pt-254-ex2",
    "台風による被害が出ました。": "pt-291-ex1",
    "大雨による遅延が続いています。": "pt-291-ex2",
    "冷蔵庫に野菜がたくさんあります。": "pt-214-ex1",
    "この辺りに店がたくさんあります。": "pt-214-ex2",
    "この荷物を空港に送りたいです。": "pt-255-ex1",
    "手紙を海外に送りたいです。": "pt-255-ex2",
    "友人を通じて知りました。": "pt-292-ex1",
    "インターネットを通じて申し込みます。": "pt-292-ex2",
    "時間が全然ありません。": "pt-215-ex1",
    "近くにコンビニが全然ありません。": "pt-215-ex2",
    "荷物をフロントに預けたいです。": "pt-256-ex1",
    "この荷物を預けたいです。": "pt-256-ex2",
    "英語に加えて中国語も話せます。": "pt-293-ex1",
    "送料に加えて手数料がかかります。": "pt-293-ex2",
    "電車は人でいっぱいです。": "pt-216-ex1",
    "今日は予定がいっぱいです。": "pt-216-ex2",
    "ホテルに電話してもらえますか。": "pt-257-ex1",
    "タクシー会社に電話してもらえますか。": "pt-257-ex2",
    "東京に比べて物価が安いです。": "pt-294-ex1",
    "去年に比べて仕事が増えました。": "pt-294-ex2",
    "家族との時間が大切です。": "pt-217-ex1",
    "準備が大切です。": "pt-217-ex2",
    "京都まで何時間かかりますか。": "pt-258-ex1",
    "空港まで何時間かかりますか。": "pt-258-ex2",
    "収入に応じて税金を払います。": "pt-295-ex1",
    "予算に応じてプランを選べます。": "pt-295-ex2",
    "日本の文化について勉強しています。": "pt-218-ex1",
    "その件について説明します。": "pt-218-ex2",
    "駅までどのくらいかかりますか。": "pt-259-ex1",
    "修理はどのくらいかかりますか。": "pt-259-ex2",
    "データに基づいて判断します。": "pt-296-ex1",
    "法律に基づいて対応します。": "pt-296-ex2",
    "五時までに駅に来てください。": "pt-219-ex1",
    "明日までに宿題を出します。": "pt-219-ex2",
    "この料理はおすすめですか。": "pt-260-ex1",
    "このお土産はおすすめですか。": "pt-260-ex2",
    "日本をはじめ、アジア各国に展開しています。": "pt-297-ex1",
    "桜をはじめ、春の花がきれいです。": "pt-297-ex2",
    "この機械の使い方を教えてください。": "pt-220-ex1",
    "寿司の食べ方を練習しました。": "pt-220-ex2",
    "東京から何駅ですか。": "pt-405-ex1",
    "ここから二駅ですか。": "pt-405-ex2",
    "国内のみならず海外でも人気です。": "pt-298-ex1",
    "子供のみならず大人も楽しめます。": "pt-298-ex2",
    "財布をポケットに入れました。": "pt-305-ex1",
    "飲み物は冷蔵庫に入れてください。": "pt-305-ex2",
    "京都行きに乗りたいです。": "pt-406-ex1",
    "空港行きに乗りたいです。": "pt-406-ex2",
    "休むどころか、残業しました。": "pt-299-ex1",
    "日本語どころか、英語も話せません。": "pt-299-ex2",
    "受付にパスポートを渡しました。": "pt-306-ex1",
    "このお金を店員に渡してください。": "pt-306-ex2",
    "博多行きの切符をください。": "pt-407-ex1",
    "空港行きの切符を二枚ください。": "pt-407-ex2",
    "高いものがいいとは限りません。": "pt-300-ex1",
    "明日も晴れるとは限りません。": "pt-300-ex2",
    "先生に質問を教えました。": "pt-307-ex1",
    "フロントに部屋番号を教えてください。": "pt-307-ex2",
    "新宿で乗り換えてください。": "pt-408-ex1",
    "次の駅で乗り換えてください。": "pt-408-ex2",
    "先生にお礼を申し上げます。": "pt-505-ex1",
    "皆様にお礼を申し上げます。": "pt-505-ex2",
    "今日は昨日より暑いです。": "pt-308-ex1",
    "新幹線はバスより速いです。": "pt-308-ex2",
    "この電車は渋谷に止まらずに行きますか。": "pt-409-ex1",
    "急行は京都に止まらずに行きますか。": "pt-409-ex2",
    "お客様にお詫び申し上げます。": "pt-506-ex1",
    "皆様にお詫び申し上げます。": "pt-506-ex2",
    "東京は大阪ほど暑くないです。": "pt-309-ex1",
    "この部屋は思ったほど広くないです。": "pt-309-ex2",
    "特急は何番ホームですか。": "pt-410-ex1",
    "地下鉄は何番ホームですか。": "pt-410-ex2",
    "ご協力に感謝いたします。": "pt-507-ex1",
    "ご理解に感謝いたします。": "pt-507-ex2",
    "これは手のひらと同じくらいの大きさです。": "pt-310-ex1",
    "駅まで歩いて十分と同じくらいかかります。": "pt-310-ex2",
    "梅田方面はどちらですか。": "pt-411-ex1",
    "空港方面はどちらですか。": "pt-411-ex2",
    "皆さんのおかげです。": "pt-508-ex1",
    "先生のおかげで合格しました。": "pt-508-ex2",
    "この店でいちばん人気があるのはカレーです。": "pt-311-ex1",
    "クラスの中でいちばん背が高いです。": "pt-311-ex2",
    "博多方面の電車はどれですか。": "pt-412-ex1",
    "成田空港方面の電車はどれですか。": "pt-412-ex2",
    "雨のせいで遅れました。": "pt-509-ex1",
    "寝坊のせいで電車に乗り遅れました。": "pt-509-ex2",
    "二つ目の角を右に曲がってください。": "pt-312-ex1",
    "左から三つ目の席に座りました。": "pt-312-ex2",
    "空港まで乗り換えは何回ですか。": "pt-413-ex1",
    "箱根まで乗り換えは何回ですか。": "pt-413-ex2",
    "予約の件についてご連絡いたします。": "pt-510-ex1",
    "お支払いの件について確認したいです。": "pt-510-ex2",
    "三人で予約したいです。": "pt-313-ex1",
    "あそこに二人います。": "pt-313-ex2",
    "この電車はここが終点ですか。": "pt-414-ex1",
    "このバスは空港が終点ですか。": "pt-414-ex2",
    "料金について伺いたいのですが。": "pt-511-ex1",
    "営業時間について伺いたいのですが。": "pt-511-ex2",
    "切符を二枚ください。": "pt-314-ex1",
    "お皿を一枚持ってきてください。": "pt-314-ex2",
    "次の信号の近くで降りてください。": "pt-415-ex1",
    "この角で降りてください。": "pt-415-ex2",
    "ホテルのサービスについて教えていただけますか。": "pt-512-ex1",
    "割引について教えていただけますか。": "pt-512-ex2",
    "ビールを三本ください。": "pt-315-ex1",
    "ペンを二本借りました。": "pt-315-ex2",
    "駅の近くに止めてください。": "pt-416-ex1",
    "ホテルの近くに止めてください。": "pt-416-ex2",
    "営業時間をご教示いただけますか。": "pt-513-ex1",
    "担当者の連絡先をご教示いただけますか。": "pt-513-ex2",
    "猫が二匹います。": "pt-316-ex1",
    "池に魚が三匹泳いでいます。": "pt-316-ex2",
    "駅まで歩いてどのくらいですか。": "pt-417-ex1",
    "お城まで歩いてどのくらいですか。": "pt-417-ex2",
    "予約内容を確認させていただけますか。": "pt-514-ex1",
    "料金を確認させていただけますか。": "pt-514-ex2",
    "車が五台止まっています。": "pt-317-ex1",
    "エアコンを一台買いました。": "pt-317-ex2",
    "大阪へは何時に着きますか。": "pt-418-ex1",
    "このバスは京都へは何時に着きますか。": "pt-418-ex2",
    "予約を確認したいのですが。": "pt-515-ex1",
    "お支払いを確認したいのですが。": "pt-515-ex2",
    "この薬を一日三回飲んでください。": "pt-318-ex1",
    "もう一回言ってもらえますか。": "pt-318-ex2",
    "バスは京都を出発するのは何時ですか。": "pt-419-ex1",
    "フェリーは港を出発するのは何時ですか。": "pt-419-ex2",
    "内容をご確認ください。": "pt-516-ex1",
    "メールをご確認ください。": "pt-516-ex2",
    "弟は十歳です。": "pt-319-ex1",
    "お客様は何歳ですか。": "pt-319-ex2",
    "途中でコンビニに寄ってもらえますか。": "pt-420-ex1",
    "薬局に寄ってもらえますか。": "pt-420-ex2",
    "下記の表をご参照ください。": "pt-517-ex1",
    "ホームページをご参照ください。": "pt-517-ex2",
    "レストランは五階にあります。": "pt-320-ex1",
    "受付は何階ですか。": "pt-320-ex2",
    "この辺りを一周回ってください。": "pt-421-ex1",
    "城の周りを回ってください。": "pt-421-ex2",
    "足元にご注意ください。": "pt-518-ex1",
    "お忘れ物にご注意ください。": "pt-518-ex2",
    "三番の窓口でお願いします。": "pt-321-ex1",
    "あなたは何番ですか。": "pt-321-ex2",
    "この温泉はこの地図に載っていますか。": "pt-422-ex1",
    "この店は地図に載っていますか。": "pt-422-ex2",
    "変更をご了承ください。": "pt-519-ex1",
    "状況をご了承ください。": "pt-519-ex2",
    "「さくら」という店に行きました。": "pt-322-ex1",
    "これは何という魚ですか。": "pt-322-ex2",
    "トイレの場所を教えてください。": "pt-423-ex1",
    "バス乗り場の場所を教えてください。": "pt-423-ex2",
    "ご協力をお願い申し上げます。": "pt-520-ex1",
    "ご確認をお願い申し上げます。": "pt-520-ex2",
    "田中さんって、どこに住んでるの？": "pt-323-ex1",
    "明日から休みだって。": "pt-323-ex2",
    "その店はどのへんですか。": "pt-424-ex1",
    "駅はどのへんですか。": "pt-424-ex2",
    "ご来店を心よりお待ちしております。": "pt-521-ex1",
    "ご参加を心よりお待ちしております。": "pt-521-ex2",
    "机の上に本とかノートとかがあります。": "pt-324-ex1",
    "果物とかお菓子とか、何か買ってきて。": "pt-324-ex2",
    "ホテルは駅に近いですか。": "pt-425-ex1",
    "ここは空港に近いですか。": "pt-425-ex2",
    "ご連絡を楽しみにしております。": "pt-522-ex1",
    "お会いできることを楽しみにしております。": "pt-522-ex2",
    "りんごもみかんも好きです。": "pt-325-ex1",
    "日曜日も祝日も営業しています。": "pt-325-ex2",
    "駅から遠いですか。": "pt-426-ex1",
    "ここからなら遠いですか。": "pt-426-ex2",
    "遅れて申し訳ございません。": "pt-523-ex1",
    "ご迷惑をおかけして申し訳ございません。": "pt-523-ex2",
    "京都はもちろん、奈良にも行きました。": "pt-326-ex1",
    "この店はラーメンはもちろん、餃子も人気です。": "pt-326-ex2",
    "この店は営業中ですか。": "pt-427-ex1",
    "この薬局は営業中ですか。": "pt-427-ex2",
    "お手数をおかけし、恐れ入ります。": "pt-524-ex1",
    "恐れ入りますが、もう一度お願いできますか。": "pt-524-ex2",
    "もっとゆっくり話してほしいです。": "pt-327-ex1",
    "部屋を掃除してほしいです。": "pt-327-ex2",
    "この店の定休日はいつですか。": "pt-428-ex1",
    "美術館の定休日はいつですか。": "pt-428-ex2",
    "差し支えなければ、お名前を教えてください。": "pt-525-ex1",
    "差し支えなければ、ご連絡先をいただけますか。": "pt-525-ex2",
    "ここで写真を撮らないでほしいです。": "pt-328-ex1",
    "喫煙所の近くに座らないでほしいです。": "pt-328-ex2",
    "このレストランは予約が必要ですか。": "pt-429-ex1",
    "温泉は予約が必要ですか。": "pt-429-ex2",
    "ご都合のよろしいときにご連絡ください。": "pt-526-ex1",
    "ご都合のよろしいときにご返信ください。": "pt-526-ex2",
    "窓が開けてあります。": "pt-329-ex1",
    "テーブルの上に予約の紙が置いてあります。": "pt-329-ex2",
    "このツアーは事前に予約できますか。": "pt-430-ex1",
    "お好み焼きの店は事前に予約できますか。": "pt-430-ex2",
    "来週のご都合はいかがですか。": "pt-527-ex1",
    "午後のご都合はいかがですか。": "pt-527-ex2",
    "ちょっとコーヒーを買ってきます。": "pt-330-ex1",
    "最近、日本語が上手になってきました。": "pt-330-ex2",
    "お寺の入場料はいくらですか。": "pt-431-ex1",
    "展望台の入場料はいくらですか。": "pt-431-ex2",
    "お茶はいかがでしょうか。": "pt-528-ex1",
    "こちらはいかがでしょうか。": "pt-528-ex2",
    "傘を持っていきます。": "pt-331-ex1",
    "これからも勉強を続けていきます。": "pt-331-ex2",
    "この店は何時が混む時間ですか。": "pt-432-ex1",
    "電車は何時が混む時間ですか。": "pt-432-ex2",
    "現金でよろしいでしょうか。": "pt-529-ex1",
    "この席でよろしいでしょうか。": "pt-529-ex2",
    "この料理は辛いけど、美味しいです。": "pt-332-ex1",
    "行きたいけど、時間がありません。": "pt-332-ex2",
    "バスの中で切符を買えますか。": "pt-433-ex1",
    "コンビニで切符を買えますか。": "pt-433-ex2",
    "こちらがメニューでございます。": "pt-530-ex1",
    "受付は二階でございます。": "pt-530-ex2",
    "子供が犬を怖がっています。": "pt-333-ex1",
    "弟は新しいゲームをほしがっています。": "pt-333-ex2",
    "この予約をキャンセルできますか。": "pt-435-ex1",
    "ホテルの予約をキャンセルできますか。": "pt-435-ex2",
    "先ほどのご案内でございました。": "pt-531-ex1",
    "昨日の担当者でございました。": "pt-531-ex2",
    "いいにおいがします。": "pt-334-ex1",
    "隣の部屋から声がします。": "pt-334-ex2",
    "予約の日時を変更できますか。": "pt-436-ex1",
    "席を変更できますか。": "pt-436-ex2",
    "この店は人気があるのではないでしょうか。": "pt-532-ex1",
    "この料金は少し高いのではないでしょうか。": "pt-532-ex2",
    "駅までバスで二十分かかります。": "pt-335-ex1",
    "この工事にはお金がかかります。": "pt-335-ex2",
    "タクシーの領収書をください。": "pt-437-ex1",
    "宿泊費の領収書をください。": "pt-437-ex2",
    "良い方法だと存じます。": "pt-533-ex1",
    "すぐにご連絡したほうがいいと存じます。": "pt-533-ex2",
    "お金が足りないです。": "pt-336-ex1",
    "時間が足りないので、タクシーで行きます。": "pt-336-ex2",
    "予約は何泊ですか。": "pt-438-ex1",
    "このツアーは何泊ですか。": "pt-438-ex2",
    "少し混んでいるかと存じます。": "pt-534-ex1",
    "明日は雨かと存じます。": "pt-534-ex2",
    "日本の住所は書き方が違います。": "pt-337-ex1",
    "私の意見とは違います。": "pt-337-ex2",
    "京都に何日泊まりますか。": "pt-439-ex1",
    "ホテルに何日泊まりますか。": "pt-439-ex2",
    "少し時間がかかるのではないかと思います。": "pt-535-ex1",
    "この価格は妥当なのではないかと思います。": "pt-535-ex2",
    "これと同じものはありますか。": "pt-338-ex1",
    "サイズは隣の部屋と同じです。": "pt-338-ex2",
    "今夜は駅前のホテルに泊まる予定です。": "pt-440-ex1",
    "明日は旅館に泊まる予定です。": "pt-440-ex2",
    "この方が使いやすいように思われます。": "pt-536-ex1",
    "料金が少し高いように思われます。": "pt-536-ex2",
    "赤じゃなくて、青がいいです。": "pt-339-ex1",
    "バスじゃなくて、電車で行きます。": "pt-339-ex2",
    "このホテルは一泊いくらですか。": "pt-441-ex1",
    "温泉旅館は一泊いくらですか。": "pt-441-ex2",
    "ご返信いただけますと幸いです。": "pt-537-ex1",
    "ご確認いただけますと幸いです。": "pt-537-ex2",
    "これは私の財布ではないです。": "pt-340-ex1",
    "原因は天気ではないと思います。": "pt-340-ex2",
    "この部屋は二人でいくらですか。": "pt-442-ex1",
    "コース料理は二人でいくらですか。": "pt-442-ex2",
    "この書類にサインしていただけますでしょうか。": "pt-538-ex1",
    "少しお時間をいただけますでしょうか。": "pt-538-ex2",
    "早く行かないと、遅れますよ。": "pt-341-ex1",
    "薬を飲まないと。": "pt-341-ex2",
    "この入場券は子供料金がありますか。": "pt-443-ex1",
    "新幹線は子供料金がありますか。": "pt-443-ex2",
    "一度ご覧いただければと思います。": "pt-539-ex1",
    "ご検討いただければと思います。": "pt-539-ex2",
    "もう行かなきゃ。": "pt-342-ex1",
    "明日までに出さなきゃ。": "pt-342-ex2",
    "この表示価格は消費税込みですか。": "pt-444-ex1",
    "この料金は消費税込みですか。": "pt-444-ex2",
    "ご対応いただけますようお願いいたします。": "pt-540-ex1",
    "ご返信いただけますようお願いいたします。": "pt-540-ex2",
    "時間がないから、急がなくちゃ。": "pt-343-ex1",
    "宿題をしなくちゃ。": "pt-343-ex2",
    "このレストランはチップが必要ですか。": "pt-445-ex1",
    "タクシーはチップが必要ですか。": "pt-445-ex2",
    "受付は午後六時までとなっております。": "pt-541-ex1",
    "担当者がご案内することになっております。": "pt-541-ex2",
    "パジャマに着替えないで寝ました。": "pt-344-ex1",
    "ここでタバコを吸わないでください。": "pt-344-ex2",
    "この店は現金だけですか。": "pt-446-ex1",
    "タクシーは現金だけですか。": "pt-446-ex2",
    "ご予約はこちらで承らせていただいております。": "pt-542-ex1",
    "お支払いはカードでも承らせていただいております。": "pt-542-ex2",
    "朝ご飯を食べずに学校へ行きました。": "pt-345-ex1",
    "何も言わずに帰りました。": "pt-345-ex2",
    "宿泊費はクレジットカードで払えますか。": "pt-447-ex1",
    "入場料はクレジットカードで払えますか。": "pt-447-ex2",
    "この店は麺ばかりかスープも人気です。": "pt-543-ex1",
    "彼は英語ばかりか日本語も話せます。": "pt-543-ex2",
    "ここに入ってはいけません。": "pt-346-ex1",
    "危ないから、一人で行ってはいけません。": "pt-346-ex2",
    "この店は電子マネーで払えますか。": "pt-448-ex1",
    "バスは電子マネーで払えますか。": "pt-448-ex2",
    "この旅館は食事だけではなく温泉も楽しめます。": "pt-544-ex1",
    "このアプリは単語だけではなく文法も学べます。": "pt-544-ex2",
    "ここで写真を撮ってもかまいませんか。": "pt-347-ex1",
    "少し遅れてもかまいません。": "pt-347-ex2",
    "この料金はQRコードで払えますか。": "pt-449-ex1",
    "お土産はQRコードで払えますか。": "pt-449-ex2",
    "受付は平日のみです。": "pt-545-ex1",
    "現金のみのお支払いです。": "pt-545-ex2",
    "駅へはどう行けばいいですか。": "pt-348-ex1",
    "この書類はどこに出せばいいですか。": "pt-348-ex2",
    "学生の割引はありますか。": "pt-450-ex1",
    "団体の割引はありますか。": "pt-450-ex2",
    "今年こそ日本へ行きます。": "pt-546-ex1",
    "こちらこそ、よろしくお願いします。": "pt-546-ex2",
    "道に迷ったらどうしたらいいですか。": "pt-349-ex1",
    "雨が降ったらどこへ行ったらいいですか。": "pt-349-ex2",
    "このお菓子は免税になりますか。": "pt-451-ex1",
    "この時計は免税になりますか。": "pt-451-ex2",
    "名前さえ書けば大丈夫です。": "pt-547-ex1",
    "水さえあれば大丈夫です。": "pt-547-ex2",
    "明日晴れるといいですね。": "pt-350-ex1",
    "お仕事がうまくいくといいですね。": "pt-350-ex2",
    "この商品の免税手続きをしてください。": "pt-452-ex1",
    "化粧品の免税手続きをしてください。": "pt-452-ex2",
    "朝から晩までずっと働きました。": "pt-548-ex1",
    "昨日は夜までずっと雨でした。": "pt-548-ex2",
    "早めに返事をいただけるとうれしいです。": "pt-351-ex1",
    "日本語で話していただけるとうれしいです。": "pt-351-ex2",
    "このお菓子は日本でしか買えませんか。": "pt-453-ex1",
    "この包丁は日本でしか買えませんか。": "pt-453-ex2",
    "安いからこそ、たくさん買いました。": "pt-549-ex1",
    "あなたがいたからこそ、できました。": "pt-549-ex2",
    "毎日、日本語を話すようにしています。": "pt-352-ex1",
    "お酒を飲みすぎないようにしてください。": "pt-352-ex2",
    "このお酒は機内に持ち込めますか。": "pt-454-ex1",
    "このモバイルバッテリーは機内に持ち込めますか。": "pt-454-ex2",
    "安いからといって、買うとは限りません。": "pt-550-ex1",
    "日本に住んでいるからといって、日本語が上手とは限りません。": "pt-550-ex2",
    "来月、日本へ行くことにしました。": "pt-353-ex1",
    "毎朝走ることにしました。": "pt-353-ex2",
    "この箱はスーツケースに入りますか。": "pt-455-ex1",
    "この人形はスーツケースに入りますか。": "pt-455-ex2",
    "美味しかったから、また買います。": "pt-551-ex1",
    "時間がなかったから、タクシーで行きました。": "pt-551-ex2",
    "朝はコーヒーを飲むことにしています。": "pt-354-ex1",
    "週末は家族と過ごすことにしています。": "pt-354-ex2",
    "写真を撮るのにいい駅はどこですか。": "sv3-train-21",
    "このバスはICカードが使えますか。": "sv3-train-22",
    "降りる時にICカードをタッチしますか。": "sv3-train-23",
    "新幹線で大阪まで何時間かかりますか。": "sv3-train-24",
    "自由席に変更できますか。": "sv3-train-25",
    "おすすめの写真スポットを教えてください。": "sv3-train-26",
    "この電車は何両編成ですか。": "sv3-train-27",
    "パスポートを忘れてしまいました。免税できますか。": "sv3-shop-05",
    "食品も免税になりますか。": "sv3-shop-06",
    "化粧品とお菓子を一緒に免税できますか。": "sv3-shop-07",
    "免税の袋を開けてしまいました。": "sv3-shop-08",
    "免税の手続きに時間はかかりますか。": "sv3-shop-09",
    "ドン・キホーテでお土産を探しています。": "sv3-shop-10",
    "面白いお土産はどこにありますか。": "sv3-shop-11",
    "このお菓子の賞味期限はいつですか。": "sv3-shop-12",
    "海外に持っていけるお菓子はありますか。": "sv3-shop-13",
    "箸と茶碗をセットで買いたいです。": "sv3-shop-14",
    "大きなスーツケースはどこにありますか。": "sv3-shop-15",
    "この人形を海外に送れますか。": "sv3-shop-16",
    "消費税が戻ってくるのはいつですか。": "sv3-shop-17",
    "クレジットカードの免税はできますか。": "sv3-shop-18",
    "同じ商品をもう一つください。": "sv3-shop-19",
    "店の中で写真を撮ってもいいですか。": "sv3-shop-20",
    "これは日本でしか買えないものですか。": "sv3-shop-21",
    "おすすめのお土産用のお菓子はありますか。": "sv3-shop-22",
    "免税の書類はどこに出すのですか。": "sv3-shop-23",
    "このお土産は機内に持ち込めますか。": "sv3-shop-24",
    "ドン・キホーテのアプリはありますか。": "sv3-shop-25",
    "営業時間は何時から何時までですか。": "sv3-shop-26",
    "深夜でも買えるお土産はどこですか。": "sv3-shop-27",
    "浴衣で館内を歩いてもいいですか。": "sv3-hotel-05",
    "下駄はどこにありますか。": "sv3-hotel-06",
    "スリッパはどこで脱ぎますか。": "sv3-hotel-07",
    "畳の部屋で靴下を脱いでもいいですか。": "sv3-hotel-08",
    "部屋で布団を敷いてもらえますか。": "sv3-hotel-09",
    "食事は何時からですか。": "sv3-hotel-10",
    "朝食は和食ですか、洋食ですか。": "sv3-hotel-11",
    "部屋食にできますか。": "sv3-hotel-12",
    "タトゥーがありますが、温泉に入れますか。": "sv3-hotel-13",
    "混浴はありますか。": "sv3-hotel-14",
    "貸切風呂を予約できますか。": "sv3-hotel-15",
    "湯上がりに牛乳を飲みたいです。": "sv3-hotel-16",
    "朝風呂は何時から入れますか。": "sv3-hotel-17",
    "部屋の浴衣のサイズを替えてもらえますか。": "sv3-hotel-18",
    "館内ではスリッパを履いて歩きますか。": "sv3-hotel-19",
    "お風呂場にドライヤーはありますか。": "sv3-hotel-20",
    "温泉の入り方を教えてください。": "sv3-hotel-22",
    "お風呂の時間を変更できますか。": "sv3-hotel-23",
    "露天風呂から写真を撮ってもいいですか。": "sv3-hotel-24",
    "旅館の夕食は何時までですか。": "sv3-hotel-25",
    "チェックアウトの後も温泉に入れますか。": "sv3-hotel-26",
    "薬局で処方箋をもらえますか。": "sv3-emg-05",
    "この薬の飲み方を教えてください。": "sv3-emg-06",
    "食後に飲む薬ですか。": "sv3-emg-07",
    "一日三回、毎食後ですか。": "sv3-emg-08",
    "副作用はありますか。": "sv3-emg-09",
    "この薬は眠くなりますか。": "sv3-emg-10",
    "痛み止めと解熱剤を買いたいです。": "sv3-emg-11",
    "風邪薬と胃薬はどこにありますか。": "sv3-emg-12",
    "市販薬で大丈夫ですか。": "sv3-emg-13",
    "病院で落とし物をしました。": "sv3-emg-14",
    "遺失物センターはどこですか。": "sv3-emg-15",
    "電車でスマホをなくしました。": "sv3-emg-16",
    "このバッグをなくしました。": "sv3-emg-17",
    "届けが出ていますか。": "sv3-emg-18",
    "交番で紛失届を出したいです。": "sv3-emg-19",
    "財布をなくして困っています。": "sv3-emg-20",
    "盗まれたかもしれません。": "sv3-emg-21",
    "警察に届けを出しましたか。": "sv3-emg-22",
    "診断書をお願いします。": "sv3-emg-23",
    "海外旅行保険で払えますか。": "sv3-emg-24",
    "ホテルに忘れ物をしました。": "sv3-emg-25",
    "タクシーに財布を忘れました。": "sv3-emg-26",
    "温かいお茶をください。": "sv4-conv-05",
    "氷をください。": "sv4-conv-06",
    "ストローをください。": "sv4-conv-07",
    "割り箸をください。": "sv4-conv-08",
    "この商品はどこにありますか。": "sv4-conv-09",
    "お酒のコーナーはどこですか。": "sv4-conv-10",
    "お菓子の棚はどこですか。": "sv4-conv-11",
    "日用品はどこにありますか。": "sv4-conv-12",
    "コーヒーは一杯いくらですか。": "sv4-conv-13",
    "セルフコーヒーの入れ方を教えてください。": "sv4-conv-14",
    "カップをもらえますか。": "sv4-conv-15",
    "フタをしてください。": "sv4-conv-16",
    "スプーンとフォークを両方ください。": "sv4-conv-18",
    "お釣りを確認してもいいですか。": "sv4-conv-19",
    "ポイントを使いたいです。": "sv4-conv-20",
    "バーコード決済は使えますか。": "sv4-conv-21",
    "この店はカードが使えますか。": "sv4-conv-22",
    "領収書の宛名を書いてください。": "sv4-conv-23",
    "番号が呼ばれるまで待ちます。": "sv4-conv-24",
    "席は空いていますか。": "sv4-conv-25",
    "ここで食べます。": "sv4-conv-26",
    "持ち帰りでお願いします。": "sv4-conv-27",
    "ゴミはどこに捨てますか。": "sv4-conv-28",
    "ストローはいりません。": "sv4-conv-29",
    "お箸を二膳ください。": "sv4-conv-30",
    "追加でおにぎりを一つください。": "sv4-conv-31",
    "このクーポンは使えますか。": "sv4-conv-32",
    "電子マネーは使えますか。": "sv4-conv-33",
    "名物は何ですか。": "sv4-dining-05",
    "おすすめのランチはありますか。": "sv4-dining-06",
    "ランチセットは何時までですか。": "sv4-dining-07",
    "セットドリンクは選べますか。": "sv4-dining-08",
    "ご飯の量を少なくできますか。": "sv4-dining-09",
    "麺を少なめにできますか。": "sv4-dining-10",
    "つゆを少なめにしてください。": "sv4-dining-11",
    "ねぎを抜いてもらえますか。": "sv4-dining-12",
    "にんにくを抜いてもらえますか。": "sv4-dining-13",
    "チーズを追加でお願いします。": "sv4-dining-14",
    "半熟卵をトッピングしてください。": "sv4-dining-15",
    "替え玉をください。": "sv4-dining-16",
    "麺を固めでお願いします。": "sv4-dining-17",
    "麺を柔らかめでお願いします。": "sv4-dining-18",
    "スープを熱めでお願いします。": "sv4-dining-19",
    "お水のおかわりをください。": "sv4-dining-20",
    "おしぼりをください。": "sv4-dining-21",
    "取り箸をください。": "sv4-dining-22",
    "七味をください。": "sv4-dining-23",
    "醤油を少しください。": "sv4-dining-24",
    "爪楊枝をください。": "sv4-dining-25",
    "伝票をください。": "sv4-dining-26",
    "割り勘にできますか。": "sv4-dining-27",
    "クレジットカードで払えますか。": "sv4-dining-28",
    "お会計を別々でお願いします。": "sv4-dining-29",
    "まだ注文を決めていません。": "sv4-dining-30",
    "注文を追加したいです。": "sv4-dining-31",
    "注文を間違えました。": "sv4-dining-32",
    "持ち帰りの容器をください。": "sv4-dining-33",
    "ゴマアレルギーがあります。": "sv4-dining-34",
    "通路側の席をお願いします。": "sv4-train-05",
    "このホームは何番線ですか。": "sv4-train-06",
    "みどりの窓口はどこですか。": "sv4-train-07",
    "この電車は何時に着きますか。": "sv4-train-08",
    "終電に乗り遅れました。": "sv4-train-09",
    "始発電車は何時ですか。": "sv4-train-10",
    "この駅で乗り換えられますか。": "sv4-train-11",
    "地下鉄の乗り換えを教えてください。": "sv4-train-12",
    "新幹線の乗り換えは何分あれば足りますか。": "sv4-train-13",
    "このバスは空港に行きますか。": "sv4-train-14",
    "空港バスのりばはどこですか。": "sv4-train-15",
    "バスの料金はいくらですか。": "sv4-train-16",
    "整理券を取る必要がありますか。": "sv4-train-17",
    "バスの降り方を教えてください。": "sv4-train-18",
    "このタクシー、この住所までお願いします。": "sv4-train-19",
    "タクシーで何分かかりますか。": "sv4-train-20",
    "ここで止めてください。": "sv4-train-21",
    "タクシーの領収書をもらえますか。": "sv4-train-22",
    "この道は車で通れますか。": "sv4-train-23",
    "駐車場はどこですか。": "sv4-train-24",
    "忘れ物をしました、どこに連絡すればいいですか。": "sv4-train-25",
    "降りるボタンはどこですか。": "sv4-train-26",
    "次の停留所で降ります。": "sv4-train-27",
    "駅のコインロッカーはどこですか。": "sv4-train-28",
    "コインロッカーは一日いくらですか。": "sv4-train-29",
    "この地図で現在地を教えてください。": "sv4-train-30",
    "ここから歩いて行けますか。": "sv4-train-31",
    "この道をまっすぐ行くと駅に出ますか。": "sv4-train-32",
    "夜景が見える場所はどこですか。": "sv4-train-33",
    "予約はできますか。": "sv4-shop-05",
    "名前を入れてくれますか。": "sv4-shop-06",
    "ギフト用の袋をください。": "sv4-shop-07",
    "のしを付けてもらえますか。": "sv4-shop-08",
    "メッセージカードを書いてもらえますか。": "sv4-shop-09",
    "値札を外してもらえますか。": "sv4-shop-10",
    "この靴は免税の対象ですか。": "sv4-shop-11",
    "同じ物をもう一つありますか。": "sv4-shop-12",
    "これは中古品ですか。": "sv4-shop-13",
    "返品する時の期限はいつですか。": "sv4-shop-14",
    "不良品でした。": "sv4-shop-15",
    "ボタンが取れています。": "sv4-shop-16",
    "ファスナーが壊れています。": "sv4-shop-17",
    "サイズは合いません。": "sv4-shop-18",
    "小さいサイズはありますか。": "sv4-shop-19",
    "この色は人気がありますか。": "sv4-shop-20",
    "試着室は何時に閉まりますか。": "sv4-shop-21",
    "写真で見てもいいですか。": "sv4-shop-22",
    "日本製のものはどれですか。": "sv4-shop-23",
    "日本でしか売っていないものはありますか。": "sv4-shop-24",
    "賞味期限が長いものはどれですか。": "sv4-shop-25",
    "お土産用に小分けできますか。": "sv4-shop-26",
    "これを海外に送るにはいくらかかりますか。": "sv4-shop-27",
    "送料はいくらですか。": "sv4-shop-28",
    "海外発送の対応はありますか。": "sv4-shop-29",
    "免税の手続きに何が必要ですか。": "sv4-shop-30",
    "免税の書類にサインしてください。": "sv4-shop-31",
    "免税の封を開けていません。": "sv4-shop-32",
    "返金はカードに戻りますか。": "sv4-shop-33",
    "部屋の準備はできていますか。": "sv4-hotel-05",
    "荷物を部屋まで運んでもらえますか。": "sv4-hotel-06",
    "朝食は何時までですか。": "sv4-hotel-07",
    "夕食は何時からですか。": "sv4-hotel-08",
    "夕食を部屋で食べられますか。": "sv4-hotel-09",
    "部屋の電話はどう使いますか。": "sv4-hotel-10",
    "内線番号を教えてください。": "sv4-hotel-11",
    "フロントに内線をかけたいです。": "sv4-hotel-12",
    "タオルを交換してもらえますか。": "sv4-hotel-13",
    "シーツを替えてもらえますか。": "sv4-hotel-14",
    "掃除は何時ごろ来ますか。": "sv4-hotel-15",
    "部屋の掃除は不要です。": "sv4-hotel-16",
    "トイレットペーパーがありません。": "sv4-hotel-17",
    "シャンプーを補充してもらえますか。": "sv4-hotel-18",
    "部屋が寒いです。": "sv4-hotel-19",
    "部屋が暑いです。": "sv4-hotel-20",
    "お湯の温度を上げてもらえますか。": "sv4-hotel-21",
    "電気がつきません。": "sv4-hotel-22",
    "テレビが映りません。": "sv4-hotel-23",
    "Wi-Fiがつながりません。": "sv4-hotel-24",
    "カードキーをなくしました。": "sv4-hotel-25",
    "緊急出口はどこですか。": "sv4-hotel-26",
    "避難経路を教えてください。": "sv4-hotel-27",
    "チェックインの手続きに何が必要ですか。": "sv4-hotel-28",
    "パスポートのコピーをください。": "sv4-hotel-29",
    "宿泊税はいくらですか。": "sv4-hotel-30",
    "部屋の料金に朝食は含まれていますか。": "sv4-hotel-31",
    "追加のベッドは置けますか。": "sv4-hotel-32",
    "ベビーベッドはありますか。": "sv4-hotel-33",
    "いってらっしゃい。": "sv4-emg-05",
    "ただいま。": "sv4-emg-06",
    "おかえりなさい。": "sv4-emg-07",
    "お先に失礼します。": "sv4-emg-08",
    "よろしくお願いします。": "sv4-emg-10",
    "こちらこそよろしくお願いします。": "sv4-emg-11",
    "おめでとうございます。": "sv4-emg-12",
    "お誕生日おめでとうございます。": "sv4-emg-13",
    "気にしないでください。": "sv4-emg-14",
    "お気をつけて。": "sv4-emg-15",
    "お大事に。": "sv4-emg-16",
    "大変でしたね。": "sv4-emg-17",
    "よかったですね。": "sv4-emg-18",
    "残念ですね。": "sv4-emg-19",
    "すみません、少し困っています。": "sv4-emg-20",
    "助かりました。": "sv4-emg-21",
    "ありがとうございました。": "sv4-emg-22",
    "失礼します。": "sv4-emg-23",
    "めまいがします。": "sv4-emg-24",
    "吐き気がします。": "sv4-emg-25",
    "動悸がします。": "sv4-emg-26",
    "息が苦しいです。": "sv4-emg-27",
    "けがをしました。": "sv4-emg-28",
    "足をひねりました。": "sv4-emg-29",
    "ここに虫に刺されました。": "sv4-emg-30",
    "やけどをしました。": "sv4-emg-31",
    "鼻血が出ています。": "sv4-emg-32",
    "薬のアレルギーがあります。": "sv4-emg-33",
    "この荷物は機内に持ち込めますか。": "sv5-airport-05",
    "スーツケースが重すぎますか。": "sv5-airport-06",
    "超過料金はいくらですか。": "sv5-airport-07",
    "搭乗口は何番ですか。": "sv5-airport-08",
    "搭乗口までどう行けばいいですか。": "sv5-airport-09",
    "搭乗時間は何時ですか。": "sv5-airport-10",
    "この飛行機は東京行きですか。": "sv5-airport-11",
    "この便は遅れていますか。": "sv5-airport-12",
    "欠航になった場合はどうなりますか。": "sv5-airport-13",
    "乗り継ぎの案内を教えてください。": "sv5-airport-14",
    "乗り継ぎ時間はどれくらいありますか。": "sv5-airport-15",
    "乗り継ぎカウンターはどこですか。": "sv5-airport-16",
    "入国審査はどちらですか。": "sv5-airport-17",
    "外国人向けの列はどちらですか。": "sv5-airport-18",
    "入国カードをもらえますか。": "sv5-airport-19",
    "入国カードの書き方を教えてください。": "sv5-airport-20",
    "滞在期間は一週間です。": "sv5-airport-21",
    "観光で来ました。": "sv5-airport-22",
    "目的は観光です。": "sv5-airport-23",
    "友達に会いに来ました。": "sv5-airport-24",
    "このホテルに泊まります。": "sv5-airport-25",
    "帰りの航空券はこれです。": "sv5-airport-26",
    "指紋の登録はどうすればいいですか。": "sv5-airport-27",
    "顔写真は必要ですか。": "sv5-airport-28",
    "荷物は受取所で待っています。": "sv5-airport-29",
    "私の荷物が見つかりません。": "sv5-airport-30",
    "この荷物は私のではありません。": "sv5-airport-31",
    "荷物が壊れていました。": "sv5-airport-32",
    "荷物が出てきません。": "sv5-airport-33",
    "税関申告書はどこでもらえますか。": "sv5-airport-34",
    "申告するものはありません。": "sv5-airport-35",
    "これは自分の薬です。": "sv5-airport-37",
    "これは個人用です。": "sv5-airport-38",
    "税関検査を受けるにはどこに行きますか。": "sv5-airport-39",
    "両替所はどこですか。": "sv5-airport-40",
    "空港バスの乗り場はどこですか。": "sv5-airport-41",
    "市内行きの電車はどれですか。": "sv5-airport-42",
    "空港から市内までどのくらい時間がかかりますか。": "sv5-airport-43",
    "タクシーはどこで乗れますか。": "sv5-airport-44",
    "このバスは駅に行きますか。": "sv5-airport-45",
    "免税店はどこですか。": "sv5-airport-46",
    "お土産を買いたいです。": "sv5-airport-47",
    "水を買いたいです。": "sv5-airport-48",
    "搭乗口の近くにトイレはありますか。": "sv5-airport-49",
    "少し休める場所はありますか。": "sv5-airport-50",
    "部屋の鍵が開きません。": "sv5-hotel-05",
    "部屋のカードキーをなくしました。": "sv5-hotel-06",
    "部屋の掃除をお願いします。": "sv5-hotel-07",
    "部屋に来てもらえますか。": "sv5-hotel-08",
    "お湯の温度が合いません。": "sv5-hotel-09",
    "トイレが流れません。": "sv5-hotel-10",
    "部屋の電気がつきません。": "sv5-hotel-11",
    "エアコンのリモコンがありません。": "sv5-hotel-12",
    "毛布をもう一枚もらえますか。": "sv5-hotel-13",
    "枕が硬すぎます。": "sv5-hotel-14",
    "別の部屋に替えてもらえますか。": "sv5-hotel-15",
    "静かな部屋をお願いできますか。": "sv5-hotel-16",
    "追加のタオルをください。": "sv5-hotel-17",
    "バスタオルをもう一枚もらえますか。": "sv5-hotel-18",
    "朝食の時間は何時からですか。": "sv5-hotel-19",
    "朝食はどこで食べられますか。": "sv5-hotel-20",
    "朝食は部屋で食べられますか。": "sv5-hotel-21",
    "荷物をチェックアウト後も預かってもらえますか。": "sv5-hotel-22",
    "チェックアウトの時間を教えてください。": "sv5-hotel-23",
    "チェックアウトを一時間延ばせますか。": "sv5-hotel-24",
    "チェックアウト時に荷物を取りに来ます。": "sv5-hotel-25",
    "延泊したいです。": "sv5-hotel-26",
    "延泊の料金はいくらですか。": "sv5-hotel-27",
    "部屋代に朝食は含まれていますか。": "sv5-hotel-28",
    "宿泊税は一人いくらですか。": "sv5-hotel-29",
    "支払いはカードでできますか。": "sv5-hotel-30",
    "宿泊の領収書をお願いします。": "sv5-hotel-31",
    "住所を書いてもらえますか。": "sv5-hotel-32",
    "この住所の場所を地図で教えてください。": "sv5-hotel-33",
    "ホテルから駅まで歩けますか。": "sv5-hotel-34",
    "最寄り駅はどこですか。": "sv5-hotel-35",
    "送迎バスはありますか。": "sv5-hotel-36",
    "大きな荷物を預かってもらえますか。": "sv5-hotel-37",
    "貴重品を預けたいです。": "sv5-hotel-38",
    "セーフティボックスはどこですか。": "sv5-hotel-39",
    "洗濯サービスはありますか。": "sv5-hotel-40",
    "コインランドリーはありますか。": "sv5-hotel-41",
    "大浴場は何時に閉まりますか。": "sv5-hotel-42",
    "大浴場にタオルはありますか。": "sv5-hotel-43",
    "露天風呂はありますか。": "sv5-hotel-44",
    "昼間でもお風呂に入れますか。": "sv5-hotel-45",
    "お水を部屋に届けてもらえますか。": "sv5-hotel-46",
    "ゴミを捨ててもらえますか。": "sv5-hotel-47",
    "部屋の照明がチカチカします。": "sv5-hotel-48",
    "隣の部屋の音がうるさいです。": "sv5-hotel-49",
    "荷物を置いたまま出かけてもいいですか。": "sv5-hotel-50",
    "名前を書いて待てばいいですか。": "sv5-dining-05",
    "カウンター席でも構いません。": "sv5-dining-06",
    "半個室はありますか。": "sv5-dining-07",
    "お子様連れでも大丈夫ですか。": "sv5-dining-08",
    "本日のランチはありますか。": "sv5-dining-09",
    "ランチの時間は何時までですか。": "sv5-dining-10",
    "おすすめを教えてください。": "sv5-dining-11",
    "人気の料理はどれですか。": "sv5-dining-12",
    "これはどんな味ですか。": "sv5-dining-13",
    "お酒は飲めますか。": "sv5-dining-14",
    "日本酒のおすすめはありますか。": "sv5-dining-15",
    "ノンアルコールはありますか。": "sv5-dining-16",
    "乾杯用の飲み物をください。": "sv5-dining-17",
    "水をもう一杯ください。": "sv5-dining-18",
    "おしぼりをもらえますか。": "sv5-dining-19",
    "取り皿をもらえますか。": "sv5-dining-20",
    "追加で注文できますか。": "sv5-dining-21",
    "これは何が入っていますか。": "sv5-dining-22",
    "えびは入っていますか。": "sv5-dining-23",
    "牛肉は使っていますか。": "sv5-dining-24",
    "辛くしないでください。": "sv5-dining-25",
    "薬味を抜いてください。": "sv5-dining-26",
    "ネギを入れないでください。": "sv5-dining-27",
    "ご飯は少なめでお願いします。": "sv5-dining-28",
    "麺はやわらかめでお願いします。": "sv5-dining-29",
    "テイクアウトはできますか。": "sv5-dining-30",
    "会計をお願いします。": "sv5-dining-31",
    "別々に会計できますか。": "sv5-dining-32",
    "カードは使えますか。": "sv5-dining-33",
    "お手洗いはどこですか。": "sv5-dining-34",
    "この肉は何のお肉ですか。": "sv5-dining-35",
    "この魚の名前は何ですか。": "sv5-dining-36",
    "アレルギーの説明書を見せます。": "sv5-dining-37",
    "ピーナッツアレルギーがあります。": "sv5-dining-38",
    "グルテンは大丈夫ですか。": "sv5-dining-39",
    "お箸をもらえますか。": "sv5-dining-40",
    "子供用の椅子はありますか。": "sv5-dining-41",
    "持ち帰りの袋をください。": "sv5-dining-42",
    "すみません、注文を間違えました。": "sv5-dining-43",
    "注文したものがまだ来ていません。": "sv5-dining-44",
    "これをキャンセルできますか。": "sv5-dining-45",
    "とてもおいしかったです。": "sv5-dining-46",
    "お水はセルフですか。": "sv5-dining-47",
    "近くに安い居酒屋はありますか。": "sv5-dining-48",
    "深夜まで開いている店はありますか。": "sv5-dining-49",
    "禁煙席はありますか。": "sv5-dining-50",
    "これは温められますか。": "sv5-conv-05",
    "袋もお願いできますか。": "sv5-conv-06",
    "エコバッグを持っています。": "sv5-conv-07",
    "お箸は何膳入れますか。": "sv5-conv-08",
    "スプーンとフォークをください。": "sv5-conv-09",
    "ストローはもらえますか。": "sv5-conv-10",
    "コーヒーを一杯ください。": "sv5-conv-11",
    "ホットでお願いします。": "sv5-conv-12",
    "同じものを二つください。": "sv5-conv-13",
    "これは一ついくらですか。": "sv5-conv-14",
    "おにぎりはどの棚にありますか。": "sv5-conv-15",
    "お弁当はどこですか。": "sv5-conv-16",
    "おすすめの飲み物はありますか。": "sv5-conv-17",
    "この辺りのお店を探しています。": "sv5-conv-18",
    "もう少し大きいのはありますか。": "sv5-conv-19",
    "これと同じものをください。": "sv5-conv-20",
    "これの違う色はありますか。": "sv5-conv-21",
    "まとめて買うと安くなりますか。": "sv5-conv-22",
    "税込の値段を教えてください。": "sv5-conv-23",
    "免税で買えますか。": "sv5-conv-24",
    "パスポートを見せないといけませんか。": "sv5-conv-25",
    "レジ袋はいくらですか。": "sv5-conv-26",
    "レシートをもらえますか。": "sv5-conv-27",
    "レシートはいりません。": "sv5-conv-28",
    "返品したいのですが。": "sv5-conv-29",
    "サイズが合いませんでした。": "sv5-conv-30",
    "これを交換してもらえますか。": "sv5-conv-31",
    "領収書の発行はできますか。": "sv5-conv-32",
    "その商品は在庫がありますか。": "sv5-conv-33",
    "取り置きをお願いできますか。": "sv5-conv-34",
    "ポイントカードを作りたいです。": "sv5-conv-35",
    "ポイントは使えますか。": "sv5-conv-36",
    "電子マネーで払えますか。": "sv5-conv-37",
    "バーコード決済で払えますか。": "sv5-conv-38",
    "現金しか持っていません。": "sv5-conv-39",
    "お店の営業時間を教えてください。": "sv5-conv-40",
    "今日は何時まで開いていますか。": "sv5-conv-41",
    "この辺にお土産屋さんはありますか。": "sv5-conv-42",
    "日本らしいお土産を探しています。": "sv5-conv-43",
    "ローカルなお店に行きたいです。": "sv5-conv-44",
    "これは手作りですか。": "sv5-conv-45",
    "賞味期限はいつですか。": "sv5-conv-46",
    "家まで送ってもらえますか。": "sv5-conv-47",
    "免税の手続きをしたいです。": "sv5-conv-48",
    "荷物をまとめてもらえますか。": "sv5-conv-49",
    "試食はできますか。": "sv5-conv-50",
    "自由席の乗り場はどこですか。": "sv5-train-05",
    "指定席を一つ予約したいです。": "sv5-train-06",
    "新幹線の窓側の席は空いていますか。": "sv5-train-07",
    "隣の席は空いていますか。": "sv5-train-08",
    "この席は空いていますか。": "sv5-train-09",
    "席を替えてもらえますか。": "sv5-train-10",
    "この電車は途中で止まりますか。": "sv5-train-11",
    "次の停車駅はどこですか。": "sv5-train-12",
    "終点はどこですか。": "sv5-train-13",
    "何番線から出ますか。": "sv5-train-14",
    "ホームの番号を教えてください。": "sv5-train-15",
    "急行に乗り換える必要がありますか。": "sv5-train-16",
    "乗り換えは同じホームですか。": "sv5-train-17",
    "乗り換えの駅を教えてください。": "sv5-train-18",
    "この切符は特急に使えますか。": "sv5-train-19",
    "特急券を買いたいです。": "sv5-train-20",
    "時間を変更できますか。": "sv5-train-21",
    "乗り遅れた場合、次の電車に乗れますか。": "sv5-train-22",
    "払い戻しはできますか。": "sv5-train-23",
    "この電車は何時に東京に着きますか。": "sv5-train-24",
    "遅れは何分くらいですか。": "sv5-train-25",
    "この電車は運行していますか。": "sv5-train-26",
    "台風で止まっていませんか。": "sv5-train-27",
    "空港行きの電車はどれですか。": "sv5-train-28",
    "バスはどこで待てばいいですか。": "sv5-train-29",
    "このバスは京都駅まで行きますか。": "sv5-train-30",
    "バスの運賃はいくらですか。": "sv5-train-31",
    "バスは何時に来ますか。": "sv5-train-32",
    "次のバスまで何分待ちますか。": "sv5-train-33",
    "切符を買わずに乗れますか。": "sv5-train-34",
    "交通系カードは使えますか。": "sv5-train-35",
    "交通系カードにチャージしたいです。": "sv5-train-36",
    "チャージはどこでできますか。": "sv5-train-37",
    "一日乗車券はどこで買えますか。": "sv5-train-38",
    "この周遊券は使えますか。": "sv5-train-39",
    "タクシーはどこで拾えますか。": "sv5-train-40",
    "この辺で止めてください。": "sv5-train-42",
    "少し急いでもらえますか。": "sv5-train-43",
    "コインロッカーは改札の外にありますか。": "sv5-train-44",
    "大きい荷物を預けたいです。": "sv5-train-45",
    "この近くにエレベーターはありますか。": "sv5-train-46",
    "地下鉄の乗り場はどちらですか。": "sv5-train-47",
    "出口は何番が近いですか。": "sv5-train-48",
    "この駅で降ります。": "sv5-train-49",
    "道に迷いました。駅はどちらですか。": "sv5-train-50",
    "診察は何時からですか。": "sv5-clinic-05",
    "予約の時間は何時ですか。": "sv5-clinic-06",
    "保険証は使えますか。": "sv5-clinic-07",
    "旅行保険の書類は必要ですか。": "sv5-clinic-08",
    "この症状に合う薬をください。": "sv5-clinic-09",
    "風邪薬をください。": "sv5-clinic-10",
    "頭痛薬はありますか。": "sv5-clinic-11",
    "腹痛が止まりません。": "sv5-clinic-12",
    "下痢が続いています。": "sv5-clinic-13",
    "熱が三十八度あります。": "sv5-clinic-14",
    "喉が痛いです。": "sv5-clinic-15",
    "咳が出ます。": "sv5-clinic-16",
    "鼻水が止まりません。": "sv5-clinic-17",
    "薬をもらえますか。": "sv5-clinic-18",
    "処方箋をください。": "sv5-clinic-19",
    "この薬はどう飲めばいいですか。": "sv5-clinic-20",
    "一日何回飲みますか。": "sv5-clinic-21",
    "食後に飲めばいいですか。": "sv5-clinic-22",
    "何日分もらえますか。": "sv5-clinic-23",
    "この薬の副作用はありますか。": "sv5-clinic-24",
    "眠くなりますか。": "sv5-clinic-25",
    "お酒と飲んでも大丈夫ですか。": "sv5-clinic-26",
    "薬にアレルギーがあります。": "sv5-clinic-27",
    "成分を確認してもらえますか。": "sv5-clinic-28",
    "痛み止めをください。": "sv5-clinic-29",
    "胃薬はありますか。": "sv5-clinic-30",
    "来週から新しい部署で働くことになりました。": "pt-355-ex1",
    "会議は金曜日に行うことになりました。": "pt-355-ex2",
    "このお皿は壊れやすいですか。": "pt-456-ex1",
    "このガラスは壊れやすいですか。": "pt-456-ex2",
    "休みなのだから、ゆっくり休んでください。": "pt-552-ex1",
    "時間があるのだから、歩いて行きましょう。": "pt-552-ex2",
    "ここで切符を買うことができます。": "pt-356-ex1",
    "このカードで支払うことができますか。": "pt-356-ex2",
    "この箱を壊さないでください。": "pt-457-ex1",
    "ガラスを壊さないでください。": "pt-457-ex2",
    "明日は休みですから、家族と出かけます。": "pt-553-ex1",
    "危ないですから、気をつけてください。": "pt-553-ex2",
    "今日は家で休むことにする。": "pt-357-ex1",
    "明日は早く寝ることにする。": "pt-357-ex2",
    "このお菓子を別々に包んでもらえますか。": "pt-458-ex1",
    "プレゼント用に別々に包んでもらえますか。": "pt-458-ex2",
    "知っているくせに、教えてくれません。": "pt-554-ex1",
    "子供のくせに、大人みたいなことを言います。": "pt-554-ex2",
    "来月、大阪に転勤することになる。": "pt-358-ex1",
    "来月、結婚することになる。": "pt-358-ex2",
    "この箸に名前を入れてもらえますか。": "pt-459-ex1",
    "このタオルに名前を入れてもらえますか。": "pt-459-ex2",
    "お客さんが多すぎるようで、入れませんでした。": "pt-555-ex1",
    "熱があるようで、頭が痛いです。": "pt-555-ex2",
    "この電車はよく遅れることがあります。": "pt-359-ex1",
    "週末は一人で散歩することがあります。": "pt-359-ex2",
    "このお菓子を海外に送りたいです。": "pt-460-ex1",
    "この人形を海外に送りたいです。": "pt-460-ex2",
    "明日は雨だそうで、傘を持って行きます。": "pt-556-ex1",
    "店は休みだそうで、別の店に行きました。": "pt-556-ex2",
    "この機械は動かないことがあります。": "pt-360-ex1",
    "バスが来ないことがあります。": "pt-360-ex2",
    "この荷物はいつ届きますか。": "pt-461-ex1",
    "海外への荷物はいつ届きますか。": "pt-461-ex2",
    "人気店だけあって、味は最高です。": "pt-557-ex1",
    "京都だけあって、お寺が多いです。": "pt-557-ex2",
    "雨の場合は中止です。": "pt-361-ex1",
    "パスポートをなくした場合は、大使館に連絡してください。": "pt-361-ex2",
    "このケーキは配達できますか。": "pt-462-ex1",
    "ホテルまで配達できますか。": "pt-462-ex2",
    "有名な店だけに、値段も高いです。": "pt-558-ex1",
    "楽しみにしていただけに、残念でした。": "pt-558-ex2",
    "もっと早く来ればよかったです。": "pt-362-ex1",
    "日本語を勉強すればよかったです。": "pt-362-ex2",
    "ここで荷物を受け取れますか。": "pt-463-ex1",
    "フロントで荷物を受け取れますか。": "pt-463-ex2",
    "だって疲れたもん。": "pt-559-ex1",
    "美味しいもん、もっと食べたい。": "pt-559-ex2",
    "少し休んだらどうですか。": "pt-363-ex1",
    "駅に電話したらどうですか。": "pt-363-ex2",
    "スーツケースの宅配を頼みたいです。": "pt-464-ex1",
    "お土産の宅配を頼みたいです。": "pt-464-ex2",
    "時間は大切にするものだ。": "pt-560-ex1",
    "子供は外で遊ぶものだ。": "pt-560-ex2",
    "一緒にラーメンを食べてみませんか。": "pt-364-ex1",
    "この温泉に入ってみませんか。": "pt-364-ex2",
    "ここにホテルの住所を書きます。": "pt-465-ex1",
    "送り先の住所を書きます。": "pt-465-ex2",
    "そんな高いもの、買うものか。": "pt-561-ex1",
    "もう二度と行くものか。": "pt-561-ex2",
    "少し待ってくださいませんか。": "pt-365-ex1",
    "この荷物を持ってくださいませんか。": "pt-365-ex2",
    "ホテルの電話番号を教えてください。": "pt-466-ex1",
    "この店の電話番号を教えてください。": "pt-466-ex2",
    "心配することはないですよ。": "pt-562-ex1",
    "急ぐことはないです。": "pt-562-ex2",
    "タクシーを呼んでいただきました。": "pt-366-ex1",
    "案内していただいて助かりました。": "pt-366-ex2",
    "ホテルに電話してください。": "pt-467-ex1",
    "タクシー会社に電話してください。": "pt-467-ex2",
    "行けないことはないですが、遠いです。": "pt-563-ex1",
    "食べないことはないですが、好きではありません。": "pt-563-ex2",
    "子供を一人で行かせないでください。": "pt-367-ex1",
    "子供にスマホを使わせないでください。": "pt-367-ex2",
    "ホテルのフロントに伝えてください。": "pt-468-ex1",
    "田中さんに伝えてください。": "pt-468-ex2",
    "「おもてなし」というのは、心のこもったサービスです。": "pt-564-ex1",
    "「旬」というのは、食べごろのことです。": "pt-564-ex2",
    "出口は右と書いてあります。": "pt-368-ex1",
    "ここに「立入禁止」と書いてあります。": "pt-368-ex2",
    "ホテルに連絡してもらえますか。": "pt-469-ex1",
    "病院に連絡してもらえますか。": "pt-469-ex2",
    "こんなに美味しいとは思わなかったです。": "pt-565-ex1",
    "日本で雪が降るとは思わなかったです。": "pt-565-ex2",
    "この漢字は何と読みますか。": "pt-369-ex1",
    "「渋谷」はシブヤと読みます。": "pt-369-ex2",
    "ホテルから電話がありましたか。": "pt-470-ex1",
    "病院から電話がありましたか。": "pt-470-ex2",
    "この店は有名だと聞きました。": "pt-566-ex1",
    "駅の近くにいいホテルがあると聞きました。": "pt-566-ex2",
    "これは日本で「おでん」と呼びます。": "pt-370-ex1",
    "みんなは彼を「先生」と呼びます。": "pt-370-ex2",
    "この店は何時までやっていますか。": "pt-471-ex1",
    "この居酒屋は何時までやっていますか。": "pt-471-ex2",
    "この城は日本で一番美しいと言われています。": "pt-567-ex1",
    "この料理は健康にいいと言われています。": "pt-567-ex2",
    "ここは「水の都」と呼ばれています。": "pt-371-ex1",
    "富士山は日本一の山と呼ばれています。": "pt-371-ex2",
    "このコンビニは24時間営業ですか。": "pt-472-ex1",
    "この駐車場は24時間営業ですか。": "pt-472-ex2",
    "看板に「営業中」と書いてある。": "pt-568-ex1",
    "注意書きに「水気厳禁」と書いてある。": "pt-568-ex2",
    "Suicaを使います。": "pt-372-ex1",
    "現金を使いますか、カードを使いますか。": "pt-372-ex2",
    "この店は週末も営業していますか。": "pt-473-ex1",
    "この美術館は週末も営業していますか。": "pt-473-ex2",
    "説明書に保証期間は一年と書かれています。": "pt-569-ex1",
    "記事に料金改定と書かれています。": "pt-569-ex2",
    "このエレベーターは使わないでください。": "pt-373-ex1",
    "ここではクーポンを使わないでください。": "pt-373-ex2",
    "このホテルは駅から徒歩何分ですか。": "pt-474-ex1",
    "この店は駅から徒歩何分ですか。": "pt-474-ex2",
    "ここに名前と書いてください。": "pt-570-ex1",
    "備考欄に「午後」と書いてください。": "pt-570-ex2",
    "飲み物を持って行きます。": "pt-374-ex1",
    "傘を持って行ったほうがいいですよ。": "pt-374-ex2",
    "浅草駅は何番出口ですか。": "pt-475-ex1",
    "この駅は何番出口ですか。": "pt-475-ex2",
    "この町は「さくら」と発音します。": "pt-571-ex1",
    "このお店の名前は「さくら」と発音します。": "pt-571-ex2",
    "明日、パスポートを持って来ます。": "pt-375-ex1",
    "部屋からタオルを持って来てください。": "pt-375-ex2",
    "この駅は何線の駅ですか。": "pt-476-ex1",
    "新宿駅は何線の駅ですか。": "pt-476-ex2",
    "「いただきます」は「もらう」という意味です。": "pt-572-ex1",
    "「道」は「みち」という意味です。": "pt-572-ex2",
    "お土産を持って帰ります。": "pt-376-ex1",
    "傘を持って帰るのを忘れないでください。": "pt-376-ex2",
    "このホテルの最寄り駅はどこですか。": "pt-477-ex1",
    "この美術館の最寄り駅はどこですか。": "pt-477-ex2",
    "日本ではこれを「お新香」と言います。": "pt-573-ex1",
    "彼は私のことを「先生」と言います。": "pt-573-ex2",
    "メニューを持ってきてください。": "pt-377-ex1",
    "お水を持ってきてください。": "pt-377-ex2",
    "ここから一番近い駅はどこですか。": "pt-478-ex1",
    "空港から一番近い駅はどこですか。": "pt-478-ex2",
    "パンフレットに料金が書いてあります。": "pt-574-ex1",
    "ホワイトボードに集合時間が書いてあります。": "pt-574-ex2",
    "傘を忘れないでください。": "pt-378-ex1",
    "予約の時間を忘れないでください。": "pt-378-ex2",
    "空港へ行くバスはありますか。": "pt-479-ex1",
    "この温泉へ行くバスはありますか。": "pt-479-ex2",
    "ご指摘の内容に相違ありません。": "pt-575-ex1",
    "料金は一万円に相違ありません。": "pt-575-ex2",
    "パスポートをなくさないでください。": "pt-379-ex1",
    "財布をなくさないように気をつけてください。": "pt-379-ex2",
    "空港行きのバスは何時に出ますか。": "pt-480-ex1",
    "京都行きのバスは何時に出ますか。": "pt-480-ex2",
    "雨でも行かないわけにはいきません。": "pt-576-ex1",
    "お礼を言わないわけにはいきません。": "pt-576-ex2",
    "パンフレットをいただけますか。": "pt-381-ex1",
    "お水をいただけますか。": "pt-381-ex2",
    "空港行きのバスはどこから出ますか。": "pt-481-ex1",
    "博多行きのバスはどこから出ますか。": "pt-481-ex2",
    "値段が高くても買わざるを得ない。": "pt-577-ex1",
    "事情を知った以上、対応せざるを得ない。": "pt-577-ex2",
    "温かいお茶をいただきたいです。": "pt-382-ex1",
    "お勧めの料理をいただきたいです。": "pt-382-ex2",
    "駅前でバスを降ります。": "pt-482-ex1",
    "次のバス停でバスを降ります。": "pt-482-ex2",
    "悪天候で中止を余儀なくされました。": "pt-578-ex1",
    "工事のため変更を余儀なくされました。": "pt-578-ex2",
    "お土産を差し上げます。": "pt-383-ex1",
    "父に時計を差し上げました。": "pt-383-ex2",
    "空港バスのバス停はどこですか。": "pt-483-ex1",
    "この路線のバス停はどこですか。": "pt-483-ex2",
    "雨で遅れる恐れがございます。": "pt-579-ex1",
    "満席になる恐れがございます。": "pt-579-ex2",
    "明日、御社に伺います。": "pt-384-ex1",
    "午後三時にお宅に伺います。": "pt-384-ex2",
    "このホテルでタクシーを拾えますか。": "pt-484-ex1",
    "駅前でタクシーを拾えますか。": "pt-484-ex2",
    "ご担当者様に確認させていただきたく存じます。": "pt-580-ex1",
    "資料を送付させていただきたく存じます。": "pt-580-ex2",
    "パンフレットを拝見します。": "pt-385-ex1",
    "お名刺を拝見してもよろしいですか。": "pt-385-ex2",
    "駅までタクシーでいくらですか。": "pt-485-ex1",
    "空港までタクシーでいくらですか。": "pt-485-ex2",
    "一度説明させていただければ幸いです。": "pt-581-ex1",
    "写真を撮らせていただければ幸いです。": "pt-581-ex2",
    "この店をご存じですか。": "pt-386-ex1",
    "田中先生をご存じですか。": "pt-386-ex2",
    "この旅館は車で何分ですか。": "pt-486-ex1",
    "空港は車で何分ですか。": "pt-486-ex2",
    "ご協力のほどよろしくお願いいたします。": "pt-582-ex1",
    "ご確認のほどよろしくお願いいたします。": "pt-582-ex2",
    "明日の朝、駅に参ります。": "pt-387-ex1",
    "すぐに現場に参ります。": "pt-387-ex2",
    "この道は渋滞していますか。": "pt-487-ex1",
    "高速道路は渋滞していますか。": "pt-487-ex2",
    "ご理解のほどお願い申し上げます。": "pt-583-ex1",
    "ご了承のほどお願い申し上げます。": "pt-583-ex2",
    "資料を持ってまいります。": "pt-388-ex1",
    "また後日参ります。": "pt-388-ex2",
    "駅の近くで道が混んでいますか。": "pt-488-ex1",
    "この時間は道が混んでいますか。": "pt-488-ex2",
    "金曜日までにご返信いただけますと幸いです。": "pt-584-ex1",
    "明日までにご返信いただけますと幸いです。": "pt-584-ex2",
    "先生は待っておられました。": "pt-389-ex1",
    "社長は会議室におられました。": "pt-389-ex2",
    "この駐車場に車を止めてもいいですか。": "pt-489-ex1",
    "ホテルの前に車を止めてもいいですか。": "pt-489-ex2",
    "料金につきまして、別途ご連絡いたします。": "pt-585-ex1",
    "日程につきまして、改めてご案内します。": "pt-585-ex2",
    "ここに座らせていただけますか。": "pt-390-ex1",
    "写真を撮らせていただけますか。": "pt-390-ex2",
    "このホテルにバイクを置けますか。": "pt-490-ex1",
    "駅の近くにバイクを置けますか。": "pt-490-ex2",
    "お支払いに関しまして、ご案内いたします。": "pt-586-ex1",
    "営業時間に関しまして、変更がございます。": "pt-586-ex2",
    "部屋の鍵をなくさせないでいただけますか。": "pt-391-ex1",
    "ここに車を止めさせないでいただけますか。": "pt-391-ex2",
    "駅前で自転車を借りられますか。": "pt-491-ex1",
    "このホテルで自転車を借りられますか。": "pt-491-ex2",
    "試験に向けて毎日勉強しています。": "pt-587-ex1",
    "オープンに向けて準備を進めています。": "pt-587-ex2",
    "こちらに座ってもよろしいですか。": "pt-392-ex1",
    "お手洗いを借りてもよろしいですか。": "pt-392-ex2",
    "自転車の返却場所はどこですか。": "pt-492-ex1",
    "傘の返却場所はどこですか。": "pt-492-ex2",
    "前回の反省を踏まえて、計画を立てました。": "pt-588-ex1",
    "お客様の意見を踏まえて、メニューを変えました。": "pt-588-ex2",
    "この店は人気があるように感じます。": "pt-393-ex1",
    "少し値段が高いように感じます。": "pt-393-ex2",
    "このイベントは雨でも大丈夫ですか。": "pt-493-ex1",
    "この船は雨でも大丈夫ですか。": "pt-493-ex2",
    "本日の会議をもちまして終了いたします。": "pt-589-ex1",
    "七月をもちまして閉店いたします。": "pt-589-ex2",
    "あの人は学生のように見えます。": "pt-394-ex1",
    "この地図は分かりやすいように見えます。": "pt-394-ex2",
    "この公園は台風で休みになりますか。": "pt-494-ex1",
    "この美術館は台風で休みになりますか。": "pt-494-ex2",
    "この展示会を皮切りに、全国でツアーを行います。": "pt-590-ex1",
    "ゴールデンウィークを皮切りに、旅行者が増えます。": "pt-590-ex2",
    "ご都合が悪いようでしたら、日を変えましょう。": "pt-395-ex1",
    "お忙しいようでしたら、電話でも構いません。": "pt-395-ex2",
    "この店は明日やっていますか。": "pt-495-ex1",
    "この温泉は明日やっていますか。": "pt-495-ex2",
    "年齢を問わず、誰でも参加できます。": "pt-591-ex1",
    "天候を問わず、イベントは行います。": "pt-591-ex2",
    "ここは午後八時に閉まるようになっています。": "pt-396-ex1",
    "この機械は自動で止まるようになっています。": "pt-396-ex2",
    "この店は夜も開いていますか。": "pt-496-ex1",
    "この薬局は夜も開いていますか。": "pt-496-ex2",
    "雨にもかかわらず、たくさんの人が来ました。": "pt-592-ex1",
    "休みにもかかわらず、店は開いていました。": "pt-592-ex2",
    "毎朝走るようになりました。": "pt-397-ex1",
    "早く起きるようになりました。": "pt-397-ex2",
    "この店は日曜日に開いていますか。": "pt-497-ex1",
    "この美術館は日曜日に開いていますか。": "pt-497-ex2",
    "安いとはいうものの、品質はいいです。": "pt-593-ex1",
    "近いとはいうものの、歩くと二十分かかります。": "pt-593-ex2",
    "お酒を飲まなくなりました。": "pt-398-ex1",
    "店はもう開かなくなりました。": "pt-398-ex2",
    "このレストランは予約なしでも入れますか。": "pt-498-ex1",
    "この温泉は予約なしでも入れますか。": "pt-498-ex2",
    "毎日でないまでも、週に一度は運動したいです。": "pt-594-ex1",
    "完璧でないまでも、よくできました。": "pt-594-ex2",
    "コンビニで飲み物を買ってきました。": "pt-399-ex1",
    "だいぶ暖かくなってきました。": "pt-399-ex2",
    "この人気店は並ばずに入れますか。": "pt-499-ex1",
    "この博物館は並ばずに入れますか。": "pt-499-ex2",
    "言うまでもなく、健康が一番大切です。": "pt-595-ex1",
    "説明するまでもなく、これは人気の店です。": "pt-595-ex2",
    "みんなで公園まで歩いていきました。": "pt-400-ex1",
    "空が暗くなっていきました。": "pt-400-ex2",
    "このお寺は写真を撮ってもいいですか。": "pt-500-ex1",
    "この店内は写真を撮ってもいいですか。": "pt-500-ex2",
    "開店に先立ちまして、ご案内申し上げます。": "pt-596-ex1",
    "会議に先立ちまして、資料をご確認ください。": "pt-596-ex2",
    "旅行は何日間ですか。": "pt-605-ex1",
    "留学は何日間ですか。": "pt-605-ex2",
    "この店は車椅子で入れますか。": "pt-739-ex1",
    "お寺は車椅子で入れますか。": "pt-739-ex2",
    "これは努力の結果にほかならない。": "pt-597-ex1",
    "彼が来たのは親切心にほかならない。": "pt-597-ex2",
    "この傘はだれのですか。": "pt-606-ex1",
    "この車はだれのですか。": "pt-606-ex2",
    "このホテルにWi-Fiはありますか。": "pt-740-ex1",
    "店内にWi-Fiはありますか。": "pt-740-ex2",
    "法律に基づき、手続きを行います。": "pt-598-ex1",
    "このデータに基づき、料金を決めました。": "pt-598-ex2",
    "この部屋はどのくらいの大きさですか。": "pt-607-ex1",
    "この箱はどのくらいの大きさですか。": "pt-607-ex2",
    "席にコンセントはありますか。": "pt-741-ex1",
    "この部屋にコンセントはありますか。": "pt-741-ex2",
    "その計画をめぐって、意見が分かれています。": "pt-599-ex1",
    "料金をめぐって、交渉が続いています。": "pt-599-ex2",
    "このスーツケースはどのくらいの重さですか。": "pt-608-ex1",
    "この荷物はどのくらいの重さですか。": "pt-608-ex2",
    "この店に駐車場はありますか。": "pt-742-ex1",
    "ホテルに駐車場はありますか。": "pt-742-ex2",
    "工事に伴い、道路が閉鎖されます。": "pt-600-ex1",
    "値上げに伴い、メニューが新しくなります。": "pt-600-ex2",
    "このお茶はどこで作られましたか。": "pt-609-ex1",
    "この皿はどこで作られましたか。": "pt-609-ex2",
    "この店は何時から混みますか。": "pt-743-ex1",
    "駅は何時から混みますか。": "pt-743-ex2",
    "席をご案内いたします。": "pt-872-ex1",
    "部屋をご案内いたします。": "pt-872-ex2",
    "駅はどうやって行きますか。": "pt-610-ex1",
    "市役所はどうやって行きますか。": "pt-610-ex2",
    "この人気店は待ち時間がどのくらいですか。": "pt-744-ex1",
    "入場は待ち時間がどのくらいですか。": "pt-744-ex2",
    "お部屋をご用意いたします。": "pt-873-ex1",
    "お水をご用意いたします。": "pt-873-ex2",
    "夏休みはいつまでですか。": "pt-611-ex1",
    "展示会はいつまでですか。": "pt-611-ex2",
    "七時に二名でお願いします。": "pt-745-ex1",
    "夜八時に二名でお願いします。": "pt-745-ex2",
    "朝食をご用意いただけますか。": "pt-874-ex1",
    "お茶をご用意いただけますか。": "pt-874-ex2",
    "映画はいつ始まりますか。": "pt-612-ex1",
    "セールはいつ始まりますか。": "pt-612-ex2",
    "餃子を三人分お願いします。": "pt-746-ex1",
    "チャーハンを三人分お願いします。": "pt-746-ex2",
    "本人確認をさせていただきます。": "pt-875-ex1",
    "予約内容を確認させていただきます。": "pt-875-ex2",
    "このスープはどんな味ですか。": "pt-613-ex1",
    "このお菓子はどんな味ですか。": "pt-613-ex2",
    "ラーメンを一人前ください。": "pt-747-ex1",
    "寿司を一人前ください。": "pt-747-ex2",
    "この資料はご覧になりましたか。": "pt-876-ex1",
    "その動画はご覧になりましたか。": "pt-876-ex2",
    "みかんはいくつですか。": "pt-614-ex1",
    "お皿はいくつですか。": "pt-614-ex2",
    "ご飯を少なめでお願いします。": "pt-748-ex1",
    "砂糖を少なめでお願いします。": "pt-748-ex2",
    "こちらをご覧ください。": "pt-877-ex1",
    "画面をご覧ください。": "pt-877-ex2",
    "会議は何時がいいですか。": "pt-615-ex1",
    "訪問は何時がいいですか。": "pt-615-ex2",
    "ネギを多めでお願いします。": "pt-749-ex1",
    "氷を多めでお願いします。": "pt-749-ex2",
    "メールをご覧になりましたでしょうか。": "pt-878-ex1",
    "資料をご覧になりましたでしょうか。": "pt-878-ex2",
    "どうしたんですか。": "pt-616-ex1",
    "どこへ行くんですか。": "pt-616-ex2",
    "会計を別々にしてください。": "pt-750-ex1",
    "袋を別々にしてください。": "pt-750-ex2",
    "ご予約はお済みですか。": "pt-879-ex1",
    "お支払いはお済みですか。": "pt-879-ex2",
    "明日は引っ越しなんです。": "pt-617-ex1",
    "実は初めてなんです。": "pt-617-ex2",
    "ライスを大盛りでお願いします。": "pt-751-ex1",
    "麺を大盛りでお願いします。": "pt-751-ex2",
    "手続きはお済みでしょうか。": "pt-880-ex1",
    "ご確認はお済みでしょうか。": "pt-880-ex2",
    "駅はどこなんですけど。": "pt-618-ex1",
    "予約したいんですけど。": "pt-618-ex2",
    "ライスを小盛りでお願いします。": "pt-752-ex1",
    "パスタを小盛りでお願いします。": "pt-752-ex2",
    "手続きを済ませておきます。": "pt-881-ex1",
    "支払いを済ませておきます。": "pt-881-ex2",
    "予約したいんですが。": "pt-619-ex1",
    "道を聞きたいんですが。": "pt-619-ex2",
    "コーヒーを甘くしてください。": "pt-753-ex1",
    "紅茶を甘くしてください。": "pt-753-ex2",
    "資料を差し替えいたします。": "pt-882-ex1",
    "画像を差し替えいたします。": "pt-882-ex2",
    "時間がないのです。": "pt-620-ex1",
    "用事があるのです。": "pt-620-ex2",
    "コーヒーを甘くしないでください。": "pt-754-ex1",
    "紅茶を甘くしないでください。": "pt-754-ex2",
    "誤りを修正いたしました。": "pt-883-ex1",
    "資料を修正いたしました。": "pt-883-ex2",
    "忘れていたのだ。": "pt-621-ex1",
    "そういうことなのだ。": "pt-621-ex2",
    "スープを辛くしてください。": "pt-755-ex1",
    "ラーメンを辛くしてください。": "pt-755-ex2",
    "誤字を修正させていただきました。": "pt-884-ex1",
    "日付を修正させていただきました。": "pt-884-ex2",
    "早く寝なさい。": "pt-622-ex1",
    "宿題をしなさい。": "pt-622-ex2",
    "スープを辛くしないでください。": "pt-756-ex1",
    "ラーメンを辛くしないでください。": "pt-756-ex2",
    "資料を拝見いたしました。": "pt-885-ex1",
    "メールを拝見いたしました。": "pt-885-ex2",
    "昨日は勉強しませんでした。": "pt-623-ex1",
    "朝ご飯を食べませんでした。": "pt-623-ex2",
    "お茶は常温で大丈夫ですか。": "pt-757-ex1",
    "お水は常温で大丈夫ですか。": "pt-757-ex2",
    "ご意見を伺いました。": "pt-886-ex1",
    "ご都合を伺いました。": "pt-886-ex2",
    "この部屋は広くありません。": "pt-624-ex1",
    "この本は高くありません。": "pt-624-ex2",
    "お皿は足りていますか。": "pt-758-ex1",
    "椅子は足りていますか。": "pt-758-ex2",
    "ご注文を承りました。": "pt-887-ex1",
    "ご予約を承りました。": "pt-887-ex2",
    "昨日は寒くありませんでした。": "pt-625-ex1",
    "その店は安くありませんでした。": "pt-625-ex2",
    "ウイスキーを水でお願いします。": "pt-759-ex1",
    "お酒を水でお願いします。": "pt-759-ex2",
    "ご予約を承っております。": "pt-888-ex1",
    "ご意見を承っております。": "pt-888-ex2",
    "学生じゃありません。": "pt-626-ex1",
    "今日は休みじゃありません。": "pt-626-ex2",
    "スープを温かいままでお願いします。": "pt-760-ex1",
    "弁当を温かいままでお願いします。": "pt-760-ex2",
    "お礼を申し上げます。": "pt-889-ex1",
    "一言申し上げます。": "pt-889-ex2",
    "昨日は休みじゃありませんでした。": "pt-627-ex1",
    "それは私の傘じゃありませんでした。": "pt-627-ex2",
    "ビールを冷たくしてお願いします。": "pt-761-ex1",
    "お茶を冷たくしてお願いします。": "pt-761-ex2",
    "好評だと伺っております。": "pt-890-ex1",
    "お元気だと伺っております。": "pt-890-ex2",
    "昔は医者だった。": "pt-628-ex1",
    "あの日は雨だった。": "pt-628-ex2",
    "スープが冷めています。": "pt-762-ex1",
    "コーヒーが冷めています。": "pt-762-ex2",
    "田中様と存じ上げております。": "pt-891-ex1",
    "先生と存じ上げております。": "pt-891-ex2",
    "昨日は休みじゃなかった。": "pt-629-ex1",
    "それは夢じゃなかった。": "pt-629-ex2",
    "お湯が熱すぎます。": "pt-763-ex1",
    "お茶が熱すぎます。": "pt-763-ex2",
    "休業と承りました。": "pt-892-ex1",
    "変更と承りました。": "pt-892-ex2",
    "この店は安くない。": "pt-630-ex1",
    "今日は暑くない。": "pt-630-ex2",
    "スープが薄いです。": "pt-764-ex1",
    "コーヒーが薄いです。": "pt-764-ex2",
    "明日は休みとのことです。": "pt-893-ex1",
    "社長は出張中とのことです。": "pt-893-ex2",
    "昨日は楽しかった。": "pt-631-ex1",
    "映画は面白かった。": "pt-631-ex2",
    "スープが濃すぎます。": "pt-765-ex1",
    "味噌汁が濃すぎます。": "pt-765-ex2",
    "延期との連絡がありました。": "pt-894-ex1",
    "到着との連絡がありました。": "pt-894-ex2",
    "高くなくて買いやすいです。": "pt-632-ex1",
    "難しくなくて安心しました。": "pt-632-ex2",
    "お肉が固いです。": "pt-766-ex1",
    "ご飯が固いです。": "pt-766-ex2",
    "完了との報告を受けました。": "pt-895-ex1",
    "事故との報告を受けました。": "pt-895-ex2",
    "休みでなくて残念です。": "pt-633-ex1",
    "静かでなくて眠れません。": "pt-633-ex2",
    "パンが柔らかすぎます。": "pt-767-ex1",
    "麺が柔らかすぎます。": "pt-767-ex2",
    "休業の旨、承りました。": "pt-896-ex1",
    "辞退の旨、承りました。": "pt-896-ex2",
    "コーヒーではなくお茶にします。": "pt-634-ex1",
    "平日ではなく週末に行きます。": "pt-634-ex2",
    "お金が足りません。": "pt-768-ex1",
    "人数が足りません。": "pt-768-ex2",
    "ご連絡の件、承知いたしました。": "pt-897-ex1",
    "変更の件、承知いたしました。": "pt-897-ex2",
    "日本は島国である。": "pt-635-ex1",
    "これは重要な問題である。": "pt-635-ex2",
    "荷物が多すぎます。": "pt-769-ex1",
    "辛い物が多すぎます。": "pt-769-ex2",
    "書類の件、確認いたしました。": "pt-898-ex1",
    "日程の件、確認いたしました。": "pt-898-ex2",
    "これは私の本だ。": "pt-636-ex1",
    "明日は休みだ。": "pt-636-ex2",
    "サイズを交換してもらえますか。": "pt-770-ex1",
    "商品を交換してもらえますか。": "pt-770-ex2",
    "見積もりの件でご連絡いたしました。": "pt-899-ex1",
    "面談の件でご連絡いたしました。": "pt-899-ex2",
    "新しいことをしてみる。": "pt-637-ex1",
    "自分で作ってみる。": "pt-637-ex2",
    "お水を追加してもらえますか。": "pt-771-ex1",
    "注文を追加してもらえますか。": "pt-771-ex2",
    "価格の件でお問い合わせいただきありがとうございます。": "pt-900-ex1",
    "商品の件でお問い合わせいただきありがとうございます。": "pt-900-ex2",
    "初めて作ってみた。": "pt-638-ex1",
    "その店に行ってみた。": "pt-638-ex2",
    "予約をキャンセルしてもらえますか。": "pt-772-ex1",
    "部屋をキャンセルしてもらえますか。": "pt-772-ex2",
    "ご連絡いただきましてありがとうございます。": "pt-901-ex1",
    "ご協力いただきましてありがとうございます。": "pt-901-ex2",
    "この箱を持ってくれませんか。": "pt-639-ex1",
    "窓を開けてくれませんか。": "pt-639-ex2",
    "色を別のものに変えてもらえますか。": "pt-773-ex1",
    "サイズを別のものに変えてもらえますか。": "pt-773-ex2",
    "ご来店いただき誠にありがとうございます。": "pt-902-ex1",
    "ご協力に誠にありがとうございます。": "pt-902-ex2",
    "写真を撮ってもらえませんか。": "pt-640-ex1",
    "少し待ってもらえませんか。": "pt-640-ex2",
    "注文した料理はまだ来ていません。": "pt-774-ex1",
    "友達はまだ来ていません。": "pt-774-ex2",
    "急なお願いで恐れ入りますが。": "pt-903-ex1",
    "お手数で恐れ入りますが。": "pt-903-ex2",
    "友達に手伝ってもらえました。": "pt-641-ex1",
    "先生に説明してもらえました。": "pt-641-ex2",
    "荷物が届いていません。": "pt-775-ex1",
    "メールが届いていません。": "pt-775-ex2",
    "早速ですが恐縮ではございますが。": "pt-904-ex1",
    "重ねてのお願いで恐縮ではございますが。": "pt-904-ex2",
    "妹に本を読んであげました。": "pt-642-ex1",
    "友達に道を教えてあげました。": "pt-642-ex2",
    "注文したものと違います。": "pt-776-ex1",
    "値段が違います。": "pt-776-ex2",
    "先に帰らせていただいてもよろしいでしょうか。": "pt-905-ex1",
    "写真を撮らせていただいてもよろしいでしょうか。": "pt-905-ex2",
    "母が作ってくれた。": "pt-643-ex1",
    "友達が貸してくれた。": "pt-643-ex2",
    "この近くに薬局はありますか。": "sv5-clinic-31",
    "夜中に開いている薬局はありますか。": "sv5-clinic-32",
    "この薬は子供にも使えますか。": "sv5-clinic-33",
    "妊娠していますが、大丈夫ですか。": "sv5-clinic-34",
    "処方箋なしで買えますか。": "sv5-clinic-35",
    "ジェネリックはありますか。": "sv5-clinic-36",
    "一般的な風邪薬のおすすめはありますか。": "sv5-clinic-37",
    "熱を測ってもらえますか。": "sv5-clinic-38",
    "この怪我を診てもらえますか。": "sv5-clinic-39",
    "捻挫をしました。": "sv5-clinic-40",
    "ここに痛みがあります。": "sv5-clinic-41",
    "昨日から具合が悪いです。": "sv5-clinic-42",
    "少し吐き気がします。": "sv5-clinic-43",
    "朝からめまいがします。": "sv5-clinic-44",
    "息をするのが苦しいです。": "sv5-clinic-45",
    "かゆいです。": "sv5-clinic-46",
    "服を脱いだ方がいいですか。": "sv5-clinic-47",
    "日本語が上手ではありません。ゆっくり話してください。": "sv5-clinic-48",
    "診察券を持っていません。": "sv5-clinic-49",
    "診断書をいただけますか。": "sv5-clinic-50",
    "四時に二人でお願いします。": "sv5-reserve-05",
    "名前はパクです。": "sv5-reserve-06",
    "予約名はパクゴヌです。": "sv5-reserve-07",
    "電話番号は何を書けばいいですか。": "sv5-reserve-08",
    "確認のメールをもらえますか。": "sv5-reserve-09",
    "予約を変更したいです。": "sv5-reserve-10",
    "時間を一時間遅らせたいです。": "sv5-reserve-11",
    "人数を三人に変えたいです。": "sv5-reserve-12",
    "予約をキャンセルしたいです。": "sv5-reserve-13",
    "キャンセル料はかかりますか。": "sv5-reserve-14",
    "予約時間に遅れそうです。": "sv5-reserve-15",
    "少し遅れても大丈夫ですか。": "sv5-reserve-16",
    "タクシーを一台お願いします。": "sv5-reserve-17",
    "駅までお願いします。": "sv5-reserve-18",
    "住所を伝えます。": "sv5-reserve-19",
    "この番号に電話をかけたいです。": "sv5-reserve-20",
    "国際電話はどうやってかけますか。": "sv5-reserve-21",
    "日本語で大丈夫ですか。": "sv5-reserve-22",
    "ゆっくり話してください。": "sv5-reserve-24",
    "聞こえません。": "sv5-reserve-25",
    "電波が悪いです。": "sv5-reserve-26",
    "後でかけ直します。": "sv5-reserve-27",
    "折り返し電話をもらえますか。": "sv5-reserve-28",
    "電話を切ってからまたかけます。": "sv5-reserve-29",
    "メッセージを残してもらえますか。": "sv5-reserve-30",
    "できれば英語でお願いします。": "sv5-reserve-31",
    "このホテルの予約を確認したいです。": "sv5-reserve-32",
    "名前で予約した者ですが。": "sv5-reserve-33",
    "チェックインの時間を教えてください。": "sv5-reserve-34",
    "タクシーの時間を指定できますか。": "sv5-reserve-35",
    "子供連れでも大丈夫ですか。": "sv5-reserve-36",
    "駐車場はありますか。": "sv5-reserve-37",
    "代金を先に払いますか。": "sv5-reserve-38",
    "支払い方法を教えてください。": "sv5-reserve-39",
    "領収書の名前を変えられますか。": "sv5-reserve-40",
    "テイクアウトの予約はできますか。": "sv5-reserve-41",
    "席の希望は伝えられますか。": "sv5-reserve-42",
    "窓側の席を希望します。": "sv5-reserve-43",
    "静かな席でお願いします。": "sv5-reserve-44",
    "席を予約できますか。": "sv5-reserve-45",
    "予約番号を伝えます。": "sv5-reserve-46",
    "予約の内容をメールで送ってください。": "sv5-reserve-47",
    "何時までにキャンセルすればいいですか。": "sv5-reserve-48",
    "ほかに空いている日はありますか。": "sv5-reserve-49",
    "また明日、電話します。": "sv5-reserve-50",
    "体調が悪いです。": "sv5-emg-05",
    "意識がもうろうとしています。": "sv5-emg-06",
    "倒れている人がいます。": "sv5-emg-07",
    "お店で財布を盗まれました。": "sv5-emg-08",
    "旅先でパスポートをなくしました。": "sv5-emg-09",
    "どこかで財布をなくしました。": "sv5-emg-10",
    "置き引きに遭いました。": "sv5-emg-12",
    "交番はどこですか。": "sv5-emg-13",
    "警察に届けたいです。": "sv5-emg-14",
    "盗難届を出したいです。": "sv5-emg-15",
    "遺失証明書をください。": "sv5-emg-16",
    "韓国大使館に連絡したいです。": "sv5-emg-17",
    "韓国語の通訳はいますか。": "sv5-emg-18",
    "家族に連絡したいです。": "sv5-emg-19",
    "火事です。": "sv5-emg-20",
    "煙が出ています。": "sv5-emg-21",
    "地震です。": "sv5-emg-22",
    "津波の心配はありますか。": "sv5-emg-23",
    "避難所はどこですか。": "sv5-emg-24",
    "高い場所へ逃げてください。": "sv5-emg-25",
    "海に落ちました。": "sv5-emg-26",
    "溺れている人がいます。": "sv5-emg-27",
    "けが人を運ぶのを手伝ってください。": "sv5-emg-28",
    "救急車を呼ぶ必要がありますか。": "sv5-emg-29",
    "この病院は救急を受け付けていますか。": "sv5-emg-30",
    "迷子になりました。": "sv5-emg-31",
    "ホテルの名前と住所はここに書いてあります。": "sv5-emg-32",
    "友達とはぐれました。": "sv5-emg-33",
    "集合場所が分かりません。": "sv5-emg-34",
    "終電を逃しました。": "sv5-emg-35",
    "財布の中身がありません。": "sv5-emg-36",
    "荷物を盗まれました。": "sv5-emg-37",
    "車にぶつかりました。": "sv5-emg-38",
    "自転車で転びました。": "sv5-emg-39",
    "頭を打ちました。": "sv5-emg-40",
    "アナフィラキシーの可能性があります。": "sv5-emg-41",
    "エピペンを持っています。": "sv5-emg-42",
    "薬を飲みすぎました。": "sv5-emg-43",
    "食べ物をのどに詰まらせました。": "sv5-emg-44",
    "ここを押すと痛いです。": "sv5-emg-45",
    "呼吸が苦しくて話せません。": "sv5-emg-46",
    "胸が痛いです。": "sv5-emg-47",
    "水が飲めません。": "sv5-emg-48",
    "助けを呼んでください。": "sv5-emg-49",
    "この近くに消防署はありますか。": "sv5-emg-50",
    "窓から離れてください。": "sv6-disaster-06",
    "火を消してください。": "sv6-disaster-07",
    "ガスの元栓を閉めましたか。": "sv6-disaster-08",
    "エレベーターを使わないでください。": "sv6-disaster-09",
    "階段で降りてください。": "sv6-disaster-10",
    "どこへ避難すればいいですか。": "sv6-disaster-11",
    "学区の避難所はどこですか。": "sv6-disaster-12",
    "小学校が避難所になっています。": "sv6-disaster-13",
    "ここは津波の危険がありますか。": "sv6-disaster-14",
    "高台へ逃げてください。": "sv6-disaster-15",
    "津波警報が出ています。": "sv6-disaster-16",
    "海岸に近づかないでください。": "sv6-disaster-17",
    "余震が続いています。": "sv6-disaster-18",
    "大きな余震が来るかもしれません。": "sv6-disaster-19",
    "建物が倒れる恐れがあります。": "sv6-disaster-20",
    "ここは危ないですか。": "sv6-disaster-21",
    "安全な場所はどこですか。": "sv6-disaster-22",
    "ケガをしました。": "sv6-disaster-23",
    "足を挟まれました。": "sv6-disaster-24",
    "誰か助けてください。": "sv6-disaster-25",
    "人が下敷きになっています。": "sv6-disaster-26",
    "家族と連絡が取れません。": "sv6-disaster-27",
    "安否確認をしています。": "sv6-disaster-28",
    "帰宅困難者になりました。": "sv6-disaster-29",
    "会社に泊まることになりました。": "sv6-disaster-30",
    "電車が止まっています。": "sv6-disaster-31",
    "駅は混雑しています。": "sv6-disaster-32",
    "携帯がつながりません。": "sv6-disaster-33",
    "充電がありません。": "sv6-disaster-34",
    "水を分けてもらえますか。": "sv6-disaster-35",
    "飲食料はどこで配っていますか。": "sv6-disaster-36",
    "給水所はどこですか。": "sv6-disaster-37",
    "トイレは使えますか。": "sv6-disaster-38",
    "電気が止まりました。": "sv6-disaster-39",
    "停電しています。": "sv6-disaster-40",
    "信号がついていません。": "sv6-disaster-41",
    "コンビニは開いていますか。": "sv6-disaster-42",
    "食べ物を買えないで困っています。": "sv6-disaster-43",
    "ここで何時間待てばいいですか。": "sv6-disaster-44",
    "避難所は満員ですか。": "sv6-disaster-45",
    "段ボールベッドをもらえますか。": "sv6-disaster-46",
    "毛布は足りていますか。": "sv6-disaster-47",
    "お年寄りの方から優先してください。": "sv6-disaster-48",
    "台風が近づいています。": "sv6-disaster-49",
    "暴風雨で外に出られません。": "sv6-disaster-50",
    "川の水があふれそうです。": "sv6-disaster-51",
    "土砂崩れがありました。": "sv6-disaster-52",
    "洪水注意報が出ています。": "sv6-disaster-53",
    "車は使わないほうがいいですか。": "sv6-disaster-54",
    "道路が冠水しています。": "sv6-disaster-55",
    "激しい雨で道が見えません。": "sv6-disaster-56",
    "雷が鳴っています。": "sv6-disaster-57",
    "警報が鳴りました。": "sv6-disaster-58",
    "スマホに緊急地震速報が来ました。": "sv6-disaster-59",
    "避難指示が出ました。": "sv6-disaster-60",
    "すぐに避難してください。": "sv6-disaster-61",
    "安全が確認できるまで戻らないでください。": "sv6-disaster-62",
    "輸送が止まっています。": "sv6-disaster-63",
    "新幹線は運休です。": "sv6-disaster-64",
    "空港の便が欠航しました。": "sv6-disaster-65",
    "バスは動いていますか。": "sv6-disaster-66",
    "タクシーは来ますか。": "sv6-disaster-67",
    "仮設トイレはありますか。": "sv6-disaster-68",
    "公衆電話はどこですか。": "sv6-disaster-69",
    "携帯の電池を節約しています。": "sv6-disaster-70",
    "家族に迎えに来てもらいます。": "sv6-disaster-71",
    "支援物資が届きました。": "sv6-disaster-72",
    "ボランティアの登録をしたいです。": "sv6-disaster-73",
    "ここは車で入れますか。": "sv6-disaster-74",
    "駐車場は開いていますか。": "sv6-disaster-75",
    "ペットと一緒に避難できますか。": "sv6-disaster-76",
    "ペットは避難所に入れますか。": "sv6-disaster-77",
    "薬が足りません。": "sv6-disaster-78",
    "持病の薬をもらいたいです。": "sv6-disaster-79",
    "けが人のために通路を空けてください。": "sv6-disaster-80",
    "日本語が分からない人がいます。": "sv6-disaster-81",
    "英語の案内はありますか。": "sv6-disaster-82",
    "避難所の開設状況を教えてください。": "sv6-disaster-83",
    "私の家は倒れました。": "sv6-disaster-84",
    "屋根が壊れました。": "sv6-disaster-85",
    "壁にひびが入っています。": "sv6-disaster-86",
    "ガス漏れのにおいがします。": "sv6-disaster-87",
    "水がもれています。": "sv6-disaster-88",
    "ここにいても大丈夫ですか。": "sv6-disaster-89",
    "どこに連絡すればいいですか。": "sv6-disaster-90",
    "市役所に届け出たいです。": "sv6-disaster-91",
    "罹災証明書がほしいです。": "sv6-disaster-92",
    "保険会社に連絡しました。": "sv6-disaster-93",
    "片付けを手伝ってもらえますか。": "sv6-disaster-94",
    "ゴミはどこに出せばいいですか。": "sv6-disaster-95",
    "災害ゴミの集積場はどこですか。": "sv6-disaster-96",
    "復旧の見込みはありますか。": "sv6-disaster-97",
    "もう一度連絡します。": "sv6-disaster-98",
    "お気をつけて帰ってください。": "sv6-disaster-99",
    "避難訓練はいつですか。": "sv6-disaster-100",
    "普通郵便でお願いします。": "sv6-delivery-06",
    "速達でお願いします。": "sv6-delivery-07",
    "書留でお願いします。": "sv6-delivery-08",
    "海外に送りたいです。": "sv6-delivery-09",
    "航空便でお願いします。": "sv6-delivery-10",
    "船便でお願いします。": "sv6-delivery-11",
    "国際郵便の料金はいくらですか。": "sv6-delivery-12",
    "この荷物は何日かかりますか。": "sv6-delivery-13",
    "追跡番号はありますか。": "sv6-delivery-14",
    "追跡できますか。": "sv6-delivery-15",
    "配送状況を調べたいです。": "sv6-delivery-16",
    "この荷物を送りたいです。": "sv6-delivery-17",
    "箱はありますか。": "sv6-delivery-18",
    "ダンボールをください。": "sv6-delivery-19",
    "割れ物です。": "sv6-delivery-20",
    "この袋で送れますか。": "sv6-delivery-21",
    "重さを量ってもらえますか。": "sv6-delivery-22",
    "この荷物のサイズを測ってもらえますか。": "sv6-delivery-23",
    "この荷物の送料はいくらですか。": "sv6-delivery-24",
    "代引きでお願いします。": "sv6-delivery-25",
    "着払いでお願いします。": "sv6-delivery-26",
    "元払いでお願いします。": "sv6-delivery-27",
    "配達日を指定できますか。": "sv6-delivery-28",
    "時間帯を指定できますか。": "sv6-delivery-29",
    "明日の午前中に届けてください。": "sv6-delivery-30",
    "日曜日は配達していますか。": "sv6-delivery-31",
    "再配達をお願いしたいです。": "sv6-delivery-32",
    "再配達はどうやって頼めますか。": "sv6-delivery-33",
    "不在票が入っていました。": "sv6-delivery-34",
    "この不在票の荷物を届けてください。": "sv6-delivery-35",
    "配達員の方が来ませんでした。": "sv6-delivery-36",
    "荷物がまだ届きません。": "sv6-delivery-37",
    "届け先の住所を間違えました。": "sv6-delivery-38",
    "昨日引っ越したばかりです。": "sv6-delivery-39",
    "転送をお願いできますか。": "sv6-delivery-40",
    "荷物を止めてもらえますか。": "sv6-delivery-41",
    "営業所に取りに行きたいです。": "sv6-delivery-42",
    "営業所はどこですか。": "sv6-delivery-43",
    "何時まで受け取れますか。": "sv6-delivery-44",
    "本人確認書類は必要ですか。": "sv6-delivery-45",
    "免許証を見せればいいですか。": "sv6-delivery-46",
    "サインは必要ですか。": "sv6-delivery-47",
    "ここにサインすればいいですか。": "sv6-delivery-48",
    "置き配をお願いできますか。": "sv6-delivery-49",
    "玄関前に置いてください。": "sv6-delivery-50",
    "宅配ボックスに入れてください。": "sv6-delivery-51",
    "宅配ボックスの暗証番号が分かりません。": "sv6-delivery-52",
    "宅配ボックスから荷物が取り出せません。": "sv6-delivery-53",
    "冷蔵品なので早めに届けてください。": "sv6-delivery-54",
    "冷凍で送ってもらえますか。": "sv6-delivery-55",
    "クール便でお願いします。": "sv6-delivery-56",
    "この荷物は持ち込みですか。": "sv6-delivery-57",
    "集荷に来てもらえますか。": "sv6-delivery-58",
    "集荷の予約をしたいです。": "sv6-delivery-59",
    "今日の何時ごろ来ますか。": "sv6-delivery-60",
    "キャンセルしたいです。": "sv6-delivery-61",
    "荷物を返送したいです。": "sv6-delivery-62",
    "返送先の住所を教えてください。": "sv6-delivery-63",
    "これは着払いで返せますか。": "sv6-delivery-64",
    "荷物を紛失しました。": "sv6-delivery-65",
    "荷物の中身が破れていました。": "sv6-delivery-66",
    "箱がつぶれていました。": "sv6-delivery-67",
    "補償はありますか。": "sv6-delivery-68",
    "損害賠償を請求したいです。": "sv6-delivery-69",
    "誤配されました。": "sv6-delivery-70",
    "隣の家に届いていました。": "sv6-delivery-71",
    "ポストに入りませんでした。": "sv6-delivery-72",
    "郵便受けに鍵がかかっています。": "sv6-delivery-73",
    "ポストの場所を教えてください。": "sv6-delivery-74",
    "この赤いポストは使えますか。": "sv6-delivery-75",
    "はがきを買いたいです。": "sv6-delivery-76",
    "年賀はがきはありますか。": "sv6-delivery-77",
    "切手のコレクションが趣味です。": "sv6-delivery-78",
    "郵便番号を教えてください。": "sv6-delivery-79",
    "この住所に郵便番号はありますか。": "sv6-delivery-80",
    "郵便物を転送したいです。": "sv6-delivery-81",
    "転居届を出しましたか。": "sv6-delivery-82",
    "郵便局の窓口は何時までですか。": "sv6-delivery-83",
    "土曜日もやっていますか。": "sv6-delivery-84",
    "ATMは何時まで使えますか。": "sv6-delivery-85",
    "ゆうパックで送りたいです。": "sv6-delivery-86",
    "レターパックをください。": "sv6-delivery-87",
    "レターパックで送れますか。": "sv6-delivery-88",
    "定形外郵便でお願いします。": "sv6-delivery-89",
    "レターパックプラスに入りますか。": "sv6-delivery-90",
    "縦横高さの合計を測ってもらえますか。": "sv6-delivery-91",
    "着払い伝票をください。": "sv6-delivery-92",
    "送り状の書き方を教えてください。": "sv6-delivery-93",
    "宛先はここに書きますか。": "sv6-delivery-94",
    "差出人の欄はどこですか。": "sv6-delivery-95",
    "電話番号を書き忘れました。": "sv6-delivery-96",
    "荷物を二つに分けて送れますか。": "sv6-delivery-97",
    "同じ宛先にもう一つ送りたいです。": "sv6-delivery-98",
    "代わりに受け取ってもらえますか。": "sv6-delivery-99",
    "住所変更の手続きをしたいです。": "sv6-delivery-100",
    "サインでも大丈夫ですか。": "sv6-bank-06",
    "窓口はどこですか。": "sv6-bank-07",
    "番号札を取ってください。": "sv6-bank-08",
    "呼ばれるまでここで待ちます。": "sv6-bank-09",
    "この用紙の書き方を教えてください。": "sv6-bank-10",
    "住所を書く欄はどこですか。": "sv6-bank-11",
    "振込をしたいです。": "sv6-bank-12",
    "送金したいです。": "sv6-bank-13",
    "この口座に振り込んでください。": "sv6-bank-14",
    "振込手数料はいくらですか。": "sv6-bank-15",
    "振込先を間違えました。": "sv6-bank-16",
    "振込がまだ届いていません。": "sv6-bank-17",
    "明日振り込みます。": "sv6-bank-18",
    "引き出しをしたいです。": "sv6-bank-19",
    "お金を下ろしたいです。": "sv6-bank-20",
    "残高を確認したいです。": "sv6-bank-21",
    "残高が足りません。": "sv6-bank-22",
    "通帳をなくしました。": "sv6-bank-23",
    "通帳を再発行したいです。": "sv6-bank-24",
    "キャッシュカードをなくしました。": "sv6-bank-25",
    "カードを止めてください。": "sv6-bank-26",
    "暗証番号を忘れました。": "sv6-bank-27",
    "暗証番号を間違えました。": "sv6-bank-28",
    "暗証番号がロックされました。": "sv6-bank-29",
    "ロックを解除してもらえますか。": "sv6-bank-30",
    "ATMはどこにありますか。": "sv6-bank-31",
    "ATMを使いたいです。": "sv6-bank-32",
    "ATMは何時までですか。": "sv6-bank-33",
    "手数料がかかりますか。": "sv6-bank-34",
    "画面を英語にできますか。": "sv6-bank-35",
    "英語の画面に切り替えてください。": "sv6-bank-36",
    "このボタンでいいですか。": "sv6-bank-37",
    "カードを入れる向きが分かりません。": "sv6-bank-38",
    "お札が出てきません。": "sv6-bank-39",
    "お金が戻りません。": "sv6-bank-40",
    "係の人を呼んでもらえますか。": "sv6-bank-41",
    "両替をお願いします。": "sv6-bank-42",
    "一万円札を崩せますか。": "sv6-bank-43",
    "小銭を両替したいです。": "sv6-bank-44",
    "両替機はどこですか。": "sv6-bank-45",
    "この紙幣は使えますか。": "sv6-bank-46",
    "汚れたお札は使えますか。": "sv6-bank-47",
    "硬貨が多すぎて入りません。": "sv6-bank-48",
    "預金をしたいです。": "sv6-bank-49",
    "毎月家賃を振り込んでいます。": "sv6-bank-50",
    "給料が振り込まれました。": "sv6-bank-51",
    "引き落としの日はいつですか。": "sv6-bank-52",
    "口座から引き落とされませんでした。": "sv6-bank-53",
    "自動引き落としを止めたいです。": "sv6-bank-54",
    "公共料金を口座振替にしたいです。": "sv6-bank-55",
    "ネットバンキングを始めたいです。": "sv6-bank-56",
    "アプリを登録したいです。": "sv6-bank-57",
    "ワンタイムパスワードが届きません。": "sv6-bank-58",
    "ログインできません。": "sv6-bank-59",
    "支店名を教えてください。": "sv6-bank-60",
    "支店コードはどこに書いてありますか。": "sv6-bank-61",
    "口座番号はこれで合っていますか。": "sv6-bank-62",
    "口座名義は私の名前です。": "sv6-bank-63",
    "外国人でも口座を作れますか。": "sv6-bank-64",
    "在留期間が一年未満でも大丈夫ですか。": "sv6-bank-65",
    "日本語が話せなくても開設できますか。": "sv6-bank-66",
    "審査に何日かかりますか。": "sv6-bank-67",
    "カードが届くまで何日かかりますか。": "sv6-bank-68",
    "カードが届きました。": "sv6-bank-69",
    "カードを有効にしたいです。": "sv6-bank-70",
    "暗証番号を変更したいです。": "sv6-bank-71",
    "住所を変更したいです。": "sv6-bank-72",
    "電話番号を変更しました。": "sv6-bank-73",
    "登録情報を更新してください。": "sv6-bank-74",
    "海外送金をしたいです。": "sv6-bank-75",
    "海外送金の手数料はいくらですか。": "sv6-bank-76",
    "送金先の国はフィリピンです。": "sv6-bank-77",
    "この送金はいつ届きますか。": "sv6-bank-78",
    "送金が届かないので調べてください。": "sv6-bank-79",
    "融資を受けたいです。": "sv6-bank-80",
    "住宅ローンについて相談したいです。": "sv6-bank-81",
    "クレジットカードを作りたいです。": "sv6-bank-82",
    "カードの審査は通りますか。": "sv6-bank-83",
    "引き落とし口座を登録したいです。": "sv6-bank-84",
    "残高証明書がほしいです。": "sv6-bank-85",
    "取引明細書をください。": "sv6-bank-86",
    "入金の確認をお願いします。": "sv6-bank-87",
    "入金が反映されていません。": "sv6-bank-88",
    "デビットカードは使えますか。": "sv6-bank-89",
    "この硬貨は使えますか。": "sv6-bank-90",
    "新しい紙幣ですか。": "sv6-bank-91",
    "記念硬貨は使えますか。": "sv6-bank-92",
    "千円札を小銭に替えてもらえますか。": "sv6-bank-93",
    "手数料を引いて振り込んでください。": "sv6-bank-94",
    "振込明細をください。": "sv6-bank-95",
    "この明細の内容を確認したいです。": "sv6-bank-96",
    "この引き落としは何ですか。": "sv6-bank-97",
    "知らない引き落としがあります。": "sv6-bank-98",
    "銀行のアプリをダウンロードしました。": "sv6-bank-99",
    "口座を解約したいです。": "sv6-bank-100",
    "缶と瓶は分けて出しますか。": "sv6-gomi-06",
    "ダンボールは回収してもらえますか。": "sv6-gomi-07",
    "古い家具はどうやって捨てますか。": "sv6-gomi-08",
    "粗大ゴミを出したいです。": "sv6-gomi-09",
    "粗大ゴミの予約をしたいです。": "sv6-gomi-10",
    "粗大ゴミ処理券はどこで買えますか。": "sv6-gomi-11",
    "このゴミは何ゴミですか。": "sv6-gomi-12",
    "これは燃えるゴミですか。": "sv6-gomi-13",
    "これは燃えないゴミですか。": "sv6-gomi-14",
    "プラスチックはどれに入れますか。": "sv6-gomi-15",
    "生ゴミは水を切って出してください。": "sv6-gomi-16",
    "ゴミ袋は指定のものを使いますか。": "sv6-gomi-17",
    "指定のゴミ袋はどこで買えますか。": "sv6-gomi-18",
    "この袋のサイズで合っていますか。": "sv6-gomi-19",
    "朝何時までに出せばいいですか。": "sv6-gomi-20",
    "前の日の夜に出してもいいですか。": "sv6-gomi-21",
    "カラスに荒らされました。": "sv6-gomi-22",
    "ゴミ収集車が来ませんでした。": "sv6-gomi-23",
    "収集日が変わったそうですね。": "sv6-gomi-24",
    "分別が間違っていたらどうなりますか。": "sv6-gomi-25",
    "名前のないゴミは回収されませんか。": "sv6-gomi-26",
    "名前を書く必要がありますか。": "sv6-gomi-27",
    "この地域のゴミカレンダーはどこにありますか。": "sv6-gomi-28",
    "外国語版のゴミの案内はありますか。": "sv6-gomi-29",
    "電池はどうやって捨てますか。": "sv6-gomi-30",
    "電球はどこに捨てますか。": "sv6-gomi-31",
    "スプレー缶はどう出しますか。": "sv6-gomi-32",
    "食用油はどうやって捨てますか。": "sv6-gomi-33",
    "布団は粗大ゴミですか。": "sv6-gomi-34",
    "自転車を捨てたいです。": "sv6-gomi-35",
    "家電製品はどうやって捨てますか。": "sv6-gomi-36",
    "パソコンは回収してもらえますか。": "sv6-gomi-37",
    "引っ越しでゴミがたくさん出ました。": "sv6-gomi-38",
    "一時的に多く出すことはできますか。": "sv6-gomi-39",
    "このゴミを回収してもらえますか。": "sv6-gomi-40",
    "ゴミ置き場はどこですか。": "sv6-gomi-41",
    "ゴミ置き場が汚れています。": "sv6-gomi-42",
    "ゴミ置き場の掃除は誰がしますか。": "sv6-gomi-43",
    "掃除当番は回ってきますか。": "sv6-gomi-44",
    "集合住宅のルールを教えてください。": "sv6-gomi-45",
    "管理人さんはどこにいますか。": "sv6-gomi-46",
    "自治会に入る必要がありますか。": "sv6-gomi-47",
    "自治会費はいくらですか。": "sv6-gomi-48",
    "回覧板が回ってきました。": "sv6-gomi-49",
    "回覧板を隣に回してください。": "sv6-gomi-50",
    "お隣さんに挨拶に行きたいです。": "sv6-gomi-51",
    "引っ越してきました。これからよろしくお願いします。": "sv6-gomi-52",
    "これはうちのものではありません。": "sv6-gomi-53",
    "洗濯物が飛んできました。": "sv6-gomi-54",
    "すみません、洗濯物が落ちていましたよ。": "sv6-gomi-55",
    "夜は静かにしてもらえますか。": "sv6-gomi-56",
    "上の部屋の音がうるさいです。": "sv6-gomi-57",
    "音楽の音が大きいです。": "sv6-gomi-58",
    "子どもが走る音がします。": "sv6-gomi-59",
    "夜十時以降は静かにしてください。": "sv6-gomi-60",
    "マンションの規約で禁止されています。": "sv6-gomi-61",
    "たばこの煙が入ってきます。": "sv6-gomi-62",
    "ベランダでの喫煙は禁止ですか。": "sv6-gomi-63",
    "駐輪場の使い方を教えてください。": "sv6-gomi-64",
    "自転車が邪魔になっています。": "sv6-gomi-65",
    "駐車場の場所を確認したいです。": "sv6-gomi-66",
    "誰かの車が私の場所に停まっています。": "sv6-gomi-67",
    "駐車券を見せてもらえますか。": "sv6-gomi-68",
    "共用廊下に物を置かないでください。": "sv6-gomi-69",
    "避難通路をふさがないでください。": "sv6-gomi-70",
    "消防署の点検があります。": "sv6-gomi-71",
    "水道の工事で断水があります。": "sv6-gomi-72",
    "エレベーターの点検はいつですか。": "sv6-gomi-73",
    "ゴミの分別ルールを確認したいです。": "sv6-gomi-74",
    "ごみ収集日を間違えました。": "sv6-gomi-75",
    "今日は収集日ではありません。": "sv6-gomi-76",
    "燃えるゴミの日は明日です。": "sv6-gomi-77",
    "地域の清掃活動に参加したいです。": "sv6-gomi-78",
    "町内清掃は日曜日の朝です。": "sv6-gomi-79",
    "防災訓練に参加しますか。": "sv6-gomi-80",
    "防犯灯が切れています。": "sv6-gomi-81",
    "不審な人がいました。": "sv6-gomi-82",
    "子どもが迷子になっていました。": "sv6-gomi-83",
    "交番に届け出ました。": "sv6-gomi-84",
    "猫に餌をあげないでください。": "sv6-gomi-85",
    "野良猫が増えています。": "sv6-gomi-86",
    "ゴミを荒らす猫がいます。": "sv6-gomi-87",
    "フェンスの外にゴミが出ています。": "sv6-gomi-88",
    "資源ごみの回収日は月に一度です。": "sv6-gomi-89",
    "びんは色ごとに分けますか。": "sv6-gomi-90",
    "ペットボトルのキャップは外しますか。": "sv6-gomi-91",
    "ラベルははがしますか。": "sv6-gomi-92",
    "紙パックは洗って出しますか。": "sv6-gomi-93",
    "古紙はひもで縛りますか。": "sv6-gomi-94",
    "この木は燃えるゴミですか。": "sv6-gomi-95",
    "壊れた傘はどう捨てますか。": "sv6-gomi-96",
    "このゴミは回収されませんでした。": "sv6-gomi-97",
    "理由を教えてもらえますか。": "sv6-gomi-98",
    "もう一度出し直します。": "sv6-gomi-99",
    "本当に助かりました。": "sv6-gomi-100",
    "貸しタオルはいくらですか。": "sv6-onsen-06",
    "タオルを持っていきます。": "sv6-onsen-07",
    "男湯はどちらですか。": "sv6-onsen-08",
    "女湯はどちらですか。": "sv6-onsen-09",
    "男湯と女湯が入れ替わりますか。": "sv6-onsen-10",
    "脱衣所はどこですか。": "sv6-onsen-11",
    "脱衣所のロッカーはどこですか。": "sv6-onsen-12",
    "ロッカーの鍵をください。": "sv6-onsen-13",
    "ロッカーに鍵をかけるのを忘れました。": "sv6-onsen-14",
    "ロッカーの鍵をなくしました。": "sv6-onsen-15",
    "先生が教えてくださる。": "pt-644-ex1",
    "社長が案内してくださる。": "pt-644-ex2",
    "これを注文していません。": "pt-778-ex1",
    "飲み物を注文していません。": "pt-778-ex2",
    "こちらに座ってもよろしいでしょうか。": "pt-906-ex1",
    "拝見してもよろしいでしょうか。": "pt-906-ex2",
    "私がお手伝いしてさしあげます。": "pt-645-ex1",
    "車で送ってさしあげます。": "pt-645-ex2",
    "準備は何分かかりますか。": "pt-779-ex1",
    "配達は何分かかりますか。": "pt-779-ex2",
    "確認していただいてもよろしいですか。": "pt-907-ex1",
    "記入していただいてもよろしいですか。": "pt-907-ex2",
    "弟に教えてやります。": "pt-646-ex1",
    "花に水をやってみます。": "pt-646-ex2",
    "バスは何分後に来ますか。": "pt-780-ex1",
    "料理は何分後に来ますか。": "pt-780-ex2",
    "お返事していただけますでしょうか。": "pt-908-ex1",
    "お送りしていただけますでしょうか。": "pt-908-ex2",
    "予約しておいてください。": "pt-647-ex1",
    "お皿を洗っておいてください。": "pt-647-ex2",
    "このバスは何時に出発しますか。": "pt-781-ex1",
    "フェリーは何時に出発しますか。": "pt-781-ex2",
    "ご検討していただきたく存じます。": "pt-909-ex1",
    "ご確認していただきたく存じます。": "pt-909-ex2",
    "ホテルを予約しておきました。": "pt-648-ex1",
    "資料をコピーしておきました。": "pt-648-ex2",
    "店員は何時に戻りますか。": "pt-782-ex1",
    "船は何時に戻りますか。": "pt-782-ex2",
    "ご確認いただけると幸いです。": "pt-910-ex1",
    "ご返信いただけると幸いです。": "pt-910-ex2",
    "財布を忘れてしまった。": "pt-649-ex1",
    "ケーキを食べてしまった。": "pt-649-ex2",
    "ここで何時まで待てますか。": "pt-783-ex1",
    "ロビーで何時まで待てますか。": "pt-783-ex2",
    "共有いただけると助かります。": "pt-911-ex1",
    "ご連絡いただけると助かります。": "pt-911-ex2",
    "パスポートはなくしてしまいませんでした。": "pt-650-ex1",
    "宿題は忘れてしまいませんでした。": "pt-650-ex2",
    "フロントに荷物を置いてもいいですか。": "pt-784-ex1",
    "ロッカーに荷物を置いてもいいですか。": "pt-784-ex2",
    "対応していただくことはできますか。": "pt-912-ex1",
    "参加していただくことはできますか。": "pt-912-ex2",
    "この料理を食べてみてください。": "pt-651-ex1",
    "このアプリを使ってみてください。": "pt-651-ex2",
    "バス停の場所はどこですか。": "pt-785-ex1",
    "入口の場所はどこですか。": "pt-785-ex2",
    "お手紙をいただきました。": "pt-913-ex1",
    "お菓子をいただきました。": "pt-913-ex2",
    "触るな。": "pt-652-ex1",
    "ここに入るな。": "pt-652-ex2",
    "電話番号を教えてください。": "pt-786-ex1",
    "ホテルの番号を教えてください。": "pt-786-ex2",
    "ご連絡をいただいております。": "pt-914-ex1",
    "ご意見をいただいております。": "pt-914-ex2",
    "そろそろ行こう。": "pt-653-ex1",
    "一緒に食べよう。": "pt-653-ex2",
    "予約の名前を確認します。": "pt-787-ex1",
    "お客様の名前を確認します。": "pt-787-ex2",
    "ご返信をいただけなかったでしょうか。": "pt-915-ex1",
    "ご確認をいただけなかったでしょうか。": "pt-915-ex2",
    "映画を見ない？": "pt-654-ex1",
    "お茶でも飲まない？": "pt-654-ex2",
    "田中さんを呼び出してください。": "pt-788-ex1",
    "担当者を呼び出してください。": "pt-788-ex2",
    "ご来店が難しい場合はご連絡ください。": "pt-916-ex1",
    "お支払いが難しい場合はお知らせください。": "pt-916-ex2",
    "早く寝たら？": "pt-655-ex1",
    "病院に行ったら？": "pt-655-ex2",
    "東京駅までお願いできますか。": "pt-789-ex1",
    "この住所までお願いできますか。": "pt-789-ex2",
    "変更が可能かどうかご確認いただけますか。": "pt-917-ex1",
    "参加が可能かどうかご確認いただけますか。": "pt-917-ex2",
    "彼に待つように言ってください。": "pt-656-ex1",
    "静かにするように言ってください。": "pt-656-ex2",
    "ホテルへ連れて行ってもらえますか。": "pt-790-ex1",
    "駅へ連れて行ってもらえますか。": "pt-790-ex2",
    "対応が可能かご教示ください。": "pt-918-ex1",
    "送付が可能かご教示ください。": "pt-918-ex2",
    "会議室で待つように伝えてください。": "pt-657-ex1",
    "時間を守るように伝えてください。": "pt-657-ex2",
    "近くの観光地を案内してもらえますか。": "pt-791-ex1",
    "この町を案内してもらえますか。": "pt-791-ex2",
    "遅れの可能性がございます。": "pt-919-ex1",
    "影響の可能性がございます。": "pt-919-ex2",
    "自転車に乗れるようになりました。": "pt-658-ex1",
    "泳げるようになりました。": "pt-658-ex2",
    "この辺りの地図をもらえますか。": "pt-792-ex1",
    "英語の地図をもらえますか。": "pt-792-ex2",
    "予約の必要がございます。": "pt-920-ex1",
    "ご確認の必要がございます。": "pt-920-ex2",
    "この花は桜に似ています。": "pt-659-ex1",
    "弟は父に似ています。": "pt-659-ex2",
    "お祭りのパンフレットはありますか。": "pt-793-ex1",
    "観光のパンフレットはありますか。": "pt-793-ex2",
    "来週の予定でございます。": "pt-921-ex1",
    "午後三時の予定でございます。": "pt-921-ex2",
    "その帽子が似合いますね。": "pt-660-ex1",
    "赤い色が似合います。": "pt-660-ex2",
    "この店の割引券はありますか。": "pt-794-ex1",
    "入場の割引券はありますか。": "pt-794-ex2",
    "明日の予定になっております。": "pt-922-ex1",
    "十月の予定になっております。": "pt-922-ex2",
    "鍵が見つかりません。": "pt-661-ex1",
    "住所が見つかりません。": "pt-661-ex2",
    "この店のサービスはありますか。": "pt-795-ex1",
    "荷物預かりのサービスはありますか。": "pt-795-ex2",
    "今週の予定でおります。": "pt-923-ex1",
    "来月の予定でおります。": "pt-923-ex2",
    "千円しかありません。": "pt-662-ex1",
    "時間が十分しかありません。": "pt-662-ex2",
    "体験の時間はどのくらいですか。": "pt-796-ex1",
    "見学の時間はどのくらいですか。": "pt-796-ex2",
    "会議を予定しております。": "pt-924-ex1",
    "発売を予定しております。": "pt-924-ex2",
    "英語だけじゃなくて中国語も話します。": "pt-663-ex1",
    "料理だけじゃなくて掃除も上手です。": "pt-663-ex2",
    "この公園は雨の日も営業していますか。": "pt-797-ex1",
    "この店は雨の日も営業していますか。": "pt-797-ex2",
    "導入を検討しております。": "pt-925-ex1",
    "変更を検討しております。": "pt-925-ex2",
    "犬もいます。": "pt-664-ex1",
    "外国人の友達もいます。": "pt-664-ex2",
    "この店は雪でも開いていますか。": "pt-798-ex1",
    "美術館は雪でも開いていますか。": "pt-798-ex2",
    "内容を検討させていただきます。": "pt-926-ex1",
    "提案を検討させていただきます。": "pt-926-ex2",
    "空き部屋はありません。": "pt-665-ex1",
    "予約はありません。": "pt-665-ex2",
    "この船は台風の時どうなりますか。": "pt-799-ex1",
    "イベントは台風の時どうなりますか。": "pt-799-ex2",
    "改善を検討いたします。": "pt-927-ex1",
    "対応を検討いたします。": "pt-927-ex2",
    "店長はいますか。": "pt-666-ex1",
    "犬はいますか。": "pt-666-ex2",
    "席は今空いていますか。": "pt-800-ex1",
    "温泉は今空いていますか。": "pt-800-ex2",
    "送料を含めまして三千円です。": "pt-928-ex1",
    "税を含めましてこの金額です。": "pt-928-ex2",
    "パンフレットがありますか。": "pt-667-ex1",
    "時間がありますか。": "pt-667-ex2",
    "この店は今混んでいますか。": "pt-801-ex1",
    "駅は今混んでいますか。": "pt-801-ex2",
    "社長をはじめまして皆様によろしくお伝えください。": "pt-929-ex1",
    "お客様をはじめまして多くの方に使われています。": "pt-929-ex2",
    "駅で友達に会います。": "pt-668-ex1",
    "明日、社長に会います。": "pt-668-ex2",
    "この店は何階にありますか。": "pt-802-ex1",
    "レストランは何階にありますか。": "pt-802-ex2",
    "料金に関しましては別紙をご覧ください。": "pt-930-ex1",
    "日程に関しましては後日ご連絡します。": "pt-930-ex2",
    "先生に聞きます。": "pt-669-ex1",
    "店員に聞いてみます。": "pt-669-ex2",
    "このバスはどこで降ろしてもらえますか。": "pt-803-ex1",
    "タクシーはどこで降ろしてもらえますか。": "pt-803-ex2",
    "商品につきましては追ってご連絡します。": "pt-931-ex1",
    "詳細につきましてはご案内をご覧ください。": "pt-931-ex2",
    "母に言います。": "pt-670-ex1",
    "彼に本当のことを言います。": "pt-670-ex2",
    "入口で待っていてもいいですか。": "pt-804-ex1",
    "店の前で待っていてもいいですか。": "pt-804-ex2",
    "安全という点につきましては問題ありません。": "pt-932-ex1",
    "費用という点につきましては検討中です。": "pt-932-ex2",
    "会社に電話をかけます。": "pt-671-ex1",
    "父に電話をかけました。": "pt-671-ex2",
    "駅で待ち合わせましょう。": "pt-805-ex1",
    "三時にお店で待ち合わせましょう。": "pt-805-ex2",
    "価格の点についてご確認ください。": "pt-933-ex1",
    "仕様の点についてご確認ください。": "pt-933-ex2",
    "メールに返事をします。": "pt-672-ex1",
    "友達に返事をしました。": "pt-672-ex2",
    "駅の前で待っています。": "pt-806-ex1",
    "店の前で待っています。": "pt-806-ex2",
    "変更の点、ご了承ください。": "pt-934-ex1",
    "遅延の点、ご了承ください。": "pt-934-ex2",
    "先生に質問します。": "pt-673-ex1",
    "店員に質問しました。": "pt-673-ex2",
    "あのビルの角にあります。": "pt-807-ex1",
    "交差点の角にあります。": "pt-807-ex2",
    "資料をご確認の上ご返信ください。": "pt-935-ex1",
    "内容をご確認の上お手続きください。": "pt-935-ex2",
    "質問に答えます。": "pt-674-ex1",
    "テストの問題に答えます。": "pt-674-ex2",
    "駅の向かいにあります。": "pt-808-ex1",
    "銀行の向かいにあります。": "pt-808-ex2",
    "話し合いの上で決めます。": "pt-936-ex1",
    "契約の上で必要な書類です。": "pt-936-ex2",
    "車に注意してください。": "pt-675-ex1",
    "すりに注意します。": "pt-675-ex2",
    "郵便局の隣にあります。": "pt-809-ex1",
    "学校の隣にあります。": "pt-809-ex2",
    "ご確認のうえ、ご連絡ください。": "pt-937-ex1",
    "ご記入のうえ、ご提出ください。": "pt-937-ex2",
    "これに決めます。": "pt-676-ex1",
    "日曜日に決めました。": "pt-676-ex2",
    "ビルの裏にあります。": "pt-810-ex1",
    "駅の裏にあります。": "pt-810-ex2",
    "結果が分かり次第ご連絡します。": "pt-938-ex1",
    "ご到着次第お知らせください。": "pt-938-ex2",
    "お茶に変えます。": "pt-677-ex1",
    "部屋を和室に変えました。": "pt-677-ex2",
    "あの店の二階にあります。": "pt-811-ex1",
    "デパートの二階にあります。": "pt-811-ex2",
    "準備ができ次第ご連絡いたします。": "pt-939-ex1",
    "決定次第ご連絡いたします。": "pt-939-ex2",
    "このお金は旅行に使います。": "pt-678-ex1",
    "この箱は本の収納に使います。": "pt-678-ex2",
    "このホテルは徒歩圏内ですか。": "pt-812-ex1",
    "駅は徒歩圏内ですか。": "pt-812-ex2",
    "日程が決まり次第お知らせします。": "pt-940-ex1",
    "担当者が決まり次第ご連絡します。": "pt-940-ex2",
    "電気をつけます。": "pt-679-ex1",
    "砂糖をつけますか。": "pt-679-ex2",
    "ホテルは駅から何分歩きますか。": "pt-813-ex1",
    "お寺は駅から何分歩きますか。": "pt-813-ex2",
    "結果が分かり次第お知らせします。": "pt-941-ex1",
    "詳細が分かり次第お知らせします。": "pt-941-ex2",
    "テレビを消します。": "pt-680-ex1",
    "黒板を消してください。": "pt-680-ex2",
    "空港はバスで行けますか。": "pt-814-ex1",
    "山はバスで行けますか。": "pt-814-ex2",
    "商品が届き次第ご連絡します。": "pt-942-ex1",
    "書類が届き次第お知らせします。": "pt-942-ex2",
    "窓を開けます。": "pt-681-ex1",
    "箱を開けてください。": "pt-681-ex2",
    "この寺は車がないと行けませんか。": "pt-815-ex1",
    "滝は車がないと行けませんか。": "pt-815-ex2",
    "工事までの間こちらをご利用ください。": "pt-943-ex1",
    "回収までの間お預かりします。": "pt-943-ex2",
    "ドアを閉めます。": "pt-682-ex1",
    "カーテンを閉めてください。": "pt-682-ex2",
    "空港はタクシーで行くといくらですか。": "pt-816-ex1",
    "駅はタクシーで行くといくらですか。": "pt-816-ex2",
    "確認できたところまでのところで報告します。": "pt-944-ex1",
    "現在までのところ問題ありません。": "pt-944-ex2",
    "ゴミを出します。": "pt-683-ex1",
    "書類を出してください。": "pt-683-ex2",
    "この駅は何線ですか。": "pt-817-ex1",
    "一番近い駅は何線ですか。": "pt-817-ex2",
    "予算の範囲で検討します。": "pt-945-ex1",
    "可能な範囲でご協力ください。": "pt-945-ex2",
    "かばんにお茶を入れます。": "pt-684-ex1",
    "冷蔵庫に牛乳を入れます。": "pt-684-ex2",
    "この駅はどの出口から出ますか。": "pt-818-ex1",
    "地下鉄はどの出口から出ますか。": "pt-818-ex2",
    "予約を前提としてお話しします。": "pt-946-ex1",
    "ご来場を前提として準備します。": "pt-946-ex2",
    "電球を取り替えます。": "pt-685-ex1",
    "シーツを取り替えました。": "pt-685-ex2",
    "地下鉄の出口はどちらですか。": "pt-819-ex1",
    "北口の出口はどちらですか。": "pt-819-ex2",
    "予約を条件として席を確保します。": "pt-947-ex1",
    "本人確認を条件として発行します。": "pt-947-ex2",
    "手を洗います。": "pt-686-ex1",
    "服を洗ってください。": "pt-686-ex2",
    "この駅の近くの出口を教えてください。": "pt-820-ex1",
    "地下鉄の近くの出口を教えてください。": "pt-820-ex2",
    "事情を考慮いたします。": "pt-948-ex1",
    "ご希望を考慮いたします。": "pt-948-ex2",
    "部屋を掃除します。": "pt-687-ex1",
    "台所を掃除しました。": "pt-687-ex2",
    "改札を出るとすぐですか。": "pt-821-ex1",
    "駅を出るとすぐですか。": "pt-821-ex2",
    "ご意見を踏まえまして検討します。": "pt-949-ex1",
    "現状を踏まえまして計画します。": "pt-949-ex2",
    "机の上を片付けます。": "pt-688-ex1",
    "部屋を片付けてください。": "pt-688-ex2",
    "この店は改札の外ですか。": "pt-822-ex1",
    "トイレは改札の外ですか。": "pt-822-ex2",
    "法令に基づきまして処理します。": "pt-950-ex1",
    "契約に基づきまして請求します。": "pt-950-ex2",
    "朝ご飯を準備します。": "pt-689-ex1",
    "会議の資料を準備しました。": "pt-689-ex2",
    "この店は改札の中にありますか。": "pt-823-ex1",
    "売店は改札の中にありますか。": "pt-823-ex2",
    "方針に沿って進めます。": "pt-951-ex1",
    "マニュアルに沿って操作します。": "pt-951-ex2",
    "荷物をチェックします。": "pt-690-ex1",
    "メールをチェックしてください。": "pt-690-ex2",
    "新宿で乗り換えればいいですか。": "pt-824-ex1",
    "東京駅で乗り換えればいいですか。": "pt-824-ex2",
    "ご要望に沿いまして対応します。": "pt-952-ex1",
    "計画に沿いまして進捗を報告します。": "pt-952-ex2",
    "ノートに書いた文を写します。": "pt-691-ex1",
    "黒板を写しました。": "pt-691-ex2",
    "渋谷行きの最終電車は何時ですか。": "pt-825-ex1",
    "空港行きの最終電車は何時ですか。": "pt-825-ex2",
    "実情に即して対応します。": "pt-953-ex1",
    "法律に即して判断します。": "pt-953-ex2",
    "友達に本をもらいました。": "pt-692-ex1",
    "誕生日に花をもらいました。": "pt-692-ex2",
    "大阪行きの始発は何時ですか。": "pt-826-ex1",
    "京都行きの始発は何時ですか。": "pt-826-ex2",
    "開催に先立ちご案内申し上げます。": "pt-954-ex1",
    "発売に先立ちご説明します。": "pt-954-ex2",
    "友達にプレゼントをあげます。": "pt-693-ex1",
    "子どもにお菓子をあげました。": "pt-693-ex2",
    "空港はこの電車で合っていますか。": "pt-827-ex1",
    "銀座はこの電車で合っていますか。": "pt-827-ex2",
    "工事に伴いまして休業します。": "pt-955-ex1",
    "価格改定に伴いましてお知らせします。": "pt-955-ex2",
    "図書館で本を借りました。": "pt-694-ex1",
    "友達に傘を借りました。": "pt-694-ex2",
    "空港行きは何本目の電車ですか。": "pt-828-ex1",
    "急行は何本目の電車ですか。": "pt-828-ex2",
    "規定に従いまして処理します。": "pt-956-ex1",
    "ご指示に従いまして進めます。": "pt-956-ex2",
    "友達に本を貸しました。": "pt-695-ex1",
    "自転車を弟に貸しました。": "pt-695-ex2",
    "渋谷まで何駅乗りますか。": "pt-829-ex1",
    "新宿まで何駅乗りますか。": "pt-829-ex2",
    "ご予算に応じましてご提案します。": "pt-957-ex1",
    "状況に応じまして対応します。": "pt-957-ex2",
    "店に本を返しました。": "pt-696-ex1",
    "友達に傘を返しました。": "pt-696-ex2",
    "この駅は快速に止まりますか。": "pt-830-ex1",
    "次の駅は快速に止まりますか。": "pt-830-ex2",
    "送料に加えまして手数料がかかります。": "pt-958-ex1",
    "お詫びに加えましてご説明申し上げます。": "pt-958-ex2",
    "友達にメールを送りました。": "pt-697-ex1",
    "荷物を東京に送りました。": "pt-697-ex2",
    "この駅は各駅停車にしか止まりませんか。": "pt-831-ex1",
    "次の駅は各駅停車にしか止まりませんか。": "pt-831-ex2",
    "去年に比べまして売上が伸びました。": "pt-959-ex1",
    "前回に比べまして短くなりました。": "pt-959-ex2",
    "レストランに花を届けました。": "pt-698-ex1",
    "書類を会社に届けました。": "pt-698-ex2",
    "次の駅の手前の駅で降ります。": "pt-832-ex1",
    "東京の手前の駅で降ります。": "pt-832-ex2",
    "会場におきまして配布いたします。": "pt-960-ex1",
    "当社におきまして検討いたします。": "pt-960-ex2",
    "夕食にカレーを作りました。": "pt-699-ex1",
    "木で棚を作りました。": "pt-699-ex2",
    "指定席は何両目ですか。": "pt-833-ex1",
    "グリーン車は何両目ですか。": "pt-833-ex2",
    "東京におきましては雨が降っています。": "pt-961-ex1",
    "本日におきましては休業いたします。": "pt-961-ex2",
    "朝の新聞を読みました。": "pt-700-ex1",
    "この本を三日で読みました。": "pt-700-ex2",
    "指定席の車両はどこですか。": "pt-834-ex1",
    "一等車の車両はどこですか。": "pt-834-ex2",
    "品質はもちろんのこと安全も大切です。": "pt-962-ex1",
    "英語はもちろんのこと中国語も話します。": "pt-962-ex2",
    "日記を書きました。": "pt-701-ex1",
    "先生に手紙を書きました。": "pt-701-ex2",
    "この電車は込んでいますか。": "pt-835-ex1",
    "朝のバスは込んでいますか。": "pt-835-ex2",
    "味もさることながら見た目も美しいです。": "pt-963-ex1",
    "価格もさることながら品質が優れています。": "pt-963-ex2",
    "音楽を聞きました。": "pt-702-ex1",
    "ラジオのニュースを聞きました。": "pt-702-ex2",
    "この電車に乗れますか。": "pt-836-ex1",
    "このバスに乗れますか。": "pt-836-ex2",
    "安いというより品質がいいです。": "pt-964-ex1",
    "休みというより出張でした。": "pt-964-ex2",
    "昨日映画を見ました。": "pt-703-ex1",
    "夜テレビを見ました。": "pt-703-ex2",
    "席に座れますか。": "pt-837-ex1",
    "窓側に座れますか。": "pt-837-ex2",
    "急用ができたというわけで失礼します。": "pt-965-ex1",
    "満員というわけで入れませんでした。": "pt-965-ex2",
    "昼にラーメンを食べました。": "pt-704-ex1",
    "果物をたくさん食べました。": "pt-704-ex2",
    "新幹線の指定席を予約できますか。": "pt-838-ex1",
    "特急の指定席を予約できますか。": "pt-838-ex2",
    "価格という点では安いです。": "pt-966-ex1",
    "安全という点では問題ありません。": "pt-966-ex2",
    "朝コーヒーを飲みました。": "pt-705-ex1",
    "薬を飲みました。": "pt-705-ex2",
    "この電車は自由席で大丈夫ですか。": "pt-839-ex1",
    "新幹線は自由席で大丈夫ですか。": "pt-839-ex2",
    "安全性という観点から確認します。": "pt-967-ex1",
    "売上という観点から見直します。": "pt-967-ex2",
    "昨日京都へ行きました。": "pt-706-ex1",
    "夏に海へ行きました。": "pt-706-ex2",
    "この電車は何分遅れていますか。": "pt-840-ex1",
    "バスは何分遅れていますか。": "pt-840-ex2",
    "顧客の観点から考えます。": "pt-968-ex1",
    "教育の観点から説明します。": "pt-968-ex2",
    "友達がうちへ来ました。": "pt-707-ex1",
    "お客さんが店へ来ました。": "pt-707-ex2",
    "この電車は運休ですか。": "pt-841-ex1",
    "フェリーは運休ですか。": "pt-841-ex2",
    "会社の立場から申し上げます。": "pt-969-ex1",
    "親の立場から心配しています。": "pt-969-ex2",
    "五時に家に帰りました。": "pt-708-ex1",
    "昨日国に帰りました。": "pt-708-ex2",
    "この電車は今日動いていますか。": "pt-842-ex1",
    "ロープウェイは今日動いていますか。": "pt-842-ex2",
    "開店に際しましてご挨拶申し上げます。": "pt-970-ex1",
    "契約に際しましてご説明します。": "pt-970-ex2",
    "明日友達が家に来ます。": "pt-709-ex1",
    "よくこの店に来ます。": "pt-709-ex2",
    "空港のバスは何時に来ますか。": "pt-843-ex1",
    "駅のバスは何時に来ますか。": "pt-843-ex2",
    "ご来店に際してはマスクの着用をお願いします。": "pt-971-ex1",
    "ご応募に際しては規約をご確認ください。": "pt-971-ex2",
    "七時に家に帰ります。": "pt-710-ex1",
    "来週東京に帰ります。": "pt-710-ex2",
    "空港のバスは遅れていますか。": "pt-844-ex1",
    "ホテルのバスは遅れていますか。": "pt-844-ex2",
    "入社を契機に上京しました。": "pt-972-ex1",
    "留学を契機に英語を学びました。": "pt-972-ex2",
    "席に戻ります。": "pt-711-ex1",
    "会議のあと会社に戻りました。": "pt-711-ex2",
    "このバスはこのバス停に止まりますか。": "pt-845-ex1",
    "空港バスはこのバス停に止まりますか。": "pt-845-ex2",
    "その本がきっかけで日本語を始めました。": "pt-973-ex1",
    "友達がきっかけでこの店を知りました。": "pt-973-ex2",
    "午後は買い物に出かけます。": "pt-712-ex1",
    "週末は山に出かけました。": "pt-712-ex2",
    "バスはどこでお金を払いますか。": "pt-846-ex1",
    "タクシーはどこでお金を払いますか。": "pt-846-ex2",
    "旅行をきっかけに写真が好きになりました。": "pt-974-ex1",
    "引っ越しをきっかけに家具を買いました。": "pt-974-ex2",
    "来月日本語の勉強を始めます。": "pt-713-ex1",
    "新しい仕事を始めました。": "pt-713-ex2",
    "このバスは降りる時に払いますか。": "pt-847-ex1",
    "この電車は降りる時に払いますか。": "pt-847-ex2",
    "卒業を機に一人暮らしを始めました。": "pt-975-ex1",
    "退職を機に故郷へ帰ります。": "pt-975-ex2",
    "タバコをやめます。": "pt-714-ex1",
    "アルバイトをやめました。": "pt-714-ex2",
    "このバスは乗る時に払いますか。": "pt-848-ex1",
    "市電は乗る時に払いますか。": "pt-848-ex2",
    "窓口を介して申し込みます。": "pt-976-ex1",
    "メールを介してやり取りします。": "pt-976-ex2",
    "毎日運動を続けます。": "pt-715-ex1",
    "勉強を続けてください。": "pt-715-ex2",
    "新幹線の乗車券を買いたいです。": "pt-849-ex1",
    "バスの乗車券を買いたいです。": "pt-849-ex2",
    "審査を経て発売されます。": "pt-977-ex1",
    "協議を経て決定しました。": "pt-977-ex2",
    "彼の名前を覚えています。": "pt-716-ex1",
    "この歌を覚えていますか。": "pt-716-ex2",
    "地下鉄の一日乗車券はありますか。": "pt-850-ex1",
    "バスの一日乗車券はありますか。": "pt-850-ex2",
    "準備期間を経まして本日を迎えました。": "pt-978-ex1",
    "長い協議を経まして合意しました。": "pt-978-ex2",
    "鍵を忘れてしまいました。": "pt-717-ex1",
    "約束を忘れてしまいました。": "pt-717-ex2",
    "このきっぷは何日間有効ですか。": "pt-851-ex1",
    "このパスは何日間有効ですか。": "pt-851-ex2",
    "調査をもとに報告書を書きます。": "pt-979-ex1",
    "実話をもとにした映画です。": "pt-979-ex2",
    "その店を知りません。": "pt-718-ex1",
    "彼の住所を知りません。": "pt-718-ex2",
    "この切符は払い戻しできますか。": "pt-852-ex1",
    "予約は払い戻しできますか。": "pt-852-ex2",
    "データをもとにしまして分析します。": "pt-980-ex1",
    "報告をもとにしまして資料を作ります。": "pt-980-ex2",
    "意味が分かりません。": "pt-719-ex1",
    "この漢字の読み方が分かりません。": "pt-719-ex2",
    "切符を紛失してしまいました。": "pt-853-ex1",
    "パスポートを紛失してしまいました。": "pt-853-ex2",
    "ご意見を踏まえた上で決定します。": "pt-981-ex1",
    "現状を踏まえた上で計画します。": "pt-981-ex2",
    "私は歌が苦手です。": "pt-720-ex1",
    "人前で話すのが苦手です。": "pt-720-ex2",
    "財布を落としました。": "pt-854-ex1",
    "鍵を落としました。": "pt-854-ex2",
    "お金なしには買えません。": "pt-982-ex1",
    "努力なしには成功しません。": "pt-982-ex2",
    "日本の文化に興味があります。": "pt-721-ex1",
    "料理に興味があります。": "pt-721-ex2",
    "落とした鍵を拾ってもらえますか。": "pt-855-ex1",
    "ハンカチを拾ってもらえますか。": "pt-855-ex2",
    "信頼なくしては成り立ちません。": "pt-983-ex1",
    "協力なくしては難しいです。": "pt-983-ex2",
    "新しい生活に慣れました。": "pt-722-ex1",
    "日本語の授業に慣れました。": "pt-722-ex2",
    "電車の忘れ物は届いていますか。": "pt-856-ex1",
    "ホテルの忘れ物は届いていますか。": "pt-856-ex2",
    "行ってみないことには分かりません。": "pt-984-ex1",
    "やってみないことには始まりません。": "pt-984-ex2",
    "海の近くに住みたいです。": "pt-723-ex1",
    "京都に住みたいです。": "pt-723-ex2",
    "会社に連絡を取ってもらえますか。": "pt-857-ex1",
    "友達に連絡を取ってもらえますか。": "pt-857-ex2",
    "休むことなく働きました。": "pt-985-ex1",
    "忘れることなく覚えています。": "pt-985-ex2",
    "銀行で働いています。": "pt-724-ex1",
    "この近くの店で働いています。": "pt-724-ex2",
    "ホテルの住所を教えてください。": "pt-858-ex1",
    "大使館の住所を教えてください。": "pt-858-ex2",
    "延期することとなりました。": "pt-986-ex1",
    "中止することとなりました。": "pt-986-ex2",
    "図書館で勉強しています。": "pt-725-ex1",
    "毎日家で勉強しています。": "pt-725-ex2",
    "駅への行き方を教えてください。": "pt-859-ex1",
    "空港への行き方を教えてください。": "pt-859-ex2",
    "原因が誤りであることが分かりました。": "pt-987-ex1",
    "予約が入っていることが分かりました。": "pt-987-ex2",
    "公園で遊びます。": "pt-726-ex1",
    "子どもたちが庭で遊んでいます。": "pt-726-ex2",
    "この店は何時に閉まりますか。": "pt-860-ex1",
    "美術館は何時に閉まりますか。": "pt-860-ex2",
    "不具合の原因が判明いたしました。": "pt-988-ex1",
    "誤送であることが判明いたしました。": "pt-988-ex2",
    "友達と会います。": "pt-727-ex1",
    "駅で先生と会いました。": "pt-727-ex2",
    "服を掛けるところはどこですか。": "sv6-onsen-16",
    "ここで服を脱いでいいですか。": "sv6-onsen-17",
    "タトゥーがありますが入れますか。": "sv6-onsen-18",
    "刺青は禁止ですか。": "sv6-onsen-19",
    "タトゥーシールを貼っています。": "sv6-onsen-20",
    "タトゥーを隠すシールを売っていますか。": "sv6-onsen-21",
    "入浴のマナーを教えてください。": "sv6-onsen-22",
    "体を洗ってから入ります。": "sv6-onsen-23",
    "しっかりかけ湯をしてください。": "sv6-onsen-24",
    "かけ湯はどこでしますか。": "sv6-onsen-25",
    "湯船にタオルを入れないでください。": "sv6-onsen-26",
    "髪は結んでください。": "sv6-onsen-27",
    "髪を結ぶゴムはありますか。": "sv6-onsen-28",
    "水着を着てもいいですか。": "sv6-onsen-29",
    "泳がないでください。": "sv6-onsen-30",
    "おしゃべりは控えめにしてください。": "sv6-onsen-31",
    "洗い場はどこですか。": "sv6-onsen-32",
    "洗い場が空いていません。": "sv6-onsen-33",
    "ここ使ってもいいですか。": "sv6-onsen-34",
    "椅子を一つ借りられますか。": "sv6-onsen-35",
    "桶はどこにありますか。": "sv6-onsen-36",
    "お湯の温度はどうですか。": "sv6-onsen-37",
    "このお湯は熱すぎます。": "sv6-onsen-38",
    "ぬるくしてもらえますか。": "sv6-onsen-39",
    "加水してください。": "sv6-onsen-40",
    "露天風呂はどこですか。": "sv6-onsen-41",
    "露天風呂に入りたいです。": "sv6-onsen-42",
    "露天風呂は混んでいますか。": "sv6-onsen-43",
    "サウナはありますか。": "sv6-onsen-44",
    "水風呂はどこですか。": "sv6-onsen-45",
    "サウナに入る前に体を拭いてください。": "sv6-onsen-46",
    "サウナは何分くらい入りますか。": "sv6-onsen-47",
    "サウナで休みながら入ってください。": "sv6-onsen-48",
    "水を飲みながら入ってください。": "sv6-onsen-49",
    "のぼせないように気をつけてください。": "sv6-onsen-50",
    "気分が悪くなりました。": "sv6-onsen-51",
    "のぼせました。": "sv6-onsen-52",
    "休んでから出ます。": "sv6-onsen-53",
    "こまめに水分を取ってください。": "sv6-onsen-54",
    "火傷に気をつけてください。": "sv6-onsen-55",
    "ゆかが熱いです。": "sv6-onsen-56",
    "すべりやすいので注意してください。": "sv6-onsen-57",
    "手すりにつかまってください。": "sv6-onsen-58",
    "階段が急です。": "sv6-onsen-59",
    "お風呂上がりに牛乳を飲みます。": "sv6-onsen-60",
    "風呂上がりにビールが飲みたいです。": "sv6-onsen-61",
    "自販機はどこですか。": "sv6-onsen-62",
    "湯上がりにアイスを食べます。": "sv6-onsen-63",
    "髪を乾かすドライヤーはどこですか。": "sv6-onsen-64",
    "ドライヤーを借りられますか。": "sv6-onsen-65",
    "鏡の前は混んでいます。": "sv6-onsen-66",
    "化粧水を忘れました。": "sv6-onsen-67",
    "シャンプーは持参ですか。": "sv6-onsen-68",
    "リンスは置いてありますか。": "sv6-onsen-69",
    "ボディソープはどこにありますか。": "sv6-onsen-70",
    "石鹸を使ってもいいですか。": "sv6-onsen-71",
    "浴用タオルを買いたいです。": "sv6-onsen-72",
    "温泉の泉質は何ですか。": "sv6-onsen-73",
    "この温泉は硫黄のにおいがします。": "sv6-onsen-74",
    "泉温は何度ですか。": "sv6-onsen-75",
    "効能を教えてください。": "sv6-onsen-76",
    "肌にいい温泉ですか。": "sv6-onsen-77",
    "痛みに効く温泉はありますか。": "sv6-onsen-78",
    "飲泉はできますか。": "sv6-onsen-79",
    "湯あたりに気をつけてください。": "sv6-onsen-80",
    "化粧を落としてから入ります。": "sv6-onsen-81",
    "赤ちゃんと一緒に入れますか。": "sv6-onsen-82",
    "子ども用の浴衣はありますか。": "sv6-onsen-83",
    "浴衣はどこで着替えますか。": "sv6-onsen-84",
    "浴衣の着方を教えてください。": "sv6-onsen-85",
    "下駄を履いていきます。": "sv6-onsen-86",
    "下駄箱はどこですか。": "sv6-onsen-87",
    "館内着で歩いてもいいですか。": "sv6-onsen-88",
    "タオルをかけるところはありますか。": "sv6-onsen-89",
    "浴室に持ち込めるものは何ですか。": "sv6-onsen-90",
    "携帯電話は使えません。": "sv6-onsen-91",
    "お風呂で写真を撮ってもいいですか。": "sv6-onsen-92",
    "撮影は禁止されています。": "sv6-onsen-93",
    "タトゥーの方は入浴できません。": "sv6-onsen-94",
    "家族風呂は予約制ですか。": "sv6-onsen-95",
    "貸切風呂を予約したいです。": "sv6-onsen-96",
    "何時まで入れますか。": "sv6-onsen-97",
    "朝風呂は何時からですか。": "sv6-onsen-98",
    "チェックアウト後にも入れますか。": "sv6-onsen-99",
    "お湯がよく効きました。": "sv6-onsen-100",
    "カットとカラーをお願いします。": "sv6-salon-06",
    "メニューを見せてもらえますか。": "sv6-salon-07",
    "料金はいくらですか。": "sv6-salon-08",
    "指名料はかかりますか。": "sv6-salon-09",
    "この写真のようにしてください。": "sv6-salon-10",
    "短くしてください。": "sv6-salon-11",
    "少しだけ切ってください。": "sv6-salon-12",
    "二センチくらい切ってください。": "sv6-salon-13",
    "前髪を切ってください。": "sv6-salon-14",
    "前髪はまっすぐにしてください。": "sv6-salon-15",
    "後ろは短めにしてください。": "sv6-salon-16",
    "耳は出るようにしてください。": "sv6-salon-17",
    "襟足はすっきりさせてください。": "sv6-salon-18",
    "今の長さのままでお願いします。": "sv6-salon-19",
    "毛先だけ整えてください。": "sv6-salon-20",
    "レイヤーを入れたいです。": "sv6-salon-21",
    "段は入れないでください。": "sv6-salon-22",
    "すいてもらえますか。": "sv6-salon-23",
    "パーマをかけたいです。": "sv6-salon-24",
    "ゆるいパーマでお願いします。": "sv6-salon-25",
    "ストレートパーマをお願いします。": "sv6-salon-26",
    "縮毛矯正をしたいです。": "sv6-salon-27",
    "カラーをお願いします。": "sv6-salon-28",
    "明るい色にしたいです。": "sv6-salon-29",
    "暗めの色にしてください。": "sv6-salon-30",
    "この色に合わせてください。": "sv6-salon-31",
    "白髪を染めたいです。": "sv6-salon-32",
    "白髪が目立たなくなるようにしてください。": "sv6-salon-33",
    "ブリーチはしたくないです。": "sv6-salon-34",
    "傷まないカラーはありますか。": "sv6-salon-35",
    "トリートメントをお願いします。": "sv6-salon-36",
    "ヘッドスパをお願いします。": "sv6-salon-37",
    "シャンプーとカットだけお願いします。": "sv6-salon-38",
    "今のスタイルを保ちたいです。": "sv6-salon-39",
    "セットしてもらえますか。": "sv6-salon-40",
    "ブローをお願いします。": "sv6-salon-41",
    "アイロンで巻いてください。": "sv6-salon-42",
    "ワックスをつけてください。": "sv6-salon-43",
    "顔まわりをすっきりさせたいです。": "sv6-salon-44",
    "私の髪質に合いますか。": "sv6-salon-45",
    "私の髪は硬いですか。": "sv6-salon-46",
    "髪が傷んでいますか。": "sv6-salon-47",
    "どのシャンプーがいいですか。": "sv6-salon-48",
    "おすすめのサロン専売品はありますか。": "sv6-salon-49",
    "髪を乾かすときのコツを教えてください。": "sv6-salon-50",
    "家でのケア方法を教えてください。": "sv6-salon-51",
    "何週間後に来ればいいですか。": "sv6-salon-52",
    "次回の予約をお願いします。": "sv6-salon-53",
    "来月の同じ日に予約できますか。": "sv6-salon-54",
    "時間はどのくらいかかりますか。": "sv6-salon-55",
    "今日は急いでいます。": "sv6-salon-56",
    "乾かすだけでお願いします。": "sv6-salon-57",
    "クーラーが寒いです。": "sv6-salon-58",
    "雑誌を読んでもいいですか。": "sv6-salon-59",
    "待ち時間にインターネットは使えますか。": "sv6-salon-60",
    "店内は撮影禁止ですか。": "sv6-salon-61",
    "目に入りました。": "sv6-salon-62",
    "耳にお湯が入りました。": "sv6-salon-63",
    "もっと短くしてください。": "sv6-salon-64",
    "これ以上短くしないでください。": "sv6-salon-65",
    "前髪は眉毛の上でお願いします。": "sv6-salon-66",
    "前髪は目にかからないようにしてください。": "sv6-salon-67",
    "サイドは耳にかかるくらいでお願いします。": "sv6-salon-68",
    "後ろは刈り上げないでください。": "sv6-salon-69",
    "襟足は刈り上げてください。": "sv6-salon-70",
    "ツーブロックにしてください。": "sv6-salon-71",
    "眉毛も整えてもらえますか。": "sv6-salon-72",
    "まつげパーマもお願いします。": "sv6-salon-73",
    "着物に合う髪型にしてください。": "sv6-salon-74",
    "卒業式用のヘアセットをお願いします。": "sv6-salon-75",
    "成人式のヘアセットを予約したいです。": "sv6-salon-76",
    "花嫁のヘアメイクを相談したいです。": "sv6-salon-77",
    "カラーはどれくらい持ちますか。": "sv6-salon-78",
    "色落ちしにくいカラーはありますか。": "sv6-salon-79",
    "地肌にしみます。": "sv6-salon-80",
    "少ししみたので洗ってもらえますか。": "sv6-salon-81",
    "薬剤アレルギーがあります。": "sv6-salon-82",
    "パッチテストをしてもらえますか。": "sv6-salon-83",
    "頭皮が敏感です。": "sv6-salon-84",
    "香りが強いのは苦手です。": "sv6-salon-85",
    "無香料のものはありますか。": "sv6-salon-86",
    "スマホのタッチ決済はできますか。": "sv6-salon-87",
    "ポイントは貯まりますか。": "sv6-salon-88",
    "次回使えるクーポンをください。": "sv6-salon-89",
    "予約の時間を変えられますか。": "sv6-salon-90",
    "今日の予約をやめたいです。": "sv6-salon-91",
    "少し遅れそうです。": "sv6-salon-92",
    "営業時間は何時までですか。": "sv6-salon-93",
    "お休みの日はいつですか。": "sv6-salon-94",
    "理容室はどこですか。": "sv6-salon-95",
    "顔剃りをお願いします。": "sv6-salon-96",
    "子どもをカットしてください。": "sv6-salon-97",
    "子ども連れでも大丈夫ですか。": "sv6-salon-98",
    "初めてです。": "sv6-salon-99",
    "素敵に仕上げてくれてありがとうございます。": "sv6-salon-100",
    "駅で財布を落としました。": "sv6-police-06",
    "スマホを電車に置き忘れました。": "sv6-police-07",
    "鍵をなくしました。": "sv6-police-08",
    "かばんを盗まれました。": "sv6-police-09",
    "自転車を盗まれました。": "sv6-police-10",
    "ひったくりに遭いました。": "sv6-police-11",
    "カフェで置き引きに遭いました。": "sv6-police-12",
    "空き巣に入られました。": "sv6-police-13",
    "車の窓を割られました。": "sv6-police-14",
    "泥棒を見ました。": "sv6-police-15",
    "すられたかもしれません。": "sv6-police-16",
    "いつなくしたか分かりません。": "sv6-police-17",
    "どこでなくしたか分かりません。": "sv6-police-18",
    "電車の中でなくしました。": "sv6-police-19",
    "駅に届いているかもしれません。": "sv6-police-20",
    "忘れ物として届いていますか。": "sv6-police-21",
    "落とし物を届けに来ました。": "sv6-police-22",
    "財布を拾いました。": "sv6-police-23",
    "この財布を届けたいです。": "sv6-police-24",
    "中央の遺失物センターはどこですか。": "sv6-police-25",
    "遺失届を出したいです。": "sv6-police-26",
    "紛失届を書いてください。": "sv6-police-27",
    "自転車の盗難届を出したいです。": "sv6-police-28",
    "被害届を出したいです。": "sv6-police-29",
    "届け出たほうがいいですか。": "sv6-police-30",
    "紛失証明書がほしいです。": "sv6-police-31",
    "保険の手続きに必要です。": "sv6-police-32",
    "再発行のために必要です。": "sv6-police-33",
    "何が必要ですか。": "sv6-police-34",
    "本人確認書類を持ってきました。": "sv6-police-35",
    "名前と住所を書きます。": "sv6-police-36",
    "連絡先の電話番号です。": "sv6-police-37",
    "見つかったら連絡してもらえますか。": "sv6-police-38",
    "何日くらいで見つかりますか。": "sv6-police-39",
    "見つかる見込みはありますか。": "sv6-police-40",
    "財布の中には現金がありました。": "sv6-police-41",
    "カードも入っていました。": "sv6-police-42",
    "カードを止めてもらわなければなりません。": "sv6-police-43",
    "カード会社に連絡しました。": "sv6-police-44",
    "運転免許証も入っていました。": "sv6-police-45",
    "在留カードをなくしました。": "sv6-police-46",
    "在留カードの再交付を受けたいです。": "sv6-police-47",
    "パスポートの再発行をしたいです。": "sv6-police-48",
    "届け出の控えをください。": "sv6-police-49",
    "受理番号を教えてください。": "sv6-police-50",
    "この番号で問い合わせできますか。": "sv6-police-51",
    "後で交番に問い合わせてもいいですか。": "sv6-police-52",
    "駅の忘れ物センターに電話しました。": "sv6-police-53",
    "電車の忘れ物はどこに届きますか。": "sv6-police-54",
    "タクシーの中に忘れました。": "sv6-police-55",
    "タクシーのレシートはあります。": "sv6-police-56",
    "お店に忘れました。": "sv6-police-57",
    "お店に電話して確認してもらえますか。": "sv6-police-58",
    "落とし物が見つかりました。": "sv6-police-59",
    "取りに行きたいです。": "sv6-police-60",
    "受け取りに必要なものは何ですか。": "sv6-police-61",
    "いつまで保管してもらえますか。": "sv6-police-62",
    "保管期間は三ヶ月です。": "sv6-police-63",
    "こちらが身分証明書です。": "sv6-police-64",
    "落とし物の番号を控えました。": "sv6-police-65",
    "拾得物の領収書をください。": "sv6-police-66",
    "拾得者の権利について教えてください。": "sv6-police-67",
    "お礼をしたいです。": "sv6-police-68",
    "交通事故に遭いました。": "sv6-police-69",
    "交通事故で相手の名前を聞きました。": "sv6-police-70",
    "相手の車のナンバーを控えました。": "sv6-police-71",
    "警察に事故の届けを出したいです。": "sv6-police-72",
    "事故証明書がほしいです。": "sv6-police-73",
    "だまされました。": "sv6-police-74",
    "詐欺の電話がかかってきました。": "sv6-police-75",
    "この電話は詐欺ですか。": "sv6-police-76",
    "SNSで知らない人にお金を払いました。": "sv6-police-77",
    "相談に乗ってもらえますか。": "sv6-police-78",
    "相談窓口はどこですか。": "sv6-police-79",
    "消費者センターに相談したいです。": "sv6-police-80",
    "ストーカーに遭っています。": "sv6-police-81",
    "つきまとわれています。": "sv6-police-82",
    "脅されています。": "sv6-police-83",
    "暴力を振るわれました。": "sv6-police-84",
    "けんかになりました。": "sv6-police-85",
    "通報したいです。": "sv6-police-86",
    "事件に巻き込まれました。": "sv6-police-87",
    "目撃しました。": "sv6-police-88",
    "見たことを話せます。": "sv6-police-89",
    "防犯カメラはありますか。": "sv6-police-90",
    "近くの防犯カメラを確認してもらえますか。": "sv6-police-91",
    "指紋を取ってもらえますか。": "sv6-police-92",
    "調書を作ってもらえますか。": "sv6-police-93",
    "通訳が必要です。": "sv6-police-94",
    "英語でお願いします。": "sv6-police-95",
    "日本語が少ししか話せません。": "sv6-police-96",
    "大使館に連絡しました。": "sv6-police-97",
    "領事館の電話番号を教えてください。": "sv6-police-98",
    "弁護士に相談したいです。": "sv6-police-99",
    "ていねいに教えてくれてありがとうございます。": "sv6-police-100",
    "一番安いプランはどれですか。": "sv6-mobile-06",
    "データ通信はどのくらい必要ですか。": "sv6-mobile-07",
    "ギガを使い切ってしまいました。": "sv6-mobile-08",
    "データ量を増やしたいです。": "sv6-mobile-09",
    "今月の残りのデータ量を教えてください。": "sv6-mobile-10",
    "契約期間はありますか。": "sv6-mobile-11",
    "解約金はかかりますか。": "sv6-mobile-12",
    "契約手数料はいくらですか。": "sv6-mobile-13",
    "月額料金はいくらですか。": "sv6-mobile-14",
    "支払い方法は何がありますか。": "sv6-mobile-15",
    "口座振替にしたいです。": "sv6-mobile-16",
    "請求書は郵送されますか。": "sv6-mobile-17",
    "明細を確認したいです。": "sv6-mobile-18",
    "請求額が高すぎます。": "sv6-mobile-19",
    "身に覚えのない請求があります。": "sv6-mobile-20",
    "契約名義を確認してください。": "sv6-mobile-21",
    "本人確認書類はこれでいいですか。": "sv6-mobile-22",
    "在留カードを見せます。": "sv6-mobile-23",
    "支払い用のカードを持っています。": "sv6-mobile-24",
    "学生証があります。": "sv6-mobile-25",
    "オンラインで申し込みたいです。": "sv6-mobile-26",
    "店内で申し込めますか。": "sv6-mobile-27",
    "今日中に使えますか。": "sv6-mobile-28",
    "シムカードを入れてください。": "sv6-mobile-29",
    "シムカードのサイズは合っていますか。": "sv6-mobile-30",
    "シムロックを解除したいです。": "sv6-mobile-31",
    "今使っているスマホをそのまま使えますか。": "sv6-mobile-32",
    "機種変更をしたいです。": "sv6-mobile-33",
    "番号をそのままにしたいです。": "sv6-mobile-34",
    "乗り換えをしたいです。": "sv6-mobile-35",
    "乗り換えの手続きを教えてください。": "sv6-mobile-36",
    "エムエヌピーの予約番号を取りたいです。": "sv6-mobile-37",
    "予約番号はどこに届きますか。": "sv6-mobile-38",
    "旧キャリアの解約をしたいです。": "sv6-mobile-39",
    "残債はありますか。": "sv6-mobile-40",
    "端末代の分割を組みたいです。": "sv6-mobile-41",
    "端末代は一括で払います。": "sv6-mobile-42",
    "保証はついていますか。": "sv6-mobile-43",
    "保険に入りたいです。": "sv6-mobile-44",
    "故障したので修理したいです。": "sv6-mobile-45",
    "画面が割れました。": "sv6-mobile-46",
    "水に濡れてしまいました。": "sv6-mobile-47",
    "充電がすぐになくなります。": "sv6-mobile-48",
    "バッテリーを交換したいです。": "sv6-mobile-49",
    "電源が入りません。": "sv6-mobile-50",
    "再起動してもらえますか。": "sv6-mobile-51",
    "初期化してもらえますか。": "sv6-mobile-52",
    "データを移したいです。": "sv6-mobile-53",
    "写真をバックアップしたいです。": "sv6-mobile-54",
    "画面のロックを解除してもらえますか。": "sv6-mobile-55",
    "パスワードを忘れました。": "sv6-mobile-56",
    "ネットに繋がりません。": "sv6-mobile-57",
    "アプリが開きません。": "sv6-mobile-58",
    "アップデートができません。": "sv6-mobile-59",
    "この部屋は電波が悪いです。": "sv6-mobile-60",
    "圏外と出ています。": "sv6-mobile-61",
    "通話ができません。": "sv6-mobile-62",
    "着信があったことに気づきませんでした。": "sv6-mobile-63",
    "迷惑メールがたくさん来ます。": "sv6-mobile-64",
    "番号を変えたいです。": "sv6-mobile-65",
    "家族で割引を使いたいです。": "sv6-mobile-66",
    "学割はありますか。": "sv6-mobile-67",
    "お得なプランを教えてください。": "sv6-mobile-68",
    "キャンペーンをやっていますか。": "sv6-mobile-69",
    "乗り換えで割引はありますか。": "sv6-mobile-70",
    "ポイントがもらえますか。": "sv6-mobile-71",
    "来月から変えたいです。": "sv6-mobile-72",
    "今日から使えますか。": "sv6-mobile-73",
    "利用明細を発行してもらえますか。": "sv6-mobile-74",
    "支払いが遅れました。": "sv6-mobile-75",
    "延滞金はいくらですか。": "sv6-mobile-76",
    "支払い期限はいつですか。": "sv6-mobile-77",
    "今月は支払えないので相談したいです。": "sv6-mobile-78",
    "アカウントの停止を解除したいです。": "sv6-mobile-79",
    "回線を止められています。": "sv6-mobile-80",
    "解約をしたいです。": "sv6-mobile-81",
    "解約の手続きを教えてください。": "sv6-mobile-82",
    "解約書類を送ってください。": "sv6-mobile-83",
    "固定回線のインターネットを契約したいです。": "sv6-mobile-84",
    "家のインターネットはまだ繋がりません。": "sv6-mobile-85",
    "工事の予約をしたいです。": "sv6-mobile-86",
    "工事は何時からですか。": "sv6-mobile-87",
    "立ち会いが必要ですか。": "sv6-mobile-88",
    "ルーターが届きました。": "sv6-mobile-89",
    "ルーターの設定が分かりません。": "sv6-mobile-90",
    "インターネットのパスワードを教えてください。": "sv6-mobile-91",
    "家のワイファイが繋がりません。": "sv6-mobile-92",
    "ネットの速度が遅いです。": "sv6-mobile-93",
    "インターネットが止まりました。": "sv6-mobile-94",
    "故障の連絡をしたいです。": "sv6-mobile-95",
    "回線の名義を変更したいです。": "sv6-mobile-96",
    "引っ越しで回線を移したいです。": "sv6-mobile-97",
    "電気とガスの契約をしたいです。": "sv6-mobile-98",
    "電気の開通はいつですか。": "sv6-mobile-99",
    "水道の契約も必要ですか。": "sv6-mobile-100",
    "座敷席はありますか。": "sv6-izakaya-06",
    "カウンター席でお願いします。": "sv6-izakaya-07",
    "個室を予約できますか。": "sv6-izakaya-08",
    "二時間でお願いします。": "sv6-izakaya-09",
    "飲み放題をつけたいです。": "sv6-izakaya-10",
    "飲み放題のラストオーダーは何時ですか。": "sv6-izakaya-11",
    "まずは乾杯しましょう。": "sv6-izakaya-12",
    "まずはビールで乾杯しましょう。": "sv6-izakaya-13",
    "とりあえずビールでお願いします。": "sv6-izakaya-14",
    "おすすめの焼き鳥は何ですか。": "sv6-izakaya-15",
    "串を十本お願いします。": "sv6-izakaya-16",
    "塩でお願いします。": "sv6-izakaya-17",
    "たれでお願いします。": "sv6-izakaya-18",
    "お刺身の盛り合わせをください。": "sv6-izakaya-19",
    "枝豆を一つください。": "sv6-izakaya-20",
    "から揚げをお願いします。": "sv6-izakaya-21",
    "ポテトサラダはありますか。": "sv6-izakaya-22",
    "お通しは取れませんか。": "sv6-izakaya-23",
    "この料理は二人前ですか。": "sv6-izakaya-24",
    "鍋を囲みたいです。": "sv6-izakaya-25",
    "鍋のシメは雑炊でお願いします。": "sv6-izakaya-26",
    "焼酎の水割りをください。": "sv6-izakaya-27",
    "焼酎のロックでお願いします。": "sv6-izakaya-28",
    "梅酒のソーダ割りをください。": "sv6-izakaya-29",
    "レモンサワーを二つください。": "sv6-izakaya-30",
    "ノンアルコールのドリンクはありますか。": "sv6-izakaya-31",
    "ノンアルにしてください。": "sv6-izakaya-32",
    "お酒は弱いです。": "sv6-izakaya-33",
    "お酒を少しだけ飲みます。": "sv6-izakaya-34",
    "もう酔っています。": "sv6-izakaya-35",
    "もう帰りましょうか。": "sv6-izakaya-36",
    "みんなで割り勘にできますか。": "sv6-izakaya-37",
    "二次会はカラオケにしましょう。": "sv6-izakaya-38",
    "ここは何時までですか。": "sv6-izakaya-39",
    "お会計をお願いできますか。": "sv6-izakaya-40",
    "伝票をこちらに持ってきてもらえますか。": "sv6-izakaya-41",
    "ペイペイは使えますか。": "sv6-izakaya-42",
    "会社名で領収書をもらえますか。": "sv6-izakaya-43",
    "食べ切れないので持ち帰れますか。": "sv6-izakaya-44",
    "お冷をください。": "sv6-izakaya-45",
    "おしぼりをもう一枚ください。": "sv6-izakaya-46",
    "取り箸をもらえますか。": "sv6-izakaya-47",
    "追加注文はできますか。": "sv6-izakaya-48",
    "これを追加でお願いします。": "sv6-izakaya-49",
    "この料理に魚は入っていますか。": "sv6-izakaya-50",
    "アルコールは抜きにできますか。": "sv6-izakaya-51",
    "地酒はありますか。": "sv6-izakaya-52",
    "この地域のおすすめ日本酒は何ですか。": "sv6-izakaya-53",
    "飲み比べセットはありますか。": "sv6-izakaya-54",
    "生ビールは何がありますか。": "sv6-izakaya-55",
    "カラオケはどこですか。": "sv6-izakaya-56",
    "カラオケに行きたいです。": "sv6-izakaya-57",
    "何時まで歌えますか。": "sv6-izakaya-58",
    "時間制限なしのプランでお願いします。": "sv6-izakaya-59",
    "一時間でお願いします。": "sv6-izakaya-60",
    "長時間プランはありますか。": "sv6-izakaya-61",
    "部屋は空いていますか。": "sv6-izakaya-62",
    "大人二人です。": "sv6-izakaya-63",
    "学生割引はありますか。": "sv6-izakaya-64",
    "ドリンクバーはありますか。": "sv6-izakaya-65",
    "飲み物は注文制ですか。": "sv6-izakaya-66",
    "ドリンクバーの場所はどこですか。": "sv6-izakaya-67",
    "受付で名前を書きますか。": "sv6-izakaya-68",
    "会員カードを作りたいです。": "sv6-izakaya-69",
    "会員料金になりますか。": "sv6-izakaya-70",
    "歌の予約をしたいです。": "sv6-izakaya-71",
    "歌を入れてもらえますか。": "sv6-izakaya-72",
    "この曲を歌いたいです。": "sv6-izakaya-73",
    "曲の番号を教えてください。": "sv6-izakaya-74",
    "リモコンの使い方を教えてください。": "sv6-izakaya-75",
    "マイクが入りません。": "sv6-izakaya-76",
    "マイクの音量を上げてもらえますか。": "sv6-izakaya-77",
    "マイクを追加で借りられますか。": "sv6-izakaya-78",
    "音が大きすぎます。": "sv6-izakaya-79",
    "音量を下げてもらえますか。": "sv6-izakaya-80",
    "照明を明るくしてもらえますか。": "sv6-izakaya-81",
    "この部屋は寒いです。": "sv6-izakaya-82",
    "空調を調整してもらえますか。": "sv6-izakaya-83",
    "曲が流れません。": "sv6-izakaya-84",
    "画面に映りません。": "sv6-izakaya-85",
    "リモコンの電池が切れています。": "sv6-izakaya-86",
    "お手洗いはどちらですか。": "sv6-izakaya-87",
    "タンバリンを借りられますか。": "sv6-izakaya-88",
    "デュエットを歌いたいです。": "sv6-izakaya-89",
    "一緒に歌いましょう。": "sv6-izakaya-90",
    "得意な歌は何ですか。": "sv6-izakaya-91",
    "十八番の曲を歌います。": "sv6-izakaya-92",
    "もう一曲歌ってもいいですか。": "sv6-izakaya-93",
    "歌を最後まで入れてもらえますか。": "sv6-izakaya-94",
    "順番を飛ばしてもらえますか。": "sv6-izakaya-95",
    "ちょっと広い部屋に替えてもらえますか。": "sv6-izakaya-96",
    "延長できますか。": "sv6-izakaya-97",
    "延長料金はいくらですか。": "sv6-izakaya-98",
    "お会計の番号を教えてください。": "sv6-izakaya-99",
    "今日は楽しかったです。また来ます。": "sv6-izakaya-100",
    "この条件で探してもらえますか。": "sv6-moving-06",
    "ペットがいます。": "sv6-moving-07",
    "一人暮らしです。": "sv6-moving-08",
    "外国人でも借りられますか。": "sv6-moving-09",
    "外国人の入居は可能ですか。": "sv6-moving-10",
    "日本語の書類を読むのが難しいです。": "sv6-moving-11",
    "英語で説明してもらえますか。": "sv6-moving-12",
    "内見の予約をしたいです。": "sv6-moving-13",
    "今日見学できますか。": "sv6-moving-14",
    "この物件を見せてください。": "sv6-moving-15",
    "家賃に共益費は含まれていますか。": "sv6-moving-16",
    "敷金はいくらですか。": "sv6-moving-17",
    "礼金はいくらですか。": "sv6-moving-18",
    "初期費用は全部でいくらですか。": "sv6-moving-19",
    "その費用の内訳を教えてください。": "sv6-moving-20",
    "礼金はなしにできませんか。": "sv6-moving-21",
    "家賃を少し下げてもらえますか。": "sv6-moving-22",
    "何階の部屋ですか。": "sv6-moving-23",
    "エレベーターはありますか。": "sv6-moving-24",
    "日当たりはどうですか。": "sv6-moving-25",
    "騒音はどうですか。": "sv6-moving-26",
    "周辺は静かですか。": "sv6-moving-27",
    "コンビニは近くにありますか。": "sv6-moving-28",
    "スーパーまで歩いて何分ですか。": "sv6-moving-29",
    "ゴミ出しはどこでしますか。": "sv6-moving-30",
    "駐輪場はありますか。": "sv6-moving-31",
    "インターネットは使えますか。": "sv6-moving-32",
    "エアコンは付いていますか。": "sv6-moving-33",
    "家具は付いていますか。": "sv6-moving-34",
    "洗濯機は置けますか。": "sv6-moving-35",
    "建物は古いですか。": "sv6-moving-36",
    "築何年ですか。": "sv6-moving-37",
    "リフォームされたばかりですか。": "sv6-moving-38",
    "この部屋はどんな間取りですか。": "sv6-moving-39",
    "もう少し広い部屋はありますか。": "sv6-moving-40",
    "ですけど": "gl-word-001",
    "だから": "gl-word-003",
    "やっぱり": "gl-word-021",
    "ちょっと": "gl-word-022",
    "すごく": "gl-word-023",
    "は": "gl-word-041",
    "が": "gl-word-042",
    "を": "gl-word-043",
    "えっと": "gl-word-061",
    "あのう": "gl-word-062",
    "まあ": "gl-word-063",
    "けど": "gl-word-081",
    "ですから": "gl-word-082-polite",
    "ですが": "gl-word-083-polite",
    "友達と話します。": "pt-728-ex1",
    "電話で母と話しました。": "pt-728-ex2",
    "このシャツは小さいサイズがありますか。": "pt-861-ex1",
    "この靴は小さいサイズがありますか。": "pt-861-ex2",
    "入金があることを確認できました。": "pt-989-ex1",
    "本人であることを確認できました。": "pt-989-ex2",
    "友達と一緒に行きます。": "pt-729-ex1",
    "家族と一緒に旅行します。": "pt-729-ex2",
    "このコートは大きいサイズがありますか。": "pt-862-ex1",
    "この帽子は大きいサイズがありますか。": "pt-862-ex2",
    "安全性が確認されました。": "pt-990-ex1",
    "記録に誤りがないことが確認されました。": "pt-990-ex2",
    "駅の前にあります。": "pt-730-ex1",
    "授業の前に復習します。": "pt-730-ex2",
    "このジャケットは試着できますか。": "pt-863-ex1",
    "この靴は試着できますか。": "pt-863-ex2",
    "原因は配線の不良と判明しました。": "pt-991-ex1",
    "別の店舗と判明しました。": "pt-991-ex2",
    "授業の後で話します。": "pt-731-ex1",
    "食事の後で散歩します。": "pt-731-ex2",
    "この商品は返品できますか。": "pt-864-ex1",
    "セール品は返品できますか。": "pt-864-ex2",
    "原因が明らかになりました。": "pt-992-ex1",
    "全容が明らかになりました。": "pt-992-ex2",
    "夏休みの間に旅行します。": "pt-732-ex1",
    "留守の間に荷物が届きました。": "pt-732-ex2",
    "この靴は交換できますか。": "pt-865-ex1",
    "サイズ違いは交換できますか。": "pt-865-ex2",
    "値上げは避けられません。": "pt-993-ex1",
    "遅れは避けられません。": "pt-993-ex2",
    "料理が上手になりました。": "pt-733-ex1",
    "日本語が上手になりましたね。": "pt-733-ex2",
    "この店は何時から並べますか。": "pt-866-ex1",
    "入場は何時から並べますか。": "pt-866-ex2",
    "夜の移動は避けたほうがいいです。": "pt-994-ex1",
    "混雑時間は避けたほうがいいです。": "pt-994-ex2",
    "道を教えてあげます。": "pt-734-ex1",
    "いい店を教えてあげます。": "pt-734-ex2",
    "このレストランは予約制ですか。": "pt-867-ex1",
    "この温泉は予約制ですか。": "pt-867-ex2",
    "この一冊をおすすめいたします。": "pt-995-ex1",
    "こちらのプランをおすすめいたします。": "pt-995-ex2",
    "おはようございます。今日もよろしくお願いします。": "pt-1001-ex1",
    "浅草までどう行きますか。": "pt-1801-ex1",
    "ご利用をご検討ください。": "pt-996-ex1",
    "ご参加をご検討ください。": "pt-996-ex2",
    "おはよう。よく眠れた？": "pt-1002-ex1",
    "渋谷に行きたいのですが。": "pt-1802-ex1",
    "ご利用をご検討いただけますと幸いです。": "pt-997-ex1",
    "ご参加をご検討いただけますと幸いです。": "pt-997-ex2",
    "こんにちは、お元気ですか。お変わりありませんか。": "pt-1003-ex1",
    "駅を探しています。すみません、道を教えていただけますか。": "pt-1803-ex1",
    "ご検討のほどよろしくお願いいたします。": "pt-998-ex1",
    "ご理解のほどよろしくお願いいたします。": "pt-998-ex2",
    "こんばんは、いい夜ですね。風が気持ちいいです。": "pt-1004-ex1",
    "すみません、道に迷いました。": "pt-1804-ex1",
    "導入のご検討をお願いいたします。": "pt-999-ex1",
    "契約のご検討をお願いいたします。": "pt-999-ex2",
    "お変わりありませんか。お仕事は順調ですか。": "pt-1006-ex1",
    "ここが分かりません。地図を見せてもらえますか。": "pt-1805-ex1",
    "この店をお勧めします。": "pt-1000-ex1",
    "早めの予約をお勧めします。": "pt-1000-ex2",
    "はじめまして。リンです。よろしくお願いします。": "pt-1007-ex1",
    "すみません、ここはどこですか。": "pt-1806-ex1",
    "席を詰めていただけませんか。": "pt-1201-ex1",
    "はじめまして、佐藤と申します。": "pt-1008-ex1",
    "この住所はどこですか。近くまで来たのですが。": "pt-1807-ex1",
    "早めにご連絡いただけると助かります。": "pt-1202-ex1",
    "ケンです。よろしくお願いします。": "pt-1009-ex1",
    "このホテルを探しています。ここへ行きたいです。": "pt-1808-ex1",
    "大声で話さないでいただけますか。": "pt-1203-ex1",
    "お名前は何ですか。どうぞよろしく。": "pt-1010-ex1",
    "駅から歩いて行けますか。": "pt-1809-ex1",
    "無理しないでね。": "pt-1204-ex1",
    "お会いできて嬉しいです。よろしくお願いします。": "pt-1011-ex1",
    "ここから歩いてどのくらいですか。": "pt-1810-ex1",
    "ちょっと手伝ってくれますか。": "pt-1205-ex1",
    "お会いできて光栄です。本日はよろしくお願いいたします。": "pt-1012-ex1",
    "駅は遠いですか。歩いて10分です。": "pt-1811-ex1",
    "ドア、閉めてくれる？": "pt-1206-ex1",
    "お噂はかねがね伺っております。お会いできて嬉しいです。": "pt-1013-ex1",
    "その店はこの近くですか。ここから遠いですか。": "pt-1812-ex1",
    "少し考えてもらえますか。": "pt-1207-ex1",
    "いつもお世話になっております。山田と申します。": "pt-1014-ex1",
    "トイレは近いですか。": "pt-1813-ex1",
    "これ、持ってもらえる？": "pt-1208-ex1",
    "お疲れさまです。少しお話しできますか。": "pt-1015-ex1",
    "この道をまっすぐ行ってください。": "pt-1814-ex1",
    "荷物を運んでくれませんか。": "pt-1209-ex1",
    "お忙しいところすみません。ちょっとお願いがあるのですが。": "pt-1016-ex1",
    "駅はまっすぐです。": "pt-1815-ex1",
    "少し時間をいただけますか。お願いできますか。": "pt-1210-ex1",
    "ちょっとお時間よろしいでしょうか。5分だけです。": "pt-1017-ex1",
    "駅はどこですか。この道をまっすぐです。": "pt-1816-ex1",
    "一つお願いしてもいいですか。": "pt-1211-ex1",
    "いい天気ですね。散歩日和です。": "pt-1018-ex1",
    "次の角を右に曲がってください。": "pt-1817-ex1",
    "ちょっとお願いがあります。": "pt-1212-ex1",
    "暑いですね。アイスが食べたいです。": "pt-1019-ex1",
    "信号を左に曲がってください。": "pt-1818-ex1",
    "一つお願いがあるのですが、よろしいですか。": "pt-1213-ex1",
    "寒いですね。暖かいもの飲みたいです。": "pt-1020-ex1",
    "郵便局はどこですか。次の角を右です。": "pt-1819-ex1",
    "もしよかったら手伝ってください。": "pt-1214-ex1",
    "雨、やみませんね。傘を忘れました。": "pt-1021-ex1",
    "銀行はどこですか。次の角を左です。": "pt-1820-ex1",
    "もしよろしければご説明いただけますか。": "pt-1215-ex1",
    "最近どうですか。何かあった？": "pt-1022-ex1",
    "コンビニを探しています。二つ目の角を曲がってください。": "pt-1821-ex1",
    "恐れ入りますが、もう少しお待ちいただけますか。": "pt-1216-ex1",
    "お元気そうで何よりです。お変わりないですね。": "pt-1023-ex1",
    "次の信号を渡ってください。": "pt-1822-ex1",
    "恐縮ですが、ご確認いただけますか。": "pt-1217-ex1",
    "お久しぶり、元気？また会えて嬉しい。": "pt-1024-ex1",
    "次の信号を右に曲がってください。駅はそこです。": "pt-1823-ex1",
    "お手数ですが、この書類に記入してください。": "pt-1218-ex1",
    "お先に失礼します。お疲れさまでした。": "pt-1025-ex1",
    "川の向こうですね。橋を渡ってください。": "pt-1824-ex1",
    "お手数をおかけしますが、ご署名ください。": "pt-1219-ex1",
    "お疲れさまでした。また明日。": "pt-1026-ex1",
    "次の交差点を曲がってください。": "pt-1825-ex1",
    "お忙しいところ恐れ入りますが、ご返信ください。": "pt-1220-ex1",
    "失礼します。お邪魔しました。": "pt-1027-ex1",
    "店は右側です。": "pt-1826-ex1",
    "お時間のあるときに見てください。": "pt-1221-ex1",
    "また明日。気をつけて帰ってね。": "pt-1028-ex1",
    "左側にあります。": "pt-1827-ex1",
    "ご面倒ですが、ご記入ください。": "pt-1222-ex1",
    "また来週。いい週末を。": "pt-1029-ex1",
    "トイレを探しています。右にあります。": "pt-1828-ex1",
    "ご面倒をおかけしますが、よろしくお願いします。": "pt-1223-ex1",
    "また連絡します。ありがとうございました。": "pt-1030-ex1",
    "出口はどこですか。左にあります。": "pt-1829-ex1",
    "早めにご返事いただければと思います。": "pt-1224-ex1",
    "気をつけて帰ってください。雨ですよ。": "pt-1031-ex1",
    "お店はどちらですか。道の右側です。": "pt-1830-ex1",
    "少しお時間をいただきたいのですが。": "pt-1225-ex1",
    "お気をつけて。またお会いしましょう。": "pt-1032-ex1",
    "本屋はどこですか。あの角にあります。": "pt-1831-ex1",
    "今日中に確認していただきたいです。": "pt-1226-ex1",
    "また会いましょう。連絡待ってます。": "pt-1033-ex1",
    "学校の近くにあります。": "pt-1832-ex1",
    "明日までに返事してくださいね。": "pt-1227-ex1",
    "じゃあ、またね。楽しかった！": "pt-1034-ex1",
    "タクシー乗り場を探しています。この近くにありますか。": "pt-1833-ex1",
    "もうちょっと早く言ってくださいよ。": "pt-1228-ex1",
    "お世話になりました。本当にありがとうございました。": "pt-1035-ex1",
    "薬局を探しています。この辺にありますか。": "pt-1834-ex1",
    "ちょっと待ってもらえない？": "pt-1229-ex1",
    "いってきます。晩ご飯はいらないよ。": "pt-1036-ex1",
    "あそこです。見えますか。": "pt-1835-ex1",
    "ご返信いただけますか。ありがとうございます。": "pt-1230-ex1",
    "いってらっしゃい。気をつけてね。": "pt-1037-ex1",
    "まだ遠いですか。いいえ、すぐそこです。": "pt-1836-ex1",
    "ちょっと待ってください。今行きます。": "pt-1231-ex1",
    "ただいま。お土産買ってきたよ。": "pt-1038-ex1",
    "あの看板が見えますか。そこを右です。": "pt-1837-ex1",
    "少しお待ちいただけますか。準備しています。": "pt-1232-ex1",
    "おかえりなさい。今日はどうだった？": "pt-1039-ex1",
    "交番が見えますか。そこを左です。": "pt-1838-ex1",
    "もう少しお待ちください。あと5分です。": "pt-1233-ex1",
    "どういたしまして。気にしないで。": "pt-1040-ex1",
    "長いですか。いいえ、この先です。": "pt-1839-ex1",
    "お待ちいただけますでしょうか。係の者が参ります。": "pt-1234-ex1",
    "お元気ですか。こちらは元気です。": "pt-1041-ex1",
    "その公園を過ぎて、この先を右です。": "pt-1840-ex1",
    "ここでお待ちください。すぐ戻ります。": "pt-1235-ex1",
    "おかげさまで元気です。そちらはいかがですか。": "pt-1042-ex1",
    "信号はありますか。いいえ、そのまま直進です。": "pt-1841-ex1",
    "あちらでお待ちください。席へご案内します。": "pt-1236-ex1",
    "まあまあです。忙しい毎日を送っています。": "pt-1043-ex1",
    "まだ着きませんか。もう少し行ったところです。": "pt-1842-ex1",
    "そのままお待ちください。おつなぎします。": "pt-1237-ex1",
    "もう少しでよろしいですか。すぐ準備します。": "pt-1044-ex1",
    "遠いですか。100メートル先です。": "pt-1843-ex1",
    "少し考えさせてください。すぐお答えします。": "pt-1238-ex1",
    "お待たせしました。どうぞお入りください。": "pt-1045-ex1",
    "歩いてどのくらいですか。5分くらいです。": "pt-1844-ex1",
    "すぐに決められません。ちょっと考えさせてください。": "pt-1239-ex1",
    "いらっしゃいませ。何名様ですか。": "pt-1046-ex1",
    "まだですか。すぐ着きます。": "pt-1845-ex1",
    "もう少し時間をください。": "pt-1240-ex1",
    "お招きいただきありがとうございます。とても嬉しいです。": "pt-1047-ex1",
    "ここを右ですね。分かりました、ありがとうございます。": "pt-1846-ex1",
    "もう少し時間をいただけますか。あと1日です。": "pt-1241-ex1",
    "お越しいただきありがとうございます。どうぞお楽に。": "pt-1048-ex1",
    "すみません、ゆっくりお願いします。": "pt-1847-ex1",
    "もう一度チャンスをください。": "pt-1242-ex1",
    "本日はお忙しい中ありがとうございます。それでは始めます。": "pt-1049-ex1",
    "道が複雑で分かりません。地図に書いていただけますか。": "pt-1848-ex1",
    "待ってください。忘れ物です。": "pt-1243-ex1",
    "お時間をいただきありがとうございます。お話ししたいことがあります。": "pt-1050-ex1",
    "この辺りですね。ここに印をつけていただけますか。": "pt-1849-ex1",
    "待って！一緒に行く。": "pt-1244-ex1",
    "出身はどちらですか。私は大阪です。": "pt-1051-ex1",
    "すみません、駅はどのへんですか。": "pt-1850-ex1",
    "ちょっと待って。今確認する。": "pt-1245-ex1",
    "私は韓国の出身です。": "pt-1052-ex1",
    "この辺りで駅は近いですか。": "pt-1851-ex1",
    "ちょっと待ってね。すぐ終わるから。": "pt-1246-ex1",
    "お仕事は何をされていますか。会社員です。": "pt-1053-ex1",
    "ここから駅まで歩いて何分ですか。": "pt-1852-ex1",
    "りんごを一つください。": "pt-1247-ex1",
    "広告会社に勤めています。": "pt-1054-ex1",
    "この道は駅に行きますか。迷っています。": "pt-1853-ex1",
    "駅への道を教えていただけますか。": "pt-1248-ex1",
    "大学で日本語を勉強しています。学生です。": "pt-1055-ex1",
    "この電車は新宿行きですか。": "pt-1854-ex1",
    "ペンを貸してください。": "pt-1249-ex1",
    "趣味は何ですか。映画を見ることです。": "pt-1056-ex1",
    "この電車は京都に行きますか。": "pt-1855-ex1",
    "傘を貸していただけますか。": "pt-1250-ex1",
    "趣味は料理です。": "pt-1057-ex1",
    "この電車は大阪に止まりますか。": "pt-1856-ex1",
    "この本を借りてもいいですか。": "pt-1251-ex1",
    "日本語を勉強しています。3年目です。": "pt-1058-ex1",
    "横浜行きの電車はどれですか。": "pt-1857-ex1",
    "登録証を見せていただけますか。": "pt-1252-ex1",
    "まだ日本語が上手じゃありません。ゆっくりお願いします。": "pt-1059-ex1",
    "京都行きは何番線ですか。": "pt-1858-ex1",
    "金額を確認してください。": "pt-1253-ex1",
    "ゆっくり話していただけますか。聞き取れませんでした。": "pt-1060-ex1",
    "新幹線は何番線ですか。": "pt-1859-ex1",
    "お名前をご確認いただけますか。": "pt-1254-ex1",
    "もう一度お願いします。よく分かりませんでした。": "pt-1061-ex1",
    "新幹線は何番ホームですか。": "pt-1860-ex1",
    "予約を確認していただけますか。": "pt-1255-ex1",
    "よく分かりませんでした。すみません。": "pt-1062-ex1",
    "5番線です。": "pt-1861-ex1",
    "このボタンを押してください。": "pt-1256-ex1",
    "聞き取れませんでした。もう一度言っていただけますか。": "pt-1063-ex1",
    "次の電車は何時に出ますか。": "pt-1862-ex1",
    "エレベーターのボタンを押していただけますか。": "pt-1257-ex1",
    "日本語でお願いします。勉強中です。": "pt-1064-ex1",
    "この電車に乗り遅れました。次の電車は何時ですか。": "pt-1863-ex1",
    "こちらにご記入ください。": "pt-1258-ex1",
    "英語は話せますか。助けていただけますか。": "pt-1065-ex1",
    "この電車は何時に着きますか。京都までです。": "pt-1864-ex1",
    "ここにサインしてください。": "pt-1259-ex1",
    "はじめまして、よろしく。友達のケンです。": "pt-1066-ex1",
    "東京まで何分かかりますか。": "pt-1865-ex1",
    "契約書にご署名ください。": "pt-1260-ex1",
    "よろしくお願いします。仲良くしましょう。": "pt-1067-ex1",
    "大阪まで何分かかりますか。": "pt-1866-ex1",
    "お水を持ってきていただけますか。": "pt-1261-ex1",
    "すみません、お名前もう一度お願いできますか。": "pt-1068-ex1",
    "京都まで何時間ですか。": "pt-1867-ex1",
    "これを持っていってください。": "pt-1262-ex1",
    "なんとお呼びすればいいですか。〜さんでいいですか。": "pt-1069-ex1",
    "新宿まで乗り換えはありますか。": "pt-1868-ex1",
    "この紙を捨ててください。": "pt-1263-ex1",
    "ケンと呼んでください。みんなそう呼びます。": "pt-1070-ex1",
    "この電車で大阪に行けますか。どこで乗り換えますか。": "pt-1869-ex1",
    "ゴミを捨てていただけますか。": "pt-1264-ex1",
    "敬語じゃなくて大丈夫です。タメ口でお願いします。": "pt-1071-ex1",
    "何回乗り換えますか。乗り換えは1回です。": "pt-1870-ex1",
    "ドアを閉めてください。": "pt-1265-ex1",
    "こちら、友達のミナさんです。": "pt-1072-ex1",
    "すみません、乗り換えが分かりにくいです。": "pt-1871-ex1",
    "窓を開けてください。": "pt-1266-ex1",
    "ご紹介します。こちらは山田さんです。": "pt-1073-ex1",
    "切符を買いたいです。切符売り場はどこですか。": "pt-1872-ex1",
    "クーラーを弱めていただけますか。": "pt-1267-ex1",
    "はじめまして、お噂は伺っています。いつも話を聞いています。": "pt-1074-ex1",
    "東京まで切符を1枚ください。": "pt-1873-ex1",
    "ドアを開けていただけますか。": "pt-1268-ex1",
    "お邪魔します。お久しぶりです。": "pt-1075-ex1",
    "京都までの切符をください。": "pt-1874-ex1",
    "電気を消してください。": "pt-1269-ex1",
    "お邪魔しました。ありがとうございました。": "pt-1076-ex1",
    "大阪までの往復切符をください。": "pt-1875-ex1",
    "電気をつけてください。": "pt-1270-ex1",
    "ごめんください。田中さんのお宅ですか。": "pt-1077-ex1",
    "東京まで切符をください。片道でお願いします。": "pt-1876-ex1",
    "ここで友達を待ってください。": "pt-1271-ex1",
    "お入りください。どうぞそちらへ。": "pt-1078-ex1",
    "200円切符をください。": "pt-1877-ex1",
    "少しの間ここで待っていただけますか。": "pt-1272-ex1",
    "お上がりください。お茶をどうぞ。": "pt-1079-ex1",
    "このカードにチャージできますか。": "pt-1878-ex1",
    "店員さんを呼んでください。": "pt-1273-ex1",
    "もしもし、田中さんですか。": "pt-1080-ex1",
    "2000円チャージをお願いします。": "pt-1879-ex1",
    "タクシーを呼んでいただけますか。": "pt-1274-ex1",
    "もしもし、山田と申しますが、佐藤さんはいらっしゃいますか。": "pt-1081-ex1",
    "駅に着きました。改札はどこですか。": "pt-1880-ex1",
    "部長に伝えていただけますか。": "pt-1275-ex1",
    "田中さんはいらっしゃいますか。お世話になっております。": "pt-1082-ex1",
    "改札を入りました。ホームはどこですか。": "pt-1881-ex1",
    "山田様にお伝えいただけますか。": "pt-1276-ex1",
    "少々お待ちください。確認いたします。": "pt-1083-ex1",
    "北口の出口はどこですか。": "pt-1882-ex1",
    "先生に言ってください。": "pt-1277-ex1",
    "お電話ありがとうございます。株式会社マルです。": "pt-1084-ex1",
    "北口はどちらですか。バスに乗りたいです。": "pt-1883-ex1",
    "この仕事を手伝ってください。": "pt-1278-ex1",
    "お忙しいところ申し訳ありません。少しお時間いただけますか。": "pt-1085-ex1",
    "北口は混んでいます。南口から出てください。": "pt-1884-ex1",
    "引っ越しを手伝っていただけますか。": "pt-1279-ex1",
    "またおかけ直しします。失礼しました。": "pt-1086-ex1",
    "地上に出たいです。何番出口ですか。": "pt-1885-ex1",
    "重いので手伝ってもらえますか。": "pt-1280-ex1",
    "すみません、声が聞き取りにくいのですが。": "pt-1087-ex1",
    "すみません、それ間違えた電車です。": "pt-1886-ex1",
    "手伝って！荷物が重い！": "pt-1281-ex1",
    "電波が悪いみたいです。あとでかけ直します。": "pt-1088-ex1",
    "新宿に行きたいです。この電車、間違えましたか。": "pt-1887-ex1",
    "すみません、手伝ってください。": "pt-1282-ex1",
    "あとでかけ直します。すみません。": "pt-1089-ex1",
    "ホームは反対側です。": "pt-1888-ex1",
    "少し困っています。助けていただけますか。": "pt-1283-ex1",
    "お世話になっております。山田です。": "pt-1090-ex1",
    "駅は反対方向です。": "pt-1889-ex1",
    "助けてください！道に迷いました。": "pt-1284-ex1",
    "突然の連絡で失礼します。インスタを見ました。": "pt-1091-ex1",
    "各駅に止まりますか。この電車は快速ですか。": "pt-1890-ex1",
    "これ、助けてもらえますか。": "pt-1285-ex1",
    "いきなりすみません。少し質問があります。": "pt-1092-ex1",
    "次のは急行ですか。": "pt-1891-ex1",
    "お手洗いを借りてもよろしいでしょうか。": "pt-1286-ex1",
    "お返事ありがとうございます。確認しました。": "pt-1093-ex1",
    "これは各駅停車ですか。": "pt-1892-ex1",
    "これ使っていいですか。": "pt-1287-ex1",
    "ご連絡ありがとうございます。ぜひお願いします。": "pt-1094-ex1",
    "早く着きたいです。快速に乗ってください。": "pt-1893-ex1",
    "窓開けていい？": "pt-1288-ex1",
    "お返事遅れてすみません。忙しくて見られませんでした。": "pt-1095-ex1",
    "この電車は混んでいます。次の電車に乗ってください。": "pt-1894-ex1",
    "ここに車を止めてもかまいませんか。": "pt-1289-ex1",
    "今確認しました。すぐ返信します。": "pt-1096-ex1",
    "あの電車、飛び乗れますか。": "pt-1895-ex1",
    "英語で話しても大丈夫ですか。": "pt-1290-ex1",
    "後で詳しく返信します。すみません。": "pt-1097-ex1",
    "遅くなりそうです。終電は何時ですか。": "pt-1896-ex1",
    "すみません、写真を撮ってもいいですか。": "pt-1291-ex1",
    "了解です。ありがとう。": "pt-1098-ex1",
    "朝早く出ます。始発は何時ですか。": "pt-1897-ex1",
    "お名前をお伺いしてもいいですか。": "pt-1292-ex1",
    "承知しました。そのようにいたします。": "pt-1099-ex1",
    "今から終電に間に合いますか。": "pt-1898-ex1",
    "一言だけ言わせていただけますでしょうか。": "pt-1293-ex1",
    "ありがとうございます。助かりました。": "pt-1100-ex1",
    "5分後の電車です。": "pt-1899-ex1",
    "すみません、入ってもいいですか。": "pt-1294-ex1",
    "ありがとう、助かるよ。本当に。": "pt-1101-ex1",
    "電車が少し遅れています。": "pt-1900-ex1",
    "すみません、ここに座ってもよろしいですか。": "pt-1295-ex1",
    "感謝します。いつもありがとうございます。": "pt-1102-ex1",
    "まだ来ません。この電車は遅れていますか。": "pt-1901-ex1",
    "ここで写真を撮ってもいいですか。": "pt-1296-ex1",
    "お手数おかけしました。ありがとうございました。": "pt-1103-ex1",
    "今日は運休ですか。": "pt-1902-ex1",
    "すみません、写真を撮っていただけますか。": "pt-1297-ex1",
    "以上、よろしくお願いいたします。": "pt-1104-ex1",
    "この路線で合っていますか。空港に行きたいです。": "pt-1903-ex1",
    "すみません、トイレを借りてもいいですか。": "pt-1298-ex1",
    "これからもお付き合いください。今後ともよろしくお願いします。": "pt-1105-ex1",
    "空港行きのバスはどれですか。": "pt-1905-ex1",
    "すみません、お手洗いをお借りできますか。": "pt-1299-ex1",
    "来週からまた一緒に働きます。引き続きよろしくお願いします。": "pt-1106-ex1",
    "バスに乗りたいです。バス停はどこですか。": "pt-1906-ex1",
    "すみません、お水をもらえますか。": "pt-1300-ex1",
    "失礼いたします。またご連絡します。": "pt-1107-ex1",
    "駅行きは何番のバスですか。": "pt-1907-ex1",
    "ご飯のおかわりをください。": "pt-1301-ex1",
    "お返事お待ちしております。よろしくお願いします。": "pt-1108-ex1",
    "ずっと待っていますが、このバスは何時に来ますか。": "pt-1908-ex1",
    "すみません、これは何ですか。": "pt-1302-ex1",
    "お時間のあるときで大丈夫です。お返事ください。": "pt-1109-ex1",
    "このバスはホテルに止まりますか。": "pt-1909-ex1",
    "すみません、これはいくらですか。": "pt-1303-ex1",
    "なるほど、そういうことですね。": "pt-1110-ex1",
    "次で降ります。ありがとう。": "pt-1910-ex1",
    "英語のメニューはありますでしょうか。": "pt-1304-ex1",
    "そうですね、たしかに。": "pt-1111-ex1",
    "すみません、次で降ろしてください。": "pt-1911-ex1",
    "すみません、これを試着してもいいですか。": "pt-1305-ex1",
    "たしかに、それはいい考えです。": "pt-1112-ex1",
    "次の角のホテルです。ここで降ろしていただけますか。": "pt-1912-ex1",
    "すみません、これを試食してもいいですか。": "pt-1306-ex1",
    "ほんとうですか。すごいですね。": "pt-1113-ex1",
    "タクシーで何分くらいかかりますか。": "pt-1913-ex1",
    "これ、おいしそうですね。これは試食できますか。": "pt-1307-ex1",
    "まじで？信じられない。": "pt-1114-ex1",
    "空港までいくらくらいですか。": "pt-1914-ex1",
    "辛さを控えめにしてもらえますか。": "pt-1308-ex1",
    "へえ、すごい。どうやったの？": "pt-1115-ex1",
    "すぐ戻ります。ここで待っていてください。": "pt-1915-ex1",
    "ねぎは抜いてください。": "pt-1309-ex1",
    "おめでとうございます。よかったですね。": "pt-1116-ex1",
    "このあたりで止めてください。": "pt-1916-ex1",
    "パクチーは入れないでください。": "pt-1310-ex1",
    "よかったですね。安心しました。": "pt-1117-ex1",
    "このへんで大丈夫です。": "pt-1917-ex1",
    "氷なしでお願いします。": "pt-1311-ex1",
    "お疲れさま。今日もありがとう。": "pt-1118-ex1",
    "すみません、タクシーを呼んでいただけますか。": "pt-1918-ex1",
    "ソースを別にしてもらえますか。": "pt-1312-ex1",
    "風邪ですか。お大事に。": "pt-1119-ex1",
    "タクシーに乗りたいです。タクシー乗り場はどこですか。": "pt-1919-ex1",
    "荷物が増えたので、袋をもらえますか。": "pt-1313-ex1",
    "元気出して。次があるよ。": "pt-1120-ex1",
    "ここから空港バスはありますか。": "pt-1920-ex1",
    "袋は大丈夫です。ありがとうございます。": "pt-1314-ex1",
    "がんばって。応援してるよ。": "pt-1121-ex1",
    "空港までどう行きますか。電車がいいです。": "pt-1921-ex1",
    "お会計お願いします。レシートをください。": "pt-1315-ex1",
    "試験、応援しています。がんばってください。": "pt-1122-ex1",
    "朝の空港まで何時に出ますか。": "pt-1922-ex1",
    "会社に提出するので、領収書をください。": "pt-1316-ex1",
    "お待ちしております。ぜひいらしてください。": "pt-1123-ex1",
    "車で来ました。この近くに駐車場はありますか。": "pt-1923-ex1",
    "経費で精算します。領収書をいただけますか。": "pt-1317-ex1",
    "お会いするのを楽しみにしています。当日よろしくお願いします。": "pt-1124-ex1",
    "車を止めたいです。駐車場はどこですか。": "pt-1924-ex1",
    "鍵を忘れないでね。": "pt-1318-ex1",
    "またお話ししたいです。今日は楽しかったです。": "pt-1125-ex1",
    "駅から旅行します。レンタカーはありますか。": "pt-1925-ex1",
    "大声を出さないようにしてください。": "pt-1319-ex1",
    "今日はありがとうございました。とても楽しかったです。": "pt-1126-ex1",
    "町を回りたいです。自転車を借りられますか。": "pt-1926-ex1",
    "廊下を走らないようにお願いします。": "pt-1320-ex1",
    "また誘ってください。喜んで行きます。": "pt-1127-ex1",
    "道を確認しましょう。この地図を見てください。": "pt-1927-ex1",
    "その呼び方はやめてください。": "pt-1321-ex1",
    "連絡待ってます。じゃあね。": "pt-1128-ex1",
    "私たちはどこですか。ここが今の場所です。": "pt-1928-ex1",
    "写真を撮るのはやめていただけますか。": "pt-1322-ex1",
    "お先に。また明日ね。": "pt-1129-ex1",
    "この地図のここに来ました。": "pt-1929-ex1",
    "図書館なので静かにしてください。": "pt-1323-ex1",
    "おつかれ。また明日。": "pt-1130-ex1",
    "どこを回りますか。ここからここまでです。": "pt-1930-ex1",
    "すみません、静かにしていただけますか。": "pt-1324-ex1",
    "今度ごはん行きましょう。おすすめのお店あります。": "pt-1131-ex1",
    "目的地はこの辺りですか。": "pt-1931-ex1",
    "図書館の中なので、もう少し小さな声でお願いします。": "pt-1325-ex1",
    "ぜひお願いします。楽しみにしています。": "pt-1132-ex1",
    "まだ駅ですか。もう着きましたか。": "pt-1932-ex1",
    "聞き取れませんでした。もう少しゆっくりお願いします。": "pt-1326-ex1",
    "いいですね！ぜひ行きましょう。": "pt-1133-ex1",
    "その店はここですか。まだですか。": "pt-1933-ex1",
    "すみません、もう一度言っていただけますか。": "pt-1327-ex1",
    "ぜひぜひ。楽しみにしてます。": "pt-1134-ex1",
    "駅はあと少しですか。": "pt-1934-ex1",
    "聞こえませんでした。もう一度お願いできますか。": "pt-1328-ex1",
    "そうしましょう。何時にしますか。": "pt-1135-ex1",
    "着きました。ありがとうございます。": "pt-1935-ex1",
    "すみません、ゆっくり書いていただけますか。": "pt-1329-ex1",
    "どうぞおかまいなく。お茶だけいただきます。": "pt-1136-ex1",
    "ここです。ありがとう。": "pt-1936-ex1",
    "漢字が分かりません。ここに書いていただけますか。": "pt-1330-ex1",
    "遅れてすみません。いえいえ、お気になさらないでください。": "pt-1137-ex1",
    "この辺で止めますか。ここでいいです。": "pt-1937-ex1",
    "英語が分かりません。英語で書いていただけますか。": "pt-1331-ex1",
    "気にしないでください。全然大丈夫です。": "pt-1138-ex1",
    "着きました。ここが入口ですか。": "pt-1938-ex1",
    "名前はローマ字でお願いします。": "pt-1332-ex1",
    "大丈夫ですよ。任せてください。": "pt-1139-ex1",
    "建物は見えました。入口はどこですか。": "pt-1939-ex1",
    "名前は漢字でお願いします。": "pt-1333-ex1",
    "助かりました。ありがとうございます。": "pt-1140-ex1",
    "ビルの入口はどこですか。": "pt-1940-ex1",
    "ゆっくりで大丈夫です。待っています。": "pt-1334-ex1",
    "お手伝いしましょうか。荷物が重そうですね。": "pt-1141-ex1",
    "正面は混んでいます。側の入口から入ってください。": "pt-1941-ex1",
    "急がなくて大丈夫です。ゆっくりどうぞ。": "pt-1335-ex1",
    "何かお困りですか。よかったら助けますよ。": "pt-1142-ex1",
    "上に行きたいです。エレベーターはどこですか。": "pt-1942-ex1",
    "無理しなくていいですよ。休んでください。": "pt-1336-ex1",
    "よかったらどうぞ。おいしいですよ。": "pt-1143-ex1",
    "エスカレーターがないです。階段はどこですか。": "pt-1943-ex1",
    "やらなくても大丈夫です。私がやります。": "pt-1337-ex1",
    "降りますので、すみません、ちょっと通していただけますか。": "pt-1144-ex1",
    "このエレベーターに乗ってください。": "pt-1944-ex1",
    "気にしなくていいですよ。よくあることです。": "pt-1338-ex1",
    "お先にどうぞ。私は大丈夫です。": "pt-1145-ex1",
    "2階に上がってください。": "pt-1945-ex1",
    "そのままで大丈夫です。ありがとうございます。": "pt-1339-ex1",
    "どうぞごゆっくり。まだ時間はあります。": "pt-1146-ex1",
    "地下に降りてください。": "pt-1946-ex1",
    "先にどうぞ。お先に失礼します。": "pt-1340-ex1",
    "お座りください。こちらへどうぞ。": "pt-1147-ex1",
    "店は地下です。": "pt-1947-ex1",
    "お先にどうぞ。お先にお願いします。": "pt-1341-ex1",
    "お名前はどう書きますか。漢字でお願いします。": "pt-1148-ex1",
    "本屋は2階です。": "pt-1948-ex1",
    "自己紹介からお願いします。": "pt-1342-ex1",
    "日本語では何と言いますか。英語では \"air conditioner\" です。": "pt-1149-ex1",
    "遠いですか。右に曲がったらすぐです。": "pt-1949-ex1",
    "見積書の件、お願いできますか。": "pt-1343-ex1",
    "それ、日本語で何ですか。メニューにありました。": "pt-1150-ex1",
    "角を曲がればいいですか。左に曲がってください、すぐです。": "pt-1950-ex1",
    "この件をご対応いただけますか。": "pt-1344-ex1",
    "聞き取れませんでした。すみません、もう少しゆっくりお願いします。": "pt-1151-ex1",
    "このビルの3階です。": "pt-1951-ex1",
    "内容をご確認のほどよろしくお願いいたします。": "pt-1345-ex1",
    "日本語はまだ下手です。練習中ですので、間違えたらすみません。": "pt-1152-ex1",
    "その店はこの街ですか。この道の先です。": "pt-1952-ex1",
    "初めてのお願いです。何卒よろしくお願いいたします。": "pt-1346-ex1",
    "もう少し安い部屋はありますか。": "sv6-moving-41",
    "他の物件も見せてもらえますか。": "sv6-moving-42",
    "ここに決めたいです。": "sv6-moving-43",
    "申し込みをしたいです。": "sv6-moving-44",
    "申込書をください。": "sv6-moving-45",
    "必要な書類は何ですか。": "sv6-moving-46",
    "在留カードのコピーを持ってきました。": "sv6-moving-47",
    "在職証明書を取り寄せます。": "sv6-moving-48",
    "収入証明書は必要ですか。": "sv6-moving-49",
    "保証人は必要ですか。": "sv6-moving-50",
    "保証会社を利用できますか。": "sv6-moving-51",
    "緊急連絡先を書きます。": "sv6-moving-52",
    "審査は何日かかりますか。": "sv6-moving-53",
    "審査の結果を待っています。": "sv6-moving-54",
    "審査に通りましたか。": "sv6-moving-55",
    "契約書を見せてください。": "sv6-moving-56",
    "契約書の内容を説明してください。": "sv6-moving-57",
    "この欄にサインすればいいですか。": "sv6-moving-58",
    "サインと印鑑のどちらが必要ですか。": "sv6-moving-59",
    "契約日はいつにできますか。": "sv6-moving-60",
    "鍵はいつもらえますか。": "sv6-moving-61",
    "保証金はいつ払いますか。": "sv6-moving-62",
    "振込先を教えてください。": "sv6-moving-63",
    "家賃の引き落とし日はいつですか。": "sv6-moving-64",
    "更新料はかかりますか。": "sv6-moving-65",
    "解約は何ヶ月前に言えばいいですか。": "sv6-moving-66",
    "退去時はどこに連絡しますか。": "sv6-moving-67",
    "退去の立ち会いをお願いします。": "sv6-moving-68",
    "退去費用を教えてください。": "sv6-moving-69",
    "原状回復はどこまで必要ですか。": "sv6-moving-70",
    "壁に穴を開けてもいいですか。": "sv6-moving-71",
    "棚を付けてもいいですか。": "sv6-moving-72",
    "ペットを飼ってもいいですか。": "sv6-moving-73",
    "楽器を弾いてもいいですか。": "sv6-moving-74",
    "ルームシェアはできますか。": "sv6-moving-75",
    "友達と二人で住めますか。": "sv6-moving-76",
    "寝具はどこで買えますか。": "sv6-moving-77",
    "家具のレンタルはありますか。": "sv6-moving-78",
    "冷蔵庫を買いたいです。": "sv6-moving-79",
    "電気の工事はいつですか。": "sv6-moving-80",
    "インターネットの工事はいつですか。": "sv6-moving-81",
    "引き落としの手続きをします。": "sv6-moving-82",
    "クリーニングの業者が来ます。": "sv6-moving-83",
    "鍵を返します。": "sv6-moving-84",
    "退去の日はいつですか。": "sv6-moving-85",
    "郵便の転送を頼みました。": "sv6-moving-86",
    "引っ越し業者に見積もりを頼みました。": "sv6-moving-87",
    "引っ越しの日を予約したいです。": "sv6-moving-88",
    "引っ越し業者はいつ来ますか。": "sv6-moving-89",
    "荷物を運んでもらえますか。": "sv6-moving-90",
    "エレベーターは使えますか。": "sv6-moving-91",
    "養生してもらえますか。": "sv6-moving-92",
    "ダンボールは何個必要ですか。": "sv6-moving-93",
    "見積書をください。": "sv6-moving-94",
    "電気とガスの切り替えをしたいです。": "sv6-moving-95",
    "水道の使用開始の届けを出したいです。": "sv6-moving-96",
    "近所に挨拶に行きました。": "sv6-moving-97",
    "挨拶の時に渡すタオルを買いたいです。": "sv6-moving-98",
    "住み始めてから分からないことがあります。": "sv6-moving-99",
    "何か困ったことがあれば連絡します。": "sv6-moving-100",
    "ライフジャケットを借りられますか。": "sv7-beach-06",
    "この近くにシャワーはありますか。": "sv7-beach-07",
    "着替える場所はありますか。": "sv7-beach-08",
    "この波は危ないですか。": "sv7-beach-09",
    "足がつらないようにするにはどうすればいいですか。": "sv7-beach-10",
    "足がつりました。": "sv7-beach-11",
    "離岸流に流されています。": "sv7-beach-12",
    "助けてください、人が流されています！": "sv7-beach-13",
    "あの人はもう岸に戻りましたか。": "sv7-beach-14",
    "子どもから目を離さないでください。": "sv7-beach-15",
    "ここは子どもに危ないですか。": "sv7-beach-16",
    "砂が目に入りました。": "sv7-beach-17",
    "クラゲに刺されたみたいです。": "sv7-beach-18",
    "あの赤い旗は何ですか。": "sv7-beach-19",
    "遊泳時間は何時までですか。": "sv7-beach-20",
    "今日は海開きですか。": "sv7-beach-21",
    "この辺で海の家はどこですか。": "sv7-beach-22",
    "かき氷を一つください。": "sv7-beach-23",
    "焼きそばをください。": "sv7-beach-24",
    "ビーチパラソルはどこで借りられますか。": "sv7-beach-25",
    "レジャーシートを広げてもいいですか。": "sv7-beach-26",
    "ここでバーベキューをしてもいいですか。": "sv7-beach-27",
    "花火をしてもいい場所ですか。": "sv7-beach-28",
    "ゴミはどこに捨てればいいですか。": "sv7-beach-29",
    "貝殻を拾ってもいいですか。": "sv7-beach-30",
    "砂浜で釣りをしてもいいですか。": "sv7-beach-31",
    "近くにトイレはありますか。": "sv7-beach-32",
    "シャワーの料金はいくらですか。": "sv7-beach-33",
    "こういう時はどうすればいいですか。": "sv7-beach-34",
    "ここは潮干狩りができますか。": "sv7-beach-35",
    "潮の時間を教えてください。": "sv7-beach-36",
    "今日の波の予報はどうですか。": "sv7-beach-37",
    "子どもが流されました。": "sv7-beach-38",
    "救急箱はどこにありますか。": "sv7-beach-39",
    "日焼けしすぎました。": "sv7-beach-40",
    "少し気分が悪くなりました。": "sv7-beach-41",
    "飲み物を買える場所はありますか。": "sv7-beach-42",
    "この辺に売店はありますか。": "sv7-beach-43",
    "砂浜までどう行けばいいですか。": "sv7-beach-44",
    "この道は砂浜に続いていますか。": "sv7-beach-45",
    "海が見える場所はどこですか。": "sv7-beach-46",
    "私たちの写真を撮っていただけますか。": "sv7-beach-47",
    "この辺で撮影しても大丈夫ですか。": "sv7-beach-48",
    "ボードを借りたいのですが。": "sv7-beach-49",
    "サーフィンのレッスンはありますか。": "sv7-beach-50",
    "この辺でサーフィンができますか。": "sv7-beach-51",
    "ウェットスーツのサイズはありますか。": "sv7-beach-52",
    "浮き輪を返したいのですが。": "sv7-beach-53",
    "岩場まではどう行きますか。": "sv7-beach-54",
    "ここは足元が危ないですよ。": "sv7-beach-55",
    "潮が満ちてきました。": "sv7-beach-56",
    "奥の方へは行かないほうがいいです。": "sv7-beach-57",
    "この辺は深いですか。": "sv7-beach-58",
    "海の水は冷たいですか。": "sv7-beach-59",
    "今日は水が濁っていますか。": "sv7-beach-60",
    "足に海藻が巻きつきました。": "sv7-beach-61",
    "日陰で休みましょうか。": "sv7-beach-62",
    "水を持ってきましたか。": "sv7-beach-63",
    "ビーチサンダルはどこで買えますか。": "sv7-beach-64",
    "この辺で一番きれいな海はどこですか。": "sv7-beach-65",
    "海沿いの道は歩けますか。": "sv7-beach-66",
    "夜の海は危ないですか。": "sv7-beach-67",
    "ライフセーバーに相談してもいいですか。": "sv7-beach-68",
    "この近くで海の事故がありましたか。": "sv7-beach-69",
    "崖の近くに行かないでください。": "sv7-beach-70",
    "海の水を飲んでしまいました。": "sv7-beach-71",
    "塩を流したいです。": "sv7-beach-72",
    "この先に足洗い場はありますか。": "sv7-beach-73",
    "タオルを忘れてしまいました。": "sv7-beach-74",
    "日焼け止めを塗り直しましょう。": "sv7-beach-75",
    "子ども用の浮き輪はありますか。": "sv7-beach-76",
    "ここはバーベキュー禁止ですか。": "sv7-beach-77",
    "花火は何時までできますか。": "sv7-beach-78",
    "ゴミ袋をもらえますか。": "sv7-beach-79",
    "この近くに宿泊施設はありますか。": "sv7-beach-80",
    "海の家は何時まで開いていますか。": "sv7-beach-81",
    "シャワーは何時まで使えますか。": "sv7-beach-82",
    "海水浴場の入り口はどこですか。": "sv7-beach-83",
    "この先に駐車場はありますか。": "sv7-beach-84",
    "駐車場は何時までですか。": "sv7-beach-85",
    "波打ち際は滑りやすいですか。": "sv7-beach-86",
    "ここで休んでもいいですか。": "sv7-beach-87",
    "日傘をさしてもいいですか。": "sv7-beach-88",
    "お腹が痛くなりました。": "sv7-beach-89",
    "この辺でレストランはどこですか。": "sv7-beach-90",
    "この魚は何ですか。": "sv7-beach-91",
    "貝殻を見せたいのですが。": "sv7-beach-92",
    "海の生き物に触ってもいいですか。": "sv7-beach-93",
    "ここで泳ぐときは靴を履いたほうがいいですか。": "sv7-beach-94",
    "海の水が引きましたね。": "sv7-beach-95",
    "津波の避難場所はどこですか。": "sv7-beach-96",
    "地震がありましたね。": "sv7-beach-97",
    "海の近くで注意すべきことは何ですか。": "sv7-beach-98",
    "この辺で写真映えする場所はどこですか。": "sv7-beach-99",
    "海の家で着替えられますか。": "sv7-beach-100",
    "玄関の前に置いてもらえますか。": "sv7-takeout-06",
    "置き場所の指定はできますか。": "sv7-takeout-07",
    "呼び鈴は鳴らさないでください。": "sv7-takeout-08",
    "宅配ボックスに入れてもらえますか。": "sv7-takeout-09",
    "現金で払えますか。": "sv7-takeout-10",
    "カード決済はできますか。": "sv7-takeout-11",
    "領収書を発行してもらえますか。": "sv7-takeout-12",
    "お箸とスプーンを付けてください。": "sv7-takeout-13",
    "袋は付けなくて大丈夫です。": "sv7-takeout-14",
    "取り皿を多めに入れてください。": "sv7-takeout-15",
    "アレルギーがあるので注意してください。": "sv7-takeout-16",
    "ピーナッツのアレルギーを持っています。": "sv7-takeout-17",
    "辛さは普通でお願いします。": "sv7-takeout-18",
    "辛さを抜いてもらえますか。": "sv7-takeout-19",
    "ネギを抜いてください。": "sv7-takeout-20",
    "半分に分けてもらえますか。": "sv7-takeout-21",
    "取り分ける容器はありますか。": "sv7-takeout-22",
    "飲み物も一緒に頼めますか。": "sv7-takeout-23",
    "最低注文金額はいくらですか。": "sv7-takeout-24",
    "初回クーポンは使えますか。": "sv7-takeout-25",
    "クーポンコードを入力しましたが、使えません。": "sv7-takeout-26",
    "割引は適用されていますか。": "sv7-takeout-27",
    "合計はいくらになりますか。": "sv7-takeout-28",
    "支払いは事前ですか、後払いですか。": "sv7-takeout-29",
    "コンビニで受け取りたいのですが。": "sv7-takeout-30",
    "店頭で受け取ることはできますか。": "sv7-takeout-31",
    "何時までに取りに行けばいいですか。": "sv7-takeout-32",
    "今から取りに行きます。": "sv7-takeout-33",
    "受け取りの名前を教えてください。": "sv7-takeout-34",
    "注文番号はどこに書いてありますか。": "sv7-takeout-35",
    "注文を間違えてしまいました。": "sv7-takeout-36",
    "さっきの注文をキャンセルできますか。": "sv7-takeout-37",
    "キャンセルはできますか。": "sv7-takeout-38",
    "まだ届かないのですが。": "sv7-takeout-39",
    "配達が遅れていると聞きました。": "sv7-takeout-40",
    "配達員はどこにいますか。": "sv7-takeout-41",
    "ドライバーに連絡できますか。": "sv7-takeout-42",
    "インターホンが鳴りませんでした。": "sv7-takeout-43",
    "置き配の写真が違う場所です。": "sv7-takeout-44",
    "届いた商品が違います。": "sv7-takeout-45",
    "品物が足りません。": "sv7-takeout-46",
    "注文した数と違います。": "sv7-takeout-47",
    "商品がこぼれていました。": "sv7-takeout-48",
    "中身が壊れていました。": "sv7-takeout-49",
    "冷めていました。": "sv7-takeout-50",
    "袋が破れていました。": "sv7-takeout-51",
    "代金を返してもらえますか。": "sv7-takeout-52",
    "返金の手続きを教えてください。": "sv7-takeout-53",
    "交換してもらえますか。": "sv7-takeout-54",
    "再配達をお願いできますか。": "sv7-takeout-55",
    "再配達は追加料金がかかりますか。": "sv7-takeout-56",
    "明日の夜に届けてもらえますか。": "sv7-takeout-57",
    "届く時間帯は選べますか。": "sv7-takeout-58",
    "午後七時ごろに届けてもらえますか。": "sv7-takeout-59",
    "注文を追加したいのですが。": "sv7-takeout-60",
    "注文内容を確認したいのですが。": "sv7-takeout-61",
    "ベジタリアンの料理はできますか。": "sv7-takeout-62",
    "ハラル対応の料理はありますか。": "sv7-takeout-63",
    "子ども用の容器はありますか。": "sv7-takeout-64",
    "プラスチックを減らしてもらえますか。": "sv7-takeout-65",
    "お箸だけください。": "sv7-takeout-66",
    "胃が弱いので脂っこくないものを。": "sv7-takeout-67",
    "名前を間違えられました。": "sv7-takeout-68",
    "ピンポンの音が聞こえませんでした。": "sv7-takeout-69",
    "アプリの住所が古いままです。": "sv7-takeout-70",
    "電話番号を変更したいです。": "sv7-takeout-71",
    "注文を今日ではなく明日にしたいです。": "sv7-takeout-72",
    "注文の締め切りは何時ですか。": "sv7-takeout-73",
    "注文は何時までですか。": "sv7-takeout-74",
    "今日はお休みですか。": "sv7-takeout-75",
    "営業していますか。": "sv7-takeout-76",
    "出前は何時からですか。": "sv7-takeout-77",
    "配達できる地域ですか。": "sv7-takeout-78",
    "この住所は配達範囲ですか。": "sv7-takeout-79",
    "取りに行くので時間をください。": "sv7-takeout-80",
    "店の前に着きました。": "sv7-takeout-81",
    "カウンターで名前を言えばいいですか。": "sv7-takeout-82",
    "テイクアウト用の袋は有料ですか。": "sv7-takeout-83",
    "保冷剤を入れてもらえますか。": "sv7-takeout-84",
    "温かいものと冷たいものを分けてもらえますか。": "sv7-takeout-85",
    "こぼれないように固定してください。": "sv7-takeout-86",
    "あと何分ほどかかりますか。": "sv7-takeout-87",
    "追加料金はありますか。": "sv7-takeout-88",
    "料理は温かいですか。": "sv7-takeout-89",
    "これ一番人気の料理ですか。": "sv7-takeout-90",
    "おすすめの料理は何ですか。": "sv7-takeout-91",
    "料理の写真はありますか。": "sv7-takeout-92",
    "アレルギー対応のメニューはありますか。": "sv7-takeout-93",
    "何分で用意できますか。": "sv7-takeout-94",
    "配達員の名前を教えてください。": "sv7-takeout-95",
    "注文を受け付けてもらえましたか。": "sv7-takeout-96",
    "メニューを読み上げてください。": "sv7-takeout-97",
    "大盛りはできますか。": "sv7-takeout-98",
    "取り分け用の箸をください。": "sv7-takeout-99",
    "ビニール袋はご遠慮ください。": "sv7-takeout-100",
    "シャワーのお湯が出ません。": "sv7-homefix-06",
    "給湯器の調子が悪いです。": "sv7-homefix-07",
    "エアコンが冷えません。": "sv7-homefix-08",
    "エアコンから変な音がします。": "sv7-homefix-09",
    "エアコンのリモコンが効きません。": "sv7-homefix-10",
    "急にブレーカーが落ちてしまいました。": "sv7-homefix-11",
    "電気が突然消えました。": "sv7-homefix-12",
    "部屋の照明が点きません。": "sv7-homefix-13",
    "電球を交換したいのですが。": "sv7-homefix-14",
    "天井の電気がチカチカします。": "sv7-homefix-15",
    "コンセントが使えません。": "sv7-homefix-16",
    "コンセントが熱くなっています。": "sv7-homefix-17",
    "ガスの臭いがします。": "sv7-homefix-18",
    "ガスの火がつきません。": "sv7-homefix-19",
    "鍵がどこにあるかわかりません。": "sv7-homefix-20",
    "鍵をなくしてしまいました。": "sv7-homefix-21",
    "ドアの鍵が回りません。": "sv7-homefix-22",
    "玄関の鍵が壊れました。": "sv7-homefix-23",
    "窓が閉まりません。": "sv7-homefix-24",
    "サッシの鍵が壊れています。": "sv7-homefix-25",
    "網戸が外れました。": "sv7-homefix-26",
    "障子が破れました。": "sv7-homefix-27",
    "ふすまが動きません。": "sv7-homefix-28",
    "床が抜けそうで怖いです。": "sv7-homefix-29",
    "壁のひびが大きくなってきました。": "sv7-homefix-30",
    "天井から水が落ちてきます。": "sv7-homefix-31",
    "上の階からの水漏れのようです。": "sv7-homefix-32",
    "雨漏りがしています。": "sv7-homefix-33",
    "ベランダに水がたまっています。": "sv7-homefix-34",
    "ベランダの排水口が詰まっています。": "sv7-homefix-35",
    "室外機から水が漏れています。": "sv7-homefix-36",
    "ドアが閉まりません。": "sv7-homefix-37",
    "ドアのきしむ音がします。": "sv7-homefix-38",
    "換気扇から音がします。": "sv7-homefix-39",
    "キッチンの換気扇が回りません。": "sv7-homefix-40",
    "トイレの水が止まりません。": "sv7-homefix-41",
    "トイレから水漏れしています。": "sv7-homefix-42",
    "水道の元栓はどこですか。": "sv7-homefix-43",
    "水道代が急に上がりました。": "sv7-homefix-44",
    "お湯の温度が安定しません。": "sv7-homefix-45",
    "冷蔵庫の調子が悪いです。": "sv7-homefix-46",
    "洗濯機から水が漏れています。": "sv7-homefix-47",
    "電子レンジが動きません。": "sv7-homefix-48",
    "テレビの画面が真っ暗です。": "sv7-homefix-49",
    "インターネットがつながりません。": "sv7-homefix-50",
    "Wi-Fiの電波が弱いです。": "sv7-homefix-51",
    "鍵屋を呼ぶにはどうすればいいですか。": "sv7-homefix-52",
    "管理会社の電話番号を教えてください。": "sv7-homefix-53",
    "修繕費はかかりますか。": "sv7-homefix-54",
    "修理にどのくらいかかりますか。": "sv7-homefix-55",
    "見積もりをお願いできますか。": "sv7-homefix-56",
    "出張費はかかりますか。": "sv7-homefix-57",
    "修理の保証はどのくらいつきますか。": "sv7-homefix-58",
    "その修理は保証対象ですか。": "sv7-homefix-59",
    "アフターサービスはありますか。": "sv7-homefix-60",
    "日曜日でも来てもらえますか。": "sv7-homefix-61",
    "夜でも修理してもらえますか。": "sv7-homefix-62",
    "今すぐ来てもらえますか。": "sv7-homefix-63",
    "エアコンの取り付けをお願いしたいのですが。": "sv7-homefix-64",
    "エアコンの分解掃除を頼めますか。": "sv7-homefix-65",
    "エアコンのガスが抜けていますか。": "sv7-homefix-66",
    "室外機の周りに物がないか見てください。": "sv7-homefix-67",
    "修理の前に電源を切ってください。": "sv7-homefix-68",
    "電気工事は資格がないとできませんか。": "sv7-homefix-69",
    "水漏れの元栓を閉めました。": "sv7-homefix-70",
    "修理の人に状況を説明したいのですが。": "sv7-homefix-71",
    "いつから水漏れしていますかと聞かれました。": "sv7-homefix-72",
    "写真に撮って送ってもいいですか。": "sv7-homefix-73",
    "動画を撮って送ったほうがいいですか。": "sv7-homefix-74",
    "今の状態を確認してもらえますか。": "sv7-homefix-75",
    "修理が終わったら連絡してください。": "sv7-homefix-76",
    "前回直した所がまた壊れました。": "sv7-homefix-77",
    "別の業者に見てもらうことはできますか。": "sv7-homefix-78",
    "大家さんに連絡してもらえますか。": "sv7-homefix-79",
    "大家さんには私から話します。": "sv7-homefix-80",
    "今の家に引っ越してきました。": "sv7-homefix-81",
    "ポンプが動きません。": "sv7-homefix-82",
    "排水溝が詰まっています。": "sv7-homefix-83",
    "排水が悪いです。": "sv7-homefix-84",
    "下水の臭いがします。": "sv7-homefix-85",
    "ガスの元栓を閉めてください。": "sv7-homefix-86",
    "電気代が高すぎます。": "sv7-homefix-87",
    "エアコンの設定温度を下げました。": "sv7-homefix-88",
    "窓を開けると涼しいです。": "sv7-homefix-89",
    "修理はキャンセルしたほうがいいですか。": "sv7-homefix-90",
    "今日来てもらうことはできますか。": "sv7-homefix-91",
    "何時ごろ来てもらえますか。": "sv7-homefix-92",
    "家にいるので来てください。": "sv7-homefix-93",
    "修理の人に場所を伝えたいです。": "sv7-homefix-94",
    "エアコンから水がたれています。": "sv7-homefix-95",
    "電気のコードが焦げています。": "sv7-homefix-96",
    "蛍光灯が切れました。": "sv7-homefix-97",
    "給湯器のエラーコードが出ています。": "sv7-homefix-98",
    "水道屋さんを紹介してもらえますか。": "sv7-homefix-99",
    "修理代はどれくらいかかりますか。": "sv7-homefix-100",
    "今お話ししてもよろしいでしょうか。": "sv7-office-06",
    "担当の方はいらっしゃいますか。": "sv7-office-07",
    "山田様はいらっしゃいますか。": "sv7-office-08",
    "恐れ入りますが、山田様にお取次ぎをお願いできますか。": "sv7-office-09",
    "お名前を頂戴してもよろしいですか。": "sv7-office-10",
    "会社名とお名前をお願いします。": "sv7-office-11",
    "ご用件をお伺いできますか。": "sv7-office-12",
    "ただいま会議中のようです。": "sv7-office-13",
    "只今席を外しております。": "sv7-office-14",
    "戻りましたらこちらからお電話いたします。": "sv7-office-15",
    "折り返しご連絡をいただけますか。": "sv7-office-16",
    "伝言をお願いできますか。": "sv7-office-17",
    "お伝えいただくことはできますか。": "sv7-office-18",
    "何かご伝言はございますか。": "sv7-office-19",
    "お電話いただきありがとうございます。": "sv7-office-20",
    "しばらくお待ちいただけますか。": "sv7-office-21",
    "そのままお待ちいただけますか。": "sv7-office-22",
    "大変お待たせいたしました。": "sv7-office-23",
    "担当者と代わりますので少々お待ちください。": "sv7-office-24",
    "お電話を切らせていただきます。": "sv7-office-25",
    "それでは失礼いたします。": "sv7-office-26",
    "ご確認のほど、何卒よろしくお願い申し上げます。": "sv7-office-27",
    "お手数をおかけしますが、よろしくお願いいたします。": "sv7-office-28",
    "資料をお送りいたします。": "sv7-office-29",
    "メールでお送りしてもよろしいでしょうか。": "sv7-office-30",
    "ファックスで送ることはできますか。": "sv7-office-31",
    "ご住所を確認させていただけますか。": "sv7-office-32",
    "お名前の漢字を教えていただけますか。": "sv7-office-33",
    "電話番号をお願いできますか。": "sv7-office-34",
    "今週は難しそうです。": "sv7-office-35",
    "来週でしたら大丈夫です。": "sv7-office-36",
    "明日の午後はいかがでしょうか。": "sv7-office-37",
    "ご都合のよろしい日を教えていただけますか。": "sv7-office-38",
    "日程を調整させていただきます。": "sv7-office-39",
    "この件は私が担当いたします。": "sv7-office-40",
    "担当が変更になりました。": "sv7-office-41",
    "新しい担当の田中と申します。": "sv7-office-42",
    "引き継ぎの件でご連絡いたしました。": "sv7-office-43",
    "先日の件でお電話いたしました。": "sv7-office-44",
    "ご挨拶に伺いたいのですが。": "sv7-office-45",
    "訪問させていただいてもよろしいでしょうか。": "sv7-office-46",
    "何時頃に伺えばよろしいでしょうか。": "sv7-office-47",
    "受付で何と伝えればよろしいですか。": "sv7-office-48",
    "名刺をいただけますか。": "sv7-office-49",
    "恐れ入りますが、名刺を拝見できますか。": "sv7-office-50",
    "申し訳ございませんが、席を外しております。": "sv7-office-51",
    "お急ぎのご用件でしょうか。": "sv7-office-52",
    "確認いたしますので少々お待ちください。": "sv7-office-53",
    "今のところ予定通りです。": "sv7-office-54",
    "予定より少し遅れています。": "sv7-office-55",
    "間に合いそうです。": "sv7-office-56",
    "もう少しお時間をいただけますか。": "sv7-office-57",
    "期限を延ばしていただけますか。": "sv7-office-58",
    "ご相談させていただきたいことがあります。": "sv7-office-59",
    "ご報告がございます。": "sv7-office-60",
    "ご連絡いただきありがとうございます。": "sv7-office-61",
    "早速のご返答ありがとうございます。": "sv7-office-62",
    "承りました。": "sv7-office-63",
    "かしこまりました、早速手配いたします。": "sv7-office-64",
    "内容を確認して改めてご連絡いたします。": "sv7-office-65",
    "明日までにお返事いたします。": "sv7-office-66",
    "念のため確認させてください。": "sv7-office-67",
    "この点は確認が必要です。": "sv7-office-68",
    "社内で相談してからご連絡いたします。": "sv7-office-69",
    "もう一度お電話いただけますか。": "sv7-office-70",
    "電波が悪いようですが。": "sv7-office-71",
    "恐れ入りますが、もう一度おっしゃっていただけますか。": "sv7-office-72",
    "少しお声が遠いようです。": "sv7-office-73",
    "お名前をフルネームでお願いします。": "sv7-office-74",
    "メールアドレスを確認させてください。": "sv7-office-75",
    "資料は事前に送っていただけますか。": "sv7-office-76",
    "当日は何時からでございますか。": "sv7-office-77",
    "会議室の場所を教えていただけますか。": "sv7-office-78",
    "遠いところありがとうございます。": "sv7-office-79",
    "こちらにお掛けください。": "sv7-office-80",
    "お掛けになってお待ちください。": "sv7-office-81",
    "お茶をお持ちいたします。": "sv7-office-82",
    "本日はお忙しい中お時間をいただきありがとうございます。": "sv7-office-83",
    "それでは打ち合わせを始めましょう。": "sv7-office-84",
    "ご質問はございますでしょうか。": "sv7-office-85",
    "ご不明な点はございますか。": "sv7-office-86",
    "以上でございます。": "sv7-office-87",
    "変わらぬご愛顧をお願いいたします。": "sv7-office-88",
    "併せてご確認ください。": "sv7-office-89",
    "添付資料をご確認ください。": "sv7-office-90",
    "恐れ入りますが、ご返信をお願いいたします。": "sv7-office-91",
    "期限は今週末となっております。": "sv7-office-92",
    "ご検収のほどお願いいたします。": "sv7-office-93",
    "請求書をお送りいたしました。": "sv7-office-94",
    "お振込みの確認ができました。": "sv7-office-95",
    "領収書を発行いたします。": "sv7-office-96",
    "改めてご連絡させていただきます。": "sv7-office-97",
    "今後とも末永くよろしくお願い申し上げます。": "sv7-office-98",
    "ご無沙汰しております。": "sv7-office-99",
    "おかげさまで何とかやっております。": "sv7-office-100",
    "リードを持っていますか。": "sv7-pets-06",
    "抱っこしてもいいですか。": "sv7-pets-07",
    "おとなしい犬ですね。": "sv7-pets-08",
    "本当にかわいいですね。": "sv7-pets-09",
    "何歳ですか。": "sv7-pets-10",
    "犬種は何ですか。": "sv7-pets-11",
    "散歩は一日に何回ですか。": "sv7-pets-12",
    "トイレはどこでさせればいいですか。": "sv7-pets-13",
    "ここでうんちを拾ってもらえますか。": "sv7-pets-14",
    "リードを短く持っていただけますか。": "sv7-pets-15",
    "うちの犬は怖がりです。": "sv7-pets-16",
    "この犬は人見知りです。": "sv7-pets-17",
    "この犬は子どもが苦手です。": "sv7-pets-18",
    "噛むことがあるので気をつけてください。": "sv7-pets-19",
    "犬が吠えています。": "sv7-pets-20",
    "吠えないようにしてもらえますか。": "sv7-pets-21",
    "大型犬なので気をつけてください。": "sv7-pets-22",
    "ドッグランはどこにありますか。": "sv7-pets-23",
    "ドッグランは利用できますか。": "sv7-pets-24",
    "ワクチン証明書を見せればいいですか。": "sv7-pets-25",
    "登録は必要ですか。": "sv7-pets-26",
    "何か持ち物は必要ですか。": "sv7-pets-27",
    "水飲み場はありますか。": "sv7-pets-28",
    "ペットホテルは予約が必要ですか。": "sv7-pets-29",
    "何日まで預かってもらえますか。": "sv7-pets-30",
    "ワクチンは必須ですか。": "sv7-pets-31",
    "狂犬病の証明書を持ってきました。": "sv7-pets-32",
    "一日の料金はいくらですか。": "sv7-pets-33",
    "犬の散歩もお願いできますか。": "sv7-pets-34",
    "うちの猫はおとなしいです。": "sv7-pets-35",
    "猫はケージに入れています。": "sv7-pets-36",
    "ケージから出さないほうがいいですか。": "sv7-pets-37",
    "待合室で待っていてもいいですか。": "sv7-pets-38",
    "犬と猫の待合室は分かれていますか。": "sv7-pets-39",
    "診察の予約は必要ですか。": "sv7-pets-40",
    "予約なしでも受けてもらえますか。": "sv7-pets-41",
    "初めての受診です。": "sv7-pets-42",
    "うちの犬が調子悪いです。": "sv7-pets-43",
    "食欲がありません。": "sv7-pets-44",
    "水をよく飲みます。": "sv7-pets-45",
    "吐いてしまいました。": "sv7-pets-46",
    "何回も吐いています。": "sv7-pets-47",
    "排便がありません。": "sv7-pets-48",
    "軟便が続いています。": "sv7-pets-49",
    "血が混ざっていました。": "sv7-pets-50",
    "元気がありません。": "sv7-pets-51",
    "ぐったりしています。": "sv7-pets-52",
    "震えています。": "sv7-pets-53",
    "足を引きずっています。": "sv7-pets-54",
    "びっこをひいています。": "sv7-pets-55",
    "傷口を舐めています。": "sv7-pets-56",
    "しこりがあります。": "sv7-pets-57",
    "皮膚をかゆがっています。": "sv7-pets-58",
    "かゆみがひどいようです。": "sv7-pets-59",
    "食欲が急に落ちました。": "sv7-pets-60",
    "体重が減りました。": "sv7-pets-61",
    "咳をしています。": "sv7-pets-62",
    "呼吸が速いです。": "sv7-pets-63",
    "熱があるようですが。": "sv7-pets-64",
    "目やにが増えました。": "sv7-pets-65",
    "日本語が少しだけ話せます。よろしくお願いします。": "pt-1153-ex1",
    "店は向かいのビルです。この道を渡ってください。": "pt-1953-ex1",
    "じゃ、よろしく。": "pt-1347-ex1",
    "すみません、通訳してもらえますか。": "pt-1154-ex1",
    "教えていただくために来ていただいて、わざわざありがとうございます。": "pt-1954-ex1",
    "たのむよ、本当に。": "pt-1348-ex1",
    "翻訳アプリを使ってもいいですか。少し待ってください。": "pt-1155-ex1",
    "初めて来た町です。親切にありがとうございます。": "pt-1955-ex1",
    "これ、お願いね。": "pt-1349-ex1",
    "この言葉は初めて聞きました。意味を教えてください。": "pt-1156-ex1",
    "時間がないので、タクシーで行きます。": "pt-1956-ex1",
    "では、お願いします。": "pt-1350-ex1",
    "お別れの挨拶をさせてください。今日はありがとうございました。": "pt-1157-ex1",
    "どうやって行きますか。電車で行きます。": "pt-1957-ex1",
    "実はお願いしたいことがあります。": "pt-1351-ex1",
    "またいつかお会いしましょう。元気でね。": "pt-1158-ex1",
    "近いので歩いて行きます。": "pt-1958-ex1",
    "すみません、手を貸していただけますか。": "pt-1352-ex1",
    "ようこそ。ここが私たちの家です。": "pt-1159-ex1",
    "駅から近いですか。バスで行きます。": "pt-1959-ex1",
    "このペン、少しお借りできますか。": "pt-1353-ex1",
    "ようこそいらっしゃいました。お待ちしておりました。": "pt-1160-ex1",
    "新宿まで乗ってください。": "pt-1960-ex1",
    "お時間を少しください。すぐ終わります。": "pt-1354-ex1",
    "お待ちしておりました。こちらへどうぞ。": "pt-1161-ex1",
    "新宿で乗り換えてください、あと5分です。": "pt-1961-ex1",
    "すみません、お先に失礼できますか。": "pt-1355-ex1",
    "本日はお会いできて幸いです。": "pt-1162-ex1",
    "すみません、駅までの道を教えていただけますか。": "pt-1962-ex1",
    "体調が悪いので、先に帰ってもかまいませんか。": "pt-1356-ex1",
    "はじめまして、リンです。日本語を勉強しています。": "pt-1163-ex1",
    "この場所へはどう行きますか。地図にあります。": "pt-1963-ex1",
    "電話がかかってきました。席を外してもいいでしょうか。": "pt-1357-ex1",
    "はじめまして、お名前は何ですか。私はリンです。": "pt-1164-ex1",
    "聞き取りました。地図で確認してもいいですか。": "pt-1964-ex1",
    "すみません、少し中座させていただけますか。": "pt-1358-ex1",
    "はじめまして。お名前を伺ってもいいですか。": "pt-1165-ex1",
    "この地図で合っていますか。古いかもしれません。": "pt-1965-ex1",
    "すみません、電話に出てもよろしいですか。": "pt-1359-ex1",
    "ご紹介します。こちらは友達のケンです。": "pt-1166-ex1",
    "ここから徒歩で何分ほどですか。": "pt-1966-ex1",
    "暑いので窓を開けてもらえますか。": "pt-1360-ex1",
    "山田さんをご紹介します。": "pt-1167-ex1",
    "電車がないのですが、車で行ったほうがいいですか。": "pt-1967-ex1",
    "確認中です。もう少し待ってもらえますか。": "pt-1361-ex1",
    "お久しぶりですね。お元気でしたか。": "pt-1168-ex1",
    "近いですか。歩いて行ける距離ですか。": "pt-1968-ex1",
    "この荷物、少し手伝ってもらえますか。": "pt-1362-ex1",
    "お久しぶりです。お変わりないようで安心しました。": "pt-1169-ex1",
    "最初の道ですね。ここからまっすぐ行けば着きますか。": "pt-1969-ex1",
    "席を見ていてもらえますか。": "pt-1363-ex1",
    "先月ぶりですね。またお会いできて嬉しいです。": "pt-1170-ex1",
    "この道の先に交差点はありますか。右に曲がりたいです。": "pt-1970-ex1",
    "すみません、写真を撮ってもらえますか。": "pt-1364-ex1",
    "先日はありがとうございました。とても楽しかったです。": "pt-1171-ex1",
    "あのビルの角です。その角を左に曲がってください。": "pt-1971-ex1",
    "すみません、ペンを借りてもいいですか。": "pt-1365-ex1",
    "先日お会いした者です。リンと申します。": "pt-1172-ex1",
    "郵便局は反対側です。その角を右に行ってください。": "pt-1972-ex1",
    "すぐに答えられません。もう少し考えてもいいですか。": "pt-1366-ex1",
    "いつもありがとうございます。助かっています。": "pt-1173-ex1",
    "この先の信号を右です。すぐ見えますよ。": "pt-1973-ex1",
    "お水をください。いえ、お茶に変えていただけますか。": "pt-1367-ex1",
    "お疲れさま、お帰りですか。今日は遅かったですね。": "pt-1174-ex1",
    "次の信号は渡りますか。いいえ、二つ目の信号を左です。": "pt-1974-ex1",
    "サイズを交換していただけますか。": "pt-1368-ex1",
    "出かけるんですか。いい天気ですね。": "pt-1175-ex1",
    "どれくらい先ですか。三つ目の角を曲がってください。": "pt-1975-ex1",
    "貸した本を返していただけますか。": "pt-1369-ex1",
    "お出かけですか。気をつけて。": "pt-1176-ex1",
    "あのビルの一階にあります。": "pt-1976-ex1",
    "住所を送っていただけますか。": "pt-1370-ex1",
    "こんにちは。どちらまでですか。": "pt-1177-ex1",
    "その信号の手前にあります。": "pt-1977-ex1",
    "この言葉の意味を教えてくださいませんか。": "pt-1371-ex1",
    "近くに寄るところがあります。また今度。": "pt-1178-ex1",
    "この廊下の奥にあります。": "pt-1978-ex1",
    "使い方をお教えいただけますか。": "pt-1372-ex1",
    "お仕事帰りですか。お疲れさまです。": "pt-1179-ex1",
    "その店はどこですか。階段を上がったところです。": "pt-1979-ex1",
    "コツをご教授いただけますと幸いです。": "pt-1373-ex1",
    "お昼休みですか。ご飯はもう食べましたか。": "pt-1180-ex1",
    "駅から近いですか。改札を出てすぐです。": "pt-1980-ex1",
    "この文章、一度見ていただけますか。": "pt-1374-ex1",
    "お疲れさまです。ご飯は食べましたか。": "pt-1181-ex1",
    "南口は遠いですか。この改札が近いです。": "pt-1981-ex1",
    "メールのチェックしていただけますか。": "pt-1375-ex1",
    "これから帰ります。お疲れさまでした。": "pt-1182-ex1",
    "北口を出たところです。": "pt-1982-ex1",
    "この日本語、添削していただけますか。": "pt-1376-ex1",
    "おはようございます。週末はどうでしたか。": "pt-1183-ex1",
    "雨が降っています。地下街を通ってください。": "pt-1983-ex1",
    "この単語が難しいです。発音を直していただけますか。": "pt-1377-ex1",
    "お久しぶりです。いい週末でしたか。": "pt-1184-ex1",
    "上へ行きます。このエスカレーターに乗ってください。": "pt-1984-ex1",
    "この文、ゆっくり読んでいただけますか。": "pt-1378-ex1",
    "おはようございます。ゆっくり休めましたか。": "pt-1185-ex1",
    "バスのりばはどこですか。": "pt-1985-ex1",
    "すみません、もう一度言ってくださいませんか。": "pt-1379-ex1",
    "おはようございます。今週もよろしくお願いします。": "pt-1186-ex1",
    "このバスに乗ります。このバスのりばはどこですか。": "pt-1986-ex1",
    "聞こえにくいです。もう少し大きな声でお願いできますか。": "pt-1380-ex1",
    "お先に帰りますね。お疲れさまでした。": "pt-1187-ex1",
    "空港まで乗りたいです。このバスは空港に行きますか。": "pt-1987-ex1",
    "図書館なので、もう少し小さな声でお願いできますか。": "pt-1381-ex1",
    "雨が降っています。気をつけてお帰りください。": "pt-1188-ex1",
    "空港に行きたいです。空港行きのバスはどこで乗れますか。": "pt-1988-ex1",
    "この荷物、ここに置いてもいいですか。": "pt-1382-ex1",
    "来週も来ます。またすぐ会いますね。": "pt-1189-ex1",
    "新宿までここから何駅ですか。": "pt-1989-ex1",
    "友達が来るまで、ここで待ってもいいですか。": "pt-1383-ex1",
    "それでは失礼します。ありがとうございました。": "pt-1190-ex1",
    "この電車で東京に行けますか。東京まで何駅ですか。": "pt-1990-ex1",
    "先に帰りますね。お疲れさまでした。": "pt-1384-ex1",
    "今日はありがとうございました。お話しできてよかったです。": "pt-1191-ex1",
    "この電車は遠くまで行きますか。この先、乗り換えが必要ですか。": "pt-1991-ex1",
    "用事ができたので、お先に帰らせていただきます。": "pt-1385-ex1",
    "会えて嬉しかったです。また誘ってください。": "pt-1192-ex1",
    "乗り換えが必要ですね。乗り換えの駅はどこですか。": "pt-1992-ex1",
    "お気になさらずに。私でよければやります。": "pt-1386-ex1",
    "今日は楽しかったです。またメッセージしますね。": "pt-1193-ex1",
    "この電車はどちら行きですか。": "pt-1993-ex1",
    "その仕事、引き受けてもいいですよ。": "pt-1387-ex1",
    "データを送りました。返信ありがとう、助かりました。": "pt-1194-ex1",
    "どっちの電車に乗ればいいですか。この電車は快速ですか、各駅ですか。": "pt-1994-ex1",
    "その件、私がやっておきます。": "pt-1388-ex1",
    "お願いしたメールに返事が来ました。早速の返信ありがとうございます。": "pt-1195-ex1",
    "この電車の次は何駅ですか。": "pt-1995-ex1",
    "それ、私がやりますよ。": "pt-1389-ex1",
    "ご返信ありがとうございます。確認いたします。": "pt-1196-ex1",
    "この駅で降ります。ありがとうございました。": "pt-1996-ex1",
    "難しいですが、やってみます。": "pt-1390-ex1",
    "今度の金曜日、お待ちしていますね。": "pt-1197-ex1",
    "着いたら教えてください、降りる駅を。": "pt-1997-ex1",
    "この調査に協力してくださいませんか。": "pt-1391-ex1",
    "外は雨ですよ。気をつけて行ってらっしゃい。": "pt-1198-ex1",
    "この電車で合っていますね。このホームで合っていますか。": "pt-1998-ex1",
    "アンケートにご協力いただけますか。": "pt-1392-ex1",
    "また近いうちに会いましょう。連絡するね。": "pt-1199-ex1",
    "すみません、切符がありません。": "pt-1999-ex1",
    "こちらに署名をお願いできますか。": "pt-1393-ex1",
    "またお会いできるのを楽しみにしています。それでは。": "pt-1200-ex1",
    "すみません、この近くにトイレはありますか。": "pt-2000-ex1",
    "こちらに押印をお願いできますか。": "pt-1394-ex1",
    "すみません、メニューをください。": "pt-1401-ex1",
    "今空いていますか。少し話したいです。": "pt-2401-ex1",
    "この用紙にご記入いただけますか。": "pt-1395-ex1",
    "何がいいか迷っています。おすすめは何ですか。": "pt-1402-ex1",
    "今日の予定は何ですか。何時まで忙しいですか。": "pt-2402-ex1",
    "恐れ入ります、お名前をお願いします。": "pt-1396-ex1",
    "初めて来ました。人気の料理は何ですか。": "pt-1403-ex1",
    "土曜日、予定はありますか。": "pt-2403-ex1",
    "配送のため、ご住所をお願いします。": "pt-1397-ex1",
    "これがいいです。これください。": "pt-1404-ex1",
    "金曜の夜、空いていますか。": "pt-2404-ex1",
    "念のため、電話番号を教えていただけますか。": "pt-1398-ex1",
    "メニューを見て決めました。これをください。": "pt-1405-ex1",
    "明日、時間ありますか。": "pt-2405-ex1",
    "資料を送りたいので、メールアドレスをいただけますか。": "pt-1399-ex1",
    "今日のおすすめを注文します。これをお願いします。": "pt-1406-ex1",
    "今、少し時間ありますか。": "pt-2406-ex1",
    "よかったら連絡先を交換しませんか。": "pt-1400-ex1",
    "隣と同じものをください。": "pt-1407-ex1",
    "来週の打ち合わせですが、いつがいいですか。": "pt-2407-ex1",
    "その件は存じています。": "pt-2601-ex1",
    "おにぎりを二つください。": "pt-1408-ex1",
    "来週いつなら大丈夫ですか。": "pt-2408-ex1",
    "山田様は存じ上げております。": "pt-2602-ex1",
    "ベジタリアン料理はできますか。": "pt-1409-ex1",
    "今週いつ空いていますか。": "pt-2409-ex1",
    "昨日、会社に伺いました。": "pt-2603-ex1",
    "肉が入っていますか。": "pt-1410-ex1",
    "来週会いましょう。都合のいい日を教えてください。": "pt-2410-ex1",
    "明日、お伺いします。": "pt-2604-ex1",
    "辛いものが苦手なので、辛くしないでください。": "pt-1411-ex1",
    "平日は忙しいです。都合のいい時間帯はありますか。": "pt-2411-ex1",
    "田中と申します。": "pt-2605-ex1",
    "子どもが食べるので、辛さは控えめにしてください。": "pt-1412-ex1",
    "来週にしましょう。何曜日がいいですか。": "pt-2412-ex1",
    "資料を拝見しました。": "pt-2606-ex1",
    "もっと辛くしてください。": "pt-1413-ex1",
    "来週は無理ですか。週末はどうですか。": "pt-2413-ex1",
    "お時間を少し拝借できますか。": "pt-2607-ex1",
    "お腹が空いています。大盛りにできますか。": "pt-1414-ex1",
    "土曜日はどう？午後なら空いてる。": "pt-2414-ex1",
    "先ほどおっしゃいました件です。": "pt-2608-ex1",
    "今日はたくさん歩いたので、大盛りでお願いします。": "pt-1415-ex1",
    "土曜日は忙しいです。日曜日はどうですか。": "pt-2415-ex1",
    "資料をご覧になりましたか。": "pt-2609-ex1",
    "あまり食べられないので、少なめにしてください。": "pt-1416-ex1",
    "明日の午後は大丈夫ですか。": "pt-2416-ex1",
    "昨日、お客様がいらっしゃいました。": "pt-2610-ex1",
    "大盛りは多いので、量は普通でお願いします。": "pt-1417-ex1",
    "午後は会議があります。午前中はどうですか。": "pt-2417-ex1",
    "昼食は召し上がりましたか。": "pt-2611-ex1",
    "ねぎを抜いてください。": "pt-1418-ex1",
    "仕事の後でどうですか。夜7時はどうですか。": "pt-2418-ex1",
    "どのようなご説明をなさいましたか。": "pt-2612-ex1",
    "ナッツアレルギーがあります。": "pt-1419-ex1",
    "明後日は無理ですが、明日はどうですか。": "pt-2419-ex1",
    "社長は今お休みになっています。": "pt-2613-ex1",
    "豚肉が食べられません。": "pt-1420-ex1",
    "明日は忙しいので、明後日はどうですか。": "pt-2420-ex1",
    "この件をご存じですか。": "pt-2614-ex1",
    "ベジタリアンです。肉は食べません。": "pt-1421-ex1",
    "今週は難しそうです。来週はどうですか。": "pt-2421-ex1",
    "ご存じないですか。ご説明します。": "pt-2615-ex1",
    "すみません、肉は食べません。豚肉もだめです。": "pt-1422-ex1",
    "再来週にしましょう。来週の月曜日はどうですか。": "pt-2422-ex1",
    "一度お会いしたいです。": "pt-2616-ex1",
    "ドレッシングは別にしてもらえますか。": "pt-1423-ex1",
    "来週がいいですが、今週は無理ですか。": "pt-2423-ex1",
    "一度お目にかかりたいです。": "pt-2617-ex1",
    "チョコレートの味でお願いします。": "pt-1424-ex1",
    "金曜日は大丈夫です。": "pt-2424-ex1",
    "本日はお目にかかれて光栄です。": "pt-2618-ex1",
    "お飲み物は温かいのと冷たいの、どちらにしますか。": "pt-1425-ex1",
    "火曜日はだめです。": "pt-2425-ex1",
    "私からお話しさせていただきます。": "pt-2619-ex1",
    "寒いので温かいのをください。": "pt-1426-ex1",
    "月曜日はちょっと…。": "pt-2426-ex1",
    "資料を使ってご説明いたします。": "pt-2620-ex1",
    "今日は暑いので、冷たいのでお願いします。": "pt-1427-ex1",
    "水曜日は難しいです。": "pt-2427-ex1",
    "それでは、ご説明させていただきます。": "pt-2621-ex1",
    "ドリンクはサイズはどれにしますか。": "pt-1428-ex1",
    "水曜日は無理なので別の日にできますか。": "pt-2428-ex1",
    "お席までご案内いたします。": "pt-2622-ex1",
    "大きすぎるので、Mサイズでお願いします。": "pt-1429-ex1",
    "木曜日はどうですか。別の日はどうですか。": "pt-2429-ex1",
    "それでは、ご案内させていただきます。": "pt-2623-ex1",
    "もっと飲みたいので、Lサイズにできますか。": "pt-1430-ex1",
    "水曜日はだめです。木曜日なら大丈夫です。": "pt-2430-ex1",
    "またご連絡いたします。": "pt-2624-ex1",
    "ここで食べます。店内で食べます。": "pt-1431-ex1",
    "3時なら大丈夫です。": "pt-2431-ex1",
    "後ほどご連絡させていただきます。": "pt-2625-ex1",
    "家で食べるので、持ち帰りでお願いします。": "pt-1432-ex1",
    "朝早くはちょっと。": "pt-2432-ex1",
    "その旨、お伝えいたします。": "pt-2626-ex1",
    "このケーキ、テイクアウトできますか。": "pt-1433-ex1",
    "10時は早いです。もう少し遅くてもいいですか。": "pt-2433-ex1",
    "部長にお伝えさせていただきます。": "pt-2627-ex1",
    "コーヒーを二つ持ち帰りで。": "pt-1434-ex1",
    "6時は遅いです。もう少し早くてもいいですか。": "pt-2434-ex1",
    "一点確認させていただけますか。": "pt-2628-ex1",
    "歩いて帰るので、袋に入れてもらえますか。": "pt-1435-ex1",
    "明日会いましょう。何時がいいですか。": "pt-2435-ex1",
    "内容をご確認いただけますか。": "pt-2629-ex1",
    "すみません、ストローをもらえますか。": "pt-1436-ex1",
    "駅で会いましょう。何時にしますか。": "pt-2436-ex1",
    "当日は時間変更となります。ご了承ください。": "pt-2630-ex1",
    "コーヒーに、砂糖とミルクをください。": "pt-1437-ex1",
    "朝早いですが、10時にしましょう。": "pt-2437-ex1",
    "事情をご了承いただけますよう、お願い申し上げます。": "pt-2631-ex1",
    "砂糖は入れなくていいです。ブラックで。": "pt-1438-ex1",
    "午後は3時でお願いします。": "pt-2438-ex1",
    "大変恐縮ですが、ご容赦ください。": "pt-2632-ex1",
    "コーヒーに、ミルク多めでお願いします。": "pt-1439-ex1",
    "1時は混みます。2時はどうですか。": "pt-2439-ex1",
    "恐れ入りますが、席を外せますか。": "pt-2633-ex1",
    "冷たいのは苦手なので、氷少なめでお願いします。": "pt-1440-ex1",
    "3時ですね。その時間にします。": "pt-2440-ex1",
    "大変恐縮ですが、日程を変更していただけますか。": "pt-2634-ex1",
    "喉が渇きました。お水と氷をください。": "pt-1441-ex1",
    "明日、何時ごろ来ますか。": "pt-2441-ex1",
    "お手数おかけします。よろしくお願いいたします。": "pt-2635-ex1",
    "すみません、お水をください。": "pt-1442-ex1",
    "会議は何時ごろ終わりますか。": "pt-2442-ex1",
    "確認のためご連絡いただき、お手数をおかけいたします。": "pt-2636-ex1",
    "手を拭きたいので、おしぼりをください。": "pt-1443-ex1",
    "準備はどのくらいかかりますか。": "pt-2443-ex1",
    "お差し支えなければ、ご連絡先をご共有ください。": "pt-2637-ex1",
    "すみません、お箸をください。": "pt-1444-ex1",
    "会議はどのくらいですか。1時間くらいです。": "pt-2444-ex1",
    "もしよろしければ、ご一緒にどうぞ。": "pt-2638-ex1",
    "カレーなので、スプーンをください。": "pt-1445-ex1",
    "ご心配なく、30分で終わります。": "pt-2445-ex1",
    "お先に失礼いたします。お疲れさまでした。": "pt-2639-ex1",
    "パスタを注文しました。フォークをください。": "pt-1446-ex1",
    "店は混んでいます。どこで会いましょうか。": "pt-2446-ex1",
    "本日はお邪魔いたしました。": "pt-2640-ex1",
    "すみません、ナプキンをください。": "pt-1447-ex1",
    "明日の朝ですね。どこで待ち合わせますか。": "pt-2447-ex1",
    "毎度ありがとうございます。大変お世話になっております。": "pt-2641-ex1",
    "みんなで分けるので、取り皿をください。": "pt-1448-ex1",
    "会社の近くです。駅でどうですか。": "pt-2448-ex1",
    "初めてのご連絡です。お世話になっております。": "pt-2642-ex1",
    "取り分けていただけますか。ありがとうございます。": "pt-1449-ex1",
    "改札を出たところです。駅の前はどうですか。": "pt-2449-ex1",
    "本日はお忙しいところありがとうございます。": "pt-2643-ex1",
    "ご飯のおかわり自由ですか。": "pt-1450-ex1",
    "もう着きました。どこで待っていますか。": "pt-2450-ex1",
    "アンケートにご協力ありがとうございます。": "pt-2644-ex1",
    "すみません、注文をお願いします。": "pt-1451-ex1",
    "8時に着きます。改札の前で待っています。": "pt-2451-ex1",
    "この調査です。ご協力いただけますよう、お願い申し上げます。": "pt-2645-ex1",
    "すみません、注文してもいいですか。": "pt-1452-ex1",
    "明日、何時に会いますか。": "pt-2452-ex1",
    "どうかお力添えいただけますと幸いです。": "pt-2646-ex1",
    "隣の人が食べているのがおいしそうなので、これと同じものを。": "pt-1453-ex1",
    "仕事は5時に終わります。6時に会いましょう。": "pt-2453-ex1",
    "事情をご説明しました。ご理解いただけますと幸いです。": "pt-2647-ex1",
    "ねぎ抜きで。": "pt-1454-ex1",
    "明日どうしますか。何時に待ち合わせますか。": "pt-2454-ex1",
    "メールをお送りしました。ご返信お待ちしております。": "pt-2648-ex1",
    "たれ多めで。": "pt-1455-ex1",
    "ごめんなさい、遅れそうです。": "pt-2455-ex1",
    "今後ともお付き合いのほど、引き続きよろしくお願いいたします。": "pt-2649-ex1",
    "塩少なめで。": "pt-1456-ex1",
    "すみません、少し遅れます。": "pt-2456-ex1",
    "何卒、なにとぞよろしくお願い申し上げます。": "pt-2650-ex1",
    "ソース別で。": "pt-1457-ex1",
    "10分遅れます。ごめんなさい。": "pt-2457-ex1",
    "ご確認のほど、お願い申し上げます。": "pt-2651-ex1",
    "メニューが多いですね。何がおすすめですか。": "pt-1458-ex1",
    "今向かっています。あと5分です。": "pt-2458-ex1",
    "この件、ご対応いただけますでしょうか。": "pt-2652-ex1",
    "初めてなので、どれが人気ですか。": "pt-1459-ex1",
    "もう着いた。どこ？": "pt-2459-ex1",
    "早めのご対応をいただけますと幸いです。": "pt-2653-ex1",
    "メニューの写真を見ました。これ、何ですか。": "pt-1460-ex1",
    "先に着きました。待っています。": "pt-2460-ex1",
    "書類を送りました。ご対応のほどよろしくお願いいたします。": "pt-2654-ex1",
    "このカレーは甘いですか。どんな味ですか。": "pt-1461-ex1",
    "すみません、遅れそうです。今どこですか。": "pt-2461-ex1",
    "少しお話ししたいです。お時間いただけますか。": "pt-2655-ex1",
    "アレルギーがあるので、中に何が入っていますか。": "pt-1462-ex1",
    "もう出ました。すぐ着きます。": "pt-2462-ex1",
    "長くなりましたね。お時間を取らせてしまいすみません。": "pt-2656-ex1",
    "お料理をお持ちしました。ごゆっくりどうぞ。": "pt-1463-ex1",
    "ごめん、これから出ます。": "pt-2463-ex1",
    "本日はお忙しい中、お時間ありがとうございます。": "pt-2657-ex1",
    "調味料はこちらです。お取りください。": "pt-1464-ex1",
    "急いで行きます！": "pt-2464-ex1",
    "ご多忙中恐れ入りますが、ご確認ください。": "pt-2658-ex1",
    "いただきます！": "pt-1465-ex1",
    "待っていてください。すぐ行きます。": "pt-2465-ex1",
    "ご多忙とは存じますが、ご協力をお願いします。": "pt-2659-ex1",
    "おいしかったです。ごちそうさまでした。": "pt-1466-ex1",
    "もう家を出ました。待ち合わせはどこですか。": "pt-2466-ex1",
    "ご相談があります。ほんの少しのお時間で構いません。": "pt-2660-ex1",
    "とてもおいしいです。": "pt-1467-ex1",
    "駅は遠いです。場所はどこにしますか。": "pt-2467-ex1",
    "短時間で構いません。15分ほどです。": "pt-2661-ex1",
    "このスープ、とてもおいしいです。": "pt-1468-ex1",
    "その店は休みでした。場所を変えてもいいですか。": "pt-2468-ex1",
    "至らない点もありますが、お手柔らかにお願いします。": "pt-2662-ex1",
    "このパスタ、おいしいですね。": "pt-1469-ex1",
    "急用ができました。時間を変えてもいいですか。": "pt-2469-ex1",
    "至らない点もございますが、よろしくお願いします。": "pt-2663-ex1",
    "すごくおいしい！また来たい。": "pt-1470-ex1",
    "金曜の予定を変更したいのですが。": "pt-2470-ex1",
    "微力ながら、お手伝いいたします。": "pt-2664-ex1",
    "隣の人の料理、おいしそうですね。": "pt-1471-ex1",
    "その日は都合が悪くなりました。日にちを変えられますか。": "pt-2471-ex1",
    "このような賞をいただき、大変光栄に存じます。": "pt-2665-ex1",
    "いい匂いですね。何を頼んだんですか。": "pt-1472-ex1",
    "1時間ずらせますか。": "pt-2472-ex1",
    "お役に立てず、お力になれず申し訳ございません。": "pt-2666-ex1",
    "一口食べました。味はどうですか。": "pt-1473-ex1",
    "金曜の7時ですね。その予定で大丈夫です。": "pt-2473-ex1",
    "結果が出せなくて、ご期待に添えず申し訳ございません。": "pt-2667-ex1",
    "ちょっと味が薄いです。": "pt-1474-ex1",
    "すみません、都合が悪くなりました。": "pt-2474-ex1",
    "ご返信が遅れました。大変申し訳ございません。": "pt-2668-ex1",
    "味が濃いですが、おいしいです。": "pt-1475-ex1",
    "ごめん、急用で行けなくなりました。": "pt-2475-ex1",
    "多大なご迷惑をおかけし、心よりお詫び申し上げます。": "pt-2669-ex1",
    "このソース、ちょっと甘いです。": "pt-1476-ex1",
    "明日の予約をキャンセルして大丈夫ですか。": "pt-2476-ex1",
    "遅れたことをお詫び申し上げます。": "pt-2670-ex1",
    "このスープ、ちょうどいい味です。": "pt-1477-ex1",
    "金曜の飲み会、延期できますか。": "pt-2477-ex1",
    "ミスをしてしまいました。深くお詫び申し上げます。": "pt-2671-ex1",
    "いいお店ですね。また来ます。": "pt-1478-ex1",
    "今日は無理なので、また今度にしましょう。": "pt-2478-ex1",
    "再発防止のため、今後このようなことがないよう、注意いたします。": "pt-2672-ex1",
    "おいしかったです。また来ます。": "pt-1479-ex1",
    "行けなくてごめんなさい、また誘ってください。": "pt-2479-ex1",
    "これからもよろしくお願いします。今後ともよろしくお願いいたします。": "pt-2673-ex1",
    "すみません、お会計をお願いします。": "pt-1480-ex1",
    "その日、予定が入ってしまいました。": "pt-2480-ex1",
    "これからもお付き合いください。末永いお付き合いをお願いいたします。": "pt-2674-ex1",
    "食べ終わりました。お会計はどこですか。": "pt-1481-ex1",
    "急用ができました。すみません。": "pt-2481-ex1",
    "おかげさまで、順調です。": "pt-2675-ex1",
    "おいしかったです。ごちそうさまでした。お会計を。": "pt-1482-ex1",
    "すみません、体調が悪くて行けません。": "pt-2482-ex1",
    "ご紹介いただき、おかげさまで助かりました。": "pt-2676-ex1",
    "友達と来ました。別々に払えますか。": "pt-1483-ex1",
    "今日は無理そうなので次回にしますか。": "pt-2483-ex1",
    "無事に終わりました。まずはご報告まで。": "pt-2677-ex1",
    "二人分を別々でお願いします。": "pt-1484-ex1",
    "ごめん、今日は行けなくなった。大丈夫、また今度ね。": "pt-2484-ex1",
    "急な変更です。取り急ぎご連絡いたします。": "pt-2678-ex1",
    "まとめて払うので、一緒でお願いします。": "pt-1485-ex1",
    "熱が出て行けません。了解です、ゆっくり休んで。": "pt-2485-ex1",
    "結果が出ました。取り急ぎ、ご報告いたします。": "pt-2679-ex1",
    "ここでカードは使えますか。": "pt-1486-ex1",
    "一度日程を調整しましょう。": "pt-2486-ex1",
    "念のためお伝えします。明日は休みです。": "pt-2680-ex1",
    "カードがだめなら、現金だけですか。": "pt-1487-ex1",
    "来週の飲み会、都合のいい日を教えてくれたら助かります。": "pt-2487-ex1",
    "日時が変わりました。念のためご確認ください。": "pt-2681-ex1",
    "カードを持っていません。現金で払います。": "pt-1488-ex1",
    "予約を取ります。午前と午後、どちらがいいですか。": "pt-2488-ex1",
    "このファイルです。念のため、共有させていただきます。": "pt-2682-ex1",
    "現金が足りないので、カードで払います。": "pt-1489-ex1",
    "午前は病院です。午後でお願いします。": "pt-2489-ex1",
    "便利なサイトです。参考までに共有します。": "pt-2683-ex1",
    "出汁に魚は使っていますか。": "pt-1490-ex1",
    "午後は予定があります。午前で大丈夫です。": "pt-2490-ex1",
    "資料をまとめました。ご参考までにお送りします。": "pt-2684-ex1",
    "生の魚は食べられません。": "pt-1491-ex1",
    "週末は予定があります。ごめんね。": "pt-2491-ex1",
    "結果が出ました。以下のとおりご報告いたします。": "pt-2685-ex1",
    "乳製品を避けてもらえますか。": "pt-1492-ex1",
    "今週は忙しいですか。週末は空いています。": "pt-2492-ex1",
    "結果は下記のとおりです。": "pt-2686-ex1",
    "お肉は大丈夫です。": "pt-1493-ex1",
    "平日は難しいです。週末なら大丈夫です。": "pt-2493-ex1",
    "メールを送りました。添付の資料をご確認ください。": "pt-2687-ex1",
    "この料理はハラールですか。": "pt-1494-ex1",
    "週末は家族と出かけます。平日なら大丈夫です。": "pt-2494-ex1",
    "資料をまとめました。ファイルを添付いたします。": "pt-2688-ex1",
    "いらっしゃいませ。こちら、何名様ですか。": "pt-1495-ex1",
    "昼は仕事です。夜なら大丈夫です。": "pt-2495-ex1",
    "請求書の件です。資料を送付いたします。": "pt-2689-ex1",
    "二人です。窓側の席がいいです。": "pt-1496-ex1",
    "朝は早く出ます。朝は難しいです。": "pt-2496-ex1",
    "請求書をご送付いただけますでしょうか。": "pt-2690-ex1",
    "一名でお願いします。カウンターで。": "pt-1497-ex1",
    "夜は忙しいです。ランチでもどうですか。": "pt-2497-ex1",
    "データをご共有いただけますか。": "pt-2691-ex1",
    "三人です。席は空いていますか。": "pt-1498-ex1",
    "この後、お茶しませんか。": "pt-2498-ex1",
    "カレンダーを共有してもらいました。ご共有ありがとうございます。": "pt-2692-ex1",
    "四人でお願いします。個室はありますか。": "pt-1499-ex1",
    "少し話したいです。コーヒーでも飲みませんか。": "pt-2499-ex1",
    "こちらを共有いたします。": "pt-2693-ex1",
    "予約しています。名前はケンです。": "pt-1500-ex1",
    "今夜、飲みに行きませんか。": "pt-2500-ex1",
    "社内で回覧いたします。": "pt-2694-ex1",
    "今夜、予約をしたいのですが。": "pt-1501-ex1",
    "みんなで集まります。飲み会はいつですか。": "pt-2501-ex1",
    "一度、上長に相談いたします。": "pt-2695-ex1",
    "7時に予約できますか。": "pt-1502-ex1",
    "来週の金曜日に飲み会があります。来られますか。": "pt-2502-ex1",
    "分からないので、上司に確認いたします。": "pt-2696-ex1",
    "すみません、席は空いていますか。": "pt-1503-ex1",
    "飲み会、参加できますか。": "pt-2503-ex1",
    "ご提案をいただきました。社内で検討いたします。": "pt-2697-ex1",
    "席がいっぱいですか。どれくらい待ちますか。": "pt-1504-ex1",
    "参加します。楽しみです。": "pt-2504-ex1",
    "一度持ち帰ります。社内で確認のうえ、ご連絡いたします。": "pt-2698-ex1",
    "お待たせしています。15分待ちます。": "pt-1505-ex1",
    "飲み会の話を聞きました。参加したいです。": "pt-2505-ex1",
    "この件は担当者に確認いたします。": "pt-2699-ex1",
    "こちらへどうぞ。お席へご案内します。": "pt-1506-ex1",
    "ごめんなさい、参加できないです。": "pt-2506-ex1",
    "追ってご連絡します。担当者よりご連絡いたします。": "pt-2700-ex1",
    "景色を見たいので、窓側の席をお願いできますか。": "pt-1507-ex1",
    "その日は都合が悪いです。": "pt-2507-ex1",
    "後ほど私からご連絡いたします。": "pt-2701-ex1",
    "子どもがいるので、禁煙席をお願いします。": "pt-1508-ex1",
    "その日は都合がいいです。": "pt-2508-ex1",
    "それでは、こちらから伺います。": "pt-2702-ex1",
    "一人なので、カウンターでお願いします。": "pt-1509-ex1",
    "その日のために時間を作ります。": "pt-2509-ex1",
    "では、こちらからお願いします。": "pt-2703-ex1",
    "ここで大丈夫です。": "pt-1510-ex1",
    "その日は予定を空けておきます。": "pt-2510-ex1",
    "お集まりいただきありがとうございます。それでは、始めさせていただきます。": "pt-2704-ex1",
    "この席が空いていますね。ここにします。": "pt-1511-ex1",
    "予定を確認して連絡します。": "pt-2511-ex1",
    "本日の内容を説明を始めさせていただきます。": "pt-2705-ex1",
    "日替わりランチはありますか。": "pt-1512-ex1",
    "その日は分かりません。カレンダーを見てみます。": "pt-2512-ex1",
    "本日の結果をご報告させていただきます。": "pt-2706-ex1",
    "今11時ですが、ランチは何時までですか。": "pt-1513-ex1",
    "調整できそうですか。確認してから連絡します。": "pt-2513-ex1",
    "本日はゲストです。ご紹介させていただきます。": "pt-2707-ex1",
    "朝早く来ました。モーニングはありますか。": "pt-1514-ex1",
    "予約できますか。少し待ってください、確認します。": "pt-2514-ex1",
    "念のため確認させていただきます。": "pt-2708-ex1",
    "アイスコーヒーをください。二つで。": "pt-1515-ex1",
    "来週の旅行、いつまでに決めますか。": "pt-2515-ex1",
    "一点、確認させてください。": "pt-2709-ex1",
    "お水はこのくらいで大丈夫です。ありがとう。": "pt-1516-ex1",
    "参加したいですが、いつまでに返事すればいいですか。": "pt-2516-ex1",
    "すみません、質問させていただけますか。": "pt-2710-ex1",
    "もう結構です。ありがとう。": "pt-1517-ex1",
    "来月の旅行ですね。今週中に決めましょう。": "pt-2517-ex1",
    "何かご質問はございますか。": "pt-2711-ex1",
    "もう食べられません。お腹いっぱいです。": "pt-1518-ex1",
    "少し時間ください。来週までに連絡します。": "pt-2518-ex1",
    "説明は以上です。ご不明な点はございませんか。": "pt-2712-ex1",
    "デザートなら別です。まだ食べられます。": "pt-1519-ex1",
    "いい知らせです。ホテルを予約しました。": "pt-2519-ex1",
    "耳をよく振ります。": "sv7-pets-66",
    "耳が臭いです。": "sv7-pets-67",
    "おしっこが少ないです。": "sv7-pets-68",
    "何度もトイレに行きます。": "sv7-pets-69",
    "うんちに虫がいました。": "sv7-pets-70",
    "フィラリアの薬をください。": "sv7-pets-71",
    "ノミの薬もお願いします。": "sv7-pets-72",
    "ワクチンはいつ打てますか。": "sv7-pets-73",
    "去勢は何歳からできますか。": "sv7-pets-74",
    "避妊手術の費用はいくらですか。": "sv7-pets-75",
    "手術の前に検査は必要ですか。": "sv7-pets-76",
    "入院は何日必要ですか。": "sv7-pets-77",
    "費用は合計でいくらですか。": "sv7-pets-78",
    "見積もりをいただけますか。": "sv7-pets-79",
    "保険は使えますか。": "sv7-pets-80",
    "診断書を書いてもらえますか。": "sv7-pets-81",
    "お薬の飲ませ方を教えてください。": "sv7-pets-82",
    "一日に何回飲ませればいいですか。": "sv7-pets-83",
    "薬を嫌がります。": "sv7-pets-84",
    "薬を吐き出してしまいました。": "sv7-pets-85",
    "次はいつ来ればいいですか。": "sv7-pets-86",
    "抜糸はいつですか。": "sv7-pets-87",
    "術後の注意点を教えてください。": "sv7-pets-88",
    "シャワーはいつからできますか。": "sv7-pets-89",
    "散歩はいつからできますか。": "sv7-pets-90",
    "何か症状があったら連絡したほうがいいですか。": "sv7-pets-91",
    "夜間の連絡先を教えてください。": "sv7-pets-92",
    "急患の時はどうすればいいですか。": "sv7-pets-93",
    "この犬は何歳くらいですか。": "sv7-pets-94",
    "里親を探しています。": "sv7-pets-95",
    "この子を譲っていただけますか。": "sv7-pets-96",
    "避妊手術の助成はありますか。": "sv7-pets-97",
    "この犬は何キロくらいありますか。": "sv7-pets-98",
    "噛まないように口輪をしてもらえますか。": "sv7-pets-99",
    "犬の足を拭いてから入ります。": "sv7-pets-100",
    "通路側の席は空いていますか。": "sv7-ticket-06",
    "後ろのほうの席でも大丈夫です。": "sv7-ticket-07",
    "二枚続きの席にしてください。": "sv7-ticket-08",
    "この席は見やすいですか。": "sv7-ticket-09",
    "舞台が見えにくい席はありますか。": "sv7-ticket-10",
    "チケットの受け取りはどうすればいいですか。": "sv7-ticket-11",
    "当日受け取りは可能ですか。": "sv7-ticket-12",
    "チケットは郵送してもらえますか。": "sv7-ticket-13",
    "コンビニ受け取りはできますか。": "sv7-ticket-14",
    "発券はいつからですか。": "sv7-ticket-15",
    "抽選に外れてしまいました。": "sv7-ticket-16",
    "抽選結果はいつですか。": "sv7-ticket-17",
    "先行予約はありますか。": "sv7-ticket-18",
    "一般発売はいつですか。": "sv7-ticket-19",
    "一般販売は何時からですか。": "sv7-ticket-20",
    "売り切れですか。": "sv7-ticket-21",
    "再販売はありますか。": "sv7-ticket-22",
    "キャンセル待ちはできますか。": "sv7-ticket-23",
    "キャンセルが出たら連絡してもらえますか。": "sv7-ticket-24",
    "チケットを一枚譲っていただけますか。": "sv7-ticket-25",
    "チケットを譲りたいのですが。": "sv7-ticket-26",
    "この公演の主催者は誰ですか。": "sv7-ticket-27",
    "会場はどこですか。": "sv7-ticket-28",
    "会場までの行き方を教えてください。": "sv7-ticket-29",
    "会場の最寄り駅を教えてください。": "sv7-ticket-30",
    "開場は何時ですか。": "sv7-ticket-31",
    "開演は何時ですか。": "sv7-ticket-32",
    "何時頃終わりますか。": "sv7-ticket-33",
    "何時までに会場を出れば終電に乗れますか。": "sv7-ticket-34",
    "会場に駐車場はありますか。": "sv7-ticket-35",
    "ロッカーはありますか。": "sv7-ticket-36",
    "クロークはありますか。": "sv7-ticket-37",
    "ペットボトルは持ち込めますか。": "sv7-ticket-38",
    "飲み物は持ち込めますか。": "sv7-ticket-39",
    "カメラは持ち込めますか。": "sv7-ticket-40",
    "写真撮影はできますか。": "sv7-ticket-41",
    "撮影禁止の席ですか。": "sv7-ticket-42",
    "スマホは使ってもいいですか。": "sv7-ticket-43",
    "音が出ないようにしてください。": "sv7-ticket-44",
    "録音は禁止ですか。": "sv7-ticket-45",
    "荷物を置いておいてもいいですか。": "sv7-ticket-46",
    "この荷物を見ていてもらえますか。": "sv7-ticket-47",
    "再入場はできますか。": "sv7-ticket-48",
    "入場には何が必要ですか。": "sv7-ticket-49",
    "身分証明書を忘れました。": "sv7-ticket-50",
    "チケットと名前が違いますが大丈夫ですか。": "sv7-ticket-51",
    "学生証を持っていますか。": "sv7-ticket-52",
    "高校生以下は割引がありますか。": "sv7-ticket-53",
    "子どもを連れて行ってもいいですか。": "sv7-ticket-54",
    "ベビーカーは持ち込めますか。": "sv7-ticket-55",
    "車椅子席はありますか。": "sv7-ticket-56",
    "付き添いが必要なのですが。": "sv7-ticket-57",
    "食べ物のアレルギーがあります。": "sv7-ticket-58",
    "空いている席に移ってもいいですか。": "sv7-ticket-59",
    "お手洗いはどこにありますか。": "sv7-ticket-60",
    "休憩はいつですか。": "sv7-ticket-61",
    "グッズ販売はどこですか。": "sv7-ticket-62",
    "グッズは売り切れですか。": "sv7-ticket-63",
    "このシャツは在庫がありますか。": "sv7-ticket-64",
    "サイズはどれくらいありますか。": "sv7-ticket-65",
    "ペンライトはどこで買えますか。": "sv7-ticket-66",
    "ペンライトの色を変えられますか。": "sv7-ticket-67",
    "うちわを作りたいのですが。": "sv7-ticket-68",
    "お花を贈りたいのですが。": "sv7-ticket-69",
    "メッセージカードはどこに渡せばいいですか。": "sv7-ticket-70",
    "ボードは持ち込めますか。": "sv7-ticket-71",
    "演奏中に立ち上がってもいいですか。": "sv7-ticket-72",
    "拍手はいつすればいいですか。": "sv7-ticket-73",
    "アンコールはどうすればいいですか。": "sv7-ticket-74",
    "ご一緒にどうぞもう一度。": "sv7-ticket-75",
    "終演後に出口で待っていてもいいですか。": "sv7-ticket-76",
    "お手洗いは開演前に行くといいですよ。": "sv7-ticket-77",
    "管制の案内に従ってください。": "sv7-ticket-78",
    "列に並んでお待ちください。": "sv7-ticket-79",
    "列に割り込まないでください。": "sv7-ticket-80",
    "入場ゲートはどこですか。": "sv7-ticket-81",
    "このゲートは私の席に対応していますか。": "sv7-ticket-82",
    "席が見つかりません。": "sv7-ticket-83",
    "席の案内をお願いできますか。": "sv7-ticket-84",
    "ここが私の席で合っていますか。": "sv7-ticket-85",
    "隣の席の方に挨拶をしたほうがいいですか。": "sv7-ticket-86",
    "ご着席ください。": "sv7-ticket-87",
    "本日はご来場いただきありがとうございます。": "sv7-ticket-88",
    "記念に一枚撮ってもらえますか。": "sv7-ticket-89",
    "会場内では静かにしてください。": "sv7-ticket-90",
    "私の席からはよく見えません。": "sv7-ticket-91",
    "お客さんがスマホの画面を明るくしています。": "sv7-ticket-92",
    "トイレの行列が長いです。": "sv7-ticket-93",
    "帰りは混みますか。": "sv7-ticket-94",
    "グッズを受け取る場所はどこですか。": "sv7-ticket-95",
    "チケットをなくしました。": "sv7-ticket-96",
    "席番号をもう一度確認できますか。": "sv7-ticket-97",
    "当日券はありますか。": "sv7-ticket-98",
    "当日券は何時から売りますか。": "sv7-ticket-99",
    "入場は整理番号順ですか。": "sv7-ticket-100",
    "日時を指定して注文したいのですが。": "sv7-onlineshop-06",
    "時間帯の指定はできますか。": "sv7-onlineshop-07",
    "置き配にしたいのですが。": "sv7-onlineshop-08",
    "置き配の場所を変更したいです。": "sv7-onlineshop-09",
    "置き配で配達されたようですが。": "sv7-onlineshop-10",
    "荷物が見当たりません。": "sv7-onlineshop-11",
    "お隣さんに届けられていたようです。": "sv7-onlineshop-12",
    "配達業者に連絡したいのですが。": "sv7-onlineshop-13",
    "配達業者の電話番号を教えてください。": "sv7-onlineshop-14",
    "再配達を申し込みたいです。": "sv7-onlineshop-15",
    "再配達の日時を変更したいです。": "sv7-onlineshop-16",
    "長期不在で受け取れません。": "sv7-onlineshop-17",
    "営業所で受け取りたいのですが。": "sv7-onlineshop-18",
    "営業所の場所を教えてください。": "sv7-onlineshop-19",
    "受取期限はいつですか。": "sv7-onlineshop-20",
    "宅配ボックスは使えますか。": "sv7-onlineshop-21",
    "さっきの注文を取り消したいのですが。": "sv7-onlineshop-22",
    "発送前ならキャンセルできますか。": "sv7-onlineshop-23",
    "キャンセルはできましたか。": "sv7-onlineshop-24",
    "この商品を返品したいのですが。": "sv7-onlineshop-25",
    "返品は可能ですか。": "sv7-onlineshop-26",
    "返品の方法を教えてください。": "sv7-onlineshop-27",
    "返品用のラベルを送ってもらえますか。": "sv7-onlineshop-28",
    "送料は誰が負担しますか。": "sv7-onlineshop-29",
    "返送料はいくらですか。": "sv7-onlineshop-30",
    "返品期限はいつまでですか。": "sv7-onlineshop-31",
    "開封した商品は返品できますか。": "sv7-onlineshop-32",
    "届いた商品のサイズが違っていました。": "sv7-onlineshop-33",
    "サイズを交換したいのですが。": "sv7-onlineshop-34",
    "色を間違えて注文しました。": "sv7-onlineshop-35",
    "違う商品が届きました。": "sv7-onlineshop-36",
    "間違った商品が届いたのですが。": "sv7-onlineshop-37",
    "商品が壊れていました。": "sv7-onlineshop-38",
    "届いた箱がへこんでいました。": "sv7-onlineshop-39",
    "中身が足りません。": "sv7-onlineshop-40",
    "部品が入っていませんでした。": "sv7-onlineshop-41",
    "初期不良のようですが。": "sv7-onlineshop-42",
    "別のものと交換していただけますか。": "sv7-onlineshop-43",
    "返金していただくことはできますか。": "sv7-onlineshop-44",
    "返金はいつになりますか。": "sv7-onlineshop-45",
    "返金先の口座を教えてください。": "sv7-onlineshop-46",
    "領収書を発行してください。": "sv7-onlineshop-47",
    "領収書はどこでダウンロードできますか。": "sv7-onlineshop-48",
    "注文履歴を確認したいのですが。": "sv7-onlineshop-49",
    "注文内容を変更したいのですが。": "sv7-onlineshop-50",
    "住所を変更したいのですが。": "sv7-onlineshop-51",
    "名前が間違っています。": "sv7-onlineshop-52",
    "登録した電話番号を変えたいです。": "sv7-onlineshop-53",
    "クレジットカードで払いたいのですが。": "sv7-onlineshop-54",
    "代金引換はできますか。": "sv7-onlineshop-55",
    "コンビニ払いの方法を教えてください。": "sv7-onlineshop-56",
    "支払いの締め切りはいつですか。": "sv7-onlineshop-57",
    "支払いが完了したか確認したいです。": "sv7-onlineshop-58",
    "ポイントを使いたいのですが。": "sv7-onlineshop-59",
    "クーポンは使えますか。": "sv7-onlineshop-60",
    "送料はいくらかかりますか。": "sv7-onlineshop-61",
    "送料を安くする方法はありますか。": "sv7-onlineshop-62",
    "まとめて注文するほうが安いですか。": "sv7-onlineshop-63",
    "別々に送ってもらえますか。": "sv7-onlineshop-64",
    "ギフト用に包んでもらえますか。": "sv7-onlineshop-65",
    "メッセージカードを付けてもらえますか。": "sv7-onlineshop-66",
    "のしは付けられますか。": "sv7-onlineshop-67",
    "在庫がありますか。": "sv7-onlineshop-68",
    "入荷しましたら連絡をお願いします。": "sv7-onlineshop-69",
    "注文後に値下げされたのですが。": "sv7-onlineshop-70",
    "セール価格で買い直せますか。": "sv7-onlineshop-71",
    "ポイントが付かないのですが。": "sv7-onlineshop-72",
    "会員登録の方法を教えてください。": "sv7-onlineshop-73",
    "ログインのパスワードを忘れてしまいました。": "sv7-onlineshop-74",
    "ログインができません。": "sv7-onlineshop-75",
    "アカウントがロックされました。": "sv7-onlineshop-76",
    "住所の登録方法を教えてください。": "sv7-onlineshop-77",
    "届け先のマンション名を書き忘れました。": "sv7-onlineshop-78",
    "この商品は正規品ですか。": "sv7-onlineshop-79",
    "返品しないと交換はできませんか。": "sv7-onlineshop-80",
    "交換品の発送はいつですか。": "sv7-onlineshop-81",
    "返品した商品はいつ届きますか。": "sv7-onlineshop-82",
    "交換の場合の送料はかかりますか。": "sv7-onlineshop-83",
    "この注文はまだ有効ですか。": "sv7-onlineshop-84",
    "注文を間違えて二つ買ってしまいました。": "sv7-onlineshop-85",
    "画面にエラーが出ました。": "sv7-onlineshop-86",
    "売り切れと表示されましたが買えますか。": "sv7-onlineshop-87",
    "この商品は送料込みですか。": "sv7-onlineshop-88",
    "送料込みの価格を教えてください。": "sv7-onlineshop-89",
    "注文を確定してから届くまで何日ですか。": "sv7-onlineshop-90",
    "今日中に発送してもらえますか。": "sv7-onlineshop-91",
    "明日届くことは可能ですか。": "sv7-onlineshop-92",
    "これは返品対象外ですか。": "sv7-onlineshop-93",
    "返品作業に手数料はかかりますか。": "sv7-onlineshop-94",
    "注文を確定する前に確認できますか。": "sv7-onlineshop-95",
    "クレジットカードの情報を変更したいです。": "sv7-onlineshop-96",
    "代金引換の手数料はいくらですか。": "sv7-onlineshop-97",
    "注文をまとめて発送してもらえますか。": "sv7-onlineshop-98",
    "領収書の宛名を会社にしたいです。": "sv7-onlineshop-99",
    "返品受付の期限を過ぎてしまいました。": "sv7-onlineshop-100",
    "何番の方、こちらの窓口へどうぞ。": "sv7-cityhall-06",
    "申請書はどこにありますか。": "sv7-cityhall-07",
    "記入の仕方を教えてください。": "sv7-cityhall-08",
    "この欄はどう書けばいいですか。": "sv7-cityhall-09",
    "漢字で書けばいいですか。": "sv7-cityhall-10",
    "ふりがなをお願いします。": "sv7-cityhall-11",
    "住所記入欄はどこですか。": "sv7-cityhall-12",
    "印鑑を持ってきています。": "sv7-cityhall-13",
    "署名でも構いませんか。": "sv7-cityhall-14",
    "パスポートの提示は必要ですか。": "sv7-cityhall-15",
    "在留カードは持っています。": "sv7-cityhall-16",
    "コピーを取ってもらえますか。": "sv7-cityhall-17",
    "写真は必要ですか。": "sv7-cityhall-18",
    "手数料はいくらかかりますか。": "sv7-cityhall-19",
    "収入印紙はどこで買えますか。": "sv7-cityhall-20",
    "金額はいくらですか。": "sv7-cityhall-21",
    "窓口は何時までですか。": "sv7-cityhall-22",
    "今日中に終わりますか。": "sv7-cityhall-23",
    "何日くらいかかりますか。": "sv7-cityhall-24",
    "いつ取りに来ればいいですか。": "sv7-cityhall-25",
    "郵送で送ってもらえますか。": "sv7-cityhall-26",
    "代理の人が来ることはできますか。": "sv7-cityhall-27",
    "委任状は必要ですか。": "sv7-cityhall-28",
    "引っ越しの届け出をしたいのですが。": "sv7-cityhall-29",
    "引っ越してきました。": "sv7-cityhall-30",
    "前の住所はここに書けばいいですか。": "sv7-cityhall-31",
    "転出届が必要ですか。": "sv7-cityhall-32",
    "引っ越しの手続きはどこでできますか。": "sv7-cityhall-33",
    "住所が変わりました。": "sv7-cityhall-34",
    "住所変更の手続きをお願いします。": "sv7-cityhall-35",
    "転入届を出したいのですが。": "sv7-cityhall-36",
    "住民基本台帳の手続きですか。": "sv7-cityhall-37",
    "年金の窓口はどこですか。": "sv7-cityhall-38",
    "国民健康保険に加入したいのですが。": "sv7-cityhall-39",
    "健康保険の資格を喪失しました。": "sv7-cityhall-40",
    "保険証をなくしました。": "sv7-cityhall-41",
    "保険証を再発行してください。": "sv7-cityhall-42",
    "子どもを登録したいのですが。": "sv7-cityhall-43",
    "出生届を出したいのですが。": "sv7-cityhall-44",
    "婚姻届を出したいのですが。": "sv7-cityhall-45",
    "届けて確認してもらえますか。": "sv7-cityhall-46",
    "これで大丈夫ですか。": "sv7-cityhall-47",
    "不足書類はありますか。": "sv7-cityhall-48",
    "すみません、もう一度お願いします。": "sv7-cityhall-49",
    "もう少しゆっくり話していただけますか。": "sv7-cityhall-50",
    "書類を読むのが難しいです。": "sv7-cityhall-51",
    "外国語の案内はありますか。": "sv7-cityhall-52",
    "通訳を頼めますか。": "sv7-cityhall-53",
    "翻訳アプリで聞いてもいいですか。": "sv7-cityhall-54",
    "窓口の担当者はどなたですか。": "sv7-cityhall-55",
    "担当の方が変わりました。": "sv7-cityhall-56",
    "審査はどのくらいかかりますか。": "sv7-cityhall-57",
    "結果はいつわかりますか。": "sv7-cityhall-58",
    "申請書を渡してもらえますか。": "sv7-cityhall-59",
    "窓口の名前を教えてください。": "sv7-cityhall-60",
    "税金を払いたいのですが。": "sv7-cityhall-61",
    "納付期限はいつですか。": "sv7-cityhall-62",
    "払込書を持ってきました。": "sv7-cityhall-63",
    "コンビニで払うことはできますか。": "sv7-cityhall-64",
    "分割で払えますか。": "sv7-cityhall-65",
    "税理士に相談したいのですが。": "sv7-cityhall-66",
    "税の証明書をください。": "sv7-cityhall-67",
    "課税証明書と納税証明書をお願いします。": "sv7-cityhall-68",
    "証明書は何通必要ですか。": "sv7-cityhall-69",
    "マイナンバーカードを作りたいです。": "sv7-cityhall-70",
    "マイナンバーカードを受け取りに来ました。": "sv7-cityhall-71",
    "電子証明書の更新をお願いします。": "sv7-cityhall-72",
    "カードの暗証番号を忘れました。": "sv7-cityhall-73",
    "カードを紛失しました。": "sv7-cityhall-74",
    "マイナポータルが使えません。": "sv7-cityhall-75",
    "印鑑登録をしたいのですが。": "sv7-cityhall-76",
    "印鑑証明書をお願いします。": "sv7-cityhall-77",
    "書類の写しをください。": "sv7-cityhall-78",
    "この書類の名前を教えてください。": "sv7-cityhall-79",
    "これは何の書類ですか。": "sv7-cityhall-80",
    "チェックリストはありますか。": "sv7-cityhall-81",
    "引っ越しの手続きの締め切りはいつですか。": "sv7-cityhall-82",
    "相談できる窓口はありますか。": "sv7-cityhall-83",
    "予約は要りますか。": "sv7-cityhall-84",
    "予約を取ることはできますか。": "sv7-cityhall-85",
    "混雑していますか。": "sv7-cityhall-86",
    "開庁日を教えてください。": "sv7-cityhall-87",
    "土曜日に開いていますか。": "sv7-cityhall-88",
    "駐車場はどこにありますか。": "sv7-cityhall-89",
    "費用は合計いくらですか。": "sv7-cityhall-90",
    "現金払いだけですか。": "sv7-cityhall-91",
    "お釣りはありますか。": "sv7-cityhall-92",
    "明日も開いていますか。": "sv7-cityhall-93",
    "窓口が混んでいますね。": "sv7-cityhall-94",
    "何時から開いていますか。": "sv7-cityhall-95",
    "整理券はどこで取りますか。": "sv7-cityhall-96",
    "電話でも相談できますか。": "sv7-cityhall-97",
    "予約なしでも大丈夫ですか。": "sv7-cityhall-98",
    "書類を郵送したいのですが。": "sv7-cityhall-99",
    "書類をファックスで送れますか。": "sv7-cityhall-100",
    "初めてなので教えてください。": "sv7-gym-06",
    "入会するには何が必要ですか。": "sv7-gym-07",
    "入会金はいくらですか。": "sv7-gym-08",
    "月会費はいくらですか。": "sv7-gym-09",
    "年会費は別にかかりますか。": "sv7-gym-10",
    "契約期間はどのくらいですか。": "sv7-gym-11",
    "解約には何が必要ですか。": "sv7-gym-12",
    "解約はいつまでにすればいいですか。": "sv7-gym-13",
    "休会はできますか。": "sv7-gym-14",
    "家族割引はありますか。": "sv7-gym-15",
    "学生料金はありますか。": "sv7-gym-16",
    "支払いはカードです。": "sv7-gym-17",
    "レッスンのキャンセル料はいくらですか。": "sv7-gym-18",
    "レッスンの予約をしたいのですが。": "sv7-gym-19",
    "今日のレッスンは空いていますか。": "sv7-gym-20",
    "予約なしで入れますか。": "sv7-gym-21",
    "振替はできますか。": "sv7-gym-22",
    "レッスンは何時からですか。": "sv7-gym-23",
    "何分間のレッスンですか。": "sv7-gym-24",
    "ヨガマットはありますか。": "sv7-gym-25",
    "タオルは貸してもらえますか。": "sv7-gym-26",
    "シューズは必要ですか。": "sv7-gym-27",
    "更衣室はどこですか。": "sv7-gym-28",
    "ロッカーの鍵はどこで借りますか。": "sv7-gym-29",
    "シャワーは使えますか。": "sv7-gym-30",
    "サウナは使えますか。": "sv7-gym-31",
    "水風呂はありますか。": "sv7-gym-32",
    "マシンの使い方を教えてください。": "sv7-gym-33",
    "このマシンは何に効きますか。": "sv7-gym-34",
    "このマシンは空いていますか。": "sv7-gym-35",
    "このあと使いますか。": "sv7-gym-36",
    "交互に使ってもいいですか。": "sv7-gym-37",
    "もう終わりですか。": "sv7-gym-38",
    "貸し切りにできますか。": "sv7-gym-39",
    "タオルを下に敷いたほうがいいですか。": "sv7-gym-40",
    "水分休憩を挟みましょう。": "sv7-gym-41",
    "フォームを見てもらえますか。": "sv7-gym-42",
    "こちらで初めてなのですが。": "sv7-gym-43",
    "何回やればいいですか。": "sv7-gym-44",
    "この負荷で大丈夫ですか。": "sv7-gym-45",
    "少し軽くしてください。": "sv7-gym-46",
    "少し重くしたいのですが。": "sv7-gym-47",
    "休憩はどう取ればいいですか。": "sv7-gym-48",
    "変な音がします。": "sv7-gym-49",
    "マシンが壊れています。": "sv7-gym-50",
    "水をこぼしました。": "sv7-gym-51",
    "使った器具は拭けばいいですか。": "sv7-gym-52",
    "片付けはどこにすればいいですか。": "sv7-gym-53",
    "このあと片付けます。": "sv7-gym-54",
    "もう少しで終わります。": "sv7-gym-55",
    "予約を取りたいのですが。": "sv7-gym-56",
    "明日のレッスンを予約したいです。": "sv7-gym-57",
    "レッスンに間に合いそうにありません。": "sv7-gym-58",
    "遅れても大丈夫ですか。": "sv7-gym-59",
    "予約を変更したいのですが。": "sv7-gym-60",
    "レッスンをキャンセルしたいのですが。": "sv7-gym-61",
    "どこで着替えればいいですか。": "sv7-gym-62",
    "鍵を返したいのですが。": "sv7-gym-63",
    "荷物を置き忘れました。": "sv7-gym-64",
    "忘れ物を届けてもらいましたか。": "sv7-gym-65",
    "前のレッスンが選ばれますか。": "sv7-gym-66",
    "人気のクラスを予約するにはどうすればいいですか。": "sv7-gym-67",
    "先生はどの方ですか。": "sv7-gym-68",
    "先生に質問があります。": "sv7-gym-69",
    "このストレッチのコツはありますか。": "sv7-gym-70",
    "腰に不安があります。": "sv7-gym-71",
    "膝が痛いです。": "sv7-gym-72",
    "トレーニング中にけがをしました。": "sv7-gym-73",
    "応急手当の道具はどこにありますか。": "sv7-gym-74",
    "体調が悪いので休みます。": "sv7-gym-75",
    "今日はここまでにします。": "sv7-gym-76",
    "体重は減りましたか。": "sv7-gym-77",
    "測ってみたいのですが。": "sv7-gym-78",
    "体組成計の使い方を教えてください。": "sv7-gym-79",
    "体を鍛え始めました。": "sv7-gym-80",
    "初心者向けのクラスはありますか。": "sv7-gym-81",
    "高齢者向けのクラスはありますか。": "sv7-gym-82",
    "女性専用の時間帯はありますか。": "sv7-gym-83",
    "女性専用エリアはありますか。": "sv7-gym-84",
    "子どもの預かりサービスを利用できますか。": "sv7-gym-85",
    "付き添いは可能ですか。": "sv7-gym-86",
    "一日体験はできますか。": "sv7-gym-87",
    "入館のとき何が必要ですか。": "sv7-gym-88",
    "会員カードを忘れてしまいました。": "sv7-gym-89",
    "会員番号を忘れました。": "sv7-gym-90",
    "このクラスは満員ですか。": "sv7-gym-91",
    "空きが出たら連絡をもらえますか。": "sv7-gym-92",
    "ロッカーの使い方を教えてください。": "sv7-gym-93",
    "更衣室の鍵がありません。": "sv7-gym-94",
    "タオルを借りるにはいくらですか。": "sv7-gym-95",
    "終わったらどうすればいいですか。": "sv7-gym-96",
    "ロッカーの鍵を忘れて帰りました。": "sv7-gym-97",
    "貴重品はどこに置けばいいですか。": "sv7-gym-98",
    "器具を戻す場所を教えてください。": "sv7-gym-99",
    "週に何回通えますか。": "sv7-gym-100",
    "トイレはどこにありますか。": "sv7-camp-06",
    "シャワーはありますか。": "sv7-camp-07",
    "炊事場はどこですか。": "sv7-camp-08",
    "ゴミは捨てられますか。": "sv7-camp-09",
    "チェックインの開始時間は何時ですか。": "sv7-camp-10",
    "チェックアウトは何時までですか。": "sv7-camp-11",
    "受付はどこですか。": "sv7-camp-12",
    "予約の名前を伝えたいのですが。": "sv7-camp-13",
    "支払いは現金ですか。": "sv7-camp-14",
    "何泊されますか。": "sv7-camp-15",
    "追加の料金はありますか。": "sv7-camp-16",
    "タープを張ってもいいですか。": "sv7-camp-17",
    "焚き火をしてもいいですか。": "sv7-camp-18",
    "直火は禁止ですか。": "sv7-camp-19",
    "焚き火台はレンタルできますか。": "sv7-camp-20",
    "炭はどこで買えますか。": "sv7-camp-21",
    "マッチはありますか。": "sv7-camp-22",
    "着火剤を買いたいのですが。": "sv7-camp-23",
    "火を消す水はどこにありますか。": "sv7-camp-24",
    "火の始末はどうすればいいですか。": "sv7-camp-25",
    "焚き火は何時までですか。": "sv7-camp-26",
    "音は何時まで大丈夫ですか。": "sv7-camp-27",
    "音楽は流してもいいですか。": "sv7-camp-28",
    "大きい声は控えてください。": "sv7-camp-29",
    "隣のサイトに迷惑をかけないようにしましょう。": "sv7-camp-30",
    "この辺でテントを張ってもいいですか。": "sv7-camp-31",
    "ペグを打ってもいいですか。": "sv7-camp-32",
    "地面が硬くてペグが刺さりません。": "sv7-camp-33",
    "風が強くてテントが飛ばされそうです。": "sv7-camp-34",
    "雨でテントが濡れました。": "sv7-camp-35",
    "タープの張り方を教えてもらえますか。": "sv7-camp-36",
    "ライトを貸してもらえますか。": "sv7-camp-37",
    "電池は売っていますか。": "sv7-camp-38",
    "懐中電灯を忘れました。": "sv7-camp-39",
    "虫よけスプレーはどこで買えますか。": "sv7-camp-40",
    "蚊取り線香を持ってきました。": "sv7-camp-41",
    "虫に刺されました。": "sv7-camp-42",
    "山の上は寒いですか。": "sv7-camp-43",
    "夜は何度くらいになりますか。": "sv7-camp-44",
    "毛布は借りられますか。": "sv7-camp-45",
    "ストーブは使ってもいいですか。": "sv7-camp-46",
    "ガスボンベはどこで買えますか。": "sv7-camp-47",
    "バーベキューをしてもいいですか。": "sv7-camp-48",
    "バーベキュー台を借りたいのですが。": "sv7-camp-49",
    "網を替えてもらえますか。": "sv7-camp-50",
    "炭をおこしてもらえますか。": "sv7-camp-51",
    "火がつきません。": "sv7-camp-52",
    "よく燃えていますね。": "sv7-camp-53",
    "何を焼きますか。": "sv7-camp-54",
    "野菜も焼きましょうか。": "sv7-camp-55",
    "塩とこしょうはありますか。": "sv7-camp-56",
    "お皿はありますか。": "sv7-camp-57",
    "まな板を借りられますか。": "sv7-camp-58",
    "洗剤はありますか。": "sv7-camp-59",
    "スポンジは置いてありますか。": "sv7-camp-60",
    "片付けはどうすればいいですか。": "sv7-camp-61",
    "炭はどこに捨てますか。": "sv7-camp-62",
    "灰を捨てる場所はどこですか。": "sv7-camp-63",
    "食材は冷やしておいたほうがいいですか。": "sv7-camp-64",
    "クーラーボックスの氷を買えますか。": "sv7-camp-65",
    "生肉は持ち帰ったほうがいいですか。": "sv7-camp-66",
    "野生動物が出ますか。": "sv7-camp-67",
    "熊が出ると聞きました。": "sv7-camp-68",
    "動物に食べ物をあげないでください。": "sv7-camp-69",
    "ゴミ袋をください。": "sv7-camp-70",
    "音が出るときはどうすればいいですか。": "sv7-camp-71",
    "夜中に声がします。": "sv7-camp-72",
    "応急箱は置いてありますか。": "sv7-camp-73",
    "最寄りの病院を教えてください。": "sv7-camp-74",
    "携帯の電波は届きますか。": "sv7-camp-75",
    "Wi-Fiは使えますか。": "sv7-camp-76",
    "避難経路を確認したいのですが。": "sv7-camp-77",
    "雨が降ってきました。": "sv7-camp-78",
    "雷の音が聞こえます。": "sv7-camp-79",
    "川の水は増えていますか。": "sv7-camp-80",
    "川に入ってもいいですか。": "sv7-camp-81",
    "子供から目を離さないでください。": "sv7-camp-82",
    "火傷をしました。": "sv7-camp-83",
    "指を切ってしまいました。": "sv7-camp-84",
    "テントのペグでけがをしました。": "sv7-camp-85",
    "財布が見つかりません。": "sv7-camp-86",
    "携帯を充電できますか。": "sv7-camp-87",
    "炊事場の蛇口は飲めますか。": "sv7-camp-88",
    "お湯は出ますか。": "sv7-camp-89",
    "お風呂はありますか。": "sv7-camp-90",
    "食べきれなかったので、これ、お持ち帰りできますか。": "pt-1520-ex1",
    "新幹線のチケットを取りました。": "pt-2520-ex1",
    "資料をお送りしました。ご不明な点がございましたら、お知らせください。": "pt-2713-ex1",
    "残してください。いいですよ。": "pt-1521-ex1",
    "明日、何時に出発しますか。": "pt-2521-ex1",
    "サポートしております。何かございましたら、ご連絡ください。": "pt-2714-ex1",
    "お皿、下げてもいいですか。": "pt-1522-ex1",
    "日帰り旅行なので、朝8時に出発しましょう。": "pt-2522-ex1",
    "困ったことがあれば、いつでもご連絡ください。": "pt-2715-ex1",
    "食べ終わりました。お皿を下げてください。": "pt-1523-ex1",
    "買い物に行きます。何時に戻りますか。": "pt-2523-ex1",
    "分からないことがあれば、お気軽にご連絡ください。": "pt-2716-ex1",
    "まだ食べています。ありがとう。": "pt-1524-ex1",
    "午後は空いています。夕方には戻ります。": "pt-2524-ex1",
    "ご質問がある方は、お気軽にお問い合わせください。": "pt-2717-ex1",
    "傘を忘れていますよ。": "pt-1525-ex1",
    "ピクニックに行きます。何を持っていきますか。": "pt-2525-ex1",
    "遠慮しないでください。お気軽にどうぞ。": "pt-2718-ex1",
    "初めて来ました。この店にはルールがありますか。": "pt-1526-ex1",
    "準備をしています。何か持っていくものはありますか。": "pt-2526-ex1",
    "意見があれば、遠慮なくおっしゃってください。": "pt-2719-ex1",
    "現金を持っていません。カードのみですか。": "pt-1527-ex1",
    "お菓子を買います。食べ物を持っていきましょうか。": "pt-2527-ex1",
    "何でも気軽に、ご遠慮なくご相談ください。": "pt-2720-ex1",
    "スマホで払いたいのですが、QR決済はありますか。": "pt-1528-ex1",
    "旅行の予算を考えています。お金はどのくらい必要ですか。": "pt-2528-ex1",
    "お悩みがありましたら、ご相談に乗らせていただきます。": "pt-2721-ex1",
    "800円です。": "pt-1529-ex1",
    "その店、予約は必要ですか。": "pt-2529-ex1",
    "お力になれることがあれば、おっしゃってください。": "pt-2722-ex1",
    "ご合計1,200円になります。": "pt-1530-ex1",
    "人気の店です。予約しておきましょうか。": "pt-2530-ex1",
    "こちらの仕事です。ご協力させていただきます。": "pt-2723-ex1",
    "1,200円お預かりします。": "pt-1531-ex1",
    "予約の電話をします。何名で予約しますか。": "pt-2531-ex1",
    "新商品を準備中です。ご期待ください。": "pt-2724-ex1",
    "800円のお返しです。": "pt-1532-ex1",
    "私と友達です。二人で予約してください。": "pt-2532-ex1",
    "期待していただいて嬉しいです。ご期待に応えられるよう努めます。": "pt-2725-ex1",
    "千円札を出しました。ちょうどです。": "pt-1533-ex1",
    "夕食の予約です。何時で予約しますか。": "pt-2533-ex1",
    "このプロジェクトを成功させるため、尽力いたします。": "pt-2726-ex1",
    "ありがとうございました。またお越しください。": "pt-1534-ex1",
    "何時にしますか。7時でお願いします。": "pt-2534-ex1",
    "これからも精一杯対応させていただきます。": "pt-2727-ex1",
    "ありがとうございました。またお越しくださいませ。": "pt-1535-ex1",
    "週末の旅行、何人で行きますか。": "pt-2535-ex1",
    "ご要望の件は、誠心誠意対応いたします。": "pt-2728-ex1",
    "全部食べました。おいしかったです、ごちそうさまでした。": "pt-1536-ex1",
    "何人で行きますか。三人で行きます。": "pt-2536-ex1",
    "深刻な問題です。誠意をもって対応いたします。": "pt-2729-ex1",
    "とてもよかったです。また予約したいです。": "pt-1537-ex1",
    "いい場所を見つけました。みんなで行きましょう。": "pt-2537-ex1",
    "今後はより丁寧に対応いたします。": "pt-2730-ex1",
    "これが気になります。この料理は何ですか。": "pt-1538-ex1",
    "楽しかったです。友達も誘ってもいいですか。": "pt-2538-ex1",
    "品質は問題ありません。ご安心ください。": "pt-2731-ex1",
    "これは珍しいですね。地元の料理ですか。": "pt-1539-ex1",
    "友達が一緒に来たいそうです。友達を連れていってもいいですか。": "pt-2539-ex1",
    "安全第一です。ご安心いただけますよう、お願いいたします。": "pt-2732-ex1",
    "アレルギーがあります。何が入っていますか。": "pt-1540-ex1",
    "友達を連れていってもいいですか。もちろんです、ぜひ。": "pt-2540-ex1",
    "この件はお任せください。": "pt-2733-ex1",
    "食後に甘いものが食べたいです。甘いものはありますか。": "pt-1541-ex1",
    "一人ですか。ぜひ一緒に行きましょう。": "pt-2541-ex1",
    "この件は任せてください。こちらで対応いたします。": "pt-2734-ex1",
    "食事の後にデザートをください。": "pt-1542-ex1",
    "今日は楽しかったです。また計画しましょう。": "pt-2542-ex1",
    "ホテルはこちらで手配いたします。": "pt-2735-ex1",
    "今はお腹いっぱいです。デザートは別にします。": "pt-1543-ex1",
    "また旅行したいです。次はどこへ行きますか。": "pt-2543-ex1",
    "資料はこちらで準備いたします。": "pt-2736-ex1",
    "お酒はありますか。ビールがいいです。": "pt-1544-ex1",
    "週末、どこかおすすめはありますか。": "pt-2544-ex1",
    "お水はこちらで用意いたします。": "pt-2737-ex1",
    "車できたので、お酒を抜きでお願いします。": "pt-1545-ex1",
    "近くで食べたいです。この辺りでいい場所がありますか。": "pt-2545-ex1",
    "お飲み物をお持ちいたします。": "pt-2738-ex1",
    "みんなで乾杯！": "pt-1546-ex1",
    "どこかおすすめはありますか。この前の店、よかったですよ。": "pt-2546-ex1",
    "ただいま参りますので、お待ちくださいませ。": "pt-2739-ex1",
    "お鍋をお持ちしました。熱いので気をつけてください。": "pt-1547-ex1",
    "あの店おいしかったですね。一緒に行った店、また行きたいです。": "pt-2547-ex1",
    "お呼びでしょうか。ただいま参ります。": "pt-2740-ex1",
    "セットのドリンクです。お飲み物はいかがですか。": "pt-1548-ex1",
    "前に約束したこと、覚えていますか。": "pt-2548-ex1",
    "少々お待ちください。担当者が参ります。": "pt-2741-ex1",
    "お水で大丈夫です。ありがとう。": "pt-1549-ex1",
    "前に話した件ですが、どうなりましたか。": "pt-2549-ex1",
    "確認して、係の者に申し伝えます。": "pt-2742-ex1",
    "すみません、料理はまだですか。": "pt-1550-ex1",
    "旅行の件は決まりましたか。": "pt-2550-ex1",
    "外出中です。社に戻りましたら、ご連絡いたします。": "pt-2743-ex1",
    "注文を確認しました。すぐお持ちします。": "pt-1551-ex1",
    "旅行の日は決まりましたか。まだ決まっていません。": "pt-2551-ex1",
    "申し訳ありません、山田は外出中でございます。": "pt-2744-ex1",
    "お持ちしました。ごゆっくり。": "pt-1552-ex1",
    "来週に決まりました。": "pt-2552-ex1",
    "ただいま席を外しております。": "pt-2745-ex1",
    "すみません、これ違うみたいです。": "pt-1553-ex1",
    "日時が決まったら、決まったら教えてください。": "pt-2553-ex1",
    "ただいま会議中でございます。": "pt-2746-ex1",
    "これ、注文と違います。サラダを頼みました。": "pt-1554-ex1",
    "いつ決まりますか。決まったら連絡します。": "pt-2554-ex1",
    "お電話ありがとうございます。伝言を承ります。": "pt-2747-ex1",
    "すみません、注文はまだですか。": "pt-1555-ex1",
    "念のため確認ですが、明日の10時ですよね。": "pt-2555-ex1",
    "伝えておきます。ご伝言はございますか。": "pt-2748-ex1",
    "席はどちらでも構いません。ありがとうございます。": "pt-1556-ex1",
    "念のため確認ですが、明日の10時で合っていますか。": "pt-2556-ex1",
    "伝えておきます。後ほどこちらから折り返します。": "pt-2749-ex1",
    "すみません、空いている席に座ってもいいですか。": "pt-1557-ex1",
    "明日の10時ですね。合っています。": "pt-2557-ex1",
    "今は席を外しています。折り返しご連絡いたします。": "pt-2750-ex1",
    "すみません、こちらに座ってもいいですか。": "pt-1558-ex1",
    "すみません、合っていません。": "pt-2558-ex1",
    "先ほどお電話をいただきました件です。": "pt-2751-ex1",
    "友達も来るのですが、6人で座れますか。": "pt-1559-ex1",
    "待ち合わせはどこですか。場所は駅で合っていますか。": "pt-2559-ex1",
    "恐れ入りますが、ご用件を伺えますか。": "pt-2752-ex1",
    "話し合いをしたいので、個室はありますか。": "pt-1560-ex1",
    "会議は3時ですか。時間は変わりません。": "pt-2560-ex1",
    "お電話しましたが、お出になりませんでした。": "pt-2753-ex1",
    "テラス席はありますか。外が好きです。": "pt-1561-ex1",
    "当日は大丈夫ですか。変更があれば連絡します。": "pt-2561-ex1",
    "昨日はお会いできませんでした。不在のため、改めてご連絡いたします。": "pt-2754-ex1",
    "二人ですが、相席でもいいですか。": "pt-1562-ex1",
    "すみません、変更がありました。": "pt-2562-ex1",
    "お電話ありがとうございます。お名前を伺ってもよろしいですか。": "pt-2755-ex1",
    "すみません、注文が決まりました。": "pt-1563-ex1",
    "会議の時間が変わりました。": "pt-2563-ex1",
    "どちらの会社ですか。会社名を伺えますか。": "pt-2756-ex1",
    "すみません、まだ決めていません。": "pt-1564-ex1",
    "待ち合わせの場所が変わりました。": "pt-2564-ex1",
    "お名前が聞き取れませんでした。恐れ入りますが、お名前をお聞かせいただけますか。": "pt-2757-ex1",
    "もう少し待ってください。迷っています。": "pt-1565-ex1",
    "旅行の日程が変わりました。": "pt-2565-ex1",
    "戻ったら伝えておきます。": "pt-2758-ex1",
    "見たことがない料理です。これは何の料理ですか。": "pt-1566-ex1",
    "明日の3時、変更で合っています。": "pt-2566-ex1",
    "奥様によろしくお伝えください。": "pt-2759-ex1",
    "名前は聞いたことがあります。初めて食べます。": "pt-1567-ex1",
    "予約できました。当日はよろしくお願いします。": "pt-2567-ex1",
    "部長によろしくお伝えください。": "pt-2760-ex1",
    "初めて食べます。おいしいですか。": "pt-1568-ex1",
    "今日はありがとう。では、また連絡します。": "pt-2568-ex1",
    "では失礼します。ご挨拶をよろしくお伝えください。": "pt-2761-ex1",
    "初めて頼みました。どうやって食べますか。": "pt-1569-ex1",
    "連絡は以上です。": "pt-2569-ex1",
    "聞き取れませんでした。恐れ入りますが、もう一度伺えますか。": "pt-2762-ex1",
    "そのまま食べますか。ソースはかけますか。": "pt-1570-ex1",
    "結果をお知らせします。": "pt-2570-ex1",
    "失礼ですが、恐れ入りますが、お名前を伺えますか。": "pt-2763-ex1",
    "よく混ぜますか。混ぜて食べますか。": "pt-1571-ex1",
    "ご参加お待ちしています。ご連絡お待ちしております。": "pt-2571-ex1",
    "恐れ入りますが、勝手ながら、明日とさせていただきます。": "pt-2764-ex1",
    "そのままですか。つゆにつけて食べますか。": "pt-1572-ex1",
    "遅くまでごめんなさい。おやすみなさい。": "pt-2572-ex1",
    "率直に言いますと、恐れながら申し上げますと、難しいです。": "pt-2765-ex1",
    "初めてなので、おいしい食べ方を教えてください。": "pt-1573-ex1",
    "7時で大丈夫ですか、時間は？": "pt-2573-ex1",
    "全体の話を聞きました。僭越ながら、意見を申し上げます。": "pt-2766-ex1",
    "料理が来ませんね。": "pt-1574-ex1",
    "まずは日にちを一度決めましょう。": "pt-2574-ex1",
    "不躾な質問で恐縮ですが、お年は？": "pt-2767-ex1",
    "少々お待ちいただけますか。ただいま準備中です。": "pt-1575-ex1",
    "まずは日にちと時間を決めましょう。": "pt-2575-ex1",
    "明日でお差し支えありませんか。": "pt-2768-ex1",
    "お待たせいたしました。こちらがご注文の品です。": "pt-1576-ex1",
    "日時は決まりましたね。場所も決めましょう。": "pt-2576-ex1",
    "来週のご都合のほどを伺えますか。": "pt-2769-ex1",
    "こちら、ご注文の品です。ごゆっくりどうぞ。": "pt-1577-ex1",
    "人気の店だから早めに決めたほうがいいですね。": "pt-2577-ex1",
    "ご都合がよろしければ、ご出席ください。": "pt-2770-ex1",
    "お皿お取りいたします。": "pt-1578-ex1",
    "予約が埋まる前に急ぎましょうか。": "pt-2578-ex1",
    "来週の水曜、ご都合をつけていただけますか。": "pt-2771-ex1",
    "冷たいお水を持ってきました。お水のおかわりいかがですか。": "pt-1579-ex1",
    "急がなくてもいいですか。まだ余裕があります。": "pt-2579-ex1",
    "来週の打ち合わせです。お時間のご都合を教えていただけますか。": "pt-2772-ex1",
    "はい、いただけますか。": "pt-1580-ex1",
    "混みそうです。時間に余裕を持って行きましょう。": "pt-2580-ex1",
    "いつでもご都合のいい時間にご連絡ください。": "pt-2773-ex1",
    "大丈夫です、ありがとう。まだあります。": "pt-1581-ex1",
    "来週、何曜日が空いていますか。": "pt-2581-ex1",
    "これからもご指導いただけますと幸いです。": "pt-2774-ex1",
    "ドリンクは別でお願いします。": "pt-1582-ex1",
    "今日会えますか。今日は何時まで大丈夫ですか。": "pt-2582-ex1",
    "新人ですが、ご鞭撻のほどよろしくお願いいたします。": "pt-2775-ex1",
    "お腹が空きました。先にドリンクをお願いします。": "pt-1583-ex1",
    "明日、何時から空いていますか。": "pt-2583-ex1",
    "今後ともご愛顧のほどお願い申し上げます。": "pt-2776-ex1",
    "メニューを決めました。まとめて頼んでもいいですか。": "pt-1584-ex1",
    "最近会っていませんね。久しぶりに会いませんか。": "pt-2584-ex1",
    "何卒、お引き立てのほどお願い申し上げます。": "pt-2777-ex1",
    "すみません、追加で注文できますか。": "pt-1585-ex1",
    "忙しかったですね。久しぶりに飲みませんか。": "pt-2585-ex1",
    "何卒、ご高配を賜りますようお願い申し上げます。": "pt-2778-ex1",
    "おいしかったので、これ、追加でお願いします。": "pt-1586-ex1",
    "ご縁がありましたら、一度食事でもどうですか。": "pt-2586-ex1",
    "何卒、お力添えのほどお願い申し上げます。": "pt-2779-ex1",
    "お水を追加でもらえますか。ありがとうございます。": "pt-1587-ex1",
    "映画に行きたいです。今度の日曜日、暇ですか。": "pt-2587-ex1",
    "何卒、ご指導ご鞭撻のほどお願いいたします。": "pt-2780-ex1",
    "ビール同じお替りをお願いします。": "pt-1588-ex1",
    "参加できそうなら、都合がついたら連絡してください。": "pt-2588-ex1",
    "お忙しいとは存じますが、ご確認ください。": "pt-2781-ex1",
    "食べ終わりました。お勘定をお願いできますか。": "pt-1589-ex1",
    "時間が空いていたら行きます。": "pt-2589-ex1",
    "ご多忙の折恐れ入りますが、ご返信ください。": "pt-2782-ex1",
    "レジで払います。ごちそうさまでした、おいしかったです。": "pt-1590-ex1",
    "行くか決めていません。行けるかどうか確認して連絡します。": "pt-2590-ex1",
    "その点、お含みおきください。": "pt-2783-ex1",
    "この店はいいですね。また来たいと思います。": "pt-1591-ex1",
    "今は忙しいです。日程は後で決めましょう。": "pt-2591-ex1",
    "締め切りにご留意ください。": "pt-2784-ex1",
    "すみません、おトイレをお借りできますか。": "pt-1592-ex1",
    "カレンダーに入れます。日時が決まったら共有します。": "pt-2592-ex1",
    "館内での撮影はお控えいただけますか。": "pt-2785-ex1",
    "半分残ったので、持ち帰りの容器をもらえますか。": "pt-1593-ex1",
    "カレンダーに予定を共有しました。": "pt-2593-ex1",
    "ここでの喫煙はご遠慮いただけますか。": "pt-2786-ex1",
    "もったいないので、残りを持ち帰りたいです。": "pt-1594-ex1",
    "金曜日の予定、カレンダーに入れておきました。": "pt-2594-ex1",
    "このイベントです。ご協力のほどお願いいたします。": "pt-2787-ex1",
    "子どもが食べるので、これは辛さ控えめにできますか。": "pt-1595-ex1",
    "後ほど正式な招待状を送ります。": "pt-2595-ex1",
    "ぜひご出席ください。ご参加いただけますと幸いです。": "pt-2788-ex1",
    "パクチーが苦手なので、パクチーなしでお願いできますか。": "pt-1596-ex1",
    "日時は決まりました。場所は決まりましたか。": "pt-2596-ex1",
    "式典があります。ご出席いただけますようお願い申し上げます。": "pt-2789-ex1",
    "きのこが苦手なので、きのこは抜いてもらえますか。": "pt-1597-ex1",
    "どこがいいですか。場所の候補はありますか。": "pt-2597-ex1",
    "事前にご登録をお願いします。": "pt-2790-ex1",
    "卵のアレルギーがあります。アレルギー対応はしてもらえますか。": "pt-1598-ex1",
    "店はお任せください。場所はこちらで探します。": "pt-2598-ex1",
    "急ぎません。お戻りになったらお知らせください。": "pt-2791-ex1",
    "肉を食べません。ベジタリアン向けの料理はありますか。": "pt-1599-ex1",
    "一応確認ですが、変更がなければ、この予定で進めます。": "pt-2599-ex1",
    "お読みになったら、ご確認のうえ、ご返信いただけますか。": "pt-2792-ex1",
    "メニューに「一番人気」とありますが、一番人気はどれですか。": "pt-1600-ex1",
    "遅れたら連絡します。当日の連絡先はこちらです。": "pt-2600-ex1",
    "お見積りを送りました。ご検討いただけますと幸いです。": "pt-2793-ex1",
    "すみません、これいくらですか。": "pt-1601-ex1",
    "診察券を受付でお見せください。": "pt-3201-ex1",
    "ご紹介いただきました。一度お話しできればと思い、ご連絡いたしました。": "pt-2794-ex1",
    "これとこれと、これで全部でいくらですか。": "pt-1602-ex1",
    "保険証を受付でお見せください。": "pt-3202-ex1",
    "突然のご連絡で恐れ入ります。山田と申します。": "pt-2795-ex1",
    "送料も合わせていくらですか。": "pt-1603-ex1",
    "問診票を受付でお見せください。": "pt-3203-ex1",
    "初めてご連絡いたします。リンと申します。": "pt-2796-ex1",
    "表示は税込みですか。": "pt-1604-ex1",
    "処方箋を受付でお見せください。": "pt-3204-ex1",
    "お待ちしています。ご返信のほどよろしくお願いいたします。": "pt-2797-ex1",
    "この値段は税別ですか。": "pt-1605-ex1",
    "検査結果を受付でお見せください。": "pt-3205-ex1",
    "書類を送付しました。以上、ご確認のほどお願い申し上げます。": "pt-2798-ex1",
    "うーん、少し高いですね。もう少し安くなりませんか。": "pt-1606-ex1",
    "診断書を受付でお見せください。": "pt-3206-ex1",
    "この書類です。恐れ入りますが、こちらをご覧いただけますか。": "pt-2799-ex1",
    "学生なんですが、もう少し安くなりませんか。": "pt-1607-ex1",
    "紹介状を受付でお見せください。": "pt-3207-ex1",
    "工事中です。ご不便をおかけしますが、よろしくお願いいたします。": "pt-2800-ex1",
    "安いですね！買います。": "pt-1608-ex1",
    "領収書を受付でお見せください。": "pt-3208-ex1",
    "荷物が重くて運べません。すみません、助けていただけますか。": "pt-2801-ex1",
    "このセット、お得ですね。二つ買います。": "pt-1609-ex1",
    "お薬手帳を受付でお見せください。": "pt-3209-ex1",
    "英語が通じなくて困っています。すみません、少し困っています。": "pt-2802-ex1",
    "すみません、この道具は何に使いますか。": "pt-1610-ex1",
    "予約票を受付でお見せください。": "pt-3210-ex1",
    "すみません、手伝っていただけますか。": "pt-2803-ex1",
    "お菓子のコーナーはどこですか。": "pt-1611-ex1",
    "診察券がどこにあるか受付で聞きました。": "pt-3211-ex1",
    "すみません、ちょっと教えていただけますか。": "pt-2804-ex1",
    "見ているだけです。ありがとう。": "pt-1612-ex1",
    "問診票がどこにあるか受付で聞きました。": "pt-3212-ex1",
    "すみません、英語を話せる人はいますか。": "pt-2805-ex1",
    "それ、見せてください。": "pt-1613-ex1",
    "処方箋がどこにあるか受付で聞きました。": "pt-3213-ex1",
    "日本語が難しいです。英語が分かる方はいますか。": "pt-2806-ex1",
    "そのかばん、見せてもらえますか。": "pt-1614-ex1",
    "検査結果がどこにあるか受付で聞きました。": "pt-3214-ex1",
    "すみません、英語でお願いできますか。": "pt-2807-ex1",
    "すみません、このかばん、手に取ってもいいですか。": "pt-1615-ex1",
    "診断書がどこにあるか受付で聞きました。": "pt-3215-ex1",
    "漢字が分からないので、書いていただけますか。": "pt-2808-ex1",
    "これは試着してもいいですか。": "pt-1616-ex1",
    "紹介状がどこにあるか受付で聞きました。": "pt-3216-ex1",
    "住所が聞き取れませんでした。ここに書いてください。": "pt-2809-ex1",
    "すみません、試着室はどこですか。": "pt-1617-ex1",
    "領収書がどこにあるか受付で聞きました。": "pt-3217-ex1",
    "すみません、分かりません。": "pt-2810-ex1",
    "これはMサイズですか。違うサイズですか。": "pt-1618-ex1",
    "お薬手帳がどこにあるか受付で聞きました。": "pt-3218-ex1",
    "すみません、ちょっと分かりません。": "pt-2811-ex1",
    "これ、少しきついので大きいサイズはありますか。": "pt-1619-ex1",
    "予約票がどこにあるか受付で聞きました。": "pt-3219-ex1",
    "すみません、聞こえません。": "pt-2812-ex1",
    "これ、少し大きいので小さいサイズはありますか。": "pt-1620-ex1",
    "診察券を忘れずに持ってきました。": "pt-3220-ex1",
    "すみません、もう少し大きな声でお願いします。": "pt-2813-ex1",
    "この形で別の色はありますか。": "pt-1621-ex1",
    "保険証を忘れずに持ってきました。": "pt-3221-ex1",
    "危ない！下がってください！": "pt-2814-ex1",
    "このシャツの黒はありますか。": "pt-1622-ex1",
    "問診票を忘れずに持ってきました。": "pt-3222-ex1",
    "大丈夫ですか、けがはありませんか。": "pt-2815-ex1",
    "すみません、これを着てみてもいいですか。": "pt-1623-ex1",
    "処方箋を忘れずに持ってきました。": "pt-3223-ex1",
    "けがをしました。助けてください。": "pt-2816-ex1",
    "着てみました。サイズはどうですか。": "pt-1624-ex1",
    "検査結果を忘れずに持ってきました。": "pt-3224-ex1",
    "血が出ています。病院はどこですか。": "pt-2817-ex1",
    "この靴、サイズがぴったりです。": "pt-1625-ex1",
    "診断書を忘れずに持ってきました。": "pt-3225-ex1",
    "すみません、倒れている人がいます。": "pt-2818-ex1",
    "この靴、ちょっと大きいです。": "pt-1626-ex1",
    "紹介状を忘れずに持ってきました。": "pt-3226-ex1",
    "けがです。救急車を呼んでください。": "pt-2819-ex1",
    "この上着、ちょっと小さいです。": "pt-1627-ex1",
    "領収書を忘れずに持ってきました。": "pt-3227-ex1",
    "けがをしました。救急車を呼んでいただけますか。": "pt-2820-ex1",
    "迷ったけど、これにします。": "pt-1628-ex1",
    "予約票を忘れずに持ってきました。": "pt-3228-ex1",
    "火事です。119番に電話してください。": "pt-2821-ex1",
    "とても気に入ったので、これを買います。": "pt-1629-ex1",
    "診察券がない場合は受付で相談してください。": "pt-3229-ex1",
    "財布がなくなりました。警察を呼んでください。": "pt-2822-ex1",
    "もう少し考えます。ありがとう。": "pt-1630-ex1",
    "保険証がない場合は受付で相談してください。": "pt-3230-ex1",
    "盗まれたかもしれません。警察を呼んでいただけますか。": "pt-2823-ex1",
    "もう少し考えるので、また後で来ます。": "pt-1631-ex1",
    "問診票がない場合は受付で相談してください。": "pt-3231-ex1",
    "事件です。110番に電話してください。": "pt-2824-ex1",
    "やっぱりやめます。すみません。": "pt-1632-ex1",
    "処方箋がない場合は受付で相談してください。": "pt-3232-ex1",
    "近くの病院はどこですか。": "pt-2825-ex1",
    "昨日買ったものを返品したいのですが。": "pt-1633-ex1",
    "検査結果がない場合は受付で相談してください。": "pt-3233-ex1",
    "すみません、救急外来はどこですか。": "pt-2826-ex1",
    "サイズが合わなかったのですが、返品できますか。": "pt-1634-ex1",
    "診断書がない場合は受付で相談してください。": "pt-3234-ex1",
    "夜なので、救急病院はどこですか。": "pt-2827-ex1",
    "サイズ違いで交換はできますか。": "pt-1635-ex1",
    "紹介状がない場合は受付で相談してください。": "pt-3235-ex1",
    "この近くの薬局はどこですか。": "pt-2828-ex1",
    "返品は何日以内ですか。一週間以内ですか。": "pt-1636-ex1",
    "領収書がない場合は受付で相談してください。": "pt-3236-ex1",
    "頭が痛くて薬が欲しいです。近くに薬局はありますか。": "pt-2829-ex1",
    "返品のとき、レシートは必要ですか。": "pt-1637-ex1",
    "お薬手帳がない場合は受付で相談してください。": "pt-3237-ex1",
    "風邪薬が欲しいです。この薬をください。": "pt-2830-ex1",
    "返品したいです。こちらのレシートです。": "pt-1638-ex1",
    "予約票がない場合は受付で相談してください。": "pt-3238-ex1",
    "熱と咳があります。風邪薬はありますか。": "pt-2831-ex1",
    "すみません、袋をください。": "pt-1639-ex1",
    "診察券を一枚いただけますか。": "pt-3239-ex1",
    "頭が痛いです。頭痛薬はありますか。": "pt-2832-ex1",
    "袋はいりません。自分で持ちます。": "pt-1640-ex1",
    "保険証を一枚いただけますか。": "pt-3240-ex1",
    "もう3回目ですね。薬を飲みましたか。": "pt-2833-ex1",
    "荷物が入らないので、大きい袋をください。": "pt-1641-ex1",
    "問診票を一枚いただけますか。": "pt-3241-ex1",
    "すみません、水をください。": "pt-2834-ex1",
    "プレゼントなので、別々の袋でお願いします。": "pt-1642-ex1",
    "処方箋を一枚いただけますか。": "pt-3242-ex1",
    "すみません、お手洗いはどこですか。": "pt-2836-ex1",
    "誕生日なので、プレゼント用にしてください。": "pt-1643-ex1",
    "検査結果を一枚いただけますか。": "pt-3243-ex1",
    "駅は広いですね。トイレが見つかりません。": "pt-2837-ex1",
    "これ、ラッピングできますか。": "pt-1644-ex1",
    "紹介状を一枚いただけますか。": "pt-3244-ex1",
    "すみません、迷子になりました。": "pt-2838-ex1",
    "観光で来たのですが、免税できますか。": "pt-1645-ex1",
    "お薬手帳を一枚いただけますか。": "pt-3245-ex1",
    "電車を降りたら、財布をなくしました。": "pt-2839-ex1",
    "免税のとき、パスポートを見せればいいですか。": "pt-1646-ex1",
    "予約票を一枚いただけますか。": "pt-3246-ex1",
    "財布を盗まれました。警察に連絡したいです。": "pt-2840-ex1",
    "免税で、税抜きでお願いします。": "pt-1647-ex1",
    "診察券をなくしたので受付に伝えました。": "pt-3247-ex1",
    "席を立ったら、かばんをなくしました。": "pt-2841-ex1",
    "この商品、割引はありますか。": "pt-1648-ex1",
    "問診票をなくしたので受付に伝えました。": "pt-3248-ex1",
    "充電が切れました。いや、携帯をなくしました。": "pt-2842-ex1",
    "今、セール中ですか。": "pt-1649-ex1",
    "処方箋をなくしたので受付に伝えました。": "pt-3249-ex1",
    "かばんごと、パスポートを盗られました。": "pt-2843-ex1",
    "このお店、ポイントカードはありますか。": "pt-1650-ex1",
    "検査結果をなくしたので受付に伝えました。": "pt-3250-ex1",
    "駅で落とし物をしました。": "pt-2844-ex1",
    "このポイントは使えますか。": "pt-1651-ex1",
    "診断書をなくしたので受付に伝えました。": "pt-3251-ex1",
    "さっきまでここにあったのに、ここに置き忘れました。": "pt-2845-ex1",
    "お会計のとき、ポイントを付けたいです。": "pt-1652-ex1",
    "紹介状をなくしたので受付に伝えました。": "pt-3252-ex1",
    "電車に忘れ物をしました。": "pt-2846-ex1",
    "すみません、レジはどこですか。": "pt-1653-ex1",
    "領収書をなくしたので受付に伝えました。": "pt-3253-ex1",
    "すみません、探していただけますか。": "pt-2847-ex1",
    "現金がないのですが、カードで大丈夫ですか。": "pt-1654-ex1",
    "お薬手帳をなくしたので受付に伝えました。": "pt-3254-ex1",
    "一人では見つかりません。一緒に探していただけますか。": "pt-2848-ex1",
    "ここでICカードで払えますか。": "pt-1655-ex1",
    "予約票をなくしたので受付に伝えました。": "pt-3255-ex1",
    "すみません、交番はどこですか。": "pt-2849-ex1",
    "財布を忘れたので、スマホで払えますか。": "pt-1656-ex1",
    "診察券を確認してから待合室で待ちます。": "pt-3256-ex1",
    "道を聞きたいです。この近くに交番はありますか。": "pt-2850-ex1",
    "すみません、PayPayは使えますか。": "pt-1657-ex1",
    "保険証を確認してから待合室で待ちます。": "pt-3257-ex1",
    "届けを出したいです。警察署はどこですか。": "pt-2851-ex1",
    "この店でクレジットカードは使えますか。": "pt-1658-ex1",
    "問診票を確認してから待合室で待ちます。": "pt-3258-ex1",
    "財布を盗られました。盗難の届けを出したいです。": "pt-2852-ex1",
    "少し高いので、分割はできますか。": "pt-1659-ex1",
    "処方箋を確認してから待合室で待ちます。": "pt-3259-ex1",
    "保険に使いたいので、紛失届を出したいのですが。": "pt-2853-ex1",
    "カードで一括で払います。": "pt-1660-ex1",
    "検査結果を確認してから待合室で待ちます。": "pt-3260-ex1",
    "保険のために届け出は必要ですか。": "pt-2854-ex1",
    "カードがだめなら、現金のみですか。": "pt-1661-ex1",
    "診断書を確認してから待合室で待ちます。": "pt-3261-ex1",
    "交番で教えてもらいたいです。遺失物センターはどこですか。": "pt-2855-ex1",
    "一万円札で払えますか。": "pt-1662-ex1",
    "紹介状を確認してから待合室で待ちます。": "pt-3262-ex1",
    "落としたものを探しています。落とし物の窓口はどこですか。": "pt-2856-ex1",
    "お札しかないのですが、小銭はありますか。": "pt-1663-ex1",
    "領収書を確認してから待合室で待ちます。": "pt-3263-ex1",
    "これが私のものです。名前が書いてあります。": "pt-2857-ex1",
    "すみません、小銭がありません。": "pt-1664-ex1",
    "お薬手帳を確認してから待合室で待ちます。": "pt-3264-ex1",
    "僕のかばんです。名前が書いてあります。": "pt-2858-ex1",
    "少しお待ちください。お釣りを用意します。": "pt-1665-ex1",
    "予約票を確認してから待合室で待ちます。": "pt-3265-ex1",
    "大事なかばんです。中にパスポートが入っています。": "pt-2859-ex1",
    "千円札を出しました。お釣りをください。": "pt-1666-ex1",
    "診察券を写真に撮って家族に送りました。": "pt-3266-ex1",
    "黒い財布をなくしました。": "pt-2860-ex1",
    "お釣りは大丈夫です。ありがとう。": "pt-1667-ex1",
    "保険証を写真に撮って家族に送りました。": "pt-3267-ex1",
    "なくしたのは、茶色のかばんです。": "pt-2861-ex1",
    "すみません、お釣りを間違えていませんか。": "pt-1668-ex1",
    "問診票を写真に撮って家族に送りました。": "pt-3268-ex1",
    "小さいかばんです。サイズはこれくらいです。": "pt-2862-ex1",
    "お釣りが合わない気がします。もう一度数えてもらえますか。": "pt-1669-ex1",
    "処方箋を写真に撮って家族に送りました。": "pt-3269-ex1",
    "落とし物ですね。どこで落としましたか。": "pt-2863-ex1",
    "レシートは大丈夫です。ありがとう。": "pt-1670-ex1",
    "検査結果を写真に撮って家族に送りました。": "pt-3270-ex1",
    "困りましたね。いつなくしましたか。": "pt-2864-ex1",
    "会社に出すので、領収書をお願いします。": "pt-1671-ex1",
    "診断書を写真に撮って家族に送りました。": "pt-3271-ex1",
    "いつですか。たぶん電車の中です。": "pt-2865-ex1",
    "領収書の宛名をお願いします。": "pt-1672-ex1",
    "紹介状を写真に撮って家族に送りました。": "pt-3272-ex1",
    "どこでですか。駅に忘れました。": "pt-2866-ex1",
    "宛名はここに書きますので。": "pt-1673-ex1",
    "領収書を写真に撮って家族に送りました。": "pt-3273-ex1",
    "その財布は見つかりましたか。": "pt-2867-ex1",
    "このお茶はどこで作られたものですか。": "pt-1674-ex1",
    "お薬手帳を写真に撮って家族に送りました。": "pt-3274-ex1",
    "見つかりました。ありがとうございます。": "pt-2868-ex1",
    "この包丁は日本製ですか。": "pt-1675-ex1",
    "予約票を写真に撮って家族に送りました。": "pt-3275-ex1",
    "まだ見つかりませんでした。": "pt-2869-ex1",
    "このセーターは素材は何ですか。": "pt-1676-ex1",
    "診察券のコピーを二枚お願いします。": "pt-3276-ex1",
    "昨日届けましたが、まだ見つかりません。": "pt-2870-ex1",
    "このかばんは長持ちしますか。": "pt-1677-ex1",
    "保険証のコピーを二枚お願いします。": "pt-3277-ex1",
    "見つかったら、連絡先を教えてください。": "pt-2871-ex1",
    "この靴はお手入れは簡単ですか。": "pt-1678-ex1",
    "問診票のコピーを二枚お願いします。": "pt-3278-ex1",
    "この番号に、見つかったら連絡をお願いします。": "pt-2872-ex1",
    "この家電、保証はありますか。": "pt-1679-ex1",
    "処方箋のコピーを二枚お願いします。": "pt-3279-ex1",
    "見つかったら、この番号に連絡してください。": "pt-2873-ex1",
    "保証はありますか。保証書をください。": "pt-1680-ex1",
    "検査結果のコピーを二枚お願いします。": "pt-3280-ex1",
    "助けて！だれか！": "pt-2874-ex1",
    "この機械の使い方が分かりません。説明書はありますか。": "pt-1681-ex1",
    "診断書のコピーを二枚お願いします。": "pt-3281-ex1",
    "川に落ちました。だれか助けてください。": "pt-2875-ex1",
    "初めて見たのですが、この商品は人気ですか。": "pt-1682-ex1",
    "紹介状のコピーを二枚お願いします。": "pt-3282-ex1",
    "財布を取られた！警察を呼んで！": "pt-2876-ex1",
    "これ、傷があるんですが同じものは他にありますか。": "pt-1683-ex1",
    "領収書のコピーを二枚お願いします。": "pt-3283-ex1",
    "泥棒！財布を取られた！": "pt-2877-ex1",
    "このサイズの在庫はありますか。": "pt-1684-ex1",
    "お薬手帳のコピーを二枚お願いします。": "pt-3284-ex1",
    "犯人は逃げました。": "pt-2878-ex1",
    "この色、在庫切れですか。": "pt-1685-ex1",
    "予約票のコピーを二枚お願いします。": "pt-3285-ex1",
    "犯人の特徴を教えてください。": "pt-2879-ex1",
    "在庫がないんですが、入荷はいつですか。": "pt-1686-ex1",
    "診察券をもらえる場所を聞きました。": "pt-3286-ex1",
    "犯人はどんな人でしたか。背の高い男の人でした。": "pt-2880-ex1",
    "今日お金がないので、取り置きできますか。": "pt-1687-ex1",
    "保険証をもらえる場所を聞きました。": "pt-3287-ex1",
    "だれでしたか。若い女の人でした。": "pt-2881-ex1",
    "3日間取り置きできますか。": "pt-1688-ex1",
    "問診票をもらえる場所を聞きました。": "pt-3288-ex1",
    "服装は？黒い服を着ていました。": "pt-2882-ex1",
    "重いので、配送はできますか。": "pt-1689-ex1",
    "処方箋をもらえる場所を聞きました。": "pt-3289-ex1",
    "警察が来るまで、ここで待っています。": "pt-2883-ex1",
    "大阪まで配送はできますか。送料はいくらですか。": "pt-1690-ex1",
    "検査結果をもらえる場所を聞きました。": "pt-3290-ex1",
    "けがをしています。動かないでください。": "pt-2884-ex1",
    "東京まで何日で届きますか。": "pt-1691-ex1",
    "診断書をもらえる場所を聞きました。": "pt-3291-ex1",
    "息が苦しい？大丈夫、落ち着いて。": "pt-2885-ex1",
    "午前中に頼めば今日届きますか。": "pt-1692-ex1",
    "紹介状をもらえる場所を聞きました。": "pt-3292-ex1",
    "助けが来ます。大丈夫です。": "pt-2886-ex1",
    "これを海外に送れますか。": "pt-1693-ex1",
    "領収書をもらえる場所を聞きました。": "pt-3293-ex1",
    "友達が気を失いました。": "pt-2887-ex1",
    "配送でお願いします。住所はこちらです。": "pt-1694-ex1",
    "お薬手帳をもらえる場所を聞きました。": "pt-3294-ex1",
    "倒れています。息をしていません。": "pt-2888-ex1",
    "配達の連絡先は、電話番号はこちらです。": "pt-1695-ex1",
    "予約票をもらえる場所を聞きました。": "pt-3295-ex1",
    "呼んでも返事がありません。意識がありません。": "pt-2889-ex1",
    "ホテルで受け取れますか。現地で受け取れますか。": "pt-1696-ex1",
    "診察券を書く場所は記入台の横です。": "pt-3296-ex1",
    "糖尿病の持病があります。": "pt-2890-ex1",
    "ネットで注文しました。店頭受け取りはできますか。": "pt-1697-ex1",
    "保険証を書く場所は記入台の横です。": "pt-3297-ex1",
    "持病があります。この薬を飲んでいます。": "pt-2891-ex1",
    "予約した者ですが、ここで受け取れますか。": "pt-1698-ex1",
    "問診票を書く場所は記入台の横です。": "pt-3298-ex1",
    "頭が痛いです。痛み止めはありますか。": "pt-2892-ex1",
    "すみません、荷物をください。": "pt-1699-ex1",
    "処方箋を書く場所は記入台の横です。": "pt-3299-ex1",
    "気分が悪いです。吐き気がします。": "pt-2893-ex1",
    "注文番号はこの番号です。": "pt-1700-ex1",
    "検査結果を書く場所は記入台の横です。": "pt-3300-ex1",
    "急に立ち上がったら、めまいがします。": "pt-2894-ex1",
    "靴のサイズが分からないので、測ってもらえますか。": "pt-1701-ex1",
    "診断書を書く場所は記入台の横です。": "pt-3301-ex1",
    "朝から胸が痛いです。": "pt-2895-ex1",
    "このシャツは洗濯できますか。": "pt-1702-ex1",
    "紹介状を書く場所は記入台の横です。": "pt-3302-ex1",
    "走った後から、息が苦しいです。": "pt-2896-ex1",
    "このセーターは洗濯機で洗えますか。": "pt-1703-ex1",
    "領収書を書く場所は記入台の横です。": "pt-3303-ex1",
    "喉が渇きました。水を飲みたいです。": "pt-2897-ex1",
    "このジーンズ、色落ちしますか。": "pt-1704-ex1",
    "お薬手帳を書く場所は記入台の横です。": "pt-3304-ex1",
    "足をひねりました。立つことができません。": "pt-2898-ex1",
    "この綿のシャツ、縮みますか。": "pt-1705-ex1",
    "予約票を書く場所は記入台の横です。": "pt-3305-ex1",
    "痛くて、歩くことができません。": "pt-2899-ex1",
    "試着しました。これ、似合いますか。": "pt-1706-ex1",
    "診察券の期限を確認しておきます。": "pt-3306-ex1",
    "足が不自由です。車いすが必要です。": "pt-2900-ex1",
    "その色、似合いますよ。": "pt-1707-ex1",
    "保険証の期限を確認しておきます。": "pt-3307-ex1",
    "英語が心配です。英語の話せる医者を探しています。": "pt-2901-ex1",
    "赤と青なら、こっちのほうがいいですよ。": "pt-1708-ex1",
    "問診票の期限を確認しておきます。": "pt-3308-ex1",
    "受付で聞かれました。保険証はありますか。": "pt-2902-ex1",
    "比べてみて、こっちにします。": "pt-1709-ex1",
    "処方箋の期限を確認しておきます。": "pt-3309-ex1",
    "旅行保険です。海外保険に入っています。": "pt-2903-ex1",
    "気に入ったので両方ください。": "pt-1710-ex1",
    "検査結果の期限を確認しておきます。": "pt-3310-ex1",
    "日本の保険は使えますか。": "pt-2904-ex1",
    "とりあえず一つだけください。": "pt-1711-ex1",
    "診断書の期限を確認しておきます。": "pt-3311-ex1",
    "保険のために診断書をください。": "pt-2905-ex1",
    "まとめて買うと、二つでいくらですか。": "pt-1712-ex1",
    "紹介状の期限を確認しておきます。": "pt-3312-ex1",
    "飲み方が分かりません。薬の説明をお願いします。": "pt-2906-ex1",
    "10個買いたいのですが、まとめ買いで安くなりますか。": "pt-1713-ex1",
    "領収書の期限を確認しておきます。": "pt-3313-ex1",
    "いつ飲みますか。この薬は食後に飲みます。": "pt-2907-ex1",
    "この日本にありますか。現品をください。": "pt-1714-ex1",
    "お薬手帳の期限を確認しておきます。": "pt-3314-ex1",
    "この薬は一日何回飲みますか。": "pt-2908-ex1",
    "他の店も見たいので、もう少し見てみます。": "pt-1715-ex1",
    "予約票の期限を確認しておきます。": "pt-3315-ex1",
    "朝・昼・夜、一日三回です。": "pt-2909-ex1",
    "お買い上げありがとうございました。またお越しください。": "pt-1716-ex1",
    "診察券を忘れたので家に取りに帰ります。": "pt-3316-ex1",
    "薬を出す前に、薬のアレルギーがあります。": "pt-2910-ex1",
    "いらっしゃいませ。何かお探しですか。": "pt-1717-ex1",
    "保険証を忘れたので家に取りに帰ります。": "pt-3317-ex1",
    "妊娠しています。薬は大丈夫ですか。": "pt-2911-ex1",
    "声をかけていただいてありがとうございます。大丈夫です、見ているだけです。": "pt-1718-ex1",
    "問診票を忘れたので家に取りに帰ります。": "pt-3318-ex1",
    "地図を使いたいです。この近くにWi-Fiはありますか。": "pt-2912-ex1",
    "これがいいです。これをください、お願いします。": "pt-1719-ex1",
    "処方箋を忘れたので家に取りに帰ります。": "pt-3319-ex1",
    "すみません、充電させてもらえますか。": "pt-2913-ex1",
    "迷いましたが、すみません、これください。": "pt-1720-ex1",
    "検査結果を忘れたので家に取りに帰ります。": "pt-3320-ex1",
    "すみません、電話を借りてもいいですか。": "pt-2914-ex1",
    "すみません、これ汚れています。": "pt-1721-ex1",
    "診断書を忘れたので家に取りに帰ります。": "pt-3321-ex1",
    "携帯が使えません。電話を使わせていただけますか。": "pt-2915-ex1",
    "すみません、これは傷があります。": "pt-1722-ex1",
    "紹介状を忘れたので家に取りに帰ります。": "pt-3322-ex1",
    "連絡したいのに、携帯の電池が切れました。": "pt-2916-ex1",
    "これは傷があります。新品はありますか。": "pt-1723-ex1",
    "領収書を忘れたので家に取りに帰ります。": "pt-3323-ex1",
    "ここは山の中です。電波がありません。": "pt-2917-ex1",
    "確認しました。これで大丈夫です。": "pt-1724-ex1",
    "お薬手帳を忘れたので家に取りに帰ります。": "pt-3324-ex1",
    "このカフェは、ここはWi-Fiがありますか。": "pt-2918-ex1",
    "一万円を崩してもらえますか。": "pt-1725-ex1",
    "予約票を忘れたので家に取りに帰ります。": "pt-3325-ex1",
    "Wi-Fiのパスワードを教えていただけますか。": "pt-2919-ex1",
    "ここで両替できますか。": "pt-1726-ex1",
    "診察券を明日持ってきます。": "pt-3326-ex1",
    "ホテルに行きたいです。この住所を探しています。": "pt-2920-ex1",
    "この近くにATMはありますか。": "pt-1727-ex1",
    "保険証を明日持ってきます。": "pt-3327-ex1",
    "この写真の店です。ここへの行き方を教えてください。": "pt-2921-ex1",
    "両替の手数料はいくらですか。": "pt-1728-ex1",
    "問診票を明日持ってきます。": "pt-3328-ex1",
    "空港に行きたいです。この電車で合っていますか。": "pt-2922-ex1",
    "現金がないので、キャッシュレスで払えますか。": "pt-1729-ex1",
    "処方箋を明日持ってきます。": "pt-3329-ex1",
    "乗る電車を間違えたかもしれません。": "pt-2923-ex1",
    "カードが不可なら、現金しか使えませんか。": "pt-1730-ex1",
    "検査結果を明日持ってきます。": "pt-3330-ex1",
    "乗り過ごしました。どうしたらいいですか。": "pt-2924-ex1",
    "この自販機はおつりは出ますか。": "pt-1731-ex1",
    "診断書を明日持ってきます。": "pt-3331-ex1",
    "乗り越しました。どうすればいいですか。": "pt-2925-ex1",
    "お金を入れて、ボタンを押してください。": "pt-1732-ex1",
    "紹介状を明日持ってきます。": "pt-3332-ex1",
    "困ったな、どうしたらいい？": "pt-2926-ex1",
    "すみません、お金が入りません。": "pt-1733-ex1",
    "領収書を明日持ってきます。": "pt-3333-ex1",
    "すみません、助言をいただけますか。": "pt-2927-ex1",
    "この機械が動きません。": "pt-1734-ex1",
    "お薬手帳を明日持ってきます。": "pt-3334-ex1",
    "すみません、相談したいことがあります。": "pt-2928-ex1",
    "すみません、これ動きません。": "pt-1735-ex1",
    "予約票を明日持ってきます。": "pt-3335-ex1",
    "悩んでいます。ちょっと相談に乗ってもらえますか。": "pt-2929-ex1",
    "動かないんですが、これは故障中ですか。": "pt-1736-ex1",
    "診察券に英語の説明があるか確認しました。": "pt-3336-ex1",
    "少し話を聞いていただけますか。": "pt-2930-ex1",
    "不良品だったので、返金してもらえますか。": "pt-1737-ex1",
    "保険証に英語の説明があるか確認しました。": "pt-3337-ex1",
    "すみません、ちょっと大変なことになりました。": "pt-2931-ex1",
    "間違えて買いました。返金できますか。": "pt-1738-ex1",
    "問診票に英語の説明があるか確認しました。": "pt-3338-ex1",
    "実は、困っています。": "pt-2932-ex1",
    "注文をキャンセルしたいのですが。": "pt-1739-ex1",
    "処方箋に英語の説明があるか確認しました。": "pt-3339-ex1",
    "今日、行くところがありません。": "pt-2933-ex1",
    "クレームではありませんが、一点確認させてください。": "pt-1740-ex1",
    "検査結果に英語の説明があるか確認しました。": "pt-3340-ex1",
    "財布はあるのに、お金をなくしました。": "pt-2934-ex1",
    "注文したのと色が違いました。すみません、これ違います。": "pt-1741-ex1",
    "診断書に英語の説明があるか確認しました。": "pt-3341-ex1",
    "すみません、両替してもらえますか。": "pt-2935-ex1",
    "呼ばれたので来ました。これは私のですか。": "pt-1742-ex1",
    "紹介状に英語の説明があるか確認しました。": "pt-3342-ex1",
    "両替したいです。この近くに銀行はありますか。": "pt-2936-ex1",
    "金額が違うようです。もう一度確認してもらえますか。": "pt-1743-ex1",
    "領収書に英語の説明があるか確認しました。": "pt-3343-ex1",
    "パスポートをなくしました。大使館の場所を教えてください。": "pt-2937-ex1",
    "返品をお願いします。レシートはこちらです。": "pt-1744-ex1",
    "お薬手帳に英語の説明があるか確認しました。": "pt-3344-ex1",
    "助けが必要です。領事館はどこですか。": "pt-2938-ex1",
    "番号札をもらいました。ここで待っていればいいですか。": "pt-1745-ex1",
    "予約票に英語の説明があるか確認しました。": "pt-3345-ex1",
    "家族に連絡したいです。緊急連絡先はどこですか。": "pt-2939-ex1",
    "すみません、順番を待っています。": "pt-1746-ex1",
    "診察券を今日中にいただきたいです。": "pt-3346-ex1",
    "事故に遭いました。家族に連絡したいです。": "pt-2940-ex1",
    "順番待ちですか。番号札をください。": "pt-1747-ex1",
    "保険証を今日中にいただきたいです。": "pt-3347-ex1",
    "助けが必要です。お願いします。": "pt-2941-ex1",
    "すみません、呼ばれた気がします。": "pt-1748-ex1",
    "問診票を今日中にいただきたいです。": "pt-3348-ex1",
    "けが人がいます。誰か来てください。": "pt-2942-ex1",
    "ずいぶん待ちました。順番が来ましたか。": "pt-1749-ex1",
    "処方箋を今日中にいただきたいです。": "pt-3349-ex1",
    "今調べています。しばらく待っていただけますか。": "pt-2943-ex1",
    "お呼び出しのとき、お名前をお呼びします。": "pt-1750-ex1",
    "検査結果を今日中にいただきたいです。": "pt-3350-ex1",
    "繋がりませんでした。もう一度試していただけますか。": "pt-2944-ex1",
    "順番まで少しお待ちください。こちらでお待ちください。": "pt-1751-ex1",
    "診断書を今日中にいただきたいです。": "pt-3351-ex1",
    "その店です。写真を見せていただけますか。": "pt-2945-ex1",
    "袋に入れますね。どちらでお支払いですか。": "pt-1752-ex1",
    "紹介状を今日中にいただきたいです。": "pt-3352-ex1",
    "ここに行きたいです。この写真の場所はどこですか。": "pt-2946-ex1",
    "カードではなく、現金でお願いします。": "pt-1753-ex1",
    "領収書を今日中にいただきたいです。": "pt-3353-ex1",
    "この店です。ここに行きたいのですが。": "pt-2947-ex1",
    "カード払いですね。サインをお願いします。": "pt-1754-ex1",
    "お薬手帳を今日中にいただきたいです。": "pt-3354-ex1",
    "この近くのホテルはどこですか。": "pt-2948-ex1",
    "はい、こちらにサインを。": "pt-1755-ex1",
    "予約票を今日中にいただきたいです。": "pt-3355-ex1",
    "このホテルまでお願いします。": "pt-2949-ex1",
    "こちらにカードを入れて、暗証番号をお願いします。": "pt-1756-ex1",
    "診察券をアプリで確認する方法を聞きました。": "pt-3356-ex1",
    "予約しています。チェックインしたいのですが。": "pt-2950-ex1",
    "この色でお願いします。かしこまりました。": "pt-1757-ex1",
    "保険証をアプリで確認する方法を聞きました。": "pt-3357-ex1",
    "明日出発します。チェックアウトは何時ですか。": "pt-2951-ex1",
    "はい、お買い上げありがとうございます。": "pt-1758-ex1",
    "問診票をアプリで確認する方法を聞きました。": "pt-3358-ex1",
    "フロントで荷物を預かっていただけますか。": "pt-2952-ex1",
    "ありがとうございました。またのご来店をお待ちしております。": "pt-1759-ex1",
    "処方箋をアプリで確認する方法を聞きました。": "pt-3359-ex1",
    "2時間ほど預かってもらえますか。": "pt-2953-ex1",
    "迷っているなら、これ、おすすめですよ。": "pt-1760-ex1",
    "検査結果をアプリで確認する方法を聞きました。": "pt-3360-ex1",
    "すみません、ルームキーをなくしました。": "pt-2954-ex1",
    "この新商品、今、人気です。": "pt-1761-ex1",
    "診断書をアプリで確認する方法を聞きました。": "pt-3361-ex1",
    "部屋のお湯が出ません。": "pt-2955-ex1",
    "このシャツの大きいサイズはありますか。": "pt-1762-ex1",
    "紹介状をアプリで確認する方法を聞きました。": "pt-3362-ex1",
    "部屋に戻りましたが、部屋の鍵が開きません。": "pt-2956-ex1",
    "このパンツの小さいサイズはありますか。": "pt-1763-ex1",
    "領収書をアプリで確認する方法を聞きました。": "pt-3363-ex1",
    "暑いです。エアコンが動きません。": "pt-2957-ex1",
    "すみません、LLはありますか。": "pt-1764-ex1",
    "お薬手帳をアプリで確認する方法を聞きました。": "pt-3364-ex1",
    "隣がうるさいです。別の部屋にしてもらえますか。": "pt-2958-ex1",
    "このデザインの白はありますか。": "pt-1765-ex1",
    "予約票をアプリで確認する方法を聞きました。": "pt-3365-ex1",
    "店員さんを呼んでいただけますか。": "pt-2959-ex1",
    "この形、他に色はありますか。": "pt-1766-ex1",
    "診察券をなくしたときの手続きを聞きました。": "pt-3366-ex1",
    "困っています。係の人を呼んでいただけますか。": "pt-2960-ex1",
    "家族の分も、同じ商品がもう一つ欲しいです。": "pt-1767-ex1",
    "保険証をなくしたときの手続きを聞きました。": "pt-3367-ex1",
    "本当に助かりました。助けていただいてありがとうございます。": "pt-2961-ex1",
    "この器はどこで作られていますか。": "pt-1768-ex1",
    "問診票をなくしたときの手続きを聞きました。": "pt-3368-ex1",
    "知らない町で、親切にしていただいてありがとうございます。": "pt-2962-ex1",
    "このバッグは何の素材ですか。": "pt-1769-ex1",
    "処方箋をなくしたときの手続きを聞きました。": "pt-3369-ex1",
    "道を教えていただき、おかげで助かりました。": "pt-2963-ex1",
    "この電化製品は保証期間はどのくらいですか。": "pt-1770-ex1",
    "検査結果をなくしたときの手続きを聞きました。": "pt-3370-ex1",
    "すみません、少しお時間よろしいですか。道に迷いました。": "pt-2964-ex1",
    "買ったばかりですが、これの返品期限はいつまでですか。": "pt-1771-ex1",
    "診断書をなくしたときの手続きを聞きました。": "pt-3371-ex1",
    "すみません、ちょっと困っています。手伝っていただけますか。": "pt-2965-ex1",
    "サイズが合わない場合、返品する場合はどうすればいいですか。": "pt-1772-ex1",
    "紹介状をなくしたときの手続きを聞きました。": "pt-3372-ex1",
    "ケガですか。何かあったんですか。": "pt-2966-ex1",
    "サイズ交換はできますか。交換にはレシートが必要ですか。": "pt-1773-ex1",
    "領収書をなくしたときの手続きを聞きました。": "pt-3373-ex1",
    "顔色が悪いですね。具合が悪いようですね。": "pt-2967-ex1",
    "プレゼントなので、これ、包んでもらえますか。": "pt-1774-ex1",
    "お薬手帳をなくしたときの手続きを聞きました。": "pt-3374-ex1",
    "怖がらなくていいですよ。大丈夫、私がついています。": "pt-2968-ex1",
    "プレゼントなので別々に包んでもらえますか。": "pt-1775-ex1",
    "予約票をなくしたときの手続きを聞きました。": "pt-3375-ex1",
    "ゆっくり深呼吸してください。": "pt-2969-ex1",
    "プレゼント用です。紙袋はいくらですか。": "pt-1776-ex1",
    "診察券の再発行に時間がかかると言われました。": "pt-3376-ex1",
    "ここに座ってください。楽になりますよ。": "pt-2970-ex1",
    "今、何ポイントありますか。何ポイント使えますか。": "pt-1777-ex1",
    "保険証の再発行に時間がかかると言われました。": "pt-3377-ex1",
    "ベッドに横になってください。": "pt-2971-ex1",
    "お会計でポイントを全部使いたいです。": "pt-1778-ex1",
    "問診票の再発行に時間がかかると言われました。": "pt-3378-ex1",
    "少し水を飲んでください。": "pt-2972-ex1",
    "会員ではないのですが、会員でなくても大丈夫ですか。": "pt-1779-ex1",
    "処方箋の再発行に時間がかかると言われました。": "pt-3379-ex1",
    "すみません、救急箱はありますか。": "pt-2973-ex1",
    "店内で会員登録はできますか。": "pt-1780-ex1",
    "検査結果の再発行に時間がかかると言われました。": "pt-3380-ex1",
    "すみません、絆創膏をください。": "pt-2974-ex1",
    "パスポートはこちらです。免税の手続きをお願いします。": "pt-1781-ex1",
    "診断書の再発行に時間がかかると言われました。": "pt-3381-ex1",
    "すみません、痛み止めをください。": "pt-2975-ex1",
    "お土産を買いたいです。免税はいくらからですか。": "pt-1782-ex1",
    "紹介状の再発行に時間がかかると言われました。": "pt-3382-ex1",
    "熱があります。この近くにクリニックはありますか。": "pt-2976-ex1",
    "すみません、このお店は何時までですか。": "pt-1783-ex1",
    "領収書の再発行に時間がかかると言われました。": "pt-3383-ex1",
    "今日、診てもらえますか。": "pt-2977-ex1",
    "明日は何時に開きますか。": "pt-1784-ex1",
    "お薬手帳の再発行に時間がかかると言われました。": "pt-3384-ex1",
    "英語が苦手です。英語の話せる看護師さんはいますか。": "pt-2978-ex1",
    "このお店の定休日はいつですか。": "pt-1785-ex1",
    "予約票の再発行に時間がかかると言われました。": "pt-3385-ex1",
    "薬にアレルギーがあって飲めません。": "pt-2979-ex1",
    "今日は祝日ですが、今日は閉まっていますか。": "pt-1786-ex1",
    "診察券を先にメールで送っておきます。": "pt-3386-ex1",
    "薬局で出しています。処方箋をください。": "pt-2980-ex1",
    "店頭になかったので、在庫を確認していただけますか。": "pt-1787-ex1",
    "保険証を先にメールで送っておきます。": "pt-3387-ex1",
    "初めてもらいました。この薬はどうやって飲みますか。": "pt-2981-ex1",
    "この商品は取り寄せはできますか。": "pt-1788-ex1",
    "問診票を先にメールで送っておきます。": "pt-3388-ex1",
    "この薬は一日何回ですか。": "pt-2982-ex1",
    "この値段に送料はかかりますか。": "pt-1789-ex1",
    "処方箋を先にメールで送っておきます。": "pt-3389-ex1",
    "この薬は食前ですか、食後ですか。": "pt-2983-ex1",
    "重いので、これ配送もお願いできますか。": "pt-1790-ex1",
    "検査結果を先にメールで送っておきます。": "pt-3390-ex1",
    "薬を飲んでアレルギー反応が出ました。": "pt-2984-ex1",
    "ホテルまで宅配便で送れますか。": "pt-1791-ex1",
    "診断書を先にメールで送っておきます。": "pt-3391-ex1",
    "夜中で病院が閉まっています。救急外来に電話したいです。": "pt-2985-ex1",
    "クレジットカードの分割はできますか。3回でお願いします。": "pt-1792-ex1",
    "紹介状を先にメールで送っておきます。": "pt-3392-ex1",
    "救急車を呼びたいです。救急車は何番ですか。": "pt-2986-ex1",
    "9番のレジで並んでいます。": "pt-1793-ex1",
    "領収書を先にメールで送っておきます。": "pt-3393-ex1",
    "具合が悪いです。病院まで連れていっていただけますか。": "pt-2987-ex1",
    "すみません、番号札をなくしました。": "pt-1794-ex1",
    "お薬手帳を先にメールで送っておきます。": "pt-3394-ex1",
    "気づいたら財布の中身がありません。": "pt-2988-ex1",
    "レジ袋は要りますか。要りません、大丈夫です。": "pt-1795-ex1",
    "予約票を先にメールで送っておきます。": "pt-3395-ex1",
    "財布をなくしました。カードを止めたいです。": "pt-2989-ex1",
    "すみません、この商品はどこに置いてありますか。": "pt-1796-ex1",
    "受付で保険証を出しました。": "pt-3396-ex1",
    "紛失を警察に届け出ましたか。": "pt-2990-ex1",
    "サイズが分かりません。この商品のサイズ表はありますか。": "pt-1797-ex1",
    "お薬手帳を受付に渡しました。": "pt-3397-ex1",
    "確認です。身分証明書を見せてください。": "pt-2991-ex1",
    "今、試着室は混んでいますか。": "pt-1798-ex1",
    "診断書の発行を申し込みました。": "pt-3398-ex1",
    "本人確認です。パスポートを持っていますか。": "pt-2992-ex1",
    "一度に試着は何点までですか。": "pt-1799-ex1",
    "マイナンバーカードを保険証として出すか聞きました。": "pt-3399-ex1",
    "記録のため写真を撮らせてください。": "pt-2993-ex1",
    "経費で落とすので、領収書の宛名は会社名でお願いします。": "pt-1800-ex1",
    "検査結果がいつわかるか聞きました。": "pt-3400-ex1",
    "車の免許証を持っていますか。": "pt-2994-ex1",
    "プレゼントをもらってうれしいです。": "pt-2001-ex1",
    "現金が使えるかレジで聞いてみました。": "pt-3401-ex1",
    "交差点で事故に遭いました。": "pt-2995-ex1",
    "合格してとてもうれしいです。": "pt-2002-ex1",
    "レシートが使えるかレジで聞いてみました。": "pt-3402-ex1",
    "道の真ん中で車が動きません。": "pt-2996-ex1",
    "日本語の勉強は楽しいです。": "pt-2003-ex1",
    "割引券が使えるかレジで聞いてみました。": "pt-3403-ex1",
    "すみません、ロードサービスを呼んでください。": "pt-2997-ex1",
    "昨日のパーティーはとても楽しかったです。": "pt-2004-ex1",
    "商品券が使えるかレジで聞いてみました。": "pt-3404-ex1",
    "届け出ますね。盗まれたものは何ですか。": "pt-2998-ex1",
    "映画のラストが悲しいです。": "pt-2005-ex1",
    "会員証が使えるかレジで聞いてみました。": "pt-3405-ex1",
    "いつ気づきましたか。いつ盗まれましたか。": "pt-2999-ex1",
    "家族に会えなくてさみしいです。": "pt-2006-ex1",
    "支払い明細が使えるかレジで聞いてみました。": "pt-3406-ex1",
    "どこでですか。場所はどこでしたか。": "pt-3000-ex1",
    "秋の夕日は寂しくなりますね。": "pt-2007-ex1",
    "ポイントで払えるか店員さんに確認しました。": "pt-3407-ex1",
    "見積書を確認してから、改めてご連絡いたします。": "pt-3001-ex1",
    "無事で安心しました。": "pt-2008-ex1",
    "クーポンで払えるか店員さんに確認しました。": "pt-3408-ex1",
    "請求書を確認してから、改めてご連絡いたします。": "pt-3002-ex1",
    "終わってほっとしました。": "pt-2009-ex1",
    "レシートで払えるか店員さんに確認しました。": "pt-3409-ex1",
    "議事録を確認してから、改めてご連絡いたします。": "pt-3003-ex1",
    "試験の結果が心配です。": "pt-2010-ex1",
    "割引券で払えるか店員さんに確認しました。": "pt-3410-ex1",
    "スケジュールを確認してから、改めてご連絡いたします。": "pt-3004-ex1",
    "心配しないでください。大丈夫です。": "pt-2011-ex1",
    "商品券で払えるか店員さんに確認しました。": "pt-3411-ex1",
    "仕様書を確認してから、改めてご連絡いたします。": "pt-3005-ex1",
    "顔色が悪いですが、大丈夫ですか。": "pt-2012-ex1",
    "会員証で払えるか店員さんに確認しました。": "pt-3412-ex1",
    "契約書を確認してから、改めてご連絡いたします。": "pt-3006-ex1",
    "最近元気ですか。": "pt-2013-ex1",
    "支払い明細で払えるか店員さんに確認しました。": "pt-3413-ex1",
    "提案書を確認してから、改めてご連絡いたします。": "pt-3007-ex1",
    "今日はたくさん歩いて疲れました。": "pt-2014-ex1",
    "カードを一枚くださいとお願いしました。": "pt-3414-ex1",
    "報告書を確認してから、改めてご連絡いたします。": "pt-3008-ex1",
    "疲れた。早く寝たい。": "pt-2015-ex1",
    "現金を一枚くださいとお願いしました。": "pt-3415-ex1",
    "予算案を確認してから、改めてご連絡いたします。": "pt-3009-ex1",
    "仕事が長くてとても疲れました。": "pt-2016-ex1",
    "ポイントを一枚くださいとお願いしました。": "pt-3416-ex1",
    "納品書を確認してから、改めてご連絡いたします。": "pt-3010-ex1",
    "朝ご飯を食べていないのでお腹が空きました。": "pt-2017-ex1",
    "クーポンを一枚くださいとお願いしました。": "pt-3417-ex1",
    "見積書を本日中にメールでお送りください。": "pt-3011-ex1",
    "お腹すいた。何食べよう？": "pt-2018-ex1",
    "割引券を一枚くださいとお願いしました。": "pt-3418-ex1",
    "請求書を本日中にメールでお送りください。": "pt-3012-ex1",
    "のどが渇きました。水をください。": "pt-2019-ex1",
    "電子マネーを一枚くださいとお願いしました。": "pt-3419-ex1",
    "議事録を本日中にメールでお送りください。": "pt-3013-ex1",
    "眠いです。早く寝ます。": "pt-2020-ex1",
    "商品券を一枚くださいとお願いしました。": "pt-3420-ex1",
    "スケジュールを本日中にメールでお送りください。": "pt-3014-ex1",
    "昨夜は眠れませんでした。": "pt-2021-ex1",
    "会員証を一枚くださいとお願いしました。": "pt-3421-ex1",
    "仕様書を本日中にメールでお送りください。": "pt-3015-ex1",
    "少し体調が悪いです。": "pt-2022-ex1",
    "支払い明細を一枚くださいとお願いしました。": "pt-3422-ex1",
    "契約書を本日中にメールでお送りください。": "pt-3016-ex1",
    "気分が悪いです。休んでもいいですか。": "pt-2023-ex1",
    "カードをレジに見せてください。": "pt-3423-ex1",
    "提案書を本日中にメールでお送りください。": "pt-3017-ex1",
    "朝から頭が痛いです。": "pt-2024-ex1",
    "現金をレジに見せてください。": "pt-3424-ex1",
    "報告書を本日中にメールでお送りください。": "pt-3018-ex1",
    "食後にお腹が痛いです。": "pt-2025-ex1",
    "ポイントをレジに見せてください。": "pt-3425-ex1",
    "予算案を本日中にメールでお送りください。": "pt-3019-ex1",
    "熱があります。病院に行きます。": "pt-2026-ex1",
    "クーポンをレジに見せてください。": "pt-3426-ex1",
    "納品書を本日中にメールでお送りください。": "pt-3020-ex1",
    "風邪を引きました。咳が出ます。": "pt-2027-ex1",
    "レシートをレジに見せてください。": "pt-3427-ex1",
    "見積書について、明日お時間をいただけますか。": "pt-3021-ex1",
    "平気です。気にしないで。": "pt-2028-ex1",
    "割引券をレジに見せてください。": "pt-3428-ex1",
    "請求書について、明日お時間をいただけますか。": "pt-3022-ex1",
    "急に声をかけられてびっくりしました。": "pt-2029-ex1",
    "電子マネーをレジに見せてください。": "pt-3429-ex1",
    "議事録について、明日お時間をいただけますか。": "pt-3023-ex1",
    "そのニュースに驚きました。": "pt-2030-ex1",
    "商品券をレジに見せてください。": "pt-3430-ex1",
    "スケジュールについて、明日お時間をいただけますか。": "pt-3024-ex1",
    "びっくりした！心臓が止まるかと思った。": "pt-2031-ex1",
    "会員証をレジに見せてください。": "pt-3431-ex1",
    "仕様書について、明日お時間をいただけますか。": "pt-3025-ex1",
    "サプライズパーティー、うれしいびっくりです。": "pt-2032-ex1",
    "支払い明細をレジに見せてください。": "pt-3432-ex1",
    "契約書について、明日お時間をいただけますか。": "pt-3026-ex1",
    "結果を見てがっかりしました。": "pt-2033-ex1",
    "カードを画面で確認しました。": "pt-3433-ex1",
    "提案書について、明日お時間をいただけますか。": "pt-3027-ex1",
    "その知らせはショックでした。": "pt-2034-ex1",
    "現金を画面で確認しました。": "pt-3434-ex1",
    "報告書について、明日お時間をいただけますか。": "pt-3028-ex1",
    "来られなくて残念です。": "pt-2035-ex1",
    "ポイントを画面で確認しました。": "pt-3435-ex1",
    "予算案について、明日お時間をいただけますか。": "pt-3029-ex1",
    "楽しみにしていたのでとても残念です。": "pt-2036-ex1",
    "クーポンを画面で確認しました。": "pt-3436-ex1",
    "納品書について、明日お時間をいただけますか。": "pt-3030-ex1",
    "スピーチの前で緊張しています。": "pt-2037-ex1",
    "レシートを画面で確認しました。": "pt-3437-ex1",
    "見積書の期限をカレンダーに記入しました。": "pt-3031-ex1",
    "面接でとても緊張しました。": "pt-2038-ex1",
    "割引券を画面で確認しました。": "pt-3438-ex1",
    "請求書の期限をカレンダーに記入しました。": "pt-3032-ex1",
    "初めての飛行機でドキドキします。": "pt-2039-ex1",
    "電子マネーを画面で確認しました。": "pt-3439-ex1",
    "議事録の期限をカレンダーに記入しました。": "pt-3033-ex1",
    "旅行の前にわくわくします。": "pt-2040-ex1",
    "商品券を画面で確認しました。": "pt-3440-ex1",
    "スケジュールの期限をカレンダーに記入しました。": "pt-3034-ex1",
    "来週の旅行が楽しみです。": "pt-2041-ex1",
    "会員証を画面で確認しました。": "pt-3441-ex1",
    "仕様書の期限をカレンダーに記入しました。": "pt-3035-ex1",
    "お会いできるのを楽しみにしています。": "pt-2042-ex1",
    "支払い明細を画面で確認しました。": "pt-3442-ex1",
    "契約書の期限をカレンダーに記入しました。": "pt-3036-ex1",
    "弟が約束を守らなくて怒っています。": "pt-2043-ex1",
    "カードが使えるお店を聞きました。": "pt-3443-ex1",
    "提案書の期限をカレンダーに記入しました。": "pt-3037-ex1",
    "あの態度に腹が立ちました。": "pt-2044-ex1",
    "現金が使えるお店を聞きました。": "pt-3444-ex1",
    "報告書の期限をカレンダーに記入しました。": "pt-3038-ex1",
    "なんだかムカつく。": "pt-2045-ex1",
    "ポイントが使えるお店を聞きました。": "pt-3445-ex1",
    "予算案の期限をカレンダーに記入しました。": "pt-3039-ex1",
    "電車が遅れていらいらします。": "pt-2046-ex1",
    "クーポンが使えるお店を聞きました。": "pt-3446-ex1",
    "納品書の期限をカレンダーに記入しました。": "pt-3040-ex1",
    "落ち着いてください。ゆっくり話しましょう。": "pt-2047-ex1",
    "レシートが使えるお店を聞きました。": "pt-3447-ex1",
    "見積書を修正した版を添付しました。": "pt-3041-ex1",
    "少し落ち着きました。": "pt-2048-ex1",
    "割引券が使えるお店を聞きました。": "pt-3448-ex1",
    "請求書を修正した版を添付しました。": "pt-3042-ex1",
    "安心してください。私がいます。": "pt-2049-ex1",
    "電子マネーが使えるお店を聞きました。": "pt-3449-ex1",
    "議事録を修正した版を添付しました。": "pt-3043-ex1",
    "温泉は近くにありますか。": "sv7-camp-91",
    "明日の朝食はどうしますか。": "sv7-camp-92",
    "コーヒーを炊いてみたいです。": "sv7-camp-93",
    "星空が見えますね。": "sv7-camp-94",
    "写真を撮ってくれますか。": "sv7-camp-95",
    "また来年も来たいです。": "sv7-camp-96",
    "テントはどこで借りられますか。": "sv7-camp-97",
    "寝袋はレンタルできますか。": "sv7-camp-98",
    "テントの設営を手伝ってもらえますか。": "sv7-camp-99",
    "夜の見回りはありますか。": "sv7-camp-100",
    "問題が解決してほっとしています。": "pt-2050-ex1",
    "商品券が使えるお店を聞きました。": "pt-3450-ex1",
    "スケジュールを修正した版を添付しました。": "pt-3044-ex1",
    "終わった、ほっとした。": "pt-2051-ex1",
    "会員証が使えるお店を聞きました。": "pt-3451-ex1",
    "仕様書を修正した版を添付しました。": "pt-3045-ex1",
    "間に合ってよかったです。": "pt-2052-ex1",
    "支払い明細が使えるお店を聞きました。": "pt-3452-ex1",
    "契約書を修正した版を添付しました。": "pt-3046-ex1",
    "よかった！合格だ！": "pt-2053-ex1",
    "カードがないと使えないか聞きました。": "pt-3453-ex1",
    "提案書を修正した版を添付しました。": "pt-3047-ex1",
    "それはよかったです。安心しました。": "pt-2054-ex1",
    "現金がないと使えないか聞きました。": "pt-3454-ex1",
    "報告書を修正した版を添付しました。": "pt-3048-ex1",
    "それは残念です。また次回お願いします。": "pt-2055-ex1",
    "ポイントがないと使えないか聞きました。": "pt-3455-ex1",
    "予算案を修正した版を添付しました。": "pt-3049-ex1",
    "雨の日の試合は気の毒です。": "pt-2056-ex1",
    "クーポンがないと使えないか聞きました。": "pt-3456-ex1",
    "納品書を修正した版を添付しました。": "pt-3050-ex1",
    "捨てるのはもったいないです。": "pt-2057-ex1",
    "レシートがないと使えないか聞きました。": "pt-3457-ex1",
    "見積書を共有フォルダに保存しました。": "pt-3051-ex1",
    "名前を間違えて恥ずかしいです。": "pt-2058-ex1",
    "割引券がないと使えないか聞きました。": "pt-3458-ex1",
    "請求書を共有フォルダに保存しました。": "pt-3052-ex1",
    "みんなの前で転んで恥ずかしかったです。": "pt-2059-ex1",
    "電子マネーがないと使えないか聞きました。": "pt-3459-ex1",
    "議事録を共有フォルダに保存しました。": "pt-3053-ex1",
    "そんなに褒められると照れますね。": "pt-2060-ex1",
    "商品券がないと使えないか聞きました。": "pt-3460-ex1",
    "スケジュールを共有フォルダに保存しました。": "pt-3054-ex1",
    "ありがとう、照れます。": "pt-2061-ex1",
    "会員証がないと使えないか聞きました。": "pt-3461-ex1",
    "仕様書を共有フォルダに保存しました。": "pt-3055-ex1",
    "合格して嬉しすぎます。": "pt-2062-ex1",
    "支払い明細がないと使えないか聞きました。": "pt-3462-ex1",
    "契約書を共有フォルダに保存しました。": "pt-3056-ex1",
    "その手紙に感激しました。": "pt-2063-ex1",
    "カードをなくしたのでお店に連絡しました。": "pt-3463-ex1",
    "提案書を共有フォルダに保存しました。": "pt-3057-ex1",
    "映画に感動しました。": "pt-2064-ex1",
    "現金をなくしたのでお店に連絡しました。": "pt-3464-ex1",
    "報告書を共有フォルダに保存しました。": "pt-3058-ex1",
    "ラストシーンは感動的でした。": "pt-2065-ex1",
    "ポイントをなくしたのでお店に連絡しました。": "pt-3465-ex1",
    "予算案を共有フォルダに保存しました。": "pt-3059-ex1",
    "この景色はすばらしいですね。": "pt-2066-ex1",
    "クーポンをなくしたのでお店に連絡しました。": "pt-3466-ex1",
    "納品書を共有フォルダに保存しました。": "pt-3060-ex1",
    "桜がきれいですね。": "pt-2067-ex1",
    "レシートをなくしたのでお店に連絡しました。": "pt-3467-ex1",
    "見積書は田中さんが担当いたします。": "pt-3061-ex1",
    "このぬいぐるみ、かわいいですね。": "pt-2068-ex1",
    "割引券をなくしたのでお店に連絡しました。": "pt-3468-ex1",
    "請求書は田中さんが担当いたします。": "pt-3062-ex1",
    "その話はおもしろいですね。": "pt-2069-ex1",
    "電子マネーをなくしたのでお店に連絡しました。": "pt-3469-ex1",
    "議事録は田中さんが担当いたします。": "pt-3063-ex1",
    "本が面白かったです。": "pt-2070-ex1",
    "商品券をなくしたのでお店に連絡しました。": "pt-3470-ex1",
    "スケジュールは田中さんが担当いたします。": "pt-3064-ex1",
    "この番組はつまらないです。": "pt-2071-ex1",
    "会員証をなくしたのでお店に連絡しました。": "pt-3471-ex1",
    "仕様書は田中さんが担当いたします。": "pt-3065-ex1",
    "待ち時間が長くて退屈です。": "pt-2072-ex1",
    "支払い明細をなくしたのでお店に連絡しました。": "pt-3472-ex1",
    "契約書は田中さんが担当いたします。": "pt-3066-ex1",
    "今日は暇ですね。": "pt-2073-ex1",
    "カードを家に忘れてしまいました。": "pt-3473-ex1",
    "提案書は田中さんが担当いたします。": "pt-3067-ex1",
    "今週はとても忙しいです。": "pt-2074-ex1",
    "現金を家に忘れてしまいました。": "pt-3474-ex1",
    "報告書は田中さんが担当いたします。": "pt-3068-ex1",
    "毎日残業で大変ですね。": "pt-2075-ex1",
    "ポイントを家に忘れてしまいました。": "pt-3475-ex1",
    "予算案は田中さんが担当いたします。": "pt-3069-ex1",
    "疲れているみたいですね。大丈夫ですか。": "pt-2076-ex1",
    "クーポンを家に忘れてしまいました。": "pt-3476-ex1",
    "納品書は田中さんが担当いたします。": "pt-3070-ex1",
    "顔色が悪いですね。気分はどうですか。": "pt-2077-ex1",
    "レシートを家に忘れてしまいました。": "pt-3477-ex1",
    "見積書を金曜日までに提出する予定です。": "pt-3071-ex1",
    "風邪の具合はどうですか。": "pt-2078-ex1",
    "割引券を家に忘れてしまいました。": "pt-3478-ex1",
    "請求書を金曜日までに提出する予定です。": "pt-3072-ex1",
    "もう大丈夫です。ありがとう。": "pt-2079-ex1",
    "電子マネーを家に忘れてしまいました。": "pt-3479-ex1",
    "議事録を金曜日までに提出する予定です。": "pt-3073-ex1",
    "まだちょっと痛いです。": "pt-2080-ex1",
    "商品券を家に忘れてしまいました。": "pt-3480-ex1",
    "スケジュールを金曜日までに提出する予定です。": "pt-3074-ex1",
    "もう痛くないです。": "pt-2082-ex1",
    "会員証を家に忘れてしまいました。": "pt-3481-ex1",
    "仕様書を金曜日までに提出する予定です。": "pt-3075-ex1",
    "温泉は気持ちいいです。": "pt-2083-ex1",
    "支払い明細を家に忘れてしまいました。": "pt-3482-ex1",
    "契約書を金曜日までに提出する予定です。": "pt-3076-ex1",
    "船に酔って気持ち悪いです。": "pt-2084-ex1",
    "カードの値段をレジで聞きました。": "pt-3483-ex1",
    "提案書を金曜日までに提出する予定です。": "pt-3077-ex1",
    "寒気がします。風邪かな。": "pt-2085-ex1",
    "現金の値段をレジで聞きました。": "pt-3484-ex1",
    "報告書を金曜日までに提出する予定です。": "pt-3078-ex1",
    "朝からだるいです。": "pt-2086-ex1",
    "ポイントの値段をレジで聞きました。": "pt-3485-ex1",
    "予算案を金曜日までに提出する予定です。": "pt-3079-ex1",
    "お風呂に入ってすっきりしました。": "pt-2087-ex1",
    "クーポンの値段をレジで聞きました。": "pt-3486-ex1",
    "納品書を金曜日までに提出する予定です。": "pt-3080-ex1",
    "薬を飲んで元気になりました。": "pt-2088-ex1",
    "レシートの値段をレジで聞きました。": "pt-3487-ex1",
    "見積書の内容を最終確認しました。": "pt-3081-ex1",
    "おいしいご飯で元気が出ました。": "pt-2089-ex1",
    "割引券の値段をレジで聞きました。": "pt-3488-ex1",
    "請求書の内容を最終確認しました。": "pt-3082-ex1",
    "あの映画を見るとやる気が出ます。": "pt-2090-ex1",
    "電子マネーの値段をレジで聞きました。": "pt-3489-ex1",
    "議事録の内容を最終確認しました。": "pt-3083-ex1",
    "今日はやる気が出ません。": "pt-2091-ex1",
    "商品券の値段をレジで聞きました。": "pt-3490-ex1",
    "スケジュールの内容を最終確認しました。": "pt-3084-ex1",
    "この料理には自信があります。": "pt-2092-ex1",
    "会員証の値段をレジで聞きました。": "pt-3491-ex1",
    "仕様書の内容を最終確認しました。": "pt-3085-ex1",
    "英語には自信がありません。": "pt-2093-ex1",
    "支払い明細の値段をレジで聞きました。": "pt-3492-ex1",
    "契約書の内容を最終確認しました。": "pt-3086-ex1",
    "緊張しないでください。いつもどおりに。": "pt-2094-ex1",
    "カードの残りを確認してもらいました。": "pt-3493-ex1",
    "提案書の内容を最終確認しました。": "pt-3087-ex1",
    "心配いりません。私が手伝います。": "pt-2095-ex1",
    "現金の残りを確認してもらいました。": "pt-3494-ex1",
    "報告書の内容を最終確認しました。": "pt-3088-ex1",
    "気にしすぎですよ。大丈夫です。": "pt-2096-ex1",
    "ポイントの残りを確認してもらいました。": "pt-3495-ex1",
    "予算案の内容を最終確認しました。": "pt-3089-ex1",
    "そんなことは気にしないほうがいいですよ。": "pt-2097-ex1",
    "クーポンの残りを確認してもらいました。": "pt-3496-ex1",
    "納品書の内容を最終確認しました。": "pt-3090-ex1",
    "私なんて、そんなことありません。": "pt-2098-ex1",
    "レシートの残りを確認してもらいました。": "pt-3497-ex1",
    "見積書を資料の最後に追加しました。": "pt-3091-ex1",
    "もったいないお言葉です。ありがとうございます。": "pt-2099-ex1",
    "割引券の残りを確認してもらいました。": "pt-3498-ex1",
    "請求書を資料の最後に追加しました。": "pt-3092-ex1",
    "このような賞をいただき、身に余る光栄です。": "pt-2100-ex1",
    "電子マネーの残りを確認してもらいました。": "pt-3499-ex1",
    "議事録を資料の最後に追加しました。": "pt-3093-ex1",
    "恐れ多いです。ありがとうございます。": "pt-2101-ex1",
    "商品券の残りを確認してもらいました。": "pt-3500-ex1",
    "スケジュールを資料の最後に追加しました。": "pt-3094-ex1",
    "お会いできて光栄です。": "pt-2102-ex1",
    "会員証の残りを確認してもらいました。": "pt-3501-ex1",
    "仕様書を資料の最後に追加しました。": "pt-3095-ex1",
    "助けていただいてありがたいです。": "pt-2103-ex1",
    "支払い明細の残りを確認してもらいました。": "pt-3502-ex1",
    "契約書を資料の最後に追加しました。": "pt-3096-ex1",
    "支えてくれて感謝しています。": "pt-2104-ex1",
    "カードを使うと少し安くなりました。": "pt-3503-ex1",
    "提案書を資料の最後に追加しました。": "pt-3097-ex1",
    "応援してくれて感謝しかないです。": "pt-2105-ex1",
    "現金を使うと少し安くなりました。": "pt-3504-ex1",
    "報告書を資料の最後に追加しました。": "pt-3098-ex1",
    "遅れてすみません。": "pt-2106-ex1",
    "ポイントを使うと少し安くなりました。": "pt-3505-ex1",
    "予算案を資料の最後に追加しました。": "pt-3099-ex1",
    "ご迷惑をかけて申し訳ありません。": "pt-2107-ex1",
    "クーポンを使うと少し安くなりました。": "pt-3506-ex1",
    "納品書を資料の最後に追加しました。": "pt-3100-ex1",
    "遅れてごめんなさい。": "pt-2108-ex1",
    "レシートを使うと少し安くなりました。": "pt-3507-ex1",
    "見積書についての説明をメールでお願いします。": "pt-3101-ex1",
    "返事が遅れてごめんね。": "pt-2109-ex1",
    "割引券を使うと少し安くなりました。": "pt-3508-ex1",
    "請求書についての説明をメールでお願いします。": "pt-3102-ex1",
    "今回のことは反省しています。": "pt-2110-ex1",
    "電子マネーを使うと少し安くなりました。": "pt-3509-ex1",
    "議事録についての説明をメールでお願いします。": "pt-3103-ex1",
    "これからは気をつけます。": "pt-2111-ex1",
    "商品券を使うと少し安くなりました。": "pt-3510-ex1",
    "スケジュールについての説明をメールでお願いします。": "pt-3104-ex1",
    "次から気をつけます。すみません。": "pt-2112-ex1",
    "会員証を使うと少し安くなりました。": "pt-3511-ex1",
    "仕様書についての説明をメールでお願いします。": "pt-3105-ex1",
    "もうしません。許してください。": "pt-2113-ex1",
    "支払い明細を使うと少し安くなりました。": "pt-3512-ex1",
    "契約書についての説明をメールでお願いします。": "pt-3106-ex1",
    "本当にすみません、許してください。": "pt-2114-ex1",
    "カードを分けて使えるか聞きました。": "pt-3513-ex1",
    "提案書についての説明をメールでお願いします。": "pt-3107-ex1",
    "遅れてもいいですよ。": "pt-2115-ex1",
    "現金を分けて使えるか聞きました。": "pt-3514-ex1",
    "報告書についての説明をメールでお願いします。": "pt-3108-ex1",
    "全然いいですよ。気にしないで。": "pt-2116-ex1",
    "ポイントを分けて使えるか聞きました。": "pt-3515-ex1",
    "予算案についての説明をメールでお願いします。": "pt-3109-ex1",
    "そんなことないですよ。当然です。": "pt-2117-ex1",
    "クーポンを分けて使えるか聞きました。": "pt-3516-ex1",
    "納品書についての説明をメールでお願いします。": "pt-3110-ex1",
    "手伝ってくれてありがとう。こちらこそありがとうございます。": "pt-2118-ex1",
    "レシートを分けて使えるか聞きました。": "pt-3517-ex1",
    "見積書の進捗を毎週報告します。": "pt-3111-ex1",
    "こちらこそすみませんでした。気づかなくて。": "pt-2119-ex1",
    "割引券を分けて使えるか聞きました。": "pt-3518-ex1",
    "請求書の進捗を毎週報告します。": "pt-3112-ex1",
    "大変ですね、お互いさまです。": "pt-2120-ex1",
    "電子マネーを分けて使えるか聞きました。": "pt-3519-ex1",
    "議事録の進捗を毎週報告します。": "pt-3113-ex1",
    "そう言っていただけてうれしく思います。": "pt-2121-ex1",
    "商品券を分けて使えるか聞きました。": "pt-3520-ex1",
    "スケジュールの進捗を毎週報告します。": "pt-3114-ex1",
    "そのような結果で残念に思います。": "pt-2122-ex1",
    "会員証を分けて使えるか聞きました。": "pt-3521-ex1",
    "仕様書の進捗を毎週報告します。": "pt-3115-ex1",
    "このようなお断りで心苦しいです。": "pt-2123-ex1",
    "支払い明細を分けて使えるか聞きました。": "pt-3522-ex1",
    "契約書の進捗を毎週報告します。": "pt-3116-ex1",
    "約束を守れず申し訳ない気持ちです。": "pt-2124-ex1",
    "カードのコピーをお願いしました。": "pt-3523-ex1",
    "提案書の進捗を毎週報告します。": "pt-3117-ex1",
    "話して気が楽になりました。": "pt-2125-ex1",
    "現金のコピーをお願いしました。": "pt-3524-ex1",
    "報告書の進捗を毎週報告します。": "pt-3118-ex1",
    "わざわざ来ていただいて、気を使わせてすみません。": "pt-2126-ex1",
    "ポイントのコピーをお願いしました。": "pt-3525-ex1",
    "予算案の進捗を毎週報告します。": "pt-3119-ex1",
    "気にしないで。私がやるよ。": "pt-2127-ex1",
    "クーポンのコピーをお願いしました。": "pt-3526-ex1",
    "納品書の進捗を毎週報告します。": "pt-3120-ex1",
    "プレゼント、うれしかったよ。": "pt-2128-ex1",
    "レシートのコピーをお願いしました。": "pt-3527-ex1",
    "見積書を最優先で進めています。": "pt-3121-ex1",
    "旅行、楽しかったね。": "pt-2129-ex1",
    "割引券のコピーをお願いしました。": "pt-3528-ex1",
    "請求書を最優先で進めています。": "pt-3122-ex1",
    "試験合格、よかったね！": "pt-2130-ex1",
    "電子マネーのコピーをお願いしました。": "pt-3529-ex1",
    "議事録を最優先で進めています。": "pt-3123-ex1",
    "すごいね！どうやったの？": "pt-2131-ex1",
    "商品券のコピーをお願いしました。": "pt-3530-ex1",
    "スケジュールを最優先で進めています。": "pt-3124-ex1",
    "最後までできてえらいね。": "pt-2132-ex1",
    "会員証のコピーをお願いしました。": "pt-3531-ex1",
    "仕様書を最優先で進めています。": "pt-3125-ex1",
    "さすがですね、お上手です。": "pt-2133-ex1",
    "支払い明細のコピーをお願いしました。": "pt-3532-ex1",
    "契約書を最優先で進めています。": "pt-3126-ex1",
    "試験、応援してるよ。": "pt-2134-ex1",
    "カードの期限を確かめました。": "pt-3533-ex1",
    "提案書を最優先で進めています。": "pt-3127-ex1",
    "新しい仕事、がんばってね。": "pt-2135-ex1",
    "現金の期限を確かめました。": "pt-3534-ex1",
    "報告書を最優先で進めています。": "pt-3128-ex1",
    "忙しそうだから、無理しないでね。": "pt-2136-ex1",
    "ポイントの期限を確かめました。": "pt-3535-ex1",
    "予算案を最優先で進めています。": "pt-3129-ex1",
    "今日はゆっくり休んでね。": "pt-2137-ex1",
    "クーポンの期限を確かめました。": "pt-3536-ex1",
    "納品書を最優先で進めています。": "pt-3130-ex1",
    "寒いので体を大切にしてください。": "pt-2138-ex1",
    "レシートの期限を確かめました。": "pt-3537-ex1",
    "見積書を全員分印刷しました。": "pt-3131-ex1",
    "早く元気になってね。": "pt-2139-ex1",
    "割引券の期限を確かめました。": "pt-3538-ex1",
    "請求書を全員分印刷しました。": "pt-3132-ex1",
    "新しい挑戦、心から応援しています。": "pt-2140-ex1",
    "電子マネーの期限を確かめました。": "pt-3539-ex1",
    "議事録を全員分印刷しました。": "pt-3133-ex1",
    "合格の知らせに嬉しさでいっぱいです。": "pt-2141-ex1",
    "商品券の期限を確かめました。": "pt-3540-ex1",
    "スケジュールを全員分印刷しました。": "pt-3134-ex1",
    "別れの知らせに悲しみでいっぱいです。": "pt-2142-ex1",
    "会員証の期限を確かめました。": "pt-3541-ex1",
    "仕様書を全員分印刷しました。": "pt-3135-ex1",
    "その言葉に胸が熱くなりました。": "pt-2143-ex1",
    "支払い明細の期限を確かめました。": "pt-3542-ex1",
    "契約書を全員分印刷しました。": "pt-3136-ex1",
    "そのシーンで目頭が熱くなりました。": "pt-2144-ex1",
    "カードがまだ使えるか確かめました。": "pt-3543-ex1",
    "提案書を全員分印刷しました。": "pt-3137-ex1",
    "感動して涙が出ました。": "pt-2145-ex1",
    "現金がまだ使えるか確かめました。": "pt-3544-ex1",
    "報告書を全員分印刷しました。": "pt-3138-ex1",
    "おかしくて笑ってしまいました。": "pt-2146-ex1",
    "ポイントがまだ使えるか確かめました。": "pt-3545-ex1",
    "予算案を全員分印刷しました。": "pt-3139-ex1",
    "その写真、笑えますね。": "pt-2147-ex1",
    "クーポンがまだ使えるか確かめました。": "pt-3546-ex1",
    "納品書を全員分印刷しました。": "pt-3140-ex1",
    "この機械、おかしいですね。": "pt-2148-ex1",
    "レシートがまだ使えるか確かめました。": "pt-3547-ex1",
    "見積書の作成に三日かかります。": "pt-3141-ex1",
    "変ですね、動きません。": "pt-2149-ex1",
    "割引券がまだ使えるか確かめました。": "pt-3548-ex1",
    "請求書の作成に三日かかります。": "pt-3142-ex1",
    "この石、不思議ですね。": "pt-2150-ex1",
    "電子マネーがまだ使えるか確かめました。": "pt-3549-ex1",
    "議事録の作成に三日かかります。": "pt-3143-ex1",
    "この歌、懐かしいですね。": "pt-2151-ex1",
    "商品券がまだ使えるか確かめました。": "pt-3550-ex1",
    "スケジュールの作成に三日かかります。": "pt-3144-ex1",
    "この味、なつかしい。": "pt-2152-ex1",
    "会員証がまだ使えるか確かめました。": "pt-3551-ex1",
    "仕様書の作成に三日かかります。": "pt-3145-ex1",
    "この声には安心感がありますね。": "pt-2153-ex1",
    "支払い明細がまだ使えるか確かめました。": "pt-3552-ex1",
    "契約書の作成に三日かかります。": "pt-3146-ex1",
    "ここは落ち着きますね。": "pt-2154-ex1",
    "カードを追加してもらえるか聞きました。": "pt-3553-ex1",
    "提案書の作成に三日かかります。": "pt-3147-ex1",
    "ここでリラックスできます。": "pt-2155-ex1",
    "現金を追加してもらえるか聞きました。": "pt-3554-ex1",
    "報告書の作成に三日かかります。": "pt-3148-ex1",
    "なんとなくすっきりしない。": "pt-2156-ex1",
    "ポイントを追加してもらえるか聞きました。": "pt-3555-ex1",
    "予算案の作成に三日かかります。": "pt-3149-ex1",
    "今日は気分がもやもやします。": "pt-2157-ex1",
    "クーポンを追加してもらえるか聞きました。": "pt-3556-ex1",
    "納品書の作成に三日かかります。": "pt-3150-ex1",
    "不安になるよね。そういう気持ち、分かります。": "pt-2158-ex1",
    "レシートを追加してもらえるか聞きました。": "pt-3557-ex1",
    "見積書を確認後、すぐに返事をします。": "pt-3151-ex1",
    "つらいですよね。気持ちが分かりますよ。": "pt-2159-ex1",
    "割引券を追加してもらえるか聞きました。": "pt-3558-ex1",
    "請求書を確認後、すぐに返事をします。": "pt-3152-ex1",
    "気持ちは分かりますが、難しいですね。": "pt-2160-ex1",
    "電子マネーを追加してもらえるか聞きました。": "pt-3559-ex1",
    "議事録を確認後、すぐに返事をします。": "pt-3153-ex1",
    "私もそう思います。": "pt-2161-ex1",
    "商品券を追加してもらえるか聞きました。": "pt-3560-ex1",
    "スケジュールを確認後、すぐに返事をします。": "pt-3154-ex1",
    "私もそう思います。同じ意見です。": "pt-2162-ex1",
    "会員証を追加してもらえるか聞きました。": "pt-3561-ex1",
    "仕様書を確認後、すぐに返事をします。": "pt-3155-ex1",
    "私もそう思っていました。まったく同感です。": "pt-2163-ex1",
    "支払い明細を追加してもらえるか聞きました。": "pt-3562-ex1",
    "契約書を確認後、すぐに返事をします。": "pt-3156-ex1",
    "話を聞くと気持ちが楽になりますね。": "pt-2164-ex1",
    "カードではお釣りが出ないと言われました。": "pt-3563-ex1",
    "提案書を確認後、すぐに返事をします。": "pt-3157-ex1",
    "その言葉、元気が出る言葉ですね。": "pt-2165-ex1",
    "現金ではお釣りが出ないと言われました。": "pt-3564-ex1",
    "報告書を確認後、すぐに返事をします。": "pt-3158-ex1",
    "その言葉が心に残りました。": "pt-2166-ex1",
    "ポイントではお釣りが出ないと言われました。": "pt-3565-ex1",
    "予算案を確認後、すぐに返事をします。": "pt-3159-ex1",
    "この景色が印象に残りました。": "pt-2167-ex1",
    "クーポンではお釣りが出ないと言われました。": "pt-3566-ex1",
    "納品書を確認後、すぐに返事をします。": "pt-3160-ex1",
    "合格の知らせを聞いてすごく嬉しいです。": "pt-2168-ex1",
    "レシートではお釣りが出ないと言われました。": "pt-3567-ex1",
    "見積書を会議室に持って行きます。": "pt-3161-ex1",
    "無事についてほっと安心しました。": "pt-2169-ex1",
    "割引券ではお釣りが出ないと言われました。": "pt-3568-ex1",
    "請求書を会議室に持って行きます。": "pt-3162-ex1",
    "引っ越してちょっと寂しいです。": "pt-2170-ex1",
    "電子マネーではお釣りが出ないと言われました。": "pt-3569-ex1",
    "議事録を会議室に持って行きます。": "pt-3163-ex1",
    "旅行が楽しみで仕方ありません。": "pt-2171-ex1",
    "商品券ではお釣りが出ないと言われました。": "pt-3570-ex1",
    "スケジュールを会議室に持って行きます。": "pt-3164-ex1",
    "順番が近づいて緊張してきました。": "pt-2172-ex1",
    "会員証ではお釣りが出ないと言われました。": "pt-3571-ex1",
    "仕様書を会議室に持って行きます。": "pt-3165-ex1",
    "そういう言い方はイライラしますね。": "pt-2173-ex1",
    "支払い明細ではお釣りが出ないと言われました。": "pt-3572-ex1",
    "契約書を会議室に持って行きます。": "pt-3166-ex1",
    "名前を間違えて恥ずかしくなりました。": "pt-2174-ex1",
    "カードの手数料を聞きました。": "pt-3573-ex1",
    "提案書を会議室に持って行きます。": "pt-3167-ex1",
    "受賞できて嬉しくてたまりません。": "pt-2175-ex1",
    "現金の手数料を聞きました。": "pt-3574-ex1",
    "報告書を会議室に持って行きます。": "pt-3168-ex1",
    "あと一歩で負けて悔しいです。": "pt-2176-ex1",
    "ポイントの手数料を聞きました。": "pt-3575-ex1",
    "予算案を会議室に持って行きます。": "pt-3169-ex1",
    "試合に負けて悔しかったです。": "pt-2177-ex1",
    "クーポンの手数料を聞きました。": "pt-3576-ex1",
    "納品書を会議室に持って行きます。": "pt-3170-ex1",
    "腹が減りました。何か食べましょう。": "pt-2178-ex1",
    "レシートの手数料を聞きました。": "pt-3577-ex1",
    "見積書を本日午後に送信しました。": "pt-3171-ex1",
    "疲れて頭が回りません。": "pt-2179-ex1",
    "割引券の手数料を聞きました。": "pt-3578-ex1",
    "請求書を本日午後に送信しました。": "pt-3172-ex1",
    "その話を聞いてやる気がわきますね。": "pt-2180-ex1",
    "電子マネーの手数料を聞きました。": "pt-3579-ex1",
    "議事録を本日午後に送信しました。": "pt-3173-ex1",
    "話を聞いて気分がすっきりしました。": "pt-2181-ex1",
    "商品券の手数料を聞きました。": "pt-3580-ex1",
    "スケジュールを本日午後に送信しました。": "pt-3174-ex1",
    "明日の会議が気が重いです。": "pt-2182-ex1",
    "会員証の手数料を聞きました。": "pt-3581-ex1",
    "仕様書を本日午後に送信しました。": "pt-3175-ex1",
    "みんなの前で名前を間違えて、顔から火が出るほど恥ずかしかったです。": "pt-2183-ex1",
    "支払い明細の手数料を聞きました。": "pt-3582-ex1",
    "契約書を本日午後に送信しました。": "pt-3176-ex1",
    "映画を見て涙が止まりませんでした。": "pt-2184-ex1",
    "カードを返してもらいました。": "pt-3583-ex1",
    "提案書を本日午後に送信しました。": "pt-3177-ex1",
    "あの動画を見て笑いが止まりませんでした。": "pt-2185-ex1",
    "現金を返してもらいました。": "pt-3584-ex1",
    "報告書を本日午後に送信しました。": "pt-3178-ex1",
    "みんなの優しさに心が温まりました。": "pt-2186-ex1",
    "ポイントを返してもらいました。": "pt-3585-ex1",
    "予算案を本日午後に送信しました。": "pt-3179-ex1",
    "最後の場面で感動して言葉が出ませんでした。": "pt-2187-ex1",
    "クーポンを返してもらいました。": "pt-3586-ex1",
    "納品書を本日午後に送信しました。": "pt-3180-ex1",
    "複雑でなんとも言えない気持ちです。": "pt-2188-ex1",
    "レシートを返してもらいました。": "pt-3587-ex1",
    "見積書の締め切りは来週に変更になりました。": "pt-3181-ex1",
    "合格したけど、複雑な気持ちです。": "pt-2189-ex1",
    "割引券を返してもらいました。": "pt-3588-ex1",
    "請求書の締め切りは来週に変更になりました。": "pt-3182-ex1",
    "悪い知らせを聞いて落ち込みました。": "pt-2190-ex1",
    "電子マネーを返してもらいました。": "pt-3589-ex1",
    "議事録の締め切りは来週に変更になりました。": "pt-3183-ex1",
    "雨の日は元気が出ません。": "pt-2191-ex1",
    "商品券を返してもらいました。": "pt-3590-ex1",
    "スケジュールの締め切りは来週に変更になりました。": "pt-3184-ex1",
    "失敗したけど、気を取り直して頑張ります。": "pt-2192-ex1",
    "会員証を返してもらいました。": "pt-3591-ex1",
    "仕様書の締め切りは来週に変更になりました。": "pt-3185-ex1",
    "これで終わりですか。安心してもいいですか。": "pt-2193-ex1",
    "支払い明細を返してもらいました。": "pt-3592-ex1",
    "契約書の締め切りは来週に変更になりました。": "pt-3186-ex1",
    "いい知らせがあったんですね、ほっとした顔をしていますね。": "pt-2194-ex1",
    "ポイントが貯まるかレジで聞きました。": "pt-3593-ex1",
    "提案書の締め切りは来週に変更になりました。": "pt-3187-ex1",
    "とてもうれしそうです。何かあったんですか。": "pt-2195-ex1",
    "クーポンの使い方を聞きました。": "pt-3594-ex1",
    "報告書の締め切りは来週に変更になりました。": "pt-3188-ex1",
    "何か悩みがありますか。つらそうです。": "pt-2196-ex1",
    "電子マネーに五千円チャージしました。": "pt-3595-ex1",
    "予算案の締め切りは来週に変更になりました。": "pt-3189-ex1",
    "大丈夫？平気そうに見えます。": "pt-2197-ex1",
    "カードで支払うと伝えました。": "pt-3596-ex1",
    "納品書の締め切りは来週に変更になりました。": "pt-3190-ex1",
    "今日は疲れた様子ですね。": "pt-2198-ex1",
    "現金以外の支払い方法を聞きました。": "pt-3597-ex1",
    "見積書を明日の午前中に提出します。": "pt-3191-ex1",
    "最近の調子はいかがですか。": "pt-2199-ex1",
    "現金で支払うと伝えました。": "pt-3598-ex1",
    "請求書を明日の午前中に提出します。": "pt-3192-ex1",
    "お体の加減はいかがですか。": "pt-2200-ex1",
    "割引券を一枚もらいました。": "pt-3599-ex1",
    "議事録を明日の午前中に提出します。": "pt-3193-ex1",
    "そのジャケット、かっこいいですね。": "pt-2201-ex1",
    "電子マネーの残高を確認しました。": "pt-3600-ex1",
    "スケジュールを明日の午前中に提出します。": "pt-3194-ex1",
    "笑顔がすてきですね。": "pt-2202-ex1",
    "仕様書を明日の午前中に提出します。": "pt-3195-ex1",
    "その色、お似合いですね。": "pt-2203-ex1",
    "契約書を明日の午前中に提出します。": "pt-3196-ex1",
    "眼鏡、似合ってるよ。": "pt-2204-ex1",
    "提案書を明日の午前中に提出します。": "pt-3197-ex1",
    "その考え方、素敵です。": "pt-2205-ex1",
    "報告書を明日の午前中に提出します。": "pt-3198-ex1",
    "新しいヘアスタイル、いい感じですね。": "pt-2206-ex1",
    "予算案を明日の午前中に提出します。": "pt-3199-ex1",
    "おしゃれですね。どこで買ったんですか。": "pt-2207-ex1",
    "納品書を明日の午前中に提出します。": "pt-3200-ex1",
    "その服の組み合わせ、センスがいいですね。": "pt-2208-ex1",
    "いつも笑顔が素敵ですね。": "pt-2209-ex1",
    "和服がよく似合いますね。": "pt-2210-ex1",
    "かわいい！それどこで買ったの？": "pt-2211-ex1",
    "きれい！この景色！": "pt-2212-ex1",
    "やさしいですね。ありがとうございます。": "pt-2213-ex1",
    "いつも優しい人ですね。": "pt-2214-ex1",
    "気が利きますね。助かります。": "pt-2215-ex1",
    "その計算がすぐできるなんて、頭がいいですね。": "pt-2216-ex1",
    "おもしろい人ですね。話が楽しい。": "pt-2217-ex1",
    "初めてなのに、話しやすいですね。": "pt-2218-ex1",
    "一緒にいると安心するね。": "pt-2219-ex1",
    "今日一日、一緒にいると楽しいです。": "pt-2220-ex1",
    "あなたの隣は、一緒にいると落ち着きます。": "pt-2221-ex1",
    "仕事ぶりを尊敬しています。": "pt-2222-ex1",
    "いつもすごいなあと思っています。": "pt-2223-ex1",
    "料理、お上手ですね。": "pt-2224-ex1",
    "うまい！この絵すごい。": "pt-2225-ex1",
    "歌、上手だね。": "pt-2226-ex1",
    "センスあるね、その写真。": "pt-2227-ex1",
    "褒めてくれてありがとう、うれしいです。": "pt-2228-ex1",
    "そんなことないです。ありがとうございます。": "pt-2229-ex1",
    "今日は楽しかった。また連絡するね。": "pt-2230-ex1",
    "今日は楽しかったよ。連絡待ってるね。": "pt-2231-ex1",
    "また誘うね。今度遊ぼうね。": "pt-2232-ex1",
    "おいしい店を見つけたんだ。今度ご飯行こう。": "pt-2233-ex1",
    "今日はありがとう。今度会おうね。": "pt-2234-ex1",
    "とても楽しかったです。また誘ってね。": "pt-2235-ex1",
    "時間は作りやすいので、いつでも誘ってください。": "pt-2236-ex1",
    "ごめんね、友達のままでいようね。": "pt-2237-ex1",
    "ごめんね。友達でいられますか。": "pt-2238-ex1",
    "転校しても、ずっと友達だよ。": "pt-2239-ex1",
    "いい友達です。感謝してます。": "pt-2240-ex1",
    "親友です。何でも話せます。": "pt-2241-ex1",
    "これから仲良くしようね。": "pt-2242-ex1",
    "手伝ってくれて、いつもありがとう。": "pt-2243-ex1",
    "仕事でも、いつも助かってるよ。": "pt-2244-ex1",
    "本当に感謝してるよ。": "pt-2245-ex1",
    "手伝ってくれて、おかげで助かったよ。": "pt-2246-ex1",
    "ずっと前から好きです。": "pt-2247-ex1",
    "大好きです。付き合ってください。": "pt-2248-ex1",
    "ごめんなさい、彼氏がいます。": "pt-2250-ex1",
    "彼女がいます。ごめんなさい。": "pt-2251-ex1",
    "失礼ですが、独身ですか。": "pt-2252-ex1",
    "失礼ですが、恋人いますか。": "pt-2253-ex1",
    "実は好きな人がいます。": "pt-2254-ex1",
    "そういう話は面白いですね。好きなタイプは何ですか。": "pt-2255-ex1",
    "そういうところ、タイプです。": "pt-2256-ex1",
    "いつも気遣ってくれる、優しいところが好きです。": "pt-2257-ex1",
    "そうやって笑う、笑顔が好きです。": "pt-2258-ex1",
    "手をつなぐと、一緒にいると安心します。": "pt-2259-ex1",
    "早く会いたいです。": "pt-2260-ex1",
    "会いたかった！元気だった？": "pt-2261-ex1",
    "半月ぶりですね。会えて嬉しいです。": "pt-2262-ex1",
    "また今度話したいです。連絡くれると嬉しいです。": "pt-2263-ex1",
    "起きてきたね。おはよう、大好き。": "pt-2264-ex1",
    "もう寝るね。おやすみ、また明日ね。": "pt-2265-ex1",
    "歩いて帰ろう。今夜は月がきれいですね。": "pt-2266-ex1",
    "月がきれいですね。一緒に見たいです。": "pt-2267-ex1",
    "この後、一緒に帰りませんか。": "pt-2268-ex1",
    "この後することある？一緒に帰ろう。": "pt-2269-ex1",
    "お昼、一緒にご飯を食べませんか。": "pt-2270-ex1",
    "映画の話をしていましたね。今度の週末、空いていますか。": "pt-2271-ex1",
    "新作が公開されました。映画を見に行きませんか。": "pt-2272-ex1",
    "休みの日、どこか行きたいですか。": "pt-2273-ex1",
    "どこか行きたいですか。どこでもいいですよ。": "pt-2274-ex1",
    "今夜は何が食べたいですか。": "pt-2275-ex1",
    "なんでもいいです。あなたの好きなもので。": "pt-2276-ex1",
    "イタリアンはどうですか。": "pt-2277-ex1",
    "公園に行きませんか。いいですね、行きましょう。": "pt-2278-ex1",
    "今日は短かったですね。また会いたいです。": "pt-2279-ex1",
    "冬に帰ります。また会ってくれますか。": "pt-2280-ex1",
    "ケンさんのことが好きです。": "pt-2281-ex1",
    "好きです。付き合えますか。": "pt-2282-ex1",
    "今すぐにとは言いません。返事はゆっくりでいいです。": "pt-2283-ex1",
    "とても嬉しいです。でも、気持ちに答えられなくてごめんね。": "pt-2284-ex1",
    "先月、彼氏と別れました。": "pt-2285-ex1",
    "失恋しました。元気出さないと。": "pt-2286-ex1",
    "元気出してね。次があるよ。": "pt-2287-ex1",
    "つらかったね。話を聞くよ。": "pt-2288-ex1",
    "落ち込んでるね。ずっとそばにいるよ。": "pt-2289-ex1",
    "いつでも味方だよ。": "pt-2290-ex1",
    "悩みがあったら相談に乗るよ。": "pt-2291-ex1",
    "我慢しないで、何でも話してね。": "pt-2292-ex1",
    "大丈夫、信じてるよ。": "pt-2293-ex1",
    "頑張って。応援してる。": "pt-2294-ex1",
    "おめでとう！やったね！": "pt-2295-ex1",
    "今日はあなたの誕生日だね。お誕生日おめでとう。": "pt-2296-ex1",
    "本日はお誕生日ですね。お誕生日おめでとうございます。": "pt-2297-ex1",
    "誕生日プレゼント、ありがとう。": "pt-2298-ex1",
    "こんなに嬉しくて泣きそうです。": "pt-2299-ex1",
    "最高の一日でした。ありがとう。": "pt-2300-ex1",
    "あの夏の旅行は、忘れられない思い出です。": "pt-2301-ex1",
    "今日はありがとう。またデートしましょう。": "pt-2302-ex1",
    "今度デートに行きませんか。": "pt-2303-ex1",
    "初めてのデートです。手をつないでもいいですか。": "pt-2304-ex1",
    "風が冷たいね。手をつなごう。": "pt-2305-ex1",
    "顔が近いですよ。ちょっと近いよ。": "pt-2306-ex1",
    "そんなに見ないで、照れるよ。": "pt-2307-ex1",
    "そういうかわいいところが好きです。": "pt-2308-ex1",
    "真剣なところ、かっこいいところが好きです。": "pt-2309-ex1",
    "落ち込んでいたら電話をくれた。優しい言葉をありがとう。": "pt-2310-ex1",
    "その一言、うれしい言葉ですね。": "pt-2311-ex1",
    "手紙で気持ちが伝わりました。": "pt-2312-ex1",
    "そんな気持ちがうれしいです。": "pt-2313-ex1",
    "このプレゼント、大切にします。": "pt-2314-ex1",
    "これからも、ずっと一緒にいたいです。": "pt-2315-ex1",
    "毎日が楽しいです。一緒にいられて幸せです。": "pt-2316-ex1",
    "旅行は楽しかったね。あなたと一緒でよかった。": "pt-2317-ex1",
    "初めて会った日を覚えています。出会えてよかったです。": "pt-2318-ex1",
    "出会えてよかった。ありがとう。": "pt-2319-ex1",
    "出会えたのは運命だと思っています。": "pt-2320-ex1",
    "初めて会った時、一目惚れでした。": "pt-2321-ex1",
    "ずっと前から、ずっと好きでした。": "pt-2322-ex1",
    "そういうこと言うと、また好きになっちゃいそう。": "pt-2323-ex1",
    "今日のかっこいいなあ。": "pt-2324-ex1",
    "寝顔、かわいいなあ。": "pt-2325-ex1",
    "荷物を持ってくれるの、優しいなあ。": "pt-2326-ex1",
    "困ったときにすぐ来てくれる。頼りになるね。": "pt-2327-ex1",
    "これからも頼りにしています。": "pt-2328-ex1",
    "守ってくれそうな人ですね。": "pt-2329-ex1",
    "一緒にいると安心できそう。": "pt-2330-ex1",
    "話が合いますね。楽しいです。": "pt-2331-ex1",
    "好きな音楽が同じですね。気が合いますね。": "pt-2332-ex1",
    "会話が弾みますね。波長が合いますね。": "pt-2333-ex1",
    "なんだか前から知っているみたい。初めて会った気がしません。": "pt-2334-ex1",
    "自然に話せるね。前から知っていたみたい。": "pt-2335-ex1",
    "あなたといると自然体でいられます。": "pt-2336-ex1",
    "あなたの前では素の自分でいられる。": "pt-2337-ex1",
    "最近、いつも無理してない？": "pt-2338-ex1",
    "無理しているように見えるよ。疲れたら休んでね。": "pt-2339-ex1",
    "ご飯、食べた？ちゃんと食べてね。": "pt-2340-ex1",
    "今夜はちゃんと寝てね。": "pt-2341-ex1",
    "寒いから風邪ひかないでね。": "pt-2342-ex1",
    "気をつけて帰ってね。連絡してね。": "pt-2343-ex1",
    "気をつけて帰ってね。着いたら連絡してね。": "pt-2344-ex1",
    "連絡がなくて心配したよ。無事でよかった。": "pt-2345-ex1",
    "遅いから心配したよ。": "pt-2346-ex1",
    "遅くなってしまった。心配かけてごめんね。": "pt-2347-ex1",
    "会えてよかった。元気そうで安心した。": "pt-2348-ex1",
    "会いたいな。今何してる？": "pt-2349-ex1",
    "会いたい。声が聞きたい。": "pt-2350-ex1",
    "今電話してもいい？": "pt-2351-ex1",
    "声が聞きたくなった。電話しようか。": "pt-2352-ex1",
    "今夜、ビデオ通話しない？": "pt-2353-ex1",
    "ひま？今何してる？": "pt-2354-ex1",
    "今忙しい？ちょっと話したい。": "pt-2355-ex1",
    "返事ありがとう。嬉しい。": "pt-2356-ex1",
    "忙しいのに、いつも連絡くれてありがとう。": "pt-2357-ex1",
    "おやすみなさい。ゆっくり休んで。": "pt-2358-ex1",
    "電話ありがとう。また明日ね。": "pt-2359-ex1",
    "またね！": "pt-2360-ex1",
    "バイバイ。気をつけて。": "pt-2361-ex1",
    "じゃあね。また連絡する。": "pt-2362-ex1",
    "今会議中。またあとで。": "pt-2363-ex1",
    "今度いつ会える？早く会いたい。": "pt-2364-ex1",
    "来週はどう？時間ある？": "pt-2365-ex1",
    "今度いつ会える？いつでも空いてるよ。": "pt-2366-ex1",
    "とても嬉しいです。好きって言ってくれてありがとう。": "pt-2367-ex1",
    "いつもかわいい笑顔ですね。": "pt-2368-ex1",
    "真剣なかっこいい姿勢ですね。": "pt-2369-ex1",
    "今日は一段と美しいですね。": "pt-2370-ex1",
    "並んでみてください。お似合いの二人ですね。": "pt-2371-ex1",
    "双子の姉妹、いい関係ですね。": "pt-2372-ex1",
    "お二人、仲がいいですね。": "pt-2373-ex1",
    "見ているとこちらまで嬉しいです。いつも楽しそうですね。": "pt-2374-ex1",
    "そんなふうに言ってくれると頼もしいですね。": "pt-2375-ex1",
    "あなたがいてくれると心強いです。": "pt-2376-ex1",
    "先輩は尊敬できる人です。": "pt-2377-ex1",
    "優しくするあなたのそういうところが好きです。": "pt-2378-ex1",
    "いつも話していて楽しいです。": "pt-2379-ex1",
    "もうこんな時間ですね。一緒にいると時間を忘れます。": "pt-2380-ex1",
    "今日話していて、また会いたいと思っています。": "pt-2381-ex1",
    "気づいたら好きになってしまいました。": "pt-2382-ex1",
    "真剣にお願いがあります。付き合ってほしいです。": "pt-2383-ex1",
    "ずっと言えなかったけれど、気持ちを伝えたいです。": "pt-2384-ex1",
    "ありがとう。返事をお待ちしています。": "pt-2385-ex1",
    "嬉しい返事をありがとう。大切にします。": "pt-2386-ex1",
    "ごめんなさい、お断りしてごめんなさい。": "pt-2387-ex1",
    "気持ちはありがたいです。でもごめんなさい。": "pt-2388-ex1",
    "恋人にはなれないけど、いい友達でいたいです。": "pt-2389-ex1",
    "今は恋人というより友達に近いです。": "pt-2390-ex1",
    "彼と上手くいっています。ありがとう。": "pt-2391-ex1",
    "彼女と3年になります。彼女のこと、本当に大切にしています。": "pt-2392-ex1",
    "毎月会ってるんですか。遠距離恋愛は大変ですね。": "pt-2393-ex1",
    "予定が合わなくて。彼と同じくらい仕事も大事です。": "pt-2394-ex1",
    "仲がいいですね。毎日連絡を取り合っています。": "pt-2395-ex1",
    "今週会えますか。週末に会う約束をしています。": "pt-2396-ex1",
    "週末のデートは楽しかったですか。": "pt-2397-ex1",
    "その言葉はひどいです。相手の気持ちを考えてください。": "pt-2398-ex1",
    "無理に変わらなくていい。ありのままのあなたが好きです。": "pt-2399-ex1",
    "つらいときもあるけど、いつも笑っていてほしいです。": "pt-2400-ex1",
    "写真を送ってもらいました。": "pt-3601-ex1",
    "動画を送ってもらいました。": "pt-3602-ex1",
    "メッセージを送ってもらいました。": "pt-3603-ex1",
    "スタンプを送ってもらいました。": "pt-3604-ex1",
    "リンクを送ってもらいました。": "pt-3605-ex1",
    "通知を送ってもらいました。": "pt-3606-ex1",
    "アカウントを送ってもらいました。": "pt-3607-ex1",
    "グループを送ってもらいました。": "pt-3608-ex1",
    "パスワードを送ってもらいました。": "pt-3609-ex1",
    "アプリを送ってもらいました。": "pt-3610-ex1",
    "動画を見せてもらいました。": "pt-3611-ex1",
    "メッセージを見せてもらいました。": "pt-3612-ex1",
    "スタンプを見せてもらいました。": "pt-3613-ex1",
    "リンクを見せてもらいました。": "pt-3614-ex1",
    "通知を見せてもらいました。": "pt-3615-ex1",
    "アカウントを見せてもらいました。": "pt-3616-ex1",
    "グループを見せてもらいました。": "pt-3617-ex1",
    "パスワードを見せてもらいました。": "pt-3618-ex1",
    "アプリを見せてもらいました。": "pt-3619-ex1",
    "写真が届かないので送り直してもらいました。": "pt-3620-ex1",
    "動画が届かないので送り直してもらいました。": "pt-3621-ex1",
    "メッセージが届かないので送り直してもらいました。": "pt-3622-ex1",
    "スタンプが届かないので送り直してもらいました。": "pt-3623-ex1",
    "リンクが届かないので送り直してもらいました。": "pt-3624-ex1",
    "通知が届かないので送り直してもらいました。": "pt-3625-ex1",
    "アカウントが届かないので送り直してもらいました。": "pt-3626-ex1",
    "グループが届かないので送り直してもらいました。": "pt-3627-ex1",
    "パスワードが届かないので送り直してもらいました。": "pt-3628-ex1",
    "アプリが届かないので送り直してもらいました。": "pt-3629-ex1",
    "写真を変える方法を聞きました。": "pt-3630-ex1",
    "動画を変える方法を聞きました。": "pt-3631-ex1",
    "メッセージを変える方法を聞きました。": "pt-3632-ex1",
    "スタンプを変える方法を聞きました。": "pt-3633-ex1",
    "リンクを変える方法を聞きました。": "pt-3634-ex1",
    "通知を変える方法を聞きました。": "pt-3635-ex1",
    "アカウントを変える方法を聞きました。": "pt-3636-ex1",
    "グループを変える方法を聞きました。": "pt-3637-ex1",
    "パスワードを変える方法を聞きました。": "pt-3638-ex1",
    "アプリを変える方法を聞きました。": "pt-3639-ex1",
    "写真の設定を開きました。": "pt-3640-ex1",
    "動画の設定を開きました。": "pt-3641-ex1",
    "メッセージの設定を開きました。": "pt-3642-ex1",
    "スタンプの設定を開きました。": "pt-3643-ex1",
    "リンクの設定を開きました。": "pt-3644-ex1",
    "通知の設定を開きました。": "pt-3645-ex1",
    "アカウントの設定を開きました。": "pt-3646-ex1",
    "グループの設定を開きました。": "pt-3647-ex1",
    "パスワードの設定を開きました。": "pt-3648-ex1",
    "アプリの設定を開きました。": "pt-3649-ex1",
    "写真を消してもいいか聞きました。": "pt-3650-ex1",
    "動画を消してもいいか聞きました。": "pt-3651-ex1",
    "メッセージを消してもいいか聞きました。": "pt-3652-ex1",
    "スタンプを消してもいいか聞きました。": "pt-3653-ex1",
    "リンクを消してもいいか聞きました。": "pt-3654-ex1",
    "通知を消してもいいか聞きました。": "pt-3655-ex1",
    "アカウントを消してもいいか聞きました。": "pt-3656-ex1",
    "グループを消してもいいか聞きました。": "pt-3657-ex1",
    "パスワードを消してもいいか聞きました。": "pt-3658-ex1",
    "アプリを消してもいいか聞きました。": "pt-3659-ex1",
    "写真を友だちに共有しました。": "pt-3660-ex1",
    "動画を友だちに共有しました。": "pt-3661-ex1",
    "メッセージを友だちに共有しました。": "pt-3662-ex1",
    "スタンプを友だちに共有しました。": "pt-3663-ex1",
    "リンクを友だちに共有しました。": "pt-3664-ex1",
    "通知を友だちに共有しました。": "pt-3665-ex1",
    "アカウントを友だちに共有しました。": "pt-3666-ex1",
    "グループを友だちに共有しました。": "pt-3667-ex1",
    "パスワードを友だちに共有しました。": "pt-3668-ex1",
    "アプリを友だちに共有しました。": "pt-3669-ex1",
    "写真を登録する必要があるか聞きました。": "pt-3670-ex1",
    "動画を登録する必要があるか聞きました。": "pt-3671-ex1",
    "メッセージを登録する必要があるか聞きました。": "pt-3672-ex1",
    "スタンプを登録する必要があるか聞きました。": "pt-3673-ex1",
    "リンクを登録する必要があるか聞きました。": "pt-3674-ex1",
    "通知を登録する必要があるか聞きました。": "pt-3675-ex1",
    "アカウントを登録する必要があるか聞きました。": "pt-3676-ex1",
    "グループを登録する必要があるか聞きました。": "pt-3677-ex1",
    "パスワードを登録する必要があるか聞きました。": "pt-3678-ex1",
    "アプリを登録する必要があるか聞きました。": "pt-3679-ex1",
    "写真にお金がかかるか確かめました。": "pt-3680-ex1",
    "動画にお金がかかるか確かめました。": "pt-3681-ex1",
    "メッセージにお金がかかるか確かめました。": "pt-3682-ex1",
    "スタンプにお金がかかるか確かめました。": "pt-3683-ex1",
    "リンクにお金がかかるか確かめました。": "pt-3684-ex1",
    "通知にお金がかかるか確かめました。": "pt-3685-ex1",
    "アカウントにお金がかかるか確かめました。": "pt-3686-ex1",
    "グループにお金がかかるか確かめました。": "pt-3687-ex1",
    "パスワードにお金がかかるか確かめました。": "pt-3688-ex1",
    "アプリにお金がかかるか確かめました。": "pt-3689-ex1",
    "写真について聞かれました。": "pt-3690-ex1",
    "動画について聞かれました。": "pt-3691-ex1",
    "メッセージについて聞かれました。": "pt-3692-ex1",
    "スタンプについて聞かれました。": "pt-3693-ex1",
    "リンクについて聞かれました。": "pt-3694-ex1",
    "通知について聞かれました。": "pt-3695-ex1",
    "アカウントについて聞かれました。": "pt-3696-ex1",
    "グループについて聞かれました。": "pt-3697-ex1",
    "パスワードについて聞かれました。": "pt-3698-ex1",
    "アプリについて聞かれました。": "pt-3699-ex1",
    "写真を使ってもいいか聞きました。": "pt-3700-ex1",
    "動画を使ってもいいか聞きました。": "pt-3701-ex1",
    "メッセージを使ってもいいか聞きました。": "pt-3702-ex1",
    "スタンプを使ってもいいか聞きました。": "pt-3703-ex1",
    "リンクを使ってもいいか聞きました。": "pt-3704-ex1",
    "通知を使ってもいいか聞きました。": "pt-3705-ex1",
    "アカウントを使ってもいいか聞きました。": "pt-3706-ex1",
    "グループを使ってもいいか聞きました。": "pt-3707-ex1",
    "パスワードを使ってもいいか聞きました。": "pt-3708-ex1",
    "アプリを使ってもいいか聞きました。": "pt-3709-ex1",
    "写真が使えないと伝えました。": "pt-3710-ex1",
    "動画が使えないと伝えました。": "pt-3711-ex1",
    "メッセージが使えないと伝えました。": "pt-3712-ex1",
    "スタンプが使えないと伝えました。": "pt-3713-ex1",
    "リンクが使えないと伝えました。": "pt-3714-ex1",
    "通知が使えないと伝えました。": "pt-3715-ex1",
    "アカウントが使えないと伝えました。": "pt-3716-ex1",
    "グループが使えないと伝えました。": "pt-3717-ex1",
    "パスワードが使えないと伝えました。": "pt-3718-ex1",
    "アプリが使えないと伝えました。": "pt-3719-ex1",
    "写真を開いてもらいました。": "pt-3720-ex1",
    "動画を開いてもらいました。": "pt-3721-ex1",
    "メッセージを開いてもらいました。": "pt-3722-ex1",
    "スタンプを開いてもらいました。": "pt-3723-ex1",
    "リンクを開いてもらいました。": "pt-3724-ex1",
    "通知を開いてもらいました。": "pt-3725-ex1",
    "アカウントを開いてもらいました。": "pt-3726-ex1",
    "グループを開いてもらいました。": "pt-3727-ex1",
    "パスワードを開いてもらいました。": "pt-3728-ex1",
    "アプリを開いてもらいました。": "pt-3729-ex1",
    "写真の名前をメモしました。": "pt-3730-ex1",
    "動画の名前をメモしました。": "pt-3731-ex1",
    "メッセージの名前をメモしました。": "pt-3732-ex1",
    "スタンプの名前をメモしました。": "pt-3733-ex1",
    "リンクの名前をメモしました。": "pt-3734-ex1",
    "通知の名前をメモしました。": "pt-3735-ex1",
    "アカウントの名前をメモしました。": "pt-3736-ex1",
    "グループの名前をメモしました。": "pt-3737-ex1",
    "パスワードの名前をメモしました。": "pt-3738-ex1",
    "アプリの名前をメモしました。": "pt-3739-ex1",
    "写真を忘れたのでもう一度聞きました。": "pt-3740-ex1",
    "動画を忘れたのでもう一度聞きました。": "pt-3741-ex1",
    "メッセージを忘れたのでもう一度聞きました。": "pt-3742-ex1",
    "スタンプを忘れたのでもう一度聞きました。": "pt-3743-ex1",
    "リンクを忘れたのでもう一度聞きました。": "pt-3744-ex1",
    "通知を忘れたのでもう一度聞きました。": "pt-3745-ex1",
    "アカウントを忘れたのでもう一度聞きました。": "pt-3746-ex1",
    "グループを忘れたのでもう一度聞きました。": "pt-3747-ex1",
    "アプリを忘れたのでもう一度聞きました。": "pt-3748-ex1",
    "写真をもう一度送ってもらいました。": "pt-3749-ex1",
    "動画をもう一度送ってもらいました。": "pt-3750-ex1",
    "メッセージをもう一度送ってもらいました。": "pt-3751-ex1",
    "スタンプをもう一度送ってもらいました。": "pt-3752-ex1",
    "リンクをもう一度送ってもらいました。": "pt-3753-ex1",
    "通知をもう一度送ってもらいました。": "pt-3754-ex1",
    "アカウントをもう一度送ってもらいました。": "pt-3755-ex1",
    "グループをもう一度送ってもらいました。": "pt-3756-ex1",
    "パスワードをもう一度送ってもらいました。": "pt-3757-ex1",
    "アプリをもう一度送ってもらいました。": "pt-3758-ex1",
    "写真を家族にも送りました。": "pt-3759-ex1",
    "動画を家族にも送りました。": "pt-3760-ex1",
    "メッセージを家族にも送りました。": "pt-3761-ex1",
    "スタンプを家族にも送りました。": "pt-3762-ex1",
    "リンクを家族にも送りました。": "pt-3763-ex1",
    "通知を家族にも送りました。": "pt-3764-ex1",
    "アカウントを家族にも送りました。": "pt-3765-ex1",
    "グループを家族にも送りました。": "pt-3766-ex1",
    "パスワードを家族にも送りました。": "pt-3767-ex1",
    "アプリを家族にも送りました。": "pt-3768-ex1",
    "写真の通知が来ないので設定を見直しました。": "pt-3769-ex1",
    "動画の通知が来ないので設定を見直しました。": "pt-3770-ex1",
    "メッセージの通知が来ないので設定を見直しました。": "pt-3771-ex1",
    "スタンプの通知が来ないので設定を見直しました。": "pt-3772-ex1",
    "リンクの通知が来ないので設定を見直しました。": "pt-3773-ex1",
    "通知の通知が来ないので設定を見直しました。": "pt-3774-ex1",
    "アカウントの通知が来ないので設定を見直しました。": "pt-3775-ex1",
    "グループの通知が来ないので設定を見直しました。": "pt-3776-ex1",
    "パスワードの通知が来ないので設定を見直しました。": "pt-3777-ex1",
    "アプリの通知が来ないので設定を見直しました。": "pt-3778-ex1",
    "写真を追加できるか聞きました。": "pt-3779-ex1",
    "動画を追加できるか聞きました。": "pt-3780-ex1",
    "メッセージを追加できるか聞きました。": "pt-3781-ex1",
    "スタンプを追加できるか聞きました。": "pt-3782-ex1",
    "リンクを追加できるか聞きました。": "pt-3783-ex1",
    "通知を追加できるか聞きました。": "pt-3784-ex1",
    "アカウントを追加できるか聞きました。": "pt-3785-ex1",
    "グループを追加できるか聞きました。": "pt-3786-ex1",
    "パスワードを追加できるか聞きました。": "pt-3787-ex1",
    "アプリを追加できるか聞きました。": "pt-3788-ex1",
    "写真の使い方を教えてもらいました。": "pt-3789-ex1",
    "動画の使い方を教えてもらいました。": "pt-3790-ex1",
    "メッセージの使い方を教えてもらいました。": "pt-3791-ex1",
    "スタンプの使い方を教えてもらいました。": "pt-3792-ex1",
    "リンクの使い方を教えてもらいました。": "pt-3793-ex1",
    "通知の使い方を教えてもらいました。": "pt-3794-ex1",
    "アカウントの使い方を教えてもらいました。": "pt-3795-ex1",
    "グループの使い方を教えてもらいました。": "pt-3796-ex1",
    "パスワードの使い方を教えてもらいました。": "pt-3797-ex1",
    "アプリの使い方を教えてもらいました。": "pt-3798-ex1",
    "写真をダウンロードしました。": "pt-3799-ex1",
    "動画を保存してもいいか聞きました。": "pt-3800-ex1",
    "電気代を確認しました。": "pt-3801-ex1",
    "水道代を確認しました。": "pt-3802-ex1",
    "ガス代を確認しました。": "pt-3803-ex1",
    "家賃を確認しました。": "pt-3804-ex1",
    "インターネット代を確認しました。": "pt-3805-ex1",
    "携帯代を確認しました。": "pt-3806-ex1",
    "税金を確認しました。": "pt-3807-ex1",
    "保険料を確認しました。": "pt-3808-ex1",
    "駐車場代を確認しました。": "pt-3809-ex1",
    "管理費を確認しました。": "pt-3810-ex1",
    "電気代を今月分払いました。": "pt-3811-ex1",
    "水道代を今月分払いました。": "pt-3812-ex1",
    "ガス代を今月分払いました。": "pt-3813-ex1",
    "家賃を今月分払いました。": "pt-3814-ex1",
    "インターネット代を今月分払いました。": "pt-3815-ex1",
    "携帯代を今月分払いました。": "pt-3816-ex1",
    "保険料を今月分払いました。": "pt-3817-ex1",
    "駐車場代を今月分払いました。": "pt-3818-ex1",
    "管理費を今月分払いました。": "pt-3819-ex1",
    "電気代の支払い期限をカレンダーに書きました。": "pt-3820-ex1",
    "水道代の支払い期限をカレンダーに書きました。": "pt-3821-ex1",
    "ガス代の支払い期限をカレンダーに書きました。": "pt-3822-ex1",
    "家賃の支払い期限をカレンダーに書きました。": "pt-3823-ex1",
    "インターネット代の支払い期限をカレンダーに書きました。": "pt-3824-ex1",
    "携帯代の支払い期限をカレンダーに書きました。": "pt-3825-ex1",
    "税金の支払い期限をカレンダーに書きました。": "pt-3826-ex1",
    "保険料の支払い期限をカレンダーに書きました。": "pt-3827-ex1",
    "駐車場代の支払い期限をカレンダーに書きました。": "pt-3828-ex1",
    "管理費の支払い期限をカレンダーに書きました。": "pt-3829-ex1",
    "電気代が先月より高いと気づきました。": "pt-3830-ex1",
    "水道代が先月より高いと気づきました。": "pt-3831-ex1",
    "ガス代が先月より高いと気づきました。": "pt-3832-ex1",
    "家賃が先月より高いと気づきました。": "pt-3833-ex1",
    "インターネット代が先月より高いと気づきました。": "pt-3834-ex1",
    "携帯代が先月より高いと気づきました。": "pt-3835-ex1",
    "税金が先月より高いと気づきました。": "pt-3836-ex1",
    "保険料が先月より高いと気づきました。": "pt-3837-ex1",
    "駐車場代が先月より高いと気づきました。": "pt-3838-ex1",
    "管理費が先月より高いと気づきました。": "pt-3839-ex1",
    "電気代をカードで払えるか聞きました。": "pt-3840-ex1",
    "水道代をカードで払えるか聞きました。": "pt-3841-ex1",
    "ガス代をカードで払えるか聞きました。": "pt-3842-ex1",
    "家賃をカードで払えるか聞きました。": "pt-3843-ex1",
    "インターネット代をカードで払えるか聞きました。": "pt-3844-ex1",
    "携帯代をカードで払えるか聞きました。": "pt-3845-ex1",
    "税金をカードで払えるか聞きました。": "pt-3846-ex1",
    "保険料をカードで払えるか聞きました。": "pt-3847-ex1",
    "駐車場代をカードで払えるか聞きました。": "pt-3848-ex1",
    "管理費をカードで払えるか聞きました。": "pt-3849-ex1",
    "電気代の引き落とし日を確かめました。": "pt-3850-ex1",
    "水道代の引き落とし日を確かめました。": "pt-3851-ex1",
    "ガス代の引き落とし日を確かめました。": "pt-3852-ex1",
    "インターネット代の引き落とし日を確かめました。": "pt-3853-ex1",
    "携帯代の引き落とし日を確かめました。": "pt-3854-ex1",
    "税金の引き落とし日を確かめました。": "pt-3855-ex1",
    "保険料の引き落とし日を確かめました。": "pt-3856-ex1",
    "駐車場代の引き落とし日を確かめました。": "pt-3857-ex1",
    "管理費の引き落とし日を確かめました。": "pt-3858-ex1",
    "電気代を口座振替にする手続きをしました。": "pt-3859-ex1",
    "水道代を口座振替にする手続きをしました。": "pt-3860-ex1",
    "ガス代を口座振替にする手続きをしました。": "pt-3861-ex1",
    "家賃を口座振替にする手続きをしました。": "pt-3862-ex1",
    "インターネット代を口座振替にする手続きをしました。": "pt-3863-ex1",
    "携帯代を口座振替にする手続きをしました。": "pt-3864-ex1",
    "税金を口座振替にする手続きをしました。": "pt-3865-ex1",
    "保険料を口座振替にする手続きをしました。": "pt-3866-ex1",
    "駐車場代を口座振替にする手続きをしました。": "pt-3867-ex1",
    "管理費を口座振替にする手続きをしました。": "pt-3868-ex1",
    "電気代の明細を送ってもらいました。": "pt-3869-ex1",
    "水道代の明細を送ってもらいました。": "pt-3870-ex1",
    "ガス代の明細を送ってもらいました。": "pt-3871-ex1",
    "家賃の明細を送ってもらいました。": "pt-3872-ex1",
    "インターネット代の明細を送ってもらいました。": "pt-3873-ex1",
    "携帯代の明細を送ってもらいました。": "pt-3874-ex1",
    "税金の明細を送ってもらいました。": "pt-3875-ex1",
    "保険料の明細を送ってもらいました。": "pt-3876-ex1",
    "駐車場代の明細を送ってもらいました。": "pt-3877-ex1",
    "管理費の明細を送ってもらいました。": "pt-3878-ex1",
    "電気代の計算方法を聞きました。": "pt-3879-ex1",
    "水道代の計算方法を聞きました。": "pt-3880-ex1",
    "ガス代の計算方法を聞きました。": "pt-3881-ex1",
    "家賃の計算方法を聞きました。": "pt-3882-ex1",
    "インターネット代の計算方法を聞きました。": "pt-3883-ex1",
    "携帯代の計算方法を聞きました。": "pt-3884-ex1",
    "税金の計算方法を聞きました。": "pt-3885-ex1",
    "保険料の計算方法を聞きました。": "pt-3886-ex1",
    "駐車場代の計算方法を聞きました。": "pt-3887-ex1",
    "管理費の計算方法を聞きました。": "pt-3888-ex1",
    "電気代をまとめて払えるか聞きました。": "pt-3889-ex1",
    "水道代をまとめて払えるか聞きました。": "pt-3890-ex1",
    "ガス代をまとめて払えるか聞きました。": "pt-3891-ex1",
    "家賃をまとめて払えるか聞きました。": "pt-3892-ex1",
    "インターネット代をまとめて払えるか聞きました。": "pt-3893-ex1",
    "携帯代をまとめて払えるか聞きました。": "pt-3894-ex1",
    "税金をまとめて払えるか聞きました。": "pt-3895-ex1",
    "保険料をまとめて払えるか聞きました。": "pt-3896-ex1",
    "駐車場代をまとめて払えるか聞きました。": "pt-3897-ex1",
    "管理費をまとめて払えるか聞きました。": "pt-3898-ex1",
    "電気代の領収書をもらいました。": "pt-3899-ex1",
    "水道代の領収書をもらいました。": "pt-3900-ex1",
    "ガス代の領収書をもらいました。": "pt-3901-ex1",
    "家賃の領収書をもらいました。": "pt-3902-ex1",
    "インターネット代の領収書をもらいました。": "pt-3903-ex1",
    "携帯代の領収書をもらいました。": "pt-3904-ex1",
    "税金の領収書をもらいました。": "pt-3905-ex1",
    "保険料の領収書をもらいました。": "pt-3906-ex1",
    "駐車場代の領収書をもらいました。": "pt-3907-ex1",
    "管理費の領収書をもらいました。": "pt-3908-ex1",
    "電気代のプランを変える方法を聞きました。": "pt-3909-ex1",
    "水道代のプランを変える方法を聞きました。": "pt-3910-ex1",
    "ガス代のプランを変える方法を聞きました。": "pt-3911-ex1",
    "家賃のプランを変える方法を聞きました。": "pt-3912-ex1",
    "インターネット代のプランを変える方法を聞きました。": "pt-3913-ex1",
    "携帯代のプランを変える方法を聞きました。": "pt-3914-ex1",
    "税金のプランを変える方法を聞きました。": "pt-3915-ex1",
    "保険料のプランを変える方法を聞きました。": "pt-3916-ex1",
    "駐車場代のプランを変える方法を聞きました。": "pt-3917-ex1",
    "管理費のプランを変える方法を聞きました。": "pt-3918-ex1",
    "電気代がまだ払えていないと伝えました。": "pt-3919-ex1",
    "水道代がまだ払えていないと伝えました。": "pt-3920-ex1",
    "ガス代がまだ払えていないと伝えました。": "pt-3921-ex1",
    "家賃がまだ払えていないと伝えました。": "pt-3922-ex1",
    "インターネット代がまだ払えていないと伝えました。": "pt-3923-ex1",
    "携帯代がまだ払えていないと伝えました。": "pt-3924-ex1",
    "税金がまだ払えていないと伝えました。": "pt-3925-ex1",
    "保険料がまだ払えていないと伝えました。": "pt-3926-ex1",
    "駐車場代がまだ払えていないと伝えました。": "pt-3927-ex1",
    "管理費がまだ払えていないと伝えました。": "pt-3928-ex1",
    "電気代の割引を聞きました。": "pt-3929-ex1",
    "水道代の割引を聞きました。": "pt-3930-ex1",
    "ガス代の割引を聞きました。": "pt-3931-ex1",
    "家賃の割引を聞きました。": "pt-3932-ex1",
    "インターネット代の割引を聞きました。": "pt-3933-ex1",
    "携帯代の割引を聞きました。": "pt-3934-ex1",
    "税金の割引を聞きました。": "pt-3935-ex1",
    "保険料の割引を聞きました。": "pt-3936-ex1",
    "駐車場代の割引を聞きました。": "pt-3937-ex1",
    "管理費の割引を聞きました。": "pt-3938-ex1",
    "電気代を止めてもらう手続きをしました。": "pt-3939-ex1",
    "水道代を止めてもらう手続きをしました。": "pt-3940-ex1",
    "ガス代を止めてもらう手続きをしました。": "pt-3941-ex1",
    "家賃を止めてもらう手続きをしました。": "pt-3942-ex1",
    "インターネット代を止めてもらう手続きをしました。": "pt-3943-ex1",
    "生ビールを一つお願いします。": "pt-042-ex1",
    "この荷物を預かってもらえますか。": "pt-102-ex2",
    "少し高くつくかもしれません。": "pt-139-ex2",
    "パスポートは必要ですか。": "pt-251-ex2",
    "お水をもらえますか。": "pt-380-ex2",
    "レストランを予約してもらえますか。": "pt-434-ex2",
    "部屋番号を間違えました。": "pt-777-ex2",
    "携帯代を止めてもらう手続きをしました。": "pt-3944-ex1",
    "税金を止めてもらう手続きをしました。": "pt-3945-ex1",
    "保険料を止めてもらう手続きをしました。": "pt-3946-ex1",
    "駐車場代を止めてもらう手続きをしました。": "pt-3947-ex1",
    "管理費を止めてもらう手続きをしました。": "pt-3948-ex1",
    "電気代の申し込みをしました。": "pt-3949-ex1",
    "水道代の申し込みをしました。": "pt-3950-ex1",
    "ガス代の申し込みをしました。": "pt-3951-ex1",
    "家賃の申し込みをしました。": "pt-3952-ex1",
    "インターネット代の申し込みをしました。": "pt-3953-ex1",
    "携帯代の申し込みをしました。": "pt-3954-ex1",
    "税金の申し込みをしました。": "pt-3955-ex1",
    "保険料の申し込みをしました。": "pt-3956-ex1",
    "駐車場代の申し込みをしました。": "pt-3957-ex1",
    "管理費の申し込みをしました。": "pt-3958-ex1",
    "電気代は毎月いくらか聞きました。": "pt-3959-ex1",
    "水道代は毎月いくらか聞きました。": "pt-3960-ex1",
    "ガス代は毎月いくらか聞きました。": "pt-3961-ex1",
    "家賃は毎月いくらか聞きました。": "pt-3962-ex1",
    "インターネット代は毎月いくらか聞きました。": "pt-3963-ex1",
    "携帯代は毎月いくらか聞きました。": "pt-3964-ex1",
    "税金は毎月いくらか聞きました。": "pt-3965-ex1",
    "保険料は毎月いくらか聞きました。": "pt-3966-ex1",
    "駐車場代は毎月いくらか聞きました。": "pt-3967-ex1",
    "管理費は毎月いくらか聞きました。": "pt-3968-ex1",
    "家賃の引き落とし日を確かめました。": "pt-3969-ex1",
    "電気代の問い合わせ先をメモしました。": "pt-3970-ex1",
    "水道代の問い合わせ先をメモしました。": "pt-3971-ex1",
    "ガス代の問い合わせ先をメモしました。": "pt-3972-ex1",
    "家賃の問い合わせ先をメモしました。": "pt-3973-ex1",
    "インターネット代の問い合わせ先をメモしました。": "pt-3974-ex1",
    "携帯代の問い合わせ先をメモしました。": "pt-3975-ex1",
    "税金の問い合わせ先をメモしました。": "pt-3976-ex1",
    "保険料の問い合わせ先をメモしました。": "pt-3977-ex1",
    "駐車場代の問い合わせ先をメモしました。": "pt-3978-ex1",
    "管理費の問い合わせ先をメモしました。": "pt-3979-ex1",
    "電気代が今月だけ高いと気づきました。": "pt-3980-ex1",
    "水道代が今月だけ高いと気づきました。": "pt-3981-ex1",
    "ガス代が今月だけ高いと気づきました。": "pt-3982-ex1",
    "家賃が今月だけ高いと気づきました。": "pt-3983-ex1",
    "インターネット代が今月だけ高いと気づきました。": "pt-3984-ex1",
    "携帯代が今月だけ高いと気づきました。": "pt-3985-ex1",
    "税金が今月だけ高いと気づきました。": "pt-3986-ex1",
    "保険料が今月だけ高いと気づきました。": "pt-3987-ex1",
    "駐車場代が今月だけ高いと気づきました。": "pt-3988-ex1",
    "管理費が今月だけ高いと気づきました。": "pt-3989-ex1",
    "税金の支払いについて相談しました。": "pt-3990-ex1",
    "家賃を振り込む口座をメモしました。": "pt-3991-ex1",
    "電気代の引き落としを確認しました。": "pt-3992-ex1",
    "水道代を調べてもらいました。": "pt-3993-ex1",
    "ガス代の明細を見せてもらいました。": "pt-3994-ex1",
    "インターネット代を安くする方法を聞きました。": "pt-3995-ex1",
    "携帯代の節約方法を調べました。": "pt-3996-ex1",
    "保険料の引き落としが止まったと連絡しました。": "pt-3997-ex1",
    "駐車場代は現金で払いました。": "pt-3998-ex1",
    "管理費に含まれるものを聞きました。": "pt-3999-ex1",
    "税金の納付書を再発行してもらいました。": "pt-4000-ex1",
    "センスいいね、その写真。": "rz-cute-05",
    "笑い方、かわいい。": "rz-cute-06",
    "優しいところ、いいね。": "rz-cute-07",
    "字、きれいだね。": "rz-cute-08",
    "それ、すごくかわいいね。": "rz-cute-09",
    "いつも元気でいいね。": "rz-cute-10",
    "話し方、やわらかくて素敵。": "rz-cute-11",
    "目の輝き、すごくいい。": "rz-cute-12",
    "その笑顔、見てると嬉しくなる。": "rz-cute-13",
    "仕草がかわいいね。": "rz-cute-14",
    "そのリボン、かわいい。": "rz-cute-15",
    "今日の服、春みたいでかわいい。": "rz-cute-16",
    "そのメガネ、よく似合ってる。": "rz-cute-17",
    "手、きれいだね。": "rz-cute-18",
    "その色、すごく似合う。": "rz-cute-20",
    "料理、上手そうだね。": "rz-cute-21",
    "いつも笑顔でかわいいよね。": "rz-cute-22",
    "名前、いいね。": "rz-cute-23",
    "そのアクセサリー、センスいいね。": "rz-cute-24",
    "歩き方、かっこいいね。": "rz-cute-25",
    "その靴、いいね。": "rz-cute-26",
    "姿勢がきれいだね。": "rz-cute-27",
    "今日のヘア、かわいい。": "rz-cute-28",
    "その笑い声、好きだな。": "rz-cute-29",
    "やさしい目だね。": "rz-cute-30",
    "いつも綺麗にしてるね。": "rz-cute-31",
    "その帽子、すごく似合う。": "rz-cute-32",
    "手作りってすごいね。": "rz-cute-33",
    "その選曲、センスいいね。": "rz-cute-34",
    "絵、かわいいね。": "rz-cute-35",
    "笑うと目がかわいいね。": "rz-cute-36",
    "そのピアス、いいね。": "rz-cute-37",
    "今日、なんかかわいいね。": "rz-cute-38",
    "その上着、かわいいね。": "rz-cute-39",
    "笑顔、ずっとかわいい。": "rz-cute-40",
    "声聞くと、なんか安心する。": "rz-crush-05",
    "返事、来るの待ってた。": "rz-crush-06",
    "もっと話したいな。": "rz-crush-07",
    "今、何してる?": "rz-crush-08",
    "週末、会えたら嬉しいな。": "rz-crush-09",
    "あなたと話すと時間があっという間。": "rz-crush-10",
    "なんか、今日も会いたいな。": "rz-crush-11",
    "メッセージ見て、笑顔になった。": "rz-crush-12",
    "近くにいるとドキドキする。": "rz-crush-13",
    "電話、してもいい?": "rz-crush-14",
    "今夜、少しだけ話さない?": "rz-crush-15",
    "あなたの返事、いつも楽しみ。": "rz-crush-16",
    "会った日から、ちょっと気になってる。": "rz-crush-17",
    "今の話、もっと聞きたいな。": "rz-crush-18",
    "笑ってるところ、つい見ちゃう。": "rz-crush-19",
    "あなたと一緒だと楽しい。": "rz-crush-20",
    "なんでだろう、あなたのことばかり考える。": "rz-crush-21",
    "今夜、月がきれいだね。": "rz-crush-22",
    "何時に終わる? 会いたいな。": "rz-crush-23",
    "あなたの名前、呼ぶの好きだな。": "rz-crush-24",
    "ちょっと声、聞きたくなった。": "rz-crush-25",
    "ドキドキして、眠れない。": "rz-crush-26",
    "あなたと居ると、素直になれる。": "rz-crush-27",
    "今度、二人でどこか行こうよ。": "rz-crush-28",
    "いつもありがとう、助かってるよ。": "rz-crush-29",
    "その話、面白くてつい聞き入っちゃった。": "rz-crush-30",
    "今日、偶然会えないかなって思ってた。": "rz-crush-31",
    "あなたの笑顔、私を元気にする。": "rz-crush-32",
    "また今夜、連絡してもいい?": "rz-crush-33",
    "あなたといると、時間忘れちゃう。": "rz-crush-34",
    "何してても、あなたのこと思い出す。": "rz-crush-35",
    "今、会いたいって思った。": "rz-crush-36",
    "あなたの声、もっと聞きたい。": "rz-crush-37",
    "気になってる、ずっと前から。": "rz-crush-38",
    "そばにいると、落ち着くんだ。": "rz-crush-39",
    "今日のあなた、ちょっと素敵だったよ。": "rz-crush-40",
    "そんなに見つめられると、照れるよ。": "rz-flirting-05",
    "暇なとき、誘ってください。": "rz-flirting-06",
    "この後、お茶でもどう?": "rz-flirting-07",
    "今日の服、反則だよ。": "rz-flirting-08",
    "仕事、早く終わらせて会いに行きたい。": "rz-flirting-09",
    "君といると、ドキドキが止まらない。": "rz-flirting-10",
    "連絡、遅くなってごめんね。でも会いたかった。": "rz-flirting-11",
    "実は、少しだけ気になってる。": "rz-flirting-12",
    "その指、かわいいね。": "rz-flirting-13",
    "今度、お酒でも付き合ってください。": "rz-flirting-14",
    "その声で名前、呼ばないで。": "rz-flirting-15",
    "週末、空けといてね。": "rz-flirting-16",
    "今、私のこと考えてたでしょ?": "rz-flirting-17",
    "ご飯、おごるよ。だから来て。": "rz-flirting-18",
    "その笑い、私だけに見せて。": "rz-flirting-19",
    "何回見ても、かっこいいね。": "rz-flirting-20",
    "そろそろ、告白してもいい?": "rz-flirting-21",
    "猫みたいな目だね。": "rz-flirting-22",
    "そんなに優しくすると、好きになっちゃうよ。": "rz-flirting-23",
    "今日、誘ってくれてありがとう。また誘ってね。": "rz-flirting-24",
    "今、可愛いって思ったでしょ。": "rz-flirting-25",
    "ドキドキさせてどうするの?": "rz-flirting-26",
    "その目、見つめられると弱いんだ。": "rz-flirting-27",
    "私のこと、どう思う?": "rz-flirting-28",
    "今夜、夢に出てきそう。": "rz-flirting-29",
    "笑顔、誰にも見せないで。": "rz-flirting-30",
    "私と居るほうが楽しいでしょ?": "rz-flirting-31",
    "一緒に帰らない? 送っていくよ。": "rz-flirting-32",
    "今週、どこか行きたい。あなたと。": "rz-flirting-33",
    "その服、べつに似合ってない…なんてね。": "rz-flirting-34",
    "もっと食べて、いいところも育つよ。": "rz-flirting-35",
    "目、きれいだね。もっと見ていい?": "rz-flirting-36",
    "ドキドキするようなこと、言ってみて。": "rz-flirting-37",
    "今夜、少し遅くなるけど、会える?": "rz-flirting-38",
    "名前、呼ばれるだけで嬉しい。": "rz-flirting-39",
    "その気持ち、私に向いてるといいな。": "rz-flirting-40",
    "友達のままでいい、でも伝えたかった。": "rz-confess-05",
    "あなたと一緒にいると、本気になれる。": "rz-confess-06",
    "好きになってしまいました。": "rz-confess-07",
    "私の気持ち、気づいてた?": "rz-confess-08",
    "このままずっと、そばにいたい。": "rz-confess-09",
    "あなたの全部を、もっと知りたい。": "rz-confess-10",
    "私、あなたのことが好きです。": "rz-confess-11",
    "もしよかったら、私と付き合ってほしい。": "rz-confess-12",
    "こんなに誰かを好きになったのは初めて。": "rz-confess-13",
    "あなたのいいところ、もっと教えてあげたい。": "rz-confess-14",
    "本気で好きです。": "rz-confess-15",
    "一緒にいると、自分らしくいられる。": "rz-confess-16",
    "もっと早く出会いたかった。": "rz-confess-17",
    "あなたの存在が、私の毎日を変えた。": "rz-confess-18",
    "好きって言って、よかった。": "rz-confess-19",
    "答えは急がない。ただ、好きです。": "rz-confess-20",
    "あなたのこと、信じてる。": "rz-confess-21",
    "この気持ち、嘘じゃない。": "rz-confess-22",
    "一緒にいると、未来を想像してしまう。": "rz-confess-23",
    "好きな理由、たくさんあるんだ。": "rz-confess-24",
    "あなたの隣が、私の居場所。": "rz-confess-25",
    "ずっと前から、目で追ってた。": "rz-confess-26",
    "好きです。今までで一番、本気です。": "rz-confess-27",
    "私と一緒に、笑ってくれますか。": "rz-confess-28",
    "あなたが好きです。それだけは本当。": "rz-confess-29",
    "もっと長く、一緒にいたい。": "rz-confess-30",
    "心から、あなたを大切にしたい。": "rz-confess-31",
    "あなたの笑顔を守りたい。": "rz-confess-32",
    "恥ずかしいけど、好きです。": "rz-confess-33",
    "一度だけ、ちゃんと伝えたかった。": "rz-confess-34",
    "あなたと過ごす時間が、一番好きだ。": "rz-confess-35",
    "好きです。これからも、よろしくお願いします。": "rz-confess-36",
    "あなたのペースで、そばにいてほしい。": "rz-confess-37",
    "好きって気持ち、隠せなくなった。": "rz-confess-38",
    "私の未来に、あなたがいてほしい。": "rz-confess-39",
    "ありがとう。あなたに出会えて、本当によかった。": "rz-confess-40",
    "また明日ね、連絡してね。": "rz-couple-05",
    "おかえり。待ってたよ。": "rz-couple-06",
    "ご飯、一緒に食べよう。": "rz-couple-08",
    "今日の服、すごく素敵だよ。": "rz-couple-09",
    "その笑顔、毎日見たいな。": "rz-couple-10",
    "週末、どこ行こうか。": "rz-couple-11",
    "映画、一緒に見ようよ。": "rz-couple-12",
    "抱きしめてもいい?": "rz-couple-13",
    "今日、すごく楽しかった。また行こうね。": "rz-couple-14",
    "疲れたね。ゆっくり休んで。": "rz-couple-15",
    "おやすみ。夢で会おうね。": "rz-couple-16",
    "風邪ひかないでね。": "rz-couple-17",
    "何かあったら、すぐ言ってね。": "rz-couple-18",
    "あなたのそういうところ、好きだよ。": "rz-couple-19",
    "会えない日も、ちょっとだけ寂しい。": "rz-couple-20",
    "今、何してる? 会いたくなった。": "rz-couple-21",
    "一緒に写真、撮ろうよ。": "rz-couple-22",
    "その手、あったかいね。": "rz-couple-23",
    "帰り道、気をつけてね。着いたら連絡して。": "rz-couple-24",
    "明日も会える?": "rz-couple-25",
    "一緒にいると、時間が早いね。": "rz-couple-26",
    "次はどこ行く? どこでもいいよ。": "rz-couple-27",
    "ソファで一緒にのんびりしよう。": "rz-couple-28",
    "あなたの隣、居心地いいね。": "rz-couple-29",
    "今日は私が奢るよ。": "rz-couple-30",
    "その服、私とお揃いみたいだね。": "rz-couple-31",
    "ちょっとだけ、手、借りるね。": "rz-couple-32",
    "明日の朝、電話してもいい?": "rz-couple-33",
    "帰りたくないな。": "rz-couple-34",
    "会える日、カレンダーに丸つけてるよ。": "rz-couple-35",
    "あなたといると、笑顔が増える。": "rz-couple-36",
    "私のこと、もっと知ってほしい。": "rz-couple-37",
    "大好きだよ、今日も明日も。": "rz-couple-38",
    "お疲れさま。ぎゅってしてあげる。": "rz-couple-39",
    "これからも、ずっと一緒だよ。": "rz-couple-40",
    "おはよう！": "vb-002-lv0",
    "おはようございます。今日もいいお天気ですね。": "vb-002-lv2",
    "じゃあね！また明日！": "vb-003-lv0",
    "では、また明日。お先に失礼します。": "vb-003-lv1",
    "本日はお疲れさまでした。失礼いたします。": "vb-003-lv2",
    "はじめまして！田中です。よろしく！": "vb-004-lv0",
    "はじめまして。田中と申します。よろしくお願いします。": "vb-004-lv1",
    "はじめまして。田中と申します。本日はお時間をいただき、ありがとうございます。": "vb-004-lv2",
    "先生、久しぶり！元気？": "vb-005-lv0",
    "先生、お久しぶりです。お元気でしたか。": "vb-005-lv1",
    "先生、ご無沙汰しております。お変わりありませんか。": "vb-005-lv2",
    "おすすめ、なに？": "vb-007-lv0",
    "おすすめは何ですか。": "vb-007-lv1",
    "本日のおすすめはございますか。": "vb-007-lv2",
    "お会計、お願い。": "vb-008-lv0",
    "お会計をお願いできますでしょうか。": "vb-008-lv2",
    "ううん、大丈夫。": "vb-009-lv0",
    "いえ、大丈夫です。ありがとうございます。": "vb-009-lv1",
    "ありがとうございます。大丈夫でございます。": "vb-009-lv2",
    "これ、うまい！": "vb-010-lv0",
    "とても美味しいです。": "vb-010-lv1",
    "とても美味しゅうございます。": "vb-010-lv2",
    "Mサイズある？": "vb-012-lv0",
    "Mサイズを試着させていただけますか。": "vb-012-lv2",
    "カードで。": "vb-013-lv0",
    "クレジットカードでお願いできますか。": "vb-013-lv2",
    "免税できる？": "vb-014-lv0",
    "免税の手続きをお願いできますでしょうか。": "vb-014-lv2",
    "これ、返品したいんだけど。": "vb-015-lv0",
    "すみません、これを返品したいのですが。": "vb-015-lv1",
    "お手数ですが、返品の手続きをお願いできますか。": "vb-015-lv2",
    "ちょっと待って。": "vb-017-lv0",
    "すみません、少しお待ちください。": "vb-017-lv1",
    "恐れ入りますが、少々お待ちいただけますでしょうか。": "vb-017-lv2",
    "写真、撮ってくれる？": "vb-018-lv0",
    "お忙しいところ恐れ入りますが、一枚撮っていただけますでしょうか。": "vb-018-lv2",
    "トイレ、借りていい？": "vb-019-lv0",
    "恐れ入りますが、お手洗いをお借りできますでしょうか。": "vb-019-lv2",
    "ごめん、これお願いしていい？": "vb-020-lv0",
    "申し訳ないのですが、お願いできますか。": "vb-020-lv1",
    "大変恐縮ですが、この件をお願いしてもよろしいでしょうか。": "vb-020-lv2",
    "ごめん、その日は無理。": "vb-022-lv0",
    "せっかくですが、その日はちょっと都合が悪いです。": "vb-022-lv1",
    "お誘いいただきありがとうございます。あいにくその日は都合がつきません。": "vb-022-lv2",
    "ううん、やめとく。": "vb-023-lv0",
    "うーん、やめておきます。": "vb-023-lv1",
    "せっかくのご提案ですが、今回は見送らせていただければと思います。": "vb-023-lv2",
    "え、わかんない。": "vb-024-lv0",
    "すみません、よくわかりません。": "vb-024-lv1",
    "恐れ入りますが、もう一度ご説明いただけますでしょうか。": "vb-024-lv2",
    "ごめん、まちがえた。": "vb-025-lv0",
    "すみません、間違えました。": "vb-025-lv1",
    "大変申し訳ございません。すぐに訂正いたします。": "vb-025-lv2",
    "ありがとう！めっちゃ嬉しい！": "vb-027-lv0",
    "ありがとうございます。とても嬉しいです。": "vb-027-lv1",
    "素敵なお品をいただき、誠にありがとうございます。": "vb-027-lv2",
    "今度、二人でご飯行かない？": "vb-028-lv0",
    "よかったら、今度一緒にご飯に行きませんか。": "vb-028-lv1",
    "失礼でなければ、今度お食事にご一緒させていただけませんか。": "vb-028-lv2",
    "ごめん、もう別れよう。": "vb-029-lv0",
    "ごめんね、別れたいと思っています。": "vb-029-lv1",
    "大変申し訳ありませんが、この関係を続けることは難しいと考えております。": "vb-029-lv2",
    "あのさ、君のこと好きなんだ。": "vb-030-lv0",
    "あの、お伝えしたいことがあります。あなたのことが好きです。": "vb-030-lv1",
    "不躾なお願いではございますが、お付き合いいただけますでしょうか。": "vb-030-lv2",
    "これ、見といて。": "vb-032-lv0",
    "確認していただけますか。": "vb-032-lv1",
    "お忙しいところ恐れ入りますが、ご確認のうえ、ご承認いただけますでしょうか。": "vb-032-lv2",
    "もしもし？": "vb-033-lv0",
    "お電話ありがとうございます。◯◯株式会社です。": "vb-033-lv1",
    "お電話ありがとうございます。◯◯株式会社の田中でございます。いつもお世話になっております。": "vb-033-lv2",
    "給料、上げてほしいんだけど。": "vb-034-lv0",
    "お給料について、少しお話ししたいことがあるのですが。": "vb-034-lv1",
    "お給料の改定について、ご検討いただけますでしょうか。": "vb-034-lv2",
    "はじめまして！よろしく！": "vb-035-lv0",
    "はじめまして。◯◯会社の田中です。よろしくお願いします。": "vb-035-lv1",
    "はじめまして。◯◯会社の田中と申します。本日はお時間をいただき、誠にありがとうございます。": "vb-035-lv2",
    "もしもし、今大丈夫？": "vb-037-lv0",
    "もしもし、今お電話大丈夫ですか。": "vb-037-lv1",
    "お忙しいところ失礼いたします。今、お電話よろしいでしょうか。": "vb-037-lv2",
    "あとで折り返してね。": "vb-038-lv0",
    "お手数ですが、折り返しお電話をいただけますか。": "vb-038-lv1",
    "お忙しいところ恐れ入りますが、ご都合のよいときにご連絡いただけますと幸いです。": "vb-038-lv2",
    "ごめん、返信遅れた！": "vb-039-lv0",
    "返信が遅れてすみません。": "vb-039-lv1",
    "ご連絡が遅れ、大変申し訳ございません。": "vb-039-lv2",
    "メールで送ってくれる？": "vb-040-lv0",
    "メールで送っていただけますか。": "vb-040-lv1",
    "お手数ですが、メールにてお送りいただけますでしょうか。": "vb-040-lv2",
    "これ、新宿止まる？": "vb-042-lv0",
    "すみません、この電車は新宿に止まりますか。": "vb-042-lv1",
    "恐れ入りますが、この電車は新宿に停まりますでしょうか。": "vb-042-lv2",
    "ねえ、駅どっち？": "vb-043-lv0",
    "すみません、駅はどちらですか。": "vb-043-lv1",
    "お忙しいところ恐れ入りますが、駅への道を教えていただけますでしょうか。": "vb-043-lv2",
    "チェックイン、お願い。": "vb-044-lv0",
    "チェックインをさせていただきたいのですが、よろしいでしょうか。": "vb-044-lv2",
    "ちょっと迷ったんだけど…": "vb-045-lv0",
    "すみません、道に迷ってしまいました。": "vb-045-lv1",
    "恐れ入りますが、道に迷ってしまいまして、ご案内いただけますでしょうか。": "vb-045-lv2",
    "日本語、うまいね！": "vb-047-lv0",
    "日本語がお上手ですね。": "vb-047-lv1",
    "日本語がとてもお上手でいらっしゃいますね。": "vb-047-lv2",
    "これ、めっちゃうまい！": "vb-048-lv0",
    "とても美味しいです。レシピを教えてください。": "vb-048-lv1",
    "お料理がとてもお上手で、感動いたしました。": "vb-048-lv2",
    "おめでとうございます！本当によかったですね。": "vb-049-lv1",
    "誠におめでとうございます。心よりお祝い申し上げます。": "vb-049-lv2",
    "ありがとう、本当に助かったよ。": "vb-050-lv0",
    "先生、ありがとうございます。とても勉強になりました。": "vb-050-lv1",
    "先生、ご指導いただき、誠にありがとうございました。心より感謝申し上げます。": "vb-050-lv2",
    "レポート、明日までに終わらせるね。": "vb-052-lv0",
    "レポートは明日までに仕上げます。": "vb-052-lv1",
    "レポートは明日までに必ず仕上げますので、ご安心くださいませ。": "vb-052-lv2",
    "行く行く！楽しみにしてるね！": "vb-053-lv0",
    "ぜひ参加させてください。楽しみにしています。": "vb-053-lv1",
    "お声がけいただき、誠にありがとうございます。ぜひ参加させていただければ幸いです。": "vb-053-lv2",
    "うん、やってみるよ。": "vb-054-lv0",
    "はい、承知しました。やってみます。": "vb-054-lv1",
    "かしこまりました。ぜひやらせていただければと思います。": "vb-054-lv2",
    "いやいや、そんなことないよ。": "vb-055-lv0",
    "ありがとうございます。まだまだ頑張ります。": "vb-055-lv1",
    "身に余るお言葉をいただき、恐縮です。今後も精進してまいります。": "vb-055-lv2",
    "これ、ナッツ入ってる？": "vb-057-lv0",
    "すみません、この料理にナッツは入っていますか。": "vb-057-lv1",
    "恐れ入りますが、こちらのお料理にナッツが含まれているか確認していただけますでしょうか。": "vb-057-lv2",
    "これに合う飲み物、なにがある？": "vb-058-lv0",
    "この料理に合うおすすめのお酒はありますか。": "vb-058-lv1",
    "こちらのお料理に合うお酒を選んでいただけますでしょうか。": "vb-058-lv2",
    "割り勘でいい？": "vb-059-lv0",
    "すみません、別々に会計できますか。": "vb-059-lv1",
    "お手数ですが、お会計を別々にしていただくことは可能でしょうか。": "vb-059-lv2",
    "これ、冷めてるんだけど。": "vb-060-lv0",
    "すみません、この料理が少し冷めているのですが。": "vb-060-lv1",
    "大変恐れ入りますが、こちらのお料理が冷めておりまして、温めていただけますでしょうか。": "vb-060-lv2",
    "今日、めっちゃ楽しみにしてたんだ。": "vb-062-lv0",
    "今日をずっと楽しみにしていました。": "vb-062-lv1",
    "本日を心待ちにしておりました。": "vb-062-lv2",
    "ごめん、明日の約束、行けなくなった。": "vb-063-lv0",
    "ごめんなさい、急用ができて明日行けなくなってしまいました。また日を改めてもらえますか。": "vb-063-lv1",
    "大変申し訳ございませんが、あいにく急な用事ができ、明日お時間をいただくことが難しくなりました。改めて日程を調整させていただけますでしょうか。": "vb-063-lv2",
    "彼氏いるの？": "vb-064-lv0",
    "失礼ですけど、お付き合いしている方はいますか。": "vb-064-lv1",
    "差し支えなければ、お付き合いされている方がいらっしゃるか伺ってもよろしいでしょうか。": "vb-064-lv2",
    "またすぐ会いたいな。": "vb-065-lv0",
    "またお会いしたいです。今度いつがいいですか。": "vb-065-lv1",
    "またお目にかかりたいと思っております。ご都合のよい日を教えていただけますでしょうか。": "vb-065-lv2",
    "ごめん、送る相手まちがえた！": "vb-067-lv0",
    "すみません、送る相手を間違えてしまいました。": "vb-067-lv1",
    "大変失礼いたしました。誤って別の方にお送りしてしまいました。お詫び申し上げます。": "vb-067-lv2",
    "やばい、資料家に忘れた！": "vb-068-lv0",
    "すみません、資料を家に忘れてしまいました。": "vb-068-lv1",
    "大変申し訳ございません。大切な資料を自宅に置き忘れてしまいまして、すぐに取りに戻ります。": "vb-068-lv2",
    "ごめん、カップ割っちゃった。": "vb-069-lv0",
    "ごめんなさい、お借りしたカップを割ってしまいました。": "vb-069-lv1",
    "大変申し訳ございません。お借りしておりましたカップを誤って割ってしまいました。代わりのものをお返しさせてください。": "vb-069-lv2",
    "ごめん、今日行けなくなった！": "vb-070-lv0",
    "すみません、急に予約をキャンセルしたいのですが。": "vb-070-lv1",
    "大変申し訳ございません。本日の予約を急遽キャンセルさせていただきたく、ご連絡いたしました。": "vb-070-lv2",
    "さっきの写真、もう一回送って！": "vb-072-lv0",
    "さっきの写真、もう一度送ってもらえますか。": "vb-072-lv1",
    "先ほどのお写真を、もう一度お送りいただけますでしょうか。": "vb-072-lv2",
    "今日はありがとう！またみんなで集まろう！": "vb-073-lv0",
    "今日はありがとうございました。また皆さんで集まりましょう。": "vb-073-lv1",
    "本日はお集まりいただき、誠にありがとうございました。またの機会を心よりお待ちしております。": "vb-073-lv2",
    "明日の打ち合わせ、12時で合ってる？": "vb-074-lv0",
    "明日の打ち合わせは12時からで合っていますか。": "vb-074-lv1",
    "お忙しいところ恐れ入りますが、明日の打ち合わせは12時開始でお間違いないでしょうか。": "vb-074-lv2",
    "ごちそうさま！すごくおいしかった！": "vb-075-lv0",
    "ごちそうさまでした。とても美味しかったです。": "vb-075-lv1",
    "本日はお招きいただき、誠にありがとうございました。大変美味しゅうございました。": "vb-075-lv2",
    "旅行中、植木に水やりお願いできる？": "vb-077-lv0",
    "旅行中、植木に水をやっていただけますか。": "vb-077-lv1",
    "お忙しいところ恐れ入りますが、旅行中、植木の水やりをお願いできますでしょうか。": "vb-077-lv2",
    "病院に行きたいから、早めに帰ってもいい？": "vb-078-lv0",
    "すみません、病院に行きたいので早めに帰ってもいいですか。": "vb-078-lv1",
    "恐れ入りますが、体調がすぐれず病院に寄りたいため、早めに退勤させていただけますでしょうか。": "vb-078-lv2",
    "ちょっとバッグ持ってて！": "vb-079-lv0",
    "すみません、ちょっとバッグを持っていてもらえますか。": "vb-079-lv1",
    "恐れ入りますが、少々バッグをお預かりいただけますでしょうか。": "vb-079-lv2",
    "これ、どうやるの？教えて！": "vb-080-lv0",
    "これの使い方を教えてもらえますか。": "vb-080-lv1",
    "お手数をおかけしますが、こちらの使い方をご教示いただけますでしょうか。": "vb-080-lv2",
    "部屋、ちょっとうるさいんだけど。": "vb-082-lv0",
    "すみません、部屋が少しうるさいのですが、別の部屋に変えてもらえますか。": "vb-082-lv1",
    "大変恐れ入りますが、部屋の騒音が気になりまして、別のお部屋に変更していただけますでしょうか。": "vb-082-lv2",
    "もう一泊したいんだけど、空いてる？": "vb-083-lv0",
    "もう一泊したいのですが、部屋は空いていますか。": "vb-083-lv1",
    "恐れ入りますが、あと一泊延長したいのですが、お部屋に空きはございますでしょうか。": "vb-083-lv2",
    "Wi-Fiのパスワード、なに？": "vb-084-lv0",
    "すみません、Wi-Fiのパスワードを教えてもらえますか。": "vb-084-lv1",
    "恐れ入りますが、Wi-Fiのパスワードをご教示いただけますでしょうか。": "vb-084-lv2",
    "タオル、もう一枚くれる？": "vb-085-lv0",
    "すみません、タオルをもう一枚いただけますか。": "vb-085-lv1",
    "お手数ですが、タオルをもう一枚お持ちいただけますでしょうか。": "vb-085-lv2",
    "またその子の話？聞き飽きたよ！": "vb-087-lv0",
    "またその方の話ですか。何度も聞きましたよ。": "vb-087-lv1",
    "またその方のお話でございますか。存じ上げております。": "vb-087-lv2",
    "辛いの平気なら、これ頼んでみなよ！": "vb-088-lv0",
    "辛いのが平気なら、これ頼んでみませんか。": "vb-088-lv1",
    "辛いものがお平気でしたら、こちらをお試しになってはいかがでしょうか。": "vb-088-lv2",
    "バカだな〜、笑ったわ！": "vb-089-lv0",
    "面白いですね。思わず笑ってしまいました。": "vb-089-lv1",
    "ユーモアがおありですね。思わず笑みがこぼれました。": "vb-089-lv2",
    "その髪型、似合ってるじゃん！ちょっと別人？": "vb-090-lv0",
    "その髪型、似合っていますね。印象が変わりましたよ。": "vb-090-lv1",
    "素敵な髪型ですね。大変よくお似合いでいらっしゃいます。": "vb-090-lv2",
    "ごめん、荷物ちょっと預かってくれる？": "vb-092-lv0",
    "すみません、荷物を少し預かってもらえますか。": "vb-092-lv1",
    "お忙しいところ恐れ入りますが、荷物を少々お預かりいただけますでしょうか。": "vb-092-lv2",
    "荷物が届かないんだけど。": "vb-093-lv0",
    "すみません、荷物が届かないのですが、調べてもらえますか。": "vb-093-lv1",
    "お手数ですが、荷物が届いておりませんので、配送状況を確認していただけますでしょうか。": "vb-093-lv2",
    "夜8時ごろにしてくれる？": "vb-094-lv0",
    "夜8時ごろに届けてもらえますか。": "vb-094-lv1",
    "お手数ですが、20時ごろにご配達いただけますでしょうか。": "vb-094-lv2",
    "届いたよ、ありがと！": "vb-095-lv0",
    "届きました。ありがとうございます。": "vb-095-lv1",
    "無事に届きました。ご丁寧に対応いただき、ありがとうございます。": "vb-095-lv2",
    "この薬、眠くならない？": "vb-097-lv0",
    "この薬を飲むと眠くなりますか。": "vb-097-lv1",
    "こちらのお薬を服用すると、眠気が出ることはございますでしょうか。": "vb-097-lv2",
    "これ、一日何回飲むの？": "vb-098-lv0",
    "これは一日に何回飲めばいいですか。": "vb-098-lv1",
    "恐れ入りますが、こちらは一日に何回服用すればよろしいでしょうか。": "vb-098-lv2",
    "今日、診てもらえる？": "vb-099-lv0",
    "今日、診察してもらうことはできますか。": "vb-099-lv1",
    "恐れ入りますが、本日診察していただくことは可能でしょうか。": "vb-099-lv2",
    "もうすっかり良くなったよ。": "vb-100-lv0",
    "もうすっかり良くなりました。ありがとうございます。": "vb-100-lv1",
    "おかげさまで、すっかり回復いたしました。ご丁寧な診察に感謝申し上げます。": "vb-100-lv2",
    "それに": "gl-word-004",
    "ところで": "gl-word-005",
    "つまり": "gl-word-006",
    "というか": "gl-word-007",
    "じゃあ": "gl-word-008",
    "しかし": "gl-word-009",
    "それで": "gl-word-010",
    "それでは": "gl-word-011",
    "けれども": "gl-word-012",
    "なぜなら": "gl-word-013",
    "また": "gl-word-014",
    "さらに": "gl-word-015",
    "ただ": "gl-word-016",
    "むしろ": "gl-word-017",
    "したがって": "gl-word-018",
    "一方で": "gl-word-019",
    "それとも": "gl-word-020",
    "だいたい": "gl-word-024",
    "ぜんぜん": "gl-word-025",
    "めちゃくちゃ": "gl-word-026",
    "とりあえず": "gl-word-027",
    "せっかく": "gl-word-028",
    "いつも": "gl-word-029",
    "すぐ": "gl-word-030",
    "もう": "gl-word-031",
    "まだ": "gl-word-032",
    "たぶん": "gl-word-033",
    "きっと": "gl-word-034",
    "ゆっくり": "gl-word-035",
    "はっきり": "gl-word-036",
    "たまに": "gl-word-037",
    "だんだん": "gl-word-038",
    "本当に": "gl-word-039",
    "全部": "gl-word-040",
    "に": "gl-word-044",
    "で": "gl-word-045",
    "へ": "gl-word-046",
    "から": "gl-word-047",
    "まで": "gl-word-048",
    "と": "gl-word-049",
    "も": "gl-word-050",
    "ね": "gl-word-051",
    "よ": "gl-word-052",
    "の": "gl-word-053",
    "や": "gl-word-054",
    "か": "gl-word-055",
    "より": "gl-word-056",
    "など": "gl-word-057",
    "しか": "gl-word-058",
    "ばかり": "gl-word-059",
    "って": "gl-word-060",
    "なるほど": "gl-word-064",
    "たしかに": "gl-word-065",
    "ちなみに": "gl-word-066",
    "うーん": "gl-word-067",
    "あの": "gl-word-068",
    "その": "gl-word-069",
    "なんか": "gl-word-070",
    "ほら": "gl-word-071",
    "ねえ": "gl-word-072",
    "そうそう": "gl-word-074",
    "いや": "gl-word-075",
    "まさか": "gl-word-076",
    "どうも": "gl-word-077",
    "まあまあ": "gl-word-078",
    "なにしろ": "gl-word-079",
    "ようするに": "gl-word-080",
    "ありがとう": "gl-word-084",
    "ごめん": "gl-word-085",
    "すみません": "gl-word-085-polite",
    "いいよ": "gl-word-086",
    "いいですよ": "gl-word-086-polite",
    "わかった": "gl-word-087",
    "わかりました": "gl-word-087-polite",
    "食べてる": "gl-word-088",
    "食べています": "gl-word-088-polite",
    "行く？": "gl-word-089",
    "行きますか？": "gl-word-089-polite",
    "なんでもいい": "gl-word-090",
    "なんでもいいです": "gl-word-090-polite",
    "ちょっと待って": "gl-word-091",
    "少々お待ちください": "gl-word-091-polite",
    "これなに？": "gl-word-092",
    "これは何ですか？": "gl-word-092-polite",
    "またね": "gl-word-093",
    "失礼します": "gl-word-093-polite",
    "あとでね": "gl-word-094",
    "後ほどお願いします": "gl-word-094-polite",
    "いい？": "gl-word-095",
    "よろしいでしょうか？": "gl-word-095-polite",
    "うん": "gl-word-096",
    "はい": "gl-word-096-polite",
    "全然いいよ": "gl-word-097",
    "全然構いません": "gl-word-097-polite",
    "知らない": "gl-word-098",
    "存じ上げません": "gl-word-098-polite",
    "じゃあまた": "gl-word-099",
    "では、また": "gl-word-099-polite",
    "ホント？": "gl-word-100",
    "本当ですか？": "gl-word-100-polite",
    "すると": "gl-word-101",
    "ところが": "gl-word-102",
    "そのうえ": "gl-word-103",
    "それなのに": "gl-word-104",
    "だからこそ": "gl-word-105",
    "ゆえに": "gl-word-106",
    "ただし": "gl-word-107",
    "なお": "gl-word-108",
    "もっとも": "gl-word-109",
    "または": "gl-word-110",
    "および": "gl-word-111",
    "あるいは": "gl-word-112",
    "要するに": "gl-word-113",
    "いずれにしても": "gl-word-114",
    "とはいえ": "gl-word-115",
    "それに対して": "gl-word-116",
    "その結果": "gl-word-117",
    "まして": "gl-word-118",
    "だとすると": "gl-word-119",
    "それなら": "gl-word-120",
    "かなり": "gl-word-121",
    "ずいぶん": "gl-word-122",
    "なかなか": "gl-word-123",
    "ほとんど": "gl-word-124",
    "しばらく": "gl-word-125",
    "ずっと": "gl-word-126",
    "さっそく": "gl-word-127",
    "いきなり": "gl-word-128",
    "案外": "gl-word-129",
    "意外と": "gl-word-130",
    "確かに": "gl-word-131",
    "もちろん": "gl-word-132",
    "ぜひ": "gl-word-133",
    "なるべく": "gl-word-134",
    "できるだけ": "gl-word-135",
    "とくに": "gl-word-136",
    "すでに": "gl-word-137",
    "まず": "gl-word-138",
    "先に": "gl-word-139",
    "どうしても": "gl-word-140",
    "だけ": "gl-word-141",
    "こそ": "gl-word-142",
    "さえ": "gl-word-143",
    "ながら": "gl-word-144",
    "ので": "gl-word-145",
    "のに": "gl-word-146",
    "けれど": "gl-word-147",
    "くらい": "gl-word-148",
    "ほど": "gl-word-149",
    "とか": "gl-word-150",
    "やら": "gl-word-151",
    "だって": "gl-word-152",
    "ぞ": "gl-word-153",
    "わ": "gl-word-154",
    "かな": "gl-word-155",
    "っけ": "gl-word-156",
    "もの": "gl-word-157",
    "とは": "gl-word-158",
    "ばかりか": "gl-word-159",
    "のみ": "gl-word-160",
    "ええと": "gl-word-161",
    "さあ": "gl-word-162",
    "さて": "gl-word-163",
    "いやいや": "gl-word-164",
    "まあね": "gl-word-165",
    "そういえば": "gl-word-166",
    "というより": "gl-word-167",
    "要は": "gl-word-168",
    "とにかく": "gl-word-169",
    "いずれにせよ": "gl-word-170",
    "うんうん": "gl-word-171",
    "へえ": "gl-word-172",
    "おっ": "gl-word-173",
    "あれ": "gl-word-174",
    "どれどれ": "gl-word-175",
    "それはそうと": "gl-word-176",
    "そうだなあ": "gl-word-177",
    "どうしようかな": "gl-word-178",
    "っていうか": "gl-word-179",
    "というわけで": "gl-word-180",
    "今行く": "gl-word-181",
    "今参ります": "gl-word-181-polite",
    "見て": "gl-word-182",
    "ご覧ください": "gl-word-182-polite",
    "言って": "gl-word-183",
    "おっしゃってください": "gl-word-183-polite",
    "する": "gl-word-184",
    "なさいます": "gl-word-184-polite",
    "もらう": "gl-word-185",
    "いただく": "gl-word-185-polite",
    "あげる": "gl-word-186",
    "差し上げる": "gl-word-186-polite",
    "行ってくる": "gl-word-187",
    "行ってまいります": "gl-word-187-polite",
    "待ってる": "gl-word-188",
    "お待ちしております": "gl-word-188-polite",
    "知ってる": "gl-word-189",
    "存じております": "gl-word-189-polite",
    "わるい？": "gl-word-190",
    "よろしいですか？": "gl-word-190-polite",
    "ごはん食べた？": "gl-word-191",
    "ごはんは召し上がりましたか？": "gl-word-191-polite",
    "おかえり": "gl-word-192",
    "おかえりなさいませ": "gl-word-192-polite",
    "おつかれ": "gl-word-193",
    "お疲れさまです": "gl-word-193-polite",
    "よかったら": "gl-word-194",
    "よろしければ": "gl-word-194-polite",
    "できた": "gl-word-195",
    "できました": "gl-word-195-polite",
    "大丈夫": "gl-word-196",
    "大丈夫でございます": "gl-word-196-polite",
    "座っていい？": "gl-word-197",
    "座ってもよろしいでしょうか？": "gl-word-197-polite",
    "何時？": "gl-word-198",
    "何時でございますか？": "gl-word-198-polite",
    "どこ？": "gl-word-199",
    "どちらですか？": "gl-word-199-polite",
    "また電話するね": "gl-word-200",
    "改めてお電話いたします": "gl-word-200-polite",
    "この部屋は広いです。それに、駅にも近いです。": "gl-ex-004",
    "ところで、明日の会議は何時からですか。": "gl-ex-005",
    "つまり、やめたほうがいいですね。": "gl-ex-006",
    "寒いですね。というか、痛いくらいですね。": "gl-ex-007",
    "じゃあ、また明日ね。": "gl-ex-008",
    "しかし、予想は外れました。": "gl-ex-009",
    "それで、どうしましたか。": "gl-ex-010",
    "それでは、始めましょう。": "gl-ex-011",
    "寝坊しました。なぜなら、夜ふかししたからです。": "gl-ex-013",
    "この店は味もいいし、また、値段も安いです。": "gl-ex-014",
    "さらに、送料も安くなりました。": "gl-ex-015",
    "行けます。ただ、少し遅れます。": "gl-ex-016",
    "休むより、むしろ働いたほうが楽です。": "gl-ex-017",
    "当日は休業します。したがって、ご注意ください。": "gl-ex-018",
    "都市は便利です。一方で、騒がしいです。": "gl-ex-019",
    "コーヒーにしますか。それとも、お茶にしますか。": "gl-ex-020",
    "だいたい30分くらいかかります。": "gl-ex-024",
    "お酒はぜんぜん飲みません。": "gl-ex-025",
    "昨日のライブ、めちゃくちゃ楽しかった。": "gl-ex-026",
    "とりあえず、ビールでいいですか。": "gl-ex-027",
    "せっかく来たので、写真を撮りましょう。": "gl-ex-028",
    "いつもこの店で買います。": "gl-ex-029",
    "すぐに戻ります。": "gl-ex-030",
    "宿題はもう終わりました。": "gl-ex-031",
    "まだ時間がありますよ。": "gl-ex-032",
    "たぶん、間に合うと思います。": "gl-ex-033",
    "きっと大丈夫ですよ。": "gl-ex-034",
    "はっきり言ってください。": "gl-ex-036",
    "たまに映画を見ます。": "gl-ex-037",
    "だんだん寒くなってきました。": "gl-ex-038",
    "本当にありがとうございます。": "gl-ex-039",
    "全部でいくらですか。": "gl-ex-040",
    "学校に行きます。": "gl-ex-044",
    "電車で行きます。": "gl-ex-045",
    "9時から始まります。": "gl-ex-047",
    "駅まで歩きます。": "gl-ex-048",
    "友達と映画を見ました。": "gl-ex-049",
    "今日はいい天気ですね。": "gl-ex-051",
    "この店、おいしいですよ。": "gl-ex-052",
    "机の上にペンやノートがあります。": "gl-ex-054",
    "明日、来ますか。": "gl-ex-055",
    "思ったより早いですね。": "gl-ex-056",
    "果物、例えばりんごなどを買いました。": "gl-ex-057",
    "100円しかありません。": "gl-ex-058",
    "甘いものばかり食べています。": "gl-ex-059",
    "彼は来ないって。": "gl-ex-060",
    "なるほど、よくわかりました。": "gl-ex-064",
    "たしかに、その通りですね。": "gl-ex-065",
    "ちなみに、これは新商品です。": "gl-ex-066",
    "うーん、ちょっと難しいですね。": "gl-ex-067",
    "あの、トイレはどこですか。": "gl-ex-068",
    "その、今日は都合が悪いんです。": "gl-ex-069",
    "なんか、寒いですね。": "gl-ex-070",
    "ほら、あそこに富士山が見えるよ。": "gl-ex-071",
    "ねえ、一緒に行かない？": "gl-ex-072",
    "そうですね、いいと思います。": "gl-ex-073",
    "そうそう、それです！": "gl-ex-074",
    "いや、大丈夫ですよ。": "gl-ex-075",
    "まさか、当たるとは思わなかった。": "gl-ex-076",
    "どうも、ありがとうございます。": "gl-ex-077",
    "味はまあまあです。": "gl-ex-078",
    "なにしろ、人が多いですからね。": "gl-ex-079",
    "ようするに、やめたいんだね。": "gl-ex-080",
    "手伝ってくれてありがとう。": "gl-ex-084",
    "遅れてごめんね。": "gl-ex-085",
    "うん、いいよ。": "gl-ex-086",
    "わかった、すぐ行く。": "gl-ex-087",
    "今、昼ごはん食べてる。": "gl-ex-088",
    "明日のパーティー、行く？": "gl-ex-089",
    "飲み物はなんでもいいよ。": "gl-ex-090",
    "ちょっと待って、すぐ戻るから。": "gl-ex-091",
    "これなに？おいしそう。": "gl-ex-092",
    "じゃあ、またね！": "gl-ex-093",
    "今忙しいから、あとでね。": "gl-ex-094",
    "これ、もらっていい？": "gl-ex-095",
    "うん、そうだね。": "gl-ex-096",
    "その日なら全然いいよ。": "gl-ex-097",
    "その人のこと、知らない。": "gl-ex-098",
    "それじゃあまた、来週。": "gl-ex-099",
    "えっ、ホント？": "gl-ex-100",
    "窓を開けた。すると、鳥が入ってきた。": "gl-ex-101",
    "天気予報は晴れだった。ところが、雨が降ってきた。": "gl-ex-102",
    "安いし、おいしいし、そのうえ量も多い。": "gl-ex-103",
    "一生懸命練習した。それなのに、負けてしまった。": "gl-ex-104",
    "大切な人だからこそ、本音を伝えたい。": "gl-ex-105",
    "証拠がない。ゆえに、無罪とは言えない。": "gl-ex-106",
    "入場は五百円です。ただし、予約が必要です。": "gl-ex-107",
    "入場料は五百円です。なお、学生は半分になります。": "gl-ex-108",
    "この店は人気だ。もっとも、週末は混むが。": "gl-ex-109",
    "現金またはカードでお支払いください。": "gl-ex-110",
    "氏名および住所を書いてください。": "gl-ex-111",
    "メールあるいは電話でご連絡ください。": "gl-ex-112",
    "要するに、もっと練習すればいいという話です。": "gl-ex-113",
    "いずれにしても、明日には決めなければなりません。": "gl-ex-114",
    "安いとはいえ、品質はいい。": "gl-ex-115",
    "妹は静かだ。それに対して、兄はよく話す。": "gl-ex-116",
    "毎日走った。その結果、体重が五キロ減った。": "gl-ex-117",
    "日本語も難しい。まして韓国語はもっと大変だ。": "gl-ex-118",
    "犯人は左利きだとすると、彼が怪しい。": "gl-ex-119",
    "明日は雨ですか。それなら傘を持っていきます。": "gl-ex-120",
    "この店のラーメンはかなりおいしいです。": "gl-ex-121",
    "ずいぶん大きくなりましたね。": "gl-ex-122",
    "このケーキ、なかなかおいしいですね。": "gl-ex-123",
    "宿題はほとんど終わりました。": "gl-ex-124",
    "しばらくここでお待ちください。": "gl-ex-125",
    "子どものころからずっとこの町に住んでいます。": "gl-ex-126",
    "届いたらさっそく使ってみました。": "gl-ex-127",
    "いきなり雨が降ってきました。": "gl-ex-128",
    "案外うまくいきました。": "gl-ex-129",
    "この値段で意外とおいしいです。": "gl-ex-130",
    "確かに、その意見は正しいですね。": "gl-ex-131",
    "もちろん手伝いますよ。": "gl-ex-132",
    "ぜひ一度遊びに来てください。": "gl-ex-133",
    "なるべく早く返事をください。": "gl-ex-134",
    "できるだけ日本語で話してみてください。": "gl-ex-135",
    "とくに冬の北海道は寒いです。": "gl-ex-136",
    "会議はすでに始まっています。": "gl-ex-137",
    "まず、ここに名前を書いてください。": "gl-ex-138",
    "先に行っていてください。": "gl-ex-139",
    "どうしてもこの仕事を終わらせたい。": "gl-ex-140",
    "水を一杯だけください。": "gl-ex-141",
    "今こそ始めるときです。": "gl-ex-142",
    "子どもさえ分かります。": "gl-ex-143",
    "雨が降ったので、家にいました。": "gl-ex-145",
    "一生懸命勉強したのに、不合格でした。": "gl-ex-146",
    "この料理は辛いけれど、おいしい。": "gl-ex-147",
    "三十くらいの人が来ました。": "gl-ex-148",
    "泣きたいほど嬉しいです。": "gl-ex-149",
    "寿司とか、天ぷらとかが好きです。": "gl-ex-150",
    "宿題やら掃除やらで忙しい。": "gl-ex-151",
    "子どもだって知っています。": "gl-ex-152",
    "ここで待つぞ。": "gl-ex-153",
    "また連絡するわ。": "gl-ex-154",
    "明日は晴れるかな。": "gl-ex-155",
    "この店、閉まっていたっけ？": "gl-ex-156",
    "人間は誰でも間違えるものです。": "gl-ex-157",
    "北海道とはどんなところですか。": "gl-ex-158",
    "彼は英語ばかりか、日本語も話せます。": "gl-ex-159",
    "予約は電話のみです。": "gl-ex-160",
    "ええと、名前は何でしたっけ？": "gl-ex-161",
    "さあ、今から始めましょう。": "gl-ex-162",
    "さて、次の話に移りましょう。": "gl-ex-163",
    "いやいや、まだまだですよ。": "gl-ex-164",
    "まあね、そうかもしれないね。": "gl-ex-165",
    "そういえば、昨日彼に会ったよ。": "gl-ex-166",
    "寒いというより、痛いくらい寒い。": "gl-ex-167",
    "要は、行くか行かないかだけだ。": "gl-ex-168",
    "とにかく行ってみよう。": "gl-ex-169",
    "いずれにせよ、結果は明日分かります。": "gl-ex-170",
    "うんうん、それで？": "gl-ex-171",
    "へえ、それは知らなかった。": "gl-ex-172",
    "おっ、もう咲いてるよ。": "gl-ex-173",
    "あれ、鍵はどこに置いたかな。": "gl-ex-174",
    "どれどれ、ちょっと見せて。": "gl-ex-175",
    "それはそうと、明日の予定は？": "gl-ex-176",
    "そうだなあ、ちょっと考えるね。": "gl-ex-177",
    "どうしようかな、やっぱりやめようかな。": "gl-ex-178",
    "っていうか、時間ないんだけど。": "gl-ex-179",
    "というわけで、今日はこの辺で。": "gl-ex-180",
    "今行くから待ってて。": "gl-ex-181",
    "これ見て、かわいいでしょ？": "gl-ex-182",
    "もう一回言って。": "gl-ex-183",
    "宿題はあとでするよ。": "gl-ex-184",
    "お土産もらったよ。": "gl-ex-185",
    "これあげる。": "gl-ex-186",
    "ちょっと行ってくるね。": "gl-ex-187",
    "駅で待ってるね。": "gl-ex-188",
    "その話、知ってるよ。": "gl-ex-189",
    "これ使うね、わるい？": "gl-ex-190",
    "もうごはん食べた？": "gl-ex-191",
    "おかえり、早かったね。": "gl-ex-192",
    "おつかれ、また明日ね。": "gl-ex-193",
    "よかったら一緒に行く？": "gl-ex-194",
    "ケーキできたよ。": "gl-ex-195",
    "大丈夫、気にしないで。": "gl-ex-196",
    "ここ、座っていい？": "gl-ex-197",
    "待ち合わせ、何時？": "gl-ex-198",
    "トイレ、どこ？": "gl-ex-199",
    "ありがとう、また電話するね。": "gl-ex-200",
    "お忙しいところ恐れ入りますが、ご確認のほどよろしくお願いいたします。": "jb-005",
    "添付ファイルをご確認ください。": "jb-006",
    "下記の内容でご対応いただけますでしょうか。": "jb-007",
    "念のため、共有させていただきます。": "jb-008",
    "ご不明な点がございましたら、お気軽にお問い合わせください。": "jb-009",
    "恐れ入りますが、佐藤様へお取り次ぎいただけますでしょうか。": "jb-010",
    "資料を送付いたしましたので、ご査収ください。": "jb-011",
    "お手数をおかけしますが、ご返信いただけますと幸いです。": "jb-012",
    "お目通しいただき、ありがとうございます。": "jb-013",
    "認識に相違がないか、念のため確認させてください。": "jb-014",
    "本日中にご返信いただけますと助かります。": "jb-015",
    "件名は「〇〇の件」とさせていただきます。": "jb-016",
    "社内で共有のうえ、改めてご連絡いたします。": "jb-017",
    "先方にも確認したうえで、ご回答申し上げます。": "jb-018",
    "突然のご連絡失礼いたします。": "jb-019",
    "いつもお世話になっております。": "jb-020",
    "お疲れさまです。少しお時間よろしいでしょうか。": "jb-021",
    "取り急ぎ、ご報告まで。": "jb-022",
    "上長に確認のうえ、ご回答いたします。": "jb-023",
    "ご認識のほど、よろしくお願いいたします。": "jb-024",
    "何かございましたら、このメールにご返信ください。": "jb-025",
    "打ち合わせの日程について、ご相談させてください。": "jb-026",
    "恐縮ですが、本メールはご転送されないようお願いいたします。": "jb-027",
    "引き続きよろしくお願いいたします。": "jb-028",
    "私から現状の報告をさせていただきます。": "jb-033",
    "ご報告させていただきます。今期の売上は前年比を上回りました。": "jb-034",
    "現時点での進捗は予定どおりです。": "jb-035",
    "課題が一つございます。": "jb-036",
    "原因を分析した結果、確認不足が主な要因でした。": "jb-037",
    "解決策として二つの案がございます。": "jb-038",
    "ご意見をお聞かせいただけますでしょうか。": "jb-039",
    "その点について、補足させていただきます。": "jb-040",
    "確認させていただいてもよろしいでしょうか。": "jb-041",
    "少し整理させてください。": "jb-042",
    "結論から申し上げますと、予定どおり進めるのがよいと考えます。": "jb-043",
    "私の理解が正しいか、確認させてください。": "jb-045",
    "なるほど、承知いたしました。": "jb-046",
    "検討のうえ、改めてご連絡いたします。": "jb-047",
    "期限は来週金曜日とさせていただきます。": "jb-048",
    "担当者を明確にしておきましょう。": "jb-049",
    "次回の会議までに、こちらで準備いたします。": "jb-050",
    "議事録は後ほど共有いたします。": "jb-051",
    "以上で私からの説明を終わります。": "jb-052",
    "時間も押しておりますので、そろそろまとめに入らせていただきます。": "jb-054",
    "本日は貴重なお時間をいただき、ありがとうございました。": "jb-055",
    "それでは、以上で会議を終了いたします。": "jb-056",
    "あいにく先約がございまして…": "jb-061",
    "恐れ入りますが、別の日程で調整させていただけますでしょうか。": "jb-062",
    "締め切りは今週末と伺っております。": "jb-063",
    "今週中は難しい状況です。": "jb-065",
    "来週以降であれば対応できます。": "jb-066",
    "日程が決まり次第、ご連絡いたします。": "jb-067",
    "念のため、カレンダーの予定を確認いたします。": "jb-068",
    "会議は15時から1時間でお願いできますでしょうか。": "jb-069",
    "開始時刻を30分ずらしていただくことは可能でしょうか。": "jb-070",
    "オンラインでの開催でもよろしいでしょうか。": "jb-071",
    "こちらからお伺いする形でよろしいでしょうか。": "jb-072",
    "お断り申し上げます。誠に申し訳ございませんが、今回はお受けできかねます。": "jb-073",
    "ご期待に添えず申し訳ございません。": "jb-074",
    "今回は見送らせていただきます。": "jb-075",
    "前向きに検討させていただきます。": "jb-076",
    "社内で検討のうえ、改めてご連絡いたします。": "jb-077",
    "期日までに対応するのは難しいと考えております。": "jb-078",
    "別の日程をご提案させていただけますでしょうか。": "jb-079",
    "改めてご相談させてください。": "jb-080",
    "急なお願いで恐縮ですが、明日までにご対応いただけますでしょうか。": "jb-081",
    "お手数ですが、日程調整をお願いできますでしょうか。": "jb-082",
    "念のため、キャンセルの場合は前日までにご連絡ください。": "jb-083",
    "当日は10分前に到着するようにいたします。": "jb-084",
    "予算の都合上、この金額が上限となります。": "jb-089",
    "数量の面でもう少し調整していただけますか。": "jb-090",
    "納期を早めていただくことは可能でしょうか。": "jb-091",
    "条件が合えば、前向きに検討したいと考えております。": "jb-092",
    "他社にも見積りを依頼している状況です。": "jb-093",
    "誠に恐縮ですが、ご再考いただけますでしょうか。": "jb-094",
    "こちらの要望をまとめましたので、ご確認ください。": "jb-095",
    "カットしていただける項目はありますか。": "jb-096",
    "この点について、ご歩み寄りいただけますと幸いです。": "jb-097",
    "契約前に、条件を書面で確認させてください。": "jb-098",
    "社内承認が必要になります。": "jb-099",
    "決裁権者が不在のため、回答は明日になります。": "jb-100",
    "お返事は今週末までにいただけますでしょうか。": "jb-101",
    "ご提案の内容で前向きに進めさせていただきます。": "jb-102",
    "一部条件を変更いただければ、お受けいたします。": "jb-103",
    "来月末までに契約を締結したいと考えております。": "jb-104",
    "請求書の宛名をご確認ください。": "jb-105",
    "支払い条件は月末締め翌月末払いでお願いできますでしょうか。": "jb-106",
    "発注書を送付いたしますので、ご確認ください。": "jb-107",
    "納品後の検収について、手順を確認させてください。": "jb-108",
    "ご請求について、一点確認させてください。": "jb-109",
    "追加費用は発生しませんでしょうか。": "jb-110",
    "今回の条件を次回にも適用していただけますでしょうか。": "jb-111",
    "引き続き、よいお取引をよろしくお願いいたします。": "jb-112",
    "課長代理と申します。": "jb-117",
    "〇〇株式会社の〇〇と申します。": "jb-118",
    "恐れ入りますが、〇〇部長は今席を外しております。": "jb-119",
    "伝言をお預かりいたします。": "jb-120",
    "〇〇様にお伝えいただけますでしょうか。": "jb-121",
    "山田様にご確認いただけますよう、お願い申し上げます。": "jb-122",
    "課長、こちらの件はいかがいたしましょうか。": "jb-123",
    "社長、恐れ入りますが、ご決裁いただけますでしょうか。": "jb-124",
    "部長から伺いました。": "jb-125",
    "先輩に教えていただきました。": "jb-126",
    "お客様には丁寧な言葉で対応いたします。": "jb-127",
    "取引先には「様」を付けます。": "jb-128",
    "社内の上司には「さん」や役職を使います。": "jb-129",
    "自分のことは「私」と呼びます。": "jb-130",
    "相手の会社は「貴社」、自分の会社は「弊社」と言います。": "jb-131",
    "相手の部署は「御部署」、自分の部署は「当部署」です。": "jb-132",
    "役職に「様」は付けません。": "jb-133",
    "お客様の前では、自分の上司を「山田」と名字で呼ぶことがあります。": "jb-134",
    "名刺交換では、相手に名刺を渡しながら自己紹介します。": "jb-135",
    "恐れ入りますが、お名前をもう一度伺えますでしょうか。": "jb-136",
    "読み方は「さとう」でよろしいでしょうか。": "jb-137",
    "部署名と役職は名刺に記載されています。": "jb-138",
    "弊社の課長をご紹介させていただきます。": "jb-139",
    "本日はお招きいただき、ありがとうございます。": "jb-140",
    "また機会があれば。": "jh-006",
    "また今度。": "jh-007",
    "そのうち行きましょう。": "jh-008",
    "近いうちにまた会いましょう。": "jh-009",
    "一度持ち帰らせていただきます。": "jh-010",
    "社内で共有させていただきます。": "jh-011",
    "検討の余地はありますね。": "jh-012",
    "いいですね、またお話ししましょう。": "jh-013",
    "お気軽にお声がけください。": "jh-014",
    "機会があればぜひ。": "jh-015",
    "その気持ちだけでも嬉しいです。": "jh-016",
    "ここで写真を撮ってもらえますか。": "pl-02-phrase",
    "富士山が見えるのはどのあたりですか。": "pl-03-phrase",
    "参拝の仕方を教えていただけますか。": "pl-04-phrase",
    "これは一皿いくらですか。": "pl-05-phrase",
    "拝観券はどこで買えますか。": "pl-07-phrase",
    "写真を撮るのにおすすめの場所はどこですか。": "pl-08-phrase",
    "この辺でおいしいたこ焼き屋はどこですか。": "pl-10-phrase",
    "串カツのソースはかけ放題ですか。": "pl-11-phrase",
    "学業のお守りはどこで買えますか。": "pl-12-phrase",
    "相席でもいいですか。": "pl-13-phrase",
    "テレビ塔の展望台は何階にありますか。": "pl-14-phrase",
    "運河沿いの写真スポットはどこですか。": "pl-15-phrase",
    "水槽の前で座って見てもいいですか。": "pl-17-phrase",
    "大仏の中に入ることはできますか。": "pl-18-phrase",
    "ロープウェイは何時まで動いていますか。": "pl-20-phrase",
    "入園料はいくらですか。": "pl-22-phrase",
    "展望台へはどう行きますか。": "pl-23-phrase",
    "朝市は何時からですか。": "pl-24-phrase",
    "今日は富士山が見えますか。": "pl-25-phrase",
    "満潮は何時ですか。": "pl-26-phrase",
    "地中美術館は予約が必要ですか。": "pl-27-phrase",
    "電停はどこですか。": "pl-28-phrase",
    "日帰り入浴はできますか。": "pl-29-phrase",
    "神戸牛の鉄板焼きを予約したいです。": "pl-30-phrase",
    "温かいうどんを一つ、ねぎ多めでお願いします。": "jf-02-order",
    "うどんの麺に卵は入っていますか。": "jf-02-check",
    "ざるそばを一つ、そば粉でお願いします。": "jf-03-order",
    "そば粉は使っていますか。": "jf-03-check",
    "カレーライスを一つ、中辛でお願いします。": "jf-05-order",
    "カレーは辛いですか。": "jf-05-check",
    "牛丼を並盛で一つ、つゆだくでお願いします。": "jf-06-order",
    "卵は入れますか。": "jf-06-check",
    "うな重を一つ、タレ多めでお願いします。": "jf-07-order",
    "うなぎに骨はありますか。": "jf-07-check",
    "ねぎまを二本、塩でお願いします。": "jf-09-order",
    "七味は辛いですか。": "jf-09-check",
    "カルビとハラミを二人前ずつお願いします。": "jf-10-order",
    "これは焼けていますか。": "jf-10-check",
    "焼き餃子を二皿と、ビールを一つお願いします。": "jf-12-order",
    "餃子にえびは入っていますか。": "jf-12-check",
    "大根と卵とちくわを一つずつください。": "jf-13-order",
    "おでんの出汁に魚は入っていますか。": "jf-13-check",
    "刺身の盛り合わせを一人前ください。": "jf-14-order",
    "魚介アレルギーがあります。": "jf-14-check",
    "ロースとんかつを定食でお願いします。": "jf-15-order",
    "衣に卵は使っていますか。": "jf-15-check",
    "天ぷらの盛り合わせを一つと、ビールをください。": "jf-16-order",
    "天ぷらは何の魚ですか。": "jf-16-check",
    "たこ焼きを八個入りで一つ、マヨネーズなしでお願いします。": "jf-17-order",
    "たこ抜きにできますか。": "jf-17-check",
    "鮭のおにぎりを二つください。": "jf-18-order",
    "具にえびは入っていますか。": "jf-18-check",
    "すき焼きを二人前、卵付きでお願いします。": "jf-19-order",
    "生卵は使っていませんか。": "jf-19-check",
    "しゃぶしゃぶを二人前、ポン酢とゴマだれでお願いします。": "jf-20-order",
    "ゴマは入っていますか。": "jf-20-check",
    "親子丼を一つ、卵は半熟でお願いします。": "jf-21-order",
    "鶏肉は国産ですか。": "jf-21-check",
    "海鮮丼を一つ、わさび抜きでお願いします。": "jf-22-order",
    "この魚は生で食べられますか。": "jf-22-check",
    "焼きそばを一人前、青のり多めでお願いします。": "jf-23-order",
    "ソースは別添えにできますか。": "jf-23-check",
    "つけ麺を並盛でお願いします。": "jf-24-order",
    "割りスープをもらえますか。": "jf-24-check",
    "もつ鍋を二人前、醤油味でお願いします。": "jf-25-order",
    "脂が少なめの部位はありますか。": "jf-25-check",
    "串カツを五人前と、キャベツをください。": "jf-26-order",
    "お持ち帰りはできますか。": "jf-26-check",
    "もんじゃ焼きを一つ、明太子入りでお願いします。": "jf-27-order",
    "焼き方は店員さんに手伝ってもらえますか。": "jf-27-check",
    "ちゃんこ鍋を二人前お願いします。": "jf-28-order",
    "出汁は醤油と塩のどちらですか。": "jf-28-check",
    "どら焼きを二つください。": "jf-29-order",
    "あんこは入っていますか。": "jf-29-check",
    "抹茶パフェを一つお願いします。": "jf-30-order",
    "生クリームは入っていますか。": "jf-30-check",
    "食べています。": "jl-005",
    "昨日、本を読みました。": "jl-006",
    "私はコーヒーが好きじゃなかったです。": "jl-007",
    "この町は静かでした。": "jl-008",
    "高い本。": "jl-009",
    "きれいな花。": "jl-010",
    "本を読みます。": "jl-011",
    "私は日本へ行きます。": "jl-012",
    "これは私の本ではありません。": "jl-013",
    "私の名前は田中です。": "jl-014",
    "教室の前の机。": "jl-015",
    "買い物をしました。": "jl-016",
    "私はピアノが弾けます。": "jl-017",
    "行かない。": "jl-018",
    "行きます。": "jl-019",
    "便利です。": "jl-020",
    "大きかったです。": "jl-021",
    "かっこよかったです。": "jl-022",
    "見ることができます。": "jl-023",
    "私は行くと思います。": "jl-024",
    "昨日は雨が降りました。": "jl-025",
    "まだ食べていません。": "jl-026",
    "知っていますか。": "jl-027",
    "トムと申します。": "jl-028",
    "お茶が飲みたいです。": "jl-029",
    "昨日は疲れました。": "jl-030",
    "私は日本人ではありません。": "jl-031",
    "東京に住んでいます。": "jl-032",
    "明日、学校へ行って、友達に会います。": "jl-033",
    "時間があるとき教えてください。": "jl-034",
    "桜はきれいだと思います。": "jl-035",
    "彼は学生じゃないんです。": "jl-036",
    "これは何の本ですか。": "jl-037",
    "あそこに犬がいます。": "jl-038",
    "寒くなかったです。": "jl-039",
    "雨が降っているので、傘を持っていきます。": "jl-040",
    "先生がご覧になりました。": "jl-045",
    "先生に本を差し上げました。": "jl-046",
    "先生からいただきました。": "jl-047",
    "私が申しました。": "jl-048",
    "明日、部長のお宅へ伺います。": "jl-049",
    "部長にお目にかかりました。": "jl-050",
    "それは私が存じています。": "jl-051",
    "部長にお尋ねしました。": "jl-052",
    "お客様にご説明いたしました。": "jl-053",
    "お客様にお話ししました。": "jl-054",
    "お客様からお電話をいただきました。": "jl-055",
    "お客様のお名前は存じ上げております。": "jl-056",
    "部長の奥様。": "jl-057",
    "部長のお宅。": "jl-058",
    "貴社。": "jl-059",
    "弊社。": "jl-060",
    "当部署。": "jl-061",
    "先生が教えてくださいました。": "jl-062",
    "先生が日本語を教えてくださいました。": "jl-063",
    "先生にお教えしました。": "jl-064",
    "部長がお待ちです。": "jl-065",
    "部長はご存じです。": "jl-066",
    "先生が読んでいらっしゃいます。": "jl-067",
    "お客様がお待ちになっております。": "jl-068",
    "部長にお電話いたしました。": "jl-069",
    "先生にお会いしたいです。": "jl-070",
    "先生にプレゼントを差し上げました。": "jl-071",
    "お客様がいらっしゃいます。": "jl-072",
    "部長が亡くなりました。": "jl-073",
    "先生がお休みになっています。": "jl-074",
    "部長がくださった本。": "jl-075",
    "私が申し上げたこと。": "jl-076",
    "部長に申し上げます。": "jl-077",
    "先生にお見せしました。": "jl-078",
    "先生のお写真を拝見しました。": "jl-079",
    "部長がお帰りになりました。": "jl-080",
    "私は本を持っています。": "jl-085",
    "私だけ食べます。": "jl-087",
    "私はコーヒーがあまり好きじゃないです。": "jl-088",
    "昨日、駅で友達に会いました。": "jl-089",
    "図書館で本を読みました。": "jl-090",
    "今日は時間がありません。": "jl-091",
    "お名前は何ですか。": "jl-093",
    "これは私の本ですか。": "jl-094",
    "どうしてここに来ましたか。": "jl-095",
    "朝はいつもコーヒーを飲みます。": "jl-096",
    "週末はよく映画を見ます。": "jl-097",
    "魚はあまり食べません。": "jl-098",
    "昨日、三時間勉強しました。": "jl-099",
    "たぶん彼女は来なかったと思います。": "jl-100",
    "ここから駅までどのくらいかかりますか。": "jl-101",
    "これについてどう思いますか。": "jl-102",
    "今、何をしていますか。": "jl-103",
    "誰がここに来ましたか。": "jl-104",
    "雨が降ると思います。": "jl-105",
    "明日行くと言いました。": "jl-106",
    "新しい携帯を買いたいです。": "jl-107",
    "お名前をもう一度お願いします。": "jl-108",
    "あなたに会いたいです。": "jl-109",
    "お腹が空きました。": "jl-110",
    "寿司が好きです。": "jl-111",
    "彼女は本当に優しい人です。": "jl-112",
    "昨日、友達と映画館で映画を見ました。": "jl-113",
    "たくさんの人が来ました。": "jl-114",
    "一人だけ来ました。": "jl-115",
    "友達のお兄さんの会社の社長。": "jl-116",
    "日本語が少し話せます。": "jl-118",
    "これは私が作ったケーキです。": "jl-119",
    "それは私にとってとても高いです。": "jl-120",
    "最後。": "jl-125",
    "教室で勉強します。": "jl-126",
    "運動が好きです。": "jl-127",
    "買い物に行きます。": "jl-128",
    "レストランで食事をします。": "jl-129",
    "薬を飲みます。": "jl-130",
    "お風呂に入ります。": "jl-131",
    "泳ぎます。": "jl-132",
    "読書が趣味です。": "jl-134",
    "彼女は顔が可愛いです。": "jl-135",
    "部屋を綺麗にします。": "jl-136",
    "雨が強くなってきました。": "jl-137",
    "バスに乗ります。": "jl-138",
    "車に乗ります。": "jl-139",
    "電車を降ります。": "jl-140",
    "すごくおいしいです。": "jl-142",
    "父は医者で、優しいです。": "jl-143",
    "お兄さんは何歳ですか。": "jl-144",
    "お腹すいた。": "jl-146",
    "これはお気に入りです。": "jl-147",
    "先生が私に本をくださいました。": "jl-148",
    "友達が私にプレゼントをくれました。": "jl-149",
    "私は友達にプレゼントをあげました。": "jl-150",
    "彼は日本語がとても上手です。": "jl-151",
    "今日はとても暑いですね。": "jl-152",
    "風邪を引きました。": "jl-153",
    "頭がすごく痛いです。": "jl-154",
    "この映画が一番面白いです。": "jl-155",
    "私の写真を撮ってください。": "jl-156",
    "お水を一杯飲みます。": "jl-157",
    "先生と日本語で話しました。": "jl-158",
    "私の車は青色です。": "jl-159",
    "趣味は旅行です。": "jl-160",
    "行ってきます。": "jl-165",
    "行ってらっしゃい。": "jl-166",
    "お世話になっております。": "jl-169",
    "お疲れさまでした。": "jl-172",
    "ご苦労さま。": "jl-173",
    "お邪魔します。": "jl-174",
    "お邪魔しました。": "jl-175",
    "失礼しました。": "jl-177",
    "かしこまりました。": "jl-178",
    "承知しました。": "jl-179",
    "了解です。": "jl-180",
    "お気をつけください。": "jl-182",
    "頑張ってください。": "jl-183",
    "頑張ります。": "jl-184",
    "お誕生日おめでとう。": "jl-186",
    "お待たせしました。": "jl-187",
    "お待ちしております。": "jl-188",
    "お目にかかれて嬉しいです。": "jl-189",
    "お耳に入れておきたいことが。": "jl-190",
    "お耳が遠い。": "jl-191",
    "お手洗い。": "jl-192",
    "お会計。": "jl-193",
    "お通し。": "jl-194",
    "おもてなし。": "jl-195",
    "お疲れモード。": "jl-196",
    "ごゆっくり。": "jl-197",
    "ご無沙汰しています。": "jl-198",
    "お先に。": "jl-200",
    "結構です。": "jh-018",
    "ちょっと考えさせてください。": "jh-020",
    "時間ができたらこちらから連絡します。": "jh-022",
    "お気になさらず。": "jh-023",
    "今はちょっと余裕がなくて。": "jh-025",
    "予定を見てみないと何とも言えません。": "jh-026",
    "前日にならないと分からないんです。": "jh-027",
    "家族に相談してみます。": "jh-028",
    "上司に確認してみます。": "jh-029",
    "その件はまた改めて。": "jh-030",
    "今回はやめておきます。": "jh-031",
    "せっかくですが、遠慮させてください。": "jh-032",
    "ありがたいお話なのですが…": "jh-033",
    "検討中です。": "jh-034",
    "見送らせていただく形になります。": "jh-035",
    "力になれず申し訳ありません。": "jh-036",
    "お役に立てるか分かりませんが…": "jh-037",
    "急ぎではないので大丈夫ですよ。": "jh-038",
    "お時間のあるときで大丈夫です。": "jh-039",
    "全然急いでいませんので。": "jh-040",
    "都合が悪くてすみません。": "jh-041",
    "日を改めてお願いします。": "jh-042",
    "反省しています。": "jh-043",
    "善処します。": "jh-044",
    "柔軟に対応します。": "jh-045",
    "前向きに受け止めます。": "jh-046",
    "お力添えいただければ幸いです。": "jh-047",
    "参考にさせていただきます。": "jh-048",
    "貴重なご意見ありがとうございます。": "jh-049",
    "では、また改めてご相談させてください。": "jh-050",
    "そうですか、よかったですね。": "jh-056",
    "それは良かったですね。": "jh-057",
    "うらやましいです。": "jh-059",
    "いいなあ、暇そうで。": "jh-060",
    "お忙しそうで何よりです。": "jh-061",
    "さすがプロですね。": "jh-062",
    "さすがですね、全然違いますね。": "jh-063",
    "そういうところ、いいですよね。": "jh-065",
    "相変わらずですね。": "jh-066",
    "元気そうで何よりです。": "jh-067",
    "勉強になりました。": "jh-068",
    "なるほど、そういう考え方もあるんですね。": "jh-069",
    "もちろんですよね。": "jh-070",
    "うわー、すごい。": "jh-071",
    "ん、どうぞお構いなく。": "jh-072",
    "あ、そう。": "jh-073",
    "へえ。": "jh-074",
    "まあ、いいんじゃないですか。": "jh-075",
    "別に、何とも思いませんけど。": "jh-076",
    "私は全然いいですけどね。": "jh-077",
    "気のせいじゃないですか。": "jh-078",
    "そういうこともあるんじゃないですか。": "jh-079",
    "まあ、そんな日もありますよ。": "jh-080",
    "大変な一日でしたね。": "jh-081",
    "よくお似合いですね。": "jh-084",
    "すごく面白かったです。": "jh-086",
    "センスいいですね。": "jh-087",
    "若いですね。": "jh-088",
    "元気がいいですね。": "jh-089",
    "正直な方ですね。": "jh-090",
    "頑張りましたね。": "jh-091",
    "惜しかったですね。": "jh-092",
    "次がありますよ。": "jh-093",
    "そのうちできますよ。": "jh-094",
    "期待していますね。": "jh-095",
    "さすがだね、君は。": "jh-096",
    "いいんじゃない、別に。": "jh-097",
    "どうぞご自由に。": "jh-098",
    "お好きにどうぞ。": "jh-099",
    "お幸せに。": "jh-100",
    "顔に出てるよ。": "jh-106",
    "その顔、やめて。": "jh-107",
    "キモッ。": "jh-108",
    "うざっ。": "jh-109",
    "それ、何回目？": "jh-110",
    "長い長い。": "jh-111",
    "で、結論は？": "jh-112",
    "認めちゃえばいいのに。": "jh-113",
    "言い訳がかわいい。": "jh-114",
    "それ、自覚あったんだ。": "jh-115",
    "嘘つけ。": "jh-116",
    "よくそんなこと言えるね。": "jh-117",
    "それ、鏡で見てから言って。": "jh-118",
    "人のこと言えないでしょ。": "jh-119",
    "お互いさま。": "jh-120",
    "そういうとこだよ。": "jh-121",
    "それでよく生きてるね。": "jh-122",
    "天然だね。": "jh-123",
    "その天然、直らないね。": "jh-124",
    "もう知らない。": "jh-125",
    "ふてくされないで。": "jh-126",
    "すねてないし。": "jh-127",
    "ウケる。": "jh-128",
    "まじウケる。": "jh-129",
    "それで？": "jh-130",
    "続きは？": "jh-131",
    "気になって寝れない。": "jh-132",
    "その話、あとでまた聞かせて。": "jh-133",
    "それ、私のセリフ。": "jh-134",
    "真似しないで。": "jh-135",
    "似合わないって。": "jh-136",
    "あ、それ私の。": "jh-137",
    "とりあえず座りなよ。": "jh-138",
    "落ち着け。": "jh-139",
    "息吸って。": "jh-140",
    "顔洗って出直して。": "jh-141",
    "その程度で？": "jh-142",
    "大げさだなあ。": "jh-143",
    "ドラマ見過ぎ。": "jh-144",
    "漫画の中だけだよ。": "jh-145",
    "現実見ろって。": "jh-146",
    "夢見てるねえ。": "jh-147",
    "ジュースでも飲んで落ち着こう。": "jh-148",
    "今日はやけ食い？": "jh-149",
    "太るよ。": "jh-150",
    "微妙。": "jh-156",
    "まあまあ。": "jh-157",
    "そこそこ。": "jh-158",
    "普通にいい。": "jh-159",
    "悪くない。": "jh-160",
    "お世辞。": "jh-161",
    "社交辞令。": "jh-162",
    "おべっか。": "jh-163",
    "また誘います。": "jh-164",
    "察して。": "jh-165",
    "察する。": "jh-166",
    "気を遣う。": "jh-167",
    "気を遣わないで。": "jh-168",
    "遠慮なく。": "jh-169",
    "遠慮する。": "jh-170",
    "今日もお疲れさまです。": "jh-172",
    "恐れ入ります。": "jh-174",
    "申し訳ありません。": "jh-175",
    "痛み入ります。": "jh-176",
    "お手数おかけします。": "jh-177",
    "すみません。": "jh-178",
    "すいません。": "jh-179",
    "あざっす。": "jh-180",
    "おつ。": "jh-181",
    "お先です。": "jh-182",
    "そろそろお開きにしましょう。": "jh-183",
    "お口に合いますか。": "jh-184",
    "お気遣いなく。": "jh-185",
    "お気になさらないでください。": "jh-186",
    "お心遣いありがとうございます。": "jh-187",
    "光栄です。": "jh-188",
    "恐縮です。": "jh-189",
    "もったいない。": "jh-190",
    "恐れ多いです。": "jh-191",
    "身に余る光栄です。": "jh-192",
    "ばれましたか。": "jh-193",
    "さすがにそれは…": "jh-194",
    "それはちょっと…": "jh-195",
    "ちょっと考えてみます。": "jh-196",
    "ごめんなさい、今ちょっと…": "jh-197",
    "今度飲みに行きませんか。": "jh-198",
    "今度、飲みにでも。": "jh-199",
    "そういう空気じゃないでしょ。": "jh-200",
    "猿も木から落ちる。": "jh-206",
    "花より団子。": "jh-207",
    "二兎を追う者は一兎をも得ず。": "jh-208",
    "石の上にも三年。": "jh-209",
    "井の中の蛙大海を知らず。": "jh-210",
    "七転び八起き。": "jh-211",
    "覆水盆に返らず。": "jh-212",
    "急がば回れ。": "jh-213",
    "出る杭は打たれる。": "jh-214",
    "郷に入っては郷に従え。": "jh-215",
    "情けは人のためならず。": "jh-216",
    "棚から牡丹餅。": "jh-217",
    "一石二鳥。": "jh-218",
    "自業自得。": "jh-219",
    "水に流す。": "jh-220",
    "目から鱗。": "jh-221",
    "耳が痛い。": "jh-222",
    "顔から火が出る。": "jh-223",
    "腹が立つ。": "jh-224",
    "頭が下がる。": "jh-225",
    "肩の荷が下りる。": "jh-226",
    "一か八か。": "jh-227",
    "縁の下の力持ち。": "jh-228",
    "二の足を踏む。": "jh-229",
    "手を焼く。": "jh-230",
    "骨が折れる。": "jh-231",
    "息を呑む。": "jh-232",
    "口が堅い。": "jh-233",
    "口が軽い。": "jh-234",
    "足が早い。": "jh-235",
    "耳を傾ける。": "jh-236",
    "目を通す。": "jh-237",
    "目に浮かぶ。": "jh-238",
    "手が空く。": "jh-239",
    "気が利く。": "jh-240",
    "気が置けない。": "jh-241",
    "折り合いをつける。": "jh-242",
    "ケチをつける。": "jh-243",
    "お茶を濁す。": "jh-244",
    "本音を漏らす。": "jh-245",
    "水に流して。": "jh-246",
    "虫の居所が悪い。": "jh-247",
    "板挟みになる。": "jh-248",
    "相槌を打つ。": "jh-249",
    "猫をかぶる。": "jh-250",
    "また集まりましょう。": "jh-256",
    "飲み会、参加します。": "jh-257",
    "一次会では帰ります。": "jh-258",
    "お先に失礼します、お疲れさまでした。": "jh-259",
    "幹事お疲れさまです。": "jh-260",
    "ごちそうになります。": "jh-262",
    "割り勘で。": "jh-263",
    "ここは私が。": "jh-264",
    "おごりますよ。": "jh-265",
    "遠慮しないで。": "jh-266",
    "体に気をつけて。": "jh-268",
    "こちらこそ。": "jh-273",
    "お手柔らかに。": "jh-275",
    "お会いできて嬉しいです。": "jh-276",
    "お土産です。": "jh-279",
    "つまらないものですが。": "jh-280",
    "そんな、とんでもないです。": "jh-281",
    "いえいえ、こちらこそ。": "jh-282",
    "おかげさまで。": "jh-283",
    "おかまいなく。": "jh-284",
    "お構いなく。": "jh-285",
    "またゆっくりお話ししましょう。": "jh-286",
    "今度、お子さんも連れてきてください。": "jh-287",
    "家族によろしく。": "jh-288",
    "奥様によろしく。": "jh-289",
    "お体を大切に。": "jh-290",
    "ご自愛ください。": "jh-291",
    "ご多忙とは存じますが。": "jh-292",
    "余計なお世話ですかね。": "jh-293",
    "大きなお世話。": "jh-294",
    "顔を出すね。": "jh-295",
    "顔つなぎに行ってきます。": "jh-296",
    "ご挨拶だけでも。": "jh-297",
    "お呼ばれしました。": "jh-298",
    "また顔を出してくださいね。": "jh-299",
    "ごゆっくりどうぞ。": "jh-300",
    "う、うますぎる!!": "an-09-anime",
    "おいしいですね": "an-09-real",
    "なんだこの化け物は!?": "an-10-anime",
    "あ、それ何ですか?": "an-10-real",
    "腹が…減った…": "an-11-anime",
    "おなかすいたね": "an-11-real",
    "もう限界だ…!": "an-12-anime",
    "ちょっと疲れました": "an-12-real",
    "俺に任せろ!": "an-13-anime",
    "私でよければやりますよ": "an-13-real",
    "ありえねえ…": "an-14-anime",
    "待てーーーっ!": "an-15-anime",
    "ちょっと待ってください": "an-15-real",
    "俺はもう行くぜ": "an-16-anime",
    "そろそろ失礼します": "an-16-real",
    "ラジャー!": "an-17-anime",
    "かしこまりました": "an-17-real",
    "おかえりなさいませ、ご主人様!": "an-18-anime",
    "おかえりなさい": "an-18-real",
    "調子はどうだ?": "an-19-anime",
    "お元気ですか?": "an-19-real",
    "何をしているんだ?": "an-20-anime",
    "何してるの?": "an-20-real",
    "貴様、何者だ!": "an-21-anime",
    "どちら様ですか?": "an-21-real",
    "な、なんだこの力は…!": "an-22-anime",
    "すごいですね": "an-22-real",
    "問題ない!": "an-23-anime",
    "大丈夫ですよ": "an-23-real",
    "知らんな!": "an-24-anime",
    "分かりません": "an-24-real",
    "大したことないぜ": "an-25-anime",
    "いえいえ、とんでもないです": "an-25-real",
    "はわわわ…": "an-26-anime",
    "あ、すみません、よく分からなくて": "an-26-real",
    "ちょっと待ったあ!": "an-27-anime",
    "説明するまでもないが…": "an-28-anime",
    "少し説明させてください": "an-28-real",
    "この恩は一生忘れない!": "an-29-anime",
    "ありがとうございます、助かりました": "an-29-real",
    "先に行くぞ!": "an-30-anime",
    "お先に失礼します": "an-30-real",
    "勝負だ!": "an-31-anime",
    "じゃあ、やってみましょうか": "an-31-real",
    "この秘宝、いくらだ?": "an-32-anime",
    "これ、いくらですか?": "an-32-real",
    "店主!酒を持て!": "an-33-anime",
    "すみません、生ビールひとつお願いします": "an-33-real",
    "興味ないね": "an-34-anime",
    "今回は遠慮しておきます": "an-34-real",
    "天才的なひらめきが来た!": "an-35-anime",
    "いいアイデアを思いつきました": "an-35-real",
    "うわああああ!": "an-36-anime",
    "あ、やっちゃった": "an-36-real",
    "異世界…?": "an-37-anime",
    "ここ、どこですか?": "an-37-real",
    "約束だぞ!指切りげんまん!": "an-38-anime",
    "また連絡しますね": "an-38-real",
    "俺は最強だ!": "an-39-anime",
    "まだまだ頑張ります": "an-39-real",
    "さらばだ、友よ!": "an-40-anime",
    "またね、元気でね": "an-40-real",
    "くっ…力が入らん…": "an-45-anime",
    "ちょっと休憩します": "an-45-real",
    "ククク…面白い…": "an-46-anime",
    "そういうことですか": "an-46-real",
    "次に会う時は敵同士だ…!": "an-47-anime",
    "また今度ゆっくり話しましょう": "an-47-real",
    "こ、これが恋というものか…!?": "an-48-anime",
    "いいなって思う人がいるんだ": "an-48-real",
    "フッ…当然の結果だ": "an-49-anime",
    "やったー!": "an-49-real",
    "必ず取り戻してみせる!": "an-50-anime",
    "もう一回やってみます": "an-50-real",
    "このくらいの傷、平気だ…!": "an-51-anime",
    "大丈夫、ちょっと切っただけ": "an-51-real",
    "書類の山が…我を襲う…!": "an-52-anime",
    "今日中に終わるかな": "an-52-real",
    "俺の命もここまでか…": "an-53-anime",
    "風邪をひいたみたいです": "an-53-real",
    "お、お前、その髪は…!?": "an-54-anime",
    "髪、切りました?": "an-54-real",
    "愚か者めが!": "an-55-anime",
    "気をつけてくださいね": "an-55-real",
    "待たせたな!": "an-56-anime",
    "お待たせしました": "an-56-real",
    "フン、まあいいだろう": "an-57-anime",
    "まあ、いいですよ": "an-57-real",
    "もしもし、俺だ": "an-58-anime",
    "もしもし、私ですが": "an-58-real",
    "や、やめろーっ!": "an-59-anime",
    "やめてください": "an-59-real",
    "さらばだ、また会う日まで…!": "an-60-anime",
    "またお会いしましょう": "an-60-real",
    "久しぶりだな、元気だったか": "an-69-anime",
    "お久しぶりです、お元気でしたか": "an-69-real",
    "この味…忘れられない…!": "an-70-anime",
    "ごちそうさまでした、おいしかったです": "an-70-real",
    "歌うぞ!歌うぞ!": "an-71-anime",
    "カラオケ行きませんか": "an-71-real",
    "勝利の美酒を飲もうぞ!": "an-72-anime",
    "乾杯しましょう": "an-72-real",
    "す、すまない、遅れた!": "an-73-anime",
    "遅れてすみません": "an-73-real",
    "し、しまった…忘れた…!": "an-74-anime",
    "あ、忘れちゃいました": "an-74-real",
    "その姿、写真に収めたい…!": "an-75-anime",
    "写真撮ってもらえますか": "an-75-real",
    "なんと美しい眺めだ…": "an-76-anime",
    "きれいですね、写真撮りますね": "an-76-real",
    "神よ…どうかお守りください…": "an-77-anime",
    "お参りしてきますね": "an-77-real",
    "ふむ、似合うではないか": "an-78-anime",
    "これ、似合いますか": "an-78-real",
    "半額だと…!? 買いだ!": "an-79-anime",
    "半額になってますよ": "an-79-real",
    "いってまいります!": "an-80-anime",
    "いってきます": "an-80-real",
    "この魔導の通信…使えるのか?": "an-81-anime",
    "Wi-Fiのパスワードは何ですか": "an-81-real",
    "くっ…魔力が尽きる…!": "an-82-anime",
    "スマホの充電が切れそう": "an-82-real",
    "充電器という聖遺物はどこだ…": "an-83-anime",
    "充電器、貸してもらえますか": "an-83-real",
    "この行列…試練か…!": "an-84-anime",
    "けっこう並んでますね": "an-84-real",
    "天よ、なぜ雨を降らせる…!": "an-85-anime",
    "あ、雨降ってきましたね": "an-85-real",
    "明日の天気はどうだ?": "an-86-anime",
    "明日の天気どうですか": "an-86-real",
    "睡魔が…俺を襲う…": "an-87-anime",
    "眠いですね": "an-87-real",
    "コーヒーとは、かくも強力な薬か…": "an-88-anime",
    "コーヒー飲んで頑張ります": "an-88-real",
    "おすすめを教えてくれ!": "an-89-anime",
    "おすすめは何ですか": "an-89-real",
    "証文をいただけますか…!": "an-90-anime",
    "レシートをいただけますか": "an-90-real",
    "タクシーを呼べ!": "an-91-anime",
    "タクシーを呼んでもらえますか": "an-91-real",
    "この座は空いておるか": "an-92-anime",
    "この席、空いてますか": "an-92-real",
    "どうぞ、座られよ": "an-93-anime",
    "どうぞ、お座りください": "an-93-real",
    "財布が…消えた…!?": "an-94-anime",
    "財布をなくしました": "an-94-real",
    "異国の言葉など恐れるに足らん!": "an-95-anime",
    "英語でお願いできますか": "an-95-real",
    "我が名は…!": "an-96-anime",
    "はじめまして、よろしくお願いします": "an-96-real",
    "名を名乗れ!": "an-97-anime",
    "お名前を伺ってもいいですか": "an-97-real",
    "明日、運命の再会を果たそうぞ!": "an-98-anime",
    "また明日ね": "an-98-real",
    "幸運を祈る…!": "an-99-anime",
    "うまくいくといいですね": "an-99-real",
    "無事か!?": "an-100-anime",
    "大丈夫ですか": "an-100-real",
    "貴様!許さんぞ!": "an-101-anime",
    "少し待っていただけますか": "an-101-real",
    "ぬおおおお!": "an-102-anime",
    "うわ、びっくりした": "an-102-real",
    "ハァ…ハァ…": "an-103-anime",
    "はあ、疲れた": "an-103-real",
    "ぐぬぬ…": "an-104-anime",
    "悔しいけど仕方ない": "an-104-real",
    "ふざけるな!": "an-105-anime",
    "それは困ります": "an-105-real",
    "なめるなよ!": "an-106-anime",
    "そんなことはありません": "an-106-real",
    "覚悟しろ!": "an-107-anime",
    "ちょっとお話があります": "an-107-real",
    "覚えていろよ!": "an-108-anime",
    "また連絡します": "an-108-real",
    "おのれ…!": "an-109-anime",
    "くやしいです": "an-109-real",
    "ざまあみろ!": "an-110-anime",
    "残念でしたね": "an-110-real",
    "うそだろ…!": "an-111-anime",
    "本当ですか?": "an-111-real",
    "まさか…!": "an-112-anime",
    "そんなはずはないですけど": "an-112-real",
    "バカな…!": "an-113-anime",
    "信じられません": "an-113-real",
    "よし!": "an-114-anime",
    "では始めましょう": "an-114-real",
    "よっしゃー!": "an-115-anime",
    "いいですね!": "an-115-real",
    "どん底だ…": "an-116-anime",
    "最悪です": "an-116-real",
    "終わった…": "an-117-anime",
    "もうダメかもしれません": "an-117-real",
    "間に合った…!": "an-118-anime",
    "ぎりぎり間に合いました": "an-118-real",
    "待ってました!": "an-119-anime",
    "お待ちしていました": "an-119-real",
    "おおっ!": "an-120-anime",
    "わあ、すごい": "an-120-real",
    "なんだと…?": "an-121-anime",
    "え、そうなんですか?": "an-121-real",
    "マジかよ…": "an-122-anime",
    "本当にそうですか": "an-122-real",
    "やったな!": "an-123-anime",
    "よかったですね": "an-123-real",
    "おいおい…": "an-124-anime",
    "勘弁してくれ…": "an-125-anime",
    "お手柔らかにお願いします": "an-125-real",
    "ふん…": "an-126-anime",
    "そうですか": "an-126-real",
    "まあ待て": "an-127-anime",
    "少し落ち着いてください": "an-127-real",
    "ここは任せた!": "an-128-anime",
    "よろしくお願いします": "an-128-real",
    "気をつけろ!": "an-129-anime",
    "足元に気をつけてください": "an-129-real",
    "油断するな!": "an-130-anime",
    "気を抜かないでください": "an-130-real",
    "行くぞ!": "an-131-anime",
    "行きましょう": "an-131-real",
    "待機せよ!": "an-132-anime",
    "ここで待っていてください": "an-132-real",
    "撤退だ!": "an-133-anime",
    "一度戻りましょう": "an-133-real",
    "作戦開始!": "an-134-anime",
    "始めましょうか": "an-134-real",
    "本日はここまで!": "an-135-anime",
    "今日はここまでにしましょう": "an-135-real",
    "報告せよ!": "an-136-anime",
    "結果を教えてください": "an-136-real",
    "了解!": "an-137-anime",
    "承知しました": "an-137-real",
    "任せろ!": "an-138-anime",
    "私がやります": "an-138-real",
    "無理だ…!": "an-139-anime",
    "難しいと思います": "an-139-real",
    "できる!": "an-140-anime",
    "できると思います": "an-140-real",
    "大丈夫か!?": "an-141-anime",
    "どこか痛いところはありますか": "an-141-real",
    "しっかりしろ!": "an-142-anime",
    "大丈夫ですか、聞こえますか": "an-142-real",
    "気を確かに!": "an-143-anime",
    "落ち着いてください": "an-143-real",
    "目を覚ませ!": "an-144-anime",
    "起きてください": "an-144-real",
    "寝るな!": "an-145-anime",
    "眠らないでください": "an-145-real",
    "笑うな!": "an-146-anime",
    "笑わないでください": "an-146-real",
    "泣くな!": "an-147-anime",
    "泣かないでください": "an-147-real",
    "逃げるな!": "an-148-anime",
    "逃げないでください": "an-148-real",
    "隠れるな!": "an-149-anime",
    "出てきてください": "an-149-real",
    "こっちに来い!": "an-150-anime",
    "こちらへ来てください": "an-150-real",
    "貴様、遅刻だ!": "an-151-anime",
    "遅れましたか": "an-151-real",
    "起立! 礼!": "an-152-anime",
    "おはようございます": "an-152-real",
    "宿題を忘れたな!": "an-153-anime",
    "宿題を忘れました": "an-153-real",
    "静かにしろ!": "an-154-anime",
    "静かにしてください": "an-154-real",
    "席に着け!": "an-155-anime",
    "席に座ってください": "an-155-real",
    "黒板を見ろ!": "an-156-anime",
    "黒板を見てください": "an-156-real",
    "ノートを取れ!": "an-157-anime",
    "メモを取ってください": "an-157-real",
    "質問はあるか?": "an-158-anime",
    "何か質問はありますか": "an-158-real",
    "よくできました!": "an-159-anime",
    "よくできましたね": "an-159-real",
    "不合格だ…!": "an-160-anime",
    "残念ながら通りませんでした": "an-160-real",
    "合格だ!": "an-161-anime",
    "合格しました!": "an-161-real",
    "部活だ!": "an-162-anime",
    "部活動に行きます": "an-162-real",
    "先輩、失礼します!": "an-163-anime",
    "先輩、お疲れさまです": "an-163-real",
    "報告! 異常なし!": "an-164-anime",
    "問題ありません": "an-164-real",
    "会議を始める!": "an-165-anime",
    "会議を始めましょう": "an-165-real",
    "資料を配れ!": "an-166-anime",
    "資料を配ってください": "an-166-real",
    "時間がない!": "an-167-anime",
    "時間が足りません": "an-167-real",
    "残業だ…!": "an-168-anime",
    "今日は少し残業します": "an-168-real",
    "休憩だ!": "an-169-anime",
    "休憩にしましょう": "an-169-real",
    "給料日だ!": "an-170-anime",
    "今日は給料日です": "an-170-real",
    "ボーナスだ!": "an-171-anime",
    "ボーナスが出ました": "an-171-real",
    "有給を取るぞ!": "an-172-anime",
    "有給休暇を取ります": "an-172-real",
    "出張だ!": "an-173-anime",
    "出張に行きます": "an-173-real",
    "電話だ!": "an-174-anime",
    "お電話です": "an-174-real",
    "メールが来た!": "an-175-anime",
    "メールが届きました": "an-175-real",
    "締め切りが…!": "an-176-anime",
    "締め切りが近いです": "an-176-real",
    "プレゼン開始!": "an-177-anime",
    "プレゼンを始めます": "an-177-real",
    "拍手!": "an-178-anime",
    "拍手をお願いします": "an-178-real",
    "二次会だ!": "an-179-anime",
    "二次会に行きませんか": "an-179-real",
    "片付けろ!": "an-180-anime",
    "片付けてください": "an-180-real",
    "帰れ!": "an-181-anime",
    "お帰りください": "an-181-real",
    "来たれ!": "an-182-anime",
    "来てください": "an-182-real",
    "待ってるぞ!": "an-183-anime",
    "待っています": "an-183-real",
    "逃がすな!": "an-184-anime",
    "逃さないでください": "an-184-real",
    "追え!": "an-185-anime",
    "追いかけてください": "an-185-real",
    "まさかのお前が!": "an-186-anime",
    "あなたが来るとは思いませんでした": "an-186-real",
    "その顔…!": "an-187-anime",
    "顔色が悪いですよ": "an-187-real",
    "風邪か?": "an-188-anime",
    "風邪ですか": "an-188-real",
    "乾杯だ!": "an-189-anime",
    "乾杯!": "an-189-real",
    "無理をするな": "an-190-anime",
    "無理しないでください": "an-190-real",
    "早く寝ろ!": "an-191-anime",
    "早く寝てください": "an-191-real",
    "ご飯だ!": "an-192-anime",
    "ご飯できたよ": "an-192-real",
    "いただくぞ!": "an-193-anime",
    "いただきます": "an-193-real",
    "うまい!": "an-194-anime",
    "おいしいです": "an-194-real",
    "もっと食え!": "an-195-anime",
    "もっと食べてください": "an-195-real",
    "おかわりだ!": "an-196-anime",
    "おかわりはいかがですか": "an-196-real",
    "出前だ!": "an-197-anime",
    "出前が届きました": "an-197-real",
    "買い物だ!": "an-198-anime",
    "買い物に行きましょう": "an-198-real",
    "セールだ!": "an-199-anime",
    "セールをやっています": "an-199-real",
    "福袋だ!": "an-200-anime",
    "福袋を買いました": "an-200-real",
    "通信魔法を使う!": "an-201-anime",
    "電話をかけます": "an-201-real",
    "召喚!": "an-202-anime",
    "呼んでもらえますか": "an-202-real",
    "転移門!": "an-203-anime",
    "駅まで行くにはどの電車ですか": "an-203-real",
    "地図魔法!": "an-204-anime",
    "地図を見せてもらえますか": "an-204-real",
    "補給だ!": "an-205-anime",
    "コンビニに寄りましょう": "an-205-real",
    "宿屋を探す!": "an-206-anime",
    "ホテルを探しています": "an-206-real",
    "回復魔法を!": "an-207-anime",
    "病院に行ったほうがいいですよ": "an-207-real",
    "毒状態だ…": "an-208-anime",
    "食あたりかもしれません": "an-208-real",
    "呪いか…!": "an-209-anime",
    "何かのアレルギーかもしれません": "an-209-real",
    "満腹だ!": "an-210-anime",
    "おなかいっぱいです": "an-210-real",
    "空腹で倒れそう…": "an-211-anime",
    "おなかが空いて無理そうです": "an-211-real",
    "睡眠魔法!": "an-212-anime",
    "早く寝ます": "an-212-real",
    "早起きだ!": "an-213-anime",
    "明日は早いです": "an-213-real",
    "バトル開始!": "an-214-anime",
    "試合が始まります": "an-214-real",
    "トレーニングだ!": "an-215-anime",
    "運動してきます": "an-215-real",
    "筋肉痛だ…": "an-216-anime",
    "筋肉痛です": "an-216-real",
    "ダイエット中だ!": "an-217-anime",
    "今は食事を控えています": "an-217-real",
    "体重増えた…!": "an-218-anime",
    "少し太りました": "an-218-real",
    "薄着だな!": "an-219-anime",
    "寒くないですか": "an-219-real",
    "風邪を引いたか…": "an-220-anime",
    "風邪をひいたかもしれません": "an-220-real",
    "熱がある…": "an-221-anime",
    "熱があるみたいです": "an-221-real",
    "薬を飲め!": "an-222-anime",
    "薬を飲んでください": "an-222-real",
    "火傷だ!": "an-223-anime",
    "やけどをしました": "an-223-real",
    "疲労が溜まっている…": "an-224-anime",
    "疲れがたまっています": "an-224-real",
    "休憩が必要だ…": "an-225-anime",
    "少し休みましょう": "an-225-real",
    "休日だ!": "an-226-anime",
    "明日は休みです": "an-226-real",
    "旅に出る!": "an-227-anime",
    "旅行に行きます": "an-227-real",
    "思い出作りだ!": "an-228-anime",
    "写真をたくさん撮りましょう": "an-228-real",
    "お土産だ!": "an-229-anime",
    "お土産を買いました": "an-229-real",
    "帰還だ!": "an-230-anime",
    "帰ります": "an-230-real",
    "到着!": "an-231-anime",
    "着きました": "an-231-real",
    "出発進行!": "an-232-anime",
    "出発します": "an-232-real",
    "急げ!": "an-233-anime",
    "急ぎましょう": "an-233-real",
    "渋滞か…": "an-234-anime",
    "渋滞していますね": "an-234-real",
    "道に迷った…!": "an-235-anime",
    "道に迷いました": "an-235-real",
    "ここはどこだ…?": "an-236-anime",
    "ここはどこですか": "an-236-real",
    "雨か…": "an-237-anime",
    "雨が降ってきましたね": "an-237-real",
    "台風だ!": "an-238-anime",
    "台風が来ていますね": "an-238-real",
    "雪だ!": "an-239-anime",
    "雪ですね": "an-239-real",
    "暑すぎる…!": "an-240-anime",
    "暑いですね": "an-240-real",
    "寒すぎる…!": "an-241-anime",
    "寒いですね": "an-241-real",
    "花見だ!": "an-242-anime",
    "お花見に行きましょう": "an-242-real",
    "夏祭りだ!": "an-243-anime",
    "夏祭りに行きませんか": "an-243-real",
    "初詣だ!": "an-244-anime",
    "初詣に行きましょう": "an-244-real",
    "誕生日おめでとう!": "an-245-anime",
    "お誕生日おめでとうございます": "an-245-real",
    "プレゼントだ!": "an-246-anime",
    "プレゼントを渡したいんですが": "an-246-real",
    "記念日だ!": "an-247-anime",
    "記念日おめでとうございます": "an-247-real",
    "引っ越しだ!": "an-248-anime",
    "引っ越しをしました": "an-248-real",
    "大掃除だ!": "an-249-anime",
    "大掃除をしましょう": "an-249-real",
    "新年だ!": "an-250-anime",
    "あけましておめでとうございます": "an-250-real",
    "運命の出会いだ!": "an-251-anime",
    "お会いできてうれしいです": "an-251-real",
    "一目惚れだ!": "an-252-anime",
    "素敵な方ですね": "an-252-real",
    "告白する!": "an-253-anime",
    "気持ちを伝えたいです": "an-253-real",
    "デートだ!": "an-254-anime",
    "一緒に出かけませんか": "an-254-real",
    "結婚してくれ!": "an-255-anime",
    "結婚を前提にお付き合いしたいです": "an-255-real",
    "別れよう…": "an-256-anime",
    "少し距離を置きたいです": "an-256-real",
    "お前が好きだ!": "an-257-anime",
    "あなたのことが好きです": "an-257-real",
    "ずっと一緒だ!": "an-258-anime",
    "これからもよろしくお願いします": "an-258-real",
    "友達だ!": "an-259-anime",
    "これからも友達でいてください": "an-259-real",
    "また会おうな!": "an-260-anime",
    "また会いましょう": "an-260-real",
    "連絡はまめにしろよ": "an-261-anime",
    "こまめに連絡してください": "an-261-real",
    "既読ついたか?": "an-262-anime",
    "メッセージ見ましたか": "an-262-real",
    "返信が来ない…": "an-263-anime",
    "まだ返事が来ません": "an-263-real",
    "写真を送る!": "an-264-anime",
    "写真を送りますね": "an-264-real",
    "電話していいか?": "an-265-anime",
    "今、電話してもいいですか": "an-265-real",
    "ビデオ通話だ!": "an-266-anime",
    "ビデオ通話にしましょう": "an-266-real",
    "会議中だ!": "an-267-anime",
    "今は会議中です": "an-267-real",
    "静かに!": "an-268-anime",
    "お静かにお願いします": "an-268-real",
    "集中せよ!": "an-269-anime",
    "集中してください": "an-269-real",
    "休憩中だ!": "an-270-anime",
    "ただいま休憩中です": "an-270-real",
    "営業時間終了!": "an-271-anime",
    "今日の営業は終わりました": "an-271-real",
    "予約満席だ…!": "an-272-anime",
    "予約が満席ですね": "an-272-real",
    "整理券はあるか?": "an-273-anime",
    "整理券はもらえますか": "an-273-real",
    "行列に並べ!": "an-274-anime",
    "列に並んでください": "an-274-real",
    "順番だ!": "an-275-anime",
    "順番にお願いします": "an-275-real",
    "先に失礼するぞ!": "an-276-anime",
    "先に帰りますね": "an-276-real",
    "お疲れ!": "an-277-anime",
    "お疲れさまでした": "an-277-real",
    "よろしく頼む!": "an-278-anime",
    "どうぞよろしくお願いします": "an-278-real",
    "感謝する!": "an-279-anime",
    "本当にありがとうございます": "an-279-real",
    "すまなかった!": "an-280-anime",
    "申し訳ありませんでした": "an-280-real",
    "大目に見てくれ!": "an-281-anime",
    "大目に見てください": "an-281-real",
    "許してくれ!": "an-282-anime",
    "許してください": "an-282-real",
    "誤解だ!": "an-283-anime",
    "誤解です": "an-283-real",
    "説明させてくれ!": "an-284-anime",
    "説明させてください": "an-284-real",
    "信じてくれ!": "an-285-anime",
    "信じてください": "an-285-real",
    "秘密だ!": "an-286-anime",
    "内緒にしておいてください": "an-286-real",
    "誰にも言うな!": "an-287-anime",
    "誰にも言わないでください": "an-287-real",
    "小声で話せ": "an-288-anime",
    "小さな声で話してください": "an-288-real",
    "ここだけの話だ": "an-289-anime",
    "ここだけの話ですが": "an-289-real",
    "正直に言え!": "an-290-anime",
    "正直に言ってください": "an-290-real",
    "本当のことを教えてくれ": "an-291-anime",
    "本当のことを教えてください": "an-291-real",
    "考えさせてくれ": "an-292-anime",
    "少し考えさせてください": "an-292-real",
    "決心した!": "an-293-anime",
    "決めました": "an-293-real",
    "やはりやめる!": "an-294-anime",
    "やっぱりやめておきます": "an-294-real",
    "気が変わった!": "an-295-anime",
    "気が変わりました": "an-295-real",
    "もう一度頼む!": "an-296-anime",
    "もう一度お願いします": "an-296-real",
    "やり直しだ!": "an-297-anime",
    "もう一回やりましょう": "an-297-real",
    "次は負けない!": "an-298-anime",
    "次は頑張ります": "an-298-real",
    "次回に続く!": "an-299-anime",
    "続きはまた今度": "an-299-real",
    "完璧だ!": "an-300-anime",
    "完璧ですね": "an-300-real",
    "だめです": "dl-osaka-06-tokyo",
    "あかん": "dl-osaka-06-dialect",
    "違います": "dl-osaka-07-tokyo",
    "ちゃう": "dl-osaka-07-dialect",
    "いくらですか": "dl-osaka-08-tokyo",
    "なんぼ?": "dl-osaka-08-dialect",
    "どうですか": "dl-osaka-09-tokyo",
    "どない?": "dl-osaka-09-dialect",
    "どうしたんですか": "dl-osaka-10-tokyo",
    "どないしたん?": "dl-osaka-10-dialect",
    "おなかすきました": "dl-osaka-11-tokyo",
    "はらへった": "dl-osaka-11-dialect",
    "おいしい": "dl-osaka-12-tokyo",
    "うまい": "dl-osaka-12-dialect",
    "めっちゃ": "dl-osaka-13-dialect",
    "面白いですね": "dl-osaka-14-tokyo",
    "おもろいな": "dl-osaka-14-dialect",
    "すごい": "dl-osaka-15-tokyo",
    "えげつない": "dl-osaka-15-dialect",
    "わからへん": "dl-osaka-16-dialect",
    "行きません": "dl-osaka-17-tokyo",
    "行かへん": "dl-osaka-17-dialect",
    "ええよ": "dl-osaka-18-dialect",
    "いいね": "dl-osaka-19-tokyo",
    "ええやん": "dl-osaka-19-dialect",
    "そうだよ": "dl-osaka-20-tokyo",
    "ほんまやで": "dl-osaka-20-dialect",
    "行ってきます": "dl-osaka-21-tokyo",
    "いってくるわ": "dl-osaka-21-dialect",
    "ほな": "dl-osaka-22-dialect",
    "行きましょうか": "dl-osaka-23-tokyo",
    "いこか": "dl-osaka-23-dialect",
    "食べましょう": "dl-osaka-24-tokyo",
    "食べよか": "dl-osaka-24-dialect",
    "任せてください": "dl-osaka-25-tokyo",
    "まかしとき": "dl-osaka-25-dialect",
    "ごめんなさい": "dl-osaka-26-tokyo",
    "かんにんな": "dl-osaka-26-dialect",
    "おつかれさん": "dl-osaka-27-dialect",
    "疲れました": "dl-osaka-28-tokyo",
    "しんどい": "dl-osaka-28-dialect",
    "気をつけて": "dl-osaka-29-tokyo",
    "きいつけて": "dl-osaka-29-dialect",
    "ありえません": "dl-osaka-30-tokyo",
    "ありえへん": "dl-osaka-30-dialect",
    "ほんに": "dl-kyoto-06-dialect",
    "とても大きい": "dl-kyoto-07-tokyo",
    "えらい大きい": "dl-kyoto-07-dialect",
    "あきまへん": "dl-kyoto-08-dialect",
    "しません": "dl-kyoto-09-tokyo",
    "しまへん": "dl-kyoto-09-dialect",
    "ほんなら": "dl-kyoto-10-dialect",
    "いらっしゃい": "dl-kyoto-11-tokyo",
    "おいでやす": "dl-kyoto-11-dialect",
    "見てください": "dl-kyoto-12-tokyo",
    "見とくれやす": "dl-kyoto-12-dialect",
    "かんにんえ": "dl-kyoto-13-dialect",
    "今日は寒いですね": "dl-kyoto-14-tokyo",
    "今日は寒うおすな": "dl-kyoto-14-dialect",
    "犬がいます": "dl-kyoto-15-tokyo",
    "犬がおる": "dl-kyoto-15-dialect",
    "何をしていますか": "dl-hakata-06-tokyo",
    "なんしよーと?": "dl-hakata-06-dialect",
    "どこに行くんですか": "dl-hakata-07-tokyo",
    "どこ行くと?": "dl-hakata-07-dialect",
    "行くよ": "dl-hakata-08-tokyo",
    "行くばい": "dl-hakata-08-dialect",
    "ほんなこつ": "dl-hakata-09-dialect",
    "やけん": "dl-hakata-10-dialect",
    "見んしゃい": "dl-hakata-11-dialect",
    "この席は取っていますか": "dl-hakata-12-tokyo",
    "この席、とっとーと?": "dl-hakata-12-dialect",
    "うるさい": "dl-hakata-13-tokyo",
    "せからしか": "dl-hakata-13-dialect",
    "ばり": "dl-hakata-14-dialect",
    "好きですよ": "dl-hakata-15-tokyo",
    "すいとーよ": "dl-hakata-15-dialect",
    "おはようさん": "dl-osaka-31-dialect",
    "おまけしますね": "dl-osaka-32-tokyo",
    "おまけしとくわ": "dl-osaka-32-dialect",
    "どういうことですか": "dl-osaka-33-tokyo",
    "なんでやねん": "dl-osaka-33-dialect",
    "たくさん": "dl-osaka-34-tokyo",
    "ようけ": "dl-osaka-34-dialect",
    "仕方ないですね": "dl-osaka-35-tokyo",
    "しゃあないな": "dl-osaka-35-dialect",
    "できません": "dl-osaka-36-tokyo",
    "でけへん": "dl-osaka-36-dialect",
    "本当ですか": "dl-osaka-37-tokyo",
    "ほんまかいな": "dl-osaka-37-dialect",
    "少し安くしてください": "dl-osaka-38-tokyo",
    "まけといて": "dl-osaka-38-dialect",
    "ものもらい": "dl-osaka-39-tokyo",
    "めばちこ": "dl-osaka-39-dialect",
    "そうですが": "dl-osaka-40-tokyo",
    "せやけど": "dl-osaka-40-dialect",
    "意地悪": "dl-kyoto-16-tokyo",
    "いけず": "dl-kyoto-16-dialect",
    "上品": "dl-kyoto-17-tokyo",
    "はんなり": "dl-kyoto-17-dialect",
    "いいですね": "dl-kyoto-18-tokyo",
    "よろしおすな": "dl-kyoto-18-dialect",
    "頑張ってください": "dl-kyoto-19-tokyo",
    "おきばりやす": "dl-kyoto-19-dialect",
    "うまく": "dl-kyoto-20-tokyo",
    "あんじょう": "dl-kyoto-20-dialect",
    "放っておいてください": "dl-kyoto-21-tokyo",
    "ほっといて": "dl-kyoto-21-dialect",
    "そろそろ失礼しませんか": "dl-kyoto-22-tokyo",
    "ぶぶ漬けでもどうどす": "dl-kyoto-22-dialect",
    "待ってください": "dl-kyoto-23-tokyo",
    "待っとくれやす": "dl-kyoto-23-dialect",
    "よく分かりません": "dl-kyoto-24-tokyo",
    "なんやしらん": "dl-kyoto-24-dialect",
    "今日はいい天気ですね": "dl-kyoto-25-tokyo",
    "今日はええ天気どすえ": "dl-kyoto-25-dialect",
    "よく来てくれましたね": "dl-hakata-16-tokyo",
    "よく来んしゃったね": "dl-hakata-16-dialect",
    "取っておきますから": "dl-hakata-17-tokyo",
    "とっとくけん": "dl-hakata-17-dialect",
    "きんしゃい": "dl-hakata-18-dialect",
    "しゃあしか": "dl-hakata-19-dialect",
    "びっくりしました": "dl-hakata-20-tokyo",
    "たまがった": "dl-hakata-20-dialect",
    "とても寒い": "dl-hokkaido-06-tokyo",
    "しばれる": "dl-hokkaido-06-dialect",
    "冷たい": "dl-hokkaido-07-tokyo",
    "しゃっこい": "dl-hokkaido-07-dialect",
    "快適": "dl-hokkaido-08-tokyo",
    "あずましい": "dl-hokkaido-08-dialect",
    "台無し": "dl-hokkaido-09-tokyo",
    "わや": "dl-hokkaido-09-dialect",
    "ばかみたい": "dl-hokkaido-10-tokyo",
    "はんかくさい": "dl-hokkaido-10-dialect",
    "触る": "dl-hokkaido-11-tokyo",
    "ちょす": "dl-hokkaido-11-dialect",
    "交換する": "dl-hokkaido-12-tokyo",
    "ばくる": "dl-hokkaido-12-dialect",
    "水に浸す": "dl-hokkaido-13-tokyo",
    "うるかす": "dl-hokkaido-13-dialect",
    "ごみを捨てる": "dl-hokkaido-14-tokyo",
    "ごみをなげる": "dl-hokkaido-14-dialect",
    "～でしょう": "dl-hokkaido-15-tokyo",
    "～だべ": "dl-hokkaido-15-dialect",
    "おなかがいっぱいです": "dl-osaka-41-tokyo",
    "お腹いっぱいやわ": "dl-osaka-41-dialect",
    "何が食べたいですか": "dl-osaka-42-tokyo",
    "何食べたい？": "dl-osaka-42-dialect",
    "今度ご飯に行きませんか": "dl-osaka-43-tokyo",
    "今度ご飯行こか": "dl-osaka-43-dialect",
    "それはとてもいいですね": "dl-osaka-44-tokyo",
    "それ、めっちゃええやん": "dl-osaka-44-dialect",
    "ちょっと待ってな": "dl-osaka-45-dialect",
    "ほんまにありがとう": "dl-osaka-46-dialect",
    "だから言ったでしょう": "dl-osaka-47-tokyo",
    "せやから言うたやん": "dl-osaka-47-dialect",
    "今日はとても暑いですね": "dl-osaka-48-tokyo",
    "今日めっちゃ暑いな": "dl-osaka-48-dialect",
    "どこかへ行きましょうか": "dl-osaka-49-tokyo",
    "どっか行こか": "dl-osaka-49-dialect",
    "また来てくださいね": "dl-osaka-50-tokyo",
    "また来てな": "dl-osaka-50-dialect",
    "お帰りやす": "dl-kyoto-26-dialect",
    "お食事はいかがですか": "dl-kyoto-27-tokyo",
    "お食事どうどす？": "dl-kyoto-27-dialect",
    "そうどすなあ": "dl-kyoto-28-dialect",
    "おいしかったです": "dl-kyoto-29-tokyo",
    "おいしおした": "dl-kyoto-29-dialect",
    "また来てください": "dl-kyoto-30-tokyo",
    "また来ておくれやす": "dl-kyoto-30-dialect",
    "それはいいですね": "dl-kyoto-31-tokyo",
    "それ、ええどすね": "dl-kyoto-31-dialect",
    "ちょっと考えさせてください": "dl-kyoto-32-tokyo",
    "ちょっと考えさせとくれやす": "dl-kyoto-32-dialect",
    "だいぶ待たれましたね": "dl-kyoto-33-tokyo",
    "だいぶ待たはったな": "dl-kyoto-33-dialect",
    "忘れ物ですよ": "dl-kyoto-34-tokyo",
    "忘れ物どすえ": "dl-kyoto-34-dialect",
    "お茶でも飲んでいきますか": "dl-kyoto-35-tokyo",
    "お茶でも飲んでいきはる？": "dl-kyoto-35-dialect",
    "あなたは元気ですね": "dl-hakata-21-tokyo",
    "あんた、元気しとるね": "dl-hakata-21-dialect",
    "今日はよか天気やねえ": "dl-hakata-22-dialect",
    "早く来てくださいね": "dl-hakata-23-tokyo",
    "早う来てね": "dl-hakata-23-dialect",
    "こんなものは初めて見ました": "dl-hakata-24-tokyo",
    "こげんもんは初めて見た": "dl-hakata-24-dialect",
    "それは何をしますか": "dl-hakata-25-tokyo",
    "それ、何ばすると？": "dl-hakata-25-dialect",
    "明日は休みですよ": "dl-hakata-26-tokyo",
    "明日は休みばい": "dl-hakata-26-dialect",
    "そんなに偏ったらだめですよ": "dl-hakata-27-tokyo",
    "そげん傾いたらあかんばい": "dl-hakata-27-dialect",
    "まあ、いいではないですか": "dl-hakata-28-tokyo",
    "まあ、よかやないか": "dl-hakata-28-dialect",
    "今行くから、ちょっと待っていてください": "dl-hakata-29-tokyo",
    "今行くけん、ちょっと待っちょって": "dl-hakata-29-dialect",
    "そろそろ帰らなければなりません": "dl-hakata-30-tokyo",
    "そろそろ帰らんといかん": "dl-hakata-30-dialect",
    "ちょっと待ってくれますか": "dl-hokkaido-16-tokyo",
    "ちょっと待ってくれるべさ": "dl-hokkaido-16-dialect",
    "それ、取ってください": "dl-hokkaido-17-tokyo",
    "それ、取ってけれ": "dl-hokkaido-17-dialect",
    "早く行かないと遅れますよ": "dl-hokkaido-18-tokyo",
    "早く行かねえと遅れるべ": "dl-hokkaido-18-dialect",
    "この作業は面倒くさいですね": "dl-hokkaido-19-tokyo",
    "この作業、ばんけないなあ": "dl-hokkaido-19-dialect",
    "今日は疲れたから早く寝ます": "dl-hokkaido-20-tokyo",
    "今日はこわいから早く寝るべ": "dl-hokkaido-20-dialect",
    "その服は窮屈でしょう": "dl-hokkaido-21-tokyo",
    "その服、いずいべ": "dl-hokkaido-21-dialect",
    "今日は大変な仕事でした": "dl-hokkaido-22-tokyo",
    "今日はゆるくない仕事だった": "dl-hokkaido-22-dialect",
    "これを考えておきます": "dl-hokkaido-23-tokyo",
    "これ、かんがえとくべ": "dl-hokkaido-23-dialect",
    "ちゃんとやっておいて": "dl-hokkaido-24-tokyo",
    "ちゃんとやってちょ": "dl-hokkaido-24-dialect",
    "自転車に乗って学校へ行きます": "dl-hokkaido-25-tokyo",
    "けったに乗って学校へ行く": "dl-hokkaido-25-dialect",
    "どこに行っているの": "dl-nagoya-06-tokyo",
    "どこに行っとるの？": "dl-nagoya-06-dialect",
    "それは取っておいてください": "dl-nagoya-07-tokyo",
    "それ、とっときゃあね": "dl-nagoya-07-dialect",
    "さっさとやらなければ": "dl-nagoya-08-tokyo",
    "しゃんしゃんやらなかん": "dl-nagoya-08-dialect",
    "それはとてもおいしい": "dl-nagoya-09-tokyo",
    "それ、ちょーうまい": "dl-nagoya-09-dialect",
    "明日は晴れるでしょう": "dl-nagoya-10-tokyo",
    "明日は晴れるだら？": "dl-nagoya-10-dialect",
    "明日は雨でしょう": "dl-hiroshima-06-tokyo",
    "明日は雨じゃろう": "dl-hiroshima-06-dialect",
    "そんなことはしないでください": "dl-hiroshima-07-tokyo",
    "そがなこと、せんといて": "dl-hiroshima-07-dialect",
    "ちゃんとしておいてくださいね": "dl-hiroshima-08-tokyo",
    "ちゃんとしときゃあね": "dl-hiroshima-08-dialect",
    "どこに行っていましたか": "dl-hiroshima-09-tokyo",
    "どこ行っとったん": "dl-hiroshima-09-dialect",
    "それはおいしいですよ": "dl-hiroshima-10-tokyo",
    "それ、おいしいんよ": "dl-hiroshima-10-dialect",
    "今日はとても寒いですね": "dl-osaka-51-tokyo",
    "今日はめっちゃ寒いなあ": "dl-osaka-51-dialect",
    "どこ行くねん？": "dl-osaka-52-dialect",
    "何をしているの": "dl-osaka-53-tokyo",
    "何してんの？": "dl-osaka-53-dialect",
    "これはとてもおいしいですね": "dl-osaka-54-tokyo",
    "めっちゃおいしいやん！": "dl-osaka-54-dialect",
    "構いませんよ": "dl-osaka-55-tokyo",
    "それ、かまへんで。": "dl-osaka-55-dialect",
    "早く行きましょう": "dl-osaka-56-tokyo",
    "早よ行こか。": "dl-osaka-56-dialect",
    "ちょっと待っていてください": "dl-osaka-57-tokyo",
    "ちょっと待っといて。": "dl-osaka-57-dialect",
    "伝えておいてください": "dl-osaka-58-tokyo",
    "伝えといて。": "dl-osaka-58-dialect",
    "やってみましょうか": "dl-osaka-59-tokyo",
    "やってみよか。": "dl-osaka-59-dialect",
    "とても言えません": "dl-osaka-60-tokyo",
    "よう言わんわ。": "dl-osaka-60-dialect",
    "困りましたね": "dl-osaka-61-tokyo",
    "かなわんなあ。": "dl-osaka-61-dialect",
    "大変なことになった": "dl-osaka-62-tokyo",
    "えらいことになった。": "dl-osaka-62-dialect",
    "それでは、さようなら": "dl-osaka-63-tokyo",
    "ほな、さいなら。": "dl-osaka-63-dialect",
    "だから気をつけてください": "dl-osaka-64-tokyo",
    "せやさかい、気をつけてな。": "dl-osaka-64-dialect",
    "先に行っておきます": "dl-osaka-65-tokyo",
    "行っとくわ。": "dl-osaka-65-dialect",
    "食べておいてね": "dl-osaka-66-tokyo",
    "食べといてや。": "dl-osaka-66-dialect",
    "それはどこで買ったんですか": "dl-osaka-67-tokyo",
    "それ、どこで買うたん？": "dl-osaka-67-dialect",
    "とてもいいお店を知っていますよ": "dl-osaka-68-tokyo",
    "めっちゃええ店知ってるで。": "dl-osaka-68-dialect",
    "一緒に行きませんか": "dl-osaka-69-tokyo",
    "一緒に行かへん？": "dl-osaka-69-dialect",
    "お茶でもしましょうか": "dl-osaka-70-tokyo",
    "お茶しよか。": "dl-osaka-70-dialect",
    "京都は本当にいい所ですね": "dl-kyoto-36-tokyo",
    "京都はほんにええ所どすえ": "dl-kyoto-36-dialect",
    "どちらへお出かけですか": "dl-kyoto-37-tokyo",
    "どちらへおいでやす？": "dl-kyoto-37-dialect",
    "お茶でもいかがですか": "dl-kyoto-38-tokyo",
    "お茶でもいかがどす？": "dl-kyoto-38-dialect",
    "これはおいしいですね": "dl-kyoto-39-tokyo",
    "これ、おいしおすえ": "dl-kyoto-39-dialect",
    "それでよろしいですか": "dl-kyoto-40-tokyo",
    "それでよろしおすか": "dl-kyoto-40-dialect",
    "たくさん降りましたね": "dl-kyoto-41-tokyo",
    "ようけ降りましたなあ": "dl-kyoto-41-dialect",
    "気をつけてお帰りください": "dl-kyoto-42-tokyo",
    "気をつけてお帰りやす": "dl-kyoto-42-dialect",
    "またおいでやす": "dl-kyoto-43-dialect",
    "ここは静かですね": "dl-kyoto-44-tokyo",
    "ここは静かどすね": "dl-kyoto-44-dialect",
    "何時に出かけますか": "dl-kyoto-45-tokyo",
    "何時にお出かけどす？": "dl-kyoto-45-dialect",
    "それはいいものですね": "dl-kyoto-46-tokyo",
    "それはええもんおすなあ": "dl-kyoto-46-dialect",
    "今日は人が多いですね": "dl-kyoto-47-tokyo",
    "今日は人が多いどすなあ": "dl-kyoto-47-dialect",
    "ほんにありがとうございます": "dl-kyoto-48-dialect",
    "傘を持っていきますか": "dl-kyoto-49-tokyo",
    "傘を持っていきはる？": "dl-kyoto-49-dialect",
    "明日は晴れですね": "dl-kyoto-50-tokyo",
    "明日は晴れどすえ": "dl-kyoto-50-dialect",
    "今日はばり暑かねえ": "dl-hakata-31-dialect",
    "どうしましょうか": "dl-hakata-32-tokyo",
    "どげんしよーと？": "dl-hakata-32-dialect",
    "このあたりにありましたか": "dl-hakata-33-tokyo",
    "こげんとこにあったと？": "dl-hakata-33-dialect",
    "たくさん待たせましたね": "dl-hakata-34-tokyo",
    "ようけ待たせたばい": "dl-hakata-34-dialect",
    "気をつけて帰ってください": "dl-hakata-35-tokyo",
    "気をつけて帰らんばい": "dl-hakata-35-dialect",
    "傘を持っていってください": "dl-hakata-36-tokyo",
    "傘を持っていきんしゃい": "dl-hakata-36-dialect",
    "ここで待っとってばい": "dl-hakata-37-dialect",
    "それ、よかねえ": "dl-hakata-38-dialect",
    "とてもおいしいです": "dl-hakata-39-tokyo",
    "ばりうまかばい": "dl-hakata-39-dialect",
    "もう帰りますね": "dl-hakata-40-tokyo",
    "もう帰るけんね": "dl-hakata-40-dialect",
    "今から行きますよ": "dl-hakata-41-tokyo",
    "今から行くとよ": "dl-hakata-41-dialect",
    "仕方ないので待ちます": "dl-hakata-42-tokyo",
    "しゃあしか、待つばい": "dl-hakata-42-dialect",
    "現金でお願いします": "dl-hakata-43-tokyo",
    "支払いは現金ばい": "dl-hakata-43-dialect",
    "博多はいい所ですね": "dl-hakata-44-tokyo",
    "博多ってよかとこやねえ": "dl-hakata-44-dialect",
    "また来んしゃい": "dl-hakata-45-dialect",
    "なまら寒いですね": "dl-hokkaido-26-tokyo",
    "なまら寒いべさ": "dl-hokkaido-26-dialect",
    "今日の雪は大変ですね": "dl-hokkaido-27-tokyo",
    "今日の雪、わやだねえ": "dl-hokkaido-27-dialect",
    "うっかり押してしまいました": "dl-hokkaido-28-tokyo",
    "そこ、ちょっと押ささったわ": "dl-hokkaido-28-dialect",
    "このスープは冷たくておいしいです": "dl-hokkaido-29-tokyo",
    "このスープ、しゃっこくてうまいべ": "dl-hokkaido-29-dialect",
    "この部屋はとても居心地がいいですね": "dl-hokkaido-30-tokyo",
    "あずましい部屋だねえ": "dl-hokkaido-30-dialect",
    "それでは、また明日": "dl-hokkaido-31-tokyo",
    "したっけ、また明日ね": "dl-hokkaido-31-dialect",
    "急がないで、ゆっくりでいいですよ": "dl-hokkaido-32-tokyo",
    "そんなに急がないで、ゆっくりでいいべさ": "dl-hokkaido-32-dialect",
    "ここに鞄を置いてください": "dl-hokkaido-33-tokyo",
    "ここに鞄を置いてちょ": "dl-hokkaido-33-dialect",
    "それはとてもかわいいですね": "dl-hokkaido-34-tokyo",
    "それ、めんこいねえ": "dl-hokkaido-34-dialect",
    "また雪が降るみたいですね": "dl-hokkaido-35-tokyo",
    "また雪が降るんだべさ": "dl-hokkaido-35-dialect",
    "これはとてもおいしいですよ": "dl-nagoya-11-tokyo",
    "これ、でら美味しいがや": "dl-nagoya-11-dialect",
    "今日はでら寒いだら？": "dl-nagoya-12-dialect",
    "それは大変ですね": "dl-nagoya-13-tokyo",
    "そりゃあ、えらいこった": "dl-nagoya-13-dialect",
    "名古屋はとても大きな都市ですね": "dl-nagoya-14-tokyo",
    "名古屋はえらい都会だがね": "dl-nagoya-14-dialect",
    "これを少し持っていてください": "dl-nagoya-15-tokyo",
    "これ、ちょっととっといてね": "dl-nagoya-15-dialect",
    "どちらがいいですか": "dl-nagoya-16-tokyo",
    "どっちがええだら？": "dl-nagoya-16-dialect",
    "そうですね、そうです": "dl-nagoya-17-tokyo",
    "んだわ、そうだわ": "dl-nagoya-17-dialect",
    "早くしないと遅れますよ": "dl-nagoya-18-tokyo",
    "早うせんと、遅れるがね": "dl-nagoya-18-dialect",
    "それはどうしましたか": "dl-nagoya-19-tokyo",
    "それ、どないしただら？": "dl-nagoya-19-dialect",
    "とてもおいしいものを食べたいです": "dl-nagoya-20-tokyo",
    "でらおいしいもん食べたい": "dl-nagoya-20-dialect",
    "今日はとても寒いですから、気をつけて": "dl-hiroshima-11-tokyo",
    "今日はぶち寒いじゃけえ": "dl-hiroshima-11-dialect",
    "それは面倒なので、また今度にしましょう": "dl-hiroshima-12-tokyo",
    "それ、たいぎいじゃけえ、また今度ね": "dl-hiroshima-12-dialect",
    "広島はとてもいい所ですからね": "dl-hiroshima-13-tokyo",
    "広島はぶちええとこじゃけん": "dl-hiroshima-13-dialect",
    "ちゃんとしていてください": "dl-hiroshima-14-tokyo",
    "ちゃんとしときんさい": "dl-hiroshima-14-dialect",
    "明日は晴れるじゃろう": "dl-hiroshima-15-dialect",
    "気をつけて帰りんさい": "dl-hiroshima-16-dialect",
    "今から行くので、待っていてください": "dl-hiroshima-17-tokyo",
    "今から行くけえ、待っとって": "dl-hiroshima-17-dialect",
    "それはとてもおいしいですよ": "dl-hiroshima-18-tokyo",
    "それ、ぶちうまいんよ": "dl-hiroshima-18-dialect",
    "そんなことをしないでください": "dl-hiroshima-19-tokyo",
    "そんなことせんといてよ": "dl-hiroshima-19-dialect",
    "私の名前を知っていますか": "dl-hiroshima-20-tokyo",
    "わしの名前、知っとるん？": "dl-hiroshima-20-dialect",
    "なんとかなりますよ": "dl-okinawa-06-tokyo",
    "なんくるないさ": "dl-okinawa-06-dialect",
    "はい、私です": "dl-okinawa-07-tokyo",
    "はい、わんやいびーん": "dl-okinawa-07-dialect",
    "うり、まーさんねー": "dl-okinawa-08-dialect",
    "美しい海に行きましょう": "dl-okinawa-09-tokyo",
    "ちゅら海さ行くどー": "dl-okinawa-09-dialect",
    "にふぇーでーびる": "dl-okinawa-10-dialect",
    "明日も晴れるでしょう": "dl-tohoku-06-tokyo",
    "明日も晴れるんだべ": "dl-tohoku-06-dialect",
    "一緒に行きましょうか": "dl-tohoku-07-tokyo",
    "一緒にいぐべ？": "dl-tohoku-07-dialect",
    "ご飯を食べましたか": "dl-tohoku-08-tokyo",
    "ご飯食べたべ？": "dl-tohoku-08-dialect",
    "ちゃんとしなさいよ": "dl-tohoku-09-tokyo",
    "ちゃんとしろっちゃ": "dl-tohoku-09-dialect",
    "また来ますね": "dl-tohoku-10-tokyo",
    "また来るべさ": "dl-tohoku-10-dialect",
    "宿題をしなければいけません": "dl-osaka-71-tokyo",
    "宿題せなあかん": "dl-osaka-71-dialect",
    "ちょっと手伝ってくれませんか": "dl-osaka-72-tokyo",
    "ちょっと手伝ってくれへん？": "dl-osaka-72-dialect",
    "了解しました": "dl-osaka-73-tokyo",
    "がってん！": "dl-osaka-73-dialect",
    "そんなに怒らないでください": "dl-osaka-74-tokyo",
    "そんな怒らんといて": "dl-osaka-74-dialect",
    "どうしてそんなことをするんですか": "dl-osaka-75-tokyo",
    "なんでそんなことすんねん": "dl-osaka-75-dialect",
    "すんまへん": "dl-kyoto-51-dialect",
    "そろそろ行きましょうか": "dl-kyoto-52-tokyo",
    "そろそろ行きまひょか": "dl-kyoto-52-dialect",
    "そんなことをしてはいけません": "dl-kyoto-53-tokyo",
    "そんなことしたらいけまへん": "dl-kyoto-53-dialect",
    "うまくやっておいてください": "dl-kyoto-54-tokyo",
    "あんじょうやっといて": "dl-kyoto-54-dialect",
    "よろしゅうお願いします": "dl-kyoto-55-dialect",
    "おもしろいですね": "dl-hakata-46-tokyo",
    "おもしかねえ": "dl-hakata-46-dialect",
    "とてもうれしいです": "dl-hakata-47-tokyo",
    "ばりうれしか": "dl-hakata-47-dialect",
    "おいしいですか": "dl-hakata-48-tokyo",
    "うまかと？": "dl-hakata-48-dialect",
    "たくさん食べてください": "dl-hakata-49-tokyo",
    "ようけ食べんしゃい": "dl-hakata-49-dialect",
    "かわいいですね": "dl-hakata-50-tokyo",
    "かわいかねえ": "dl-hakata-50-dialect",
    "ここに片付けておいてください": "dl-hokkaido-36-tokyo",
    "ここになおしといて": "dl-hokkaido-36-dialect",
    "もう一度言ってください": "dl-hokkaido-37-tokyo",
    "もう一回言ってくんろ": "dl-hokkaido-37-dialect",
    "明日来るでしょう": "dl-hokkaido-38-tokyo",
    "明日来るっしょ？": "dl-hokkaido-38-dialect",
    "とても眠いです": "dl-hokkaido-39-tokyo",
    "なまら眠い": "dl-hokkaido-39-dialect",
    "何してるべ？": "dl-hokkaido-40-dialect",
    "座ってください": "dl-nagoya-21-tokyo",
    "座ってちょ": "dl-nagoya-21-dialect",
    "とても疲れました": "dl-nagoya-22-tokyo",
    "でら疲れた": "dl-nagoya-22-dialect",
    "真ん中にあります": "dl-nagoya-23-tokyo",
    "どまんなかにある": "dl-nagoya-23-dialect",
    "ぜひ来てください": "dl-nagoya-24-tokyo",
    "ぜひおいでん": "dl-nagoya-24-dialect",
    "でかんわ": "dl-nagoya-25-dialect",
    "早く行かなければいけません": "dl-hiroshima-21-tokyo",
    "早う行かんといけん": "dl-hiroshima-21-dialect",
    "見んさい": "dl-hiroshima-22-dialect",
    "忘れてしまいました": "dl-hiroshima-23-tokyo",
    "忘れてもうた": "dl-hiroshima-23-dialect",
    "それでは、また": "dl-hiroshima-24-tokyo",
    "ほいじゃあね": "dl-hiroshima-24-dialect",
    "すごく嬉しいです": "dl-hiroshima-25-tokyo",
    "ぶち嬉しい": "dl-hiroshima-25-dialect",
    "わっさいびーん": "dl-okinawa-11-dialect",
    "うきみそーちー": "dl-okinawa-12-dialect",
    "くわっちーさびら": "dl-okinawa-13-dialect",
    "でーじまーさん": "dl-okinawa-14-dialect",
    "がんばってください": "dl-okinawa-15-tokyo",
    "ちばりよー": "dl-okinawa-15-dialect",
    "ちょっと待ってけろ": "dl-tohoku-11-dialect",
    "ごめんね": "dl-tohoku-12-tokyo",
    "めんご": "dl-tohoku-12-dialect",
    "教えてください": "dl-tohoku-13-tokyo",
    "教えてけろ": "dl-tohoku-13-dialect",
    "元気ですか": "dl-tohoku-14-tokyo",
    "元気だべか？": "dl-tohoku-14-dialect",
    "違うっちゃ": "dl-tohoku-15-dialect",
    "失敗してしまった": "dl-osaka-76-tokyo",
    "しもた": "dl-osaka-76-dialect",
    "いる？": "dl-osaka-77-tokyo",
    "おる？": "dl-osaka-77-dialect",
    "せやさかい": "dl-osaka-78-dialect",
    "大変だ": "dl-osaka-79-tokyo",
    "えらいこっちゃ": "dl-osaka-79-dialect",
    "何なんだ": "dl-osaka-80-tokyo",
    "なんやねん": "dl-osaka-80-dialect",
    "つまらない": "dl-osaka-81-tokyo",
    "しょうもない": "dl-osaka-81-dialect",
    "構わない": "dl-osaka-82-tokyo",
    "かめへん": "dl-osaka-82-dialect",
    "せっかちな人": "dl-osaka-83-tokyo",
    "いらち": "dl-osaka-83-dialect",
    "美人": "dl-osaka-84-tokyo",
    "べっぴんさん": "dl-osaka-84-dialect",
    "たたく": "dl-osaka-85-tokyo",
    "しばく": "dl-osaka-85-dialect",
    "ぶつ": "dl-osaka-86-tokyo",
    "どつく": "dl-osaka-86-dialect",
    "ぎょうさん": "dl-osaka-87-dialect",
    "寒い": "dl-osaka-88-tokyo",
    "さぶい": "dl-osaka-88-dialect",
    "ふざける": "dl-osaka-89-tokyo",
    "ほたえる": "dl-osaka-89-dialect",
    "捨てる": "dl-osaka-90-tokyo",
    "ほかす": "dl-osaka-90-dialect",
    "お調子者": "dl-osaka-91-tokyo",
    "いちびり": "dl-osaka-91-dialect",
    "早く": "dl-osaka-92-tokyo",
    "はよ": "dl-osaka-92-dialect",
    "ひどい": "dl-osaka-93-tokyo",
    "えぐい": "dl-osaka-93-dialect",
    "かなわない": "dl-osaka-94-tokyo",
    "かなわん": "dl-osaka-94-dialect",
    "けちな": "dl-osaka-95-tokyo",
    "せこい": "dl-osaka-95-dialect",
    "分からないけど": "dl-osaka-96-tokyo",
    "知らんけど": "dl-osaka-96-dialect",
    "そうだよね": "dl-osaka-97-tokyo",
    "せやろ？": "dl-osaka-97-dialect",
    "できない": "dl-osaka-98-tokyo",
    "ようせん": "dl-osaka-98-dialect",
    "ごっつ": "dl-osaka-99-dialect",
    "やってられない": "dl-osaka-100-tokyo",
    "やってられへん": "dl-osaka-100-dialect",
    "だ": "dl-kyoto-56-tokyo",
    "どす": "dl-kyoto-56-dialect",
    "ですね": "dl-kyoto-57-tokyo",
    "どすえ": "dl-kyoto-57-dialect",
    "です": "dl-kyoto-58-tokyo",
    "おす": "dl-kyoto-58-dialect",
    "おはよう": "dl-kyoto-59-tokyo",
    "おはようおす": "dl-kyoto-59-dialect",
    "おやすみ": "dl-kyoto-60-tokyo",
    "おやすみやす": "dl-kyoto-60-dialect",
    "お疲れさま": "dl-kyoto-61-tokyo",
    "おつかれさまどす": "dl-kyoto-61-dialect",
    "よし": "dl-kyoto-62-tokyo",
    "よろしゅう": "dl-kyoto-62-dialect",
    "疲れた": "dl-kyoto-63-tokyo",
    "しんどおす": "dl-kyoto-63-dialect",
    "どうして": "dl-kyoto-64-tokyo",
    "なんでえ": "dl-kyoto-64-dialect",
    "何ですか": "dl-kyoto-65-tokyo",
    "なにどす？": "dl-kyoto-65-dialect",
    "どないどす？": "dl-kyoto-66-dialect",
    "お茶": "dl-kyoto-67-tokyo",
    "おぶ": "dl-kyoto-67-dialect",
    "ほっこり": "dl-kyoto-68-tokyo",
    "構いません": "dl-kyoto-69-tokyo",
    "かましまへん": "dl-kyoto-69-dialect",
    "いけません": "dl-kyoto-70-tokyo",
    "いけまへん": "dl-kyoto-70-dialect",
    "変な": "dl-kyoto-71-tokyo",
    "けったいな": "dl-kyoto-71-dialect",
    "買って": "dl-kyoto-72-tokyo",
    "こうて": "dl-kyoto-72-dialect",
    "いない": "dl-kyoto-73-tokyo",
    "おへん": "dl-kyoto-73-dialect",
    "お願いします": "dl-kyoto-74-tokyo",
    "お願いどす": "dl-kyoto-74-dialect",
    "ありがとうどす": "dl-kyoto-75-dialect",
    "難しい": "dl-kyoto-76-tokyo",
    "むつかしい": "dl-kyoto-76-dialect",
    "あなた": "dl-kyoto-77-tokyo",
    "自分": "dl-kyoto-77-dialect",
    "お越しください": "dl-kyoto-78-tokyo",
    "おこしなはれ": "dl-kyoto-78-dialect",
    "こちらへおいで": "dl-kyoto-79-tokyo",
    "こっちおいでやす": "dl-kyoto-79-dialect",
    "美味しい": "dl-kyoto-80-tokyo",
    "おいしおす": "dl-kyoto-80-dialect",
    "がばい": "dl-hakata-51-dialect",
    "超": "dl-hakata-52-tokyo",
    "ちかっぱ": "dl-hakata-52-dialect",
    "くだらない": "dl-hakata-53-tokyo",
    "しょーもなか": "dl-hakata-53-dialect",
    "そらそーたい": "dl-hakata-54-dialect",
    "どうしたと？": "dl-hakata-55-tokyo",
    "どげんなったと？": "dl-hakata-55-dialect",
    "どうしよう": "dl-hakata-56-tokyo",
    "どうしょーと？": "dl-hakata-56-dialect",
    "うろたえる": "dl-hakata-57-tokyo",
    "まこつ": "dl-hakata-57-dialect",
    "いいよいいよ": "dl-hakata-58-tokyo",
    "よかよか": "dl-hakata-58-dialect",
    "おいでんしゃい": "dl-hakata-59-dialect",
    "行ってください": "dl-hakata-60-tokyo",
    "いっちょって": "dl-hakata-60-dialect",
    "とてもきれいだ": "dl-hakata-61-tokyo",
    "ばりきれいか": "dl-hakata-61-dialect",
    "流行を追う人": "dl-hakata-62-tokyo",
    "わさもん": "dl-hakata-62-dialect",
    "片付ける": "dl-hakata-63-tokyo",
    "なおす": "dl-hakata-63-dialect",
    "怪我をする": "dl-hakata-64-tokyo",
    "こわす": "dl-hakata-64-dialect",
    "暖かい": "dl-hakata-65-tokyo",
    "ぬくい": "dl-hakata-65-dialect",
    "怖い": "dl-hakata-66-tokyo",
    "おとろしい": "dl-hakata-66-dialect",
    "しゃーしい": "dl-hakata-67-dialect",
    "しこい": "dl-hakata-68-dialect",
    "早くしないと": "dl-hakata-69-tokyo",
    "はよせんと": "dl-hakata-69-dialect",
    "とても面白い": "dl-hakata-70-tokyo",
    "ばりおもしろか": "dl-hakata-70-dialect",
    "早く帰りなさい": "dl-hakata-71-tokyo",
    "はよ帰んしゃい": "dl-hakata-71-dialect",
    "ゆっくりしていって": "dl-hakata-72-tokyo",
    "ゆっくりしていきんしゃい": "dl-hakata-72-dialect",
    "しっかりしなさい": "dl-hakata-73-tokyo",
    "しゃきっとせんね": "dl-hakata-73-dialect",
    "すごくかわいい": "dl-hakata-74-tokyo",
    "ばりかわいか": "dl-hakata-74-dialect",
    "これ、どうぞ": "dl-hakata-75-tokyo",
    "こりゃ、よかたい": "dl-hakata-75-dialect",
    "違和感がある": "dl-hokkaido-41-tokyo",
    "いずい": "dl-hokkaido-41-dialect",
    "小さい": "dl-hokkaido-42-tokyo",
    "こまい": "dl-hokkaido-42-dialect",
    "くっつく": "dl-hokkaido-43-tokyo",
    "ねっぱる": "dl-hokkaido-43-dialect",
    "つらい": "dl-hokkaido-44-tokyo",
    "ゆるくない": "dl-hokkaido-44-dialect",
    "こわい": "dl-hokkaido-45-dialect",
    "こんばんは": "dl-hokkaido-46-tokyo",
    "おばんです": "dl-hokkaido-46-dialect",
    "北海道出身": "dl-hokkaido-47-tokyo",
    "どさんこ": "dl-hokkaido-47-dialect",
    "でっかい": "dl-hokkaido-48-dialect",
    "行こう": "dl-hokkaido-49-tokyo",
    "行くべさ": "dl-hokkaido-49-dialect",
    "いいべさ": "dl-hokkaido-50-dialect",
    "待ってくれろ": "dl-hokkaido-51-dialect",
    "ご飯食べた？": "dl-hokkaido-52-tokyo",
    "めし食ったか？": "dl-hokkaido-52-dialect",
    "すごくおいしい": "dl-hokkaido-53-tokyo",
    "なまらうまい": "dl-hokkaido-53-dialect",
    "来るでしょう？": "dl-hokkaido-54-tokyo",
    "来るっしょ？": "dl-hokkaido-54-dialect",
    "何してるの？": "dl-hokkaido-55-tokyo",
    "なにすっと？": "dl-hokkaido-55-dialect",
    "これ持ってって": "dl-hokkaido-56-tokyo",
    "持ってけれ": "dl-hokkaido-56-dialect",
    "そろそろ帰ろう": "dl-hokkaido-57-tokyo",
    "そろそろ帰るべ": "dl-hokkaido-57-dialect",
    "雪かきをしないと": "dl-hokkaido-58-tokyo",
    "雪かきせんと": "dl-hokkaido-58-dialect",
    "それじゃあまた": "dl-hokkaido-59-tokyo",
    "したっけね": "dl-hokkaido-59-dialect",
    "ありがとね": "dl-hokkaido-60-dialect",
    "すごく面白い": "dl-hokkaido-61-tokyo",
    "なまらおもしろい": "dl-hokkaido-61-dialect",
    "また来るね": "dl-hokkaido-62-tokyo",
    "また来るべ": "dl-hokkaido-62-dialect",
    "行く": "dl-hokkaido-63-tokyo",
    "行ぐ": "dl-hokkaido-63-dialect",
    "頑張る": "dl-hokkaido-64-tokyo",
    "けっぱる": "dl-hokkaido-64-dialect",
    "あどけない": "dl-hokkaido-65-tokyo",
    "おぼこい": "dl-hokkaido-65-dialect",
    "自転車": "dl-nagoya-26-tokyo",
    "けった": "dl-nagoya-26-dialect",
    "もったいない": "dl-nagoya-27-tokyo",
    "もったない": "dl-nagoya-27-dialect",
    "でら": "dl-nagoya-28-dialect",
    "どえりゃあ": "dl-nagoya-29-dialect",
    "だよね": "dl-nagoya-30-tokyo",
    "なも": "dl-nagoya-30-dialect",
    "しなければ": "dl-nagoya-31-tokyo",
    "せなかん": "dl-nagoya-31-dialect",
    "してください": "dl-nagoya-32-tokyo",
    "してちょ": "dl-nagoya-32-dialect",
    "だもんで": "dl-nagoya-33-dialect",
    "最下位": "dl-nagoya-34-tokyo",
    "どべ": "dl-nagoya-34-dialect",
    "エビフライ": "dl-nagoya-35-tokyo",
    "えびふりゃあ": "dl-nagoya-35-dialect",
    "だでよ": "dl-nagoya-36-dialect",
    "みゃー": "dl-nagoya-37-dialect",
    "昨日": "dl-nagoya-38-tokyo",
    "きんのう": "dl-nagoya-38-dialect",
    "おまはん": "dl-nagoya-39-dialect",
    "だめ": "dl-nagoya-40-tokyo",
    "だちかん": "dl-nagoya-40-dialect",
    "いいじゃないか": "dl-nagoya-41-tokyo",
    "ええじゃないか": "dl-nagoya-41-dialect",
    "またおいでん": "dl-nagoya-42-dialect",
    "じゃあね": "dl-nagoya-43-tokyo",
    "ほんじゃーね": "dl-nagoya-43-dialect",
    "すごくいい": "dl-nagoya-44-tokyo",
    "でらええ": "dl-nagoya-44-dialect",
    "お茶でもどう？": "dl-nagoya-45-tokyo",
    "お茶しょまいか": "dl-nagoya-45-dialect",
    "ご飯食べようか": "dl-nagoya-46-tokyo",
    "ごはん食べよまいか": "dl-nagoya-46-dialect",
    "ちょっと待ってちょ": "dl-nagoya-47-dialect",
    "早く行かないと": "dl-nagoya-48-tokyo",
    "はよ行かなかん": "dl-nagoya-48-dialect",
    "すごく寒いね": "dl-nagoya-49-tokyo",
    "どえりゃあ寒いね": "dl-nagoya-49-dialect",
    "もういいよね": "dl-nagoya-50-tokyo",
    "もうええがね": "dl-nagoya-50-dialect",
    "いらう": "dl-hiroshima-26-dialect",
    "しんさい": "dl-hiroshima-27-dialect",
    "んまい": "dl-hiroshima-28-dialect",
    "ぼっけえ": "dl-hiroshima-29-dialect",
    "ごめんけえ": "dl-hiroshima-31-dialect",
    "何しよるん？": "dl-hiroshima-32-dialect",
    "おるん？": "dl-hiroshima-33-dialect",
    "食べてください": "dl-hiroshima-34-tokyo",
    "食べんさい": "dl-hiroshima-34-dialect",
    "来んさい": "dl-hiroshima-35-dialect",
    "早くしなさい": "dl-hiroshima-36-tokyo",
    "はよしんさい": "dl-hiroshima-36-dialect",
    "やめなさい": "dl-hiroshima-37-tokyo",
    "やめんさい": "dl-hiroshima-37-dialect",
    "私たち": "dl-hiroshima-38-tokyo",
    "わしら": "dl-hiroshima-38-dialect",
    "君": "dl-hiroshima-39-tokyo",
    "おんし": "dl-hiroshima-39-dialect",
    "たくさん食べてね": "dl-hiroshima-40-tokyo",
    "ようけ食べんさい": "dl-hiroshima-40-dialect",
    "よく来たね": "dl-hiroshima-41-tokyo",
    "よう来たね": "dl-hiroshima-41-dialect",
    "それはいいね": "dl-hiroshima-42-tokyo",
    "そりゃええのう": "dl-hiroshima-42-dialect",
    "いけん": "dl-hiroshima-43-dialect",
    "ふてくされる": "dl-hiroshima-44-tokyo",
    "はぶてる": "dl-hiroshima-44-dialect",
    "ほいで": "dl-hiroshima-45-dialect",
    "ほいでな": "dl-hiroshima-46-dialect",
    "そんな": "dl-hiroshima-47-tokyo",
    "そげえ": "dl-hiroshima-47-dialect",
    "こんなに": "dl-hiroshima-48-tokyo",
    "こげえ": "dl-hiroshima-48-dialect",
    "どう": "dl-hiroshima-49-tokyo",
    "どげえ": "dl-hiroshima-49-dialect",
    "何なの？": "dl-hiroshima-50-tokyo",
    "なんなん": "dl-hiroshima-50-dialect",
    "すーじさびら": "dl-okinawa-16-dialect",
    "ちゃーびらさい": "dl-okinawa-17-dialect",
    "ごちそうさまでした": "dl-okinawa-18-tokyo",
    "ぐぶりーさびたん": "dl-okinawa-18-dialect",
    "一度会えばみな兄弟": "dl-okinawa-19-tokyo",
    "いちゃりばちょーでー": "dl-okinawa-19-dialect",
    "助け合い": "dl-okinawa-20-tokyo",
    "ゆいまーる": "dl-okinawa-20-dialect",
    "心がこもっている": "dl-okinawa-21-tokyo",
    "ちむぐくる": "dl-okinawa-21-dialect",
    "大好きだよ": "dl-okinawa-22-tokyo",
    "かなさんどー": "dl-okinawa-22-dialect",
    "みなさん": "dl-okinawa-23-tokyo",
    "ぐすーよー": "dl-okinawa-23-dialect",
    "こんにちは": "dl-okinawa-24-tokyo",
    "ちゅーうがなびら": "dl-okinawa-24-dialect",
    "おばあちゃん": "dl-okinawa-25-tokyo",
    "おばぁ": "dl-okinawa-25-dialect",
    "子どもたち": "dl-okinawa-26-tokyo",
    "わらばー": "dl-okinawa-26-dialect",
    "海人": "dl-okinawa-27-tokyo",
    "うみんちゅ": "dl-okinawa-27-dialect",
    "沖縄出身の人": "dl-okinawa-28-tokyo",
    "うちなーんちゅ": "dl-okinawa-28-dialect",
    "島言葉": "dl-okinawa-29-tokyo",
    "しまくとぅば": "dl-okinawa-29-dialect",
    "命の薬": "dl-okinawa-30-tokyo",
    "ぬちぐすい": "dl-okinawa-30-dialect",
    "やー": "dl-okinawa-31-dialect",
    "美しい": "dl-okinawa-32-tokyo",
    "ちゅら": "dl-okinawa-32-dialect",
    "はいたい": "dl-okinawa-33-dialect",
    "でーじ": "dl-okinawa-34-dialect",
    "いっぺー": "dl-okinawa-35-dialect",
    "本土": "dl-okinawa-36-tokyo",
    "やまとぅ": "dl-okinawa-36-dialect",
    "女の子": "dl-okinawa-37-tokyo",
    "いなぐ": "dl-okinawa-37-dialect",
    "男の子": "dl-okinawa-38-tokyo",
    "いきが": "dl-okinawa-38-dialect",
    "私": "dl-okinawa-39-tokyo",
    "わん": "dl-okinawa-39-dialect",
    "また来てね": "dl-okinawa-40-tokyo",
    "またやーさい": "dl-okinawa-40-dialect",
    "どうしたの？": "dl-tohoku-16-tokyo",
    "なじょしたの？": "dl-tohoku-16-dialect",
    "おごしょ": "dl-tohoku-17-dialect",
    "お母さん": "dl-tohoku-18-tokyo",
    "かっちゃ": "dl-tohoku-18-dialect",
    "たんと": "dl-tohoku-19-dialect",
    "おめさん": "dl-tohoku-20-dialect",
    "おら": "dl-tohoku-21-dialect",
    "さすけね": "dl-tohoku-22-dialect",
    "おしゃべりする": "dl-tohoku-23-tokyo",
    "くっちゃべる": "dl-tohoku-23-dialect",
    "つめえ": "dl-tohoku-24-dialect",
    "ようこそ": "dl-tohoku-25-tokyo",
    "よぐ来た": "dl-tohoku-25-dialect",
    "大丈夫だよ": "dl-tohoku-26-tokyo",
    "だいじだ": "dl-tohoku-26-dialect",
    "くたびれる": "dl-tohoku-27-tokyo",
    "へばる": "dl-tohoku-27-dialect",
    "よいしょ": "dl-tohoku-28-tokyo",
    "どっこいしょ": "dl-tohoku-28-dialect",
    "まんず": "dl-tohoku-29-dialect",
    "おはようござんす": "dl-tohoku-30-dialect",
    "よろしく": "dl-tohoku-31-tokyo",
    "よろしぐ": "dl-tohoku-31-dialect",
    "んめえ": "dl-tohoku-32-dialect",
    "早く帰ろう": "dl-tohoku-33-tokyo",
    "早ぐ帰るべ": "dl-tohoku-33-dialect",
    "ゆっくりしてね": "dl-tohoku-34-tokyo",
    "ゆっくりしてげろ": "dl-tohoku-34-dialect",
    "食べてみて": "dl-tohoku-35-tokyo",
    "食べてみらいん": "dl-tohoku-35-dialect",
    "来てね": "dl-tohoku-36-tokyo",
    "来てけろ": "dl-tohoku-36-dialect",
    "行ってね": "dl-tohoku-37-tokyo",
    "行ってけろ": "dl-tohoku-37-dialect",
    "見てね": "dl-tohoku-38-tokyo",
    "見てけろ": "dl-tohoku-38-dialect",
    "いいべ": "dl-tohoku-39-dialect",
    "んだべ": "dl-tohoku-40-dialect",
    "ビール": "vc-food-06",
    "冷たいビール": "vc-food-06-ex",
    "パン": "vc-food-07",
    "パンを焼く": "vc-food-07-ex",
    "卵": "vc-food-08",
    "卵を割る": "vc-food-08-ex",
    "肉": "vc-food-09",
    "肉を焼く": "vc-food-09-ex",
    "魚": "vc-food-10",
    "魚を食べる": "vc-food-10-ex",
    "野菜": "vc-food-11",
    "野菜を切る": "vc-food-11-ex",
    "果物": "vc-food-12",
    "果物を買う": "vc-food-12-ex",
    "りんご": "vc-food-13",
    "りんごをむく": "vc-food-13-ex",
    "みかん": "vc-food-14",
    "みかんを食べる": "vc-food-14-ex",
    "牛乳": "vc-food-15",
    "牛乳を温める": "vc-food-15-ex",
    "塩": "vc-food-16",
    "塩を足す": "vc-food-16-ex",
    "砂糖": "vc-food-17",
    "砂糖を控える": "vc-food-17-ex",
    "醤油": "vc-food-18",
    "醤油をかける": "vc-food-18-ex",
    "スープ": "vc-food-19",
    "スープを飲む": "vc-food-19-ex",
    "味噌汁": "vc-food-20",
    "味噌汁を飲む": "vc-food-20-ex",
    "ラーメン": "vc-food-21",
    "ラーメンを頼む": "vc-food-21-ex",
    "寿司": "vc-food-22",
    "寿司を食べに行く": "vc-food-22-ex",
    "天ぷら": "vc-food-23",
    "天ぷらを揚げる": "vc-food-23-ex",
    "カレー": "vc-food-24",
    "カレーを煮込む": "vc-food-24-ex",
    "定食": "vc-food-25",
    "定食を頼む": "vc-food-25-ex",
    "お弁当": "vc-food-26",
    "お弁当を持っていく": "vc-food-26-ex",
    "お菓子": "vc-food-27",
    "お菓子を配る": "vc-food-27-ex",
    "ケーキ": "vc-food-28",
    "ケーキを焼く": "vc-food-28-ex",
    "アイスクリーム": "vc-food-29",
    "アイスクリームを選ぶ": "vc-food-29-ex",
    "メニュー": "vc-food-30",
    "メニューを見る": "vc-food-30-ex",
    "朝ご飯": "vc-food-31",
    "朝ご飯を食べる": "vc-food-31-ex",
    "昼ご飯": "vc-food-32",
    "昼ご飯を済ませる": "vc-food-32-ex",
    "晩ご飯": "vc-food-33",
    "晩ご飯を作る": "vc-food-33-ex",
    "箸": "vc-food-34",
    "箸で食べる": "vc-food-34-ex",
    "スプーン": "vc-food-35",
    "スプーンですくう": "vc-food-35-ex",
    "フォーク": "vc-food-36",
    "フォークを使う": "vc-food-36-ex",
    "コップ": "vc-food-37",
    "コップに注ぐ": "vc-food-37-ex",
    "皿": "vc-food-38",
    "皿を洗う": "vc-food-38-ex",
    "お腹": "vc-food-39",
    "お腹がすく": "vc-food-39-ex",
    "喉": "vc-food-40",
    "喉が渇く": "vc-food-40-ex",
    "席": "vc-food-41",
    "席に案内される": "vc-food-41-ex",
    "おすすめ": "vc-food-42",
    "おすすめを聞く": "vc-food-42-ex",
    "注文": "vc-food-43",
    "注文を取る": "vc-food-43-ex",
    "お会計": "vc-food-44",
    "お会計をお願いする": "vc-food-44-ex",
    "味": "vc-food-45",
    "味を見る": "vc-food-45-ex",
    "料理": "vc-food-46",
    "料理を作る": "vc-food-46-ex",
    "飲み物": "vc-food-47",
    "飲み物を選ぶ": "vc-food-47-ex",
    "食べ物": "vc-food-48",
    "食べ物を残す": "vc-food-48-ex",
    "おかわり": "vc-food-49",
    "おかわりをする": "vc-food-49-ex",
    "テイクアウト": "vc-food-50",
    "テイクアウトする": "vc-food-50-ex",
    "現金": "vc-shop-06",
    "現金で払う": "vc-shop-06-ex",
    "クレジットカード": "vc-shop-07",
    "カードを使う": "vc-shop-07-ex",
    "レシート": "vc-shop-08",
    "レシートをもらう": "vc-shop-08-ex",
    "袋": "vc-shop-09",
    "袋をもらう": "vc-shop-09-ex",
    "サイズ": "vc-shop-10",
    "サイズを確かめる": "vc-shop-10-ex",
    "色": "vc-shop-11",
    "色が好き": "vc-shop-11-ex",
    "黒": "vc-shop-12",
    "黒が好き": "vc-shop-12-ex",
    "白": "vc-shop-13",
    "白いシャツ": "vc-shop-13-ex",
    "赤": "vc-shop-14",
    "赤いかばん": "vc-shop-14-ex",
    "青": "vc-shop-15",
    "青い空": "vc-shop-15-ex",
    "試着": "vc-shop-16",
    "試着する": "vc-shop-16-ex",
    "お釣り": "vc-shop-17",
    "お釣りを確認する": "vc-shop-17-ex",
    "割引": "vc-shop-18",
    "割引になる": "vc-shop-18-ex",
    "免税": "vc-shop-19",
    "免税の手続き": "vc-shop-19-ex",
    "消費税": "vc-shop-20",
    "消費税を含む": "vc-shop-20-ex",
    "支払い": "vc-shop-21",
    "支払いをする": "vc-shop-21-ex",
    "売り切れ": "vc-shop-22",
    "売り切れになる": "vc-shop-22-ex",
    "在庫": "vc-shop-23",
    "在庫がある": "vc-shop-23-ex",
    "新商品": "vc-shop-24",
    "新商品が出る": "vc-shop-24-ex",
    "セール": "vc-shop-25",
    "セールをやっている": "vc-shop-25-ex",
    "半額": "vc-shop-26",
    "半額になる": "vc-shop-26-ex",
    "ポイント": "vc-shop-27",
    "ポイントがたまる": "vc-shop-27-ex",
    "レジ": "vc-shop-28",
    "レジに並ぶ": "vc-shop-28-ex",
    "店員": "vc-shop-29",
    "店員に聞く": "vc-shop-29-ex",
    "客": "vc-shop-30",
    "客が来る": "vc-shop-30-ex",
    "商品": "vc-shop-31",
    "商品を並べる": "vc-shop-31-ex",
    "棚": "vc-shop-32",
    "棚に置く": "vc-shop-32-ex",
    "カゴ": "vc-shop-33",
    "カゴに入れる": "vc-shop-33-ex",
    "カート": "vc-shop-34",
    "カートを押す": "vc-shop-34-ex",
    "両替": "vc-shop-35",
    "両替する": "vc-shop-35-ex",
    "銀行": "vc-shop-36",
    "銀行に行く": "vc-shop-36-ex",
    "財布": "vc-shop-37",
    "財布をなくす": "vc-shop-37-ex",
    "小銭": "vc-shop-38",
    "小銭を探す": "vc-shop-38-ex",
    "札": "vc-shop-39",
    "一万円札": "vc-shop-39-ex",
    "予算": "vc-shop-40",
    "予算を決める": "vc-shop-40-ex",
    "領収書": "vc-shop-41",
    "領収書をもらう": "vc-shop-41-ex",
    "返品": "vc-shop-42",
    "返品する": "vc-shop-42-ex",
    "交換": "vc-shop-43",
    "交換してもらう": "vc-shop-43-ex",
    "保証": "vc-shop-44",
    "保証がつく": "vc-shop-44-ex",
    "営業時間": "vc-shop-45",
    "営業時間を確認する": "vc-shop-45-ex",
    "閉店": "vc-shop-46",
    "閉店時間": "vc-shop-46-ex",
    "開店": "vc-shop-47",
    "開店祝い": "vc-shop-47-ex",
    "おまけ": "vc-shop-48",
    "おまけをもらう": "vc-shop-48-ex",
    "品物": "vc-shop-49",
    "品物を選ぶ": "vc-shop-49-ex",
    "お買い得": "vc-shop-50",
    "お買い得を見つける": "vc-shop-50-ex",
    "タクシー": "vc-place-06",
    "タクシーを呼ぶ": "vc-place-06-ex",
    "空港": "vc-place-07",
    "空港に着く": "vc-place-07-ex",
    "飛行機": "vc-place-08",
    "飛行機に乗る": "vc-place-08-ex",
    "切符": "vc-place-09",
    "切符を買う": "vc-place-09-ex",
    "改札": "vc-place-10",
    "改札を通る": "vc-place-10-ex",
    "ホーム": "vc-place-11",
    "ホームで待つ": "vc-place-11-ex",
    "乗り換え": "vc-place-12",
    "乗り換えが必要": "vc-place-12-ex",
    "方面": "vc-place-13",
    "大阪方面": "vc-place-13-ex",
    "目的地": "vc-place-14",
    "目的地に着く": "vc-place-14-ex",
    "地図": "vc-place-15",
    "地図を見る": "vc-place-15-ex",
    "道": "vc-place-16",
    "道を聞く": "vc-place-16-ex",
    "角": "vc-place-17",
    "次の角を曲がる": "vc-place-17-ex",
    "信号": "vc-place-18",
    "信号を渡る": "vc-place-18-ex",
    "交差点": "vc-place-19",
    "交差点を渡る": "vc-place-19-ex",
    "橋": "vc-place-20",
    "橋を渡る": "vc-place-20-ex",
    "通り": "vc-place-21",
    "この通りをまっすぐ": "vc-place-21-ex",
    "右": "vc-place-22",
    "右に曲がる": "vc-place-22-ex",
    "左": "vc-place-23",
    "左に曲がる": "vc-place-23-ex",
    "前": "vc-place-24",
    "駅の前": "vc-place-24-ex",
    "後ろ": "vc-place-25",
    "後ろを振り返る": "vc-place-25-ex",
    "隣": "vc-place-26",
    "駅の隣": "vc-place-26-ex",
    "近く": "vc-place-27",
    "近くに住む": "vc-place-27-ex",
    "入口": "vc-place-28",
    "入口を探す": "vc-place-28-ex",
    "出口": "vc-place-29",
    "出口を出る": "vc-place-29-ex",
    "階段": "vc-place-30",
    "階段を上る": "vc-place-30-ex",
    "エレベーターに乗る": "vc-place-31-ex",
    "エスカレーター": "vc-place-32",
    "エスカレーターを使う": "vc-place-32-ex",
    "駐車場": "vc-place-33",
    "駐車場を探す": "vc-place-33-ex",
    "自転車に乗る": "vc-place-34-ex",
    "車": "vc-place-35",
    "車で行く": "vc-place-35-ex",
    "道路": "vc-place-36",
    "道路を渡る": "vc-place-36-ex",
    "高速道路": "vc-place-37",
    "高速道路を使う": "vc-place-37-ex",
    "渋滞": "vc-place-38",
    "渋滞に巻き込まれる": "vc-place-38-ex",
    "コンビニ": "vc-place-39",
    "コンビニに寄る": "vc-place-39-ex",
    "郵便局": "vc-place-40",
    "郵便局で送る": "vc-place-40-ex",
    "市役所": "vc-place-41",
    "市役所に行く": "vc-place-41-ex",
    "警察署": "vc-place-42",
    "警察署に届ける": "vc-place-42-ex",
    "公園": "vc-place-43",
    "公園を散歩する": "vc-place-43-ex",
    "神社": "vc-place-44",
    "神社にお参りする": "vc-place-44-ex",
    "お寺": "vc-place-45",
    "お寺を見学する": "vc-place-45-ex",
    "温泉": "vc-place-46",
    "温泉に入る": "vc-place-46-ex",
    "お手洗い": "vc-place-47",
    "お手洗いを借りる": "vc-place-47-ex",
    "観光地": "vc-place-48",
    "観光地を回る": "vc-place-48-ex",
    "港": "vc-place-49",
    "港を散歩する": "vc-place-49-ex",
    "島": "vc-place-50",
    "島を観光する": "vc-place-50-ex",
    "見る": "vc-verb-06",
    "映画を見る": "vc-verb-06-ex",
    "聞く": "vc-verb-07",
    "音楽を聞く": "vc-verb-07-ex",
    "話す": "vc-verb-08",
    "日本語で話す": "vc-verb-08-ex",
    "読む": "vc-verb-09",
    "本を読む": "vc-verb-09-ex",
    "書く": "vc-verb-10",
    "名前を書く": "vc-verb-10-ex",
    "言う": "vc-verb-11",
    "もう一度言う": "vc-verb-11-ex",
    "宿題をする": "vc-verb-12-ex",
    "買う": "vc-verb-13",
    "お土産を買う": "vc-verb-13-ex",
    "使う": "vc-verb-14",
    "スマホを使う": "vc-verb-14-ex",
    "作る": "vc-verb-15",
    "計画を作る": "vc-verb-15-ex",
    "待つ": "vc-verb-16",
    "少し待つ": "vc-verb-16-ex",
    "立つ": "vc-verb-17",
    "窓のそばに立つ": "vc-verb-17-ex",
    "座る": "vc-verb-18",
    "椅子に座る": "vc-verb-18-ex",
    "歩く": "vc-verb-19",
    "駅まで歩く": "vc-verb-19-ex",
    "走る": "vc-verb-20",
    "速く走る": "vc-verb-20-ex",
    "乗る": "vc-verb-21",
    "バスに乗る": "vc-verb-21-ex",
    "降りる": "vc-verb-22",
    "次の駅で降りる": "vc-verb-22-ex",
    "入る": "vc-verb-23",
    "部屋に入る": "vc-verb-23-ex",
    "出る": "vc-verb-24",
    "家を出る": "vc-verb-24-ex",
    "開ける": "vc-verb-25",
    "窓を開ける": "vc-verb-25-ex",
    "閉める": "vc-verb-26",
    "ドアを閉める": "vc-verb-26-ex",
    "取る": "vc-verb-27",
    "メモを取る": "vc-verb-27-ex",
    "渡す": "vc-verb-28",
    "お金を渡す": "vc-verb-28-ex",
    "プレゼントをもらう": "vc-verb-29-ex",
    "花をあげる": "vc-verb-30-ex",
    "貸す": "vc-verb-31",
    "傘を貸す": "vc-verb-31-ex",
    "借りる": "vc-verb-32",
    "本を借りる": "vc-verb-32-ex",
    "返す": "vc-verb-33",
    "お金を返す": "vc-verb-33-ex",
    "払う": "vc-verb-34",
    "カードで払う": "vc-verb-34-ex",
    "送る": "vc-verb-35",
    "メールを送る": "vc-verb-35-ex",
    "届く": "vc-verb-36",
    "荷物が届く": "vc-verb-36-ex",
    "探す": "vc-verb-37",
    "鍵を探す": "vc-verb-37-ex",
    "見つける": "vc-verb-38",
    "いい店を見つける": "vc-verb-38-ex",
    "忘れる": "vc-verb-39",
    "名前を忘れる": "vc-verb-39-ex",
    "覚える": "vc-verb-40",
    "単語を覚える": "vc-verb-40-ex",
    "分かる": "vc-verb-41",
    "意味が分かる": "vc-verb-41-ex",
    "知る": "vc-verb-42",
    "名前を知っている": "vc-verb-42-ex",
    "思う": "vc-verb-43",
    "いいと思う": "vc-verb-43-ex",
    "考える": "vc-verb-44",
    "よく考える": "vc-verb-44-ex",
    "疲れる": "vc-verb-45",
    "少し疲れる": "vc-verb-45-ex",
    "休む": "vc-verb-46",
    "少し休む": "vc-verb-46-ex",
    "寝る": "vc-verb-47",
    "早く寝る": "vc-verb-47-ex",
    "起きる": "vc-verb-48",
    "朝早く起きる": "vc-verb-48-ex",
    "入れる": "vc-verb-49",
    "お茶を入れる": "vc-verb-49-ex",
    "出す": "vc-verb-50",
    "ゴミを出す": "vc-verb-50-ex",
    "悪い": "vc-adj-06",
    "悪い天気": "vc-adj-06-ex",
    "暑い": "vc-adj-07",
    "今日は暑い": "vc-adj-07-ex",
    "冬は寒い": "vc-adj-08-ex",
    "熱い": "vc-adj-09",
    "熱いお茶": "vc-adj-09-ex",
    "冷たい水": "vc-adj-10-ex",
    "暖かい春": "vc-adj-11-ex",
    "涼しい": "vc-adj-12",
    "涼しい風": "vc-adj-12-ex",
    "忙しい": "vc-adj-13",
    "仕事が忙しい": "vc-adj-13-ex",
    "楽しい": "vc-adj-14",
    "楽しい旅行": "vc-adj-14-ex",
    "嬉しい": "vc-adj-15",
    "とても嬉しい": "vc-adj-15-ex",
    "悲しい": "vc-adj-16",
    "悲しい映画": "vc-adj-16-ex",
    "寂しい": "vc-adj-17",
    "少し寂しい": "vc-adj-17-ex",
    "怖い話": "vc-adj-18-ex",
    "面白い": "vc-adj-19",
    "面白い本": "vc-adj-19-ex",
    "つまらない番組": "vc-adj-20-ex",
    "優しい": "vc-adj-21",
    "優しい人": "vc-adj-21-ex",
    "厳しい": "vc-adj-22",
    "厳しい先生": "vc-adj-22-ex",
    "難しい問題": "vc-adj-23-ex",
    "簡単": "vc-adj-24",
    "簡単な料理": "vc-adj-24-ex",
    "早い": "vc-adj-25",
    "朝が早い": "vc-adj-25-ex",
    "遅い": "vc-adj-26",
    "遅い電車": "vc-adj-26-ex",
    "近い": "vc-adj-27",
    "駅に近い": "vc-adj-27-ex",
    "遠い": "vc-adj-28",
    "少し遠い": "vc-adj-28-ex",
    "重い": "vc-adj-29",
    "重い荷物": "vc-adj-29-ex",
    "軽い": "vc-adj-30",
    "軽い食事": "vc-adj-30-ex",
    "広い": "vc-adj-31",
    "広い部屋": "vc-adj-31-ex",
    "狭い": "vc-adj-32",
    "狭い道": "vc-adj-32-ex",
    "静か": "vc-adj-33",
    "静かな場所": "vc-adj-33-ex",
    "賑やか": "vc-adj-34",
    "賑やかな街": "vc-adj-34-ex",
    "有名": "vc-adj-35",
    "有名な店": "vc-adj-35-ex",
    "便利": "vc-adj-36",
    "便利な道具": "vc-adj-36-ex",
    "不便": "vc-adj-37",
    "不便な場所": "vc-adj-37-ex",
    "大切": "vc-adj-38",
    "大切な友達": "vc-adj-38-ex",
    "好き": "vc-adj-40",
    "音楽が好き": "vc-adj-40-ex",
    "嫌い": "vc-adj-41",
    "虫が嫌い": "vc-adj-41-ex",
    "心配": "vc-adj-42",
    "心配しないで": "vc-adj-42-ex",
    "元気": "vc-adj-43",
    "元気な子供": "vc-adj-43-ex",
    "眠い": "vc-adj-44",
    "とても眠い": "vc-adj-44-ex",
    "痛い": "vc-adj-45",
    "頭が痛い": "vc-adj-45-ex",
    "恥ずかしい": "vc-adj-46",
    "ちょっと恥ずかしい": "vc-adj-46-ex",
    "羨ましい": "vc-adj-47",
    "羨ましいです": "vc-adj-47-ex",
    "懐かしい": "vc-adj-48",
    "懐かしい歌": "vc-adj-48-ex",
    "美味しい料理": "vc-adj-49-ex",
    "可愛い": "vc-adj-50",
    "可愛い猫": "vc-adj-50-ex",
    "月": "vc-time-06",
    "来月": "vc-time-06-ex",
    "年": "vc-time-07",
    "今年": "vc-time-07-ex",
    "今日": "vc-time-08",
    "今日の予定": "vc-time-08-ex",
    "明日": "vc-time-09",
    "明日会う": "vc-time-09-ex",
    "昨日の夜": "vc-time-10-ex",
    "今": "vc-time-11",
    "今すぐ": "vc-time-11-ex",
    "朝": "vc-time-12",
    "朝の散歩": "vc-time-12-ex",
    "昼": "vc-time-13",
    "昼休み": "vc-time-13-ex",
    "夜": "vc-time-14",
    "夜が静か": "vc-time-14-ex",
    "夕方": "vc-time-15",
    "夕方に会う": "vc-time-15-ex",
    "午前": "vc-time-16",
    "午前九時": "vc-time-16-ex",
    "午後": "vc-time-17",
    "午後三時": "vc-time-17-ex",
    "一": "vc-time-18",
    "一から十": "vc-time-18-ex",
    "二": "vc-time-19",
    "二人で行く": "vc-time-19-ex",
    "三": "vc-time-20",
    "三人家族": "vc-time-20-ex",
    "四": "vc-time-21",
    "四時": "vc-time-21-ex",
    "五": "vc-time-22",
    "五分後": "vc-time-22-ex",
    "六": "vc-time-23",
    "六時": "vc-time-23-ex",
    "七": "vc-time-24",
    "七時": "vc-time-24-ex",
    "八": "vc-time-25",
    "八時": "vc-time-25-ex",
    "九": "vc-time-26",
    "九時": "vc-time-26-ex",
    "十": "vc-time-27",
    "十時": "vc-time-27-ex",
    "百": "vc-time-28",
    "百円": "vc-time-28-ex",
    "千": "vc-time-29",
    "千円": "vc-time-29-ex",
    "万": "vc-time-30",
    "一万円": "vc-time-30-ex",
    "円": "vc-time-31",
    "円で払う": "vc-time-31-ex",
    "曜日": "vc-time-32",
    "曜日を確認する": "vc-time-32-ex",
    "月曜日": "vc-time-33",
    "月曜日に会う": "vc-time-33-ex",
    "火曜日": "vc-time-34",
    "火曜日は休み": "vc-time-34-ex",
    "水曜日": "vc-time-35",
    "水曜日までに": "vc-time-35-ex",
    "木曜日": "vc-time-36",
    "木曜日の午後": "vc-time-36-ex",
    "金曜日": "vc-time-37",
    "金曜日の夜": "vc-time-37-ex",
    "土曜日": "vc-time-38",
    "土曜日に買い物": "vc-time-38-ex",
    "日曜日": "vc-time-39",
    "日曜日は家で休む": "vc-time-39-ex",
    "半": "vc-time-40",
    "三時半": "vc-time-40-ex",
    "今週": "vc-time-41",
    "今週中に": "vc-time-41-ex",
    "来週": "vc-time-42",
    "来週会う": "vc-time-42-ex",
    "先週": "vc-time-43",
    "先週の話": "vc-time-43-ex",
    "毎日": "vc-time-44",
    "毎日勉強する": "vc-time-44-ex",
    "何時": "vc-time-45",
    "何時ですか": "vc-time-45-ex",
    "何分": "vc-time-46",
    "何分待つ?": "vc-time-46-ex",
    "いつ": "vc-time-47",
    "いつ会う?": "vc-time-47-ex",
    "誕生日": "vc-time-48",
    "誕生日を祝う": "vc-time-48-ex",
    "予約": "vc-time-49",
    "レストランを予約する": "vc-time-49-ex",
    "期限": "vc-time-50",
    "期限を守る": "vc-time-50-ex",
    "ドア": "vc-home-06",
    "ドアを開ける": "vc-home-06-ex",
    "窓": "vc-home-07",
    "窓を閉める": "vc-home-07-ex",
    "ベッド": "vc-home-08",
    "ベッドで寝る": "vc-home-08-ex",
    "布団": "vc-home-09",
    "布団を敷く": "vc-home-09-ex",
    "枕": "vc-home-10",
    "枕が合わない": "vc-home-10-ex",
    "毛布": "vc-home-11",
    "毛布をかける": "vc-home-11-ex",
    "タオル": "vc-home-12",
    "タオルを借りる": "vc-home-12-ex",
    "お風呂": "vc-home-13",
    "お風呂に入る": "vc-home-13-ex",
    "シャワー": "vc-home-14",
    "シャワーを浴びる": "vc-home-14-ex",
    "石鹸": "vc-home-15",
    "石鹸で手を洗う": "vc-home-15-ex",
    "歯ブラシ": "vc-home-16",
    "歯ブラシを忘れる": "vc-home-16-ex",
    "トイレットペーパー": "vc-home-17",
    "トイレットペーパーを買う": "vc-home-17-ex",
    "洗濯": "vc-home-18",
    "洗濯をする": "vc-home-18-ex",
    "掃除": "vc-home-19",
    "掃除が好き": "vc-home-19-ex",
    "台所": "vc-home-20",
    "台所が広い": "vc-home-20-ex",
    "冷蔵庫": "vc-home-21",
    "冷蔵庫に入れる": "vc-home-21-ex",
    "電子レンジ": "vc-home-22",
    "電子レンジで温める": "vc-home-22-ex",
    "エアコン": "vc-home-23",
    "エアコンをつける": "vc-home-23-ex",
    "電気": "vc-home-24",
    "電気を消す": "vc-home-24-ex",
    "テレビ": "vc-home-25",
    "テレビを見る": "vc-home-25-ex",
    "ソファ": "vc-home-26",
    "ソファで休む": "vc-home-26-ex",
    "机": "vc-home-27",
    "机に向かう": "vc-home-27-ex",
    "椅子": "vc-home-28",
    "椅子を引く": "vc-home-28-ex",
    "玄関": "vc-home-29",
    "玄関で靴を脱ぐ": "vc-home-29-ex",
    "庭": "vc-home-30",
    "庭を手入れする": "vc-home-30-ex",
    "アパート": "vc-home-31",
    "アパートに住む": "vc-home-31-ex",
    "マンション": "vc-home-32",
    "マンションを探す": "vc-home-32-ex",
    "住所": "vc-home-33",
    "住所を書く": "vc-home-33-ex",
    "チェックイン": "vc-home-34",
    "チェックインをする": "vc-home-34-ex",
    "チェックアウト": "vc-home-35",
    "チェックアウトの時間": "vc-home-35-ex",
    "空室": "vc-home-36",
    "空室を確認する": "vc-home-36-ex",
    "受付": "vc-home-37",
    "受付で聞く": "vc-home-37-ex",
    "荷物": "vc-home-38",
    "荷物を預ける": "vc-home-38-ex",
    "フロント": "vc-home-39",
    "フロントに電話する": "vc-home-39-ex",
    "部屋番号": "vc-home-40",
    "部屋番号を確認する": "vc-home-40-ex",
    "禁煙": "vc-home-41",
    "禁煙の部屋": "vc-home-41-ex",
    "喫煙": "vc-home-42",
    "喫煙所はどこ?": "vc-home-42-ex",
    "暖房": "vc-home-43",
    "暖房をつける": "vc-home-43-ex",
    "冷房": "vc-home-44",
    "冷房が強い": "vc-home-44-ex",
    "お湯": "vc-home-45",
    "お湯が出ない": "vc-home-45-ex",
    "ゴミ": "vc-home-46",
    "ゴミを捨てる": "vc-home-46-ex",
    "洗面所": "vc-home-47",
    "洗面所を使う": "vc-home-47-ex",
    "寝室": "vc-home-48",
    "寝室で休む": "vc-home-48-ex",
    "リモコン": "vc-home-49",
    "リモコンを探す": "vc-home-49-ex",
    "カーテン": "vc-home-50",
    "カーテンを開ける": "vc-home-50-ex",
    "風邪": "vc-health-06",
    "風邪をひく": "vc-health-06-ex",
    "熱": "vc-health-07",
    "熱を測る": "vc-health-07-ex",
    "頭痛": "vc-health-08",
    "頭痛がする": "vc-health-08-ex",
    "腹痛": "vc-health-09",
    "腹痛がひどい": "vc-health-09-ex",
    "咳": "vc-health-10",
    "咳が出る": "vc-health-10-ex",
    "鼻": "vc-health-11",
    "鼻水が出る": "vc-health-11-ex",
    "目": "vc-health-12",
    "目が痛い": "vc-health-12-ex",
    "耳": "vc-health-13",
    "耳が遠い": "vc-health-13-ex",
    "口": "vc-health-14",
    "口をゆすぐ": "vc-health-14-ex",
    "歯": "vc-health-15",
    "歯が痛い": "vc-health-15-ex",
    "手": "vc-health-16",
    "手を洗う": "vc-health-16-ex",
    "足": "vc-health-17",
    "足をけがする": "vc-health-17-ex",
    "頭": "vc-health-18",
    "頭を打つ": "vc-health-18-ex",
    "顔": "vc-health-19",
    "顔を洗う": "vc-health-19-ex",
    "体": "vc-health-20",
    "体を休める": "vc-health-20-ex",
    "血": "vc-health-21",
    "血が出る": "vc-health-21-ex",
    "怪我": "vc-health-22",
    "痛み": "vc-health-23",
    "痛みが消える": "vc-health-23-ex",
    "アレルギー": "vc-health-24",
    "アレルギーがある": "vc-health-24-ex",
    "処方箋": "vc-health-25",
    "処方箋をもらう": "vc-health-25-ex",
    "救急車": "vc-health-26",
    "救急車を呼ぶ": "vc-health-26-ex",
    "警察": "vc-health-27",
    "警察に届ける": "vc-health-27-ex",
    "交番": "vc-health-28",
    "交番で道を聞く": "vc-health-28-ex",
    "火事": "vc-health-29",
    "火事が起きる": "vc-health-29-ex",
    "地震": "vc-health-30",
    "地震に備える": "vc-health-30-ex",
    "台風": "vc-health-31",
    "台風が近づく": "vc-health-31-ex",
    "避難所": "vc-health-32",
    "避難所に向かう": "vc-health-32-ex",
    "危ない": "vc-health-33",
    "危ないですよ": "vc-health-33-ex",
    "安全": "vc-health-34",
    "安全を確認する": "vc-health-34-ex",
    "注意": "vc-health-35",
    "注意してください": "vc-health-35-ex",
    "緊急": "vc-health-36",
    "緊急の連絡": "vc-health-36-ex",
    "連絡先": "vc-health-37",
    "連絡先を教える": "vc-health-37-ex",
    "保険": "vc-health-38",
    "保険に入る": "vc-health-38-ex",
    "健康保険証": "vc-health-39",
    "保険証を見せる": "vc-health-39-ex",
    "パスポート": "vc-health-40",
    "パスポートをなくす": "vc-health-40-ex",
    "大使館": "vc-health-41",
    "大使館に連絡する": "vc-health-41-ex",
    "領事館": "vc-health-42",
    "領事館を訪ねる": "vc-health-42-ex",
    "遺失物": "vc-health-43",
    "遺失物センターに聞く": "vc-health-43-ex",
    "迷子": "vc-health-44",
    "迷子になる": "vc-health-44-ex",
    "助けて": "vc-health-45",
    "助けて!": "vc-health-45-ex",
    "応急処置": "vc-health-46",
    "応急処置をする": "vc-health-46-ex",
    "症状": "vc-health-47",
    "症状を伝える": "vc-health-47-ex",
    "診察": "vc-health-48",
    "診察を受ける": "vc-health-48-ex",
    "入院": "vc-health-49",
    "入院する": "vc-health-49-ex",
    "ワクチン": "vc-health-50",
    "ワクチンを打つ": "vc-health-50-ex",
    "兄": "vc-people-06",
    "兄がいる": "vc-people-06-ex",
    "姉": "vc-people-07",
    "姉に似ている": "vc-people-07-ex",
    "弟": "vc-people-08",
    "弟と遊ぶ": "vc-people-08-ex",
    "妹": "vc-people-09",
    "妹が学生": "vc-people-09-ex",
    "おじいさん": "vc-people-10",
    "おじいさんの家": "vc-people-10-ex",
    "おばあさん": "vc-people-11",
    "おばあさんと散歩": "vc-people-11-ex",
    "夫": "vc-people-12",
    "夫と話す": "vc-people-12-ex",
    "妻": "vc-people-13",
    "妻を紹介する": "vc-people-13-ex",
    "子供": "vc-people-14",
    "子供と遊ぶ": "vc-people-14-ex",
    "赤ちゃん": "vc-people-15",
    "赤ちゃんが寝る": "vc-people-15-ex",
    "男": "vc-people-16",
    "男の人が待つ": "vc-people-16-ex",
    "女": "vc-people-17",
    "女の人が話す": "vc-people-17-ex",
    "先生": "vc-people-18",
    "先生に質問する": "vc-people-18-ex",
    "学生": "vc-people-19",
    "大学生": "vc-people-19-ex",
    "社長": "vc-people-20",
    "社長に会う": "vc-people-20-ex",
    "同僚": "vc-people-21",
    "同僚とランチ": "vc-people-21-ex",
    "上司": "vc-people-22",
    "上司に相談する": "vc-people-22-ex",
    "部下": "vc-people-23",
    "部下を褒める": "vc-people-23-ex",
    "先輩": "vc-people-24",
    "先輩に聞く": "vc-people-24-ex",
    "後輩": "vc-people-25",
    "後輩を助ける": "vc-people-25-ex",
    "名前": "vc-people-26",
    "名前を呼ぶ": "vc-people-26-ex",
    "挨拶": "vc-people-27",
    "挨拶をする": "vc-people-27-ex",
    "自己紹介": "vc-people-28",
    "自己紹介をする": "vc-people-28-ex",
    "会話": "vc-people-29",
    "会話を続ける": "vc-people-29-ex",
    "話": "vc-people-30",
    "話を聞く": "vc-people-30-ex",
    "声": "vc-people-31",
    "声が大きい": "vc-people-31-ex",
    "笑顔": "vc-people-32",
    "笑顔で挨拶する": "vc-people-32-ex",
    "気持ち": "vc-people-33",
    "気持ちを伝える": "vc-people-33-ex",
    "気分": "vc-people-34",
    "気分がいい": "vc-people-34-ex",
    "意見": "vc-people-35",
    "意見を言う": "vc-people-35-ex",
    "約束": "vc-people-36",
    "約束を守る": "vc-people-36-ex",
    "パーティー": "vc-people-37",
    "パーティーに招待する": "vc-people-37-ex",
    "プレゼント": "vc-people-38",
    "プレゼントを選ぶ": "vc-people-38-ex",
    "お祝い": "vc-people-39",
    "お祝いを贈る": "vc-people-39-ex",
    "お礼": "vc-people-40",
    "お礼を言う": "vc-people-40-ex",
    "お詫び": "vc-people-41",
    "お詫びをする": "vc-people-41-ex",
    "恋人": "vc-people-42",
    "恋人と過ごす": "vc-people-42-ex",
    "彼氏": "vc-people-43",
    "彼氏ができた": "vc-people-43-ex",
    "彼女": "vc-people-44",
    "彼女と会う": "vc-people-44-ex",
    "結婚": "vc-people-45",
    "結婚を祝う": "vc-people-45-ex",
    "デート": "vc-people-46",
    "デートに誘う": "vc-people-46-ex",
    "近所": "vc-people-47",
    "近所の人に会う": "vc-people-47-ex",
    "知り合い": "vc-people-48",
    "知り合いが増える": "vc-people-48-ex",
    "仲間": "vc-people-49",
    "仲間と協力する": "vc-people-49-ex",
    "関係": "vc-people-50",
    "関係が深まる": "vc-people-50-ex",
    "書類": "vc-work-06",
    "書類を出す": "vc-work-06-ex",
    "メール": "vc-work-07",
    "メールをチェックする": "vc-work-07-ex",
    "電話": "vc-work-08",
    "電話をかける": "vc-work-08-ex",
    "番号": "vc-work-09",
    "電話番号を教える": "vc-work-09-ex",
    "パソコン": "vc-work-10",
    "パソコンを開く": "vc-work-10-ex",
    "スマホ": "vc-work-11",
    "スマホを充電する": "vc-work-11-ex",
    "アプリ": "vc-work-12",
    "アプリを入れる": "vc-work-12-ex",
    "画面": "vc-work-13",
    "画面を見る": "vc-work-13-ex",
    "写真": "vc-work-14",
    "写真を撮る": "vc-work-14-ex",
    "動画": "vc-work-15",
    "動画を見る": "vc-work-15-ex",
    "音声": "vc-work-16",
    "音声を聞く": "vc-work-16-ex",
    "文字": "vc-work-17",
    "文字が小さい": "vc-work-17-ex",
    "言葉": "vc-work-18",
    "言葉を覚える": "vc-work-18-ex",
    "日本語": "vc-work-19",
    "日本語を勉強する": "vc-work-19-ex",
    "英語": "vc-work-20",
    "英語で話す": "vc-work-20-ex",
    "意味": "vc-work-21",
    "意味を調べる": "vc-work-21-ex",
    "使い方": "vc-work-22",
    "使い方を教える": "vc-work-22-ex",
    "設定": "vc-work-23",
    "設定を変える": "vc-work-23-ex",
    "登録": "vc-work-24",
    "会員登録をする": "vc-work-24-ex",
    "ログイン": "vc-work-25",
    "ログインする": "vc-work-25-ex",
    "パスワード": "vc-work-26",
    "パスワードを入れる": "vc-work-26-ex",
    "ファイル": "vc-work-27",
    "ファイルを送る": "vc-work-27-ex",
    "フォルダ": "vc-work-28",
    "フォルダを作る": "vc-work-28-ex",
    "データ": "vc-work-29",
    "データを保存する": "vc-work-29-ex",
    "ネット": "vc-work-30",
    "ネットで買う": "vc-work-30-ex",
    "サイト": "vc-work-31",
    "サイトを開く": "vc-work-31-ex",
    "検索": "vc-work-32",
    "検索する": "vc-work-32-ex",
    "共有": "vc-work-33",
    "共有する": "vc-work-33-ex",
    "送信": "vc-work-34",
    "送信ボタンを押す": "vc-work-34-ex",
    "受信": "vc-work-35",
    "受信する": "vc-work-35-ex",
    "添付": "vc-work-36",
    "ファイルを添付する": "vc-work-36-ex",
    "予定": "vc-work-37",
    "予定を確認する": "vc-work-37-ex",
    "締め切り": "vc-work-38",
    "締め切りに間に合う": "vc-work-38-ex",
    "残業": "vc-work-39",
    "残業をする": "vc-work-39-ex",
    "休み": "vc-work-40",
    "休みを取る": "vc-work-40-ex",
    "給料": "vc-work-41",
    "給料が上がる": "vc-work-41-ex",
    "名刺": "vc-work-42",
    "名刺を渡す": "vc-work-42-ex",
    "契約": "vc-work-43",
    "契約を結ぶ": "vc-work-43-ex",
    "請求書": "vc-work-44",
    "請求書を送る": "vc-work-44-ex",
    "見積書": "vc-work-45",
    "見積書をもらう": "vc-work-45-ex",
    "納品": "vc-work-46",
    "納品の日を決める": "vc-work-46-ex",
    "取引": "vc-work-47",
    "取引を始める": "vc-work-47-ex",
    "顧客": "vc-work-48",
    "顧客の声を聞く": "vc-work-48-ex",
    "成長": "vc-work-49",
    "成長を実感する": "vc-work-49-ex",
    "目標": "vc-work-50",
    "目標を立てる": "vc-work-50-ex",
    "刺身": "vc2-food-06",
    "新鮮な刺身を食べたいです。": "vc2-food-06-ex",
    "丼": "vc2-food-07",
    "牛丼を一つお願いします。": "vc2-food-07-ex",
    "味噌": "vc2-food-08",
    "味噌を入れるとコクが出ます。": "vc2-food-08-ex",
    "麺": "vc2-food-09",
    "麺を大盛りにできますか。": "vc2-food-09-ex",
    "おかず": "vc2-food-10",
    "おかずを二つ選べます。": "vc2-food-10-ex",
    "乾杯": "vc2-food-11",
    "ビールで乾杯しましょう。": "vc2-food-11-ex",
    "生ビール": "vc2-food-12",
    "ハイボール": "vc2-food-13",
    "ハイボールは濃いめでお願いします。": "vc2-food-13-ex",
    "焼酎": "vc2-food-14",
    "焼酎を水割りで飲みます。": "vc2-food-14-ex",
    "日本酒": "vc2-food-15",
    "温かい日本酒はありますか。": "vc2-food-15-ex",
    "ワイン": "vc2-food-16",
    "赤ワインをグラスでください。": "vc2-food-16-ex",
    "ジュース": "vc2-food-17",
    "オレンジジュースを一本買います。": "vc2-food-17-ex",
    "炭酸水": "vc2-food-18",
    "炭酸水の冷たいのをください。": "vc2-food-18-ex",
    "麦茶": "vc2-food-19",
    "麦茶を一本ください。": "vc2-food-19-ex",
    "抹茶": "vc2-food-20",
    "抹茶ラテを温かくしてください。": "vc2-food-20-ex",
    "カフェラテ": "vc2-food-21",
    "カフェラテをテイクアウトでお願いします。": "vc2-food-21-ex",
    "パンケーキ": "vc2-food-22",
    "朝のパンケーキは美味しいです。": "vc2-food-22-ex",
    "ドーナツ": "vc2-food-23",
    "ドーナツを箱で買います。": "vc2-food-23-ex",
    "プリン": "vc2-food-24",
    "コンビニのプリンが好きです。": "vc2-food-24-ex",
    "チョコレート": "vc2-food-25",
    "甘いチョコレートを少しください。": "vc2-food-25-ex",
    "クッキー": "vc2-food-26",
    "手作りのクッキーを贈ります。": "vc2-food-26-ex",
    "せんべい": "vc2-food-27",
    "醤油せんべいを食べたことがありますか。": "vc2-food-27-ex",
    "和菓子": "vc2-food-28",
    "お茶に合う和菓子を買いました。": "vc2-food-28-ex",
    "おかゆ": "vc2-food-29",
    "風邪のときはおかゆを食べます。": "vc2-food-29-ex",
    "豆腐": "vc2-food-30",
    "冷ややっこは冷たい豆腐料理です。": "vc2-food-30-ex",
    "納豆": "vc2-food-31",
    "納豆は朝ご飯によく合います。": "vc2-food-31-ex",
    "海苔": "vc2-food-32",
    "おにぎりを海苔で巻きます。": "vc2-food-32-ex",
    "胡麻": "vc2-food-33",
    "胡麻をたっぷり振ります。": "vc2-food-33-ex",
    "生姜": "vc2-food-34",
    "生姜を入れると体が温まります。": "vc2-food-34-ex",
    "にんにく": "vc2-food-35",
    "にんにく抜きでお願いします。": "vc2-food-35-ex",
    "玉ねぎ": "vc2-food-36",
    "玉ねぎを薄く切ります。": "vc2-food-36-ex",
    "にんじん": "vc2-food-37",
    "にんじんは甘くてサラダに合います。": "vc2-food-37-ex",
    "じゃがいも": "vc2-food-38",
    "じゃがいものスープを作ります。": "vc2-food-38-ex",
    "キャベツ": "vc2-food-39",
    "キャベツの千切りをください。": "vc2-food-39-ex",
    "トマト": "vc2-food-40",
    "トマトのサラダはさっぱりしています。": "vc2-food-40-ex",
    "きのこ": "vc2-food-41",
    "きのこの味噌汁が好きです。": "vc2-food-41-ex",
    "もやし": "vc2-food-42",
    "もやしのナムルを作りました。": "vc2-food-42-ex",
    "ねぎ": "vc2-food-43",
    "ラーメンにねぎを多めにください。": "vc2-food-43-ex",
    "牛肉": "vc2-food-44",
    "国産の牛肉は柔らかいです。": "vc2-food-44-ex",
    "豚肉": "vc2-food-45",
    "豚肉の生姜焼きを注文します。": "vc2-food-45-ex",
    "鶏肉": "vc2-food-46",
    "鶏肉を小さく切ります。": "vc2-food-46-ex",
    "ハム": "vc2-food-47",
    "ハムと卵のサンドを作ります。": "vc2-food-47-ex",
    "バター": "vc2-food-48",
    "トーストにバターを塗ります。": "vc2-food-48-ex",
    "チーズ": "vc2-food-49",
    "チーズの載ったピザを頼みました。": "vc2-food-49-ex",
    "ヨーグルト": "vc2-food-50",
    "朝にヨーグルトを食べます。": "vc2-food-50-ex",
    "バーコード": "vc2-shop-06",
    "バーコードを読み取ります。": "vc2-shop-06-ex",
    "スマホ決済": "vc2-shop-07",
    "スマホ決済はできますか。": "vc2-shop-07-ex",
    "電子マネー": "vc2-shop-08",
    "商品券": "vc2-shop-09",
    "商品券をプレゼントにもらいます。": "vc2-shop-09-ex",
    "明細": "vc2-shop-10",
    "レシートの明細を確認します。": "vc2-shop-10-ex",
    "紙袋": "vc2-shop-11",
    "紙袋を一つください。": "vc2-shop-11-ex",
    "エコバッグ": "vc2-shop-12",
    "エコバッグを持参しています。": "vc2-shop-12-ex",
    "包装": "vc2-shop-13",
    "丁寧に包装してもらえますか。": "vc2-shop-13-ex",
    "ラッピング": "vc2-shop-14",
    "ラッピングは有料ですか。": "vc2-shop-14-ex",
    "ギフト": "vc2-shop-15",
    "ギフトコーナーはどこですか。": "vc2-shop-15-ex",
    "お土産": "vc2-shop-16",
    "家族にお土産を買いました。": "vc2-shop-16-ex",
    "値引き": "vc2-shop-17",
    "少し値引きしてもらえますか。": "vc2-shop-17-ex",
    "特売": "vc2-shop-18",
    "特売の野菜は新鮮です。": "vc2-shop-18-ex",
    "見切り品": "vc2-shop-19",
    "見切り品は棚の隅にあります。": "vc2-shop-19-ex",
    "新作": "vc2-shop-20",
    "秋の新作コスメが並んでいます。": "vc2-shop-20-ex",
    "限定": "vc2-shop-21",
    "期間限定の味を試しました。": "vc2-shop-21-ex",
    "人気": "vc2-shop-22",
    "これは一番人気の商品です。": "vc2-shop-22-ex",
    "品切れ": "vc2-shop-23",
    "お目当ての品は品切れでした。": "vc2-shop-23-ex",
    "入荷": "vc2-shop-24",
    "明日入荷する予定です。": "vc2-shop-24-ex",
    "取扱": "vc2-shop-25",
    "この店では取扱がありません。": "vc2-shop-25-ex",
    "購入": "vc2-shop-26",
    "購入は一人二個までです。": "vc2-shop-26-ex",
    "販売": "vc2-shop-27",
    "限定モデルを販売しています。": "vc2-shop-27-ex",
    "売場": "vc2-shop-28",
    "化粧品売場は何階ですか。": "vc2-shop-28-ex",
    "行列": "vc2-shop-29",
    "人気店に長い行列ができています。": "vc2-shop-29-ex",
    "割引券": "vc2-shop-30",
    "割引券をレジで渡します。": "vc2-shop-30-ex",
    "ポイントカード": "vc2-shop-31",
    "ポイントカードを作れますか。": "vc2-shop-31-ex",
    "会員": "vc2-shop-32",
    "会員価格で買えます。": "vc2-shop-32-ex",
    "会員証": "vc2-shop-33",
    "会員証を提示してください。": "vc2-shop-33-ex",
    "店長": "vc2-shop-34",
    "店長に確認してもらいます。": "vc2-shop-34-ex",
    "スタッフ": "vc2-shop-35",
    "スタッフに聞いてみます。": "vc2-shop-35-ex",
    "お客様": "vc2-shop-36",
    "お客様、忘れ物ですよ。": "vc2-shop-36-ex",
    "表示価格": "vc2-shop-37",
    "表示価格は税抜です。": "vc2-shop-37-ex",
    "定価": "vc2-shop-38",
    "定価より安く買えました。": "vc2-shop-38-ex",
    "お値打ち": "vc2-shop-39",
    "お値打ちなセットを見つけました。": "vc2-shop-39-ex",
    "送料": "vc2-shop-40",
    "配送": "vc2-shop-41",
    "配送は三日かかります。": "vc2-shop-41-ex",
    "通販": "vc2-shop-42",
    "通販で注文しました。": "vc2-shop-42-ex",
    "ネットショッピング": "vc2-shop-43",
    "ネットショッピングが便利です。": "vc2-shop-43-ex",
    "カタログ": "vc2-shop-44",
    "カタログを見せてもらえますか。": "vc2-shop-44-ex",
    "試供品": "vc2-shop-45",
    "試供品を一つもらいました。": "vc2-shop-45-ex",
    "化粧品": "vc2-shop-46",
    "免税の化粧品を買いました。": "vc2-shop-46-ex",
    "医薬品": "vc2-shop-47",
    "医薬品は免税の対象です。": "vc2-shop-47-ex",
    "日用品": "vc2-shop-48",
    "日用品をまとめ買いしました。": "vc2-shop-48-ex",
    "家電": "vc2-shop-49",
    "家電売場は三階です。": "vc2-shop-49-ex",
    "おもちゃ": "vc2-shop-50",
    "子供におもちゃを買いました。": "vc2-shop-50-ex",
    "各駅停車": "vc2-place-06",
    "各駅停車でゆっくり行きます。": "vc2-place-06-ex",
    "快速": "vc2-place-07",
    "快速電車はこのホームです。": "vc2-place-07-ex",
    "のぞみ": "vc2-place-08",
    "のぞみは一番早い新幹線です。": "vc2-place-08-ex",
    "券売機": "vc2-place-09",
    "券売機で切符を買います。": "vc2-place-09-ex",
    "ICカード": "vc2-place-10",
    "ICカードにチャージします。": "vc2-place-10-ex",
    "チャージ": "vc2-place-11",
    "定期券": "vc2-place-12",
    "定期券を忘れてしまいました。": "vc2-place-12-ex",
    "回数券": "vc2-place-13",
    "回数券を買うとお得です。": "vc2-place-13-ex",
    "片道": "vc2-place-14",
    "片道切符を一枚ください。": "vc2-place-14-ex",
    "往復": "vc2-place-15",
    "往復の料金はいくらですか。": "vc2-place-15-ex",
    "乗車券": "vc2-place-16",
    "乗車券は改札で使います。": "vc2-place-16-ex",
    "座席": "vc2-place-17",
    "座席は全部埋まっています。": "vc2-place-17-ex",
    "窓側": "vc2-place-18",
    "通路": "vc2-place-19",
    "通路側の席がいいです。": "vc2-place-19-ex",
    "優先席": "vc2-place-20",
    "優先席には座らないでください。": "vc2-place-20-ex",
    "車内": "vc2-place-21",
    "車内アナウンスが流れています。": "vc2-place-21-ex",
    "駅員": "vc2-place-22",
    "駅員さんに聞いてみましょう。": "vc2-place-22-ex",
    "乗客": "vc2-place-23",
    "乗客で電車が混んでいます。": "vc2-place-23-ex",
    "時刻表": "vc2-place-24",
    "次の電車の時刻表を見ます。": "vc2-place-24-ex",
    "路線図": "vc2-place-25",
    "路線図で乗り換えを確認します。": "vc2-place-25-ex",
    "運行": "vc2-place-26",
    "電車は正常に運行しています。": "vc2-place-26-ex",
    "遅延": "vc2-place-27",
    "雨で電車が遅延しています。": "vc2-place-27-ex",
    "運休": "vc2-place-28",
    "台風で電車が運休です。": "vc2-place-28-ex",
    "終電": "vc2-place-29",
    "終電に間に合いました。": "vc2-place-29-ex",
    "始発": "vc2-place-30",
    "始発は朝五時です。": "vc2-place-30-ex",
    "乗り場": "vc2-place-31",
    "降り口": "vc2-place-32",
    "降り口は進行方向の左です。": "vc2-place-32-ex",
    "空港バス": "vc2-place-33",
    "空港バスはどこから出ますか。": "vc2-place-33-ex",
    "リムジンバス": "vc2-place-34",
    "リムジンバスを予約しました。": "vc2-place-34-ex",
    "フェリー": "vc2-place-35",
    "島へはフェリーで行きます。": "vc2-place-35-ex",
    "船": "vc2-place-36",
    "大きな船が港に着きました。": "vc2-place-36-ex",
    "地下街": "vc2-place-37",
    "地下街でお土産を探します。": "vc2-place-37-ex",
    "商店街": "vc2-place-38",
    "商店街をぶらぶら歩きます。": "vc2-place-38-ex",
    "お城": "vc2-place-39",
    "大阪城は立派なお城です。": "vc2-place-39-ex",
    "美術館": "vc2-place-40",
    "美術館は月曜日が休みです。": "vc2-place-40-ex",
    "博物館": "vc2-place-41",
    "歴史博物館に行ってみたいです。": "vc2-place-41-ex",
    "水族館": "vc2-place-42",
    "水族館でイルカを見ました。": "vc2-place-42-ex",
    "動物園": "vc2-place-43",
    "子供と動物園へ行きます。": "vc2-place-43-ex",
    "展望台": "vc2-place-44",
    "展望台から夜景がきれいです。": "vc2-place-44-ex",
    "夜景": "vc2-place-45",
    "東京タワーの夜景を見たいです。": "vc2-place-45-ex",
    "銭湯": "vc2-place-46",
    "地元の銭湯で疲れを取ります。": "vc2-place-46-ex",
    "案内所": "vc2-place-47",
    "観光案内所で地図をもらいました。": "vc2-place-47-ex",
    "税関": "vc2-place-48",
    "税関で申告する物はありますか。": "vc2-place-48-ex",
    "搭乗口": "vc2-place-49",
    "搭乗券": "vc2-place-50",
    "搭乗券を見せてください。": "vc2-place-50-ex",
    "泣く": "vc2-verb-06",
    "映画を見て泣きました。": "vc2-verb-06-ex",
    "怒る": "vc2-verb-07",
    "母は遅刻を怒りました。": "vc2-verb-07-ex",
    "泳ぐ": "vc2-verb-08",
    "海で泳ぐのが好きです。": "vc2-verb-08-ex",
    "飛ぶ": "vc2-verb-09",
    "飛行機が空を飛びます。": "vc2-verb-09-ex",
    "登る": "vc2-verb-10",
    "山に登る準備をします。": "vc2-verb-10-ex",
    "曲がる": "vc2-verb-11",
    "止まる": "vc2-verb-12",
    "バスが駅前に止まります。": "vc2-verb-12-ex",
    "動く": "vc2-verb-13",
    "このエスカレーターは動いていますか。": "vc2-verb-13-ex",
    "始まる": "vc2-verb-14",
    "映画は七時に始まります。": "vc2-verb-14-ex",
    "終わる": "vc2-verb-15",
    "会議は五時に終わります。": "vc2-verb-15-ex",
    "続く": "vc2-verb-16",
    "雨が三日間続いています。": "vc2-verb-16-ex",
    "変わる": "vc2-verb-17",
    "天気が急に変わりました。": "vc2-verb-17-ex",
    "間に合う": "vc2-verb-18",
    "九時の電車に間に合いました。": "vc2-verb-18-ex",
    "遅れる": "vc2-verb-19",
    "会議に遅れてしまいました。": "vc2-verb-19-ex",
    "急ぐ": "vc2-verb-20",
    "時間がないので急ぎます。": "vc2-verb-20-ex",
    "試験まで頑張ります。": "vc2-verb-21-ex",
    "手伝う": "vc2-verb-22",
    "荷物を運ぶのを手伝います。": "vc2-verb-22-ex",
    "教える": "vc2-verb-23",
    "駅への道を教えてください。": "vc2-verb-23-ex",
    "習う": "vc2-verb-24",
    "日本語を習っています。": "vc2-verb-24-ex",
    "練習する": "vc2-verb-25",
    "毎日発音を練習します。": "vc2-verb-25-ex",
    "勉強する": "vc2-verb-26",
    "日曜日は図書館で勉強します。": "vc2-verb-26-ex",
    "答える": "vc2-verb-27",
    "先生の質問に答えます。": "vc2-verb-27-ex",
    "質問する": "vc2-verb-28",
    "店員に値段を質問しました。": "vc2-verb-28-ex",
    "頼む": "vc2-verb-29",
    "彼にホテルの予約を頼みました。": "vc2-verb-29-ex",
    "決める": "vc2-verb-30",
    "行き先を決めましょう。": "vc2-verb-30-ex",
    "選ぶ": "vc2-verb-31",
    "好きな色を選んでください。": "vc2-verb-31-ex",
    "比べる": "vc2-verb-32",
    "二つのホテルを比べます。": "vc2-verb-32-ex",
    "調べる": "vc2-verb-33",
    "時刻表で時間を調べます。": "vc2-verb-33-ex",
    "確かめる": "vc2-verb-34",
    "出発時間を確かめます。": "vc2-verb-34-ex",
    "説明する": "vc2-verb-35",
    "使い方を説明します。": "vc2-verb-35-ex",
    "連絡する": "vc2-verb-36",
    "着いたら連絡します。": "vc2-verb-36-ex",
    "予約する": "vc2-verb-37",
    "レストランを予約しました。": "vc2-verb-37-ex",
    "注文する": "vc2-verb-38",
    "ラーメンを注文します。": "vc2-verb-38-ex",
    "案内する": "vc2-verb-39",
    "町を案内します。": "vc2-verb-39-ex",
    "招待する": "vc2-verb-40",
    "友達を夕食に招待しました。": "vc2-verb-40-ex",
    "紹介する": "vc2-verb-41",
    "友達に彼女を紹介します。": "vc2-verb-41-ex",
    "相談する": "vc2-verb-42",
    "店長に相談してみます。": "vc2-verb-42-ex",
    "準備する": "vc2-verb-43",
    "旅行の荷物を準備します。": "vc2-verb-43-ex",
    "部屋を片付けました。": "vc2-verb-44-ex",
    "ゴミをここに捨てないでください。": "vc2-verb-45-ex",
    "拾う": "vc2-verb-46",
    "道で財布を拾いました。": "vc2-verb-46-ex",
    "落とす": "vc2-verb-47",
    "スマホを落としてしまいました。": "vc2-verb-47-ex",
    "直す": "vc2-verb-48",
    "壊れた傘を直してもらいます。": "vc2-verb-48-ex",
    "運ぶ": "vc2-verb-49",
    "荷物を部屋まで運びます。": "vc2-verb-49-ex",
    "押す": "vc2-verb-50",
    "薄い": "vc2-adj-06",
    "薄いスライスにしてください。": "vc2-adj-06-ex",
    "濃い": "vc2-adj-07",
    "濃いコーヒーが好きです。": "vc2-adj-07-ex",
    "若い": "vc2-adj-08",
    "彼はまだ若いです。": "vc2-adj-08-ex",
    "強い": "vc2-adj-09",
    "このお酒は強いです。": "vc2-adj-09-ex",
    "弱い": "vc2-adj-10",
    "体が弱いので風邪をひきやすいです。": "vc2-adj-10-ex",
    "明るい": "vc2-adj-11",
    "この部屋は明るくて広いです。": "vc2-adj-11-ex",
    "暗い": "vc2-adj-12",
    "外はもう暗いです。": "vc2-adj-12-ex",
    "太い": "vc2-adj-13",
    "太い麺のラーメンが好きです。": "vc2-adj-13-ex",
    "細い": "vc2-adj-14",
    "細い道をまっすぐ行きます。": "vc2-adj-14-ex",
    "丸い": "vc2-adj-15",
    "丸いテーブルを予約しました。": "vc2-adj-15-ex",
    "四角い": "vc2-adj-16",
    "四角い箱に入っています。": "vc2-adj-16-ex",
    "深い": "vc2-adj-17",
    "この川は思ったより深いです。": "vc2-adj-17-ex",
    "浅い": "vc2-adj-18",
    "この辺りの海は浅いです。": "vc2-adj-18-ex",
    "長い": "vc2-adj-19",
    "新幹線の旅は長いですか。": "vc2-adj-19-ex",
    "短い": "vc2-adj-20",
    "短い休みですが、旅行します。": "vc2-adj-20-ex",
    "低い": "vc2-adj-21",
    "この椅子は少し低いです。": "vc2-adj-21-ex",
    "珍しい": "vc2-adj-22",
    "この果物は珍しいですか。": "vc2-adj-22-ex",
    "素晴らしい": "vc2-adj-23",
    "素晴らしい景色ですね。": "vc2-adj-23-ex",
    "凄い": "vc2-adj-24",
    "この店の行列は凄いですね。": "vc2-adj-24-ex",
    "大変": "vc2-adj-25",
    "毎日残業で大変です。": "vc2-adj-25-ex",
    "危険": "vc2-adj-26",
    "ここで泳ぐのは危険です。": "vc2-adj-26-ex",
    "清潔": "vc2-adj-27",
    "このホテルは清潔で気持ちがいいです。": "vc2-adj-27-ex",
    "汚い": "vc2-adj-28",
    "トイレが少し汚いです。": "vc2-adj-28-ex",
    "綺麗": "vc2-adj-29",
    "部屋が綺麗になりました。": "vc2-adj-29-ex",
    "美しい紅葉を見ました。": "vc2-adj-30-ex",
    "格好いい": "vc2-adj-31",
    "このバイクは格好いいですね。": "vc2-adj-31-ex",
    "真面目": "vc2-adj-32",
    "彼はとても真面目な学生です。": "vc2-adj-32-ex",
    "丁寧": "vc2-adj-33",
    "丁寧な説明ありがとうございます。": "vc2-adj-33-ex",
    "親切": "vc2-adj-34",
    "店員が親切に教えてくれました。": "vc2-adj-34-ex",
    "熱心": "vc2-adj-35",
    "彼は熱心に勉強しています。": "vc2-adj-35-ex",
    "得意": "vc2-adj-36",
    "私は料理が得意です。": "vc2-adj-36-ex",
    "苦手": "vc2-adj-37",
    "私は辛い物が苦手です。": "vc2-adj-37-ex",
    "必要": "vc2-adj-38",
    "十分": "vc2-adj-39",
    "時間は十分あります。": "vc2-adj-39-ex",
    "無理": "vc2-adj-40",
    "一日で全部は無理です。": "vc2-adj-40-ex",
    "可能": "vc2-adj-41",
    "カード払いは可能ですか。": "vc2-adj-41-ex",
    "特別": "vc2-adj-42",
    "特別な日なので予約しました。": "vc2-adj-42-ex",
    "普通": "vc2-adj-43",
    "普通の席で十分です。": "vc2-adj-43-ex",
    "同じ": "vc2-adj-44",
    "同じものをください。": "vc2-adj-44-ex",
    "楽": "vc2-adj-45",
    "スマホ決済は楽です。": "vc2-adj-45-ex",
    "きつい": "vc2-adj-46",
    "この靴は少しきついです。": "vc2-adj-46-ex",
    "硬い": "vc2-adj-47",
    "このパンは硬いです。": "vc2-adj-47-ex",
    "柔らかい": "vc2-adj-48",
    "この肉は柔らかくて美味しいです。": "vc2-adj-48-ex",
    "おかしい": "vc2-adj-49",
    "この機械の音がおかしいです。": "vc2-adj-49-ex",
    "素敵": "vc2-adj-50",
    "素敵なカフェを見つけました。": "vc2-adj-50-ex",
    "今年もよろしくお願いします。": "vc2-time-06-ex",
    "毎週": "vc2-time-07",
    "毎週日曜日に掃除します。": "vc2-time-07-ex",
    "毎月": "vc2-time-08",
    "毎月家賃を払います。": "vc2-time-08-ex",
    "毎年": "vc2-time-09",
    "毎年夏に海へ行きます。": "vc2-time-09-ex",
    "毎朝": "vc2-time-10",
    "毎朝コーヒーを飲みます。": "vc2-time-10-ex",
    "毎晩": "vc2-time-11",
    "毎晩十一時に寝ます。": "vc2-time-11-ex",
    "今月": "vc2-time-12",
    "今月の予定を確認します。": "vc2-time-12-ex",
    "来月日本へ旅行します。": "vc2-time-13-ex",
    "先月": "vc2-time-14",
    "先月新しいスマホを買いました。": "vc2-time-14-ex",
    "今晩": "vc2-time-15",
    "今晩は外で食べましょう。": "vc2-time-15-ex",
    "昨夜": "vc2-time-16",
    "昨夜はよく眠れませんでした。": "vc2-time-16-ex",
    "今朝": "vc2-time-17",
    "今朝は雨が降っていました。": "vc2-time-17-ex",
    "深夜": "vc2-time-18",
    "深夜のコンビニは空いています。": "vc2-time-18-ex",
    "平日": "vc2-time-19",
    "平日は仕事で忙しいです。": "vc2-time-19-ex",
    "祝日": "vc2-time-20",
    "祝日はどこも混んでいます。": "vc2-time-20-ex",
    "休日": "vc2-time-21",
    "休日はカフェで本を読みます。": "vc2-time-21-ex",
    "連休": "vc2-time-22",
    "連休に大阪へ行きます。": "vc2-time-22-ex",
    "週末": "vc2-time-23",
    "週末は家でゆっくりします。": "vc2-time-23-ex",
    "年末": "vc2-time-24",
    "年末はどこも込んでいます。": "vc2-time-24-ex",
    "年始": "vc2-time-25",
    "年始の営業時間を確認します。": "vc2-time-25-ex",
    "正月": "vc2-time-26",
    "正月は実家で過ごします。": "vc2-time-26-ex",
    "季節": "vc2-time-27",
    "今は花見の季節です。": "vc2-time-27-ex",
    "春": "vc2-time-28",
    "春は桜がきれいです。": "vc2-time-28-ex",
    "夏": "vc2-time-29",
    "夏はかき氷が食べたくなります。": "vc2-time-29-ex",
    "秋": "vc2-time-30",
    "秋は紅葉がきれいです。": "vc2-time-30-ex",
    "冬": "vc2-time-31",
    "冬はスキーに行きます。": "vc2-time-31-ex",
    "梅雨": "vc2-time-32",
    "六月は梅雨で蒸し暑いです。": "vc2-time-32-ex",
    "何月": "vc2-time-33",
    "花火大会は何月ですか。": "vc2-time-33-ex",
    "何日": "vc2-time-34",
    "何曜日": "vc2-time-35",
    "明日は何曜日ですか。": "vc2-time-35-ex",
    "正午": "vc2-time-36",
    "正午にチェックアウトします。": "vc2-time-36-ex",
    "真夜中": "vc2-time-37",
    "真夜中に目が覚めました。": "vc2-time-37-ex",
    "一日中": "vc2-time-38",
    "一日中ホテルで休みました。": "vc2-time-38-ex",
    "一時間": "vc2-time-39",
    "一時間ほど待ちました。": "vc2-time-39-ex",
    "半時間": "vc2-time-40",
    "半時間で着きます。": "vc2-time-40-ex",
    "三十分": "vc2-time-41",
    "駅まで三十分かかります。": "vc2-time-41-ex",
    "一週間": "vc2-time-42",
    "一週間日本にいます。": "vc2-time-42-ex",
    "一か月": "vc2-time-43",
    "一か月ほど留学します。": "vc2-time-43-ex",
    "一年": "vc2-time-44",
    "一年で日本語が上手になりました。": "vc2-time-44-ex",
    "何時間": "vc2-time-45",
    "大阪から何時間かかりますか。": "vc2-time-45-ex",
    "最近": "vc2-time-46",
    "最近、早起きをしています。": "vc2-time-46-ex",
    "将来": "vc2-time-47",
    "将来、日本で働きたいです。": "vc2-time-47-ex",
    "最初": "vc2-time-48",
    "最初に駅で待ち合わせます。": "vc2-time-48-ex",
    "最後": "vc2-time-49",
    "最後にデザートを頼みます。": "vc2-time-49-ex",
    "時々": "vc2-time-50",
    "時々ラーメンを食べます。": "vc2-time-50-ex",
    "浴場": "vc2-home-06",
    "浴場は朝六時からです。": "vc2-home-06-ex",
    "大浴場": "vc2-home-07",
    "大浴場でゆっくり疲れを取ります。": "vc2-home-07-ex",
    "露天風呂": "vc2-home-08",
    "露天風呂から山が見えます。": "vc2-home-08-ex",
    "脱衣所": "vc2-home-09",
    "脱衣所に鍵があります。": "vc2-home-09-ex",
    "桶": "vc2-home-10",
    "桶にお湯を入れて体を洗います。": "vc2-home-10-ex",
    "女湯": "vc2-home-11",
    "女湯は二階にあります。": "vc2-home-11-ex",
    "男湯": "vc2-home-12",
    "男湯は廊下の奥です。": "vc2-home-12-ex",
    "館内着": "vc2-home-13",
    "館内着に着替えて食事します。": "vc2-home-13-ex",
    "民宿": "vc2-home-14",
    "海辺の民宿に泊まりました。": "vc2-home-14-ex",
    "貸切": "vc2-home-15",
    "貸切の温泉に入れます。": "vc2-home-15-ex",
    "宿泊": "vc2-home-16",
    "宿泊は二泊三日です。": "vc2-home-16-ex",
    "一泊": "vc2-home-17",
    "一泊二日の旅行を計画します。": "vc2-home-17-ex",
    "連泊": "vc2-home-18",
    "連泊の予約はできますか。": "vc2-home-18-ex",
    "素泊まり": "vc2-home-19",
    "素泊まりのプランを選びました。": "vc2-home-19-ex",
    "朝食付き": "vc2-home-20",
    "朝食付きの宿を探しています。": "vc2-home-20-ex",
    "夕食付き": "vc2-home-21",
    "夕食付きの温泉旅館は人気です。": "vc2-home-21-ex",
    "食事処": "vc2-home-22",
    "食事処は一階にあります。": "vc2-home-22-ex",
    "大広間": "vc2-home-23",
    "大広間で夕食を召し上がります。": "vc2-home-23-ex",
    "個室": "vc2-home-24",
    "個室の食事処を予約しました。": "vc2-home-24-ex",
    "部屋着": "vc2-home-25",
    "部屋着に着替えてくつろぎます。": "vc2-home-25-ex",
    "湯上がり": "vc2-home-26",
    "湯上がりに冷たい牛乳を飲みます。": "vc2-home-26-ex",
    "下足箱": "vc2-home-27",
    "玄関の下足箱に靴を入れます。": "vc2-home-27-ex",
    "スイッチ": "vc2-home-28",
    "スイッチは壁の横にあります。": "vc2-home-28-ex",
    "コンセント": "vc2-home-29",
    "ベッドの横にコンセントがあります。": "vc2-home-29-ex",
    "充電器": "vc2-home-30",
    "充電器を忘れてしまいました。": "vc2-home-30-ex",
    "ドライヤー": "vc2-home-31",
    "ドライヤーはフロントで借りられます。": "vc2-home-31-ex",
    "ハンガー": "vc2-home-32",
    "クローゼットにハンガーがあります。": "vc2-home-32-ex",
    "鏡": "vc2-home-33",
    "洗面所の鏡が大きいです。": "vc2-home-33-ex",
    "引き出し": "vc2-home-34",
    "机の引き出しに鍵があります。": "vc2-home-34-ex",
    "押し入れ": "vc2-home-35",
    "布団は押し入れにしまいます。": "vc2-home-35-ex",
    "床": "vc2-home-36",
    "足が冷たいので床に座ります。": "vc2-home-36-ex",
    "天井": "vc2-home-37",
    "天井に大きな照明があります。": "vc2-home-37-ex",
    "壁": "vc2-home-38",
    "壁に絵が掛けてあります。": "vc2-home-38-ex",
    "屋根": "vc2-home-39",
    "古い屋根が立派です。": "vc2-home-39-ex",
    "ベランダ": "vc2-home-40",
    "ベランダから海が見えます。": "vc2-home-40-ex",
    "廊下": "vc2-home-41",
    "廊下は静かに歩いてください。": "vc2-home-41-ex",
    "浴槽": "vc2-home-42",
    "浴槽のお湯を抜きます。": "vc2-home-42-ex",
    "蛇口": "vc2-home-43",
    "蛇口をしっかり閉めてください。": "vc2-home-43-ex",
    "排水口": "vc2-home-44",
    "排水口に髪の毛が詰まりました。": "vc2-home-44-ex",
    "カビ": "vc2-home-45",
    "浴室にカビが生えています。": "vc2-home-45-ex",
    "湿気": "vc2-home-46",
    "梅雨は湿気が多いです。": "vc2-home-46-ex",
    "日当たり": "vc2-home-47",
    "この部屋は日当たりがいいです。": "vc2-home-47-ex",
    "換気": "vc2-home-48",
    "窓を開けて換気します。": "vc2-home-48-ex",
    "食器": "vc2-home-49",
    "食器を台所に下げます。": "vc2-home-49-ex",
    "茶碗": "vc2-home-50",
    "茶碗にご飯をよそいます。": "vc2-home-50-ex",
    "便秘": "vc2-health-06",
    "便秘気味でお腹が張っています。": "vc2-health-06-ex",
    "食欲": "vc2-health-07",
    "今日は食欲がありません。": "vc2-health-07-ex",
    "不眠": "vc2-health-08",
    "旅行中で不眠になっています。": "vc2-health-08-ex",
    "倦怠感": "vc2-health-09",
    "朝から倦怠感があります。": "vc2-health-09-ex",
    "脱水": "vc2-health-10",
    "脱水症状に注意してください。": "vc2-health-10-ex",
    "火傷": "vc2-health-11",
    "指を火傷しました。": "vc2-health-11-ex",
    "骨折": "vc2-health-12",
    "足を骨折したかもしれません。": "vc2-health-12-ex",
    "打撲": "vc2-health-13",
    "転んで膝を打撲しました。": "vc2-health-13-ex",
    "切り傷": "vc2-health-14",
    "指に切り傷があります。": "vc2-health-14-ex",
    "擦り傷": "vc2-health-15",
    "膝に擦り傷を作りました。": "vc2-health-15-ex",
    "虫刺され": "vc2-health-16",
    "腕が虫刺されで赤いです。": "vc2-health-16-ex",
    "日焼け": "vc2-health-17",
    "海で日焼けしました。": "vc2-health-17-ex",
    "熱中症": "vc2-health-18",
    "夏は熱中症に気をつけてください。": "vc2-health-18-ex",
    "食中毒": "vc2-health-19",
    "生の魚で食中毒になったかもしれません。": "vc2-health-19-ex",
    "インフルエンザ": "vc2-health-20",
    "インフルエンザの検査をします。": "vc2-health-20-ex",
    "肺炎": "vc2-health-21",
    "肺炎の疑いがあります。": "vc2-health-21-ex",
    "喘息": "vc2-health-22",
    "子供のころ喘息でした。": "vc2-health-22-ex",
    "花粉症": "vc2-health-23",
    "春は花粉症でつらいです。": "vc2-health-23-ex",
    "痛み止め": "vc2-health-24",
    "解熱剤": "vc2-health-25",
    "解熱剤はありますか。": "vc2-health-25-ex",
    "風邪薬": "vc2-health-26",
    "胃薬": "vc2-health-27",
    "胃薬を飲んで休みます。": "vc2-health-27-ex",
    "絆創膏": "vc2-health-28",
    "絆創膏を貼ってもらえますか。": "vc2-health-28-ex",
    "包帯": "vc2-health-29",
    "包帯を巻いてもらいました。": "vc2-health-29-ex",
    "消毒液": "vc2-health-30",
    "消毒液で傷を洗います。": "vc2-health-30-ex",
    "体温計": "vc2-health-31",
    "体温計で熱を測ります。": "vc2-health-31-ex",
    "血圧": "vc2-health-32",
    "血圧を測ってもらえますか。": "vc2-health-32-ex",
    "呼吸": "vc2-health-33",
    "呼吸が苦しくなりました。": "vc2-health-33-ex",
    "意識": "vc2-health-34",
    "意識がはっきりしています。": "vc2-health-34-ex",
    "検査": "vc2-health-35",
    "血液検査をお願いします。": "vc2-health-35-ex",
    "診断": "vc2-health-36",
    "お医者さんの診断を聞きます。": "vc2-health-36-ex",
    "治療": "vc2-health-37",
    "治療は三日かかります。": "vc2-health-37-ex",
    "手術": "vc2-health-38",
    "手術の必要はありません。": "vc2-health-38-ex",
    "退院": "vc2-health-39",
    "明日退院できます。": "vc2-health-39-ex",
    "通院": "vc2-health-40",
    "来週も通院してください。": "vc2-health-40-ex",
    "夜間救急": "vc2-health-41",
    "夜間救急は駅の隣にあります。": "vc2-health-41-ex",
    "救急外来": "vc2-health-42",
    "救急外来で診てもらいました。": "vc2-health-42-ex",
    "診療": "vc2-health-43",
    "休日も診療しています。": "vc2-health-43-ex",
    "問診票": "vc2-health-44",
    "問診票に記入してください。": "vc2-health-44-ex",
    "診察券": "vc2-health-45",
    "初めてなので診察券を作ります。": "vc2-health-45-ex",
    "紛失": "vc2-health-46",
    "パスポートの紛失に気をつけてください。": "vc2-health-46-ex",
    "盗難": "vc2-health-47",
    "盗難に遭ったら警察に届けます。": "vc2-health-47-ex",
    "事故": "vc2-health-48",
    "駅で事故があったようです。": "vc2-health-48-ex",
    "災害": "vc2-health-49",
    "災害のときはまず安全を確認します。": "vc2-health-49-ex",
    "避難": "vc2-health-50",
    "近くの学校に避難してください。": "vc2-health-50-ex",
    "親戚": "vc2-people-06",
    "お正月に親戚が集まります。": "vc2-people-06-ex",
    "いとこ": "vc2-people-07",
    "いとこと映画を見に行きました。": "vc2-people-07-ex",
    "甥": "vc2-people-08",
    "甥は五歳になりました。": "vc2-people-08-ex",
    "姪": "vc2-people-09",
    "姪は東京で働いています。": "vc2-people-09-ex",
    "孫": "vc2-people-10",
    "孫と公園で遊びます。": "vc2-people-10-ex",
    "兄弟": "vc2-people-11",
    "兄弟は三人います。": "vc2-people-11-ex",
    "姉妹": "vc2-people-12",
    "姉妹でカフェを開きました。": "vc2-people-12-ex",
    "長男": "vc2-people-13",
    "彼は家の長男です。": "vc2-people-13-ex",
    "長女": "vc2-people-14",
    "私が三人姉妹の長女です。": "vc2-people-14-ex",
    "末っ子": "vc2-people-15",
    "弟は四人兄弟の末っ子です。": "vc2-people-15-ex",
    "夫婦": "vc2-people-16",
    "あの夫婦は仲がいいです。": "vc2-people-16-ex",
    "婚約者": "vc2-people-17",
    "婚約者と指輪を選びました。": "vc2-people-17-ex",
    "新郎": "vc2-people-18",
    "新郎は緊張していました。": "vc2-people-18-ex",
    "新婦": "vc2-people-19",
    "新婦は白いドレスを着ています。": "vc2-people-19-ex",
    "親友": "vc2-people-20",
    "彼は私の親友です。": "vc2-people-20-ex",
    "彼": "vc2-people-21",
    "彼は料理が上手です。": "vc2-people-21-ex",
    "私は日本語を勉強しています。": "vc2-people-22-ex",
    "僕": "vc2-people-23",
    "僕は学生です。": "vc2-people-23-ex",
    "あなたは何が好きですか。": "vc2-people-24-ex",
    "みんな": "vc2-people-25",
    "みんなで朝ご飯を食べます。": "vc2-people-25-ex",
    "皆さん": "vc2-people-26",
    "皆さん、こちらへどうぞ。": "vc2-people-26-ex",
    "弁護士": "vc2-people-27",
    "弁護士に相談したほうがいいです。": "vc2-people-27-ex",
    "会計士": "vc2-people-28",
    "会計士が書類を確認します。": "vc2-people-28-ex",
    "エンジニア": "vc2-people-29",
    "エンジニアとして働いています。": "vc2-people-29-ex",
    "デザイナー": "vc2-people-30",
    "デザイナーにチラシを頼みました。": "vc2-people-30-ex",
    "作家": "vc2-people-31",
    "好きな作家の本を読みます。": "vc2-people-31-ex",
    "画家": "vc2-people-32",
    "画家が描いた絵を買いました。": "vc2-people-32-ex",
    "歌手": "vc2-people-33",
    "有名な歌手のコンサートに行きます。": "vc2-people-33-ex",
    "俳優": "vc2-people-34",
    "好きな俳優がテレビに出ています。": "vc2-people-34-ex",
    "芸人": "vc2-people-35",
    "大阪の芸人が大好きです。": "vc2-people-35-ex",
    "運転手": "vc2-people-36",
    "タクシーの運転手に道を聞きます。": "vc2-people-36-ex",
    "社員": "vc2-people-37",
    "新しい社員が入りました。": "vc2-people-37-ex",
    "部長": "vc2-people-38",
    "部長に報告書を出します。": "vc2-people-38-ex",
    "課長": "vc2-people-39",
    "係員": "vc2-people-40",
    "係員に声をかけてください。": "vc2-people-40-ex",
    "ガイド": "vc2-people-41",
    "日本語のガイドを頼みました。": "vc2-people-41-ex",
    "通訳": "vc2-people-42",
    "通訳を一人お願いします。": "vc2-people-42-ex",
    "翻訳者": "vc2-people-43",
    "翻訳者に資料を訳してもらいます。": "vc2-people-43-ex",
    "留学生": "vc2-people-44",
    "留学生に日本語を教えています。": "vc2-people-44-ex",
    "参加者": "vc2-people-45",
    "参加者は二十人です。": "vc2-people-45-ex",
    "隣人": "vc2-people-46",
    "隣人に挨拶をします。": "vc2-people-46-ex",
    "友人": "vc2-people-47",
    "友人から手紙が届きました。": "vc2-people-47-ex",
    "同級生": "vc2-people-48",
    "高校の同級生に会いました。": "vc2-people-48-ex",
    "性格": "vc2-people-49",
    "彼は明るい性格です。": "vc2-people-49-ex",
    "趣味": "vc2-people-50",
    "私の趣味は旅行です。": "vc2-people-50-ex",
    "求人": "vc2-work-06",
    "新しい求人を探しています。": "vc2-work-06-ex",
    "応募": "vc2-work-07",
    "その仕事に応募します。": "vc2-work-07-ex",
    "採用": "vc2-work-08",
    "採用の連絡が来ました。": "vc2-work-08-ex",
    "内定": "vc2-work-09",
    "内定をいただきました。": "vc2-work-09-ex",
    "研修": "vc2-work-10",
    "入社後に研修があります。": "vc2-work-10-ex",
    "部署": "vc2-work-11",
    "営業の部署に配属されました。": "vc2-work-11-ex",
    "役職": "vc2-work-12",
    "役職は何ですか。": "vc2-work-12-ex",
    "代表": "vc2-work-13",
    "代表として会議に出ます。": "vc2-work-13-ex",
    "経営": "vc2-work-14",
    "父は小さな会社を経営しています。": "vc2-work-14-ex",
    "売上": "vc2-work-15",
    "今月の売上は伸びました。": "vc2-work-15-ex",
    "利益": "vc2-work-16",
    "利益を計算します。": "vc2-work-16-ex",
    "経費": "vc2-work-17",
    "出張の経費を精算します。": "vc2-work-17-ex",
    "支出": "vc2-work-18",
    "無駄な支出を減らします。": "vc2-work-18-ex",
    "収入": "vc2-work-19",
    "今月の収入を確認します。": "vc2-work-19-ex",
    "税金": "vc2-work-20",
    "税金の申告をします。": "vc2-work-20-ex",
    "会計": "vc2-work-21",
    "会計の仕事を任されています。": "vc2-work-21-ex",
    "報告": "vc2-work-22",
    "結果を上司に報告します。": "vc2-work-22-ex",
    "確認": "vc2-work-23",
    "内容をよく確認してください。": "vc2-work-23-ex",
    "承認": "vc2-work-24",
    "上司の承認が必要です。": "vc2-work-24-ex",
    "議事録": "vc2-work-25",
    "会議の議事録をまとめます。": "vc2-work-25-ex",
    "日程": "vc2-work-26",
    "出張の日程を調整します。": "vc2-work-26-ex",
    "進捗": "vc2-work-27",
    "プロジェクトの進捗を確認します。": "vc2-work-27-ex",
    "課題": "vc2-work-28",
    "今の課題を整理します。": "vc2-work-28-ex",
    "対応": "vc2-work-29",
    "お客様の問い合わせに対応します。": "vc2-work-29-ex",
    "対策": "vc2-work-30",
    "問題の対策を考えます。": "vc2-work-30-ex",
    "改善": "vc2-work-31",
    "サービスの改善に取り組みます。": "vc2-work-31-ex",
    "提案": "vc2-work-32",
    "新しい提案を出しました。": "vc2-work-32-ex",
    "企画": "vc2-work-33",
    "新しい企画を考えています。": "vc2-work-33-ex",
    "計画": "vc2-work-34",
    "旅行の計画を立てます。": "vc2-work-34-ex",
    "実行": "vc2-work-35",
    "計画を実行に移します。": "vc2-work-35-ex",
    "作業": "vc2-work-36",
    "この作業は一時間かかります。": "vc2-work-36-ex",
    "業務": "vc2-work-37",
    "業務の引き継ぎをします。": "vc2-work-37-ex",
    "担当": "vc2-work-38",
    "私がこの件の担当です。": "vc2-work-38-ex",
    "責任": "vc2-work-39",
    "責任を持って仕事をします。": "vc2-work-39-ex",
    "評価": "vc2-work-40",
    "今年の評価は良かったです。": "vc2-work-40-ex",
    "出勤": "vc2-work-41",
    "朝九時に出勤します。": "vc2-work-41-ex",
    "退勤": "vc2-work-42",
    "六時に退勤します。": "vc2-work-42-ex",
    "遅刻": "vc2-work-43",
    "遅刻しないでください。": "vc2-work-43-ex",
    "有給": "vc2-work-44",
    "明日は有給を取ります。": "vc2-work-44-ex",
    "休暇": "vc2-work-45",
    "来月休暇を取る予定です。": "vc2-work-45-ex",
    "転職": "vc2-work-46",
    "転職を考えています。": "vc2-work-46-ex",
    "昇進": "vc2-work-47",
    "彼は課長に昇進しました。": "vc2-work-47-ex",
    "メッセージ": "vc2-work-48",
    "お礼のメッセージを送ります。": "vc2-work-48-ex",
    "アカウント": "vc2-work-49",
    "新しいアカウントを作りました。": "vc2-work-49-ex",
    "ダウンロード": "vc2-work-50",
    "資料をダウンロードします。": "vc2-work-50-ex",
    "天丼": "vc3-food-06",
    "天丼のタレを別にできますか。": "vc3-food-06-ex",
    "親子丼": "vc3-food-07",
    "親子丼の卵は半熟でお願いします。": "vc3-food-07-ex",
    "牛丼": "vc3-food-08",
    "牛丼を並盛で一つください。": "vc3-food-08-ex",
    "カツ丼": "vc3-food-09",
    "カツ丼のご飯を少なめにできますか。": "vc3-food-09-ex",
    "うな丼": "vc3-food-10",
    "うな丼のタレは少なめでお願いします。": "vc3-food-10-ex",
    "ちらし寿司": "vc3-food-11",
    "ちらし寿司はいかがですか。": "vc3-food-11-ex",
    "にぎり寿司": "vc3-food-12",
    "にぎり寿司の盛り合わせをください。": "vc3-food-12-ex",
    "巻き寿司": "vc3-food-13",
    "海鮮巻き寿司はありますか。": "vc3-food-13-ex",
    "おでん": "vc3-food-14",
    "おでんの大根と卵をください。": "vc3-food-14-ex",
    "すき焼き": "vc3-food-15",
    "すき焼きは二人前からですか。": "vc3-food-15-ex",
    "しゃぶしゃぶ": "vc3-food-16",
    "しゃぶしゃぶの食べ放題はありますか。": "vc3-food-16-ex",
    "焼肉": "vc3-food-17",
    "焼肉はカルビとハラミをください。": "vc3-food-17-ex",
    "ホルモン": "vc3-food-18",
    "ホルモンは塩でお願いします。": "vc3-food-18-ex",
    "から揚げ": "vc3-food-19",
    "から揚げのテイクアウトはできますか。": "vc3-food-19-ex",
    "コロッケ": "vc3-food-20",
    "揚げたてのコロッケを二つください。": "vc3-food-20-ex",
    "メンチカツ": "vc3-food-21",
    "メンチカツは揚げ時間が何分ですか。": "vc3-food-21-ex",
    "ハンバーグ": "vc3-food-22",
    "ハンバーグを和風ソースでお願いします。": "vc3-food-22-ex",
    "オムライス": "vc3-food-23",
    "オムライスのケチャップは少なめでお願いします。": "vc3-food-23-ex",
    "ハヤシライス": "vc3-food-24",
    "ハヤシライスとサラダのセットをください。": "vc3-food-24-ex",
    "チャーハン": "vc3-food-25",
    "チャーハンの大盛りはできますか。": "vc3-food-25-ex",
    "焼きそば": "vc3-food-26",
    "焼きそばをソース多めでお願いします。": "vc3-food-26-ex",
    "そうめん": "vc3-food-27",
    "冷たいそうめんはありますか。": "vc3-food-27-ex",
    "冷やし中華": "vc3-food-28",
    "冷やし中華の胡麻ダレをください。": "vc3-food-28-ex",
    "つけ麺": "vc3-food-29",
    "つけ麺のスープ割りをお願いします。": "vc3-food-29-ex",
    "味玉": "vc3-food-30",
    "味玉トッピングを追加でお願いします。": "vc3-food-30-ex",
    "チャーシュー": "vc3-food-31",
    "チャーシュー麺を大盛りでください。": "vc3-food-31-ex",
    "肉まん": "vc3-food-32",
    "温かい肉まんを一つください。": "vc3-food-32-ex",
    "あんまん": "vc3-food-33",
    "あんまんは中に餡が入っていますか。": "vc3-food-33-ex",
    "焼き芋": "vc3-food-34",
    "今年の焼き芋は甘いですか。": "vc3-food-34-ex",
    "枝豆": "vc3-food-35",
    "枝豆を一皿ください。": "vc3-food-35-ex",
    "冷奴": "vc3-food-36",
    "冷奴に薬味を多めでお願いします。": "vc3-food-36-ex",
    "漬物": "vc3-food-37",
    "自家製の漬物はありますか。": "vc3-food-37-ex",
    "梅干し": "vc3-food-38",
    "おにぎりの梅干しは甘いですか。": "vc3-food-38-ex",
    "明太子": "vc3-food-39",
    "明太子の辛さはどのくらいですか。": "vc3-food-39-ex",
    "いくら": "vc3-food-40",
    "いくら丼を一つください。": "vc3-food-40-ex",
    "うに": "vc3-food-41",
    "生うにの軍艦巻きをください。": "vc3-food-41-ex",
    "エビ": "vc3-food-42",
    "エビアレルギーがありますか。": "vc3-food-42-ex",
    "カニ": "vc3-food-43",
    "カニの身はどこで買えますか。": "vc3-food-43-ex",
    "ホタテ": "vc3-food-44",
    "焼きホタテを二つください。": "vc3-food-44-ex",
    "サバ": "vc3-food-45",
    "サバの味噌煮定食をください。": "vc3-food-45-ex",
    "ブリ": "vc3-food-46",
    "ブリの刺身は人気がありますか。": "vc3-food-46-ex",
    "マグロ": "vc3-food-47",
    "マグロの赤身をください。": "vc3-food-47-ex",
    "サーモン": "vc3-food-48",
    "サーモン寿司を六貫ください。": "vc3-food-48-ex",
    "お茶漬け": "vc3-food-49",
    "締めにお茶漬けをください。": "vc3-food-49-ex",
    "雑炊": "vc3-food-50",
    "お鍋の後の雑炊はできますか。": "vc3-food-50-ex",
    "自動販売機": "vc3-shop-06",
    "この自動販売機は千円札が使えますか。": "vc3-shop-06-ex",
    "釣銭": "vc3-shop-07",
    "釣銭が出ませんでした。": "vc3-shop-07-ex",
    "千円札": "vc3-shop-08",
    "千円札を細かくしてもらえますか。": "vc3-shop-08-ex",
    "一万円札しか持っていません。": "vc3-shop-09-ex",
    "硬貨": "vc3-shop-10",
    "硬貨は使えますか。": "vc3-shop-10-ex",
    "紙幣": "vc3-shop-11",
    "新しい紙幣は使えますか。": "vc3-shop-11-ex",
    "バーゲン": "vc3-shop-12",
    "バーゲンはいつからですか。": "vc3-shop-12-ex",
    "特価": "vc3-shop-13",
    "これは今週の特価品ですか。": "vc3-shop-13-ex",
    "ポイント還元": "vc3-shop-14",
    "ポイント還元は何パーセントですか。": "vc3-shop-14-ex",
    "返金": "vc3-shop-15",
    "返金は現金でもらえますか。": "vc3-shop-15-ex",
    "修理": "vc3-shop-16",
    "修理には何日かかりますか。": "vc3-shop-16-ex",
    "保証書": "vc3-shop-17",
    "保証書は必要ですか。": "vc3-shop-17-ex",
    "取扱説明書": "vc3-shop-18",
    "取扱説明書は箱の中にありますか。": "vc3-shop-18-ex",
    "小売": "vc3-shop-19",
    "小売価格はいくらですか。": "vc3-shop-19-ex",
    "卸売": "vc3-shop-20",
    "卸売市場に行ってみたいです。": "vc3-shop-20-ex",
    "朝市": "vc3-shop-21",
    "朝市は何時から始まりますか。": "vc3-shop-21-ex",
    "露店": "vc3-shop-22",
    "露店で軽食を買いました。": "vc3-shop-22-ex",
    "フリーマーケット": "vc3-shop-23",
    "日曜日のフリーマーケットは楽しいです。": "vc3-shop-23-ex",
    "オークション": "vc3-shop-24",
    "オークションで落札しました。": "vc3-shop-24-ex",
    "レンタル": "vc3-shop-25",
    "自転車のレンタルは一時間いくらですか。": "vc3-shop-25-ex",
    "中古": "vc3-shop-26",
    "中古のカメラを探しています。": "vc3-shop-26-ex",
    "新品": "vc3-shop-27",
    "新品は箱に入っていますか。": "vc3-shop-27-ex",
    "未使用品": "vc3-shop-28",
    "未使用品は返品できますか。": "vc3-shop-28-ex",
    "訳あり品": "vc3-shop-29",
    "訳あり品ですが味は変わりません。": "vc3-shop-29-ex",
    "セット": "vc3-shop-30",
    "セットのほうがお得ですか。": "vc3-shop-30-ex",
    "単品": "vc3-shop-31",
    "単品で買うこともできますか。": "vc3-shop-31-ex",
    "割引率": "vc3-shop-32",
    "割引率は何パーセントですか。": "vc3-shop-32-ex",
    "免税手続き": "vc3-shop-33",
    "免税手続きはどこでできますか。": "vc3-shop-33-ex",
    "入荷待ち": "vc3-shop-34",
    "この商品は入荷待ちですか。": "vc3-shop-34-ex",
    "予約販売": "vc3-shop-35",
    "予約販売は今日までですか。": "vc3-shop-35-ex",
    "限定品": "vc3-shop-36",
    "この限定品は一人一つまでですか。": "vc3-shop-36-ex",
    "記念品": "vc3-shop-37",
    "記念品を選んでもいいですか。": "vc3-shop-37-ex",
    "ノベルティ": "vc3-shop-38",
    "ノベルティはもらえますか。": "vc3-shop-38-ex",
    "サンプル": "vc3-shop-39",
    "化粧品のサンプルをください。": "vc3-shop-39-ex",
    "チラシ": "vc3-shop-40",
    "チラシにクーポンが付いています。": "vc3-shop-40-ex",
    "広告": "vc3-shop-41",
    "この広告の商品はまだありますか。": "vc3-shop-41-ex",
    "看板": "vc3-shop-42",
    "看板に割引と書いてあります。": "vc3-shop-42-ex",
    "ショーウィンドウ": "vc3-shop-43",
    "ショーウィンドウの商品を見せてもらえますか。": "vc3-shop-43-ex",
    "レジ袋": "vc3-shop-44",
    "レジ袋は要りません。": "vc3-shop-44-ex",
    "お届け": "vc3-shop-45",
    "お届けは何日かかりますか。": "vc3-shop-45-ex",
    "代引き": "vc3-shop-46",
    "代引きでもいいですか。": "vc3-shop-46-ex",
    "振込": "vc3-shop-47",
    "振込は今日中にお願いします。": "vc3-shop-47-ex",
    "口座": "vc3-shop-48",
    "口座番号を教えていただけますか。": "vc3-shop-48-ex",
    "キャッシュレス": "vc3-shop-49",
    "キャッシュレスはできますか。": "vc3-shop-49-ex",
    "小売店": "vc3-shop-50",
    "駅前の小売店で買いました。": "vc3-shop-50-ex",
    "特急券": "vc3-place-06",
    "特急券は別に買う必要があります。": "vc3-place-06-ex",
    "乗車位置": "vc3-place-07",
    "ホームの乗車位置を確認してください。": "vc3-place-07-ex",
    "発車時刻": "vc3-place-08",
    "次の発車時刻は何時ですか。": "vc3-place-08-ex",
    "到着時刻": "vc3-place-09",
    "京都への到着時刻を教えてください。": "vc3-place-09-ex",
    "運賃": "vc3-place-10",
    "運賃はいくらですか。": "vc3-place-10-ex",
    "往復切符": "vc3-place-11",
    "往復切符は割引になりますか。": "vc3-place-11-ex",
    "割引きっぷ": "vc3-place-12",
    "週末の割引きっぷはありますか。": "vc3-place-12-ex",
    "夜行バス": "vc3-place-13",
    "夜行バスで大阪に行きます。": "vc3-place-13-ex",
    "高速バス": "vc3-place-14",
    "高速バスの予約はどこでできますか。": "vc3-place-14-ex",
    "路線バス": "vc3-place-15",
    "路線バスで駅まで行けますか。": "vc3-place-15-ex",
    "観光船": "vc3-place-16",
    "観光船のチケットを二枚ください。": "vc3-place-16-ex",
    "遊覧船": "vc3-place-17",
    "遊覧船は一時間ごとに出ます。": "vc3-place-17-ex",
    "離島": "vc3-place-18",
    "離島へ行くフェリーは毎日ありますか。": "vc3-place-18-ex",
    "半島": "vc3-place-19",
    "この半島は景色がきれいです。": "vc3-place-19-ex",
    "山": "vc3-place-20",
    "あの山の頂上まで登りたいです。": "vc3-place-20-ex",
    "川": "vc3-place-21",
    "川に沿って歩きましょう。": "vc3-place-21-ex",
    "湖": "vc3-place-22",
    "湖の周りを自転車で回れますか。": "vc3-place-22-ex",
    "海": "vc3-place-23",
    "海が見える部屋をお願いします。": "vc3-place-23-ex",
    "砂浜": "vc3-place-24",
    "砂浜でゆっくり過ごしたいです。": "vc3-place-24-ex",
    "岬": "vc3-place-25",
    "岬の灯台まで歩いて何分ですか。": "vc3-place-25-ex",
    "滝": "vc3-place-26",
    "滝の音がとても大きいです。": "vc3-place-26-ex",
    "森": "vc3-place-27",
    "森の中は涼しいです。": "vc3-place-27-ex",
    "林": "vc3-place-28",
    "駅の裏に小さな林があります。": "vc3-place-28-ex",
    "高原": "vc3-place-29",
    "高原のホテルに泊まりたいです。": "vc3-place-29-ex",
    "渓谷": "vc3-place-30",
    "渓谷沿いの道は紅葉がきれいです。": "vc3-place-30-ex",
    "遊歩道": "vc3-place-31",
    "遊歩道を三十分ほど散歩しました。": "vc3-place-31-ex",
    "登山道": "vc3-place-32",
    "登山道はぬれていて滑りやすいです。": "vc3-place-32-ex",
    "展望デッキ": "vc3-place-33",
    "展望デッキから富士山が見えます。": "vc3-place-33-ex",
    "城下町": "vc3-place-34",
    "城下町をゆっくり歩いてみたいです。": "vc3-place-34-ex",
    "古民家": "vc3-place-35",
    "古民家を改装したカフェに行きました。": "vc3-place-35-ex",
    "参道": "vc3-place-36",
    "参道の両側にお土産屋が並んでいます。": "vc3-place-36-ex",
    "鳥居": "vc3-place-37",
    "鳥居の前で写真を撮りましょう。": "vc3-place-37-ex",
    "社務所": "vc3-place-38",
    "御守りは社務所で買えます。": "vc3-place-38-ex",
    "御朱印": "vc3-place-39",
    "御朱印帳を持ってきました。": "vc3-place-39-ex",
    "おみくじ": "vc3-place-40",
    "おみくじを引いてみましょうか。": "vc3-place-40-ex",
    "手水舎": "vc3-place-41",
    "手水舎で手を清めます。": "vc3-place-41-ex",
    "五重塔": "vc3-place-42",
    "五重塔は国宝に指定されています。": "vc3-place-42-ex",
    "石段": "vc3-place-43",
    "石段を上ったところに本堂があります。": "vc3-place-43-ex",
    "アーケード": "vc3-place-44",
    "雨の日はアーケードが便利です。": "vc3-place-44-ex",
    "路面電車": "vc3-place-45",
    "路面電車で市内を観光できます。": "vc3-place-45-ex",
    "ケーブルカー": "vc3-place-46",
    "ケーブルカーで山の上まで行きます。": "vc3-place-46-ex",
    "ロープウェイ": "vc3-place-47",
    "ロープウェイの往復券をください。": "vc3-place-47-ex",
    "レンタサイクル": "vc3-place-48",
    "駅の近くでレンタサイクルを借りました。": "vc3-place-48-ex",
    "駐輪場": "vc3-place-49",
    "駐輪場はどこにありますか。": "vc3-place-49-ex",
    "公衆トイレ": "vc3-place-50",
    "公園の公衆トイレはきれいです。": "vc3-place-50-ex",
    "沸く": "vc3-verb-06",
    "お湯が沸きました。": "vc3-verb-06-ex",
    "冷える": "vc3-verb-07",
    "夜は冷えるので上着を持ってください。": "vc3-verb-07-ex",
    "焼く": "vc3-verb-08",
    "魚を焼くいいにおいがします。": "vc3-verb-08-ex",
    "煮る": "vc3-verb-09",
    "大根を柔らかくなるまで煮ます。": "vc3-verb-09-ex",
    "蒸す": "vc3-verb-10",
    "肉まんを五分ほど蒸します。": "vc3-verb-10-ex",
    "混ぜる": "vc3-verb-11",
    "卵と砂糖をよく混ぜてください。": "vc3-verb-11-ex",
    "切る": "vc3-verb-12",
    "複数の野菜を細く切ります。": "vc3-verb-12-ex",
    "割る": "vc3-verb-13",
    "コップを割ってしまいました。": "vc3-verb-13-ex",
    "折る": "vc3-verb-14",
    "紙を半分に折ってください。": "vc3-verb-14-ex",
    "曲げる": "vc3-verb-15",
    "膝を軽く曲げてください。": "vc3-verb-15-ex",
    "引く": "vc3-verb-16",
    "ドアは手前に引いて開けます。": "vc3-verb-16-ex",
    "引っ張る": "vc3-verb-17",
    "ベルを強く引っ張らないでください。": "vc3-verb-17-ex",
    "投げる": "vc3-verb-18",
    "子供がボールを投げています。": "vc3-verb-18-ex",
    "展示品に触らないでください。": "vc3-verb-19-ex",
    "指さす": "vc3-verb-20",
    "地図で場所を指さして教えてくれました。": "vc3-verb-20-ex",
    "数える": "vc3-verb-21",
    "お釣りをよく数えてください。": "vc3-verb-21-ex",
    "測る": "vc3-verb-22",
    "体温を測ってもらえますか。": "vc3-verb-22-ex",
    "試す": "vc3-verb-23",
    "新しいラーメン屋を試してみました。": "vc3-verb-23-ex",
    "挑戦する": "vc3-verb-24",
    "辛いラーメンの大盛りに挑戦します。": "vc3-verb-24-ex",
    "諦める": "vc3-verb-25",
    "まだ諦めないでください。": "vc3-verb-25-ex",
    "失敗する": "vc3-verb-26",
    "初めての挑戦は失敗しました。": "vc3-verb-26-ex",
    "成功する": "vc3-verb-27",
    "予約が無事に成功しました。": "vc3-verb-27-ex",
    "努力する": "vc3-verb-28",
    "毎日少しずつ努力しています。": "vc3-verb-28-ex",
    "我慢する": "vc3-verb-29",
    "辛いですが我慢できます。": "vc3-verb-29-ex",
    "遠慮する": "vc3-verb-30",
    "遠慮しないで食べてください。": "vc3-verb-30-ex",
    "甘える": "vc3-verb-31",
    "この犬は甘えるのが好きです。": "vc3-verb-31-ex",
    "叱る": "vc3-verb-32",
    "店員が子供を叱っていました。": "vc3-verb-32-ex",
    "褒める": "vc3-verb-33",
    "先生が私を褒めてくれました。": "vc3-verb-33-ex",
    "謝る": "vc3-verb-34",
    "遅れたことを謝りました。": "vc3-verb-34-ex",
    "誘う": "vc3-verb-35",
    "友達を映画に誘いました。": "vc3-verb-35-ex",
    "断る": "vc3-verb-36",
    "その誘いは丁寧に断りました。": "vc3-verb-36-ex",
    "受け取る": "vc3-verb-37",
    "荷物は明日受け取ります。": "vc3-verb-37-ex",
    "届ける": "vc3-verb-38",
    "これをフロントに届けてください。": "vc3-verb-38-ex",
    "申し込む": "vc3-verb-39",
    "ツアーに申し込みたいです。": "vc3-verb-39-ex",
    "取り消す": "vc3-verb-40",
    "予約を取り消したいです。": "vc3-verb-40-ex",
    "変更する": "vc3-verb-41",
    "予約の時間を変更したいです。": "vc3-verb-41-ex",
    "直る": "vc3-verb-42",
    "エアコンがまだ直りません。": "vc3-verb-42-ex",
    "壊れる": "vc3-verb-43",
    "傘の骨が壊れました。": "vc3-verb-43-ex",
    "落ちる": "vc3-verb-44",
    "枝から葉が落ちました。": "vc3-verb-44-ex",
    "転ぶ": "vc3-verb-45",
    "石段で転ばないように気をつけてください。": "vc3-verb-45-ex",
    "滑る": "vc3-verb-46",
    "雨の日は道が滑りやすいです。": "vc3-verb-46-ex",
    "逃げる": "vc3-verb-47",
    "急いで建物の外に逃げてください。": "vc3-verb-47-ex",
    "助ける": "vc3-verb-48",
    "困っている人を助けたいです。": "vc3-verb-48-ex",
    "守る": "vc3-verb-49",
    "約束は必ず守ります。": "vc3-verb-49-ex",
    "勝つ": "vc3-verb-50",
    "次の試合に勝ちたいです。": "vc3-verb-50-ex",
    "新鮮": "vc3-adj-06",
    "ここの魚はとても新鮮です。": "vc3-adj-06-ex",
    "ぬるい": "vc3-adj-07",
    "お茶がぬるくなりました。": "vc3-adj-07-ex",
    "とろとろ": "vc3-adj-08",
    "半熟の卵がとろとろです。": "vc3-adj-08-ex",
    "さっぱり": "vc3-adj-09",
    "夏はさっぱりしたものが食べたいです。": "vc3-adj-09-ex",
    "こってり": "vc3-adj-10",
    "ここの豚骨ラーメンはこってりしています。": "vc3-adj-10-ex",
    "ぴったり": "vc3-adj-11",
    "このサイズがぴったりです。": "vc3-adj-11-ex",
    "ゆったり": "vc3-adj-12",
    "ゆったりした席でくつろぎたいです。": "vc3-adj-12-ex",
    "のんびり": "vc3-adj-13",
    "休みの日は家でのんびりします。": "vc3-adj-13-ex",
    "いらいら": "vc3-adj-14",
    "電車が遅れて少しイライラしました。": "vc3-adj-14-ex",
    "どきどき": "vc3-adj-15",
    "初めての一人旅で胸がどきどきします。": "vc3-adj-15-ex"
  };
  function b2AudioFor(text) {
    var k = sampleKey(text);
    return (k && Object.prototype.hasOwnProperty.call(B2_AUDIO_MAP, k)) ? (B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3') : null;
  }
  function sampleAudioFor(text) {
    var k = sampleKey(text);
    if (!k) return null;
    var f = Object.prototype.hasOwnProperty.call(SAMPLE_AUDIO_MAP, k) ? SAMPLE_AUDIO_MAP[k] : null;
    if (f) return SAMPLE_AUDIO_BASE + f;
    return b2AudioFor(k);
  }
  var sampleAudioEl = null;
  var sampleAudioToken = 0;
  function getSampleAudioEl() {
    if (!sampleAudioEl && typeof window.Audio === 'function') {
      sampleAudioEl = new window.Audio();
      sampleAudioEl.preload = 'auto';
    }
    return sampleAudioEl;
  }
  function stopSampleAudio() {
    sampleAudioToken++;
    if (sampleAudioEl) {
      try { sampleAudioEl.onended = null; sampleAudioEl.onerror = null; sampleAudioEl.pause(); sampleAudioEl.currentTime = 0; } catch (e) {}
    }
  }
  function playSampleMp3(url, rate, onDone, onFail) {
    var a = getSampleAudioEl();
    if (!a || !url) return false;
    var r = Number(rate) || 1;
    var my = ++sampleAudioToken;
    try { a.onended = null; a.onerror = null; a.onloadedmetadata = null; a.onplay = null; a.pause(); } catch (e) {}
    function cleanup() { try { a.onended = null; a.onerror = null; a.onloadedmetadata = null; a.onplay = null; } catch (e) {} }
    function finish(ok) {
      if (my !== sampleAudioToken) return;
      cleanup();
      if (ok) { if (onDone) onDone('done'); }
      else { try { a.pause(); } catch (e) {} if (onFail) onFail(); }
    }
    try {
      a.src = url;
      a.playbackRate = r;
      a.defaultPlaybackRate = r;
      if ('preservesPitch' in a) a.preservesPitch = true;
      try { a.webkitPreservesPitch = true; a.mozPreservesPitch = true; } catch (e) {}
    } catch (e) { cleanup(); if (onFail) onFail(); return false; }
    a.onloadedmetadata = function () { if (my !== sampleAudioToken) return; try { a.playbackRate = r; } catch (e) {} };
    a.onplay = function () { if (my !== sampleAudioToken) return; try { a.playbackRate = r; } catch (e) {} };
    a.onended = function () { finish(true); };
    a.onerror = function () { finish(false); };
    var p;
    try { p = a.play(); } catch (e) { finish(false); return false; }
    if (p && typeof p.then === 'function') {
      p.then(function () { if (my === sampleAudioToken) { try { a.playbackRate = r; } catch (e) {} } })
       .catch(function () { finish(false); });
    }
    return true;
  }

  /* ═══════════════ TTS (Web Speech API — ja-JP smart voice picker: exact locale 1000 · quality +40 · eSpeak/compact −80 · safe fallback) ═══════════════ */
  /* v2.7 smart voice picker: exact locale first (ja-JP exact 1000 beats ja fallback 50/100),
     quality scoring (Natural · Neural · Premium · Enhanced · Siri · Google · Online +40) and penalty (eSpeak · compact −80). */
  var voiceCache = {};
  var VOICE_BOOST_RE = /(natural|neural|premium|enhanced|siri|google|online)/i;
  var VOICE_PENALTY_RE = /(espeak|compact)/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  function voiceScore(v, want, base) {
    if (!v) return -1;
    var vl = String(v.lang || v.language || '').toLowerCase().replace('_', '-');
    var score;
    if (vl === want) score = 1000;
    else if (base && vl.indexOf(base + '-') === 0) score = 100;
    else if (base === 'ja' && /^ja/i.test(vl)) score = 50;
    else return -1;
    var nm = String(v.name || '') + ' ' + String(v.voiceURI || '');
    if (VOICE_BOOST_RE.test(nm)) score += 40;
    if (VOICE_PENALTY_RE.test(nm)) score -= 80;
    if (v.localService === false) score += 6;
    return score + 2;
  }
  function resetVoiceCache() { voiceCache = {}; }
  function voiceFor(lang) {
    var want = String(lang || 'ja-JP').toLowerCase().replace('_', '-');
    if (want.indexOf('-') === -1) want = want === 'ja' ? 'ja-jp' : want;
    var base = want.split('-')[0];
    var vs = getVoices();
    if (!vs.length) return null;
    var hit = voiceCache[lang];
    if (hit && hit.n === vs.length) return hit.v;
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var sc = voiceScore(vs[i], want, base);
      if (sc > bestScore) { bestScore = sc; best = vs[i]; }
    }
    if (best) voiceCache[lang] = { n: vs.length, v: best };
    return best;
  }
  var voiceEvBound = false;
  function bindVoiceEvents() {
    if (voiceEvBound) return;
    if (!('speechSynthesis' in window)) return;
    voiceEvBound = true;
    var onV = function () { voiceCache = {}; };
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') window.speechSynthesis.addEventListener('voiceschanged', onV);
      else window.speechSynthesis.onvoiceschanged = onV;
    } catch (e) {
      try { window.speechSynthesis.onvoiceschanged = onV; } catch (e2) {}
    }
  }
  try { bindVoiceEvents(); } catch (e) {}
  /* v2.7 — no voice for the requested language on this device: show ttsNoVoice toast once per session (sessionStorage flag + in-memory guard). */
  var NOVOICE_KEY = 'malpop_jp_tts_novoice_v1';
  var noVoiceShown = false;
  function notifyNoVoice() {
    if (noVoiceShown) return;
    noVoiceShown = true;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(NOVOICE_KEY)) return;
      if (window.sessionStorage) window.sessionStorage.setItem(NOVOICE_KEY, '1');
    } catch (e) {}
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  function speakTts(text, rate) {
    rate = rate || 1;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      stopSampleAudio();
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'ja-JP';
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, 'ja-JP');
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }
  function speak(text, rate) {
    rate = rate || 1;
    if (typeof hf !== 'undefined' && hf.playing && !hfGuard) hfPause();
    if (loop.active) stopLoop(true);
    var surl = sampleAudioFor(text);
    if (surl) {
      var started = playSampleMp3(surl, rate, null, function () { if (speakTts(text, rate)) questStep('listen'); });
      if (started) { questStep('listen'); return true; }
    }
    var ok = speakTts(text, rate);
    if (ok) questStep('listen');
    return ok;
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
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = 'ja-JP'; u.rate = rate; u.pitch = 1;
    applyVoice(u, 'ja-JP');
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3Mp3(text, btn, url) {
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function finish() {
      loop.active = false;
      btn.classList.remove('is-looping');
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-label', t('loop3Aria'));
      if (loop.btn === btn) loop.btn = null;
    }
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) { finish(); return; }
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
      function ttsStep() {
        if (adv || loop.token !== my) return;
        if (!loopSupported()) { next(); return; }
        try { window.speechSynthesis.cancel(); } catch (e) {}
        speakRaw(text, rate, next);
        fb = window.setTimeout(next, Math.min(12000, 900 + String(text).length * 230 / rate));
        loop.timers.push(fb);
      }
      if (!playSampleMp3(url, rate, next, ttsStep)) ttsStep();
    }
    step();
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    if (typeof hf !== 'undefined' && hf.playing && !hfGuard) hfPause();
    stopLoop(true);
    var surl = sampleAudioFor(text);
    if (surl) { speakLoop3Mp3(text, btn, surl); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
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

  /* ═══════════════ 🎧 Hands-Free continuous listening (v2.1 · 2026-12-28) ═══════════════
     Zero running cost: rides the existing Web Speech / native TTS — no MP3, no API.
     Entry: 🎧 Hands-Free button in the 🔥 Daily 3-Min Quest bar (renderQuest → [data-hf-open]).
     Queue: the ACTIVE tab's sentences in its current filter order (Vocab · Vibe / Love & Rizz · Patterns · Survival ·
     Dialects · Anime vs Real · Places · J-Food · Business · Humor · Natural); tabs without sentences (Kana · Quiz · Review)
     fall back to Survival. Loops back to the first line after the last.
     Flow per line: Japanese at base speed (1.0x) → 0.8s pause → meaning (UI language, English fallback) → 0.8s pause →
     Japanese slow 0.8x → next line automatically. Non-Pro: 3 lines a day (localStorage malpop_jp_hf_day_v1) → Pro modal.
     Pro: endless continuous listening. Any other audio (card 🔊, 3× loop, tab/language switch) pauses Hands-Free first. */
  var HF_FREE_LINES_PER_DAY = 3;
  var LS_HF_DAY = 'malpop_jp_hf_day_v1';
  var HF_PAUSE_MS = 800;
  var HF_LANG_TTS = { en: 'en-US', ko: 'ko-KR', zh: 'zh-TW', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var HF_TAB_KEYS = { kana: 'tabKana', vocab: 'tabVocab', vibe: 'tabVibe', patterns: 'tabPatterns', survival: 'tabSurvival', dialects: 'tabDialects', anime: 'tabAnime', places: 'tabPlaces', jfood: 'tabJfood', business: 'tabBusiness', humor: 'tabHumor', literal: 'tabLiteral', connectors: 'tabConnectors', quiz: 'tabQuiz', review: 'tabReview' };
  var HF_FALLBACK_TAB = 'survival';
  var HF_SENTENCE_TABS = { vocab: 1, vibe: 1, patterns: 1, survival: 1, dialects: 1, anime: 1, places: 1, jfood: 1, business: 1, humor: 1, literal: 1, connectors: 1 };
  var hf = {
    open: false, playing: false, tab: 'survival', items: [], idx: 0,
    speed: 1, phase: 0, steps: [], timer: null, token: 0,
    started: false, curCounted: false, limitHit: false,
    activeKind: 'ready', meaningSkipped: false
  };
  var hfGuard = false;

  function hfUsedToday() {
    var d = null;
    try { d = JSON.parse(store.get(LS_HF_DAY) || 'null'); } catch (e) { d = null; }
    if (!d || d.date !== dayStr(new Date())) return 0;
    var n = Number(d.count) || 0;
    return n < 0 ? 0 : n;
  }
  function hfLeftToday() { return Math.max(0, HF_FREE_LINES_PER_DAY - hfUsedToday()); }
  function hfBumpToday() { store.set(LS_HF_DAY, JSON.stringify({ date: dayStr(new Date()), count: hfUsedToday() + 1 })); }

  function hfVoices() {
    try { return ('speechSynthesis' in window && window.speechSynthesis.getVoices) ? (window.speechSynthesis.getVoices() || []) : []; }
    catch (e) { return []; }
  }
  /* voice lookup — delegates to the v2.7 smart picker (exact locale › quality scoring) */
  function hfVoiceFor(langCode) { return voiceFor(langCode || 'ja-JP'); }
  function hfHasVoices() { return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function'; }
  function hfMeaningSupported() { return !!hfVoiceFor(HF_LANG_TTS[state.lang] || 'en-US') || !!hfVoiceFor('en-US'); }

  function hfTabLabel(tab) {
    var k = HF_TAB_KEYS[tab];
    var s = k ? String(t(k) || '') : '';
    if (tab === 'vibe' && state.vibeMode === 'rizz') s = String(t('vibeSegRizz') || s);
    s = s.replace(/\s*\([^)]*\)\s*$/, '');
    try { s = s.replace(new RegExp('^[^\\p{L}\\p{N}]+', 'u'), ''); }
    catch (e) { s = s.replace(/^[^A-Za-z0-9\u00C0-\u024F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]+/, ''); }
    return s.trim();
  }

  function hfPush(out, jp, meaning, id) {
    jp = (jp == null ? '' : String(jp)).trim();
    if (!jp) return;
    var m = '', me = '';
    if (typeof meaning === 'string') { m = meaning; me = meaning; }
    else if (meaning && typeof meaning === 'object') { m = pick(meaning); me = meaning.en || pick(meaning); }
    m = String(m || '').replace(/\s+/g, ' ').trim();
    me = String(me || '').replace(/\s+/g, ' ').trim();
    out.push({ jp: jp, meaning: m, meaningEn: me, id: id || '' });
  }

  /* Build the sentence queue for a tab in its current filter order → array of {jp, meaning, meaningEn, id} */
  function hfCollect(tab) {
    var out = [];
    if (tab === 'vocab') {
      vocFiltered().forEach(function (it) { if (it.ex && it.ex.jp) hfPush(out, it.ex.jp, it.ex.t, it.id); else hfPush(out, it.jp, it.t, it.id); });
    } else if (tab === 'vibe') {
      if (state.vibeMode === 'rizz') {
        rizzFiltered().forEach(function (it) { hfPush(out, it.jp, it.t, it.id); });
      } else {
        vbFiltered().forEach(function (it) {
          var sel = state.vibeSel[it.id]; if (sel !== 0 && sel !== 1 && sel !== 2) sel = 1;
          var L = (it.levels && (it.levels[sel] || it.levels[1] || it.levels[0])) || {};
          hfPush(out, L.jp, L.t, it.id);
        });
      }
    } else if (tab === 'patterns') {
      patFiltered().forEach(function (it) { var ex = (it.examples && it.examples[0]) || {}; hfPush(out, ex.jp || it.pattern, ex.t || it.meaning, it.id); });
    } else if (tab === 'survival') {
      survFiltered().forEach(function (it) { hfPush(out, it.jp, it.t, it.id); });
    } else if (tab === 'dialects') {
      dialFiltered().forEach(function (it) { hfPush(out, it.dialect ? it.dialect.jp : '', it.meaning, it.id); });
    } else if (tab === 'anime') {
      animeData().items.forEach(function (it) { hfPush(out, it.real ? it.real.jp : '', it.meaning, it.id); });
    } else if (tab === 'places') {
      placesFiltered().forEach(function (it) { hfPush(out, it.phrase ? it.phrase.jp : '', it.phrase ? it.phrase.t : '', it.id); });
    } else if (tab === 'jfood') {
      jfoodFiltered().forEach(function (it) { hfPush(out, it.order ? it.order.jp : '', it.order ? it.order.t : '', it.id); });
    } else if (tab === 'business') {
      bizFiltered().forEach(function (it) { hfPush(out, it.ja, it.en, it.id); });
    } else if (tab === 'humor') {
      humFiltered().forEach(function (it) { hfPush(out, it.ja, it.en, it.id); });
    } else if (tab === 'literal') {
      litFiltered().forEach(function (it) { hfPush(out, it.ja, it.en, it.id); });
    } else if (tab === 'connectors') {
      glueFiltered().forEach(function (it) { hfPush(out, it.jp, it.t, it.id); });
    }
    return out;
  }

  function hfSourceTab() {
    var cur = state.tab;
    if (HF_SENTENCE_TABS[cur]) return cur;
    return HF_FALLBACK_TAB;
  }

  function hfEnsureData(tab, cb) {
    if (tab === 'patterns') {
      if (!patternsExtLoaded()) { ensurePatternsExt(function () { if (!patternsExt3Loaded()) ensurePatternsExt3(cb); else cb(); }); return; }
      if (!patternsExt3Loaded()) { ensurePatternsExt3(cb); return; }
      return cb();
    }
    if (tab === 'business') { if (bizReady()) return cb(); ensureBusiness(cb); return; }
    if (tab === 'humor') { if (humReady()) return cb(); ensureHumor(cb); return; }
    if (tab === 'literal') { if (litReady()) return cb(); ensureLiteral(cb); return; }
    if (tab === 'connectors') { if (glueReady()) return cb(); ensureConnectors(cb); return; }
    if (tab === 'vocab') {
      if (!vocExtLoaded()) { ensureVocabExt(function () { ensureVocabExt2(function () { ensureVocabExt3(cb); }); }); return; }
      if (!vocExt2Loaded()) { ensureVocabExt2(function () { ensureVocabExt3(cb); }); return; }
      if (!vocExt3Loaded()) { ensureVocabExt3(cb); return; }
      return cb();
    }
    if (tab === 'survival') {
      if (!survExtLoaded()) { ensureSurvivalExt(function () { ensureSurvivalExt2(cb); }); return; }
      if (!survExt2Loaded()) { ensureSurvivalExt2(cb); return; }
      return cb();
    }
    cb();
  }

  /* the meaning step exists only when a TTS voice can actually speak the text (UI language → English fallback) */
  function hfMeaningPlan(it) {
    if (!it) return null;
    var uiTts = HF_LANG_TTS[state.lang] || 'en-US';
    if (it.meaning && hfVoiceFor(uiTts)) return { text: it.meaning, lang: uiTts };
    if (it.meaningEn && hfVoiceFor('en-US')) return { text: it.meaningEn, lang: 'en-US' };
    return null;
  }

  /* Steps for one line: Japanese@speed → 0.8s → meaning → 0.8s → Japanese@0.8x */
  function hfStepsFor(i) {
    var it = hf.items[i];
    if (!it) return [];
    var steps = [{ kind: 'jp', rate: hf.speed, lang: 'ja-JP', text: it.jp, slow: false }];
    var mp = hfMeaningPlan(it);
    hf.meaningSkipped = !!(it.meaning && !mp);
    steps.push({ kind: 'pause', ms: HF_PAUSE_MS });
    if (mp) {
      steps.push({ kind: 'meaning', rate: 1, lang: mp.lang, text: mp.text, slow: false });
      steps.push({ kind: 'pause', ms: HF_PAUSE_MS });
    }
    steps.push({ kind: 'jp', rate: 0.8, lang: 'ja-JP', text: it.jp, slow: true });
    return steps;
  }

  function hfStopTimer() {
    hf.token++;
    if (hf.timer) { try { window.clearTimeout(hf.timer); } catch (e) {} hf.timer = null; }
  }
  function hfSilenceAudio() {
    hfGuard = true;
    try { if (loop.active) stopLoop(true); } catch (e) {}
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfGuard = false;
  }

  function hfOpen() {
    if (hf.open) { if (!hf.playing) hfPlay(); return; }
    var srcTab = hfSourceTab();
    hfEnsureData(srcTab, function () {
      var effTab = hfSourceTab();
      var got = hfCollect(effTab);
      if (!got.length) { showToast(t('hfEmpty')); return; }
      hf.tab = effTab;
      hf.items = got;
      hf.idx = 0;
      hf.playing = false;
      hf.open = true;
      hf.started = false;
      hf.curCounted = false;
      hf.limitHit = false;
      hf.phase = 0;
      hf.activeKind = 'ready';
      hf.steps = hfStepsFor(0);
      hfStopTimer();
      hfSilenceAudio();
      renderHf();
      hfPlay();
    });
  }

  function hfPlay() {
    if (!hf.open || hf.playing) return;
    if (!hf.items.length) { showToast(t('hfEmpty')); return; }
    if (!hf.curCounted) {
      if (!isPro() && hfUsedToday() >= HF_FREE_LINES_PER_DAY) { hfGate(); return; }
      if (!isPro()) hfBumpToday();
      hf.curCounted = true;
    }
    hf.limitHit = false;
    hf.started = true;
    hf.playing = true;
    hfStopTimer();
    hfSilenceAudio();
    hf.steps = hfStepsFor(hf.idx);
    if (hf.phase >= hf.steps.length) hf.phase = 0;
    renderHf();
    hfRunStep();
  }

  function hfSpeakStep(st, onEnd) {
    if (String(st.lang || '').toLowerCase().indexOf('ja') === 0) {
      var surl = sampleAudioFor(st.text);
      if (surl) {
        var started = playSampleMp3(surl, st.rate, function () { if (onEnd) onEnd('done'); }, function () { hfSpeakStepTts(st, onEnd); });
        if (started) return;
      }
    }
    hfSpeakStepTts(st, onEnd);
  }
  function hfSpeakStepTts(st, onEnd) {
    if (!hfHasVoices()) { window.setTimeout(function () { if (onEnd) onEnd('error'); }, 40); return; }
    var u = new window.SpeechSynthesisUtterance(String(st.text));
    u.lang = st.lang; u.rate = st.rate; u.pitch = 1;
    applyVoice(u, st.lang);
    var done = false, fb = null;
    function fin(res) { if (done) return; done = true; if (fb) { try { window.clearTimeout(fb); } catch (e) {} } if (onEnd) onEnd(res || 'done'); }
    u.onend = function () { fin('done'); };
    u.onerror = function () { fin('error'); };
    try { window.speechSynthesis.speak(u); }
    catch (e) { window.setTimeout(function () { fin('error'); }, 50); return; }
    var est = Math.min(15000, 900 + String(st.text).length * 240 / (st.rate || 1));
    fb = window.setTimeout(function () { fin('done'); }, est);
  }

  function hfRunStep() {
    if (!hf.playing) return;
    var steps = hf.steps;
    if (hf.phase >= steps.length) { hfSentenceDone(); return; }
    var st = steps[hf.phase];
    var my = ++hf.token;
    if (st.kind === 'pause') {
      hf.timer = window.setTimeout(function () {
        hf.timer = null;
        if (my !== hf.token || !hf.playing) return;
        hf.phase++;
        hfRunStep();
      }, st.ms);
      return;
    }
    hf.activeKind = st.kind === 'meaning' ? 'meaning' : (st.slow ? 'slow' : 'listen');
    renderHf();
    hfGuard = true;
    hfSpeakStep(st, function (res) {
      hfGuard = false;
      if (my !== hf.token || !hf.playing) return;
      if (res !== 'done') {
        hf.playing = false;
        hfStopTimer();
        hf.activeKind = 'ready';
        renderHf();
        showToast(t('ttsUnsupported'));
        return;
      }
      hf.phase++;
      hfRunStep();
    });
    hfGuard = false;
  }

  function hfSentenceDone() {
    hf.curCounted = false;
    hf.playing = false;
    if (!isPro() && hfUsedToday() >= HF_FREE_LINES_PER_DAY) { hfGate(); return; }
    hf.idx = (hf.idx + 1) % hf.items.length;
    hf.phase = 0;
    hf.steps = hfStepsFor(hf.idx);
    hfPlay();
  }

  function hfGate() {
    hf.playing = false;
    hf.started = true;
    hfStopTimer();
    hf.curCounted = false;
    hf.limitHit = true;
    hf.activeKind = 'limit';
    hfSilenceAudio();
    renderHf();
    openPro('handsfree');
  }

  function hfPause() {
    if (!hf.playing) return;
    hf.playing = false;
    hfStopTimer();
    hf.activeKind = 'paused';
    hfSilenceAudio();
    renderHf();
  }

  function hfToggle() { if (hf.playing) hfPause(); else hfPlay(); }

  function hfStep(delta) {
    if (!hf.open || !hf.items.length) return;
    var wasPlaying = hf.playing;
    hf.playing = false;
    hfStopTimer();
    hfSilenceAudio();
    hf.idx = (hf.idx + delta + hf.items.length) % hf.items.length;
    hf.phase = 0;
    hf.curCounted = false;
    hf.limitHit = false;
    hf.steps = hfStepsFor(hf.idx);
    hf.activeKind = wasPlaying ? 'listen' : 'ready';
    renderHf();
    if (wasPlaying) hfPlay();
  }

  function hfToggleSpeed() {
    if (!hf.open) return;
    hf.speed = (hf.speed === 1) ? 0.8 : 1;
    var wasPlaying = hf.playing;
    hf.playing = false;
    hfStopTimer();
    hfSilenceAudio();
    hf.phase = 0;
    hf.steps = hfStepsFor(hf.idx);
    renderHf();
    if (wasPlaying) hfPlay();   /* curCounted is still true → no extra preview line is spent */
  }

  function hfClose() {
    if (!hf.open) return;
    hf.playing = false;
    hfStopTimer();
    hfSilenceAudio();
    hf.open = false;
    hf.limitHit = false;
    hf.curCounted = false;
    hf.activeKind = 'ready';
    renderHf();
  }

  /* UI language switched while the bar is open → re-collect meanings in the new language, keep the line */
  function hfOnLangChange() {
    if (!hf.open) return;
    hf.playing = false;
    hfStopTimer();
    hfSilenceAudio();
    var got = hfCollect(hf.tab);
    if (got.length) hf.items = got;
    if (hf.idx >= hf.items.length) hf.idx = 0;
    hf.phase = 0;
    hf.curCounted = false;
    hf.activeKind = 'ready';
    hf.limitHit = (!isPro() && hfUsedToday() >= HF_FREE_LINES_PER_DAY);
    hf.steps = hfStepsFor(hf.idx);
    renderHf();
  }

  function hfSpeedTxt(v) { return v === 1 ? '1.0x' : '0.8x'; }

  function renderHf() {
    var bar = $('#hfBar');
    if (!bar) return;
    bar.hidden = !hf.open;
    document.body.classList.toggle('hf-open', hf.open);
    var qbtn = document.querySelector('.quest-act-hf');
    if (qbtn) {
      qbtn.classList.toggle('is-pro', isPro());
      var qs = qbtn.querySelector('.qah-sub'); if (qs) qs.textContent = isPro() ? t('hfBtnPro') : t('hfBtnSub');
    }
    if (!hf.open) return;
    var total = hf.items.length;
    var it = hf.items[hf.idx] || null;
    bar.setAttribute('aria-label', t('hfAria'));
    var kick = $('#hfKicker'); if (kick) kick.textContent = t('hfKicker') + ' · ' + hfTabLabel(hf.tab);
    var cnt = $('#hfCount'); if (cnt) cnt.textContent = total ? ((hf.idx + 1) + ' / ' + total) : '0 / 0';
    var jp = $('#hfJp'); if (jp) jp.textContent = it ? it.jp : '';
    var mn = $('#hfMean'); if (mn) { mn.textContent = it ? (it.meaning || it.meaningEn || '') : ''; mn.hidden = !(it && (it.meaning || it.meaningEn)); }
    var ph = $('#hfPhase');
    if (ph) {
      if (hf.playing) {
        if (hf.activeKind === 'meaning') ph.textContent = t('hfPhaseMeaning');
        else if (hf.activeKind === 'slow') ph.textContent = t('hfPhaseSlow');
        else if (hf.activeKind === 'listen') ph.textContent = '🔊 ' + hfSpeedTxt(hf.speed);
        else ph.textContent = '';
      } else if (hf.limitHit) {
        ph.textContent = '🔒';
      } else if (hf.activeKind === 'paused') {
        ph.textContent = t('hfPhasePaused');
      } else {
        ph.textContent = t('hfPhaseReady');
      }
    }
    var pp = $('#hfProgFill');
    if (pp) pp.style.width = total ? (((hf.idx + (hf.playing ? 0.5 : 0)) / total) * 100).toFixed(2) + '%' : '0%';
    var play = $('#hfPlay');
    var ico = $('#hfPlayIco'), ptxt = $('#hfPlayTxt');
    if (play) play.setAttribute('aria-label', hf.playing ? t('hfPause') : t('hfPlay'));
    if (ico) ico.textContent = hf.playing ? '⏸' : '▶';
    if (ptxt) ptxt.textContent = hf.playing ? t('hfPause') : t('hfPlay');
    var pv = $('#hfPrev'); if (pv) pv.setAttribute('aria-label', t('hfPrev'));
    var pt = $('#hfPrevTxt'); if (pt) pt.textContent = t('hfPrev');
    var nx = $('#hfNext'); if (nx) nx.setAttribute('aria-label', t('hfNext'));
    var nt = $('#hfNextTxt'); if (nt) nt.textContent = t('hfNext');
    var cl = $('#hfClose'); if (cl) { cl.setAttribute('aria-label', t('hfClose')); cl.title = t('hfClose'); }
    var sp = $('#hfSpeed');
    if (sp) {
      sp.textContent = hfSpeedTxt(hf.speed);
      sp.setAttribute('aria-label', fmt('hfSpeedAria', { s: hfSpeedTxt(hf.speed), n: hfSpeedTxt(hf.speed === 1 ? 0.8 : 1) }));
      sp.title = t('hfSpeed');
    }
    var q = $('#hfQuota');
    if (q) {
      if (isPro()) { q.textContent = t('hfQuotaPro'); q.classList.remove('is-limit'); }
      else if (hf.limitHit) { q.textContent = t('hfLimitNote'); q.classList.add('is-limit'); }
      else { q.textContent = fmt('hfQuota', { n: hfUsedToday(), max: HF_FREE_LINES_PER_DAY }); q.classList.remove('is-limit'); }
    }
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
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-hf' + (isPro() ? ' is-pro' : '') + '" type="button" data-hf-open="1" aria-label="' + esc(t('hfAria')) + '">' +
          '<span class="qah-main">🎧 ' + esc(t('hfBtn')) + '</span>' +
          '<span class="qah-sub">' + esc(isPro() ? t('hfBtnPro') : t('hfBtnSub')) + '</span>' +
        '</button>' +
      '</div>' +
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
    if (typeof micUi === 'function') micUi();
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
    renderBusiness();
    renderHumor();
    renderLiteral();
    renderConnectors();
    renderQuest();
    if (typeof renderHf === 'function') renderHf();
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
    wlRender();
    renderTab(state.tab, true);
    renderQuiz();
    renderQuest();
    if (typeof hf !== 'undefined' && hf.open) hfOnLangChange(); else if (typeof renderHf === 'function') renderHf();
    var gsm = $('#searchModal');
    if (gsm && !gsm.hidden) renderGlobalSearch();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'connectors', 'quiz', 'review'];
  function renderTab(tab, force) {
    if (tab === 'kana') renderKana();
    else if (tab === 'vocab') { if (!vocExtLoaded()) ensureVocabExt(); if (!vocExt2Loaded()) ensureVocabExt2(); if (!vocExt3Loaded()) ensureVocabExt3(); renderVocab(); }
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') { if (!patternsExtLoaded()) ensurePatternsExt(); if (!patternsExt3Loaded()) ensurePatternsExt3(); renderPatterns(); }
    else if (tab === 'survival') { if (!survExtLoaded()) ensureSurvivalExt(); if (!survExt2Loaded()) ensureSurvivalExt2(); renderSurv(); }
    else if (tab === 'dialects') renderDialects();
    else if (tab === 'anime') renderAnime();
    else if (tab === 'places') renderPlaces();
    else if (tab === 'jfood') renderJfood();
    else if (tab === 'business') ensureBusiness(function () { renderBusiness(); });
    else if (tab === 'humor') ensureHumor(function () { renderHumor(); });
    else if (tab === 'literal') ensureLiteral(function () { renderLiteral(); });
    else if (tab === 'connectors') ensureConnectors(function () { renderConnectors(); });
    else if (tab === 'quiz') renderQuiz();
    else if (tab === 'review') renderReview();
  }
  function selectTab(tab) {
    if (typeof hf !== 'undefined' && hf.open && state.tab !== tab) hfClose();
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
    if (tab === 'survival') wlSchedule();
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
      var hay = [it.pattern, it.romaji, it.kana || '', it.slot ? (it.slot[state.lang] || it.slot.en || '') : '', it.meaning[state.lang] || '', it.meaning.en || '', it.note[state.lang] || '', it.note.en || '', lv ? pick(lv.name) : ''];
      (it.examples || []).forEach(function (ex) { hay.push(ex.jp, ex.kana, ex.romaji, ex.t[state.lang] || '', ex.t.en || ''); });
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
      (it.slot ? '<div class="pat-slot"><span class="pat-slot-tag">' + esc(t('patSlot')) + '</span> <span class="pat-slot-val" lang="ja">' + esc(it.slot[state.lang] || it.slot.en) + '</span></div>' : '') +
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

  /* ═══════════════ VOCAB ═══════════════ */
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
    var isFlash = (vocMode === 'flash');
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    $$('#vocModeRow .voc-mode').forEach(function (b) {
      var on = b.getAttribute('data-voc-mode') === vocMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var fw = $('#vocFlashWrap'), banner = $('#vocBanner');
    if (isFlash) {
      if (banner) banner.hidden = true;
      if (box) box.hidden = true;
      if (empty) empty.hidden = true;
      if (more) more.hidden = true;
      if (fw) fw.hidden = false;
      renderVocFlash(list);
      return;
    }
    if (fw) fw.hidden = true;
    if (box) box.hidden = false;
    renderVocBanner();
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

  /* ═══════════════ 🃏 Vocab 3D swipe flashcard (v2.5) — 3D flip · swipe ←/→ · shuffle · auto-play · N / M progress · category filter ═══════════════
     · 3D flip: .vcf-inner rotates rotateY(180deg) (CSS perspective + backface-visibility) on tap / Space.
     · Swipe: pointer drag — left = "Still confused" → auto-registers vocab:<id> in the 🔁 Review Notebook (SRS, due tomorrow),
       right = "Got it!" → next card. Keyboard ← / → do the same, Space flips.
     · Shuffle: seeded Fisher–Yates order over the active filter (category pill + search box).
     · Auto-play: ja-JP TTS 1.0x word → flips to the meaning → next card (🎧 Hands-Free opens the continuous player on the same filter).
     · Progress bar N / M over the filtered deck. */
  var VOC_SWIPE_THRESHOLD = 46;
  var VOC_FLASH_AUTO_GAP = 1500;
  var vocMode = 'list';
  var vocFlashIdx = 0;
  var vocFlipped = false;
  var vocFlashShuffle = false, vocFlashShuffleSeed = 0, vocFlashOrder = null;
  var vocFlashAuto = false, vocFlashAutoTimer = null, vocFlashAutoToken = 0;
  var vocSwipe = null, vocSwipeBusy = false;

  function vocShuffleOrder(n, seedExtra) {
    var a = new Array(n), i, j, tmp;
    for (i = 0; i < n; i++) a[i] = i;
    var seed = ((n * 7919) + (seedExtra || 0) * 104729 + 12345) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    for (i = n - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }
  function vocFlashItems() {
    var base = vocFiltered();
    if (!vocFlashShuffle || base.length < 2) return base;
    if (!vocFlashOrder || vocFlashOrder.length !== base.length) vocFlashOrder = vocShuffleOrder(base.length, vocFlashShuffleSeed);
    var out = new Array(base.length);
    for (var i = 0; i < base.length; i++) out[i] = base[vocFlashOrder[i]];
    return out;
  }
  function paintVocFlashTools() {
    var sh = $('#vocFlashShuffle'), au = $('#vocFlashAuto');
    if (sh) { sh.classList.toggle('is-on', vocFlashShuffle); sh.setAttribute('aria-pressed', vocFlashShuffle ? 'true' : 'false'); }
    if (au) {
      au.classList.toggle('is-on', vocFlashAuto);
      au.setAttribute('aria-pressed', vocFlashAuto ? 'true' : 'false');
      var lbl = au.querySelector('.vcf-tool-lbl');
      if (lbl) lbl.textContent = vocFlashAuto ? t('vocFlashAutoStop') : t('vocFlashAuto');
    }
  }
  function stopVocFlashAuto() {
    if (vocFlashAutoTimer) { try { window.clearTimeout(vocFlashAutoTimer); } catch (e) {} vocFlashAutoTimer = null; }
    if (vocFlashAuto) { vocFlashAuto = false; vocFlashAutoToken++; }
    paintVocFlashTools();
  }
  function scheduleVocFlashAutoNext(token) {
    if (vocFlashAutoTimer) { try { window.clearTimeout(vocFlashAutoTimer); } catch (e) {} vocFlashAutoTimer = null; }
    vocFlashAutoTimer = window.setTimeout(function () {
      vocFlashAutoTimer = null;
      if (!vocFlashAuto || token !== vocFlashAutoToken) return;
      var items = vocFlashItems();
      if (!items.length) { stopVocFlashAuto(); return; }
      vocFlashIdx = (vocFlashIdx + 1) % items.length;
      vocFlashAutoToken++;
      renderVocFlash(items);
      vocFlashAutoRun(vocFlashAutoToken);
    }, VOC_FLASH_AUTO_GAP);
  }
  function vocFlashSpeakAuto(text, rate, cb) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') { window.setTimeout(function () { cb('error'); }, 40); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'ja-JP'; u.rate = rate || 1; u.pitch = 1;
      applyVoice(u, 'ja-JP');
      var done = false, fb = null;
      function fin(res) { if (done) return; done = true; if (fb) { try { window.clearTimeout(fb); } catch (e) {} } if (cb) cb(res || 'done'); }
      u.onend = function () { fin('done'); };
      u.onerror = function () { fin('error'); };
      window.speechSynthesis.speak(u);
      var est = Math.min(15000, 900 + String(text).length * 240 / (rate || 1));
      fb = window.setTimeout(function () { fin('done'); }, est);
      questStep('listen');
    } catch (e) { window.setTimeout(function () { cb('error'); }, 50); }
  }
  function vocFlashAutoRun(token) {
    if (!vocFlashAuto || token !== vocFlashAutoToken) return;
    var items = vocFlashItems();
    if (!items.length) { stopVocFlashAuto(); return; }
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    var it = items[vocFlashIdx];
    if (!it) { stopVocFlashAuto(); return; }
    vocFlashSpeakAuto(it.jp, 1, function () {
      if (!vocFlashAuto || token !== vocFlashAutoToken) return;
      var el = $('#vocFlash');
      if (el && !vocFlipped) { vocFlipped = true; el.classList.add('is-flipped'); el.setAttribute('aria-pressed', 'true'); }
      scheduleVocFlashAutoNext(token);
    });
  }
  function toggleVocFlashAuto() {
    if (vocFlashAuto) { stopVocFlashAuto(); return; }
    if (vocMode !== 'flash') setVocabMode('flash');
    var items = vocFlashItems();
    if (!items.length) return;
    vocFlashAuto = true;
    vocFlashAutoToken++;
    paintVocFlashTools();
    vocFlashAutoRun(vocFlashAutoToken);
  }
  function toggleVocFlashShuffle() {
    var wasAuto = vocFlashAuto;
    if (vocFlashAuto) stopVocFlashAuto();
    vocFlashShuffle = !vocFlashShuffle;
    vocFlashShuffleSeed++;
    vocFlashOrder = null;
    vocFlashIdx = 0;
    renderVocFlash();
    paintVocFlashTools();
    if (wasAuto) toggleVocFlashAuto();
  }
  function clearVocFlashDrag() {
    var el = $('#vocFlash');
    if (!el) return;
    el.style.transform = '';
    el.classList.remove('is-dragging', 'swipe-left', 'swipe-right');
  }
  function setVocFlashDrag(dx) {
    var el = $('#vocFlash');
    if (!el) return;
    var rot = Math.max(-10, Math.min(10, dx / 14));
    el.style.transform = 'translateX(' + Math.round(dx) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
    el.classList.add('is-dragging');
    el.classList.toggle('swipe-left', dx < -14);
    el.classList.toggle('swipe-right', dx > 14);
  }
  function vocFlashSwipe(dir) {
    if (vocSwipeBusy) return;
    var items = vocFlashItems();
    if (!items.length) return;
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    var it = items[vocFlashIdx];
    if (!it) return;
    if (vocFlashAuto) stopVocFlashAuto();
    if (dir === 'left') {
      /* 👈 "Still confused" → auto-register in the 🔁 Review Notebook (SRS 1·3·7·14·30) */
      srsAdd('vocab:' + it.id, true);
      showToast(t('vocFlashAddedSrs'));
    } else {
      /* 👉 "Got it!" → next card */
      showToast(t('vocFlashGotItToast'));
    }
    var el = $('#vocFlash');
    vocSwipeBusy = true;
    if (el) {
      el.classList.remove('is-dragging', 'swipe-left', 'swipe-right');
      el.style.transform = '';
      el.classList.add(dir === 'left' ? 'is-out-left' : 'is-out-right');
    }
    window.setTimeout(function () {
      vocSwipeBusy = false;
      var list = vocFlashItems();
      if (!list.length) return;
      vocFlashIdx = (vocFlashIdx + 1) % list.length;
      renderVocFlash(list);
    }, 170);
  }
  function bindVocFlashGestures() {
    var scene = $('#vocFlashScene');
    if (!scene || scene.getAttribute('data-gestures-bound') === '1') return;
    scene.setAttribute('data-gestures-bound', '1');
    scene.addEventListener('pointerdown', function (ev) {
      if (vocMode !== 'flash') return;
      if (ev.target instanceof Element && ev.target.closest('button, [data-speak]')) return;
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      if (!$('#vocFlash')) return;
      vocSwipe = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, dx: 0, dy: 0, moved: false, captured: false };
    });
    scene.addEventListener('pointermove', function (ev) {
      if (!vocSwipe || vocSwipe.id !== ev.pointerId) return;
      var dx = ev.clientX - vocSwipe.x0, dy = ev.clientY - vocSwipe.y0;
      vocSwipe.dx = dx; vocSwipe.dy = dy;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) vocSwipe.moved = true;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (ev.cancelable) ev.preventDefault();
        if (!vocSwipe.captured) { vocSwipe.captured = true; try { scene.setPointerCapture(ev.pointerId); } catch (e) {} }
        setVocFlashDrag(dx);
      }
    });
    function endSwipe(ev) {
      if (!vocSwipe || (ev && vocSwipe.id !== ev.pointerId)) return;
      var sw = vocSwipe; vocSwipe = null;
      if (sw.captured) { try { scene.releasePointerCapture(sw.id); } catch (e) {} }
      if (Math.abs(sw.dx) >= VOC_SWIPE_THRESHOLD && Math.abs(sw.dx) > Math.abs(sw.dy)) {
        vocFlashSwipe(sw.dx < 0 ? 'left' : 'right');
      } else {
        clearVocFlashDrag();
      }
    }
    scene.addEventListener('pointerup', endSwipe);
    scene.addEventListener('pointercancel', function () { vocSwipe = null; clearVocFlashDrag(); });
  }
  function vocFlashNums(it) { return String(it.id || '').split('-').pop(); }
  function renderVocFlash(items) {
    items = items || vocFlashItems();
    var scene = $('#vocFlashScene'), acts = $('#vocFlashActs'), cnt = $('#vocFlashCount');
    paintVocFlashTools();
    bindVocFlashGestures();
    if (!scene) return;
    if (!items.length) {
      if (cnt) cnt.textContent = '0 / 0';
      scene.innerHTML = '<div class="empty">' + esc(state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat')) + '</div>';
      if (acts) acts.innerHTML = '';
      var pg0 = $('#vocFlashProg'), fl0 = $('#vocFlashProgFill');
      if (pg0) { pg0.setAttribute('aria-valuemax', 0); pg0.setAttribute('aria-valuenow', 0); }
      if (fl0) fl0.style.width = '0%';
      var pv0 = $('#vocFlashPrev'), nx0 = $('#vocFlashNext');
      if (pv0) pv0.disabled = true;
      if (nx0) nx0.disabled = true;
      return;
    }
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    if (vocFlashIdx < 0) vocFlashIdx = items.length - 1;
    var it = items[vocFlashIdx];
    var c = vocCat(it.cat);
    var saved = !!state.vocSaved[it.id];
    var srsOn = !!state.srs['vocab:' + it.id];
    var pro = it.tier === 'pro' && !isPro();
    vocFlipped = false;
    if (cnt) cnt.textContent = (vocFlashIdx + 1) + ' / ' + items.length;
    var prog = $('#vocFlashProg'), fill = $('#vocFlashProgFill');
    if (prog) { prog.setAttribute('aria-valuemax', items.length); prog.setAttribute('aria-valuenow', vocFlashIdx + 1); }
    if (fill) fill.style.width = (Math.round(((vocFlashIdx + 1) / items.length) * 10000) / 100) + '%';
    var pv = $('#vocFlashPrev'), nx = $('#vocFlashNext');
    if (pv) pv.disabled = false;
    if (nx) nx.disabled = false;
    var front = '<span class="vcf-tag">' + esc((c ? c.icon + ' ' + pick(c.name) : '') + ' · #' + vocFlashNums(it)) + '</span>' +
      (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '<span class="vcf-jp notranslate" translate="no" lang="ja">' + esc(it.jp) + '</span>' +
      '<span class="vcf-kana notranslate" translate="no" lang="ja">' + esc(it.kana) + '</span>' +
      '<span class="vcf-rom phonetic">' + esc(it.romaji) + '</span>' +
      '<button class="vcf-tts" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + it.jp) + '">🔊</button>' +
      '<span class="vcf-hint">' + esc(t('vocFlashFlipHint')) + '</span>';
    var back = '<span class="vcf-phon notranslate" translate="no" lang="ja">' + esc(it.kana) + '</span>' +
      '<span class="vcf-mean">' + esc(pick(it.t)) + '</span>' +
      '<span class="vcf-ex-jp notranslate" translate="no" lang="ja">' + esc(it.ex.jp) + '</span>' +
      '<span class="vcf-ex-kana notranslate" translate="no" lang="ja">' + esc(it.ex.kana) + '</span>' +
      '<span class="vcf-ex-rom phonetic">' + esc(it.ex.romaji) + '</span>' +
      '<span class="vcf-ex-mean">' + esc(pick(it.ex.t)) + '</span>' +
      (pro ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '');
    scene.innerHTML = '<div class="vcf-card" id="vocFlash" data-voc-flip="' + esc(it.id) + '" role="button" tabindex="0" aria-pressed="false" aria-label="' + esc(t('vocFlashFlipHint') + ': ' + it.jp) + '">' +
      '<span class="vcf-swipe-tag vcf-swipe-tag-l" aria-hidden="true">← ' + esc(t('vocFlashConfused')) + '</span>' +
      '<span class="vcf-swipe-tag vcf-swipe-tag-r" aria-hidden="true">' + esc(t('vocFlashGotIt')) + ' →</span>' +
      '<div class="vcf-inner">' +
        '<div class="vcf-face vcf-front">' + front + '</div>' +
        '<div class="vcf-face vcf-back">' + back + '</div>' +
      '</div>' +
    '</div>';
    if (acts) {
      acts.innerHTML =
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex.jp) + '" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex.jp) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex.jp) + '" aria-label="' + esc(t('loop3Aria') + ': ' + it.ex.jp) + '">' + esc(t('loop3')) + '</button>' +
        '<button class="vcf-ico vcf-srs' + (srsOn ? ' is-on' : '') + '" type="button" data-srs-add="vocab:' + esc(it.id) + '" aria-pressed="' + srsOn + '" aria-label="' + esc(t('rvAddAria')) + '">🔁</button>' +
        '<button class="vcf-ico vcf-star' + (saved ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + saved + '" aria-label="' + esc(saved ? t('starAriaOn') : t('starAria')) + '">' + (saved ? '★' : '☆') + '</button>';
    }
  }
  function setVocabMode(mode) {
    var next = (mode === 'flash') ? 'flash' : 'list';
    if (next !== 'flash' && vocFlashAuto) stopVocFlashAuto();
    vocMode = next;
    renderVocab();
  }
  function flipVocFlash() {
    var el = $('#vocFlash');
    if (!el) return;
    if (vocFlashAuto) stopVocFlashAuto();
    vocFlipped = !vocFlipped;
    el.classList.toggle('is-flipped', vocFlipped);
    el.setAttribute('aria-pressed', vocFlipped ? 'true' : 'false');
  }
  function stepVocFlash(delta) {
    if (vocFlashAuto) stopVocFlashAuto();
    var items = vocFlashItems();
    if (!items.length) return;
    vocFlashIdx = (vocFlashIdx + delta + items.length) % items.length;
    renderVocFlash(items);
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
    if (hint) hint.textContent = isPro() ? t('rizzMetaPro') : fmt('metaHint', { s: sCount, p: all.length - sCount });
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
    else if (type === 'connectors') { glueList().forEach(function (x) { if (x.id === rid) it = x; }); if (it) { jp = it.jp; kana = it.kana; romaji = it.romaji; meaning = pick(it.t); speak = (it.ex && it.ex.jp) || it.jp; tier = it.tier; } }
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
    else if (type === 'connectors') glueList().forEach(function (x) { out.push({ jp: x.jp, meaning: pick(x.t) }); });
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
  var GS_ORDER = ['vocab', 'survival', 'patterns', 'business', 'humor', 'literal', 'connectors', 'dialects', 'anime', 'vibe', 'rizz', 'places', 'jfood'];
  var GS_LABEL = { vocab: 'gsTypeVocab', survival: 'gsTypeSurvival', patterns: 'gsTypePatterns', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'gsTypeGlue', dialects: 'gsTypeDialects', anime: 'gsTypeAnime', vibe: 'gsTypeVibe', rizz: 'gsTypeRizz', places: 'gsTypePlaces', jfood: 'gsTypeJfood' };
  var GS_ICON = { vocab: '📚', survival: '🧳', patterns: '🧩', business: '💼', humor: '😂', literal: '🔄', connectors: '🔗', dialects: '🐙', anime: '🎬', vibe: '🌡️', rizz: '💘', places: '🗾', jfood: '🍜' };
  var GS_LIMIT = 6;
  var gsCache = null;

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor & Hidden Meaning 300 · 🔄 Literal vs Natural 200 ═══════════════
     Data: data-business-140.js (window.MALPOP_JP_BUSINESS) · data-humor-300.js (window.MALPOP_JP_HUMOR) ·
     data-literal-200.js (window.MALPOP_JP_LITERAL) — lazy-loaded the first time each tab or 🔍 Search needs them. */
  var BZ = null, HM = null, LT = null;
  var bizLoading = false, bizWaiters = [], humLoading = false, humWaiters = [], litLoading = false, litWaiters = [];
  var BIZ_CATS = ['email', 'meeting', 'schedule', 'negotiation', 'titles'];
  var BIZ_ICONS = { email: '✉️', meeting: '📊', schedule: '📅', negotiation: '🤝', titles: '👔' };
  var HUM_CATS = ['softno', 'irony', 'banter', 'kuuki', 'idiom', 'social'];
  var HUM_ICONS = { softno: '🙅', irony: '🙃', banter: '😂', kuuki: '👀', idiom: '💬', social: '🍻' };
  var LIT_CATS = ['grammar', 'honorific', 'wordorder', 'vocab', 'idiom'];
  var LIT_ICONS = { grammar: '🧩', honorific: '🎩', wordorder: '🔀', vocab: '📝', idiom: '💬' };

  function bizReady() { return !!(BZ && BZ.items); }
  function humReady() { return !!(HM && HM.items); }
  function litReady() { return !!(LT && LT.items); }
  function parityAfterLoad() {
    gsCache = null;
    try { applyStaticI18n(); } catch (e) {}
    var gsm = document.getElementById('searchModal');
    if (gsm && !gsm.hidden) { try { renderGlobalSearch(); } catch (e) {} }
  }
  function ensureBusiness(cb) {
    if (bizReady()) { if (cb) cb(); return; }
    if (cb) bizWaiters.push(cb);
    if (bizLoading) return;
    bizLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-business-140.js'; sc.async = true;
    sc.onload = function () {
      bizLoading = false; BZ = window.MALPOP_JP_BUSINESS || { items: [] };
      parityAfterLoad();
      var ws = bizWaiters; bizWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[business]', e); } });
      if (state.tab === 'business') renderBusiness();
    };
    sc.onerror = function () { bizLoading = false; console.error('MalPop Japanese: data-business-140.js failed to load'); };
    document.head.appendChild(sc);
  }
  function ensureHumor(cb) {
    if (humReady()) { if (cb) cb(); return; }
    if (cb) humWaiters.push(cb);
    if (humLoading) return;
    humLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-humor-300.js'; sc.async = true;
    sc.onload = function () {
      humLoading = false; HM = window.MALPOP_JP_HUMOR || { items: [] };
      parityAfterLoad();
      var ws = humWaiters; humWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[humor]', e); } });
      if (state.tab === 'humor') renderHumor();
    };
    sc.onerror = function () { humLoading = false; console.error('MalPop Japanese: data-humor-300.js failed to load'); };
    document.head.appendChild(sc);
  }
  function ensureLiteral(cb) {
    if (litReady()) { if (cb) cb(); return; }
    if (cb) litWaiters.push(cb);
    if (litLoading) return;
    litLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-literal-200.js'; sc.async = true;
    sc.onload = function () {
      litLoading = false; LT = window.MALPOP_JP_LITERAL || { items: [] };
      parityAfterLoad();
      var ws = litWaiters; litWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[literal]', e); } });
      if (state.tab === 'literal') renderLiteral();
    };
    sc.onerror = function () { litLoading = false; console.error('MalPop Japanese: data-literal-200.js failed to load'); };
    document.head.appendChild(sc);
  }
  /* 🧩 Patterns ext2k (data-patterns-ext2k.js, +2,000 · 10-language meanings/examples) */
  var patExtLoaded = false, patExtLoading = false, patExtWaiters = [];
  function patternsExtLoaded() { return patExtLoaded || !!(window.MALPOP_JP_PATTERNS_EXT && window.MALPOP_JP_PATTERNS_EXT.items); }
  function ensurePatternsExt(cb) {
    if (patternsExtLoaded()) { patExtLoaded = true; if (cb) cb(); return; }
    if (cb) patExtWaiters.push(cb);
    if (patExtLoading) return;
    patExtLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-patterns-ext2k.js'; sc.async = true;
    sc.onload = function () {
      patExtLoading = false; patExtLoaded = true;
      patCache = null;
      parityAfterLoad();
      var ws = patExtWaiters; patExtWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[patterns-ext]', e); } });
      if (state.tab === 'patterns') renderPatterns();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { patExtLoading = false; console.error('MalPop Japanese: data-patterns-ext2k.js failed to load'); };
    document.head.appendChild(sc);
  }

  /* 🧩 v2.7 — data-patterns-ext3k.js (+1,000 patterns · 5 categories × 200): lazy-loaded the first time the Patterns tab or 🔍 search needs it. */
  var patExt3Loaded = false, patExt3Loading = false, patExt3Waiters = [];
  function patternsExt3Loaded() {
    if (patExt3Loaded) return true;
    var ps = window.MALPOP_JP_PATTERNS_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext3k-1000') return true;
    return false;
  }
  function ensurePatternsExt3(cb) {
    if (patternsExt3Loaded()) { patExt3Loaded = true; if (cb) cb(); return; }
    if (cb) patExt3Waiters.push(cb);
    if (patExt3Loading) return;
    patExt3Loading = true;
    var sc = document.createElement('script');
    sc.src = 'data-patterns-ext3k.js'; sc.async = true;
    sc.onload = function () {
      patExt3Loading = false; patExt3Loaded = true;
      patCache = null; gsCache = null; srsPoolCache = {};
      parityAfterLoad();
      var ws = patExt3Waiters; patExt3Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[patterns-ext3]', e); } });
      if (state.tab === 'patterns') renderPatterns();
      if (state.tab === 'review') { try { renderReview(); } catch (e) {} }
    };
    sc.onerror = function () { patExt3Loading = false; console.error('MalPop Japanese: data-patterns-ext3k.js failed to load'); };
    document.head.appendChild(sc);
  }

  function parityUnlocked(it) { return !!(it && (it.tier === 'sample' || isPro())); }
  function parityCount(tplKey, n) { return String(t(tplKey) || '{n}').replace('{n}', n); }
  function bizCatLabel(cid) { return (BIZ_ICONS[cid] || '💼') + ' ' + t('bizCat_' + cid); }
  function humCatLabel(cid) { return (HUM_ICONS[cid] || '😂') + ' ' + t('humCat_' + cid); }
  function litCatLabel(cid) { return (LIT_ICONS[cid] || '🔄') + ' ' + t('litCat_' + cid); }
  function parityNum(it) { return '#' + String(it.id || '').split('-')[1]; }
  function parityActsHTML(jp) {
    return '<div class="actions parity-acts">' +
      '<button class="act act-primary" type="button" data-speak="' + esc(jp) + '" data-rate="1" data-pulse="1">' + esc(t('listen')) + '</button>' +
      '<button class="act act-soft" type="button" data-speak="' + esc(jp) + '" data-rate="0.8" data-pulse="1">' + esc(t('slow')) + '</button>' +
      '<button class="act act-loop" type="button" data-loop3="' + esc(jp) + '" aria-label="' + esc(t('loop3Aria') + ': ' + jp) + '">' + esc(t('loop3')) + '</button>' +
    '</div>';
  }
  function parityProBtn(reason, tKey, sKey) {
    return '<div class="parity-pro-note" id="' + esc(reason) + 'ProNote">' +
      '<button class="tone-pro-btn" type="button" data-pro="' + esc(reason) + '">' +
        '<span class="tpb-ico" aria-hidden="true">👑</span>' +
        '<span class="tpb-txt"><b>' + esc(t(tKey)) + '</b><small>' + esc(t(sKey)) + '</small></span>' +
        '<span class="lock-arrow" aria-hidden="true">›</span>' +
      '</button></div>';
  }

  /* ── 💼 Business 140 ── */
  function bizList() { return (BZ && BZ.items) ? BZ.items : []; }
  function bizFiltered() { return bizList().filter(function (it) { return state.bizCat === 'all' || it.cat === state.bizCat; }); }
  function bizPillsHTML() {
    var list = bizList();
    var html = '<button class="pill' + (state.bizCat === 'all' ? ' is-active' : '') + '" type="button" data-biz-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    BIZ_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (state.bizCat === cid ? ' is-active' : '') + '" type="button" data-biz-cat="' + cid + '">' + esc(bizCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function bizCard(it) {
    var unlocked = parityUnlocked(it);
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(bizCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="sample-badge parity-sample">' + esc(t('sample')) + '</span>' : '') : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
    '</div>';
    var head = '<h3 class="parity-jp notranslate" lang="ja" translate="no">' + esc(it.ja) + '</h3>' +
      '<p class="parity-rom phonetic notranslate" translate="no">' + esc(it.rom) + '</p>' +
      '<p class="parity-en" lang="en" translate="no">' + esc(it.en) + '</p>';
    if (!unlocked) {
      return '<article class="card parity-card biz-card is-locked" data-id="' + esc(it.id) + '" data-pro="business" role="button" tabindex="0">' + top + head +
        '<button class="lock-row" type="button" data-pro="business"><span>' + esc(t('bizLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    return '<article class="card parity-card biz-card" data-id="' + esc(it.id) + '">' + top + head +
      '<div class="tip-box parity-tip"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p lang="en" translate="no">' + esc(it.tip) + '</p></div>' +
      parityActsHTML(it.ja) +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList') || !bizReady()) return;
    var items = bizFiltered();
    var pills = $('#bizPills'); if (pills) pills.innerHTML = bizPillsHTML();
    var cnt = $('#bizCount'); if (cnt) cnt.textContent = parityCount('bizCountTpl', items.length);
    var hint = $('#bizMetaHint'); if (hint) hint.textContent = isPro() ? t('bizMetaPro') : t('bizMetaHint');
    var dn = $('#bizDataNote'); if (dn) dn.hidden = (state.lang === 'en');
    var pn = $('#bizProNoteBox'); if (pn) pn.innerHTML = isPro() ? '' : parityProBtn('business', 'bizProNoteT', 'bizProNoteS');
    var list = $('#bizList');
    var show = items.slice(0, state.bizPage * PARITY_PAGE);
    list.innerHTML = show.map(bizCard).join('');
    var em = $('#bizEmpty'); if (em) em.hidden = items.length > 0;
    var more = $('#bizMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
  }

  /* ── 😂 Humor & Hidden Meaning 300 ── */
  function humList() { return (HM && HM.items) ? HM.items : []; }
  function humFiltered() { return humList().filter(function (it) { return state.humCat === 'all' || it.cat === state.humCat; }); }
  function humPillsHTML() {
    var list = humList();
    var html = '<button class="pill' + (state.humCat === 'all' ? ' is-active' : '') + '" type="button" data-hum-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    HUM_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (state.humCat === cid ? ' is-active' : '') + '" type="button" data-hum-cat="' + cid + '">' + esc(humCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function humCard(it) {
    var unlocked = parityUnlocked(it);
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(humCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="sample-badge parity-sample">' + esc(t('sample')) + '</span>' : '') : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
    '</div>';
    var head = '<h3 class="parity-jp notranslate" lang="ja" translate="no">' + esc(it.ja) + '</h3>' +
      '<p class="parity-rom phonetic notranslate" translate="no">' + esc(it.rom) + '</p>';
    var surface = '<div class="hm-box hm-surface"><span class="hm-tag">' + esc(t('humSurfaceTag')) + '</span><p lang="en" translate="no">' + esc(it.literal) + '</p></div>';
    if (!unlocked) {
      return '<article class="card parity-card hum-card is-locked" data-id="' + esc(it.id) + '" data-pro="humor" role="button" tabindex="0">' + top + head + surface +
        '<div class="hm-box hm-real is-blurred" aria-hidden="true"><span class="hm-tag">' + esc(t('humRealTag')) + '</span><p lang="en" translate="no">' + esc(it.en) + '</p></div>' +
        '<button class="lock-row" type="button" data-pro="humor"><span>' + esc(t('humLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    return '<article class="card parity-card hum-card" data-id="' + esc(it.id) + '">' + top + head + surface +
      '<div class="hm-box hm-real"><span class="hm-tag">' + esc(t('humRealTag')) + '</span><p lang="en" translate="no">' + esc(it.en) + '</p></div>' +
      '<div class="hm-box hm-nunchi"><span class="hm-tag">' + esc(t('humNunchiTag')) + '</span><p lang="en" translate="no">' + esc(it.nunchi) + '</p></div>' +
      parityActsHTML(it.ja) +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList') || !humReady()) return;
    var items = humFiltered();
    var pills = $('#humPills'); if (pills) pills.innerHTML = humPillsHTML();
    var cnt = $('#humCount'); if (cnt) cnt.textContent = parityCount('humCountTpl', items.length);
    var hint = $('#humMetaHint'); if (hint) hint.textContent = isPro() ? t('humMetaPro') : t('humMetaHint');
    var dn = $('#humDataNote'); if (dn) dn.hidden = (state.lang === 'en');
    var pn = $('#humProNoteBox'); if (pn) pn.innerHTML = isPro() ? '' : parityProBtn('humor', 'humProNoteT', 'humProNoteS');
    var list = $('#humList');
    var show = items.slice(0, state.humPage * PARITY_PAGE);
    list.innerHTML = show.map(humCard).join('');
    var em = $('#humEmpty'); if (em) em.hidden = items.length > 0;
    var more = $('#humMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
  }

  /* ── 🔄 Literal vs Natural 200 ── */
  function litList() { return (LT && LT.items) ? LT.items : []; }
  function litFiltered() { return litList().filter(function (it) { return state.litCat === 'all' || it.cat === state.litCat; }); }
  function litPillsHTML() {
    var list = litList();
    var html = '<button class="pill' + (state.litCat === 'all' ? ' is-active' : '') + '" type="button" data-lit-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    LIT_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (state.litCat === cid ? ' is-active' : '') + '" type="button" data-lit-cat="' + cid + '">' + esc(litCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function litCard(it) {
    var unlocked = parityUnlocked(it);
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(litCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="sample-badge parity-sample">' + esc(t('sample')) + '</span>' : '') : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
    '</div>';
    var wrong = '<div class="lit-row lit-wrong"><span class="lit-tag">' + esc(t('litWrongTag')) + '</span>' +
      '<p class="lit-jp notranslate" lang="ja" translate="no">' + esc(it.wrong) + '</p>' +
      '<p class="lit-rom phonetic notranslate" translate="no">' + esc(it.wrongRom) + '</p></div>';
    if (!unlocked) {
      return '<article class="card parity-card lit-card is-locked" data-id="' + esc(it.id) + '" data-pro="literal" role="button" tabindex="0">' + top + wrong +
        '<div class="lit-row lit-right is-blurred" aria-hidden="true"><span class="lit-tag">' + esc(t('litRightTag')) + '</span>' +
          '<p class="lit-jp notranslate" lang="ja" translate="no">' + esc(it.ja) + '</p>' +
          '<p class="lit-en" lang="en" translate="no">' + esc(it.en) + '</p></div>' +
        '<button class="lock-row" type="button" data-pro="literal"><span>' + esc(t('litLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    return '<article class="card parity-card lit-card" data-id="' + esc(it.id) + '">' + top + wrong +
      '<div class="lit-arrow" aria-hidden="true">↓</div>' +
      '<div class="lit-row lit-right"><span class="lit-tag">' + esc(t('litRightTag')) + '</span>' +
        '<p class="lit-jp notranslate" lang="ja" translate="no">' + esc(it.ja) + '</p>' +
        '<p class="lit-rom phonetic notranslate" translate="no">' + esc(it.rom) + '</p>' +
        '<p class="lit-en" lang="en" translate="no">' + esc(it.en) + '</p></div>' +
      '<div class="tip-box parity-tip"><span class="tip-tag">' + esc(t('litWhyTag')) + '</span><p lang="en" translate="no">' + esc(it.why) + '</p></div>' +
      parityActsHTML(it.ja) +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList') || !litReady()) return;
    var items = litFiltered();
    var pills = $('#litPills'); if (pills) pills.innerHTML = litPillsHTML();
    var cnt = $('#litCount'); if (cnt) cnt.textContent = parityCount('litCountTpl', items.length);
    var hint = $('#litMetaHint'); if (hint) hint.textContent = isPro() ? t('litMetaPro') : t('litMetaHint');
    var dn = $('#litDataNote'); if (dn) dn.hidden = (state.lang === 'en');
    var pn = $('#litProNoteBox'); if (pn) pn.innerHTML = isPro() ? '' : parityProBtn('literal', 'litProNoteT', 'litProNoteS');
    var list = $('#litList');
    var show = items.slice(0, state.litPage * PARITY_PAGE);
    list.innerHTML = show.map(litCard).join('');
    var em = $('#litEmpty'); if (em) em.hidden = items.length > 0;
    var more = $('#litMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
  }

  /* ═══════════════ v2.3 — 🔗 Glue Words 100 · connectors · adverbs · particles · fillers · casual ↔ polite pairs ═══════════════
     Data: data-connectors-100.js (window.MALPOP_JP_CONNECTORS) — lazy-loaded the first time the 🔗 tab, 🔍 Search or 🎧 Hands-Free needs it. */
  var GL = null;
  var glueLoading = false, glueWaiters = [];
  var GLUE_CATS = ['connector', 'adverb', 'particle', 'filler', 'pair'];
  var GLUE_ICONS = { connector: '🔗', adverb: '✨', particle: '🏷️', filler: '🗣️', pair: '⚖️' };

  function glueReady() { return !!(GL && GL.items); }
  function ensureConnectors(cb) {
    if (glueReady()) { if (cb) cb(); return; }
    if (cb) glueWaiters.push(cb);
    if (glueLoading) return;
    glueLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-connectors-100.js'; sc.async = true;
    sc.onload = function () {
      glueLoading = false; GL = window.MALPOP_JP_CONNECTORS || { items: [] };
      parityAfterLoad();
      var ws = glueWaiters; glueWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[connectors]', e); } });
      if (state.tab === 'connectors') renderConnectors();
    };
    sc.onerror = function () { glueLoading = false; console.error('MalPop Japanese: data-connectors-100.js failed to load'); };
    document.head.appendChild(sc);
  }
  function loadGlueSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.glueSaved) || '[]') || []; } catch (e) {}
    state.glueSaved = {};
    arr.forEach(function (id) { state.glueSaved[id] = true; });
  }
  function saveGlueSaved() {
    var arr = [];
    for (var k in state.glueSaved) if (state.glueSaved[k]) arr.push(k);
    store.set(LS.glueSaved, JSON.stringify(arr));
  }
  function glueSavedCount() { var n = 0; for (var k in state.glueSaved) if (state.glueSaved[k]) n++; return n; }
  function glueList() { return (GL && GL.items) ? GL.items : []; }
  function glueFiltered() {
    var items = glueList();
    if (state.glueCat === 'all') return items;
    if (state.glueCat === 'saved') return items.filter(function (it) { return !!state.glueSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.glueCat; });
  }
  function glueCatLabel(cid) { return (GLUE_ICONS[cid] || '🔗') + ' ' + t('glueCat_' + cid); }
  function gluePillsHTML() {
    var list = glueList();
    var html = '<button class="pill' + (state.glueCat === 'all' ? ' is-active' : '') + '" type="button" data-glue-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    GLUE_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (state.glueCat === cid ? ' is-active' : '') + '" type="button" data-glue-cat="' + cid + '">' + esc(glueCatLabel(cid)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.glueCat === 'saved' ? ' is-active' : '') + '" type="button" data-glue-cat="saved">' + esc(fmt('vocSaved', { n: glueSavedCount() })) + '</button>';
    return html;
  }
  function glueCard(it) {
    var unlocked = parityUnlocked(it);
    var isPair = it.cat === 'pair';
    var saved = !!state.glueSaved[it.id];
    var srsOn = !!state.srs['connectors:' + it.id];
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(glueCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '') : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '<button class="star-btn srs-btn' + (srsOn ? ' is-on' : '') + '" type="button" data-srs-add="connectors:' + esc(it.id) + '" aria-pressed="' + srsOn + '" aria-label="' + esc(t('rvAddAria')) + '">🔁</button>' +
      '<button class="star-btn' + (saved ? ' is-on' : '') + '" type="button" data-glue-star="' + esc(it.id) + '" aria-pressed="' + saved + '" aria-label="' + esc(saved ? t('starAriaOn') : t('starAria')) + '">' + (saved ? '★' : '☆') + '</button>' +
    '</div>';
    var head;
    if (isPair) {
      head = '<div class="glue-pair">' +
        '<div class="glue-pair-row glue-pair-casual"><span class="glue-pair-tag">' + esc(t('glueCasualTag')) + '</span>' +
          '<b class="glue-pair-jp notranslate" lang="ja" translate="no">' + esc(it.jp) + '</b>' +
          '<span class="glue-pair-rom phonetic notranslate" translate="no">' + esc(it.romaji) + '</span>' +
          '<button class="cmp-listen glue-word-btn" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen') + ': ' + it.jp) + '">🔊</button></div>' +
        '<div class="glue-pair-arrow" aria-hidden="true">↔</div>' +
        '<div class="glue-pair-row glue-pair-polite"><span class="glue-pair-tag">' + esc(t('gluePoliteTag')) + '</span>' +
          '<b class="glue-pair-jp notranslate" lang="ja" translate="no">' + esc(it.polite) + '</b>' +
          '<span class="glue-pair-rom phonetic notranslate" translate="no">' + esc(it.politeRomaji) + '</span>' +
          '<button class="cmp-listen glue-word-btn" type="button" data-speak="' + esc(it.polite) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen') + ': ' + it.polite) + '">🔊</button></div>' +
      '</div>' +
      '<p class="parity-en">' + esc(pick(it.t)) + '</p>';
    } else {
      head = '<div class="glue-wrow"><div class="glue-wmain">' +
        '<h3 class="parity-jp notranslate" lang="ja" translate="no">' + esc(it.jp) + '</h3>' +
        '<p class="parity-rom phonetic notranslate" translate="no">' + esc(it.romaji) + '</p>' +
        '<p class="parity-en">' + esc(pick(it.t)) + '</p>' +
      '</div>' +
      '<button class="speak-big" type="button" data-speak="' + esc(it.jp) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen') + ': ' + it.jp) + '">🔊</button></div>';
    }
    var easy = '<div class="glue-easy' + (unlocked ? '' : ' is-blurred') + '"' + (unlocked ? '' : ' aria-hidden="true"') + '><span class="hm-tag">' + esc(t('glueEasyTag')) + '</span><p>' + esc(pick(it.easy)) + '</p></div>';
    if (!unlocked) {
      return '<article class="card parity-card glue-card is-locked" data-id="' + esc(it.id) + '" data-pro="connectors" role="button" tabindex="0">' + top + head + easy +
        '<button class="lock-row" type="button" data-pro="connectors"><span>' + esc(t('glueLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    var ex = it.ex || {};
    var exHtml = '<div class="glue-ex"><span class="hm-tag">' + esc(t('glueExTag')) + '</span>' +
      '<p class="glue-ex-jp notranslate" lang="ja" translate="no">' + esc(ex.jp) + '</p>' +
      '<p class="glue-ex-kana notranslate" lang="ja" translate="no">' + esc(ex.kana) + '</p>' +
      '<p class="glue-ex-rom phonetic notranslate" translate="no">' + esc(ex.romaji) + '</p>' +
      '<p class="glue-ex-t">' + esc(pick(ex.t)) + '</p></div>';
    return '<article class="card parity-card glue-card" data-id="' + esc(it.id) + '">' + top + head + easy + exHtml +
      parityActsHTML(ex.jp || it.jp) +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#glueList') || !glueReady()) return;
    var items = glueFiltered();
    var pills = $('#gluePills'); if (pills) pills.innerHTML = gluePillsHTML();
    var cnt = $('#glueCount'); if (cnt) cnt.textContent = parityCount('glueCountTpl', items.length);
    var hint = $('#glueMetaHint'); if (hint) hint.textContent = isPro() ? t('glueMetaPro') : t('glueMetaHint');
    var dn = $('#glueDataNote'); if (dn) dn.hidden = (['en', 'ko', 'es', 'zh'].indexOf(state.lang) !== -1);
    var pn = $('#glueProNoteBox'); if (pn) pn.innerHTML = isPro() ? '' : parityProBtn('connectors', 'glueProNoteT', 'glueProNoteS');
    var list = $('#glueList');
    var show = items.slice(0, state.gluePage * PARITY_PAGE);
    list.innerHTML = show.map(glueCard).join('');
    var em = $('#glueEmpty'); if (em) em.hidden = items.length > 0;
    var more = $('#glueMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
  }

  function gsAll4(obj) { if (!obj) return ''; var a = []; LANGS.forEach(function (l) { if (obj[l]) a.push(obj[l]); }); if (!a.length) return [obj.en, obj.ko, obj.es, obj.zh].join(' '); return a.join(' '); }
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
    if (bizReady()) (BZ.items || []).forEach(function (it) {
      out.push({ type: 'business', id: it.id, badge: bizCatLabel(it.cat),
        jp: it.ja, kana: '', romaji: it.rom, meaning: it.en, sub: it.tip, speak: it.ja,
        hay: [it.ja, it.rom, it.en, it.tip, t('bizCat_' + it.cat)].join(' ') });
    });
    if (humReady()) (HM.items || []).forEach(function (it) {
      out.push({ type: 'humor', id: it.id, badge: humCatLabel(it.cat),
        jp: it.ja, kana: '', romaji: it.rom, meaning: it.en, sub: it.literal + ' — ' + it.nunchi, speak: it.ja,
        hay: [it.ja, it.rom, it.en, it.literal, it.nunchi, t('humCat_' + it.cat)].join(' ') });
    });
    if (litReady()) (LT.items || []).forEach(function (it) {
      out.push({ type: 'literal', id: it.id, badge: litCatLabel(it.cat),
        jp: it.ja, kana: '', romaji: it.rom, meaning: it.en, sub: '❌ ' + it.wrong + ' → ' + it.why, speak: it.ja,
        hay: [it.ja, it.rom, it.wrong, it.wrongRom, it.en, it.why, t('litCat_' + it.cat)].join(' ') });
    });
    if (glueReady()) (GL.items || []).forEach(function (it) {
      var ex = it.ex || {};
      var extra = it.cat === 'pair' ? [it.polite || '', it.politeRomaji || ''] : [];
      out.push({ type: 'connectors', id: it.id, badge: glueCatLabel(it.cat),
        jp: it.jp, kana: '', romaji: it.romaji, meaning: pick(it.t), sub: ex.jp ? (ex.jp + ' — ' + pick(ex.t || {})) : pick(it.easy), speak: ex.jp || it.jp,
        hay: [it.jp, it.kana, it.romaji, it.en, gsAll4(it.t), gsAll4(it.easy), ex.jp, ex.kana, ex.romaji, gsAll4(ex.t || {}), t('glueCat_' + it.cat)].concat(extra).join(' ') });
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
    try { ensurePatternsExt(); ensurePatternsExt3(); ensureBusiness(); ensureHumor(); ensureLiteral(); ensureConnectors(); ensureVocabExt(); ensureVocabExt2(); ensureVocabExt3(); ensureSurvivalExt(); ensureSurvivalExt2(); } catch (e) { console.warn('[search]', e); }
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
    if (micOn) micStop();
    m.hidden = true; document.body.classList.remove('modal-open');
  }
  function gsJump(type, id) {
    if (type === 'patterns' && !patternsExtLoaded()) { closeGlobalSearch(); ensurePatternsExt(function () { if (!patternsExt3Loaded()) ensurePatternsExt3(function () { gsJump2(type, id); }); else gsJump2(type, id); }); return; }
    if (type === 'patterns' && !patternsExt3Loaded()) { closeGlobalSearch(); ensurePatternsExt3(function () { gsJump2(type, id); }); return; }
    if (type === 'business' && !bizReady()) { closeGlobalSearch(); ensureBusiness(function () { gsJump2(type, id); }); return; }
    if (type === 'humor' && !humReady()) { closeGlobalSearch(); ensureHumor(function () { gsJump2(type, id); }); return; }
    if (type === 'literal' && !litReady()) { closeGlobalSearch(); ensureLiteral(function () { gsJump2(type, id); }); return; }
    if (type === 'connectors' && !glueReady()) { closeGlobalSearch(); ensureConnectors(function () { gsJump2(type, id); }); return; }
    if (type === 'vocab' && !vocExt2Loaded()) { closeGlobalSearch(); ensureVocabExt2(function () { ensureVocabExt3(function () { gsJump2(type, id); }); }); return; }
    if (type === 'vocab' && !vocExt3Loaded()) { closeGlobalSearch(); ensureVocabExt3(function () { gsJump2(type, id); }); return; }
    if (type === 'survival' && !survExtLoaded()) { closeGlobalSearch(); ensureSurvivalExt(function () { ensureSurvivalExt2(function () { gsJump2(type, id); }); }); return; }
    if (type === 'survival' && !survExt2Loaded()) { closeGlobalSearch(); ensureSurvivalExt2(function () { gsJump2(type, id); }); return; }
    closeGlobalSearch(); gsJump2(type, id);
  }
  function gsJump2(type, id) {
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
    } else if (type === 'business') {
      state.bizCat = 'all';
      var i6 = 0; (BZ ? BZ.items : []).forEach(function (x, k) { if (x.id === id) i6 = k; });
      state.bizPage = Math.floor(i6 / PARITY_PAGE) + 1;
      selectTab('business'); sel = '.biz-card[data-id="' + id + '"]';
    } else if (type === 'humor') {
      state.humCat = 'all';
      var i7 = 0; (HM ? HM.items : []).forEach(function (x, k) { if (x.id === id) i7 = k; });
      state.humPage = Math.floor(i7 / PARITY_PAGE) + 1;
      selectTab('humor'); sel = '.hum-card[data-id="' + id + '"]';
    } else if (type === 'literal') {
      state.litCat = 'all';
      var i8 = 0; (LT ? LT.items : []).forEach(function (x, k) { if (x.id === id) i8 = k; });
      state.litPage = Math.floor(i8 / PARITY_PAGE) + 1;
      selectTab('literal'); sel = '.lit-card[data-id="' + id + '"]';
    } else if (type === 'connectors') {
      state.glueCat = 'all';
      var i9 = 0; (GL ? GL.items : []).forEach(function (x, k) { if (x.id === id) i9 = k; });
      state.gluePage = Math.floor(i9 / PARITY_PAGE) + 1;
      selectTab('connectors'); sel = '.glue-card[data-id="' + id + '"]';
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
  var REASON_KEY = { survival: 'proNoteSurvival', patterns: 'proNotePatterns', dialects: 'proNoteDialects', anime: 'proNoteAnime', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', places: 'proNotePlaces', jfood: 'proNoteJfood', quiz: 'proNoteQuiz', mic: 'proNoteMic', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors', handsfree: 'proNoteHandsFree', generic: 'proNoteGeneric' };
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

    // 🎙️ voice search mic
    if (tgt.closest('#gMicBtn')) { micStart(); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // 🎧 Hands-Free continuous listening controls
    if (tgt.closest('[data-hf-open]')) { hfOpen(); return; }
    if (tgt.closest('#hfClose')) { hfClose(); return; }
    if (tgt.closest('#hfPlay')) { hfToggle(); return; }
    if (tgt.closest('#hfPrev')) { hfStep(-1); return; }
    if (tgt.closest('#hfNext')) { hfStep(1); return; }
    if (tgt.closest('#hfSpeed')) { hfToggleSpeed(); return; }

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
    var vmode = tgt.closest('[data-voc-mode]');
    if (vmode) { setVocabMode(vmode.getAttribute('data-voc-mode')); return; }
    if (tgt.closest('#vocFlashPrev')) { stepVocFlash(-1); return; }
    if (tgt.closest('#vocFlashNext')) { stepVocFlash(1); return; }
    if (tgt.closest('#vocFlashShuffle')) { toggleVocFlashShuffle(); return; }
    if (tgt.closest('#vocFlashAuto')) { toggleVocFlashAuto(); return; }
    if (tgt.closest('#vocFlashHf')) { hfOpen(); return; }
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { if (vocFlashAuto) stopVocFlashAuto(); state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; vocFlashIdx = 0; vocFlashOrder = null; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    var vflip = tgt.closest('[data-voc-flip]');
    if (vflip && !tgt.closest('button')) { flipVocFlash(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      if (vocFlashAuto) stopVocFlashAuto(); vocFlashIdx = 0; vocFlashOrder = null;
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

    // v2.0 parity tabs: category pills / show more / locked card
    var bcp = tgt.closest('[data-biz-cat]');
    if (bcp) { state.bizCat = bcp.getAttribute('data-biz-cat'); state.bizPage = 1; renderBusiness(); return; }
    var hcp = tgt.closest('[data-hum-cat]');
    if (hcp) { state.humCat = hcp.getAttribute('data-hum-cat'); state.humPage = 1; renderHumor(); return; }
    var lcp = tgt.closest('[data-lit-cat]');
    if (lcp) { state.litCat = lcp.getAttribute('data-lit-cat'); state.litPage = 1; renderLiteral(); return; }
    if (tgt.closest('#bizMore')) { state.bizPage++; renderBusiness(); return; }
    if (tgt.closest('#humMore')) { state.humPage++; renderHumor(); return; }
    if (tgt.closest('#litMore')) { state.litPage++; renderLiteral(); return; }
    var bizlock = tgt.closest('.biz-card.is-locked');
    if (bizlock && !tgt.closest('button')) { openPro('business'); return; }
    var humlock = tgt.closest('.hum-card.is-locked');
    if (humlock && !tgt.closest('button')) { openPro('humor'); return; }
    var litlock = tgt.closest('.lit-card.is-locked');
    if (litlock && !tgt.closest('button')) { openPro('literal'); return; }
    // v2.3 Glue Words: category pills / show more / bookmark / locked card
    var gcp = tgt.closest('[data-glue-cat]');
    if (gcp) { state.glueCat = gcp.getAttribute('data-glue-cat'); state.gluePage = 1; renderConnectors(); return; }
    if (tgt.closest('#glueMore')) { state.gluePage++; renderConnectors(); return; }
    var gsb = tgt.closest('[data-glue-star]');
    if (gsb) {
      var gsid = gsb.getAttribute('data-glue-star');
      if (state.glueSaved[gsid]) { delete state.glueSaved[gsid]; showToast(t('survSavedOff')); }
      else { state.glueSaved[gsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveGlueSaved();
      renderConnectors();
      return;
    }
    var gluelock = tgt.closest('.glue-card.is-locked');
    if (gluelock && !tgt.closest('button')) { openPro('connectors'); return; }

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
      if (vocFlashAuto) stopVocFlashAuto(); vocFlashIdx = 0; vocFlashOrder = null;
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
    /* 🃏 v2.5 — Vocab flashcard keyboard: ← Still confused · → Got it! · Space flips */
    if (state.tab === 'vocab' && vocMode === 'flash' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var ae = document.activeElement;
      if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); vocFlashSwipe('left'); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); vocFlashSwipe('right'); return; }
      if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space') {
        if (ae && ae.tagName === 'BUTTON') return;
        e.preventDefault(); flipVocFlash(); return;
      }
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

  /* ═══════════════ 9:16 Emergency lock-screen wallpaper (client-side canvas) ═══════════════ */
  var WL_PHRASES = [
    { k: 'peanut', jp: 'ピーナッツ抜きでお願いします', t: 'wlPhPeanut' },
    { k: 'pork', jp: '豚肉は食べられません', t: 'wlPhPork' },
    { k: 'seafood', jp: '甲殻類・魚介類アレルギーがあります', t: 'wlPhSeafood' },
    { k: 'spicy', jp: '辛くないものでお願いします', t: 'wlPhSpicy' },
    { k: 'veg', jp: 'ベジタリアンです', t: 'wlPhVeg' }
  ];
  var WL_FONT = '"Pretendard","Apple SD Gothic Neo","Noto Sans CJK JP","Noto Sans JP","Hiragino Sans","Yu Gothic","Noto Sans CJK KR","Noto Sans CJK TC",system-ui,sans-serif';
  var wlImgCache = null, wlImgTried = false, wlTimer = null, wlLastUrl = null;

  function wlRR(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function wlTokens(text) {
    var out = [], buf = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i), c = text.charCodeAt(i);
      var cjk = (c >= 0x3000 && c <= 0x9FFF) || (c >= 0xFF00 && c <= 0xFFEF);
      if (cjk) { if (buf) { out.push(buf); buf = ''; } out.push(ch); }
      else if (ch === ' ' || ch === '\n' || ch === '\t') { if (buf) { out.push(buf); buf = ''; } out.push(' '); }
      else { buf += ch; }
    }
    if (buf) out.push(buf);
    return out;
  }
  function wlWrapLines(ctx, text, maxW, maxLines) {
    var tokens = wlTokens(String(text || '').replace(/\s+/g, ' ').trim());
    var lines = [], line = '';
    function pushHard(tk) {
      var chunk = '';
      for (var j = 0; j < tk.length; j++) {
        if (chunk && ctx.measureText(chunk + tk.charAt(j)).width > maxW) { lines.push(chunk); chunk = ''; }
        chunk += tk.charAt(j);
      }
      line = chunk;
    }
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (line === '' && tk === ' ') continue;
      if (ctx.measureText(line + tk).width <= maxW) { line += tk; }
      else if (line === '') { pushHard(tk); }
      else {
        lines.push(line.replace(/\s+$/, ''));
        if (tk === ' ') line = '';
        else if (ctx.measureText(tk).width > maxW) pushHard(tk);
        else line = tk;
      }
    }
    if (line.replace(/\s+$/, '')) lines.push(line.replace(/\s+$/, ''));
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
      lines[maxLines - 1] = last + '…';
    }
    return lines;
  }
  function wlLoadMascot(cb) {
    if (wlImgCache || wlImgTried) { cb(); return; }
    wlImgTried = true;
    var img = new Image();
    img.onload = function () { wlImgCache = img; cb(); };
    img.onerror = function () { cb(); };
    img.src = 'assets/malpop-3d-handflag-japanese-256.webp';
  }
  function wlDraw() {
    var cv = $('#wlCanvas');
    if (!cv || !cv.getContext) return null;
    var ctx = cv.getContext('2d');
    var W = 1080, H = 1920;
    var C = { bg: '#FBF5EA', ink: '#15243F', ink2: '#4A5870', ink3: '#5C6577', or: '#FF5E1A', orD: '#CE440B', card: '#FFFFFF', line: '#EFE5D3', oline: '#FFCBB4', soft: '#FFE9DE' };
    ctx.save();
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    // soft decorative glows (kept well below the top 28% clock zone)
    ctx.fillStyle = 'rgba(255,94,26,.07)';
    ctx.beginPath(); ctx.arc(1010, 1500, 330, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(40, 1900, 220, 0, Math.PI * 2); ctx.fill();

    // ── header (top 28% = 537px stays clear for the lock-screen clock) ──
    ctx.textAlign = 'left';
    try { ctx.letterSpacing = '4px'; } catch (e) {}
    ctx.fillStyle = C.or; ctx.font = '800 26px ' + WL_FONT; ctx.fillText('JAPAN TRAVEL EMERGENCY', 84, 606);
    try { ctx.letterSpacing = '0px'; } catch (e) {}
    ctx.fillStyle = C.ink; ctx.font = '800 78px ' + WL_FONT; ctx.fillText('緊急連絡先', 84, 692);
    ctx.fillStyle = C.or; wlRR(ctx, 84, 714, 128, 9, 5); ctx.fill();

    // ── official emergency numbers ──
    function emgCard(x, y, w, h, jp, en, num) {
      ctx.fillStyle = C.card; wlRR(ctx, x, y, w, h, 30); ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = C.oline; ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = C.ink; ctx.font = '800 44px ' + WL_FONT; ctx.fillText(jp, x + 28, y + 60);
      ctx.fillStyle = C.ink2; ctx.font = '700 25px ' + WL_FONT; ctx.fillText(en, x + 28, y + 96);
      ctx.textAlign = 'right';
      ctx.fillStyle = C.orD; ctx.font = '800 82px ' + WL_FONT; ctx.fillText(num, x + w - 24, y + h - 24);
      ctx.textAlign = 'left';
    }
    emgCard(84, 742, 444, 164, '警察', 'Police', '110');
    emgCard(552, 742, 444, 164, '消防・救急', 'Fire / Ambulance', '119');
    var jx = 84, jy = 920, jw = 912, jh = 156;
    ctx.fillStyle = C.card; wlRR(ctx, jx, jy, jw, jh, 30); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = C.oline; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = C.ink; ctx.font = '800 32px ' + WL_FONT; ctx.fillText('JNTO 24時間 旅行者ホットライン', jx + 30, jy + 52);
    ctx.fillStyle = C.orD; ctx.font = '800 74px ' + WL_FONT; ctx.fillText('050-3816-2787', jx + 30, jy + 130);
    ctx.textAlign = 'right';
    ctx.fillStyle = C.ink3; ctx.font = '700 21px ' + WL_FONT; ctx.fillText('From abroad', jx + jw - 26, jy + 44);
    ctx.fillStyle = C.orD; ctx.font = '800 30px ' + WL_FONT; ctx.fillText('+81-50-3816-2787', jx + jw - 26, jy + 80);
    ctx.fillStyle = C.ink3; ctx.font = '600 21px ' + WL_FONT; ctx.fillText('EN · 中文 · 한국어 · 日本語', jx + jw - 26, jy + 126);
    ctx.textAlign = 'left';

    // ── phrase section (ticked phrases + optional hotel address) ──
    var picks = [];
    WL_PHRASES.forEach(function (p) {
      var cb = document.querySelector('[data-wl="' + p.k + '"]');
      if (cb && cb.checked) picks.push(p);
    });
    var addrEl = $('#wlAddr');
    var addr = addrEl ? String(addrEl.value || '').replace(/\s+/g, ' ').trim() : '';
    var top = 1104, bottom = 1704, avail = bottom - top;
    function measure(s) {
      var headH = Math.round(52 * s);
      var pH = Math.round(108 * s), pGap = Math.round(13 * s);
      var jpF = Math.max(28, Math.round(49 * s)), glF = Math.max(15, Math.round(25 * s));
      var aF = Math.max(18, Math.round(30 * s)), aHeadF = Math.max(32, Math.round(56 * s));
      ctx.font = '700 ' + aF + 'px ' + WL_FONT;
      var aLines = addr ? wlWrapLines(ctx, addr, 912 - 80, 3) : [];
      var aLineH = Math.round(aF * 1.3);
      var aH = addr ? Math.round(aHeadF + 24 + aLines.length * aLineH + 20) : 0;
      var total = 0;
      if (picks.length || addr) total += headH;
      if (picks.length) total += picks.length * pH + (picks.length - 1) * pGap;
      if (addr) total += (picks.length ? pGap : 0) + aH;
      return { headH: headH, pH: pH, pGap: pGap, jpF: jpF, glF: glF, aF: aF, aHeadF: aHeadF, aLines: aLines, aLineH: aLineH, aH: aH, total: total };
    }
    var M = measure(1);
    if (M.total > avail) {
      var lo = 0.45, hi = 1;
      for (var it = 0; it < 26; it++) { var mid = (lo + hi) / 2; if (measure(mid).total <= avail) lo = mid; else hi = mid; }
      M = measure(lo);
    }
    var y = top;
    if (picks.length || addr) {
      ctx.textAlign = 'left';
      ctx.fillStyle = C.ink; ctx.font = '800 ' + Math.max(22, Math.round(M.headH * 0.8)) + 'px ' + WL_FONT; ctx.fillText('お願いします', 84, y + Math.round(M.headH * 0.82));
      ctx.textAlign = 'right';
      ctx.fillStyle = C.or; ctx.font = '800 ' + Math.max(13, Math.round(M.headH * 0.42)) + 'px ' + WL_FONT; ctx.fillText('PLEASE SHOW THIS', 996, y + Math.round(M.headH * 0.8));
      ctx.textAlign = 'left';
      y += M.headH;
      picks.forEach(function (p) {
        ctx.fillStyle = C.card; wlRR(ctx, 84, y, 912, M.pH, 26); ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = C.line; ctx.stroke();
        ctx.fillStyle = C.orD; wlRR(ctx, 84, y + Math.round(M.pH * 0.18), 10, Math.round(M.pH * 0.64), 5); ctx.fill();
        var jpSize = M.jpF, maxW = 912 - 96;
        ctx.font = '800 ' + jpSize + 'px ' + WL_FONT;
        var w0 = ctx.measureText(p.jp).width;
        if (w0 > maxW) { jpSize = Math.max(24, Math.floor(jpSize * maxW / w0)); ctx.font = '800 ' + jpSize + 'px ' + WL_FONT; }
        ctx.fillStyle = C.ink; ctx.fillText(p.jp, 124, y + Math.round(M.pH * 0.52));
        ctx.fillStyle = C.ink2; ctx.font = '600 ' + M.glF + 'px ' + WL_FONT; ctx.fillText(t(p.t), 124, y + Math.round(M.pH * 0.86));
        y += M.pH + M.pGap;
      });
      if (addr) {
        var ax = 84, ay = y, aw = 912, ah = M.aH;
        ctx.fillStyle = C.soft; wlRR(ctx, ax, ay, aw, ah, 26); ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = C.oline; ctx.stroke();
        ctx.fillStyle = C.orD; ctx.font = '800 ' + M.aHeadF + 'px ' + WL_FONT; ctx.fillText('ここへお願いします', ax + 40, ay + M.aHeadF + 10);
        ctx.fillStyle = C.ink; ctx.font = '700 ' + M.aF + 'px ' + WL_FONT;
        var ly = ay + M.aHeadF + 10 + Math.round(M.aF * 1.25) + 8;
        M.aLines.forEach(function (ln) { ctx.fillText(ln, ax + 40, ly); ly += M.aLineH; });
      }
    } else {
      ctx.fillStyle = C.ink3; ctx.font = '600 26px ' + WL_FONT;
      var hl = wlWrapLines(ctx, t('wlHint'), 912, 2);
      hl.forEach(function (ln, i) { ctx.fillText(ln, 84, top + 36 + i * 36); });
    }
    ctx.fillStyle = C.line; ctx.fillRect(84, 1716, 912, 3);

    // ── bottom watermark: mini Mochipop flag logo + jp.malpop.com + share line ──
    if (wlImgCache) {
      ctx.save();
      wlRR(ctx, 84, 1734, 92, 92, 26); ctx.clip();
      ctx.drawImage(wlImgCache, 84, 1734, 92, 92);
      ctx.restore();
      ctx.lineWidth = 3; ctx.strokeStyle = C.oline; wlRR(ctx, 84, 1734, 92, 92, 26); ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = C.ink; ctx.font = '800 36px ' + WL_FONT; ctx.fillText('MalPop Japanese', 194, 1780);
    ctx.fillStyle = C.orD; ctx.font = '800 28px ' + WL_FONT; ctx.fillText('jp.malpop.com', 194, 1820);
    ctx.textAlign = 'center';
    ctx.fillStyle = C.ink3; ctx.font = '700 22px ' + WL_FONT; ctx.fillText('Share with your travel buddy · jp.malpop.com', 540, 1880);
    ctx.restore();
    return cv.toDataURL('image/png');
  }
  function wlRender() {
    var cv = $('#wlCanvas');
    if (!cv) return null;
    try { wlLastUrl = wlDraw(); } catch (e) { wlLastUrl = null; }
    var img = $('#wlPreview');
    if (img && wlLastUrl) img.src = wlLastUrl;
    return wlLastUrl;
  }
  function wlSchedule() {
    if (wlTimer) window.clearTimeout(wlTimer);
    wlTimer = window.setTimeout(function () { wlTimer = null; wlRender(); }, 120);
  }
  function wlDownload() {
    var url = wlRender();
    if (!url) return false;
    var a = document.createElement('a');
    a.href = url; a.download = 'malpop-japan-emergency-wallpaper.png';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    showToast(t('wlSavedToast'));
    return true;
  }
  function wlShare() {
    var url = wlRender();
    if (!url) return;
    var fname = 'malpop-japan-emergency-wallpaper.png';
    try {
      var bin = atob(url.split(',')[1]), len = bin.length, arr = new Uint8Array(len);
      for (var i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
      var file = new File([arr], fname, { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'MalPop Japanese — Travel Emergency Wallpaper', text: 'Share with your travel buddy · jp.malpop.com' })
          .catch(function (err) { if (!err || err.name !== 'AbortError') wlDownload(); });
        return;
      }
      if (navigator.share) {
        navigator.share({ title: 'MalPop Japanese — Travel Emergency Wallpaper', text: 'Share with your travel buddy · jp.malpop.com', url: 'https://jp.malpop.com/' })
          .catch(function (err) { if (!err || err.name !== 'AbortError') wlDownload(); });
        return;
      }
    } catch (e) {}
    wlDownload();
  }

  /* ═══════════════ 🎙️ Voice search (Web Speech API · client-side only) ═══════════════ */
  var MIC_LOCALE = { en: 'en-US', ko: 'ko-KR', zh: 'zh-TW', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var micRec = null, micOn = false;
  function micCtor() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  function micSupported() { return !!micCtor(); }
  function micUi() {
    var b = $('#gMicBtn');
    if (b) { var pro = isPro(); b.classList.toggle('is-pro', pro); b.classList.toggle('is-live', micOn && pro); b.setAttribute('aria-pressed', (micOn && pro) ? 'true' : 'false'); }
    var s = $('#gsMicStatus'); if (s) s.hidden = !micOn;
    var inp = $('#gSearchInput'); if (inp) inp.classList.toggle('is-listening', micOn);
  }
  function micStop() {
    micOn = false;
    var r = micRec; micRec = null;
    if (r) { try { r.stop(); } catch (e) {} }
    micUi();
  }
  function micStart() {
    if (!isPro()) { if (micOn) micStop(); openPro('mic'); micUi(); return; }
    if (micOn) { micStop(); return; }
    var SR = micCtor();
    if (!SR) { showToast(t('micUnsupported')); return; }
    try {
      var r = new SR();
      r.lang = MIC_LOCALE[state.lang] || 'en-US';
      r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      r.onresult = function (ev) {
        var txt = '', final = false;
        for (var i = ev.resultIndex || 0; i < ev.results.length; i++) {
          txt += ev.results[i][0].transcript;
          if (ev.results[i].isFinal) final = true;
        }
        txt = txt.trim();
        var inp = $('#gSearchInput');
        if (inp && txt) { inp.value = txt; state.gsQuery = txt; renderGlobalSearch(); }
        if (final) { micOn = false; micUi(); if (txt) showToast(t('micDone')); }
      };
      r.onerror = function (ev) {
        var code = ev && ev.error ? ev.error : '';
        micOn = false; micRec = null; micUi();
        showToast(t(code === 'not-allowed' || code === 'service-not-allowed' ? 'micDenied' : 'micError'));
      };
      r.onend = function () { if (micOn) { micOn = false; micRec = null; micUi(); } };
      micRec = r; micOn = true; micUi();
      r.start();
    } catch (e) {
      micOn = false; micRec = null; micUi();
      showToast(t('micUnsupported'));
    }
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
    loadGlueSaved();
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
    var wls = $('#wlSaveBtn'); if (wls) wls.addEventListener('click', function () { wlDownload(); });
    var wlh = $('#wlShareBtn'); if (wlh) wlh.addEventListener('click', wlShare);
    var wla = $('#wlAddr'); if (wla) wla.addEventListener('input', wlSchedule);
    var wlc = $('#wlChecks'); if (wlc) wlc.addEventListener('change', wlSchedule);
    wlLoadMascot(function () { wlRender(); });

    selectTab(state.tab);
    window.setTimeout(function () {
      try { ensurePatternsExt(); ensurePatternsExt3(); } catch (e) {}
      try { ensureBusiness(); ensureHumor(); ensureLiteral(); ensureConnectors(); } catch (e) {}
      try { ensureVocabExt(); } catch (e) {}
      try { ensureVocabExt2(); ensureVocabExt3(); ensureSurvivalExt(); ensureSurvivalExt2(); } catch (e) {}
    }, 900);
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
    sampleAudioFor: sampleAudioFor,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    playSample: function (text, rate) { return speak(text, rate || 1); },
    _sampleAudioState: function () {
      return { src: sampleAudioEl ? sampleAudioEl.src : '', paused: sampleAudioEl ? sampleAudioEl.paused : true,
               currentTime: sampleAudioEl ? sampleAudioEl.currentTime : 0,
               playbackRate: sampleAudioEl ? sampleAudioEl.playbackRate : 0 };
    },
    openPro: openPro,
    startQuiz: startQuiz,
    patternData: patternData,
    placesData: placesData,
    jfoodData: jfoodData,
    dataCounts: dataCounts,
    vocabData: vocabData,
    businessData: function () { return BZ; }, humorData: function () { return HM; }, literalData: function () { return LT; }, connectorsData: function () { return GL; },
    ensureBusiness: ensureBusiness, ensureHumor: ensureHumor, ensureLiteral: ensureLiteral, ensureConnectors: ensureConnectors, ensurePatternsExt: ensurePatternsExt,
    ensureVocabExt: ensureVocabExt, vocExtLoaded: vocExtLoaded, ensureVocabExt2: ensureVocabExt2, vocExt2Loaded: vocExt2Loaded, ensureVocabExt3: ensureVocabExt3, vocExt3Loaded: vocExt3Loaded, ensureSurvivalExt: ensureSurvivalExt, survExtLoaded: survExtLoaded, ensureSurvivalExt2: ensureSurvivalExt2, survExt2Loaded: survExt2Loaded, ensurePatternsExt3: ensurePatternsExt3, patternsExt3Loaded: patternsExt3Loaded, voiceFor: voiceFor, resetVoiceCache: resetVoiceCache, notifyNoVoice: notifyNoVoice, survivalData: survival, setVocabMode: setVocabMode, vocFlashItems: vocFlashItems, flipVocFlash: flipVocFlash, stepVocFlash: stepVocFlash,
    toggleVocFlashShuffle: toggleVocFlashShuffle, toggleVocFlashAuto: toggleVocFlashAuto, vocFlashSwipe: vocFlashSwipe, stopVocFlashAuto: stopVocFlashAuto,
    _vocFlash: function () { return { mode: vocMode, idx: vocFlashIdx, flipped: vocFlipped, shuffle: vocFlashShuffle, auto: vocFlashAuto, count: vocFlashItems().length }; },
    renderBusiness: renderBusiness, renderHumor: renderHumor, renderLiteral: renderLiteral, renderConnectors: renderConnectors, glueSavedCount: glueSavedCount,
    setPro: setPro,
    I18N: I18N, LANGS: LANGS, TAB_IDS: TAB_IDS,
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
    updateReviewBadge: updateReviewBadge,
    renderWallpaper: wlRender, wlDownload: wlDownload, wlShare: wlShare,
    emgNumbers: ['110', '119', '050-3816-2787', '0570-550-142', '03-3503-8484'],
    micStart: micStart, micStop: micStop, micSupported: micSupported, micLocale: MIC_LOCALE,
    _hf: function () {
      var cur = hf.items[hf.idx] || null;
      return {
        open: hf.open, playing: hf.playing, tab: hf.tab, idx: hf.idx, total: hf.items.length, speed: hf.speed, phase: hf.phase,
        activeKind: hf.activeKind, limitHit: hf.limitHit, usedToday: hfUsedToday(), leftToday: hfLeftToday(),
        meaningSkipped: hf.meaningSkipped, meaningSupported: hfMeaningSupported(),
        cur: cur ? { jp: cur.jp, meaning: cur.meaning, meaningEn: cur.meaningEn, id: cur.id } : null,
        stepList: hf.steps.map(function (x) { return x.kind === 'pause' ? { kind: 'pause', ms: x.ms } : { kind: x.kind, rate: x.rate, lang: x.lang, text: x.text, slow: !!x.slow }; })
      };
    },
    _hfOpen: hfOpen, _hfClose: hfClose, _hfToggle: hfToggle, _hfStep: hfStep, _hfToggleSpeed: hfToggleSpeed
  };
})();
