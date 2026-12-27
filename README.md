# MalPop Japanese v1.3 — web app (japanese.malpop.com)

Standalone, mobile-first Japanese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`japanese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.3 LIVE** — https://japanese.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

## What's inside (v1.3)

| Area | Content |
| --- | --- |
| 🔍 **Global instant search** | Prominent `🔍 Search / 단어 찾기` button in the header next to `Pro` (≥44px touch target, localized in EN · 한국어 · ES · 繁體中文). Opens a global search sheet that searches **all tabs at once** — Vocab 1,000 · Survival 400 · Patterns 300 · Dialects 160 · Anime vs Real 100 · Vibe 50 · Rizz 30 — by Japanese, kana, romaji or any of the 4 UI translations. Results are grouped and badged by tab, with tap-to-listen `🔊 1.0x` / `🐢 0.8x` TTS and an `Open in tab →` jump that clears filters, flips to the right page and highlights the card |
| 🔥 **Daily 3-Min Quest** | Duolingo-style checklist right under the hero: `Listen 3 times` · `Save 1 bookmark` · `Finish 1 quiz`, persisted per day (`localStorage: malpop_jp_quest_v1`), progress bar + `n / 3` counter + celebratory complete badge. Every `speak()` call counts a listen, any ⭐ bookmark counts a save, finishing a quiz counts the quiz |
| 📚 **Vocab (1,000)** | `data-vocab.js` (500) + `data-vocab-pack2.js` (+500, `vc2-<cat>-01…50`) — 10 categories × 100 (Food & Cafe · Shopping & Money · Transport & Places · Daily Verbs · Adjectives & Feelings · Time & Numbers · Hotel & Home · Health & Safety · People & Social · Work & Digital). Every card: kanji/kana + reading + romaji + 4-language meaning + short real example (jp · kana · romaji · 4-language + `Listen 1.0x` / `Slow 0.8x`), word `🔊`, bookmark ⭐, `SAMPLE` / `PRO` badge. **100 SAMPLE** (first 10 per category) / **900 PRO**, zero duplicate words vs pack 1 |
| 🌡️ **Vibe Slider (50)** + **💘 Rizz (30)** | One `🌡️ Vibe` tab with a segmented switch: **Vibe Slider · 50** (`data-vibe.js`) — 50 politeness trios (10 categories × 5), 3-step slider **Casual → Polite → Keigo** with jp / kana / romaji / 4-language meaning + nuance note + Listen/Slow; **10 SAMPLE / 40 PRO**. **💘 Rizz · 30** (`data-rizz.js`) — 30 PG-rated compliments & openers in 3 groups (Cute/Casual · Smooth/Polite · J-Drama Style), each with `WHEN TO USE` tip, `Listen 1.0x` / `Slow 0.8x` / `🔁 3x`, bookmark ⭐; **6 SAMPLE / 24 PRO** |
| Learner UI languages | **4**: `en` English · `ko` 한국어 · `es` Español · `zh-TW` 繁體中文 — persisted (`localStorage: malpop_jp_lang_v1`), `<html lang>` updated, every UI string + card translated |
| 🔤 **Kana** | 46 basic Hiragana + 46 basic Katakana = **92** tap-to-hear tiles, detail card with romaji, sample word + meaning, pronunciation tip (4 languages), Listen / Slow 0.8x / Hear word TTS, filter pills |
| 🧩 **Core Patterns (300)** | `data-patterns.js` (180) + `data-patterns-pack3.js` (+120, `pt-181…300`) — **Beginner 100 · Travel & Daily 100 · Polite & Natural 100**. Each card: pattern + romaji + localized SLOT + meaning + NUANCE note (4 languages), **2 original example sentences** (jp / kana / romaji / 4-language + Listen / Slow / 🔁 3x), `SAMPLE` / `PRO` badge. **36 SAMPLE** (12 per level) / **264 PRO**, zero duplicate patterns, search + pagination |
| 🧳 **Travel Survival (400)** | 6 categories · Convenience Store · Ramen & Dining · Trains & Directions · Shopping & Tax-Free · Hotel & Check-in · Greeting & Emergency. `data-survival.js` (120) + `data-survival-pack2.js` (120) + `data-survival-pack3.js` (+160, `sv3-<cat>-01…`): late-night konbini & izakaya, Don Quijote / tax-free, Shinkansen / Suica / ICOCA, onsen & ryokan etiquette, clinic / pharmacy / lost items, Tokyo · Osaka · Kyoto photo & café spots. Each card: Japanese + kana + romaji + 4-language translation + cultural tip + Listen / Slow / 🔁 3x + ⭐ + `SAMPLE` / `PRO`. **60 SAMPLE** (10 per category) / **340 PRO** |
| 🐙 **Dialects (160)** | Tokyo Standard vs **Osaka 50** · **Kyoto 35** · **Hakata 30** · **Hokkaido 25** · **Nagoya 10** · **Hiroshima 10** — accordion cards with Tokyo row + dialect row (jp / kana / romaji / TTS), 4-language meaning + `VIBE` note. **30 SAMPLE** (5 per region) / **130 PRO** |
| 🎬 **Anime vs Real (100)** | Side-by-side 🎬 Anime line vs 🧑 Real-life line (jp / kana / romaji / TTS), 4-language meaning + politeness `NOTE`. 100% original fictional-style lines — no quotes from any series, no profanity. **20 SAMPLE / 80 PRO** |
| 🎮 **5-Level Quiz** | LV1 Kana Basics → LV2 Convenience Store → LV3 Ramen & Dining → LV4 Kansai Dialect → LV5 Anime vs Real. 8 questions per level generated live from the data, instant feedback + explanation, result card, share, best score per level |
| 🔁 3x Loop | Cake-style repeat play on every Survival, Pattern example and Rizz card (`1.0x → 0.8x → 1.0x`), tap again to stop |
| Honest gating | `SAMPLE`: 100 vocab (10/category) · 10 vibe · 6 rizz · 60 survival (10/category) · 36 patterns (12/level) · 30 dialects (5/region) · 20 anime. Everything else shows `👑 PRO` and blurs reading + tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Kana and all 5 quiz levels are open |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime, CTA "Pro opens at Google Play launch" — no payment in the web preview. QA link "QA preview: unlock everything on this device" (`window.MalPopJP._setPro(true)`) |
| SEO / production polish | canonical → https://japanese.malpop.com/ · Open Graph + Twitter Card tags (`og:image` = `assets/og-card.png`, 1200×630, v1.3 counts) · live label `japanese.malpop.com · v1.3` · every count in the UI computed live from the data files (formatted with commas) |
| Extras | 🔥 streak badge, Romaji on/off switch, light + dark theme, touch targets ≥ 44px, desktop ≥ 900px 2-col cards / 8-col tabs / 10-col kana grid, mobile 4×2 tabs, 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live-site bar, SEO head, header (brand · `🔍 Search` · `👑 Pro`), language switch, Daily 3-Min Quest bar, romaji toggle, 8 tabs, 8 panels, footer, Global Search sheet, Pro sheet, toast |
| `styles.css` | All styling — design tokens (light + dark), components, global-search sheet, region tokens incl. Nagoya/Hiroshima, responsive (390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages, live counts), data merge, TTS, tabs, all renderers, 🔁 3x loop, Daily Quest, quiz engine, bookmarks, Pro gating, **global search index + jump-to-tab**, events, `window.MalPopJP` QA hook |
| `data-kana.js` | `window.MALPOP_JP_KANA` — 46 hiragana + 46 katakana |
| `data-survival.js` | Core pack 120: `window.MALPOP_JP_SURVIVAL` (6 categories) |
| `data-survival-pack2.js` | Pack 2 +120 (`pack2-120`, `sv2-<cat>-nn`) pushed to `window.MALPOP_JP_SURVIVAL_PACKS` |
| `data-survival-pack3.js` | Pack 3 +160 (`pack3-160`, `sv3-<cat>-nn`) — 27/27/27/27/26/26, 4 SAMPLE per category |
| `data-patterns.js` | Core 180 patterns (`pt-001…180`), 3 levels × 60 |
| `data-patterns-pack3.js` | Pack 3 +120 patterns (`pt-181…300`), 40 per level, 2 examples each, 4 SAMPLE per level |
| `data-dialects.js` | 160 comparisons, regions: osaka · kyoto · hakata · hokkaido · nagoya · hiroshima |
| `data-anime.js` | 100 anime-vs-real cards (`an-01…100`) |
| `data-vocab.js` | Core 500 words (`vc-<cat>-01…50`), 10 categories |
| `data-vocab-pack2.js` | Pack 2 +500 words (`vc2-<cat>-01…50`), 5 SAMPLE per category, zero duplicates |
| `data-vibe.js` | 50 politeness trios (10 categories × 5, 3 levels each) |
| `data-rizz.js` | 30 PG-rated complement lines (3 groups × 10) |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 繁體中文 |
| `assets/` | logo, mascot, `og-card.png` (1200×630, v1.3), icons |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopjapanese`) · **v1.3.0** |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `japanese.malpop.com` |
| `qa/verify_site.py` | Self-contained local Playwright QA (mobile 390 + desktop 1280, global search, all tabs, preview stitcher) |
| `qa/verify_live.py` | Live-site Playwright QA on https://japanese.malpop.com/ + stitched live screenshot |

## Scaling (no UI refactor)

- **Vocab**: push `{ packId, categories?, items[] }` to `window.MALPOP_JP_VOCAB_PACKS` (same item shape, ids `vc2-<cat>-nn`) — counts, pills, search, gating and hero/tab numbers update automatically.
- **Survival**: push `{ packId, categories?, items[] }` to `window.MALPOP_JP_SURVIVAL_PACKS`.
- **Patterns**: push `{ packId, levels?, items[] }` to `window.MALPOP_JP_PATTERNS_PACKS`.
- **Vibe / Rizz**: push packs to `window.MALPOP_JP_VIBE_PACKS` / `window.MALPOP_JP_RIZZ_PACKS`.
- **Dialects / Anime**: items live directly in `data-dialects.js` / `data-anime.js`; the global search index and counts rebuild automatically from the data.

## QA

```bash
cd repos/malpop-japanese-web
python3 qa/verify_site.py                 # local checks + stitched preview
python3 qa/verify_site.py --no-preview
python3 qa/verify_live.py                 # verifies the live site + writes the live screenshot
```

Local QA drives headless Chromium (Playwright) at **390×844** and **1280×800**:

- Data counts: kana 92 · vocab 1,000 (10×100; 100 SAMPLE / 900 PRO) · vibe 50 (10/40) · rizz 30 (6/24) · survival 400 (120 + 120 + 160; 60/340) · patterns 300 (100/100/100; 36/264) · dialects 160 (50/35/30/25/10/10; 30/130) · anime 100 (20/80) · 4-language fields on every item · zero dupes
- SEO: canonical · OG/Twitter tags · `assets/og-card.png` 1200×630 served · live label `japanese.malpop.com · v1.3` · hero subtitle `92 kana · 1,000 vocab · 50 vibe · 30 rizz · 400 survival · 300 patterns · 160 dialects · 100 anime vs real` · 8 tabs
- **Global search**: header button ≥44px & localized in EN/KO/ES/zh-TW · opens sheet with focused input · searches all 7 datasets (vocab, survival, patterns incl. pack3, dialects incl. Nagoya/Hiroshima, anime, vibe, rizz) by JP / kana / romaji / any of 4 translations · grouped result cards with tab badges · `1.0x` / `0.8x` TTS buttons · `Open in tab` jump switches tab, clears the filter, lands on the right page and highlights the card · clear / empty / no-results states · Esc & backdrop close · zero overflow on 390 + 1280
- Vocab / survival / patterns / dialects / anime / vibe / rizz card UX, search, filters, pagination, bookmarks, gating and Pro unlock
- Language switcher EN → KO → ES → zh-TW, search in each language, reload persistence
- Quiz: LV1 all-correct → result + best score; wrong answer marks wrong and keeps score
- Zero `FREE` / `무료` / `gratis` / `免費` / `無料` overclaiming text (tax-free allowed)
- Zero console errors · zero page errors · zero failed requests · zero horizontal overflow (mobile 390 + desktop 1280 across all 8 tabs + Rizz view + global search sheet)

Preview image: `downloads/malpop-japanese-v1-3-preview-2026-12-28.png` (desktop 1280 + mobile 390).
Live screenshot: `downloads/malpop-japanese-v1-3-live-2026-12-28.png`.

## Run locally

```bash
cd repos/malpop-japanese-web
python3 -m http.server 8787      # → http://localhost:8787/
```

## Content policy

- All Japanese lines, readings, romaji, translations and tips are original and written for MalPop (no textbook text, no anime quotes, no profanity). Rizz lines are tasteful, PG-rated compliments and playful openers only.
- `SAMPLE` / `PRO` badges only — no "100% free" style claims. `FREE` / `무료` / `gratis` / `免費` / `無料` never appear (except legitimate `tax-free`).
- TTS is the browser/device Web Speech API (`ja-JP`, rate 1.0 / 0.8), no audio files.
- Dialect forms follow common Osaka-ben / Kyoto-ben / Hakata-ben / Dosanko-ben / Nagoya-ben / Hiroshima-ben usage; regional and generational variation exists.
