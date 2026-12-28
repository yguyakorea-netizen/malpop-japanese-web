# MalPop Japanese v2.2 — web app (jp.malpop.com)

> Status: **v2.2 LIVE** — https://jp.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

A mobile-first, zero-build Japanese learning web app (pure HTML/CSS/vanilla JS, no CDN, no external requests) for **English · 한국어 · 繁體中文 · Español · Tiếng Việt · ไทย · Français · Deutsch · Bahasa Indonesia · Português** learners (10 UI languages; card meanings fall back to English when a translation is not available). Warm cream MalPop theme only (`color-scheme: light only`), `notranslate` protected Japanese, and a `← MalPop` link back to https://malpop.com/.

## What's inside (v2.2)

| Tab | Data | Count |
| --- | --- | --- |
| 🔤 Kana | `data-kana.js` | 92 (46 hiragana + 46 katakana) |
| 📚 Vocab | `data-vocab.js` + pack2…pack6 | **3,000** (10 categories × 300; 300 SAMPLE / 2,700 PRO) |
| 🌡️ Vibe + 💘 Love & Rizz + 🌡️ Vibe Lab Quiz | `data-vibe.js` + **`data-vibe-pack2.js`** · `data-rizz.js` | **100 trios** (20 categories × 5 · 20 SAMPLE / 80 PRO · 0 duplicates) · **200 Love & Rizz lines** (5 categories × 40 · 20 SAMPLE / 180 PRO · LG) · 3-way temperature quiz built on all 100 |
| 🧩 Patterns | `data-patterns.js` + pack3 + pack4 + pack5 + **`data-patterns-ext2k.js`** | **3,000** (1,000 base + **2,000 v2.0**; Beginner 1,334 · Travel & Daily 733 · Polite & Natural 933; 60 SAMPLE / 2,940 PRO; 0 duplicates; v2.0 items carry 10-language meaning · note · example) |
| 🧳 Survival | `data-survival.js` + pack2 + pack3 + pack4 | 600 (84 SAMPLE / 516 PRO) + 🚨 emergency `tel:` bar + 🎟️ Klook booking banner |
| 🐙 Dialects | `data-dialects.js` | **300** (+40 v2.2 · 5 per region · 40 SAMPLE / 260 PRO · 0 duplicates) — Osaka 75 · Kyoto 55 · Hakata 50 · Hokkaido 40 · Nagoya 25 · Hiroshima 25 · Okinawa 15 · Tohoku 15 |
| 🎬 Anime vs Real | `data-anime.js` | 100 |
| 🗾 Places | `data-places-30.js` | 30 across 11 regions — 5 SAMPLE / 25 PRO + 🎟️ Klook banner |
| 🍜 J-Food | `data-jfood-30.js` | 30 dishes across 8 categories — 4 SAMPLE / 26 PRO + 🎟️ Klook banner |
| 💼 **Business Japanese** | **`data-business-140.js`** (lazy) | **140** lines · 5 categories × 28 (email · meetings & reports · schedules & refusals · negotiation & requests · titles & honorifics) · 20 SAMPLE / 120 PRO |
| 😂 **Humor & Hidden Meaning** | **`data-humor-300.js`** (lazy) | **300** lines · 6 categories × 50 (soft no · irony · banter · kuuki · idiom · social) · 30 SAMPLE / 270 PRO — literal meaning · what they really mean · kuuki point |
| 🔄 **Literal vs Natural** | **`data-literal-200.js`** (lazy) | **200** pairs · 5 categories × 40 (grammar · honorifics · word order · vocabulary · idioms) · 20 SAMPLE / 180 PRO — ❌ awkward literal → ✅ natural + one-line why |
| 🎮 Quiz · 5 LV | kana · survival · dialects · anime · dining | 5 levels × 8 questions |
| 🔁 Review | `localStorage: malpop_jp_srs_v1` | **Review Notebook (SRS)** — 1 · 3 · 7 · 14 · 30-day boxes |

- **🌡️ Vibe Slider 50 → 100 (v2.2)** — +50 original trios in 10 new categories × 5 (Boss & Workplace · Restaurant & Reservations · Crush & Dating · Mistakes & Apologies · LINE & Texting · Permission & Favors · Hotel & Stays · Teasing & Banter · Delivery & Parcels · Clinic & Pharmacy), each Casual (タメ口) / Polite (丁寧語) / Formal (敬語) with jp · kana · romaji · 4-language meaning (en · ko · es · zh) and a kuuki/manner note. The first set in every new category is SAMPLE (10) · 40 PRO → total **100 trios, 20 SAMPLE / 80 PRO**, 0 duplicates with vb-001…vb-050. Merged via `window.MALPOP_JP_VIBE_PACKS` (`data-vibe-pack2.js`), so the Vibe tab, Slider/Quiz segments, hero, metadata, Vibe Lab Quiz pool, Hands-Free queue and global search (7,910 → **8,000**) all count it automatically.
- **🐙 Dialects 260 → 300 (v2.2)** — +40 PRO comparisons, 5 for each existing region (Osaka 70→75 · Kyoto 50→55 · Hakata 45→50 · Hokkaido 35→40 · Nagoya 20→25 · Hiroshima 20→25 · Okinawa 10→15 · Tohoku 10→15), 0 duplicate dialect lines, 4-language scene/meaning/note.
- **🎧 Hands-Free continuous listening (v2.1)** — the `🎧 Hands-Free` button sits in the 🔥 Daily 3-Min Quest bar. It reads the active tab's sentences in the current filter order (Vocab · Vibe / Love & Rizz · Patterns · Survival · Dialects · Anime vs Real · Places · J-Food · Business · Humor · Natural; Kana · Quiz · Review fall back to Survival) as a fixed bottom mini player (`◀ Prev · ▶/⏸ Play/Pause · Next ▶ · speed 1.0x/0.8x · ✕ Close`). Flow per line: **Japanese 1.0x → 0.8s pause → meaning in the UI language (English fallback) → 0.8s pause → Japanese slow 0.8x → next line automatically**. Non-Pro: **3 lines a day preview** (`localStorage malpop_jp_hf_day_v1`) then the Pro modal opens; Pro: endless continuous listening. Zero running cost — rides the existing Web Speech TTS (no MP3, no API).
- **💘 Love & Rizz 30 → 200 (v2.1, LG)** — 5 categories × 40 (Cute Compliments · Crush & Butterflies · Flirting · Confession & Sincerity · Date & Couple), 20 SAMPLE / 180 PRO, 0 duplicates, 0 adult wording. Lives in the Vibe tab's third segment (`💘 Love & Rizz · 200`) with the existing 1.0x / 0.8x / 3× Loop / ⭐ bookmark / 🔁 SRS actions; included in global search and the Hands-Free queue.
- **🎟️ Klook affiliate booking banner (v2.1)** — `🎟️ Book on Klook ↗` (`https://saleinfo.co.kr/rO5HgH`, `target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"`) at the top of **Places 30 · J-Food 30 · Survival**, with a localized affiliate notice at the bottom of each of the three panels (10 UI languages).
- **v2.0 parity expansion (kr / korean.malpop.com class)** — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🧩 Patterns 1,000 → **3,000** · 🔍 global search 5,100 → 7,740 → 7,910 → **8,000 items (v2.2)** (3,000 vocab + 600 survival + 3,000 patterns + 300 dialects + 100 anime + 100 vibe + 200 Love & Rizz + 30 places + 30 J-Food + 140 business + 300 humor + 200 natural). The 4 v2.0 data files are lazy-loaded (`<script>` injected on first need and prefetched ~0.9 s after first paint).
- **🔍 Global instant search** — one index over every tab, 10-language haystack, tap to jump to the card.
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
| `index.html` · `app.js` · `styles.css` | App shell (14 tabs), logic, cream theme |
| `data-kana.js` · `data-survival*.js` · `data-patterns*.js` · `data-dialects.js` · `data-anime.js` · `data-vocab*.js` · `data-vibe.js` · **`data-vibe-pack2.js`** · `data-rizz.js` · `data-places-30.js` · `data-jfood-30.js` | Content (window globals, no build step) |
| **`data-business-140.js`** · **`data-humor-300.js`** · **`data-literal-200.js`** · **`data-patterns-ext2k.js`** | v2.0 content — lazy-loaded (not script-tagged in index.html) |
| `assets/` | Mascot, logo, favicon, PWA icons, OG card |
| `privacy.html` · `sitemap.xml` · `robots.txt` · `CNAME` | Privacy (10 langs), SEO, domain `jp.malpop.com` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest · Capacitor 6 Android-ready config · version 2.2.0 |
| `qa/verify_v22.py` | **Current QA** — 🌡️ Vibe 100 · 🐙 Dialects 300 · v2.2 full regression (local / live + proof screenshot) |
| `qa/verify_v21.py` · `qa/verify_v2.py` · `qa/verify_site.py` · `qa/verify_live.py` · `qa/verify_10langs.py` | Archived v2.1 / v2.0 / v1.5 QA snapshots (kept for history; superseded by `verify_v22.py`) |

## QA (v2.2)

```bash
python3 qa/verify_v22.py --target local        # v2.2 + full regression (390×844 + 1280×900)
python3 qa/verify_v22.py --target live         # same against https://jp.malpop.com/ + live proof screenshot
                                               # → /workspace/downloads/malpop-jp-vibe-100-live-2026-12-28.png
```
