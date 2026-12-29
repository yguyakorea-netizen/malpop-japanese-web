# MalPop Japanese v2.6 — web app (jp.malpop.com)

> Status: **v2.6 LIVE** — https://jp.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

A mobile-first, zero-build Japanese learning web app (pure HTML/CSS/vanilla JS, no CDN, no external requests) for **English · 한국어 · 繁體中文 · Español · Tiếng Việt · ไทย · Français · Deutsch · Bahasa Indonesia · Português** learners (10 UI languages; card meanings fall back to English when a translation is not available). Warm cream MalPop theme only (`color-scheme: light only`), `notranslate` protected Japanese, and a `← MalPop` link back to https://malpop.com/.

## What's inside (v2.6)

| Tab | Data | Count |
| --- | --- | --- |
| 🔤 Kana | `data-kana.js` | 92 (46 hiragana + 46 katakana) |
| 📚 Vocab + 🃏 3D Flashcard | `data-vocab.js` + pack2…pack7 + **`data-vocab-ext1k.js`** + **`data-vocab-ext2k.js`** (lazy) | **6,000** (10 base categories × 300 + 10 new categories × 100 via `data-vocab-pack7.js` + 10 ext categories × 100 via `data-vocab-ext1k.js` + 10 ext2 categories × 100 via `data-vocab-ext2k.js`; 40 categories · 450 SAMPLE / 5,550 PRO) · 📋 List / 🃏 **3D swipe flashcard** (3D flip · swipe ← Still confused → auto SRS · → Got it! · shuffle · auto-play · N / M progress bar · category pills + search filter) |
| 🌡️ Vibe + 💘 Love & Rizz + 🌡️ Vibe Lab Quiz | `data-vibe.js` + `data-vibe-pack2.js` · `data-rizz.js` | **100 trios** (20 categories × 5 · 20 SAMPLE / 80 PRO · 0 duplicates) · **200 Love & Rizz lines** (5 categories × 40 · 20 SAMPLE / 180 PRO · LG) · 3-way temperature quiz built on all 100 |
| 🧩 Patterns | `data-patterns.js` + pack3 + pack4 + pack5 + `data-patterns-ext2k.js` | **3,000** (1,000 base + 2,000 v2.0; Beginner 1,334 · Travel & Daily 733 · Polite & Natural 933; 60 SAMPLE / 2,940 PRO; 0 duplicates; v2.0 items carry 10-language meaning · note · example) |
| 🧳 Survival | `data-survival.js` + pack2 + pack3 + pack4 + pack5 + **`data-survival-pack6.js`** (lazy) | **2,000** (19 categories · 166 SAMPLE / 1,834 PRO · 10-language meanings & tips on pack 6) + 🚨 emergency `tel:` bar + 🎟️ Klook booking banner |
| 🐙 Dialects | `data-dialects.js` | **500** (40 SAMPLE / 460 PRO · 0 duplicates) — Osaka 100 · Kyoto 80 · Hakata 75 · Hokkaido 65 · Nagoya 50 · Hiroshima 50 · Okinawa 40 · Tohoku 40 |
| 🎬 Anime vs Real | `data-anime.js` | **300** (20 SAMPLE / 280 PRO · +200 v2.4) |
| 🗾 Places | `data-places-30.js` | 30 across 11 regions — 5 SAMPLE / 25 PRO + 🎟️ Klook banner |
| 🍜 J-Food | `data-jfood-30.js` | 30 dishes across 8 categories — 4 SAMPLE / 26 PRO + 🎟️ Klook banner |
| 💼 **Business Japanese** | `data-business-140.js` (lazy) | **140** lines · 5 categories × 28 (email · meetings & reports · schedules & refusals · negotiation & requests · titles & honorifics) · 20 SAMPLE / 120 PRO |
| 😂 **Humor & Hidden Meaning** | `data-humor-300.js` (lazy) | **300** lines · 6 categories × 50 (soft no · irony · banter · kuuki · idiom · social) · 30 SAMPLE / 270 PRO — literal meaning · what they really mean · kuuki point |
| 🔄 **Literal vs Natural** | `data-literal-200.js` (lazy) | **200** pairs · 5 categories × 40 (grammar · honorifics · word order · vocabulary · idioms) · 20 SAMPLE / 180 PRO — ❌ awkward literal → ✅ natural + one-line why |
| 🔗 **Glue Words** | **`data-connectors-100.js`** (lazy) | **200** glue words · 5 categories × 40 (🔗 connectors · ✨ adverbs · 🏷️ particles · 🗣️ fillers · ⚖️ casual ↔ polite pairs) · 15 SAMPLE / 185 PRO — one-line plain meaning + one real example · ⭐ bookmark + 🔁 SRS |
| 🎮 Quiz · 5 LV | kana · survival · dialects · anime · dining | 5 levels × 8 questions |
| 🔁 Review | `localStorage: malpop_jp_srs_v1` | **Review Notebook (SRS)** — 1 · 3 · 7 · 14 · 30-day boxes |

- **🆕 v2.6 · 📚 Vocab 5,000 → 6,000 · 🧳 Survival 1,000 → 2,000 · 🔍 global search 13,000 (`23600은 그대로 그 다음 전부13000개로 통일하자`)** — 📚 **Vocab +1,000** (10 new categories × 100 · `data-vocab-ext2k.js`, lazy-loaded on first Vocab open / global search: 💥 Onomatopoeia · 🏫 School & Study · 🏠 Apartment & Moving · 🍳 Cooking & Kitchen · ⚽ Sports & Clubs · 🐾 Pets & Animals · 🚗 Cars & Driving · 🎵 Music & Live Shows · 🎮 Games & Fandom · 👶 Parenting & Babies; **50 SAMPLE / 950 PRO** (first 5 per category) · **all 10 UI-language meanings + example translations** (`en·ko·zh·es·vi·th·fr·de·id·pt`) · kana + romaji + real example · **0 duplicates** vs the 5,000 existing words). 🧳 **Survival +1,000** (10 new categories × 100 · `data-survival-pack6.js`, lazy-loaded on first Survival open / global search: 🚨 Earthquake & Disaster · 📦 Post & Delivery · 🏦 Bank & ATM · ♻️ Garbage & Neighbors · ♨️ Onsen & Bathhouse · 💇 Hair Salon & Barber · 🚓 Police & Lost Items · 📱 Phone & Internet Plans · 🍻 Izakaya & Karaoke · 🚚 Moving & Apartment; **50 SAMPLE / 950 PRO** · **10-language phrase + tip translations** · kana + romaji + practical tip · **0 duplicates** vs packs 1–5). 🔍 global search **13,000** (vocab 6,000 + survival 2,000 + patterns 3,000 + dialects 500 + anime 300 + humor 300 + literal 200 + connectors 200 + rizz 200 + business 140 + vibe 100 + places 30 + J-Food 30). `og-card.png?v=13000` · `I18N_V26` · v2.6 labels.
- **v2.5 · 📚 Vocab 5,000 + 🃏 3D swipe flashcard (search index expanded)** — 📚 **Vocab 4,000 → 5,000** (+1,000 · 10 new categories × 100 · `data-vocab-ext1k.js`, lazy-loaded on first Vocab open / global search: 🏘️ Life in Japan · 🌏 Residence & Visa · 📗 JLPT N4·N5 · 📘 JLPT N3·N2 · 🚆 Travel in Japan · 🍜 Eating Out & Ordering · 💼 Work & Part-Time Jobs · 🎩 Honorifics & Phone Manners · 🔥 Trends & Slang · 🌤️ Weather & Seasons; 50 SAMPLE / 950 PRO · **all 10 UI-language meanings + example translations** (`en·ko·zh·es·vi·th·fr·de·id·pt`) · kana + easy romaji + 🔊 1.0x / 🐢 0.8x / 🔁 3× loop (ja-JP) · **0 duplicates** vs the 4,000 existing words). 🃏 **3D swipe flashcard** (vocab tab `📋 List / 🃏 Flashcard` switch): 3D card flip (front 日本語 ↔ back meaning · reading · example · 10-language translation) · swipe left `Still confused` → auto-registered in the 🔁 Review Notebook (SRS, due tomorrow) · swipe right `Got it!` → next card · keyboard `← / → / Space` · 🔀 shuffle · ▶ auto-play (ja-JP TTS → flip → next) · 🎧 Hands-Free link · `N / M` progress bar · category pills + search filter · 10 UI languages (`I18N_V25`). 🔍 global search expanded with the new words.
- **v2.4 · 1만 클럽 (Global search 10,000)** — 📚 **Vocab 3,000 → 4,000** (+1,000 · 10 new categories × 100 · `data-vocab-pack7.js`: Everyday Life · Travel · Business · SNS & Tech · K/J Beauty · Love & Feelings · Medical & Pharmacy · Culture & Holidays · Verbs & Adjectives · Idioms; 50 SAMPLE / 950 PRO) · 🧳 **Survival 600 → 1,000** (+400 · 8 categories × 50 · `data-survival-pack5.js`: Airport & Immigration · Hotel · Dining · Convenience Store & Shopping · Trains & Shinkansen · Hospital & Pharmacy · Phone & Reservation · Emergency; 32 SAMPLE / 368 PRO · +3 new categories airport 🛫 · clinic 🏥 · reserve 📞) · 🎬 **Anime vs Real 100 → 300** (+200 all PRO) · 🐙 **Dialects 300 → 500** (+200 all PRO · +25 per region) · 🔗 **Glue Words 100 → 200** (+100 all PRO · +20 per category) · **0 duplicates · 100% original**.
- **🔗 Glue Words 200 (v2.4)** — `data-connectors-100.js` (`window.MALPOP_JP_CONNECTORS`, lazy-loaded) · 5 categories × 40 = **200**, ids `cn-001…cn-200` · **15 SAMPLE / 185 PRO** (first 3 in every category) · 0 duplicates:
  - 🔗 **Connectors (접속사)** — ですけど · でも · だから · それに · ところで · つまり · というか · じゃあ · しかし · それで · それでは · けれども · なぜなら · また · さらに · ただ · むしろ · したがって · 一方で · それとも
  - ✨ **Adverbs (부사)** — やっぱり · ちょっと · すごく · だいたい · ぜんぜん · めちゃくちゃ · とりあえず · せっかく · いつも · すぐ · もう · まだ · たぶん · きっと · ゆっくり · はっきり · たまに · だんだん · 本当に · 全部
  - 🏷️ **Particles (조사)** — は · が · を · に · で · へ · から · まで · と · も · ね · よ · の · や · か · より · など · しか · ばかり · って
  - 🗣️ **Fillers (추임새)** — えっと · あのう · まあ · なるほど · たしかに · ちなみに · うーん · あの · その · なんか · ほら · ねえ · そうですね · そうそう · いや · まさか · どうも · まあまあ · なにしろ · ようするに
  - ⚖️ **Casual ↔ Polite** — けど ↔ ですけど · だから ↔ ですから · でも ↔ ですが · ありがとう ↔ ありがとうございます · ごめん ↔ すみません · いいよ ↔ いいですよ · わかった ↔ わかりました · 食べてる ↔ 食べています · 行く？ ↔ 行きますか？ · なんでもいい ↔ なんでもいいです · ちょっと待って ↔ 少々お待ちください · これなに？ ↔ これは何ですか？ · またね ↔ 失礼します · あとでね ↔ 後ほどお願いします · いい？ ↔ よろしいでしょうか？ · うん ↔ はい · 全然いいよ ↔ 全然構いません · 知らない ↔ 存じ上げません · じゃあまた ↔ では、また · ホント？ ↔ 本当ですか？
  - **Beginner-first guide box** at the top of the tab — 5 plain one-liners instead of grammar jargon: 접속사 = 문장 사이를 이어 주는 '풀(접착제) 같은 말' · 부사 = 동작·느낌을 '살짝 꾸며 주는 말' · 조사 = 단어 뒤에 붙는 '역할 꼬리표' · 추임새 = 말 꺼낼 때 숨 돌리는 '자연스러운 쿠션 말' · 반말 ↔ 존댓말 = 같은 말을 나란히.
  - Fields: `jp · kana · romaji · en · t{en,ko,es,zh} · easy{en,ko,es,zh} · ex{jp,kana,romaji,t{en,ko,es,zh}} · tier` (pair adds `polite · politeKana · politeRomaji`). Every card has a one-line plain meaning (easy), one real example, 🔊 1.0x / 🐢 0.8x / 🔁 3× loop, ⭐ bookmark (`malpop_jp_glue_saved_v1`) and 🔁 SRS.
  - Integrated: tab 15 `🔗 Glue Words (100)` + 7 pills (All + 5 × 20 + ⭐ Saved), global search **8,000 → 8,100** (type `connectors`), 🎧 Hands-Free queue (100), Pro gate (`85 more`), 10 UI languages (`I18N_V23`).
- **🌡️ Vibe Slider 100 (v2.2)** — 20 categories × 5 trios (Casual / Polite / Formal) with jp · kana · romaji · 4-language meaning + kuuki note, 20 SAMPLE / 80 PRO.
- **🐙 Dialects 300 (v2.2)** — 8 regions, 40 SAMPLE / 260 PRO, 0 duplicates, 4-language scene/meaning/note.
- **🎧 Hands-Free continuous listening (v2.1)** — the `🎧 Hands-Free` button sits in the 🔥 Daily 3-Min Quest bar. It reads the active tab's sentences in the current filter order (Vocab · Vibe / Love & Rizz · Patterns · Survival · Dialects · Anime vs Real · Places · J-Food · Business · Humor · Natural · Glue Words; Kana · Quiz · Review fall back to Survival) as a fixed bottom mini player (`◀ Prev · ▶/⏸ Play/Pause · Next ▶ · speed 1.0x/0.8x · ✕ Close`). Flow per line: **Japanese 1.0x → 0.8s pause → meaning in the UI language (English fallback) → 0.8s pause → Japanese slow 0.8x → next line automatically**. Non-Pro: **3 lines a day preview** (`localStorage malpop_jp_hf_day_v1`) then the Pro modal opens; Pro: endless continuous listening. Zero running cost — rides the existing Web Speech TTS (no MP3, no API).
- **💘 Love & Rizz 200 (v2.1, LG)** — 5 categories × 40 (Cute Compliments · Crush & Butterflies · Flirting · Confession & Sincerity · Date & Couple), 20 SAMPLE / 180 PRO, 0 duplicates, 0 adult wording. Lives in the Vibe tab's third segment (`💘 Love & Rizz · 200`).
- **🎟️ Klook affiliate booking banner (v2.1)** — `🎟️ Book on Klook ↗` (`https://saleinfo.co.kr/rO5HgH`, `target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"`) at the top of **Places 30 · J-Food 30 · Survival**, with a localized affiliate notice at the bottom of each of the three panels (10 UI languages).
- **v2.0 parity expansion** — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🧩 Patterns 1,000 → **3,000** · 🔍 global search 5,100 → 7,740 → 7,910 → 8,000 → **8,100 items (v2.3)** (3,000 vocab + 600 survival + 3,000 patterns + 300 dialects + 100 anime + 100 vibe + 200 Love & Rizz + 30 places + 30 J-Food + 140 business + 300 humor + 200 natural + 100 glue words → **10,000 items (v2.4)**: 4,000 vocab + 1,000 survival + 3,000 patterns + 500 dialects + 300 anime + 100 vibe + 200 Love & Rizz + 30 places + 30 J-Food + 140 business + 300 humor + 200 natural + 200 glue words). Lazy data files are injected as `<script>` on first need and prefetched ~0.9 s after first paint.
- **🔍 Global instant search** — one index over every tab (13,000 items in v2.6), 10-language haystack, tap to jump to the card.
- **🔁 Review Notebook (SRS 1·3·7·14·30)** — wrong quiz answers, wrong Vibe Lab Quiz answers and any card you mark with 🔁 are saved automatically. Free plan: 10 reviews a day; Pro: unlimited.
- **🌡️ Vibe Lab Quiz** — 3rd segment of the Vibe tab.
- **🚨 Emergency & travel phone bar (Survival tab top)** — official Japan numbers as one-tap `tel:` cards: Police `110` · Fire/Ambulance `119` · JNTO Japan Visitor Hotline `050-3816-2787` · Police Lost & Found (Tokyo) `0570-550-142` · Police consultation for foreign nationals (Tokyo) `03-3503-8484`.
- **📱 9:16 travel emergency lock-screen wallpaper** — client-side `<canvas>` 1080×1920 PNG, cream `#FBF5EA` + orange `#FF5E1A`, top 28% clear, tick-box Japanese phrases, optional hotel address with 「ここへお願いします」, Mochipop watermark + `Share with your travel buddy · jp.malpop.com`.
- **🎙️ Pro voice search** — Web Speech API mic in the search sheet, locale follows the UI language, Pro-gated.
- **Preserved features** — Daily 3-Min Quest, 3x loop (1.0x → 0.8x → 1.0x), Slow 0.8x, QA preview unlock, bookmarks ⭐, privacy.html (10 languages), `notranslate` metas, `color-scheme: light only`, `← MalPop` link, zero third-party brands and zero fake "FREE" wording.
- **Mascot** — Mochipop (모찌팝), the 3D hand-flag Japanese mascot, everywhere: favicon-64, apple-touch-icon, PWA icons, maskable icon, OG card (1200×630) and the hero image.

## Files

| File | Role |
| --- | --- |
| `index.html` · `app.js` · `styles.css` | App shell (15 tabs), logic, cream theme |
| `data-kana.js` · `data-survival*.js` · `data-patterns*.js` · `data-dialects.js` · `data-anime.js` · `data-vocab*.js` · `data-vibe.js` · `data-vibe-pack2.js` · `data-rizz.js` · `data-places-30.js` · `data-jfood-30.js` | Content (window globals, no build step) |
| `data-business-140.js` · `data-humor-300.js` · `data-literal-200.js` · **`data-connectors-100.js`** · `data-patterns-ext2k.js` · **`data-vocab-ext1k.js`** · **`data-vocab-ext2k.js`** · **`data-survival-pack6.js`** | Lazy-loaded content (not script-tagged in index.html) |
| `assets/` | Mascot, logo, favicon, PWA icons, OG card |
| `privacy.html` · `sitemap.xml` · `robots.txt` · `CNAME` | Privacy (10 langs), SEO, domain `jp.malpop.com` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest · Capacitor 6 Android-ready config · version 2.6.0 |
| `qa/verify_v26.py` | **Current QA** — v2.6 📚 Vocab 6,000 + 🧳 Survival 2,000 (13,000 search) full regression (local / live + proof screenshot → `downloads/malpop-jp-13k-live-2026-12-29.png`) |
| `qa/verify_v25.py` | Archived v2.5 QA — 📚 Vocab 5,000 + 🃏 3D swipe flashcard |
| `qa/verify_v24.py` | Archived v2.4 QA — 1만 클럽 (Vocab 4,000 · search 10,000) |
| `qa/verify_v23.py` | Archived v2.3 QA — 🔗 Glue Words 100 |
| `qa/verify_v22.py` · `qa/verify_v21.py` · `qa/verify_v2.py` · `qa/verify_site.py` · `qa/verify_live.py` · `qa/verify_10langs.py` | Archived v2.2 / v2.1 / v2.0 / v1.5 QA snapshots (kept for history; superseded by `verify_v23.py`) |

## QA (v2.6)

```bash
python3 qa/verify_v26.py --target local        # v2.6 + full regression (390×844 + 1280×900)
python3 qa/verify_v26.py --target live         # same against https://jp.malpop.com/ + live proof screenshot
                                               # → /workspace/downloads/malpop-jp-13k-live-2026-12-29.png
```
