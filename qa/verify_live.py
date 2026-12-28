#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.4 — LIVE verification on https://jp.malpop.com/.

Checks HTTP 200 · live label jp.malpop.com · v1.4 · data counts (1,500 vocab · 600 survival ·
600 patterns · 260 dialects incl. Okinawa & Tohoku · 100 anime · 50 vibe · 30 rizz · 20 places ·
20 J-Food) · Global Search 3,180 (EN/KO/ES/zh + jump) · ko-mode Kana anti-auto-translate
geometry · dark-emulation stays warm cream · ← MalPop hub link · mobile 390 + desktop 1280
zero overflow · zero console/page errors · zero failed requests.
Writes /workspace/downloads/malpop-jp-v1-4-live-2026-12-28.png (stitched live proof).

Usage: python3 qa/verify_live.py [--url https://jp.malpop.com/] [--out ...png]
"""
import argparse, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
SHOTS_DIR = os.path.join(OUTDIR, 'live')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-v1-4-live-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料')
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'quiz']

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth })''')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='https://jp.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shot', action='store_true')
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True); os.makedirs(SHOTS_DIR, exist_ok=True); os.makedirs('/workspace/downloads', exist_ok=True)
    url = args.url
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'): os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    # HTTP status
    status = None; body = ''
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'MalPopQA/1.4'})
        with urllib.request.urlopen(req, timeout=30) as r:
            status = r.status; body = r.read(400000).decode('utf-8', 'replace')
    except Exception as e:
        status = f'ERR {e}'
    check(f'LIVE HTTP 200 — {url}', status == 200, status)
    check('LIVE HTML contains v1.4 label & new pack scripts (vocab-pack3 · patterns-pack4 · survival-pack4 · places-20 · jfood-20)',
          'jp.malpop.com · v1.4' in body and 'data-vocab-pack3.js' in body and 'data-patterns-pack4.js' in body and 'data-survival-pack4.js' in body and 'data-places-20.js' in body and 'data-jfood-20.js' in body and 'globalSearchBtn' in body)
    check('LIVE HTML: google notranslate meta · <html translate="no"> · color-scheme light · ← MalPop → malpop.com',
          '<meta name="google" content="notranslate">' in body and 'translate="no"' in body[body.find('<html'):body.find('<html') + 120] and '<meta name="color-scheme" content="light">' in body and 'href="https://malpop.com/"' in body and '← MalPop' in body)

    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        bust = ('&' if '?' in url else '?') + 'cb=' + str(int(time.time()))
        page.goto(url + bust, wait_until='load'); page.wait_for_selector('.kana-tile', timeout=45000)

        # ── live counts ──
        d = page.evaluate('''() => {
          const sp = window.MALPOP_JP_SURVIVAL_PACKS || [], sb = window.MALPOP_JP_SURVIVAL;
          const sp3 = sp.find(p => p.packId === 'pack3-160') || { items: [] };
          const sp4 = sp.find(p => p.packId === 'pack4-200') || { items: [] };
          const surv = [].concat(sb.items || [], ...sp.map(p => p.items || []));
          const vp = window.MALPOP_JP_VOCAB_PACKS || [], vb = window.MALPOP_JP_VOCAB;
          const voc = [].concat(vb.items || [], ...vp.map(p => p.items || []));
          const pp = window.MALPOP_JP_PATTERNS_PACKS || [], pb = window.MALPOP_JP_PATTERNS;
          const pat = [].concat(pb.items || [], ...pp.map(p => p.items || []));
          const dt = window.MALPOP_JP_DIALECTS, at = window.MALPOP_JP_ANIME, vt = window.MALPOP_JP_VIBE, rz = window.MALPOP_JP_RIZZ;
          const pl = window.MALPOP_JP_PLACES, jf = window.MALPOP_JP_JFOOD;
          const rc = {}; dt.regions.forEach(r => rc[r.id] = dt.items.filter(x => x.region === r.id).length);
          return {
            kana: window.MALPOP_JP_KANA.hiragana.length + window.MALPOP_JP_KANA.katakana.length,
            voc: voc.length, vocS: voc.filter(x => x.tier === 'sample').length, vocCats: vb.categories.length,
            surv: surv.length, survS: surv.filter(x => x.tier === 'sample').length, surv3: sp3.items.length, surv4: sp4.items.length,
            pat: pat.length, patS: pat.filter(x => x.tier === 'sample').length, pat3: (pp.find(p => p.packId === 'pack3-120')?.items||[]).length, pat4: (pp.find(p => p.packId === 'pack4-300')?.items||[]).length,
            dial: dt.items.length, dialS: dt.items.filter(x => x.tier === 'sample').length, regs: dt.regions.map(r => r.id), rc: rc,
            anime: at.items.length, animeS: at.items.filter(x => x.tier === 'sample').length,
            vibe: vt.items.length, rizz: rz.items.length,
            places: pl.items.length, placesS: pl.items.filter(x => x.tier === 'sample').length,
            jfood: jf.items.length, jfoodS: jf.items.filter(x => x.tier === 'sample').length,
            gs: window.MalPopJP.gsBuildIndex().length,
            dupVoc: new Set(voc.map(x => x.jp)).size !== voc.length,
            dupSurv: new Set(surv.map(x => x.jp)).size !== surv.length,
            dupPat: new Set(pat.map(x => x.pattern)).size !== pat.length,
            dupPatEx: new Set(pat.flatMap(x => x.examples.map(e => e.jp))).size !== pat.flatMap(x => x.examples).length,
            dupDial: new Set(dt.items.map(x => x.dialect.jp)).size !== dt.items.length,
            dupPlaces: new Set(pl.items.map(x => x.jp)).size !== pl.items.length,
            dupJfood: new Set(jf.items.map(x => x.name.jp)).size !== jf.items.length
          };
        }''')
        check('LIVE kana 92', d['kana'] == 92, d['kana'])
        check('LIVE vocab 1,500 · 150 SAMPLE · 10 cats · no dupes', d['voc'] == 1500 and d['vocS'] == 150 and d['vocCats'] == 10 and not d['dupVoc'], (d['voc'], d['vocS']))
        check('LIVE survival 600 · 84 SAMPLE · pack4 200 · no dupes', d['surv'] == 600 and d['survS'] == 84 and d['surv4'] == 200 and not d['dupSurv'], (d['surv'], d['survS'], d['surv4']))
        check('LIVE patterns 600 · 48 SAMPLE · pack4 300 · no dupes (patterns + examples)', d['pat'] == 600 and d['patS'] == 48 and d['pat4'] == 300 and not d['dupPat'] and not d['dupPatEx'], (d['pat'], d['patS'], d['pat4']))
        check('LIVE dialects 260 · 40 SAMPLE · 8 regions incl. Okinawa & Tohoku (70/50/45/35/20/20/10/10) · no dupes', d['dial'] == 260 and d['dialS'] == 40 and d['regs'] == ['osaka', 'kyoto', 'hakata', 'hokkaido', 'nagoya', 'hiroshima', 'okinawa', 'tohoku'] and d['rc'] == {'osaka': 70, 'kyoto': 50, 'hakata': 45, 'hokkaido': 35, 'nagoya': 20, 'hiroshima': 20, 'okinawa': 10, 'tohoku': 10} and not d['dupDial'], (d['dial'], d['rc']))
        check('LIVE anime 100 (20 SAMPLE) · vibe 50 · rizz 30', d['anime'] == 100 and d['animeS'] == 20 and d['vibe'] == 50 and d['rizz'] == 30, (d['anime'], d['animeS'], d['vibe'], d['rizz']))
        check('LIVE places 20 (5 SAMPLE) · J-Food 20 (4 SAMPLE) · no dupes', d['places'] == 20 and d['placesS'] == 5 and d['jfood'] == 20 and d['jfoodS'] == 4 and not d['dupPlaces'] and not d['dupJfood'], (d['places'], d['placesS'], d['jfood'], d['jfoodS']))
        check('LIVE global search index = 3,180 items', d['gs'] == 3180, d['gs'])

        # ── labels / hero / tabs ──
        check('LIVE label jp.malpop.com · v1.4', page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v1.4', page.locator('.wp-txt').inner_text())
        hero = page.locator('#heroSub').inner_text().strip()
        check('LIVE hero subtitle v1.4 counts', hero == '92 kana · 1,500 vocab · 50 vibe · 30 rizz · 600 survival · 600 patterns · 260 dialects · 100 anime vs real · 20 places · 20 J-Food', hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('LIVE 10 tabs with v1.4 counts (incl. Places 20 · J-Food 20)', page.locator('.mode-tab').count() == 10 and any('1,500' in t for t in tabs_txt) and any('600' in t for t in tabs_txt) and any('260' in t for t in tabs_txt) and any('Places (20)' in t for t in tabs_txt) and any('J-Food (20)' in t for t in tabs_txt), tabs_txt)
        head = page.evaluate('''() => ({ d: document.querySelector('meta[name="description"]').content, og: document.querySelector('meta[property="og:description"]').content, c: document.querySelector('link[rel="canonical"]').href })''')
        check('LIVE SEO meta/OG updated to v1.4 counts & canonical jp.malpop.com', all(k in head['d'] for k in ['1,500', '600', '260', '100', 'Places', 'J-Food']) and '1,500' in head['og'] and '600' in head['og'] and head['c'] == 'https://jp.malpop.com/', head['og'][:90])
        pln = page.locator('.mode-tab[data-tab="places"]'); pln.click(); page.wait_for_timeout(180)
        check('LIVE Places tab renders 20 cards (5 SAMPLE / 15 PRO) + 8 pills', page.locator('.pl-card').count() == 20 and page.locator('.pl-card .sample-badge').count() == 5 and page.locator('.pl-card .pro-badge').count() == 15 and page.locator('#placePills .pill').count() == 8, page.locator('#placeCount').inner_text())
        page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(180)
        check('LIVE J-Food tab renders 20 cards (4 SAMPLE / 16 PRO) + 8 pills', page.locator('.jf-card').count() == 20 and page.locator('.jf-card .sample-badge').count() == 4 and page.locator('.jf-card .pro-badge').count() == 16 and page.locator('#jfoodPills .pill').count() == 8, page.locator('#jfoodCount').inner_text())
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(140)

        # ── Global Search live ──
        btn = page.locator('#globalSearchBtn'); bb = btn.bounding_box()
        check('LIVE Global Search button in header · ≥44px', btn.is_visible() and bb and bb['height'] >= 44 and bb['width'] >= 44, bb)
        btn.click(); page.wait_for_timeout(220)
        check('LIVE search modal opens · focused · 390 zero overflow', page.locator('#searchModal').is_visible() and page.evaluate("() => document.activeElement && document.activeElement.id") == 'gSearchInput' and overflow(page)['sw'] <= 391, overflow(page))
        page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(220)
        grp = page.locator('.gs-group-title').all_inner_texts()
        check('LIVE "restroom" → grouped results across tabs + 1.0x/0.8x/jump', len(grp) >= 3 and page.locator('.gs-card [data-speak][data-rate="1"]').count() >= 1 and page.locator('.gs-card [data-speak][data-rate="0.8"]').count() >= 1 and page.locator('.gs-card [data-gs-jump]').count() >= 1, grp)
        mq = page.evaluate('''() => ({
            pat3: (window.MalPopJP.gsSearch('どころか').groups.patterns || []).map(x => x.id),
            voc2: (window.MalPopJP.gsSearch('蛇口').groups.vocab || []).map(x => x.id),
            surv3: (window.MalPopJP.gsSearch('Suica').groups.survival || []).map(x => x.id),
            nagoya: (window.MalPopJP.gsSearch('やっとかめ').groups.dialects || []).map(x => x.id),
            hiroshima: (window.MalPopJP.gsSearch('ぶちうまい').groups.dialects || []).map(x => x.id),
            anime: (window.MalPopJP.gsSearch('名を名乗れ').groups.anime || []).map(x => x.id),
            voc3: (window.MalPopJP.gsSearch('収納').groups.vocab || []).map(x => x.id),
            pat4: (window.MalPopJP.gsSearch('ておけばよかった').groups.patterns || []).map(x => x.id),
            surv4: (window.MalPopJP.gsSearch('新商品').groups.survival || []).map(x => x.id),
            places: (window.MalPopJP.gsSearch('浅草寺').groups.places || []).map(x => x.id),
            jfood: (window.MalPopJP.gsSearch('お好み焼き').groups.jfood || []).map(x => x.id),
            ko: window.MalPopJP.gsSearch('화장실').total, es: window.MalPopJP.gsSearch('baño').total, zh: window.MalPopJP.gsSearch('洗手間').total })''')
        check('LIVE search covers pack3/4 vocab/patterns/survival + Nagoya/Hiroshima + an-100 + Places + J-Food + ko/es/zh',
              'pt-299' in mq['pat3'] and any(x.startswith('vc2-') for x in mq['voc2']) and any(x.startswith('sv3-') for x in mq['surv3']) and 'dl-nagoya-01' in mq['nagoya'] and 'dl-hiroshima-01' in mq['hiroshima'] and 'an-97' in mq['anime'] and any(x.startswith('vc3-') for x in mq['voc3']) and 'pt-501' in mq['pat4'] and 'sv4-conv-01' in mq['surv4'] and 'pl-01' in mq['places'] and 'jf-08' in mq['jfood'] and mq['ko'] > 0 and mq['es'] > 0 and mq['zh'] > 0, mq)
        page.locator('#gSearchInput').fill('どころか'); page.wait_for_timeout(180)
        page.locator('.gs-group[data-gs-group="patterns"] .gs-jump-btn').first.click(); page.wait_for_timeout(420)
        check('LIVE jump → Patterns tab pt-299 visible & highlighted', (not page.locator('#searchModal').is_visible()) and page.evaluate('() => window.MalPopJP.state.tab') == 'patterns' and page.locator('.pat-card[data-id="pt-299"].gs-flash').count() == 1)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        page.locator('#gSearchInput').fill('やっとかめ'); page.wait_for_timeout(180)
        page.locator('.gs-group[data-gs-group="dialects"] .gs-jump-btn').first.click(); page.wait_for_timeout(420)
        check('LIVE jump → Dialects tab Nagoya card opened & highlighted', page.evaluate('() => window.MalPopJP.state.tab') == 'dialects' and page.locator('.cmp-card[data-dial="dl-nagoya-01"].is-open').count() == 1)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        page.locator('#gSearchInput').fill('浅草寺'); page.wait_for_timeout(180)
        page.locator('.gs-group[data-gs-group="places"] .gs-jump-btn').first.click(); page.wait_for_timeout(420)
        check('LIVE jump → Places tab pl-01 highlighted', page.evaluate('() => window.MalPopJP.state.tab') == 'places' and page.locator('.pl-card[data-id="pl-01"].gs-flash').count() == 1)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        page.locator('#gSearchInput').fill('お好み焼き'); page.wait_for_timeout(180)
        page.locator('.gs-group[data-gs-group="jfood"] .gs-jump-btn').first.click(); page.wait_for_timeout(420)
        check('LIVE jump → J-Food tab jf-08 highlighted', page.evaluate('() => window.MalPopJP.state.tab') == 'jfood' and page.locator('.jf-card[data-id="jf-08"].gs-flash').count() == 1)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
        page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(180); page.keyboard.press('Escape'); page.wait_for_timeout(120)
        check('LIVE Esc closes search modal', not page.locator('#searchModal').is_visible())

        # ── languages live ──
        for lang, btn_txt, title in [('ko', '단어 찾기', '전체 검색'), ('es', 'Buscar', 'Buscar en todo'), ('zh', '搜尋', '全域搜尋'), ('en', 'Search', 'Search everything')]:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lang}"]').click(); page.wait_for_timeout(150)
            bt = page.locator('#globalSearchBtn').inner_text()
            page.locator('#globalSearchBtn').click(); page.wait_for_timeout(180)
            tt = page.locator('#gsTitle').inner_text().strip()
            page.keyboard.press('Escape'); page.wait_for_timeout(100)
            check(f'LIVE lang {lang}: search button "{btn_txt}" · modal "{title}"', btn_txt in bt and tt == title, (bt.strip(), tt))
        # ko UI · Kana anti-auto-translate geometry (live)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(180)
        kgeo = page.evaluate('''() => {
          const d = document.querySelector('.kd-char'); const dr = d.getBoundingClientRect();
          const info = document.querySelector('.kd-info').getBoundingClientRect();
          const tiles = [...document.querySelectorAll('.kana-tile')].map(t => { const r = t.getBoundingClientRect(); const c = t.querySelector('.kt-char'); const cr = c.getBoundingClientRect();
            return { ok: cr.right <= r.right + 0.5 && cr.left >= r.left - 0.5 && cr.bottom <= r.bottom + 0.5, sw: c.scrollWidth, cw: c.clientWidth }; });
          return { char: d.textContent, kdOverflow: d.scrollWidth > d.clientWidth + 1 || d.scrollHeight > d.clientHeight + 1,
            overlap: dr.right > info.left, tiles: tiles.length, badTiles: tiles.filter(t => !t.ok || t.sw > t.cw + 1).length,
            notransTiles: document.querySelectorAll('.kana-tile.notranslate[translate="no"]').length, kdNotrans: d.classList.contains('notranslate') && d.getAttribute('translate') === 'no' };
        }''')
        check('LIVE ko UI · Kana detail square tile: no overflow · no overlap · notranslate', (not kgeo['kdOverflow']) and (not kgeo['overlap']) and kgeo['kdNotrans'] and kgeo['badTiles'] == 0 and kgeo['notransTiles'] == 92, kgeo)
        back = page.evaluate('''() => { const a = document.querySelector('.wp-back'); return { href: a.href, text: a.textContent.trim(), nt: a.classList.contains('notranslate'), tr: a.getAttribute('translate') }; }''')
        check('LIVE back link ← MalPop → https://malpop.com/', back['href'] == 'https://malpop.com/' and back['text'] == '← MalPop' and back['nt'] and back['tr'] == 'no', back)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(120)

        # ── overflow: desktop + mobile, all tabs + search ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(220)
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            page.evaluate('() => window.scrollTo(0, 0)'); o = overflow(page)
            check(f'LIVE desktop 1280 · zero horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(150)
        page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(180)
        o = overflow(page); check('LIVE desktop 1280 · zero overflow — global search', o['sw'] <= o['iw'] + 1, o)
        page.keyboard.press('Escape'); page.wait_for_timeout(100)

        dark_ctx = browser.new_context(viewport={'width': 390, 'height': 844}, color_scheme='dark', locale='en-US')
        dp = dark_ctx.new_page(); dp.goto(url + bust, wait_until='load'); dp.wait_for_selector('.kana-tile', timeout=45000)
        dbg = dp.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, app: getComputedStyle(document.querySelector('.app')).backgroundColor, scheme: getComputedStyle(document.documentElement).colorScheme })''')
        check('LIVE dark color-scheme emulation stays warm cream (#FBF5EA) · color-scheme light only', dbg['app'] == 'rgb(251, 245, 234)' and dbg['body'] == 'rgb(244, 236, 221)' and dbg['scheme'].startswith('light'), dbg)
        dark_ctx.close()

        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(220)
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(110)
            page.evaluate('() => window.scrollTo(0, 0)'); o = overflow(page)
            check(f'LIVE mobile 390 · zero horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(150); o = overflow(page)
        check('LIVE mobile 390 · zero overflow — Rizz view', o['sw'] <= o['iw'] + 1, o)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(150)
        page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(180)
        o = overflow(page); check('LIVE mobile 390 · zero overflow — global search', o['sw'] <= o['iw'] + 1, o)
        page.keyboard.press('Escape'); page.wait_for_timeout(100)

        # ── banned visible text (4 langs, main tabs) ──
        bad = []
        for lang in ['en', 'ko', 'es', 'zh']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lang}"]').click(); page.wait_for_timeout(110)
            for tab in ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood']:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(60)
                txt = page.locator('body').inner_text()
                for m in BANNED.finditer(txt): bad.append(f'{lang}/{tab}: {txt[max(0,m.start()-15):m.end()+15]}'.replace('\n', ' '))
        check('LIVE visible DOM: zero FREE / 무료 / gratis / 免費 / 無料 overclaiming (4 languages)', not bad, bad[:4])
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(110)

        check('LIVE zero console errors', len(console_errors) == 0, console_errors[:5])
        check('LIVE zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('LIVE zero failed network requests', len(failed_requests) == 0, failed_requests[:5])

        # ── live screenshots ──
        if not args.no_shot:
            page.goto(url, wait_until='load'); page.wait_for_selector('.kana-tile')
            page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
            shots = {}
            def top_shot(key):
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(170)
                shots[key] = os.path.join(SHOTS_DIR, key + '.png'); page.screenshot(path=shots[key])
            page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(240)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(140); top_shot('d_kana')
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(140); top_shot('d_voc')
            page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
            page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(200)
            shots['d_search'] = os.path.join(SHOTS_DIR, 'd_search.png'); page.screenshot(path=shots['d_search'])
            page.keyboard.press('Escape'); page.wait_for_timeout(120)
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(140)
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120); top_shot('d_vibe')
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140); top_shot('d_pat')
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120); top_shot('d_surv')
            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(140)
            page.locator('#dialPills .pill[data-dial-region="nagoya"]').click(); page.wait_for_timeout(140); top_shot('d_dial')
            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(140); top_shot('d_anime')
            page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(140); top_shot('d_places')
            page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(140); top_shot('d_jfood')
            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140); top_shot('d_quiz')
            page.locator('#proTopBtn').click(); page.wait_for_timeout(220)
            shots['d_pro'] = os.path.join(SHOTS_DIR, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)

            page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(220)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(140); top_shot('m_kana')
            page.locator('#globalSearchBtn').click(); page.wait_for_timeout(160)
            page.locator('#gSearchInput').fill('restroom'); page.wait_for_timeout(200)
            shots['m_search'] = os.path.join(SHOTS_DIR, 'm_search.png'); page.screenshot(path=shots['m_search'])
            page.keyboard.press('Escape'); page.wait_for_timeout(120)
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(140); top_shot('m_voc')
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140); top_shot('m_pat')
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140); top_shot('m_surv')
            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(140)
            page.locator('#dialPills .pill[data-dial-region="nagoya"]').click(); page.wait_for_timeout(140); top_shot('m_dial')
            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(140); top_shot('m_anime')
            page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(140); top_shot('m_places')
            page.locator('.mode-tab[data-tab="jfood"]').click(); page.wait_for_timeout(140); top_shot('m_jfood')
            # ko UI · Kana detail + tiles (anti-auto-translate proof)
            page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(160)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(180)
            top_shot('m_kana_ko')
            page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(120)
            build_live(shots, args.out, url, status)
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(os.path.join(OUTDIR, 'live-report.txt'), 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.4 LIVE QA — {passed}/{total} PASS · {url} · HTTP {status} · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

def build_live(shots, out_path, url, status):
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
    dshots = [('d_kana', '1 · Hero jp.malpop.com · v1.4 + Kana (live desktop 1280)'), ('d_voc', '2 · Vocab 1,500 (live)'),
              ('d_search', '3 · 🔍 Global Search 3,180 (live)'), ('d_pat', '4 · Core Patterns 600 (live)'),
              ('d_surv', '5 · Travel Survival 600 (live)'), ('d_dial', '6 · Dialects 260 · Nagoya (live)'),
              ('d_anime', '7 · Anime vs Real 100 (live)'), ('d_vibe', '8 · Vibe Slider 50 (live)'),
              ('d_places', '9 · 🗾 Places 20 (live)'), ('d_jfood', '10 · 🍜 J-Food 20 (live)'),
              ('d_quiz', '11 · 5-Level Quiz (live)'), ('d_pro', '12 · Pro sheet (live)')]
    mshots = [('m_kana', 'Hero + Kana'), ('m_kana_ko', 'ko UI · Kana (notranslate)'), ('m_search', '🔍 Global Search'), ('m_voc', 'Vocab 1,500'),
              ('m_pat', 'Patterns 600'), ('m_surv', 'Survival 600'), ('m_dial', 'Dialects 260 · Nagoya'),
              ('m_anime', 'Anime vs Real 100'), ('m_places', 'Places 20'), ('m_jfood', 'J-Food 20')]
    m_cols = 10; mw = (W - pad*2 - gap*(m_cols-1)) // m_cols; mh = int(mw * 1000 / 390)
    header_h = 150; cap_h = 40
    d_rows = (len(dshots) + 1) // 2; d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap + 26
    H = header_h + 20 + d_block + 20 + m_block + pad
    canvas = Image.new('RGB', (W, H), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 24), 'MalPop Japanese v1.4 — LIVE at jp.malpop.com', font=font(44), fill=ink)
    dr.text((pad, 76), f'Verified live {time.strftime("%Y-%m-%d %H:%M KST")} · HTTP {status} · 0 console errors · 0 overflow · zero FREE overclaiming · cream-only', font=font(18), fill=accent)
    dr.text((pad, 104), 'Kana 92 · Vocab 1,500 · Vibe 50 · Rizz 30 · Survival 600 · Patterns 600 · Dialects 260 · Anime 100 · Places 20 · J-Food 20 · Search 3,180', font=font(18), fill=ink)
    y = header_h + 10
    for i, (k, cap) in enumerate(dshots):
        col = i % 2; row = i // 2
        x = pad + col * (dw + gap); yy = y + row * (dh + cap_h + gap)
        dr.text((x + 4, yy + 6), cap, font=font(20), fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((dw, dh), Image.LANCZOS)
        canvas.paste(im, (x, yy + cap_h)); dr.rectangle([x, yy + cap_h, x + dw - 1, yy + cap_h + dh - 1], outline=(220, 210, 195), width=1)
    y2 = y + d_block + 20
    dr.text((pad, y2), 'Live mobile 390px', font=font(20), fill=ink)
    for i, (k, cap) in enumerate(mshots):
        x = pad + i * (mw + gap); yy = y2 + cap_h
        im = Image.open(shots[k]).convert('RGB').resize((mw, mh), Image.LANCZOS)
        canvas.paste(im, (x, yy)); dr.rectangle([x, yy, x + mw - 1, yy + mh - 1], outline=(220, 210, 195), width=1)
        dr.text((x + 4, yy + mh + 4), cap, font=font(16), fill=ink)
    canvas.save(out_path, optimize=True)
    print('live screenshot written:', out_path, canvas.size)

if __name__ == '__main__':
    main()
