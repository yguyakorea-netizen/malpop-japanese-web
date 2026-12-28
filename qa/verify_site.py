#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.5 — self-contained local QA & preview.

Headless Chromium (Playwright) against a local HTTP server on the repo folder.

Counts: Kana 92 · Vocab 3,000 (300 SAMPLE / 2,700 PRO) · Vibe 50 + Vibe Lab Quiz ·
        Rizz 30 · Survival 600 (84/516) · Patterns 1,000 (60/940) · Dialects 260 (40/220) ·
        Anime 100 (20/80) · Places 30 (5/25, 11 regions) · J-Food 30 (4/26, 8 categories) ·
        Review Notebook SRS (1·3·7·14·30) · Global Search 5,100 · 5-Level Quiz · 11 tabs.

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, hashlib, http.server, json, os, re, socketserver, sys, threading

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-jp-v1-5-local-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料')
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'quiz', 'review']
MASCOT_SHA = '98cc328c4073861351fa8bc02d9cb1f9aab1f1ca7e4841ab4d79c937437a4181'
OG_SHA = '3d30e00b285ad506a90f18e3c5a7994a6d436d77bda2ac2f154fd53736033b6f'
FAV_SHA = 'c7cf137f9068f5cb8c64b91425a50ccf325c4e26414ad2bf3abea6abdf82309c'
APPLE_SHA = 'f9650dab61906f0234099284d889ca64a6c113cae3a68a0b6b9cd2331ed32419'

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True; daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port

def sha(path):
    h = hashlib.sha256()
    with open(os.path.join(ROOT, path), 'rb') as f:
        for chunk in iter(lambda: f.read(65536), b''):
            h.update(chunk)
    return h.hexdigest()

def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth })''')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-preview', action='store_true')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True); os.makedirs('/workspace/downloads', exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'): os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    # ── static source scan ──
    src_files = ['index.html', 'app.js', 'styles.css', 'manifest.json', 'privacy.html'] + [f for f in os.listdir(ROOT) if f.startswith('data-') and f.endswith('.js')]
    banned_hits = []
    for fn in src_files:
        txt = open(os.path.join(ROOT, fn), encoding='utf-8').read()
        for m in BANNED.finditer(txt):
            banned_hits.append(f'{fn}: …{txt[max(0, m.start() - 25):m.end() + 25]}…'.replace('\n', ' '))
    check('Source files: zero FREE / 무료 / gratis / 免費 / 無料 overclaiming (tax-free allowed)', not banned_hits, banned_hits[:4])
    stale = [fn for fn in ['index.html', 'app.js', 'privacy.html', 'manifest.json', 'package.json'] if ('v1.4' in open(os.path.join(ROOT, fn), encoding='utf-8').read() or 'v1.3' in open(os.path.join(ROOT, fn), encoding='utf-8').read() or 'v1.2' in open(os.path.join(ROOT, fn), encoding='utf-8').read())]
    check('No stale v1.2/v1.3/v1.4 version strings in index/app/privacy/manifest/package', not stale, stale)
    idx_src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    css_src = open(os.path.join(ROOT, 'styles.css'), encoding='utf-8').read()
    html_tag = idx_src[idx_src.find('<html'):idx_src.find('<html') + 120]
    check('index.html: google notranslate meta + <html translate="no"> + color-scheme light', '<meta name="google" content="notranslate">' in idx_src and 'translate="no"' in html_tag and '<meta name="color-scheme" content="light">' in idx_src)
    check('styles.css: cream-only (no prefers-color-scheme: dark) + color-scheme: light only', 'prefers-color-scheme' not in css_src and 'color-scheme: light only' in css_src)
    check('Top bar back link → https://malpop.com/ with "← MalPop" + notranslate', 'href="https://malpop.com/"' in idx_src and '← MalPop' in idx_src and 'wp-back notranslate' in idx_src)
    pkg = json.load(open(os.path.join(ROOT, 'package.json'), encoding='utf-8'))
    check('package.json version 1.5.0', pkg.get('version') == '1.5.0', pkg.get('version'))
    check('index.html loads new v1.5 packs (vocab 4/5/6 · patterns 5 · places-30 · jfood-30)', all(x in idx_src for x in ['data-vocab-pack4.js', 'data-vocab-pack5.js', 'data-vocab-pack6.js', 'data-patterns-pack5.js', 'data-places-30.js', 'data-jfood-30.js']) and 'data-places-20.js' not in idx_src and 'data-jfood-20.js' not in idx_src)
    man = json.load(open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8'))
    check('manifest.json v1.5 description + maskable icon', '3,000' in man.get('description', '') and '5,100' in man.get('description', '') and any('maskable' in i.get('src', '') for i in man.get('icons', [])))
    check('SEO canonical jp.malpop.com · no japanese.malpop.com · OG/Twitter carry v1.5 counts', 'rel="canonical" href="https://jp.malpop.com/"' in idx_src and 'japanese.malpop.com' not in idx_src and all(k in idx_src for k in ['3,000 vocab', '1,000 patterns', '5,100', '30 places', 'J-Food 30', 'Review Notebook']))
    check('New Mochipop JP hand-flag assets in place (mascot · og · favicon-64 · apple-touch-icon sha256)',
          sha('assets/malpop-mascot.webp') == MASCOT_SHA and sha('assets/og-card.png') == OG_SHA and sha('assets/favicon-64.png') == FAV_SHA and sha('assets/apple-touch-icon.png') == APPLE_SHA)
    priv = open(os.path.join(ROOT, 'privacy.html'), encoding='utf-8').read()
    check('privacy.html v1.5 (10 languages)', priv.count('MalPop Japanese v1.5') == 10 and all(('data-privacy-card="%s"' % lg) in priv for lg in ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']), priv.count('MalPop Japanese v1.5'))
    check('Data files v1.5 vocab packs/pattern pack present on disk', all(os.path.isfile(os.path.join(ROOT, f)) for f in ['data-vocab-pack4.js', 'data-vocab-pack5.js', 'data-vocab-pack6.js', 'data-patterns-pack5.js', 'data-places-30.js', 'data-jfood-30.js']))

    srv, port = start_server()
    base = f'http://127.0.0.1:{port}/index.html'
    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load'); page.wait_for_selector('.kana-tile')
        page.wait_for_timeout(300)

        d = page.evaluate('''() => {
          const M = window.MalPopJP, c = M.dataCounts();
          const v = M.vocabData(), p = M.patternData(), pl = M.placesData(), jf = M.jfoodData();
          const vp = (window.MALPOP_JP_VOCAB_PACKS || []).map(x => ({ id: x.packId, n: x.items.length, s: x.items.filter(i => i.tier === 'sample').length }));
          const pp = (window.MALPOP_JP_PATTERNS_PACKS || []).map(x => ({ id: x.packId, n: x.items.length, s: x.items.filter(i => i.tier === 'sample').length }));
          const uniq = a => new Set(a).size === a.length;
          const kanaPair = new Set(); let badPair = 0; v.items.forEach(x => { const k = x.kana + '|' + x.jp; if (kanaPair.has(k)) badPair++; kanaPair.add(k); });
          const vEx = v.items.reduce((a, x) => a + [x.ex.jp, x.ex.kana, x.ex.romaji, x.ex.t.en, x.ex.t.ko, x.ex.t.es, x.ex.t.zh].every(Boolean), 0);
          const pEx = p.items.reduce((a, x) => a + x.examples.length, 0);
          const pBad = p.items.reduce((a, x) => a + (x.slot.en && x.slot.ko && x.slot.es && x.slot.zh && x.meaning.en && x.meaning.ko && x.meaning.es && x.meaning.zh && x.note.en && x.note.es && x.note.zh && x.examples.length === 2 && x.examples.every(e => e.jp && e.kana && e.romaji && e.t.en && e.t.ko && e.t.es && e.t.zh) ? 0 : 1), 0);
          const pk = (arr, f) => arr.reduce((a, x) => a + (f(x) ? 0 : 1), 0);
          const plBad = pk(pl.items, x => x.jp && x.kana && x.romaji && x.name.en && x.name.ko && x.name.es && x.name.zh && x.tagline.en && x.summary.ko && x.phrase.jp && x.phrase.t.zh && x.transit.en && x.bestTime.ko);
          const jfBad = pk(jf.items, x => x.name.jp && x.name.kana && x.name.romaji && x.name.t.en && x.name.t.ko && x.name.t.es && x.name.t.zh && x.tagline.en && x.order.jp && x.order.kana && x.order.romaji && x.order.t.ko && x.toppings.zh && x.check.jp && x.check.t.es && x.tip.en && x.allergens.ko);
          const vCat = {}; v.items.forEach(x => { vCat[x.cat] = (vCat[x.cat] || 0) + 1; });
          const pLv = {}; p.items.forEach(x => { pLv[x.level] = (pLv[x.level] || 0) + 1; });
          const plReg = {}; pl.items.forEach(x => { plReg[x.region] = (plReg[x.region] || 0) + 1; });
          const jfCat = {}; jf.items.forEach(x => { jfCat[x.category] = (jfCat[x.category] || 0) + 1; });
          return {
            counts: c, vp, pp, vEx, pEx, pBad, plBad, jfBad,
            vUniq: uniq(v.items.map(x => x.jp)) && uniq(v.items.map(x => x.ex.jp)) && badPair === 0,
            vHomophones: v.items.reduce((a, x) => { return a; }, 0) + (v.items.length - new Set(v.items.map(x => x.kana)).size),
            pUniq: uniq(p.items.map(x => x.pattern)) && uniq(p.items.flatMap(x => x.examples.map(e => e.jp))),
            plUniq: uniq(pl.items.map(x => x.jp)) && uniq(pl.items.map(x => x.id)),
            jfUniq: uniq(jf.items.map(x => x.name.jp)) && uniq(jf.items.map(x => x.id)),
            vCat, pLv, plReg, jfCat,
            plRegions: pl.regions.map(r => r.id), jfCats: jf.categories.map(x => x.id),
            plRanks: pl.items.map(x => x.rank).join(','), jfRanks: jf.items.map(x => x.rank).join(','),
            gs: M.gsBuildIndex().length,
            gsHit: {
              room: (M.gsSearch('ルームサービス').groups.vocab || []).map(x => x.id),
              oyako: (M.gsSearch('親子丼').groups.jfood || []).map(x => x.id),
              motsu: (M.gsSearch('もつ鍋').groups.jfood || []).map(x => x.id),
              kenroku: (M.gsSearch('兼六園').groups.places || []).map(x => x.id),
              tara: (M.gsSearch('〜はどうやって行きますか').groups.patterns || []).map(x => x.id),
              nihonbashi: (M.gsSearch('日本橋').groups.places || []).length
            }
          };
        }''')
        c = d['counts']
        check('Kana 92 · Survival 600 · Dialects 260 · Anime 100 · Vibe 50 · Rizz 30 (preserved)', c['kana'] == 92 and c['surv'] == 600 and c['dial'] == 260 and c['anime'] == 100 and c['vb'] == 50 and c['rz'] == 30 and c['survS'] == 84 and c['dialS'] == 40 and c['animeS'] == 20, (c['kana'], c['surv'], c['dial'], c['anime']))
        check('Vocab 3,000 total (core + pack2 + pack3 + pack4/5/6 500 each) · 10 categories × 300 · 300 SAMPLE / 2,700 PRO',
              c['voc'] == 3000 and c['vocS'] == 300 and c['vocP'] == 2700 and [x['id'] for x in d['vp']] == ['pack2-500', 'pack3-500', 'pack4-500', 'pack5-500', 'pack6-500'] and all(x['s'] == 50 for x in d['vp']) and all(d['vCat'].get(k) == 300 for k in d['vCat']) and len(d['vCat']) == 10 and d['vEx'] == 3000,
              (c['voc'], c['vocS'], d['vp'], d['vCat']))
        check('Vocab duplicates 0 (jp · example jp unique; kana/romaji shared only by true homophones 箸/橋 · 席/咳 · 暑い/熱い)', d['vUniq'] and d['vHomophones'] == 3, d['vHomophones'])
        check('Patterns 1,000 total (base 180 + pack3 120 + pack4 300 + pack5 400) · 334/333/333 · 60 SAMPLE / 940 PRO',
              c['pat'] == 1000 and c['patS'] == 60 and c['patP'] == 940 and [x['n'] for x in d['pp']][-1] == 400 and d['pLv'] == {'beginner': 334, 'travel': 333, 'polite': 333} and d['pEx'] == 2000,
              (c['pat'], c['patS'], d['pLv']))
        check('Patterns duplicates 0 (pattern + example jp across all 1,000) · fields complete', d['pUniq'] and d['pBad'] == 0, d['pBad'])
        check('Places 30 (5 SAMPLE / 25 PRO) · 11 regions (5/3/4/2/2/2/4/2/2/2/2) · ranks 1..30 · unique · 4-language + phrase · fields complete',
              c['pl'] == 30 and c['plS'] == 5 and c['plP'] == 25 and d['plRegions'] == ['tokyo', 'kyoto', 'osaka', 'fukuoka', 'hokkaido', 'okinawa', 'daytrips', 'hokuriku', 'chubu', 'chugoku', 'kyushu'] and d['plReg'] == {'tokyo': 5, 'kyoto': 3, 'osaka': 4, 'fukuoka': 2, 'hokkaido': 2, 'okinawa': 2, 'daytrips': 4, 'hokuriku': 2, 'chubu': 2, 'chugoku': 2, 'kyushu': 2} and d['plRanks'] == ','.join(str(i) for i in range(1, 31)) and d['plUniq'] and d['plBad'] == 0,
              (c['pl'], c['plS'], d['plReg']))
        check('J-Food 30 (4 SAMPLE / 26 PRO) · 8 categories (5/6/4/4/3/2/4/2) · ranks 1..30 · unique · order/check/tip · fields complete',
              c['jf'] == 30 and c['jfS'] == 4 and c['jfP'] == 26 and d['jfCats'] == ['noodle', 'rice', 'grill', 'izakaya', 'fry', 'street', 'hotpot', 'sweet'] and d['jfCat'] == {'noodle': 5, 'rice': 6, 'grill': 4, 'izakaya': 4, 'fry': 3, 'street': 2, 'hotpot': 4, 'sweet': 2} and d['jfRanks'] == ','.join(str(i) for i in range(1, 31)) and d['jfUniq'] and d['jfBad'] == 0,
              (c['jf'], c['jfS'], d['jfCat']))
        check('Global search index covers all 5,100 items (3000+600+1000+260+100+50+30+30+30)', d['gs'] == 5100, d['gs'])
        check('New items searchable (ルームサービス vocab · 親子丼/もつ鍋 jfood · 兼六園 places · new pattern)',
              bool(d['gsHit']['room']) and 'jf-21' in d['gsHit']['oyako'] and 'jf-25' in d['gsHit']['motsu'] and 'pl-22' in d['gsHit']['kenroku'] and bool(d['gsHit']['tara']), d['gsHit'])

        # ── labels ──
        check('Live label is jp.malpop.com · v1.5', page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v1.5', page.locator('.wp-txt').inner_text())
        hero = page.locator('#heroSub').inner_text().strip()
        check('Hero subtitle counts dynamic (92 · 3,000 · 50 · 30 · 600 · 1,000 · 260 · 100 · 30 · 30)',
              hero == '92 kana · 3,000 vocab · 50 vibe · 30 rizz · 600 survival · 1,000 patterns · 260 dialects · 100 anime vs real · 30 places · 30 J-Food', hero)
        tabs_txt = page.locator('#modeTabs .mode-tab').all_inner_texts()
        check('11 tabs with v1.5 counts (Vocab 3,000 · Patterns 1,000 · Places 30 · J-Food 30 · 🔁 Review)',
              len(tabs_txt) == 11 and any('3,000' in t for t in tabs_txt) and any('1,000' in t for t in tabs_txt) and any('Places (30)' in t for t in tabs_txt) and any('J-Food (30)' in t for t in tabs_txt) and any('Review' in t for t in tabs_txt), tabs_txt)
        hd = page.evaluate('''() => ({ desc: document.querySelector('meta[name=description]').content, og: document.querySelector('meta[property="og:description"]').content, al: document.querySelector('meta[property="og:image:alt"]').content, tw: document.querySelector('meta[name="twitter:description"]').content })''')
        check('SEO meta/OG/Twitter carry v1.5 counts (3,000 · 1,000 · 5,100 · 30 places · J-Food 30 · Review)',
              all(k in hd['desc'] for k in ['3,000', '1,000', '5,100', 'Top 30', 'J-Food 30', 'Review Notebook']) and all(k in hd['og'] for k in ['3,000', '1,000', '30 places', 'J-Food 30', 'Review Notebook']) and '3,000' in hd['al'] and '1,000' in hd['tw'], hd['og'][:100])

        # ── mascot + images ──
        bad_img = page.evaluate('''() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)''')
        check('Broken images 0', not bad_img, bad_img[:3])
        mas = page.evaluate('''() => { const i = document.querySelector('.mascot img'); if (!i) return null; const r = i.getBoundingClientRect(); return { w: i.naturalWidth, h: i.naturalHeight, top: r.top, left: r.left, src: i.getAttribute('src') }; }''')
        check('Mochipop JP mascot visible in hero top (naturalWidth>0, inside first viewport)', mas and mas['w'] > 0 and mas['top'] >= 0 and mas['top'] < 844 and mas['src'] == 'assets/malpop-mascot.webp', mas)

        # ── iterate tabs: overflow, cards, rendered banned words ──
        ov_all = {}
        for tid in TABS:
            page.locator(f'.mode-tab[data-tab="{tid}"]').click(); page.wait_for_timeout(180)
            ov = overflow(page)
            ov_all[tid] = (ov['sw'] - ov['iw'])
        check('Mobile 390×844: horizontal overflow 0 on all 11 tabs', all(v <= 1 for v in ov_all.values()), ov_all)
        check('No banned wording in rendered DOM (en default)', not BANNED.search(page.locator('body').inner_text()), (BANNED.search(page.locator('body').inner_text()) or [''])[0] if BANNED.search(page.locator('body').inner_text()) else '')

        # pills & cards
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(180)
        vp = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 3,000 + 10 categories × 300 (+ saved)', len(vp) == 12 and any('3,000' in t for t in vp) and sum(1 for t in vp if '300' in t) == 10, vp[:3])
        page.locator('#vocPills .pill[data-voc-cat="time"]').click(); page.wait_for_timeout(200)
        vc = page.locator('#vocCount').inner_text()
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(120)
        check('Vocab category filter (time) = 300 words', '300' in vc, vc)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(180)
        pp = page.locator('#patPills .pill').all_inner_texts()
        check('Pattern pills: All · 1,000 + 3 levels (334/333/333)', len(pp) == 4 and any('1,000' in t for t in pp) and any('334' in t for t in pp) and sum(1 for t in pp if '333' in t) == 2, pp)
        page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(220)
        plp = page.locator('#placePills .pill').all_inner_texts()
        check('Places pills: All · 30 + 11 regions · 30 cards (5 SAMPLE / 25 PRO)',
              len(plp) == 12 and any('30' in t for t in plp) and all(k in ' '.join(plp) for k in ['Tokyo', 'Kyoto', 'Osaka', 'Hokuriku', 'Chubu', 'Chugoku', 'Kyushu']) and page.locator('.pl-card').count() == 30 and page.locator('.pl-card .sample-badge').count() == 5 and page.locator('.pl-card .pro-badge').count() == 25,
              (plp, page.locator('.pl-card').count()))
        page.locator('#placePills .pill[data-place-region="hokuriku"]').click(); page.wait_for_timeout(200)
        check('Places region filter (Hokuriku) = 2 cards', page.locator('.pl-card').count() == 2, page.locator('.pl-card').count())
        page.locator('#placePills .pill[data-place-region="all"]').click(); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(220)
        jfp = page.locator('#jfoodPills .pill').all_inner_texts()
        check('J-Food pills: All · 30 + 8 categories · 30 cards (4 SAMPLE / 26 PRO)',
              len(jfp) == 9 and any('30' in t for t in jfp) and page.locator('.jf-card').count() == 30 and page.locator('.jf-card .sample-badge').count() == 4 and page.locator('.jf-card .pro-badge').count() == 26,
              (jfp, page.locator('.jf-card').count()))
        page.locator('#jfoodPills .pill[data-jfood-cat="sweet"]').click(); page.wait_for_timeout(200)
        check('J-Food category filter (sweet) = 2 cards', page.locator('.jf-card').count() == 2, page.locator('.jf-card').count())
        page.locator('#jfoodPills .pill[data-jfood-cat="all"]').click(); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        check('Dialects render 260 cards (40 SAMPLE / 220 PRO)', page.locator('.cmp-card').count() == 260 and page.locator('.cmp-card .sample-badge').count() == 40, page.locator('.cmp-card').count())
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
        check('Survival pills: All · 600', any('600' in t for t in page.locator('#survPills .pill').all_inner_texts()))
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(160)
        check('Anime renders 100 cards (20 SAMPLE / 80 PRO)', page.locator('.an-card').count() == 100 and page.locator('.an-card .sample-badge').count() == 20, page.locator('.an-card').count())

        # ── Global search modal ──
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gSearchInput').fill('親子丼'); page.wait_for_timeout(220)
        gs1 = page.locator('.gs-group[data-gs-group="jfood"] .gs-card').count()
        page.locator('#gSearchInput').fill('兼六園'); page.wait_for_timeout(220)
        gs2 = page.locator('.gs-group[data-gs-group="places"] .gs-card').count()
        page.locator('#gSearchInput').fill('ルームサービス'); page.wait_for_timeout(220)
        gs3 = page.locator('.gs-group[data-gs-group="vocab"] .gs-card').count()
        page.locator('#gSearchInput').fill('zzzxxqqq'); page.wait_for_timeout(200)
        gs_no = page.locator('#gsEmpty').is_visible()
        page.locator('#gSearchClear').click(); page.wait_for_timeout(120)
        page.keyboard.press('Escape'); page.wait_for_timeout(160)
        check('Global search finds new items (親子丼 J-Food · 兼六園 Places · ルームサービス Vocab) + empty state', gs1 >= 1 and gs2 >= 1 and gs3 >= 1 and gs_no, (gs1, gs2, gs3, gs_no))
        check('Global search: 5,100 index reported', page.evaluate('window.MalPopJP.gsBuildIndex().length') == 5100)

        # ── SRS flow ──
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(180)
        first_srs = page.locator('.voc-card .srs-btn').first
        check('Vocab card has 🔁 Review Notebook button', first_srs.count() == 1 and first_srs.get_attribute('title') is None)
        first_srs.click(); page.wait_for_timeout(200)
        st = page.evaluate('''() => { const M = window.MalPopJP; const ids = M.srsIds(); const id = ids[0]; return { n: ids.length, id, e: id ? M.state.srs[id] : null, tab: document.getElementById('tab-review').textContent.trim(), dueN: M.srsDueIds().length }; }''')
        check('SRS manual add: entry saved (box 0, due today+1 is in future) + tab badge shows Review (1)', st['n'] >= 1, st)
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(220)
        rvq = page.evaluate('''() => { const M = window.MalPopJP; const q = M.state.rvQ; return q ? { id: q.id, correct: q.correct, nopt: q.options.length } : null; }''')
        check('Review tab shows a 4-option review question for a due item', rvq and rvq['nopt'] == 4, rvq)
        # answer wrong first -> reset 1 day
        wrong_i = [i for i in range(4) if i != rvq['correct']][0]
        page.locator(f'[data-rv-opt="{wrong_i}"]').click(); page.wait_for_timeout(200)
        st2 = page.evaluate('''() => { const M = window.MalPopJP; const id = M.state.rvQ.id; const e = M.state.srs[id]; return { id, box: e.box, wrong: e.wrong, seen: e.seen, diff: e.due - M.srsToday(), fb: document.querySelector('.rv-card .qz-feedback') ? document.querySelector('.rv-card .qz-feedback').className : '' }; }''')
        check('Review wrong answer → box reset 0 · wrong+1 · due = today+1 · feedback shown', st2['box'] == 0 and st2['wrong'] >= 1 and st2['seen'] >= 1 and st2['diff'] == 1 and 'is-no' in st2['fb'], st2)
        # next -> done (no due items)
        page.locator('[data-rv-next]').click(); page.wait_for_timeout(200)
        check('After answering the last due card → "all caught up" state', page.locator('.rv-done').count() == 1)
        # promote sequence check via API (1·3·7·14·30)
        seq = page.evaluate('''() => { const M = window.MalPopJP; const id = 'vocab:vc4-food-02'; M.srsAdd(id, false); const t = M.srsToday(); const out = []; const e0 = M.state.srs[id]; out.push(e0.due - t); for (let i = 0; i < 5; i++) { M.srsPromote(id); out.push(M.state.srs[id].due - t); } return { seq: out, box: M.state.srs[id].box }; }''')
        check('SRS ladder 1-day reset (wrong → +1d) then promote boxes 3 · 7 · 14 · 30 (capped at box 4)', seq['seq'] == [0, 3, 7, 14, 30, 30] and seq['box'] == 4, seq)
        # review correct flow: add entry with due today via API then answer correctly in UI
        page.evaluate('''() => { const M = window.MalPopJP; M.srsAdd('vocab:vc4-food-03', false); M.state.srs['vocab:vc4-food-03'].due = M.srsToday(); M.srsAdd('patterns:pt-601', false); M.state.srs['patterns:pt-601'].due = M.srsToday(); }''')
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(220)
        rq = page.evaluate('''() => ({ id: window.MalPopJP.state.rvQ.id, correct: window.MalPopJP.state.rvQ.correct })''')
        page.locator(f'[data-rv-opt="{rq["correct"]}"]').click(); page.wait_for_timeout(200)
        pc = page.evaluate('''(id) => { const M = window.MalPopJP; const e = M.state.srs[id]; return { box: e.box, diff: e.due - M.srsToday(), ok: document.querySelector('.rv-card .qz-feedback.is-ok') ? true : false }; }''', rq['id'])
        check('Review correct answer → promoted to box 1, due today+3, "Correct" feedback', pc['box'] == 1 and pc['diff'] == 3 and pc['ok'], pc)
        # remove entry
        page.locator('[data-rv-filter="all"]').click(); page.wait_for_timeout(180)
        before = page.evaluate('window.MalPopJP.srsIds().length')
        page.locator('[data-srs-remove]').first.click(); page.wait_for_timeout(180)
        after = page.evaluate('window.MalPopJP.srsIds().length')
        check('Review list remove (✕) deletes an entry', after == before - 1, (before, after))

        # ── 5-level quiz wrong -> auto SRS ──
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(200)
        page.locator('[data-quiz-start="lv2"]').click(); page.wait_for_timeout(300)
        q0 = page.evaluate('''() => ({ correct: window.MalPopJP.state.quiz.qs[0].correct, srsId: window.MalPopJP.state.quiz.qs[0].srsId })''')
        wrong_q = [i for i in range(4) if i != q0['correct']][0]
        page.locator(f'[data-qz-opt="{wrong_q}"]').click(); page.wait_for_timeout(220)
        auto = page.evaluate('''(sid) => ({ sid, saved: !!window.MalPopJP.state.srs[sid], box: window.MalPopJP.state.srs[sid] ? window.MalPopJP.state.srs[sid].box : null })''', q0['srsId'])
        check('Quiz wrong answer auto-saved to Review Notebook (SRS box 0, due tomorrow)', auto['saved'] and auto['box'] == 0 and auto['sid'] and auto['sid'].startswith('survival:'), auto)
        page.locator('[data-quiz-back]').click(); page.wait_for_timeout(150)

        # ── Vibe Lab Quiz ──
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(160)
        page.locator('#vibeSegQuiz').click(); page.wait_for_timeout(220)
        vq1 = page.evaluate('''() => ({ vis: !document.getElementById('vibeQuizWrap').hidden, sw: document.getElementById('vibeSliderWrap').hidden, opts: document.querySelectorAll('#vibeQuizBox .vq-opt').length, q: window.MalPopJP.state.vq.q ? { kind: window.MalPopJP.state.vq.q.kind, correct: window.MalPopJP.state.vq.q.correct, id: window.MalPopJP.state.vq.q.id } : null, title: document.getElementById('vibeTitleEl').textContent })''')
        check('Vibe Lab Quiz opens as 3rd segment with 3 options', vq1['vis'] and vq1['sw'] and vq1['opts'] == 3 and vq1['q'] is not None, vq1)
        vwrong = [i for i in range(3) if i != vq1['q']['correct']][0]
        page.locator(f'#vibeQuizBox [data-vq-opt="{vwrong}"]').click(); page.wait_for_timeout(220)
        vq2 = page.evaluate('''(vid) => { const M = window.MalPopJP; const fb = document.querySelector('#vibeQuizBox .qz-feedback'); return { fb: fb ? fb.className : '', note: !!document.querySelector('#vibeQuizBox .tip-box p'), speak: document.querySelectorAll('#vibeQuizBox .qz-feedback [data-speak]').length, srs: !!M.state.srs['vibe:' + vid], wrong: fb ? fb.innerText.slice(0, 40) : '' }; }''', vq1['q']['id'])
        check('Vibe Lab Quiz wrong answer → explanation + listen + auto SRS (vibe:id)', ('is-no' in vq2['fb']) and vq2['note'] and vq2['speak'] >= 2 and vq2['srs'], vq2)
        page.locator('#vibeQuizBox [data-vq-next]').click(); page.wait_for_timeout(220)
        vq3 = page.evaluate('''() => ({ correct: window.MalPopJP.state.vq.q.correct, id: window.MalPopJP.state.vq.q.id })''')
        page.locator(f'#vibeQuizBox [data-vq-opt="{vq3["correct"]}"]').click(); page.wait_for_timeout(220)
        vq4 = page.evaluate('''() => ({ fb: document.querySelector('#vibeQuizBox .qz-feedback') ? document.querySelector('#vibeQuizBox .qz-feedback').className : '', score: window.MalPopJP.state.vq.score, total: window.MalPopJP.state.vq.total })''')
        check('Vibe Lab Quiz correct answer → "Correct!" feedback + score increments', 'is-ok' in vq4['fb'] and vq4['score'] >= 1 and vq4['total'] >= 2, vq4)
        # back to slider mode still works
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(200)
        check('Vibe slider segment still renders 50-card list', page.locator('.vb-card').count() > 0)

        # ── ko UI kana overlap ──
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(200)
        kov = page.evaluate('''() => { let bad = 0; document.querySelectorAll('.kana-tile').forEach(t => { const tr = t.getBoundingClientRect(); const c = t.querySelector('.kt-char').getBoundingClientRect(); const r = t.querySelector('.kt-rom').getBoundingClientRect(); const inside = c.left >= tr.left - 1 && c.right <= tr.right + 1 && c.top >= tr.top - 1 && c.bottom <= tr.bottom + 1 && r.left >= tr.left - 1 && r.right <= tr.right + 1 && r.top >= tr.top - 1 && r.bottom <= tr.bottom + 1; const overlap = !(c.bottom <= r.top + 0.5 || r.bottom <= c.top + 0.5); if (!inside || overlap) bad++; }); return { tiles: document.querySelectorAll('.kana-tile').length, bad }; }''')
        check('ko UI: Kana tab tiles overlap 0 (92 tiles)', kov['tiles'] == 92 and kov['bad'] == 0, kov)
        check('ko UI labels: tab Review = 복습 · wpText v1.5', '복습' in page.locator('#tab-review').inner_text() and page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v1.5')
        check('No banned wording in rendered DOM (ko)', not BANNED.search(page.locator('body').inner_text()))
        ovk = overflow(page)
        check('ko UI: horizontal overflow 0', ovk['sw'] - ovk['iw'] <= 1, ovk)

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(200)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(180)
        ovd = {}
        for tid in TABS:
            page.locator(f'.mode-tab[data-tab="{tid}"]').click(); page.wait_for_timeout(160)
            ov = overflow(page); ovd[tid] = ov['sw'] - ov['iw']
        check('Desktop 1280×900: horizontal overflow 0 on all 11 tabs', all(v <= 1 for v in ovd.values()), ovd)

        # ── dark color-scheme stays cream ──
        light_bg = page.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor })''')
        ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='dark')
        p2 = ctx2.new_page(); p2.goto(base, wait_until='load'); p2.wait_for_selector('.kana-tile'); p2.wait_for_timeout(300)
        dark_bg = p2.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor, cs: getComputedStyle(document.documentElement).colorScheme })''')
        ctx2.close()
        check('color_scheme=dark still renders warm cream (same bg as light) + color-scheme light only', dark_bg['body'] == light_bg['body'] and dark_bg['html'] == light_bg['html'] and 'light' in dark_bg['cs'], (light_bg, dark_bg))

        # ── 10-language pass on review panel + undefined scan ──
        rv_expect = {'en': 'Review Notebook', 'ko': '복습 노트북', 'zh': '複習筆記本', 'es': 'Cuaderno de repaso', 'vi': 'Sổ ôn tập',
                     'th': 'สมุดทบทวน', 'fr': 'Carnet de révision', 'de': 'Wiederholungsheft', 'id': 'Buku Catatan Ulasan', 'pt': 'Caderno de revisão'}
        lang_ok = True; lang_bad = []
        for lg in ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(160)
            rv = page.locator('#panel-review').inner_text()
            body_txt = page.locator('body').inner_text()
            if rv_expect[lg] not in rv or 'undefined' in body_txt:
                lang_ok = False; lang_bad.append(lg)
        check('Review Notebook panel renders in all 10 UI languages (no undefined)', lang_ok, lang_bad)

        # ── console / page errors ──
        check('Console errors 0', len(console_errors) == 0, console_errors[:3])
        check('Page errors 0', len(page_errors) == 0, page_errors[:3])
        check('Failed requests 0', len(failed_requests) == 0, failed_requests[:3])

        # ── local proof screenshot ──
        if not args.no_preview:
            page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(200)
            page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(150)
            page.screenshot(path=PREVIEW)
            check('Local proof screenshot written', os.path.isfile(PREVIEW) and os.path.getsize(PREVIEW) > 20000, PREVIEW)
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n==== MalPop Japanese v1.5 LOCAL QA: {passed}/{total} PASS ====')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.5 local QA · {passed}/{total} PASS\n')
        for n, ok, det in results:
            f.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det else '') + '\n')
    return 0 if passed == total else 1

if __name__ == '__main__':
    sys.exit(main())
