# MalPop Japanese v1.5 — web app (jp.malpop.com)

> Status: **v1.5 LIVE** — https://jp.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-japanese-web

A mobile-first, zero-build Japanese learning web app (pure HTML/CSS/vanilla JS, no CDN, no external requests) for **English · 한국어 · 繁體中文 · Español · Tiếng Việt · ไทย · Français · Deutsch · Bahasa Indonesia · Português** learners (10 UI languages; card meanings fall back to English when a translation is not available). Warm cream MalPop theme only (`color-scheme: light only`), `notranslate` protected Japanese, and a `← MalPop` link back to https://malpop.com/.

## What's inside (v1.5)

| Tab | Data | Count |
| --- | --- | --- |
| 🔤 Kana | `data-kana.js` | 92 (46 hiragana + 46 katakana) |
| 📚 Vocab | `data-vocab.js` + pack2 + pack3 + **pack4 · pack5 · pack6** | **3,000** (10 categories × 300; 30 SAMPLE per pack → 300 SAMPLE / 2,700 PRO) |
| 🌡️ Vibe + Rizz + **🌡️ Vibe Lab Quiz** | `data-vibe.js` · `data-rizz.js` | 50 trios · 30 rizz lines · 3-way temperature quiz built on all 50 |
| 🧩 Patterns | `data-patterns.js` + pack3 + pack4 + **pack5** | **1,000** (Beginner 334 · Travel & Daily 333 · Polite & Natural 333; 60 SAMPLE / 940 PRO) |
| 🧳 Survival | `data-survival.js` + pack2 + pack3 + pack4 | 600 (84 SAMPLE / 516 PRO) |
| 🐙 Dialects | `data-dialects.js` | 260 (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku) |
| 🎬 Anime vs Real | `data-anime.js` | 100 |
| 🗾 Places | **`data-places-30.js`** | **30** across 11 regions (Tokyo 5 · Kyoto 3 · Osaka 4 · Fukuoka 2 · Hokkaido 2 · Okinawa 2 · Day Trips 4 · Hokuriku 2 · Chubu 2 · Chugoku & Setouchi 2 · Kyushu 2) — 5 SAMPLE / 25 PRO |
| 🍜 J-Food | **`data-jfood-30.js`** | **30** dishes across 8 categories (noodle 5 · rice 6 · grill 4 · izakaya 4 · fry 3 · street 2 · hotpot 4 · sweet 2) — 4 SAMPLE / 26 PRO |
| 🎮 Quiz · 5 LV | kana · survival · dialects · anime · dining | 5 levels × 8 questions |
| 🔁 Review | `localStorage: malpop_jp_srs_v1` | **Review Notebook (SRS)** — 1 · 3 · 7 · 14 · 30-day boxes |

- **🔁 Review Notebook (SRS 1·3·7·14·30)** — wrong quiz answers, wrong Vibe Lab Quiz answers and any card you mark with 🔁 are saved automatically. "Today · N to review" badge on the tab, due/upcoming/all filters, 4-option review quiz: a correct answer promotes the box (1 → 3 → 7 → 14 → 30 days), a miss resets to 1 day. Free plan: 10 reviews a day; Pro: unlimited.
- **🌡️ Vibe Lab Quiz** — 3rd segment of the Vibe tab. Scene + sentence → pick **Casual / Polite / Keigo**, or scene + temperature → pick the matching sentence; explanation (`note`), 🔊 1.0x / 🐢 0.8x listening, auto SRS save on a miss.
- **🔍 Global instant search** — one index over every tab: **5,100 items** (3,000 vocab + 600 survival + 1,000 patterns + 260 dialects + 100 anime + 50 vibe + 30 rizz + 30 places + 30 J-Food), 4-language + kana + romaji haystack, tap to jump to the card.
- **Preserved v1.3/1.4 features** — Daily 3-Min Quest, 3x loop (1.0x → 0.8x → 1.0x), Slow 0.8x, QA preview unlock, bookmarks ⭐, privacy.html (10 languages), `notranslate` metas, `color-scheme: light only`, `← MalPop` link, zero third-party brands and zero fake "FREE" wording.
- **🚨 Emergency & travel phone bar (Survival tab top)** — official Japan numbers as one-tap `tel:` cards: Police `110` · Fire/Ambulance `119` · JNTO Japan Visitor Hotline `050-3816-2787` (24h · EN·ZH·KO·JA; from abroad `+81-50-3816-2787`) · Police Lost & Found (Tokyo) `0570-550-142` · Police consultation for foreign nationals (Tokyo) `03-3503-8484`.
- **📱 9:16 travel emergency lock-screen wallpaper** — client-side `<canvas>` (no server): 1080×1920 PNG, cream `#FBF5EA` + orange `#FF5E1A`, top 28% kept clear for the lock-screen clock, official emergency numbers, tick-box Japanese phrases (no peanuts / no pork / seafood allergy / not spicy / vegetarian), optional hotel address with 「ここへお願いします」, Mochipop watermark + `Share with your travel buddy · jp.malpop.com`. Save button downloads `malpop-japan-emergency-wallpaper.png`; Share button uses `navigator.share` file share and falls back to PNG save.
- **Mascot** — Mochipop (모찌팝), the 3D hand-flag Japanese mascot, everywhere: favicon-64, apple-touch-icon, PWA icons, maskable icon, OG card (1200×630) and the hero image.

## Files

| File | Role |
| --- | --- |
| `index.html` · `app.js` · `styles.css` | App shell (11 tabs), logic, cream theme |
| `data-kana.js` · `data-survival*.js` · `data-patterns*.js` · `data-dialects.js` · `data-anime.js` · `data-vocab*.js` · `data-vibe.js` · `data-rizz.js` · `data-places-30.js` · `data-jfood-30.js` | Content (window globals, no build step) |
| `assets/` | Mascot, logo, favicon, PWA icons, OG card |
| `privacy.html` · `sitemap.xml` · `robots.txt` · `CNAME` | Privacy (10 langs), SEO, domain `jp.malpop.com` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest · Capacitor 6 Android-ready config · version 1.5.0 |
| `qa/verify_site.py` · `qa/verify_live.py` · `qa/verify_10langs.py` | Playwright QA (local / live · 10-language + emergency bar + wallpaper) |

## QA (v1.5)

```bash
python3 qa/verify_site.py                 # local: 1280×900 + 390×844, dark-scheme, ko UI, SRS + Vibe quiz flows
python3 qa/verify_live.py --url https://jp.malpop.com/   # live: HTTP 200, "built", counts, flows, proof screenshot
python3 qa/verify_10langs.py --target local   # 10-language coverage, emergency tel: bar, 9:16 wallpaper canvas
python3 qa/verify_10langs.py --target live    # same against https://jp.malpop.com/ + live proof screenshot
```

- Data counts: kana 92 · **vocab 3,000 (300 SAMPLE / 2,700 PRO, 10 × 300)** · vibe 50 (10/40) · rizz 30 (6/24) · survival 600 (84/516) · **patterns 1,000 (60/940, 334/333/333)** · dialects 260 (40/220) · anime 100 (20/80) · **places 30 (5/25, 11 regions)** · **J-Food 30 (4/26, 8 categories)** · **global search 5,100** · 11 tabs · duplicates 0.
- SEO: canonical `https://jp.malpop.com/` · OG/Twitter tags with v1.5 counts · live label `jp.malpop.com · v1.5` · 11 tabs.
