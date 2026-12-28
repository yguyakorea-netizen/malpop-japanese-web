#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.5 — LIVE verification on https://jp.malpop.com/.

Checks HTTP 200 · "built" · live label jp.malpop.com · v1.5 · data counts (3,000 vocab · 600 survival ·
1,000 patterns · 260 dialects · 100 anime · 50 vibe · 30 rizz · 30 places · 30 J-Food · Review SRS ·
Global Search 5,100) · SRS + Vibe Lab Quiz flows · ko Kana geometry · dark stays cream ·
← MalPop hub link · 390 + 1280 zero overflow · zero console/page errors.
Writes /workspace/downloads/malpop-jp-v1-5-live-2026-12-28.png (stitched live proof:
hero with jp.malpop.com · v1.5 + 3,000 vocab · 1,000 patterns · Review Notebook · Vibe Lab Quiz).

Usage: python3 qa/verify_live.py [--url https://jp.malpop.com/] [--out ...png]
"""
import argparse, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
SHOTS_DIR = os.path.join(OUTDIR, 'live')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-v1-5-live-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料')
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'quiz', 'review']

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
    ap.add_argument('--wait-build', type=int, default=0)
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

    deadline = time.time() + max(0, args.wait_build)
    status = None; body = ''
    while True:
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'MalPopQA/1.5', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=30) as r:
                status = r.status; body = r.read(400000).decode('utf-8', 'replace')
        except Exception as e:
            status = f'ERR {e}'; body = ''
        if (isinstance(status, int) and status == 200 and 'v1.5' in body and 'data-places-30.js' in body) or time.time() >= deadline:
            break
        time.sleep(10)
    check(f'LIVE HTTP 200 — {url}', status == 200, status)
    check('LIVE HTML built: v1.5 label · new packs (vocab-pack4/5/6 · patterns-pack5 · places-30 · jfood-30) · globalSearchBtn · Review tab',
          isinstance(status, int) and 'jp.malpop.com · v1.5' in body and all(x in body for x in ['data-vocab-pack4.js', 'data-vocab-pack5.js', 'data-vocab-pack6.js', 'data-patterns-pack5.js', 'data-places-30.js', 'data-jfood-30.js', 'globalSearchBtn', 'id="panel-review"', 'id="vibeSegQuiz"']), status)
    html_tag = body[body.find('<html'):body.find('<html') + 120] if '<html' in body else ''
    check('LIVE HTML: google notranslate · <html translate="no"> · color-scheme light · ← MalPop → malpop.com',
          '<meta name="google" content="notranslate">' in body and 'translate="no"' in html_tag and '<meta name="color-scheme" content="light">' in body and 'href="https://malpop.com/"' in body and '← MalPop' in body)
    check('LIVE HTML meta description v1.5 counts (3,000 · 1,000 · 5,100 · Top 30 · J-Food 30 · Review Notebook)',
          all(k in body.split('<meta name="description"')[1].split('>')[0] for k in ['3,000', '1,000', '5,100', 'Top 30', 'J-Food 30', 'Review Notebook']))
    check('LIVE canonical is https://jp.malpop.com/ and no japanese.malpop.com', 'rel="canonical" href="https://jp.malpop.com/"' in body and 'japanese.malpop.com' not in body)

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        errs = []; perrs = []; failed = []
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: perrs.append(str(e)))
        page.on('requestfailed', lambda r: failed.append(r.url))
        page.goto(url, wait_until='load'); page.wait_for_selector('.kana-tile'); page.wait_for_timeout(500)

        d = page.evaluate('''() => {
          const M = window.MalPopJP, c = M.dataCounts(); const pl = M.placesData(), jf = M.jfoodData();
          const vp = (window.MALPOP_JP_VOCAB_PACKS || []).map(x => ({ id: x.packId, n: x.items.length }));
          const pp = (window.MALPOP_JP_PATTERNS_PACKS || []).map(x => ({ id: x.packId, n: x.items.length }));
          const u = a => new Set(a).size === a.length;
          return { c, vp, pp, plRegions: pl.regions.length, jfCats: jf.categories.length,
            uniqV: u(M.vocabData().items.map(x => x.jp)) && u(M.vocabData().items.map(x => x.ex.jp)),
            uniqP: u(M.patternData().items.map(x => x.pattern)) && u(M.patternData().items.flatMap(x => x.examples.map(e => e.jp))),
            uniqPl: u(pl.items.map(x => x.jp)), uniqJf: u(jf.items.map(x => x.name.jp)),
            gs: M.gsBuildIndex().length,
            wp: document.querySelector('.wp-txt').textContent.trim(),
            hero: document.querySelector('#heroSub').textContent.trim(),
            tabs: [...document.querySelectorAll('.mode-tab')].map(x => x.textContent.trim()) };
        }''')
        c = d['c']
        check('LIVE wp label = jp.malpop.com · v1.5', d['wp'] == 'jp.malpop.com · v1.5', d['wp'])
        check('LIVE hero subtitle 92 kana · 3,000 vocab · 1,000 patterns · 30 places · 30 J-Food',
              all(k in d['hero'] for k in ['92 kana', '3,000 vocab', '1,000 patterns', '600 survival', '30 places', '30 J-Food']), d['hero'])
        check('LIVE vocab 3,000 (300 SAMPLE / 2,700 PRO) · packs +500 ×3 · unique', c['voc'] == 3000 and c['vocS'] == 300 and c['vocP'] == 2700 and [x['n'] for x in d['vp']][-3:] == [500, 500, 500] and d['uniqV'], (c['voc'], c['vocS']))
        check('LIVE patterns 1,000 (60 SAMPLE / 940 PRO) · pack5 400 · unique', c['pat'] == 1000 and c['patS'] == 60 and c['patP'] == 940 and d['pp'][-1]['n'] == 400 and d['uniqP'], (c['pat'], c['patS']))
        check('LIVE places 30 (5/25, 11 regions) · J-Food 30 (4/26, 8 categories) · unique', c['pl'] == 30 and c['plS'] == 5 and c['jf'] == 30 and c['jfS'] == 4 and d['plRegions'] == 11 and d['jfCats'] == 8 and d['uniqPl'] and d['uniqJf'], (c['pl'], c['jf']))
        check('LIVE preserved counts: kana 92 · survival 600 · dialects 260 · anime 100 · vibe 50 · rizz 30',
              c['kana'] == 92 and c['surv'] == 600 and c['dial'] == 260 and c['anime'] == 100 and c['vb'] == 50 and c['rz'] == 30)
        check('LIVE global search index 5,100', d['gs'] == 5100, d['gs'])
        check('LIVE 11 tabs (Vocab 3,000 · Patterns 1,000 · Places 30 · J-Food 30 · 🔁 Review)',
              len(d['tabs']) == 11 and any('3,000' in t for t in d['tabs']) and any('1,000' in t for t in d['tabs']) and any('Places (30)' in t for t in d['tabs']) and any('J-Food (30)' in t for t in d['tabs']) and any('Review' in t for t in d['tabs']), d['tabs'])
        check('LIVE mascot image loaded in hero top', page.evaluate('''() => { const i = document.querySelector('.mascot img'); return !!i && i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().top < 500; }'''))
        check('LIVE broken images 0', page.evaluate('''() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length''') == 0)

        # live SRS flow
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(220)
        page.locator('.voc-card .srs-btn').first.click(); page.wait_for_timeout(220)
        st = page.evaluate('''() => { const M = window.MalPopJP; return { n: M.srsIds().length, due: M.srsDueIds().length, tab: document.getElementById('tab-review').textContent.trim() }; }''')
        check('LIVE SRS: 🔁 adds to Review Notebook (due today) + tab badge', st['n'] >= 1 and st['due'] >= 1 and 'Review (1)' in st['tab'], st)
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(260)
        rq = page.evaluate('''() => { const q = window.MalPopJP.state.rvQ; return q ? { id: q.id, correct: q.correct, nopt: q.options.length } : null; }''')
        check('LIVE Review Notebook shows 4-option SRS card', rq and rq['nopt'] == 4, rq)
        if rq:
            page.locator(f'[data-rv-opt="{rq["correct"]}"]').click(); page.wait_for_timeout(240)
            pc = page.evaluate('''(id) => { const M = window.MalPopJP; const e = M.state.srs[id]; return { box: e.box, diff: e.due - M.srsToday(), ok: !!document.querySelector('.rv-card .qz-feedback.is-ok') }; }''', rq['id'])
            check('LIVE SRS correct answer promotes box 1 → due +3 days', pc['box'] == 1 and pc['diff'] == 3 and pc['ok'], pc)
        # live Vibe Lab Quiz flow
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegQuiz').click(); page.wait_for_timeout(260)
        vq = page.evaluate('''() => ({ vis: !document.getElementById('vibeQuizWrap').hidden, opts: document.querySelectorAll('#vibeQuizBox .vq-opt').length, id: window.MalPopJP.state.vq.q ? window.MalPopJP.state.vq.q.id : null, correct: window.MalPopJP.state.vq.q ? window.MalPopJP.state.vq.q.correct : null })''')
        check('LIVE Vibe Lab Quiz: 3 options', vq['vis'] and vq['opts'] == 3 and vq['id'], vq)
        if vq['id']:
            wrong = [i for i in range(3) if i != vq['correct']][0]
            page.locator(f'#vibeQuizBox [data-vq-opt="{wrong}"]').click(); page.wait_for_timeout(240)
            v2 = page.evaluate('''(id) => { const M = window.MalPopJP; const fb = document.querySelector('#vibeQuizBox .qz-feedback'); return { fb: fb ? fb.className : '', note: !!document.querySelector('#vibeQuizBox .tip-box p'), listen: document.querySelectorAll('#vibeQuizBox .qz-feedback [data-speak]').length, srs: !!M.state.srs['vibe:' + id] }; }''', vq['id'])
            check('LIVE Vibe Lab Quiz wrong → explanation + listening + auto SRS', 'is-no' in v2['fb'] and v2['note'] and v2['listen'] >= 2 and v2['srs'], v2)

        ov = overflow(page)
        check('LIVE Mobile 390×844 overflow 0', ov['sw'] - ov['iw'] <= 1, ov)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(220)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(240)
        kov = page.evaluate('''() => { let bad = 0; document.querySelectorAll('.kana-tile').forEach(t => { const tr = t.getBoundingClientRect(); const c = t.querySelector('.kt-char').getBoundingClientRect(); const r = t.querySelector('.kt-rom').getBoundingClientRect(); const inside = c.left >= tr.left - 1 && c.right <= tr.right + 1 && c.top >= tr.top - 1 && c.bottom <= tr.bottom + 1 && r.left >= tr.left - 1 && r.right <= tr.right + 1 && r.top >= tr.top - 1 && r.bottom <= tr.bottom + 1; const overlap = !(c.bottom <= r.top + 0.5 || r.bottom <= c.top + 0.5); if (!inside || overlap) bad++; }); return { tiles: document.querySelectorAll('.kana-tile').length, bad }; }''')
        check('LIVE ko UI Kana tile overlap 0', kov['tiles'] == 92 and kov['bad'] == 0, kov)
        check('LIVE no banned wording in rendered DOM', not BANNED.search(page.locator('body').inner_text()))
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(180)

        # desktop + dark scheme
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(220)
        ovd = {}
        for tid in TABS:
            page.locator(f'.mode-tab[data-tab="{tid}"]').click(); page.wait_for_timeout(160)
            o = overflow(page); ovd[tid] = o['sw'] - o['iw']
        check('LIVE Desktop 1280×900 overflow 0 on all 11 tabs', all(v <= 1 for v in ovd.values()), ovd)
        light_bg = page.evaluate('''() => ({ b: getComputedStyle(document.body).backgroundColor, h: getComputedStyle(document.documentElement).backgroundColor })''')
        ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='dark')
        p2 = ctx2.new_page(); p2.goto(url, wait_until='load'); p2.wait_for_selector('.kana-tile'); p2.wait_for_timeout(300)
        dk = p2.evaluate('''() => ({ b: getComputedStyle(document.body).backgroundColor, h: getComputedStyle(document.documentElement).backgroundColor })''')
        ctx2.close()
        check('LIVE color_scheme=dark still warm cream', dk == light_bg, (light_bg, dk))
        check('LIVE console errors 0', len(errs) == 0, errs[:3])
        check('LIVE page errors 0', len(perrs) == 0, perrs[:3])
        check('LIVE failed requests 0', len(failed) == 0, failed[:3])

        # ── stitched live proof screenshot ──
        if not args.no_shot:
            page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(150)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(200)
            page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(200)
            shot1 = os.path.join(SHOTS_DIR, 'live_top.png'); page.screenshot(path=shot1)
            # review panel (add a fresh due item so the question is visible)
            page.evaluate('''() => { const M = window.MalPopJP; const id = 'vocab:vc4-food-25'; if (!M.state.srs[id]) M.srsAdd(id, false); M.state.srs[id].due = M.srsToday(); M.selectTab('review'); }''')
            page.wait_for_timeout(300)
            page.evaluate('''() => { const el = document.querySelector('#panel-review .panel-head') || document.querySelector('#panel-review'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }''')
            page.wait_for_timeout(250)
            shot2 = os.path.join(SHOTS_DIR, 'live_review.png'); page.screenshot(path=shot2)
            # vibe quiz panel (answered state with explanation)
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(220)
            page.locator('#vibeSegQuiz').click(); page.wait_for_timeout(260)
            vq2 = page.evaluate('''() => ({ c: window.MalPopJP.state.vq.q ? window.MalPopJP.state.vq.q.correct : null, ans: window.MalPopJP.state.vq.answered })''')
            if vq2['c'] is not None and not vq2['ans']:
                page.locator(f'#vibeQuizBox [data-vq-opt="{vq2["c"]}"]').click(); page.wait_for_timeout(260)
            page.evaluate('''() => { const el = document.querySelector('#panel-vibe .panel-head') || document.querySelector('#panel-vibe'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }''')
            page.wait_for_timeout(250)
            shot3 = os.path.join(SHOTS_DIR, 'live_vibe_quiz.png'); page.screenshot(path=shot3)
            try:
                from PIL import Image
                ims = [Image.open(x).convert('RGB') for x in (shot1, shot2, shot3)]
                w = max(i.width for i in ims); h = sum(i.height for i in ims)
                out = Image.new('RGB', (w, h), (251, 245, 234)); y = 0
                for i in ims:
                    out.paste(i, ((w - i.width) // 2, y)); y += i.height
                out.save(args.out)
            except Exception as e:
                print('stitch failed, copying first shot:', e)
                import shutil; shutil.copyfile(shot1, args.out)
            check('LIVE proof screenshot written', os.path.isfile(args.out) and os.path.getsize(args.out) > 40000, args.out)
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    print(f'\n==== MalPop Japanese v1.5 LIVE QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, 'live_report.txt'), 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.5 live QA · {passed}/{total} PASS\n')
        for n, ok, det in results:
            f.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det else '') + '\n')
    return 0 if passed == total else 1

if __name__ == '__main__':
    sys.exit(main())
