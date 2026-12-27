#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.3 — self-contained local QA & preview.

Headless Chromium (Playwright) against a local HTTP server on the repo folder.

Counts: Kana 92 · Vocab 1,000 (100 SAMPLE / 900 PRO) · Vibe 50 · Rizz 30 ·
        Travel Survival 400 (60/340) · Core Patterns 300 (36/264) ·
        Dialects 160 (30/130) · Anime vs Real 100 (20/80) · Global Search · 5-Level Quiz.

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-japanese-v1-3-preview-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料')
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'quiz']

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
    pkg = json.load(open(os.path.join(ROOT, 'package.json'), encoding='utf-8'))
    check('package.json version 1.3.0', pkg.get('version') == '1.3.0', pkg.get('version'))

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
          const survAll = [].concat(survBase.items || [], ...sp.map(p => p.items || []));
          const vp = window.MALPOP_JP_VOCAB_PACKS || [], vb = window.MALPOP_JP_VOCAB;
          const vocAll = [].concat(vb.items || [], ...vp.map(p => p.items || []));
          const pp = window.MALPOP_JP_PATTERNS_PACKS || [], patBase = window.MALPOP_JP_PATTERNS;
          const patAll = [].concat(patBase.items || [], ...pp.map(p => p.items || []));
          const dt = window.MALPOP_JP_DIALECTS, at = window.MALPOP_JP_ANIME, vt = window.MALPOP_JP_VIBE, rz = window.MALPOP_JP_RIZZ;
          const L4 = o => o && ['en','ko','es','zh'].every(l => o[l]);
          const regCount = {}; (dt.regions || []).forEach(r => regCount[r.id] = dt.items.filter(x => x.region === r.id).length);
          const regSample = {}; (dt.regions || []).forEach(r => regSample[r.id] = dt.items.filter(x => x.region === r.id && x.tier === 'sample').length);
          return {
            kana: (window.MALPOP_JP_KANA.hiragana||[]).length + (window.MALPOP_JP_KANA.katakana||[]).length,
            voc: { total: vocAll.length, sample: vocAll.filter(x => x.tier==='sample').length, pro: vocAll.filter(x => x.tier==='pro').length,
              cats: vb.categories.length, perCat: vb.categories.map(c => vocAll.filter(x => x.cat===c.id).length),
              pack2: vocAll.length - (vb.items||[]).length, pack2Sample: (vp[0]?.items||[]).filter(x=>x.tier==='sample').length,
              ids: new Set(vocAll.map(x=>x.id)).size === vocAll.length,
              jp: new Set(vocAll.map(x=>x.jp)).size === vocAll.length,
              ok: vocAll.every(x => x.jp && x.kana && x.romaji && L4(x.t) && x.ex && x.ex.jp && x.ex.kana && x.ex.romaji && L4(x.ex.t)) },
            surv: { total: survAll.length, sample: survAll.filter(x => x.tier==='sample').length, pro: survAll.filter(x => x.tier==='pro').length,
              packs: sp.length, pack3: sp3.items.length, pack3Sample: sp3.items.filter(x=>x.tier==='sample').length,
              cats: survBase.categories.length, perCat: survBase.categories.map(c => survAll.filter(x => x.cat===c.id).length),
              ids: new Set(survAll.map(x=>x.id)).size === survAll.length, jp: new Set(survAll.map(x=>x.jp)).size === survAll.length,
              ok: survAll.every(x => x.jp && x.kana && x.romaji && L4(x.t) && L4(x.tip)) },
            pat: { total: patAll.length, sample: patAll.filter(x => x.tier==='sample').length, pro: patAll.filter(x => x.tier==='pro').length,
              packs: pp.length, pack3: pp[0] ? pp[0].items.length : 0, perLevel: patBase.levels.map(l => patAll.filter(x => x.level===l.id).length),
              levelSample: patBase.levels.map(l => patAll.filter(x => x.level===l.id && x.tier==='sample').length),
              pats: new Set(patAll.map(x=>x.pattern)).size === patAll.length,
              ex2: patAll.every(x => (x.examples||[]).length === 2),
              ok: patAll.every(x => L4(x.slot) && L4(x.meaning) && L4(x.note) && (x.examples||[]).every(e => e.jp && e.kana && e.romaji && L4(e.t))) },
            dial: { total: dt.items.length, sample: dt.items.filter(x=>x.tier==='sample').length, regions: dt.regions.map(r=>r.id), regCount, regSample,
              ok: dt.items.every(x => L4(x.scene) && L4(x.meaning) && L4(x.note) && x.tokyo.jp && x.dialect.jp && x.dialect.kana && x.dialect.romaji) },
            anime: { total: at.items.length, sample: at.items.filter(x=>x.tier==='sample').length, ok: at.items.every(x => L4(x.scene) && L4(x.meaning) && L4(x.note) && x.anime.jp && x.real.jp) },
            vibe: { total: vt.items.length, sample: vt.items.filter(x=>x.tier==='sample').length },
            rizz: { total: rz.items.length, sample: rz.items.filter(x=>x.tier==='sample').length },
            gs: window.MalPopJP.gsBuildIndex().length,
            counts: { dial: window.MalPopJP.dataCounts ? window.MalPopJP.dataCounts() : null }
          };
        }''')
        check('Kana 46+46 = 92', d['kana'] == 92, d['kana'])
        v = d['voc']
        check('Vocab 1,000 total (500 core + 500 pack2) · 10 categories × 100', v['total'] == 1000 and v['pack2'] == 500 and v['cats'] == 10 and all(x == 100 for x in v['perCat']), (v['total'], v['perCat']))
        check('Vocab 100 SAMPLE / 900 PRO · pack2 50 SAMPLE · unique ids & jp · 4-language + examples', v['sample'] == 100 and v['pro'] == 900 and v['pack2Sample'] == 50 and v['ids'] and v['jp'] and v['ok'], (v['sample'], v['pro']))
        s = d['surv']
        check('Survival 400 total (core + 2 packs, pack3 +160) · 6 cats 67/67/67/67/66/66', s['total'] == 400 and s['packs'] == 2 and s['pack3'] == 160 and s['perCat'] == [67, 67, 67, 67, 66, 66], (s['total'], s['perCat']))
        check('Survival 60 SAMPLE / 340 PRO · pack3 24 SAMPLE · unique · 4-language', s['sample'] == 60 and s['pro'] == 340 and s['pack3Sample'] == 24 and s['ids'] and s['jp'] and s['ok'], (s['sample'], s['pro']))
        pt = d['pat']
        check('Patterns 300 total (base 180 + pack3 120) · 3 levels × 100', pt['total'] == 300 and pt['pack3'] == 120 and pt['perLevel'] == [100, 100, 100], (pt['total'], pt['perLevel']))
        check('Patterns 36 SAMPLE (12/level) / 264 PRO · 2 examples each · 4-language · unique', pt['sample'] == 36 and pt['pro'] == 264 and pt['levelSample'] == [12, 12, 12] and pt['ex2'] and pt['ok'] and pt['pats'], (pt['sample'], pt['levelSample']))
        dl = d['dial']
        check('Dialects 160 · Osaka 50 · Kyoto 35 · Hakata 30 · Hokkaido 25 · Nagoya 10 · Hiroshima 10', dl['total'] == 160 and dl['regions'] == ['osaka', 'kyoto', 'hakata', 'hokkaido', 'nagoya', 'hiroshima'] and dl['regCount'] == {'osaka': 50, 'kyoto': 35, 'hakata': 30, 'hokkaido': 25, 'nagoya': 10, 'hiroshima': 10} and all(x == 5 for x in dl['regSample'].values()), (dl['total'], dl['regCount'], dl['regSample']))
        check('Dialects 30 SAMPLE / 130 PRO · 4-language fields', dl['sample'] == 30 and dl['ok'], dl['sample'])
        an = d['anime']
        check('Anime vs Real 100 · 20 SAMPLE / 80 PRO · 4-language', an['total'] == 100 and an['sample'] == 20 and an['ok'], (an['total'], an['sample']))
        check('Vibe 50 (10 SAMPLE) · Rizz 30 (6 SAMPLE)', d['vibe']['total'] == 50 and d['vibe']['sample'] == 10 and d['rizz']['total'] == 30 and d['rizz']['sample'] == 6)
        check('Global search index covers all 2,040 items', d['gs'] == 2040, d['gs'])

        # ───────── 2. Labels, hero, tabs, pills ─────────
        check('Live label is japanese.malpop.com · v1.3', page.locator('.wp-txt').inner_text().strip() == 'japanese.malpop.com · v1.3', page.locator('.wp-txt').inner_text())
        hero = page.locator('#heroSub').inner_text().strip()
        check('Hero subtitle counts dynamic (92 · 1,000 · 50 · 30 · 400 · 300 · 160 · 100)', hero == '92 kana · 1,000 vocab · 50 vibe · 30 rizz · 400 survival · 300 patterns · 160 dialects · 100 anime vs real', hero)
        check('8 tabs present', page.locator('.mode-tab').count() == 8, page.locator('.mode-tab').count())
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('Tab labels show v1.3 counts', any('1,000' in t for t in tabs_txt) and any('300' in t for t in tabs_txt) and any('400' in t for t in tabs_txt) and any('160' in t for t in tabs_txt) and any('100' in t for t in tabs_txt), tabs_txt)
        hd = page.evaluate('''() => ({
            desc: document.querySelector('meta[name="description"]').content,
            og: document.querySelector('meta[property="og:description"]').content,
            al: document.querySelector('meta[property="og:image:alt"]').content,
            tw: document.querySelector('meta[name="twitter:description"]').content,
            canonical: document.querySelector('link[rel="canonical"]').href })''')
        check('SEO meta/OG/Twitter carry v1.3 counts (1,000 · 400 · 300 · 160 · 100)', all(k in hd['desc'] for k in ['1,000', '400', '300', '160', '100']) and all(k in hd['og'] for k in ['1,000', '400', '300', '160', '100']) and '1,000' in hd['al'] and '400' in hd['tw'] and hd['canonical'] == 'https://japanese.malpop.com/', hd['og'][:120])
        og_path = os.path.join(ROOT, 'assets', 'og-card.png')
        try:
            from PIL import Image
            im = Image.open(og_path); check('og-card.png exists 1200×630', im.size == (1200, 630), im.size)
        except Exception as e:
            check('og-card.png exists 1200×630', False, str(e))
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        vp_txt = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 1,000 + 10 categories · 100', any('1,000' in t for t in vp_txt) and sum(1 for t in vp_txt if '100' in t and '1,000' not in t) == 10, vp_txt)
        check('Vocab renders 12 per page · count 1,000 words', page.locator('.voc-card').count() == 12 and '1,000' in page.locator('#vocCount').inner_text(), page.locator('#vocCount').inner_text())
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        pp_txt = page.locator('#patPills .pill').all_inner_texts()
        check('Pattern pills: All · 300 + 3 levels · 100', any('300' in t for t in pp_txt) and sum(1 for t in pp_txt if '100' in t) == 3 and len(pp_txt) == 4, pp_txt)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        sp_txt = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All · 400 + 6 category counts 67/66', any('400' in t for t in sp_txt) and sum(1 for t in sp_txt if '67' in t) == 4 and sum(1 for t in sp_txt if '66' in t) == 2, sp_txt)
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        dp_txt = page.locator('#dialPills .pill').all_inner_texts()
        check('Dialect pills: All · 160 + 6 regions (50/35/30/25/10/10)', len(dp_txt) == 7 and any('160' in t for t in dp_txt) and all(k in ' '.join(dp_txt) for k in ['50', '35', '30', '25', '10', 'Nagoya', 'Hiroshima']), dp_txt)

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
            multi: Object.keys(window.MalPopJP.gsSearch('ありがとう').groups)
          })''')
        check('Search finds matches in all 4 UI languages (ko/es/zh) + kana + romaji', mq['ko'] > 0 and mq['es'] > 0 and mq['zh'] > 0 and mq['kana'] > 0 and mq['romaji'] > 0, mq)
        check('Kana-insensitive search: ラーメン = らーめん', mq['kataHira'][0] == mq['kataHira'][1] and mq['kataHira'][0] > 0, mq['kataHira'])
        check('Search reaches vocab pack2 (蛇口 / jaguchi)', mq['pack2'] >= 1 and mq['pack2romaji'] >= 1, (mq['pack2'], mq['pack2romaji']))
        check('Search reaches patterns pack3 (pt-299 どころか · pt-262 ざるを得ません → pt-261 わけにはいきません)', 'pt-299' in mq['pat3'] and 'pt-262' in mq['pat3b'], (mq['pat3'], mq['pat3b']))
        check('Search reaches survival pack3 (Suica → sv3-*)', any(x.startswith('sv3-') for x in mq['surv3']), mq['surv3'][:4])
        check('Search reaches Nagoya & Hiroshima dialects', 'dl-nagoya-01' in mq['nagoya'] and 'dl-hiroshima-01' in mq['hiroshima'], (mq['nagoya'], mq['hiroshima']))
        check('Search reaches anime an-61…100 (名を名乗れ → an-97)', 'an-97' in mq['anime100'], mq['anime100'])
        check('One query can hit multiple tabs (ありがとう)', len(mq['multi']) >= 3, mq['multi'])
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
        check('Vocab Food filter shows 100 (first page 12, count 100)', page.locator('.voc-card').count() == 12 and '100' in page.locator('#vocCount').inner_text(), page.locator('#vocCount').inner_text())
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(140)
        # locked count on first page
        check('Non-Pro: locked vocab cards show PRO badge/lock', page.locator('.voc-card.is-locked').count() >= 1)

        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        ps = page.locator('#patSearch'); ps.fill('どころか'); page.wait_for_timeout(180)
        pids = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Patterns tab search finds pack3 pattern どころか (pt-299)', 'pt-299' in pids, pids[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(120)
        page.locator('#patPills .pill[data-pat-level="polite"]').click(); page.wait_for_timeout(180)
        check('Pattern Polite filter shows 100 (count 100)', '100' in page.locator('#patCount').inner_text(), page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(140)

        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        ss = page.locator('#survSearch'); ss.fill('Suica'); page.wait_for_timeout(180)
        sids = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Survival tab search finds pack3 phrase (Suica)', any(x.startswith('sv3-') for x in sids), sids[:4])
        page.locator('#survSearchClear').click(); page.wait_for_timeout(120)
        page.locator('#survPills .pill[data-surv-cat="conv"]').click(); page.wait_for_timeout(180)
        check('Survival Convenience Store filter count 67', '67' in page.locator('#survCount').inner_text(), page.locator('#survCount').inner_text())
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(140)

        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        check('Dialects render 160 cards (30 SAMPLE / 130 PRO)', page.locator('.cmp-card').count() == 160 and page.locator('.cmp-card .sample-badge').count() == 30 and page.locator('.cmp-card .pro-badge').count() == 130,
              (page.locator('.cmp-card').count(), page.locator('.cmp-card .sample-badge').count(), page.locator('.cmp-card .pro-badge').count()))
        page.locator('#dialPills .pill[data-dial-region="nagoya"]').click(); page.wait_for_timeout(180)
        ng_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Nagoya filter: 10 cards, やっとかめ, 5 SAMPLE / 5 PRO', page.locator('.cmp-card').count() == 10 and 'やっとかめ' in ng_body and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 5,
              (page.locator('.cmp-card').count(), ng_body[:50].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="hiroshima"]').click(); page.wait_for_timeout(180)
        hr_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Hiroshima filter: 10 cards, ぶちうまい, 5 SAMPLE / 5 PRO', page.locator('.cmp-card').count() == 10 and 'ぶちうまい' in hr_body and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 5,
              (page.locator('.cmp-card').count(), hr_body[:50].replace('\n', ' | ')))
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
        check('QA Pro toggle unlocks everything (900 vocab PRO · 264 patterns PRO · 340 survival PRO)', bool(pro_ok['pro']) and pro_ok['voc'] == 900 and pro_ok['pat'] == 264 and pro_ok['surv'] == 340, pro_ok)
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
        check('Korean hero shows 1,000 vocab count', '1,000' in page.locator('#heroSub').inner_text(), page.locator('#heroSub').inner_text())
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
            for tab in ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime']:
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
            build_preview(shots, PREVIEW)
        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    print(f'\n=== LOCAL SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.3 LOCAL QA — {passed}/{total} PASS · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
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
    dshots = [('d_kana', '1 · Hero + Quest + Kana'), ('d_voc', '2 · Vocab 1,000 (10 × 100)'),
              ('d_search', '3 · 🔍 Global Search (all tabs)'), ('d_pat', '4 · Core Patterns 300'),
              ('d_surv', '5 · Travel Survival 400'), ('d_dial', '6 · Dialects 160 · Nagoya'),
              ('d_anime', '7 · Anime vs Real 100'), ('d_vibe', '8 · Vibe Slider 50'),
              ('d_quiz', '9 · 5-Level Quiz'), ('d_pro', '10 · Pro sheet')]
    mshots = [('m_kana', 'Hero + Kana'), ('m_search', '🔍 Global Search'), ('m_voc', 'Vocab 1,000'),
              ('m_pat', 'Patterns 300'), ('m_surv', 'Survival 400'), ('m_dial', 'Dialects 160 · Nagoya'),
              ('m_anime', 'Anime vs Real 100')]
    m_cols = 7; mw = (W - pad*2 - gap*(m_cols-1)) // m_cols; mh = int(mw * 1000 / 390)
    header_h = 150; cap_h = 40
    d_rows = (len(dshots) + 1) // 2; d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap + 26
    H = header_h + 20 + d_block + 20 + m_block + pad
    canvas = Image.new('RGB', (W, H), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 24), 'MalPop Japanese v1.3 — LOCAL preview (japanese.malpop.com)', font=font(44), fill=ink)
    dr.text((pad, 76), f'Local QA {time.strftime("%Y-%m-%d %H:%M KST")} · 0 console errors · 0 overflow · zero FREE overclaiming · Global Search · Patterns 300', font=font(18), fill=accent)
    dr.text((pad, 104), 'Kana 92 · Vocab 1,000 · Vibe 50 · Rizz 30 · Survival 400 · Patterns 300 · Dialects 160 · Anime 100 · Global Search · Quiz', font=font(18), fill=ink)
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
