# MalPop Japanese v1.0 — web app (japanese.malpop.com)

Standalone, mobile-first Japanese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`japanese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.0 LIVE** — https://japanese.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

## What's inside (v1.0 MVP)

| Area | Content |
| --- | --- |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `zh-TW` 繁體中文 — switcher at top, persisted (`localStorage: malpop_jp_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Kana** | 46 basic Hiragana + 46 basic Katakana = **92** tap-to-hear tiles (5-col mobile / 10-col desktop), detail card with romaji, sample word + meaning, pronunciation tip (4 languages), `Listen` / `Slow 0.8x` / `Hear word` TTS, Hiragana · Katakana · All filter pills |
| 🧳 **Travel Survival (120)** | 6 categories × 20: Convenience Store · Ramen & Dining · Trains & Directions · Shopping & Tax-Free · Hotel & Check-in · Greeting & Emergency. Each card: Japanese (kanji/kana) + kana reading + romaji + UI translation + cultural/politeness tip + `Listen 1.0x` / `Slow 0.8x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge. Category pills (`All · 120`, 6 categories with counts, `⭐ Saved · n`), instant search across Japanese (katakana⇄hiragana-insensitive) · romaji · active UI language (accent-insensitive), pagination `Show more`, empty states |
| 🐙 **Dialects (60)** | Tokyo Standard vs **Osaka (Kansai) 30** · **Kyoto 15** · **Hakata (Fukuoka) 15** — accordion cards, Tokyo row + dialect row (jp / kana / romaji / TTS), meaning, `VIBE` note, region filter pills |
| 🎬 **Anime vs Real (40)** | Side-by-side 🎬 Anime line vs 🧑 Real-life line (jp / kana / romaji / TTS), meaning + politeness `NOTE`. 100% original fictional-style lines — no quotes from any series |
| 🎮 **5-Level Quiz** | LV1 Kana Basics → LV2 Convenience Store → LV3 Ramen & Dining → LV4 Kansai Dialect → LV5 Anime vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share (Web Share / clipboard), best score per level (`localStorage: malpop_jp_quiz_v1`) |
| Honest gating | `SAMPLE`: 24 survival (4 per category) · 15 dialects (5 per region) · 8 anime cards. Everything else shows a `👑 PRO` badge and blurs reading + tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Kana chart and all 5 quiz levels are open in v1.0 |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime (same as MalPop Korean), CTA says "Pro opens at Google Play launch" — no payment in the web preview. QA link "QA preview: unlock everything on this device" (also `window.MalPopJP._setPro(true)`) |
| Extras | 🔥 streak badge, Romaji on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, desktop ≥ 900px layout (2-column card grid, 5-column tabs, 10-column kana grid), 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — web-preview bar, brand header, language switch, hero, romaji toggle, 5 tabs, 5 panels, footer, Pro sheet, toast |
| `styles.css` | All styling — design tokens (light + dark), components, responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages), data merge, TTS, tabs, kana/survival/dialects/anime renderers, quiz engine, bookmarks, Pro gating, events, `window.MalPopJP` QA hook |
| `data-kana.js` | `window.MALPOP_JP_KANA = { hiragana:[46], katakana:[46] }` — `id, script, kana, romaji, word, wordRomaji, meaning{en,ko,es,zh}, tip{en,ko,es,zh}` |
| `data-survival.js` | `window.MALPOP_JP_SURVIVAL = { version, packId:'core-120', counts, categories[6], items[120] }` — item: `id, cat, packId, jp, kana, romaji, t{en,ko,es,zh}, tip{en,ko,es,zh}, tier(sample|pro)` |
| `data-dialects.js` | `window.MALPOP_JP_DIALECTS = { counts, regions[3], items[60] }` — `id, region(osaka|kyoto|hakata), scene{}, tokyo{jp,kana,romaji}, dialect{jp,kana,romaji}, meaning{}, note{}, tier` |
| `data-anime.js` | `window.MALPOP_JP_ANIME = { counts, items[40] }` — `id, scene{}, anime{}, real{}, meaning{}, note{}, tier` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 繁體中文, Onvia Trading Inc. · onviatrading365@gmail.com |
| `assets/` | `malpop-logo.webp` (brand icon), `malpop-mascot.webp` (3D Malpopi mascot), `icon-192/512`, `icon-maskable-512`, `apple-touch-icon` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopjapanese`, `webDir: "."`) |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `japanese.malpop.com` (live · Gabia DNS CNAME `japanese` → `yguyakorea-netizen.github.io.`) |
| `qa/verify_site.py` | Self-contained Playwright QA (77 checks) + preview stitcher |

## Scaling Travel Survival from 120 → 800+ phrases (no UI refactor)

`data-survival.js` is a **pack**. To add phrases, append another pack object to
`window.MALPOP_JP_SURVIVAL_PACKS` (array) — either through a new `data-survival-pack2.js`
loaded after `data-survival.js`, or by regenerating `data-survival.js` with more items.

```js
// data-survival-pack2.js (loaded right after data-survival.js)
window.MALPOP_JP_SURVIVAL_PACKS = window.MALPOP_JP_SURVIVAL_PACKS || [];
window.MALPOP_JP_SURVIVAL_PACKS.push({
  packId: 'extra-200',
  categories: [{ id: 'pharmacy', icon: '💊', tint: 'mint', name: {en:'Pharmacy', ko:'약국', es:'Farmacia', zh:'藥局'}, desc: {en:'…', ko:'…', es:'…', zh:'…'} }],
  items: [{ id: 'sv-pharmacy-01', cat: 'pharmacy', packId: 'extra-200', jp: '…', kana: '…', romaji: '…',
            t: {en:'…', ko:'…', es:'…', zh:'…'}, tip: {en:'…', ko:'…', es:'…', zh:'…'}, tier: 'pro' }]
});
```

`app.js` merges every pack (`categories` by id, `items` concatenated), computes every pill count,
`All · n`, `SAMPLE … · PRO …` hint and pagination from the merged list — so 140, 800 or 1,000
phrases render with the same UI, same search, same bookmarks. Existing category ids
(`conv`, `dining`, `train`, `shop`, `hotel`, `emg`) add items to the existing tabs; new ids add
new pills automatically. Keep `tier:'sample'` on the first few per category for the preview.

## QA

```bash
cd repos/malpop-japanese-web
python3 qa/verify_site.py          # 77 checks + writes the stitched preview
python3 qa/verify_site.py --no-preview
```

The script starts a local HTTP server on an ephemeral port and drives headless Chromium
(Playwright) at **390×844** and **1280×800**:

- counts: 46+46 kana · 120 survival (6×20; 24 SAMPLE / 96 PRO) · 60 dialects (30/15/15; 15/45) · 40 anime vs real (8/32) · 4-language fields on every item
- mobile + desktop: zero horizontal overflow on all 5 tabs, zero console errors, zero page errors, zero failed requests
- survival UX: 8 pills, search in JP / romaji / EN / KO / ES (diacritics ignored), empty state, bookmark star → Saved filter → persists across reload, Listen 1.0x / Slow 0.8x, lock rows
- language switcher: `en` → `ko` → `es` → `zh-TW` (html lang, hero, tab labels, card translations, placeholder) + reload persistence
- Pro toggle (`MalPopJP._setPro(true)`) unlocks all 96 + 45 + 32 PRO items; toggling back restores gating
- quiz: LV1 all-correct → 8/8 result + best score saved; wrong answer marks wrong, keeps score, highlights correct option
- zero `FREE` / `무료` / `gratis` / `免費` overclaiming text across 4 languages × 5 tabs (`tax-free` allowed)
- touch targets ≥ 44px; desktop 2-col cards, 10-col kana grid; privacy page (4 languages)

Preview image: `downloads/malpop-japanese-v1-preview-2026-12-28.png` (desktop 1280 + mobile 390, 6 sections).

## Run locally

```bash
cd repos/malpop-japanese-web
python3 -m http.server 8787      # → http://localhost:8787/
```

## Capacitor / Android (when ready)

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

`capacitor.config.json` already points `webDir` at the repo root (`com.onvia.malpopjapanese`,
`MalPop Japanese`). No Play Console upload was done in this task.

## Content policy

- All Japanese lines, readings, romaji, translations and tips are original and written for MalPop (no textbook text, no anime quotes, no profanity).
- `SAMPLE` / `PRO` badges only — no "100% free" style claims. `FREE` / `무료` / `gratis` / `免費` never appear.
- TTS is the browser/device Web Speech API (`ja-JP`, rate 1.0 / 0.8). If missing, the app shows a short notice and keeps working — no audio files, no 404s.
- Dialect forms follow common Osaka-ben / Kyoto-ben / Hakata-ben usage; regional and generational variation exists (noted in the cards).
