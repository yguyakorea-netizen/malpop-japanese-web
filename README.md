# MalPop Japanese v1.4 — web app (jp.malpop.com)

> Learn real Japanese, one pop at a time. Mobile-first, zero-build web app (Capacitor/Android-ready).

> Status: **v1.4 LIVE** — https://jp.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

## What's inside (v1.4)

| Feature | Contents |
|---|---|
| 🔤 **Kana chart (92)** | 46 Hiragana + 46 Katakana tiles with detail card (romaji, sample word, tip) + TTS. Tiles are `notranslate` + `overflow:hidden/white-space:nowrap` hardened against browser auto-translation |
| 📚 **Vocab (1,500)** | `data-vocab.js` (500) + `data-vocab-pack2.js` (+500) + `data-vocab-pack3.js` (+500, `vc3-<cat>-01…50`) — 10 categories × 150 (Food & Cafe · Shopping & Money · Transport & Places · Daily Verbs · Adjectives & Feelings · Time & Numbers · Hotel & Home · Health & Safety · People & Social · Work & Digital). Each card: word + kana + romaji + 4-language meaning + example (jp · kana · romaji · 4 languages) + `🔊 1.0x` / `🐢 0.8x` / `🔁 3x` + ⭐. **150 SAMPLE** (15/category) / **1,350 PRO** |
| 🌡️ **Vibe Slider (50)** | 50 politeness trios (casual → polite → keigo), 10 SAMPLE / 40 PRO |
| 💘 **Rizz (30)** | 30 tasteful compliments & openers in 3 vibes, 6 SAMPLE / 24 PRO |
| 🧩 **Core Patterns (600)** | `data-patterns.js` (180) + `data-patterns-pack3.js` (+120) + `data-patterns-pack4.js` (+300, `pt-301…600`) — **Beginner 200 · Travel & Daily 200 · Polite & Natural 200**. Each card: pattern + romaji + localized SLOT + meaning + NUANCE (4 languages) + **2 original examples** (jp / kana / romaji / 4-language + Listen / Slow / 🔁 3x). **48 SAMPLE** (16/level) / **552 PRO** |
| 🧳 **Travel Survival (600)** | 6 categories (Convenience Store · Ramen & Dining · Trains & Directions · Shopping & Tax-Free · Hotel & Check-in · Greeting & Emergency): 101/101/100/100/99/99. `data-survival.js` (120) + `pack2` (120) + `pack3` (160) + `data-survival-pack4.js` (+200, `sv4-<cat>-01…`). **84 SAMPLE** (14/category) / **516 PRO** |
| 🐙 **Dialects (260)** | Tokyo Standard vs **Osaka 70** · **Kyoto 50** · **Hakata 45** · **Hokkaido 35** · **Nagoya 20** · **Hiroshima 20** · **Okinawa 10 (NEW)** · **Tohoku 10 (NEW)** — accordion cards with Tokyo row + dialect row, 4-language meaning + `VIBE` note. **40 SAMPLE** (5/region) / **220 PRO** |
| 🎬 **Anime vs Real (100)** | 100 original anime-vs-real lines, 20 SAMPLE / 80 PRO |
| 🗾 **Japan Top 20 Must-See Places (NEW)** | `data-places-20.js` — Tokyo · Kyoto · Osaka · Fukuoka · Hokkaido · Okinawa · Day Trips (5/3/3/2/2/2/3). Each card: 4-language name · tagline · summary · **local phrase** (jp/kana/romaji/4 languages + 1.0x/0.8x/🔁 3x TTS) · transit tip · best time. **5 SAMPLE / 15 PRO**, region pills |
| 🍜 **J-Food 20 (NEW)** | `data-jfood-20.js` — Noodles · Rice & Sushi · Grill & Teppan · Izakaya & Sides · Fried · Street Food · Hot Pot (3/4/3/4/2/2/2). Each card: name + kana + romaji + 4-language · **how to order** phrase (TTS 1.0x/0.8x/🔁 3x) · toppings · **allergy & spice check** phrase (TTS) · spice 0–3 · allergens · how-to-eat tip. **4 SAMPLE / 16 PRO**, category pills |
| 🔍 **Global instant search (3,180)** | Header `🔍 Search / 단어 찾기` button opens a search sheet across **all tabs**: Vocab 1,500 · Survival 600 · Patterns 600 · Dialects 260 · Anime 100 · Vibe 50 · Rizz 30 · Places 20 · J-Food 20 — by Japanese, kana, romaji or any of the 4 UI translations. Grouped results with `🔊 1.0x` / `🐢 0.8x` and `Open in tab →` jumps (clears filter, flips page, highlights card) |
| 🎮 **5-Level Quiz** | 5 levels × 8 questions with instant feedback + shareable result card |
| 🔥 **Daily 3-Min Quest** | Listen ×3 · Save 1 bookmark · Finish 1 quiz |
| 🌐 **4 UI languages** | English · 한국어 · Español · 繁體中文 (notranslate; own switcher) |
| 💳 **Pro gating + QA preview** | SAMPLE/PRO gating with Pro sheet; `QA preview: unlock everything on this device` unlocks every PRO item |

## v1.4 hardening

- **No browser auto-translation**: `<meta name="google" content="notranslate">`, `<html translate="no">`, and `notranslate` + `translate="no"` on every Japanese kana/kanji/romaji element and big square tile (kana tiles + detail card). All kana tiles also carry `overflow: hidden; white-space: nowrap;` so a glyph can never spill over neighboring text.
- **Warm cream only**: `<meta name="color-scheme" content="light">` + `color-scheme: light only`; dark `@media (prefers-color-scheme: dark)` blocks removed. Even with OS dark mode emulated, the app keeps `#FBF5EA` cream / `#F4ECDD` shell / `#FF5E1A` orange accent.
- **Hub link**: top bar `← MalPop` → `https://malpop.com/`.
- **Privacy**: `privacy.html` (4 languages) updated to v1.4.
- **No fake "FREE / 무료 / gratis / 免費 / 無料" copy** anywhere (QA-enforced; "tax-free" allowed).
- **Zero duplicate words / patterns / examples / dialect pairs** across all data files (QA-enforced).

## Files

| File | Contents |
|---|---|
| `index.html` | App shell: 10 tabs, panels, modals, script order |
| `app.js` | App logic: i18n (en/ko/es/zh-TW), renderers, global search (3,180 index), quiz, quest, pro gating, notranslate guard |
| `styles.css` | Warm cream MalPop theme (light only), 10-tab grid, Places/J-Food cards, kana tile overflow guards |
| `data-kana.js` | 92 kana (46 hiragana + 46 katakana) |
| `data-vocab.js` · `data-vocab-pack2.js` · `data-vocab-pack3.js` | 500 + 500 + 500 = 1,500 words |
| `data-patterns.js` · `data-patterns-pack3.js` · `data-patterns-pack4.js` | 180 + 120 + 300 = 600 patterns |
| `data-survival.js` · `data-survival-pack2.js` · `data-survival-pack3.js` · `data-survival-pack4.js` | 120 + 120 + 160 + 200 = 600 phrases |
| `data-dialects.js` | 260 comparisons: osaka · kyoto · hakata · hokkaido · nagoya · hiroshima · okinawa · tohoku |
| `data-anime.js` | 100 anime-vs-real cards |
| `data-vibe.js` · `data-rizz.js` | 50 politeness trios · 30 rizz lines |
| `data-places-20.js` · `data-jfood-20.js` | Japan Top 20 Places · J-Food 20 |
| `assets/` | logo, mascot, `og-card.png` (1200×630), icons |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest · Capacitor 6 Android-ready config (`appId: com.onvia.malpopjapanese`) · **v1.4.0** |
| `privacy.html` | Privacy policy (EN · KO · ES · zh-TW) |
| `qa/verify_site.py` · `qa/verify_live.py` | Local QA (mobile 390 + desktop 1280) & live QA with stitched screenshots |
| `CNAME` · `robots.txt` · `sitemap.xml` | GitHub Pages custom domain `jp.malpop.com` |

## QA (v1.4)

```bash
python3 qa/verify_site.py            # local QA + preview → downloads/malpop-jp-v1-4-local-2026-12-28.png
python3 qa/verify_live.py            # live QA → downloads/malpop-jp-v1-4-live-2026-12-28.png
```

- Local QA: **132/132 PASS** — console errors 0 · page errors 0 · failed requests 0 · horizontal overflow 0 (mobile 390 & desktop 1280, all 10 tabs + search sheet) · 4 languages · dark-emulation stays cream · `ko` UI kana detail tile no-overflow/no-overlap · zero banned words in source + visible DOM.
- Data counts: kana 92 · vocab 1,500 (150 SAMPLE / 1,350 PRO) · vibe 50 (10/40) · rizz 30 (6/24) · survival 600 (84/516) · patterns 600 (48/552) · dialects 260 (40/220) · anime 100 (20/80) · places 20 (5/15) · J-Food 20 (4/16) · global search index **3,180**.
- SEO: canonical `https://jp.malpop.com/` · OG/Twitter tags with v1.4 counts · live label `jp.malpop.com · v1.4` · 10 tabs.
