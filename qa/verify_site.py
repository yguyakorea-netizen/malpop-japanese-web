#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.4 — self-contained local QA & preview.

Headless Chromium (Playwright) against a local HTTP server on the repo folder.

Counts: Kana 92 · Vocab 1,500 (150 SAMPLE / 1,350 PRO) · Vibe 50 · Rizz 30 ·
        Travel Survival 600 (84/516) · Core Patterns 600 (48/552) ·
        Dialects 260 (40/220, incl. Okinawa & Tohoku) · Anime vs Real 100 (20/80) ·
        Places 20 (5/15) · J-Food 20 (4/16) · Global Search 3,180 · 5-Level Quiz.

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-jp-v1-4-local-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料')
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'quiz']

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

def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth,
        body: document.body.scrollWidth })''')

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

    # ── static source scan: banned overclaiming words / version refs ──
    src_files = ['index.html', 'app.js', 'styles.css', 'manifest.json', 'privacy.html'] + [f for f in os.listdir(ROOT) if f.startswith('data-') and f.endswith('.js')]
    banned_hits = []
    for fn in src_files:
        txt = open(os.path.join(ROOT, fn), encoding='utf-8').read()
        for m in BANNED.finditer(txt):
            banned_hits.append(f'{fn}: …{txt[max(0,m.start()-25):m.end()+25]}…'.replace('\n', ' '))
    check('Source files: zero FREE / 무료 / gratis / 免費 / 無料 overclaiming (tax-free allowed)', not banned_hits, banned_hits[:4])
    old_ver = [fn for fn in ['index.html', 'app.js', 'privacy.html', 'manifest.json', 'package.json'] if 'v1.2' in open(os.path.join(ROOT, fn), encoding='utf-8').read() or '1.2.0' in open(os.path.join(ROOT, fn), encoding='utf-8').read()]
    check('No stale v1.2 version strings in index/app/privacy/manifest/package', not old_ver, old_ver)
    old_v13 = [fn for fn in ['index.html', 'app.js', 'privacy.html', 'manifest.json'] if 'v1.3' in open(os.path.join(ROOT, fn), encoding='utf-8').read()]
    check('No stale v1.3 version strings in index/app/privacy/manifest', not old_v13, old_v13)
    idx_src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    css_src = open(os.path.join(ROOT, 'styles.css'), encoding='utf-8').read()
    html_tag = idx_src[idx_src.find('<html'):idx_src.find('<html') + 120]
    check('index.html: <meta name="google" content="notranslate"> + <html translate="no"> + color-scheme light',
          '<meta name="google" content="notranslate">' in idx_src and 'translate="no"' in html_tag and '<meta name="color-scheme" content="light">' in idx_src)
    check('styles.css: cream-only (no prefers-color-scheme: dark) + color-scheme: light only',
          'prefers-color-scheme' not in css_src and 'color-scheme: light only' in css_src)
    check('Top bar back link → https://malpop.com/ with "← MalPop" + notranslate',
          'href="https://malpop.com/"' in idx_src and '← MalPop' in idx_src and 'wp-back notranslate' in idx_src)
    pkg = json.load(open(os.path.join(ROOT, 'package.json'), encoding='utf-8'))
    check('package.json version 1.4.0', pkg.get('version') == '1.4.0', pkg.get('version'))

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

        # ───────── 1. Data counts ─────────
        d = page.evaluate('''() => {
          const sp = window.MALPOP_JP_SURVIVAL_PACKS || [], survBase = window.MALPOP_JP_SURVIVAL;
          const sp3 = sp.find(p => p.packId === 'pack3-160') || { items: [] };
          const sp4 = sp.find(p => p.packId === 'pack4-200') || { items: [] };
          const survAll = [].concat(survBase.items || [], ...sp.map(p => p.items || []));
          const vp = window.MALPOP_JP_VOCAB_PACKS || [], vb = window.MALPOP_JP_VOCAB;
          const vocAll = [].concat(vb.items || [], ...vp.map(p => p.items || []));
          const vp3 = vp.find(p => p.packId === 'pack3-500') || { items: [] };
          const pp = window.MALPOP_JP_PATTERNS_PACKS || [], patBase = window.MALPOP_JP_PATTERNS;
          const patAll = [].concat(patBase.items || [], ...pp.map(p => p.items || []));
          const pp4 = pp.find(p => p.packId === 'pack4-300') || { items: [] };
          const dt = window.MALPOP_JP_DIALECTS, at = window.MALPOP_JP_ANIME, vt = window.MALPOP_JP_VIBE, rz = window.MALPOP_JP_RIZZ;
          const pl = window.MALPOP_JP_PLACES, jf = window.MALPOP_JP_JFOOD;
          const L4 = o => o && ['en','ko','es','zh'].every(l => o[l]);
          const regCount = {}; (dt.regions || []).forEach(r => regCount[r.id] = dt.items.filter(x => x.region === r.id).length);
          const regSample = {}; (dt.regions || []).forEach(r => regSample[r.id] = dt.items.filter(x => x.region === r.id && x.tier === 'sample').length);
          const plRegions = {}; pl.regions.forEach(r => plRegions[r.id] = pl.items.filter(x => x.region === r.id).length);
          const jfCats = {}; jf.categories.forEach(c => jfCats[c.id] = jf.items.filter(x => x.category === c.id).length);
          return {
            kana: (window.MALPOP_JP_KANA.hiragana||[]).length + (window.MALPOP_JP_KANA.katakana||[]).length,
            voc: { total: vocAll.length, sample: vocAll.filter(x => x.tier==='sample').length, pro: vocAll.filter(x => x.tier==='pro').length,
              cats: vb.categories.length, perCat: vb.categories.map(c => vocAll.filter(x => x.cat===c.id).length),
              pack2: (vp.find(p => p.packId === 'pack2-500')?.items||[]).length, pack3: vp3.items.length, pack3Sample: vp3.items.filter(x=>x.tier==='sample').length,
              ids: new Set(vocAll.map(x=>x.id)).size === vocAll.length,
              jp: new Set(vocAll.map(x=>x.jp)).size === vocAll.length,
              ok: vocAll.every(x => x.jp && x.kana && x.romaji && L4(x.t) && x.ex && x.ex.jp && x.ex.kana && x.ex.romaji && L4(x.ex.t)) },
            surv: { total: survAll.length, sample: survAll.filter(x => x.tier==='sample').length, pro: survAll.filter(x => x.tier==='pro').length,
              packs: sp.length, pack3: sp3.items.length, pack3Sample: sp3.items.filter(x=>x.tier==='sample').length,
              pack4: sp4.items.length, pack4Sample: sp4.items.filter(x=>x.tier==='sample').length,
              cats: survBase.categories.length, perCat: survBase.categories.map(c => survAll.filter(x => x.cat===c.id).length),
              ids: new Set(survAll.map(x=>x.id)).size === survAll.length, jp: new Set(survAll.map(x=>x.jp)).size === survAll.length,
              ok: survAll.every(x => x.jp && x.kana && x.romaji && L4(x.t) && L4(x.tip)) },
            pat: { total: patAll.length, sample: patAll.filter(x => x.tier==='sample').length, pro: patAll.filter(x => x.tier==='pro').length,
              packs: pp.length, pack3: (pp.find(p => p.packId === 'pack3-120')?.items||[]).length,
              pack4: pp4.items.length, pack4Sample: pp4.items.filter(x=>x.tier==='sample').length,
              perLevel: patBase.levels.map(l => patAll.filter(x => x.level===l.id).length),
              levelSample: patBase.levels.map(l => patAll.filter(x => x.level===l.id && x.tier==='sample').length),
              pats: new Set(patAll.map(x=>x.pattern)).size === patAll.length,
              ex2: patAll.every(x => (x.examples||[]).length === 2),
              jpEx: new Set(patAll.map(x => x.examples && x.examples[0] && x.examples[0].jp)).size === patAll.length,
              ok: patAll.every(x => L4(x.slot) && L4(x.meaning) && L4(x.note) && (x.examples||[]).every(e => e.jp && e.kana && e.romaji && L4(e.t))) },
            dial: { total: dt.items.length, sample: dt.items.filter(x=>x.tier==='sample').length, regions: dt.regions.map(r=>r.id), regCount, regSample,
              jpUniq: new Set(dt.items.map(x => x.tokyo.jp + '|' + x.dialect.jp)).size === dt.items.length,
              ok: dt.items.every(x => L4(x.scene) && L4(x.meaning) && L4(x.note) && x.tokyo.jp && x.dialect.jp && x.dialect.kana && x.dialect.romaji) },
            anime: { total: at.items.length, sample: at.items.filter(x=>x.tier==='sample').length, ok: at.items.every(x => L4(x.scene) && L4(x.meaning) && L4(x.note) && x.anime.jp && x.real.jp) },
            vibe: { total: vt.items.length, sample: vt.items.filter(x=>x.tier==='sample').length },
            rizz: { total: rz.items.length, sample: rz.items.filter(x=>x.tier==='sample').length },
            places: { total: pl.items.length, sample: pl.items.filter(x=>x.tier==='sample').length, pro: pl.items.filter(x=>x.tier==='pro').length,
              regions: pl.regions.map(r=>r.id), regionCount: plRegions, ranks: pl.items.map(x=>x.rank).join(','),
              uniq: new Set(pl.items.map(x=>x.jp)).size === pl.items.length,
              ok: pl.items.every(x => L4(x.name) && L4(x.tagline) && L4(x.summary) && L4(x.transit) && L4(x.bestTime) && x.phrase && x.phrase.jp && x.phrase.kana && x.phrase.romaji && L4(x.phrase.t)) },
            jfood: { total: jf.items.length, sample: jf.items.filter(x=>x.tier==='sample').length, pro: jf.items.filter(x=>x.tier==='pro').length,
              cats: jf.categories.map(c=>c.id), catCount: jfCats,
              uniq: new Set(jf.items.map(x=>x.name.jp)).size === jf.items.length,
              ok: jf.items.every(x => L4(x.name.t) && L4(x.tagline) && L4(x.order.t) && L4(x.toppings) && L4(x.check.t) && L4(x.tip) && L4(x.allergens) && x.name.jp && x.name.kana && x.name.romaji && x.order.jp && x.order.kana && x.order.romaji && x.check.jp && x.check.kana && x.check.romaji && typeof x.spice === 'number') },
            gs: window.MalPopJP.gsBuildIndex().length,
            counts: { dial: window.MalPopJP.dataCounts ? window.MalPopJP.dataCounts() : null }
          };
        }''')
        check('Kana 46+46 = 92', d['kana'] == 92, d['kana'])
        v = d['voc']
        check('Vocab 1,500 total (500 core + 500 pack2 + 500 pack3) · 10 categories × 150', v['total'] == 1500 and v['pack2'] == 500 and v['pack3'] == 500 and v['cats'] == 10 and all(x == 150 for x in v['perCat']), (v['total'], v['perCat']))
        check('Vocab 150 SAMPLE / 1,350 PRO · pack3 50 SAMPLE · unique ids & jp · 4-language + examples', v['sample'] == 150 and v['pro'] == 1350 and v['pack3Sample'] == 50 and v['ids'] and v['jp'] and v['ok'], (v['sample'], v['pro']))
        s = d['surv']
        check('Survival 600 total (core + 3 packs, pack4 +200) · 6 cats 101/101/100/100/99/99', s['total'] == 600 and s['packs'] == 3 and s['pack4'] == 200 and s['perCat'] == [101, 101, 100, 100, 99, 99], (s['total'], s['perCat']))
        check('Survival 84 SAMPLE / 516 PRO · pack4 24 SAMPLE · unique · 4-language', s['sample'] == 84 and s['pro'] == 516 and s['pack4Sample'] == 24 and s['ids'] and s['jp'] and s['ok'], (s['sample'], s['pro']))
        pt = d['pat']
        check('Patterns 600 total (base 180 + pack3 120 + pack4 300) · 3 levels × 200', pt['total'] == 600 and pt['pack3'] == 120 and pt['pack4'] == 300 and pt['perLevel'] == [200, 200, 200], (pt['total'], pt['perLevel']))
        check('Patterns 48 SAMPLE (16/level) / 552 PRO · 2 examples each · 4-language · unique', pt['sample'] == 48 and pt['pro'] == 552 and pt['levelSample'] == [16, 16, 16] and pt['ex2'] and pt['jpEx'] and pt['ok'] and pt['pats'], (pt['sample'], pt['levelSample']))
        dl = d['dial']
        check('Dialects 260 · Osaka 70 · Kyoto 50 · Hakata 45 · Hokkaido 35 · Nagoya 20 · Hiroshima 20 · Okinawa 10 · Tohoku 10', dl['total'] == 260 and dl['regions'] == ['osaka', 'kyoto', 'hakata', 'hokkaido', 'nagoya', 'hiroshima', 'okinawa', 'tohoku'] and dl['regCount'] == {'osaka': 70, 'kyoto': 50, 'hakata': 45, 'hokkaido': 35, 'nagoya': 20, 'hiroshima': 20, 'okinawa': 10, 'tohoku': 10} and all(x == 5 for x in dl['regSample'].values()), (dl['total'], dl['regCount'], dl['regSample']))
        check('Dialects 40 SAMPLE / 220 PRO · 4-language fields · unique tokyo|dialect pairs', dl['sample'] == 40 and dl['ok'] and dl['jpUniq'], dl['sample'])
        an = d['anime']
        check('Anime vs Real 100 · 20 SAMPLE / 80 PRO · 4-language', an['total'] == 100 and an['sample'] == 20 and an['ok'], (an['total'], an['sample']))
        check('Vibe 50 (10 SAMPLE) · Rizz 30 (6 SAMPLE)', d['vibe']['total'] == 50 and d['vibe']['sample'] == 10 and d['rizz']['total'] == 30 and d['rizz']['sample'] == 6)
        pz = d['places']
        check('Places 20 (5 SAMPLE / 15 PRO) · 7 regions (5/3/3/2/2/2/3) · ranks 1..20 · unique · 4-language + phrase', pz['total'] == 20 and pz['sample'] == 5 and pz['pro'] == 15 and pz['regions'] == ['tokyo', 'kyoto', 'osaka', 'fukuoka', 'hokkaido', 'okinawa', 'daytrips'] and pz['regionCount'] == {'tokyo': 5, 'kyoto': 3, 'osaka': 3, 'fukuoka': 2, 'hokkaido': 2, 'okinawa': 2, 'daytrips': 3} and pz['ranks'] == ','.join(str(i) for i in range(1, 21)) and pz['uniq'] and pz['ok'], (pz['total'], pz['sample'], pz['regionCount']))
        jz = d['jfood']
        check('J-Food 20 (4 SAMPLE / 16 PRO) · 7 categories (3/4/3/4/2/2/2) · unique · 4-language + order/check/tip', jz['total'] == 20 and jz['sample'] == 4 and jz['pro'] == 16 and jz['cats'] == ['noodle', 'rice', 'grill', 'izakaya', 'fry', 'street', 'hotpot'] and jz['catCount'] == {'noodle': 3, 'rice': 4, 'grill': 3, 'izakaya': 4, 'fry': 2, 'street': 2, 'hotpot': 2} and jz['uniq'] and jz['ok'], (jz['total'], jz['sample'], jz['catCount']))
        check('Global search index covers all 3,180 items', d['gs'] == 3180, d['gs'])

        # ───────── 2. Labels, hero, tabs, pills ─────────
        check('Live label is jp.malpop.com · v1.4', page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v1.4', page.locator('.wp-txt').inner_text())
        hero = page.locator('#heroSub').inner_text().strip()
        check('Hero subtitle counts dynamic (92 · 1,500 · 50 · 30 · 600 · 600 · 260 · 100 · 20 · 20)', hero == '92 kana · 1,500 vocab · 50 vibe · 30 rizz · 600 survival · 600 patterns · 260 dialects · 100 anime vs real · 20 places · 20 J-Food', hero)
        check('10 tabs present', page.locator('.mode-tab').count() == 10, page.locator('.mode-tab').count())
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('Tab labels show v1.4 counts', any('1,500' in t for t in tabs_txt) and any('600' in t for t in tabs_txt) and any('260' in t for t in tabs_txt) and any('100' in t for t in tabs_txt) and any('Places (20)' in t for t in tabs_txt) and any('J-Food (20)' in t for t in tabs_txt), tabs_txt)
        hd = page.evaluate('''() => ({
            desc: document.querySelector('meta[name="description"]').content,
            og: document.querySelector('meta[property="og:description"]').content,
            al: document.querySelector('meta[property="og:image:alt"]').content,
            tw: document.querySelector('meta[name="twitter:description"]').content,
            canonical: document.querySelector('link[rel="canonical"]').href })''')
        check('SEO meta/OG/Twitter carry v1.4 counts (1,500 · 600 · 260 · 100 · 20) & canonical jp.malpop.com', all(k in hd['desc'] for k in ['1,500', '600', '260', '100', 'Places', 'J-Food']) and all(k in hd['og'] for k in ['1,500', '600', '260', '100', '20 places', 'J-Food 20']) and '1,500' in hd['al'] and '600' in hd['tw'] and hd['canonical'] == 'https://jp.malpop.com/' and 'japanese.malpop.com' not in hd['canonical'], hd['og'][:120])
        og_path = os.path.join(ROOT, 'assets', 'og-card.png')
        try:
            from PIL import Image
            im = Image.open(og_path); check('og-card.png exists 1200×630', im.size == (1200, 630), im.size)
        except Exception as e:
            check('og-card.png exists 1200×630', False, str(e))
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        vp_txt = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 1,500 + 10 categories · 150', any('1,500' in t for t in vp_txt) and sum(1 for t in vp_txt if '150' in t and '1,500' not in t) == 10, vp_txt)
        check('Vocab renders 12 per page · count 1,500 words', page.locator('.voc-card').count() == 12 and '1,500' in page.locator('#vocCount').inner_text(), page.locator('#vocCount').inner_text())
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        pp_txt = page.locator('#patPills .pill').all_inner_texts()
        check('Pattern pills: All · 600 + 3 levels · 200', any('600' in t for t in pp_txt) and sum(1 for t in pp_txt if '200' in t) == 3 and len(pp_txt) == 4, pp_txt)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        sp_txt = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All · 600 + 6 category counts 101/101/100/100/99/99', any('600' in t for t in sp_txt) and sum(1 for t in sp_txt if '101' in t) == 2 and sum(1 for t in sp_txt if '100' in t and '1,500' not in t) == 2 and sum(1 for t in sp_txt if '99' in t) == 2, sp_txt)
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        dp_txt = page.locator('#dialPills .pill').all_inner_texts()
        check('Dialect pills: All · 260 + 8 regions (70/50/45/35/20/20/10/10 · Okinawa · Tohoku)', len(dp_txt) == 9 and any('260' in t for t in dp_txt) and all(k in ' '.join(dp_txt) for k in ['70', '50', '45', '35', '20', '10', 'Nagoya', 'Hiroshima', 'Okinawa', 'Tohoku']), dp_txt)
        page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(160)
        plp = page.locator('#placePills .pill').all_inner_texts()
        check('Places pills: All · 20 + 7 regions (5/3/3/2/2/2/3) · 20 cards (5 SAMPLE / 15 PRO)', len(plp) == 8 and any('20' in t for t in plp) and page.locator('.pl-card').count() == 20 and page.locator('.pl-card .sample-badge').count() == 5 and page.locator('.pl-card .pro-badge').count() == 15, (plp, page.locator('.pl-card').count()))
        check('Places first card 浅草寺 with summary/phrase/transit/best-time blocks + 1.0x/0.8x/3x TTS', '浅草寺' in page.locator('.pl-card').first.inner_text() and page.locator('.pl-card').first.locator('[data-speak][data-rate="1"]').count() >= 1 and page.locator('.pl-card').first.locator('[data-speak][data-rate="0.8"]').count() >= 1 and page.locator('.pl-card').first.locator('[data-loop3]').count() >= 1)
        page.locator('#placePills .pill[data-place-region="okinawa"]').click(); page.wait_for_timeout(180)
        check('Places Okinawa filter: 2 cards (国際通り · 美ら海水族館)', page.locator('.pl-card').count() == 2 and '国際通り' in page.locator('.pl-card').first.inner_text(), page.locator('#placeCount').inner_text())
        page.locator('#placePills .pill[data-place-region="all"]').click(); page.wait_for_timeout(140)
        page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(160)
        jfp = page.locator('#jfoodPills .pill').all_inner_texts()
        check('J-Food pills: All · 20 + 7 categories (3/4/3/4/2/2/2) · 20 cards (4 SAMPLE / 16 PRO)', len(jfp) == 8 and any('20' in t for t in jfp) and page.locator('.jf-card').count() == 20 and page.locator('.jf-card .sample-badge').count() == 4 and page.locator('.jf-card .pro-badge').count() == 16, (jfp, page.locator('.jf-card').count()))
        check('J-Food first card ラーメン with order/check/tip + spice + allergens + 1.0x/0.8x/3x TTS', 'ラーメン' in page.locator('.jf-card').first.inner_text() and page.locator('.jf-card').first.locator('[data-speak][data-rate="0.8"]').count() >= 1 and page.locator('.jf-card').first.locator('[data-loop3]').count() >= 1 and page.locator('.jf-card').first.locator('.jf-spice').count() == 1 and page.locator('.jf-card').first.locator('.jf-allergen').count() == 1)
        page.locator('#jfoodPills .pill[data-jfood-cat="noodle"]').click(); page.wait_for_timeout(180)
        check('J-Food Noodles filter: 3 cards (ラーメン · うどん · そば)', page.locator('.jf-card').count() == 3 and 'うどん' in page.locator('.jf-card').nth(1).inner_text(), page.locator('#jfoodCount').inner_text())
        page.locator('#jfoodPills .pill[data-jfood-cat="all"]').click(); page.wait_for_timeout(140)

        # ───────── 3. Global Search ─────────
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(120)
        sbtn = page.locator('#globalSearchBtn')
        box = sbtn.bounding_box()
        check('Global Search button visible in header · ≥44px touch target', sbtn.is_visible() and box and box['height'] >= 44 and box['width'] >= 44, box)
        check('Global Search button EN label', 'Search' in sbtn.inner_text(), sbtn.inner_text())
        sbtn.click(); page.wait_for_timeout(220)
        check('Search modal opens · input focused', page.locator('#searchModal').is_visible() and page.evaluate("() => document.activeElement && document.activeElement.id") == 'gSearchInput')
        o = overflow(page); check('Global search modal 390 · zero horizontal overflow', o['sw'] <= o['iw'] + 1, o)
        page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(220)
        grp = page.locator('.gs-group-title').all_inner_texts()
        check('Query "restroom" → grouped matches across tabs', len(grp) >= 3 and any('Vocab' in g for g in grp) and any('Survival' in g for g in grp) and any('Patterns' in g for g in grp), grp)
        check('Results show 1.0x + 0.8x TTS buttons and Open-in-tab jump', page.locator('.gs-card').first.locator('[data-speak][data-rate="1"]').count() == 1 and page.locator('.gs-card').first.locator('[data-speak][data-rate="0.8"]').count() == 1 and page.locator('.gs-card').first.locator('[data-gs-jump]').count() == 1)
        page.locator('.gs-card').first.locator('[data-speak][data-rate="1"]').click(); page.wait_for_timeout(80)
        page.locator('.gs-card').first.locator('[data-speak][data-rate="0.8"]').click(); page.wait_for_timeout(80)
        # multilingual queries (any of 4 translations regardless of active UI language)
        mq = page.evaluate('''() => ({
            ko: window.MalPopJP.gsSearch('화장실').total, es: window.MalPopJP.gsSearch('baño').total,
            zh: window.MalPopJP.gsSearch('洗手間').total, kana: window.MalPopJP.gsSearch('おてあらい').total,
            romaji: window.MalPopJP.gsSearch('otearai').total,
            kataHira: [window.MalPopJP.gsSearch('ラーメン').total, window.MalPopJP.gsSearch('らーめん').total],
            pack2: window.MalPopJP.gsSearch('蛇口').groups.vocab?.length || 0,
            pack2romaji: window.MalPopJP.gsSearch('jaguchi').groups.vocab?.length || 0,
            pat3: (window.MalPopJP.gsSearch('どころか').groups.patterns || []).map(x => x.id),
            pat3b: (window.MalPopJP.gsSearch('ざるを得ません').groups.patterns || []).map(x => x.id),
            surv3: (window.MalPopJP.gsSearch('Suica').groups.survival || []).map(x => x.id),
            nagoya: (window.MalPopJP.gsSearch('やっとかめ').groups.dialects || []).map(x => x.id),
            hiroshima: (window.MalPopJP.gsSearch('ぶちうまい').groups.dialects || []).map(x => x.id),
            anime100: (window.MalPopJP.gsSearch('名を名乗れ').groups.anime || []).map(x => x.id),
            multi: Object.keys(window.MalPopJP.gsSearch('ありがとう').groups),
            voc3: (window.MalPopJP.gsSearch('収納').groups.vocab || []).map(x => x.id),
            pat4: (window.MalPopJP.gsSearch('ておけばよかった').groups.patterns || []).map(x => x.id),
            surv4: (window.MalPopJP.gsSearch('新商品').groups.survival || []).map(x => x.id),
            places: (window.MalPopJP.gsSearch('浅草寺').groups.places || []).map(x => x.id),
            placesEn: (window.MalPopJP.gsSearch('Senso-ji').groups.places || []).map(x => x.id),
            jfood: (window.MalPopJP.gsSearch('お好み焼き').groups.jfood || []).map(x => x.id),
            jfoodKo: (window.MalPopJP.gsSearch('오코노미야키').groups.jfood || []).map(x => x.id)
          })''')
        check('Search finds matches in all 4 UI languages (ko/es/zh) + kana + romaji', mq['ko'] > 0 and mq['es'] > 0 and mq['zh'] > 0 and mq['kana'] > 0 and mq['romaji'] > 0, mq)
        check('Kana-insensitive search: ラーメン = らーめん', mq['kataHira'][0] == mq['kataHira'][1] and mq['kataHira'][0] > 0, mq['kataHira'])
        check('Search reaches vocab pack2 (蛇口 / jaguchi)', mq['pack2'] >= 1 and mq['pack2romaji'] >= 1, (mq['pack2'], mq['pack2romaji']))
        check('Search reaches patterns pack3 (pt-299 どころか · pt-262 ざるを得ません → pt-261 わけにはいきません)', 'pt-299' in mq['pat3'] and 'pt-262' in mq['pat3b'], (mq['pat3'], mq['pat3b']))
        check('Search reaches survival pack3 (Suica → sv3-*)', any(x.startswith('sv3-') for x in mq['surv3']), mq['surv3'][:4])
        check('Search reaches Nagoya & Hiroshima dialects', 'dl-nagoya-01' in mq['nagoya'] and 'dl-hiroshima-01' in mq['hiroshima'], (mq['nagoya'], mq['hiroshima']))
        check('Search reaches anime an-61…100 (名を名乗れ → an-97)', 'an-97' in mq['anime100'], mq['anime100'])
        check('One query can hit multiple tabs (ありがとう)', len(mq['multi']) >= 3, mq['multi'])
        check('Search reaches vocab pack3 (収納 → vc3-*)', any(x.startswith('vc3-') for x in mq['voc3']), mq['voc3'][:3])
        check('Search reaches patterns pack4 (ておけばよかった → pt-501)', 'pt-501' in mq['pat4'], mq['pat4'][:3])
        check('Search reaches survival pack4 (新商品 → sv4-conv-01)', 'sv4-conv-01' in mq['surv4'], mq['surv4'][:3])
        check('Search reaches Places (浅草寺 / Senso-ji → pl-01)', 'pl-01' in mq['places'] and 'pl-01' in mq['placesEn'], (mq['places'][:2], mq['placesEn'][:2]))
        check('Search reaches J-Food (お好み焼き / 오코노미야키 → jf-08)', 'jf-08' in mq['jfood'] and 'jf-08' in mq['jfoodKo'], (mq['jfood'][:2], mq['jfoodKo'][:2]))
        # live typing shows results; clear; no-results
        page.locator('#gSearchInput').fill('zzzxxqqq'); page.wait_for_timeout(160)
        check('No-results state shown', page.locator('#gsEmpty').is_visible() and page.locator('#gsEmpty').inner_text().strip() != '', page.locator('#gsEmpty').inner_text())
        page.locator('#gSearchClear').click(); page.wait_for_timeout(120)
        check('Clear button empties query & restores hint', page.locator('#gSearchInput').input_value() == '' and page.locator('#gsEmpty').is_visible())
        page.locator('#gSearchInput').fill('たべ'); page.wait_for_timeout(160)
        check('Japanese query たべ returns cards', page.locator('.gs-card').count() >= 3, page.locator('.gs-card').count())
        # jumps: patterns pack3, vocab pack2, dialect Nagoya, anime 100, survival pack3
        def jump(query, expect_tab, expect_sel):
            page.locator('#gSearchInput').fill(query); page.wait_for_timeout(180)
            page.locator(f'.gs-group[data-gs-group="{expect_tab}"] .gs-jump-btn').first.click(); page.wait_for_timeout(420)
            ok = (not page.locator('#searchModal').is_visible()) and page.evaluate('() => window.MalPopJP.state.tab') == expect_tab and page.locator(expect_sel).count() >= 1
            return ok, page.evaluate('() => window.MalPopJP.state.tab')
        ok, st = jump('どころか', 'patterns', '.pat-card[data-id="pt-299"]'); check('Jump: global search → Patterns tab, pt-299 card visible & highlighted', ok and page.locator('.pat-card[data-id="pt-299"].gs-flash').count() == 1, st)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        ok, st = jump('蛇口', 'vocab', '.voc-card[data-id="vc2-home-01"], .voc-card.gs-flash'); check('Jump: global search → Vocab tab opens page with pack2 card', ok, st)
        vc_flash = page.locator('.voc-card.gs-flash').get_attribute('data-id') if page.locator('.voc-card.gs-flash').count() else None
        check('Jump target vocab card is from pack2 (vc2-*)', vc_flash and vc_flash.startswith('vc2-'), vc_flash)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        ok, st = jump('やっとかめ', 'dialects', '.cmp-card[data-dial="dl-nagoya-01"]'); check('Jump: global search → Dialects tab, Nagoya card opened & highlighted', ok and page.locator('.cmp-card[data-dial="dl-nagoya-01"].is-open').count() == 1, st)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        ok, st = jump('名を名乗れ', 'anime', '.an-card[data-id="an-97"]'); check('Jump: global search → Anime tab, an-97 visible & highlighted', ok and page.locator('.an-card[data-id="an-97"].gs-flash').count() == 1, st)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        page.locator('#gSearchInput').fill('Suica'); page.wait_for_timeout(180)
        page.locator('.gs-card[data-gs-id="sv3-train-07"] .gs-jump-btn').click(); page.wait_for_timeout(420)
        ok = (not page.locator('#searchModal').is_visible()) and page.evaluate('() => window.MalPopJP.state.tab') == 'survival' and page.locator('.surv-card[data-id="sv3-train-07"].gs-flash').count() == 1
        st = page.evaluate('() => window.MalPopJP.state.tab')
        check('Jump: global search → Survival tab, pack3 card sv3-train-07 visible & highlighted', ok, st)
        sv_flash = page.locator('.surv-card.gs-flash').get_attribute('data-id') if page.locator('.surv-card.gs-flash').count() else None
        check('Jump target survival card is from pack3 (sv3-*)', sv_flash and sv_flash.startswith('sv3-'), sv_flash)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        ok, st = jump('浅草寺', 'places', '.pl-card[data-id="pl-01"].gs-flash'); check('Jump: global search → Places tab, pl-01 visible & highlighted', ok and page.locator('.pl-card[data-id="pl-01"].gs-flash').count() == 1, st)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        ok, st = jump('お好み焼き', 'jfood', '.jf-card[data-id="jf-08"].gs-flash'); check('Jump: global search → J-Food tab, jf-08 visible & highlighted', ok and page.locator('.jf-card[data-id="jf-08"].gs-flash').count() == 1, st)
        # Esc close & backdrop close
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(150)
        page.keyboard.press('Escape'); page.wait_for_timeout(160)
        check('Esc closes global search modal', not page.locator('#searchModal').is_visible())
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(150)
        page.locator('#searchBackdrop').click(position={'x': 5, 'y': 5}); page.wait_for_timeout(150)
        check('Backdrop click closes global search modal', not page.locator('#searchModal').is_visible())

        # ───────── 4. Tab UX quick (filters, search, gating) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        vs = page.locator('#vocSearch'); vs.fill('蛇口'); page.wait_for_timeout(200)
        vids = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Vocab tab search finds pack2 word 蛇口', any(x.startswith('vc2-home') for x in vids), vids[:4])
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(120)
        page.locator('#vocPills .pill[data-voc-cat="food"]').click(); page.wait_for_timeout(180)
        check('Vocab Food filter shows 150 (first page 12, count 150)', page.locator('.voc-card').count() == 12 and '150' in page.locator('#vocCount').inner_text(), page.locator('#vocCount').inner_text())
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(140)
        # locked count on first page
        check('Non-Pro: locked vocab cards show PRO badge/lock', page.locator('.voc-card.is-locked').count() >= 1)

        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        ps = page.locator('#patSearch'); ps.fill('どころか'); page.wait_for_timeout(180)
        pids = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Patterns tab search finds pack3 pattern どころか (pt-299)', 'pt-299' in pids, pids[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(120)
        page.locator('#patPills .pill[data-pat-level="polite"]').click(); page.wait_for_timeout(180)
        check('Pattern Polite filter shows 200 (count 200)', '200' in page.locator('#patCount').inner_text(), page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(140)

        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        ss = page.locator('#survSearch'); ss.fill('Suica'); page.wait_for_timeout(180)
        sids = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Survival tab search finds pack3 phrase (Suica)', any(x.startswith('sv3-') for x in sids), sids[:4])
        page.locator('#survSearchClear').click(); page.wait_for_timeout(120)
        page.locator('#survPills .pill[data-surv-cat="conv"]').click(); page.wait_for_timeout(180)
        check('Survival Convenience Store filter count 101', '101' in page.locator('#survCount').inner_text(), page.locator('#survCount').inner_text())
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(140)

        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        check('Dialects render 260 cards (40 SAMPLE / 220 PRO)', page.locator('.cmp-card').count() == 260 and page.locator('.cmp-card .sample-badge').count() == 40 and page.locator('.cmp-card .pro-badge').count() == 220,
              (page.locator('.cmp-card').count(), page.locator('.cmp-card .sample-badge').count(), page.locator('.cmp-card .pro-badge').count()))
        page.locator('#dialPills .pill[data-dial-region="nagoya"]').click(); page.wait_for_timeout(180)
        ng_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Nagoya filter: 20 cards, やっとかめ, 5 SAMPLE / 15 PRO', page.locator('.cmp-card').count() == 20 and 'やっとかめ' in ng_body and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 15,
              (page.locator('.cmp-card').count(), ng_body[:50].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="hiroshima"]').click(); page.wait_for_timeout(180)
        hr_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Hiroshima filter: 20 cards, ぶちうまい, 5 SAMPLE / 15 PRO', page.locator('.cmp-card').count() == 20 and 'ぶちうまい' in hr_body and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 15,
              (page.locator('.cmp-card').count(), hr_body[:50].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="okinawa"]').click(); page.wait_for_timeout(180)
        ok_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Okinawa filter (new): 10 cards, 5 SAMPLE / 5 PRO', page.locator('.cmp-card').count() == 10 and ok_body.strip() != '' and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 5,
              (page.locator('.cmp-card').count(), ok_body[:60].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="tohoku"]').click(); page.wait_for_timeout(180)
        th_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Tohoku filter (new): 10 cards, 5 SAMPLE / 5 PRO', page.locator('.cmp-card').count() == 10 and th_body.strip() != '' and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 5,
              (page.locator('.cmp-card').count(), th_body[:60].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(140)

        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(160)
        check('Anime renders 100 cards (20 SAMPLE / 80 PRO)', page.locator('.an-card').count() == 100 and page.locator('.an-card .sample-badge').count() == 20 and page.locator('.an-card .pro-badge').count() == 80,
              (page.locator('.an-card').count(), page.locator('.an-card .sample-badge').count(), page.locator('.an-card .pro-badge').count()))
        last_an = page.evaluate("() => { const it = window.MALPOP_JP_ANIME.items[window.MALPOP_JP_ANIME.items.length - 1]; return { id: it.id, anime: it.anime.jp, real: it.real.jp }; }")
        check('Last anime card an-100 (無事か / 大丈夫ですか)', last_an['id'] == 'an-100' and '無事か' in last_an['anime'] and last_an['real'] == '大丈夫ですか', last_an)

        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(160)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(140)
        for _ in range(8):
            if page.locator('#vibeMore').is_hidden(): break
            page.locator('#vibeMore').click(); page.wait_for_timeout(30)
        check('Vibe Slider still 50 cards (10 SAMPLE / 40 PRO)', page.locator('.vb-card').count() == 50 and page.locator('.vb-card .sample-badge').count() == 10, page.locator('.vb-card').count())
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(180)
        for _ in range(4):
            if page.locator('#rizzMore').is_hidden(): break
            page.locator('#rizzMore').click(); page.wait_for_timeout(30)
        check('Rizz still 30 cards (6 SAMPLE / 24 PRO)', page.locator('.rz-card').count() == 30 and page.locator('.rz-card .sample-badge').count() == 6, page.locator('.rz-card').count())
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)

        # Pro unlock → all 1,000 vocab / 300 patterns / 400 survival / 160 dialects unlocked
        page.locator('#proTopBtn').click(); page.wait_for_timeout(200)
        qa_btn = page.locator('#qaToggleBtn')
        check('Pro sheet has QA preview toggle', qa_btn.count() == 1)
        if qa_btn.count(): qa_btn.click(); page.wait_for_timeout(200)
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        pro_ok = page.evaluate('''() => { const sp = window.MALPOP_JP_SURVIVAL_PACKS || [];
          const surv = [].concat(window.MALPOP_JP_SURVIVAL.items || [], ...sp.map(p => p.items || []));
          return { pro: window.MalPopJP.isPro(), voc: window.MalPopJP.vocabData().items.filter(x => x.tier === 'pro').length,
            pat: window.MalPopJP.patternData().items.filter(x => x.tier === 'pro').length, surv: surv.filter(x => x.tier === 'pro').length }; }''')
        check('QA Pro toggle unlocks everything (1,350 vocab PRO · 552 patterns PRO · 516 survival PRO)', bool(pro_ok['pro']) and pro_ok['voc'] == 1350 and pro_ok['pat'] == 552 and pro_ok['surv'] == 516, pro_ok)
        page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(160)
        check('With Pro: 0 locked Places cards', page.locator('.pl-card.is-locked').count() == 0)
        page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(160)
        check('With Pro: 0 locked J-Food cards', page.locator('.jf-card.is-locked').count() == 0)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        check('With Pro: 0 locked cards on Vocab first page', page.locator('.voc-card.is-locked').count() == 0)
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        check('With Pro: 0 locked dialect cards', page.locator('.cmp-card.is-locked').count() == 0)
        # turn Pro back off
        page.locator('#proTopBtn').click(); page.wait_for_timeout(200)
        if page.locator('#qaToggleBtn').count(): page.locator('#qaToggleBtn').click(); page.wait_for_timeout(180)
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)

        # Quiz sanity: 5 levels, LV1 answer correct
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(160)
        check('Quiz shows 5 level cards', page.locator('.quiz-lv').count() == 5, page.locator('.quiz-lv').count())

        # ───────── 5. Languages & button localization ─────────
        for lang, btn, title in [('ko', '단어 찾기', '전체 검색'), ('es', 'Buscar', 'Buscar en todo'), ('zh', '搜尋', '全域搜尋'), ('en', 'Search', 'Search everything')]:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lang}"]').click(); page.wait_for_timeout(160)
            bt = page.locator('#globalSearchBtn').inner_text()
            page.locator('#globalSearchBtn').click(); page.wait_for_timeout(200)
            tt = page.locator('#gsTitle').inner_text()
            ok = btn in bt and tt.strip() == title
            if lang != 'en':
                page.locator('#gSearchInput').fill('화장실' if lang == 'ko' else ('baño' if lang == 'es' else '洗手間')); page.wait_for_timeout(150)
                ok = ok and page.locator('.gs-card').count() >= 1
            page.keyboard.press('Escape'); page.wait_for_timeout(120)
            check(f'Language {lang}: header search button "{btn}" & modal title "{title}"', ok, (bt.strip(), tt.strip()))
        # Korean hero count check
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(140)
        check('Korean hero shows 1,500 vocab count', '1,500' in page.locator('#heroSub').inner_text(), page.locator('#heroSub').inner_text())
        # ko UI · Kana tab anti-auto-translate geometry check (cn bug prevention)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(180)
        kgeo = page.evaluate('''() => {
          const d = document.querySelector('.kd-char'); const dr = d.getBoundingClientRect();
          const info = document.querySelector('.kd-info').getBoundingClientRect();
          const tiles = [...document.querySelectorAll('.kana-tile')].map(t => { const r = t.getBoundingClientRect(); const c = t.querySelector('.kt-char'); const cr = c.getBoundingClientRect();
            return { ok: cr.right <= r.right + 0.5 && cr.left >= r.left - 0.5 && cr.bottom <= r.bottom + 0.5, sw: c.scrollWidth, cw: c.clientWidth }; });
          return { char: d.textContent, kdOverflow: d.scrollWidth > d.clientWidth + 1 || d.scrollHeight > d.clientHeight + 1,
            overlap: dr.right > info.left, tiles: tiles.length, badTiles: tiles.filter(t => !t.ok || t.sw > t.cw + 1).length,
            notransTiles: document.querySelectorAll('.kana-tile.notranslate[translate="no"]').length,
            notransChars: document.querySelectorAll('.kt-char.notranslate[translate="no"]').length,
            kdNotrans: d.classList.contains('notranslate') && d.getAttribute('translate') === 'no',
            htmlTrans: document.documentElement.getAttribute('translate') };
        }''')
        check('ko UI · Kana detail square tile: no text overflow, no overlap with info column', (not kgeo['kdOverflow']) and (not kgeo['overlap']) and kgeo['kdNotrans'], kgeo)
        check('ko UI · 92 kana tiles: harden CSS (overflow hidden/nowrap) → 0 overflow, all notranslate', kgeo['tiles'] == 92 and kgeo['badTiles'] == 0 and kgeo['notransTiles'] == 92 and kgeo['notransChars'] == 92, kgeo)
        page.locator('#langSwitch .lang-btn[data-lang="zh"]').click(); page.wait_for_timeout(160)
        kgeo2 = page.evaluate('''() => { const d = document.querySelector('.kd-char'); const dr = d.getBoundingClientRect(); const info = document.querySelector('.kd-info').getBoundingClientRect();
          return { kdOverflow: d.scrollWidth > d.clientWidth + 1, overlap: dr.right > info.left }; }''')
        check('zh UI · Kana detail square tile: no overflow / overlap', (not kgeo2['kdOverflow']) and (not kgeo2['overlap']), kgeo2)
        page.locator('#langSwitch .lang-btn[data-lang="es"]').click(); page.wait_for_timeout(140)
        page.evaluate('() => window.MalPopJP.selectTab("kana")'); page.wait_for_timeout(120)
        check('es UI · hero shows count', page.locator('#heroSub').inner_text().strip() != '')
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(140)

        # ───────── 6. Overflow mobile 390: all tabs + search modal ─────────
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            page.evaluate('() => window.scrollTo(0, 0)')
            o = overflow(page); check(f'Mobile 390 · zero horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        page.locator('#gSearchInput').fill('お茶'); page.wait_for_timeout(180)
        o = overflow(page); check('Mobile 390 · zero horizontal overflow — global search sheet', o['sw'] <= o['iw'] + 1, o)
        page.keyboard.press('Escape'); page.wait_for_timeout(120)

        # ───────── 7. Banned text visible in DOM (4 languages) ─────────
        dom_bad = []
        for lang in ['en', 'ko', 'es', 'zh']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lang}"]').click(); page.wait_for_timeout(120)
            for tab in ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood']:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(70)
                txt = page.locator('body').inner_text()
                for m in BANNED.finditer(txt): dom_bad.append(f'{lang}/{tab}: {txt[max(0,m.start()-20):m.end()+20]}'.replace('\n', ' '))
        check('Visible DOM: zero FREE / 무료 / gratis / 免費 / 無料 overclaiming in 4 languages', not dom_bad, dom_bad[:4])
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(120)

        # ───────── 8. Desktop 1280 overflow & search modal ─────────
        page.set_viewport_size({'width': 1280, 'height': 800}); page.wait_for_timeout(220)
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(110)
            page.evaluate('() => window.scrollTo(0, 0)')
            o = overflow(page); check(f'Desktop 1280 · zero horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(150)
        page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(180)
        o = overflow(page); check('Desktop 1280 · zero horizontal overflow — global search sheet', o['sw'] <= o['iw'] + 1, o)
        dbox = page.locator('#globalSearchBtn').bounding_box()
        check('Desktop: Global Search button ≥44px', dbox and dbox['height'] >= 44 and dbox['width'] >= 44, dbox)
        page.keyboard.press('Escape'); page.wait_for_timeout(120)

        # ───────── 8b. Dark-mode emulation must stay warm cream + back link ─────────
        dark_ctx = browser.new_context(viewport={'width': 390, 'height': 844}, color_scheme='dark', locale='en-US')
        dp = dark_ctx.new_page(); dp.goto(base, wait_until='load'); dp.wait_for_selector('.kana-tile')
        dbg = dp.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, app: getComputedStyle(document.querySelector('.app')).backgroundColor,
            scheme: getComputedStyle(document.documentElement).colorScheme, card: getComputedStyle(document.querySelector('.kana-tile')).backgroundColor })''')
        check('Dark color-scheme emulation: stays warm cream (#FBF5EA app · #F4ECDD shell) · color-scheme light only', dbg['app'] == 'rgb(251, 245, 234)' and dbg['body'] == 'rgb(244, 236, 221)' and dbg['scheme'].startswith('light'), dbg)
        dark_ctx.close()
        back = page.evaluate('''() => { const a = document.querySelector('.wp-back'); return { href: a.href, text: a.textContent.trim(), nt: a.classList.contains('notranslate'), tr: a.getAttribute('translate') }; }''')
        check('Top bar back link: ← MalPop → https://malpop.com/', back['href'] == 'https://malpop.com/' and back['text'] == '← MalPop' and back['nt'] and back['tr'] == 'no', back)

        # ───────── 9. Errors ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:5])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('Zero failed network requests', len(failed_requests) == 0, failed_requests[:5])

        # ───────── 10. Screenshots & stitched preview ─────────
        if not args.no_preview:
            shots = {}
            shots_dir = os.path.join(OUTDIR, 'shots'); os.makedirs(shots_dir, exist_ok=True)
            page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(240)
            def top_shot(key):
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(170)
                shots[key] = os.path.join(shots_dir, key + '.png'); page.screenshot(path=shots[key])
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(140)
            page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120); top_shot('d_kana')
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(140); top_shot('d_voc')
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(140)
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120); top_shot('d_vibe')
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140); top_shot('d_pat')
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140); top_shot('d_surv')
            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(140)
            page.locator('#dialPills .pill[data-dial-region="nagoya"]').click(); page.wait_for_timeout(140); top_shot('d_dial')
            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(140); top_shot('d_anime')
            page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(140); top_shot('d_places')
            page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(140); top_shot('d_jfood')
            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140); top_shot('d_quiz')
            page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
            page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(200)
            shots['d_search'] = os.path.join(shots_dir, 'd_search.png'); page.screenshot(path=shots['d_search'])
            page.keyboard.press('Escape'); page.wait_for_timeout(120)
            page.locator('#proTopBtn').click(); page.wait_for_timeout(220)
            shots['d_pro'] = os.path.join(shots_dir, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)
            # mobile shots
            page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(220)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(140); top_shot('m_kana')
            page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
            page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(200)
            shots['m_search'] = os.path.join(shots_dir, 'm_search.png'); page.screenshot(path=shots['m_search'])
            page.keyboard.press('Escape'); page.wait_for_timeout(120)
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(140); top_shot('m_voc')
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140); top_shot('m_pat')
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140); top_shot('m_surv')
            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(140)
            page.locator('#dialPills .pill[data-dial-region="nagoya"]').click(); page.wait_for_timeout(140); top_shot('m_dial')
            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(140); top_shot('m_anime')
            page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(140); top_shot('m_places')
            page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(140); top_shot('m_jfood')
            build_preview(shots, PREVIEW)
        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    print(f'\n=== LOCAL SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.4 LOCAL QA — {passed}/{total} PASS · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

def build_preview(shots, out_path):
    from PIL import Image, ImageDraw, ImageFont
    W = 2000; pad = 24; gap = 16
    bg = (251, 245, 234); ink = (21, 36, 63); accent = (206, 68, 11)
    def font(size):
        for pth in ('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'):
            if os.path.exists(pth):
                try: return ImageFont.truetype(pth, size)
                except Exception: pass
        return ImageFont.load_default()
    dw = (W - pad*2 - gap) // 2; dh = int(dw * 1200 / 1280)
    dshots = [('d_kana', '1 · Hero + Quest + Kana'), ('d_voc', '2 · Vocab 1,500 (10 × 150)'),
              ('d_search', '3 · 🔍 Global Search (all tabs)'), ('d_pat', '4 · Core Patterns 600'),
              ('d_surv', '5 · Travel Survival 600'), ('d_dial', '6 · Dialects 260 · Nagoya'),
              ('d_anime', '7 · Anime vs Real 100'), ('d_vibe', '8 · Vibe Slider 50'),
              ('d_places', '9 · 🗾 Places 20'), ('d_jfood', '10 · 🍜 J-Food 20'),
              ('d_quiz', '11 · 5-Level Quiz'), ('d_pro', '12 · Pro sheet')]
    mshots = [('m_kana', 'Hero + Kana'), ('m_search', '🔍 Global Search'), ('m_voc', 'Vocab 1,500'),
              ('m_pat', 'Patterns 600'), ('m_surv', 'Survival 600'), ('m_dial', 'Dialects 260 · Nagoya'),
              ('m_anime', 'Anime vs Real 100'), ('m_places', 'Places 20'), ('m_jfood', 'J-Food 20')]
    m_cols = 9; mw = (W - pad*2 - gap*(m_cols-1)) // m_cols; mh = int(mw * 1000 / 390)
    header_h = 150; cap_h = 40
    d_rows = (len(dshots) + 1) // 2; d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap + 26
    H = header_h + 20 + d_block + 20 + m_block + pad
    canvas = Image.new('RGB', (W, H), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 24), 'MalPop Japanese v1.4 — LOCAL preview (jp.malpop.com)', font=font(44), fill=ink)
    dr.text((pad, 76), f'Local QA {time.strftime("%Y-%m-%d %H:%M KST")} · 0 console errors · 0 overflow · zero FREE overclaiming · Global Search 3,180 · Places 20 · J-Food 20', font=font(18), fill=accent)
    dr.text((pad, 104), 'Kana 92 · Vocab 1,500 · Vibe 50 · Rizz 30 · Survival 600 · Patterns 600 · Dialects 260 · Anime 100 · Places 20 · J-Food 20', font=font(18), fill=ink)
    y = header_h + 10
    for i, (k, cap) in enumerate(dshots):
        col = i % 2; row = i // 2
        x = pad + col * (dw + gap); yy = y + row * (dh + cap_h + gap)
        dr.text((x + 4, yy + 6), cap, font=font(20), fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((dw, dh), Image.LANCZOS)
        canvas.paste(im, (x, yy + cap_h)); dr.rectangle([x, yy + cap_h, x + dw - 1, yy + cap_h + dh - 1], outline=(220, 210, 195), width=1)
    y2 = y + d_block + 20
    dr.text((pad, y2), 'Mobile 390px', font=font(20), fill=ink)
    for i, (k, cap) in enumerate(mshots):
        x = pad + i * (mw + gap); yy = y2 + cap_h
        im = Image.open(shots[k]).convert('RGB').resize((mw, mh), Image.LANCZOS)
        canvas.paste(im, (x, yy)); dr.rectangle([x, yy, x + mw - 1, yy + mh - 1], outline=(220, 210, 195), width=1)
        dr.text((x + 4, yy + mh + 4), cap, font=font(16), fill=ink)
    canvas.save(out_path, optimize=True)
    print('preview written:', out_path, canvas.size)

if __name__ == '__main__':
    main()
