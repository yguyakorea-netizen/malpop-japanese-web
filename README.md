# MalPop Japanese v1.1 — web app (japanese.malpop.com)

Standalone, mobile-first Japanese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`japanese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.1 LIVE** — https://japanese.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

## What's inside (v1.1)

| Area | Content |
| --- | --- |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `zh-TW` 繁體中文 — switcher at top, persisted (`localStorage: malpop_jp_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Kana** | 46 basic Hiragana + 46 basic Katakana = **92** tap-to-hear tiles (5-col mobile / 10-col desktop), detail card with romaji, sample word + meaning, pronunciation tip (4 languages), `Listen` / `Slow 0.8x` / `Hear word` TTS, Hiragana · Katakana · All filter pills |
| 🧩 **Core Patterns (180)** | **Beginner 60 · Travel & Daily 60 · Polite & Natural 60** — high-frequency sentence patterns (`〜をください`, `〜はどこですか`, `〜てもいいですか`, `〜ていただけますか`, `〜なければなりません`, `〜つもりです`, `〜ば`, `〜のに` …). Each card: pattern formula + romaji + localized **SLOT** hint (`[Noun] + をください`), meaning + nuance `NOTE` in 4 languages, **2 plug-and-play example sentences** (jp / kana / romaji / 4-language translation + `Listen 1.0x` / `Slow 0.8x` TTS), `SAMPLE` / `PRO` badge. Level pills (`All · 180`, 3 levels with counts), instant search across pattern · romaji · slot · meaning · examples · active UI language, pagination `Show more`, empty states. Modular `window.MALPOP_JP_PATTERNS_PACKS` array ready to scale to 500 / 1,000 |
| 🧳 **Travel Survival (240)** | 6 categories × 40: Convenience Store · Ramen & Dining · Trains & Directions · Shopping & Tax-Free · Hotel & Check-in · Greeting & Emergency. **Core pack 120** (`data-survival.js`) + **Pack 2, +120** (`data-survival-pack2.js`, 20 per category, 2 SAMPLE per category): self-checkout, microwave, izakaya otoshi & allergies, Shinkansen / IC card top-up, tax-free minimum & receipts, sizing & gift wrap, luggage drop / late check-out / key card, pharmacy & clinics, natural compliments & polite refusals. Each card: Japanese + kana + romaji + UI translation + cultural/politeness tip + `Listen 1.0x` / `Slow 0.8x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge. Category pills (`All · 240`, 6 categories with counts, `⭐ Saved · n`), instant search (katakana⇄hiragana-insensitive, accent-insensitive), `Show more`, empty states |
| 🐙 **Dialects (100)** | Tokyo Standard vs **Osaka (Kansai) 40** · **Kyoto 25** · **Hakata (Fukuoka) 20** · **Hokkaido (Dosanko-ben) 15** — なまら, したっけ, そだねー, めんこい, 押ささる, しばれる, しゃっこい, あずましい … Accordion cards, Tokyo row + dialect row (jp / kana / romaji / TTS), meaning, `VIBE` note, 4 region filter pills |
| 🎬 **Anime vs Real (60)** | Side-by-side 🎬 Anime line vs 🧑 Real-life line (jp / kana / romaji / TTS), meaning + politeness `NOTE`. 100% original fictional-style lines — no quotes from any series, no profanity |
| 🎮 **5-Level Quiz** | LV1 Kana Basics → LV2 Convenience Store → LV3 Ramen & Dining → LV4 Kansai Dialect → LV5 Anime vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share (Web Share / clipboard), best score per level (`localStorage: malpop_jp_quiz_v1`) |
| Honest gating | `SAMPLE`: 36 survival (6 per category) · 24 patterns (8 per level) · 20 dialects (5 per region) · 12 anime cards. Everything else shows a `👑 PRO` badge and blurs reading + tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Kana chart and all 5 quiz levels are open |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime (same as MalPop Korean), CTA says "Pro opens at Google Play launch" — no payment in the web preview. QA link "QA preview: unlock everything on this device" (also `window.MalPopJP._setPro(true)`) |
| SEO / production polish | `link rel=canonical` → https://japanese.malpop.com/ · Open Graph + Twitter Card tags (`og:image` = `assets/og-card.png`, 1200×630) · clean live label `japanese.malpop.com · v1.1` · every count in the UI (hero subtitle, tab labels, headings, Pro notes) computed live from the data files |
| Extras | 🔥 streak badge, Romaji on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, desktop ≥ 900px layout (2-column card grid, 6-column tabs, 10-column kana grid), 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live-site bar, SEO head (canonical · OG · Twitter), brand header, language switch, hero, romaji toggle, 6 tabs, 6 panels, footer, Pro sheet, toast |
| `styles.css` | All styling — design tokens (light + dark), components (incl. pattern cards), responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages, live counts), data merge, TTS, tabs, kana / patterns / survival / dialects / anime renderers, quiz engine, bookmarks, Pro gating, events, `window.MalPopJP` QA hook |
| `data-kana.js` | `window.MALPOP_JP_KANA = { hiragana:[46], katakana:[46] }` — `id, script, kana, romaji, word, wordRomaji, meaning{en,ko,es,zh}, tip{en,ko,es,zh}` |
| `data-survival.js` | Core pack: `window.MALPOP_JP_SURVIVAL = { version, packId:'core-120', counts, categories[6], items[120] }` — item: `id, cat, packId, jp, kana, romaji, t{en,ko,es,zh}, tip{en,ko,es,zh}, tier(sample|pro)` |
| `data-survival-pack2.js` | Pack 2 (+120 = 20 per category, `packId:'pack2-120'`, ids `sv2-<cat>-01…20`) pushed to `window.MALPOP_JP_SURVIVAL_PACKS` — same item shape |
| `data-patterns.js` | `window.MALPOP_JP_PATTERNS = { version, packId:'core-180', counts, levels[3], items[180] }` — item: `id(pt-001…180), level(beginner|travel|polite), pattern, romaji, slot{en,ko,es,zh}, meaning{}, note{}, examples[{jp,kana,romaji,t{en,ko,es,zh}}], tier` + `window.MALPOP_JP_PATTERNS_PACKS = []` |
| `data-dialects.js` | `window.MALPOP_JP_DIALECTS = { counts, regions[4: osaka|kyoto|hakata|hokkaido], items[100] }` — `id, region, scene{}, tokyo{jp,kana,romaji}, dialect{jp,kana,romaji}, meaning{}, note{}, tier` |
| `data-anime.js` | `window.MALPOP_JP_ANIME = { counts, items[60] }` — `id, scene{}, anime{}, real{}, meaning{}, note{}, tier` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 繁體中文, Onvia Trading Inc. · onviatrading365@gmail.com |
| `assets/` | `malpop-logo.webp`, `malpop-mascot.webp`, `og-card.png` (1200×630 social card), `icon-192/512`, `icon-maskable-512`, `apple-touch-icon` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopjapanese`, `webDir: "."`) |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `japanese.malpop.com` |
| `qa/verify_site.py` | Self-contained Playwright QA (126 checks) + preview stitcher |
| `qa/verify_live.py` | Live-site verification on https://japanese.malpop.com/ (HTTP 200, counts, console/page errors, search/bookmark/lang on new pack2 items, stitched live screenshot) |

## Scaling (no UI refactor)

Travel Survival: append another pack object to `window.MALPOP_JP_SURVIVAL_PACKS` (loaded after
`data-survival.js`) with the same item shape; existing category ids (`conv`, `dining`, `train`,
`shop`, `hotel`, `emg`) extend the existing tabs and new ids add new pills automatically.

Core Patterns: append a pack to `window.MALPOP_JP_PATTERNS_PACKS` from a new `data-patterns-pack2.js`
loaded after `data-patterns.js`:

```js
window.MALPOP_JP_PATTERNS_PACKS = window.MALPOP_JP_PATTERNS_PACKS || [];
window.MALPOP_JP_PATTERNS_PACKS.push({
  packId: 'patterns-pack2',
  levels: [{ id: 'business', icon: '💼', tint: 'gold', name: {en:'Business', ko:'비즈니스', es:'Negocios', zh:'商務'}, desc: {…} }],
  items: [{ id: 'pt2-biz-01', level: 'business', pattern: '〜させていただきます', romaji: '~ sasete itadakimasu',
            slot: {en:'…', ko:'…', es:'…', zh:'…'}, meaning: {…}, note: {…},
            examples: [{ jp:'…', kana:'…', romaji:'…', t:{en:'…', ko:'…', es:'…', zh:'…'} }, { … }],
            tier: 'pro' }]
});
```

`app.js` merges every pack (`levels` by id, `items` concatenated) and computes pills, `All · n`,
`SAMPLE … · PRO …` hint, hero count, tab label and pagination from the merged list — so 500 or
1,000 patterns render with the same UI, same search, same gating.

## QA

```bash
cd repos/malpop-japanese-web
python3 qa/verify_site.py                 # 126 checks + writes the stitched preview
python3 qa/verify_site.py --no-preview
python3 qa/verify_live.py                 # verifies the live site + writes the live screenshot
```

The local script starts a local HTTP server on an ephemeral port and drives headless Chromium
(Playwright) at **390×844** and **1280×800**:

- counts: 46+46 kana · 240 survival (120 + pack2 120; 36 SAMPLE / 204 PRO) · 180 patterns (60/60/60; 24/156) · 100 dialects (40/25/20/15; 20/80) · 60 anime vs real (12/48) · 4-language fields on every item
- SEO: canonical · OG/Twitter tags · `assets/og-card.png` served · live label `japanese.malpop.com · v1.1` · hero subtitle 92 / 240 / 180 / 100 / 60
- patterns UX: 4 level pills, 180 cards (24 SAMPLE / 156 PRO), 2 examples × (Listen + Slow) per card, level filter, search JP / romaji / meaning / example JP / example EN, clear + empty state, locked card → Pro sheet, Pro toggle unlocks all 180
- survival UX: 8 pills, category filter 40 cards (6 SAMPLE), search in JP / romaji / EN / KO / ES / zh on core **and** pack2 items, empty state, bookmark star on core + pack2 → Saved filter → persists across reload
- dialects: 5 pills (All 100 · Osaka 40 · Kyoto 25 · Hakata 20 · Hokkaido 15), 100 cards (20/80), Hokkaido filter (15 cards, なまら), accordion switch
- anime: 60 cards (12/48), new an-60 present, 4-language notes
- language switcher: `en` → `ko` → `es` → `zh-TW` (html lang, hero, tabs, hero counts, patterns placeholder + card meaning/slot/example, survival card translation, search placeholder) + reload persistence + Korean / Spanish / Chinese searches on patterns and pack2 items
- Pro toggle (`MalPopJP._setPro(true)`) unlocks 240 + 180 + 100 + 60 PRO items; toggling back restores gating
- quiz: LV1 all-correct → 8/8 result + best score saved; wrong answer marks wrong, keeps score, highlights correct option
- zero `FREE` / `무료` / `gratis` / `免費` overclaiming text across 4 languages × 6 tabs (`tax-free` allowed) · zero replacement/tofu glyphs
- mobile + desktop: zero horizontal overflow on all 6 tabs, zero console errors, zero page errors, zero failed requests
- touch targets ≥ 44px (incl. pattern pills, search, Listen/Slow); desktop 2-col cards for survival & patterns, 6-col tabs, 10-col kana grid; privacy page (4 languages)

Preview image: `downloads/malpop-japanese-v1-1-preview-2026-12-28.png` (desktop 1280 + mobile 390, 7 sections).
Live screenshot: `downloads/malpop-japanese-v1-1-live-2026-12-28.png`.

## Run locally

```bash
cd repos/malpop-japanese-web
python3 -m http.server 8787      # → http://localhost:8787/
```

## Content policy

- All Japanese lines, readings, romaji, translations and tips are original and written for MalPop (no textbook text, no anime quotes, no profanity).
- `SAMPLE` / `PRO` badges only — no "100% free" style claims. `FREE` / `무료` / `gratis` / `免費` never appear.
- TTS is the browser/device Web Speech API (`ja-JP`, rate 1.0 / 0.8). If missing, the app shows a short notice and keeps working — no audio files, no 404s.
- Dialect forms follow common Osaka-ben / Kyoto-ben / Hakata-ben / Dosanko-ben usage; regional and generational variation exists (noted in the cards).
