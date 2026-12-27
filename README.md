# MalPop Japanese v1.2 — web app (japanese.malpop.com)

Standalone, mobile-first Japanese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`japanese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.2 LIVE** — https://japanese.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

## What's inside (v1.2)

| Area | Content |
| --- | --- |
| 🔥 **Daily 3-Min Quest** | Duolingo-style checklist right under the hero: `Listen 3 times` · `Save 1 bookmark` · `Finish 1 quiz`, persisted per day (`localStorage: malpop_jp_quest_v1`), progress bar + `n / 3` counter + celebratory complete badge (`Quest complete! 🎉`). Every `speak()` call counts a listen, any ⭐ bookmark counts a save, finishing a quiz counts the quiz |
| 📚 **Vocab (500)** | `data-vocab.js` — **500 high-frequency essential words** · 10 categories × 50 (Food & Cafe · Shopping & Money · Transport & Places · Daily Verbs · Adjectives & Feelings · Time & Numbers · Hotel & Home · Health & Safety · People & Social · Work & Digital). Each card: kanji/kana + reading + romaji + 4-language meaning + short real phrase/example (jp · kana · romaji · 4-language + `Listen 1.0x` / `Slow 0.8x`), word `🔊`, bookmark ⭐, `SAMPLE` / `PRO` badge. **50 SAMPLE** (first 5 per category) / **450 PRO**. Pills (`All · 500`, 10 categories, `⭐ Saved`), instant search, `Show more`, modular `window.MALPOP_JP_VOCAB_PACKS` ready for 1,000 / 2,000 |
| 🌡️ **Vibe Slider (50)** + **💘 Rizz (30)** | One `🌡️ Vibe` tab with a segmented switch: **🌡️ Vibe Slider · 50** (`data-vibe.js`) — 50 everyday politeness trios (10 categories × 5), each a smooth 3-step slider **Lv 1 Casual (반말) → Lv 2 Polite (여행 표준) → Lv 3 Keigo (격식·비즈니스)** with jp / kana / romaji / 4-language meaning + nuance note + `Listen 1.0x` / `Slow 0.8x`; **10 SAMPLE** (first per category) / **40 PRO**. **💘 Rizz · 30** (`data-rizz.js`) — 30 tasteful, PG-rated Japanese compliments & playful openers in 3 vibe groups (**Cute / Casual · Smooth / Polite · J-Drama Style**, 10 each); each card has jp / kana / romaji / 4-language meaning + `WHEN TO USE` nuance tip (when to use vs avoid), `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS, bookmark ⭐, **6 SAMPLE** (2 per group) / **24 PRO**. Both have pills, banner, `Show more`, saved list, Pro gating |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `zh-TW` 繁體中文 — switcher at top, persisted (`localStorage: malpop_jp_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Kana** | 46 basic Hiragana + 46 basic Katakana = **92** tap-to-hear tiles (5-col mobile / 10-col desktop), detail card with romaji, sample word + meaning, pronunciation tip (4 languages), `Listen` / `Slow 0.8x` / `Hear word` TTS, Hiragana · Katakana · All filter pills |
| 🧩 **Core Patterns (180)** | **Beginner 60 · Travel & Daily 60 · Polite & Natural 60** — high-frequency sentence patterns (`〜をください`, `〜はどこですか`, `〜てもいいですか`, `〜ていただけますか`, `〜なければなりません`, `〜つもりです`, `〜ば`, `〜のに` …). Each card: pattern formula + romaji + localized **SLOT** hint (`[Noun] + をください`), meaning + nuance `NOTE` in 4 languages, **2 plug-and-play example sentences** (jp / kana / romaji / 4-language translation + `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS), `SAMPLE` / `PRO` badge. Level pills (`All · 180`, 3 levels with counts), instant search across pattern · romaji · slot · meaning · examples · active UI language, pagination `Show more`, empty states. Modular `window.MALPOP_JP_PATTERNS_PACKS` array ready to scale to 500 / 1,000 |
| 🧳 **Travel Survival (240)** | 6 categories × 40: Convenience Store · Ramen & Dining · Trains & Directions · Shopping & Tax-Free · Hotel & Check-in · Greeting & Emergency. **Core pack 120** (`data-survival.js`) + **Pack 2, +120** (`data-survival-pack2.js`, 20 per category, 2 SAMPLE per category): self-checkout, microwave, izakaya otoshi & allergies, Shinkansen / IC card top-up, tax-free minimum & receipts, sizing & gift wrap, luggage drop / late check-out / key card, pharmacy & clinics, natural compliments & polite refusals. Each card: Japanese + kana + romaji + UI translation + cultural/politeness tip + `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge. Category pills (`All · 240`, 6 categories with counts, `⭐ Saved · n`), instant search (katakana⇄hiragana-insensitive, accent-insensitive), `Show more`, empty states |
| 🐙 **Dialects (100)** | Tokyo Standard vs **Osaka (Kansai) 40** · **Kyoto 25** · **Hakata (Fukuoka) 20** · **Hokkaido (Dosanko-ben) 15** — なまら, したっけ, そだねー, めんこい, 押ささる, しばれる, しゃっこい, あずましい … Accordion cards, Tokyo row + dialect row (jp / kana / romaji / TTS), meaning, `VIBE` note, 4 region filter pills |
| 🎬 **Anime vs Real (60)** | Side-by-side 🎬 Anime line vs 🧑 Real-life line (jp / kana / romaji / TTS), meaning + politeness `NOTE`. 100% original fictional-style lines — no quotes from any series, no profanity |
| 🎮 **5-Level Quiz** | LV1 Kana Basics → LV2 Convenience Store → LV3 Ramen & Dining → LV4 Kansai Dialect → LV5 Anime vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share (Web Share / clipboard), best score per level (`localStorage: malpop_jp_quiz_v1`) |
| 🔁 3x Loop | Cake-style repeat play on every **Survival**, **Pattern example** and **Rizz** card: `🔁 3x` speaks the phrase 3 times in a row (`1.0x → 0.8x → 1.0x`, chained via Web Speech `onend` + length-based fallback timer). Tap again to stop; any other listen cancels it; graceful fallback toast when speech is unavailable |
| Honest gating | `SAMPLE`: 50 vocab (5 per category) · 10 vibe (first per category) · 6 rizz (2 per group) · 36 survival (6 per category) · 24 patterns (8 per level) · 20 dialects (5 per region) · 12 anime cards. Everything else shows a `👑 PRO` badge and blurs reading + tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Kana chart and all 5 quiz levels are open |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime (same as MalPop Korean), CTA says "Pro opens at Google Play launch" — no payment in the web preview. QA link "QA preview: unlock everything on this device" (also `window.MalPopJP._setPro(true)`) |
| SEO / production polish | `link rel=canonical` → https://japanese.malpop.com/ · Open Graph + Twitter Card tags (`og:image` = `assets/og-card.png`, 1200×630) · clean live label `japanese.malpop.com · v1.2` · OG card regenerated (1200×630, v1.2 counts) · every count in the UI (hero subtitle, tab labels, headings, Pro notes) computed live from the data files |
| Extras | 🔥 streak badge, Romaji on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, desktop ≥ 900px layout (2-column card grid, 8-column tabs, 10-column kana grid); mobile 8 tabs in a clean 4×2 grid, 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live-site bar, SEO head (canonical · OG · Twitter), brand header, language switch, Daily 3-Min Quest bar, romaji toggle, 8 tabs (Kana · Vocab · Vibe · Patterns · Survival · Dialects · Anime · Quiz), 8 panels (Vibe includes the Slider / Rizz segmented switch), footer, Pro sheet, toast |
| `styles.css` | All styling — design tokens (light + dark), components (incl. pattern cards), responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages, live counts), data merge, TTS, tabs, kana / vocab / vibe / rizz / patterns / survival / dialects / anime renderers, 🔁 3x loop, Daily Quest, quiz engine, bookmarks, Pro gating, events, `window.MalPopJP` QA hook |
| `data-kana.js` | `window.MALPOP_JP_KANA = { hiragana:[46], katakana:[46] }` — `id, script, kana, romaji, word, wordRomaji, meaning{en,ko,es,zh}, tip{en,ko,es,zh}` |
| `data-survival.js` | Core pack: `window.MALPOP_JP_SURVIVAL = { version, packId:'core-120', counts, categories[6], items[120] }` — item: `id, cat, packId, jp, kana, romaji, t{en,ko,es,zh}, tip{en,ko,es,zh}, tier(sample|pro)` |
| `data-survival-pack2.js` | Pack 2 (+120 = 20 per category, `packId:'pack2-120'`, ids `sv2-<cat>-01…20`) pushed to `window.MALPOP_JP_SURVIVAL_PACKS` — same item shape |
| `data-patterns.js` | `window.MALPOP_JP_PATTERNS = { version, packId:'core-180', counts, levels[3], items[180] }` — item: `id(pt-001…180), level(beginner|travel|polite), pattern, romaji, slot{en,ko,es,zh}, meaning{}, note{}, examples[{jp,kana,romaji,t{en,ko,es,zh}}], tier` + `window.MALPOP_JP_PATTERNS_PACKS = []` |
| `data-dialects.js` | `window.MALPOP_JP_DIALECTS = { counts, regions[4: osaka|kyoto|hakata|hokkaido], items[100] }` — `id, region, scene{}, tokyo{jp,kana,romaji}, dialect{jp,kana,romaji}, meaning{}, note{}, tier` |
| `data-anime.js` | `window.MALPOP_JP_ANIME = { counts, items[60] }` — `id, scene{}, anime{}, real{}, meaning{}, note{}, tier` |
| `data-vocab.js` | `window.MALPOP_JP_VOCAB = { version, packId:'core-500', counts, sampleRule, categories[10], items[500] }` — item: `id(vc-<cat>-01…50), cat, jp, kana, romaji, t{en,ko,es,zh}, ex{jp,kana,romaji,t{}}, tier(sample|pro)` + `window.MALPOP_JP_VOCAB_PACKS = []` |
| `data-vibe.js` | `window.MALPOP_JP_VIBE = { version, packId:'vibe-50', counts, sampleRule, levels:['casual','polite','keigo'], categories[10], items[50] }` — item: `id(vb-001…050), cat, scene{4}, levels[{jp,kana,romaji,t{4},note{4}} ×3], tier` + `window.MALPOP_JP_VIBE_PACKS = []` |
| `data-rizz.js` | `window.MALPOP_JP_RIZZ = { version, packId:'rizz-30', counts, sampleRule, groups[3: cute|smooth|drama], items[30] }` — item: `id(rz-01…30), group, jp, kana, romaji, t{4}, tip{4} (when to use vs avoid), tier` + `window.MALPOP_JP_RIZZ_PACKS = []` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 繁體中文, Onvia Trading Inc. · onviatrading365@gmail.com |
| `assets/` | `malpop-logo.webp`, `malpop-mascot.webp`, `og-card.png` (1200×630 social card), `icon-192/512`, `icon-maskable-512`, `apple-touch-icon` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopjapanese`, `webDir: "."`) |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `japanese.malpop.com` |
| `qa/verify_site.py` | Self-contained Playwright QA (192 checks) + preview stitcher |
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

## Scaling (v1.2 packs)

- **Vocab**: push a pack object `{ packId, categories?, items[] }` to `window.MALPOP_JP_VOCAB_PACKS` (same item shape, ids `vc-<cat>-nn`) — counts, pills, search, gating and hero/tab numbers update automatically.
- **Vibe Slider**: push `{ packId, categories?, items[] }` to `window.MALPOP_JP_VIBE_PACKS` (3-level items) to scale to 100.
- **Rizz**: push `{ packId, groups?, items[] }` to `window.MALPOP_JP_RIZZ_PACKS` to scale to 60 / 100.

## QA

```bash
cd repos/malpop-japanese-web
python3 qa/verify_site.py                 # 192 checks + writes the stitched preview
python3 qa/verify_site.py --no-preview
python3 qa/verify_live.py                 # verifies the live site + writes the live screenshot
```

The local script starts a local HTTP server on an ephemeral port and drives headless Chromium
(Playwright) at **390×844** and **1280×800**:

- counts: 46+46 kana · 500 vocab (10×50; 50 SAMPLE / 450 PRO) · 50 vibe (10×5; 150 levels; 10/40) · 30 rizz (cute/smooth/drama × 10; 6/24) · 240 survival (120 + pack2 120; 36/204) · 180 patterns (60/60/60; 24/156) · 100 dialects (40/25/20/15; 20/80) · 60 anime vs real (12/48) · 4-language fields on every item
- SEO: canonical · OG/Twitter tags · `assets/og-card.png` served · live label `japanese.malpop.com · v1.2` · hero subtitle 92 / 500 / 50 / 30 / 240 / 180 / 100 / 60 · 8 tabs
- vocab UX: 12 pills, 500 cards (50/450), card fields, search JP/kana/romaji/EN, clear + empty state, bookmark + reload persistence, locked card → Pro sheet, Pro unlocks all 500
- vibe + rizz UX: segmented switch, 12 + 5 pills, 50 vibe cards (10/40) with slider/stop level switch (casual ↔ polite ↔ keigo), 30 rizz cards (6/24), group filter, bookmark, locked → Pro sheet, Pro unlocks all
- quest UX: fresh 0/3 → 3 listens + 1 bookmark + 1 quiz → 3/3 complete badge + localStorage + reload persistence
- loop UX: 🔁 3x toggles on/off on Pattern, Survival and Rizz cards
- patterns UX: 4 level pills, 180 cards (24 SAMPLE / 156 PRO), 2 examples × (Listen + Slow + 🔁 3x) per card, level filter, search JP / romaji / meaning / example JP / example EN, clear + empty state, locked card → Pro sheet, Pro toggle unlocks all 180
- survival UX: 8 pills, category filter 40 cards (6 SAMPLE), search in JP / romaji / EN / KO / ES / zh on core **and** pack2 items, empty state, bookmark star on core + pack2 → Saved filter → persists across reload
- dialects: 5 pills (All 100 · Osaka 40 · Kyoto 25 · Hakata 20 · Hokkaido 15), 100 cards (20/80), Hokkaido filter (15 cards, なまら), accordion switch
- anime: 60 cards (12/48), new an-60 present, 4-language notes
- language switcher: `en` → `ko` → `es` → `zh-TW` (html lang, hero, tabs, hero counts, patterns placeholder + card meaning/slot/example, survival card translation, search placeholder) + reload persistence + Korean / Spanish / Chinese searches on patterns and pack2 items
- Pro toggle (`MalPopJP._setPro(true)`) unlocks 240 + 180 + 100 + 60 PRO items; toggling back restores gating
- quiz: LV1 all-correct → 8/8 result + best score saved; wrong answer marks wrong, keeps score, highlights correct option
- zero `FREE` / `무료` / `gratis` / `免費` overclaiming text across 4 languages × 6 tabs (`tax-free` allowed) · zero replacement/tofu glyphs
- mobile + desktop: zero horizontal overflow on all 8 tabs + Rizz view, zero console errors, zero page errors, zero failed requests
- touch targets ≥ 44px (incl. pattern pills, search, Listen/Slow); desktop 2-col cards for survival & patterns, 8-col tabs, 10-col kana grid; mobile 4-col tabs (4×2); privacy page (4 languages)

Preview image: `downloads/malpop-japanese-v1-2-preview-2026-12-28.png` (desktop 1280 + mobile 390, 10 sections).
Live screenshot: `downloads/malpop-japanese-v1-2-live-2026-12-28.png`.

## Run locally

```bash
cd repos/malpop-japanese-web
python3 -m http.server 8787      # → http://localhost:8787/
```

## Content policy

- All Japanese lines, readings, romaji, translations and tips are original and written for MalPop (no textbook text, no anime quotes, no profanity). Rizz lines are tasteful, PG-rated compliments and playful openers only — each card carries a when-to-use / when-to-avoid tip.
- `SAMPLE` / `PRO` badges only — no "100% free" style claims. `FREE` / `무료` / `gratis` / `免費` never appear.
- TTS is the browser/device Web Speech API (`ja-JP`, rate 1.0 / 0.8). If missing, the app shows a short notice and keeps working — no audio files, no 404s.
- Dialect forms follow common Osaka-ben / Kyoto-ben / Hakata-ben / Dosanko-ben usage; regional and generational variation exists (noted in the cards).
