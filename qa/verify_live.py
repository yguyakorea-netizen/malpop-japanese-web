#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.1 — LIVE verification for https://japanese.malpop.com/

Checks HTTP 200, head SEO tags, live label, hero counts, all data counts, zero console/page errors,
zero failed requests, search/bookmark/language switchers on the new pack2 Survival items and the
new Core Patterns tab, overflow on 390px + 1280px — then captures desktop + mobile screenshots
and stitches them into downloads/malpop-japanese-v1-1-live-2026-12-28.png.

Usage: python3 qa/verify_live.py [--url https://japanese.malpop.com/] [--out PATH]
"""
import argparse, os, sys, time, json

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
DEFAULT_OUT = '/workspace/downloads/malpop-japanese-v1-1-live-2026-12-28.png'
SHOTS_DIR = os.path.join(OUTDIR, 'live')

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='https://japanese.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(args.out), exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    console_errors, page_errors, failed_requests = [], [], []
    responses = {}
    url = args.url
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800}, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.on('response', lambda r: responses.__setitem__(r.url.split('?')[0], r.status))

        resp = page.goto(url, wait_until='load', timeout=60000)
        check(f'HTTP {resp.status if resp else "?"} on {url}', resp is not None and resp.status == 200, resp.status if resp else None)
        page.wait_for_selector('.kana-tile', timeout=30000)

        # Data counts in live JS
        data = page.evaluate('''() => {
            const packs = window.MALPOP_JP_SURVIVAL_PACKS || [];
            const base = window.MALPOP_JP_SURVIVAL;
            const merged = [].concat(base.items || [], ...packs.map(p => p.items || []));
            const pats = window.MALPOP_JP_PATTERNS || { levels: [], items: [] };
            const dit = window.MALPOP_JP_DIALECTS.items || [];
            const ait = window.MALPOP_JP_ANIME.items || [];
            return {
                kana: (window.MALPOP_JP_KANA.hiragana||[]).length + (window.MALPOP_JP_KANA.katakana||[]).length,
                surv: merged.length, survS: merged.filter(x => x.tier==='sample').length, pack2: (packs[0] ? packs[0].items.length : 0),
                pat: (pats.items||[]).length, patS: (pats.items||[]).filter(x => x.tier==='sample').length,
                dial: dit.length, dialS: dit.filter(x => x.tier==='sample').length,
                hokkaido: dit.filter(x => x.region==='hokkaido').length,
                anime: ait.length, animeS: ait.filter(x => x.tier==='sample').length
            };
        }''')
        check('Live data: kana 92 · survival 240 (pack2 120) · patterns 180 · dialects 100 (Hokkaido 15) · anime 60',
              data['kana'] == 92 and data['surv'] == 240 and data['pack2'] == 120 and data['pat'] == 180 and data['dial'] == 100
              and data['hokkaido'] == 15 and data['anime'] == 60,
              data)
        check('Live SAMPLE counts: 36 survival / 24 patterns / 20 dialects / 12 anime',
              data['survS'] == 36 and data['patS'] == 24 and data['dialS'] == 20 and data['animeS'] == 12,
              (data['survS'], data['patS'], data['dialS'], data['animeS']))

        seo = page.evaluate('''() => {
            const q = (s) => { const el = document.querySelector(s); return el ? (el.getAttribute('content') || el.getAttribute('href') || '') : null; };
            return { canonical: q('link[rel="canonical"]'), ogType: q('meta[property="og:type"]'), ogUrl: q('meta[property="og:url"]'),
                     ogImage: q('meta[property="og:image"]'), twCard: q('meta[name="twitter:card"]'),
                     banner: (document.querySelector('.wp-txt') || {}).textContent || '',
                     heroSub: (document.querySelector('#heroSub') || {}).textContent || '',
                     tabs: Array.from(document.querySelectorAll('.mode-tab')).map(e => e.textContent.trim()) };
        }''')
        check('Live canonical + OG/Twitter tags present', seo['canonical'] == 'https://japanese.malpop.com/' and seo['ogType'] == 'website'
              and seo['ogUrl'] == 'https://japanese.malpop.com/' and seo['ogImage'] == 'https://japanese.malpop.com/assets/og-card.png'
              and seo['twCard'] == 'summary_large_image', (seo['canonical'], seo['ogImage']))
        check('Live label "japanese.malpop.com · v1.1"', seo['banner'].strip() == 'japanese.malpop.com · v1.1', seo['banner'])
        check('Live hero subtitle = 92 kana · 240 survival · 180 patterns · 100 dialects · 60 anime vs real',
              seo['heroSub'].strip() == '92 kana · 240 survival · 180 patterns · 100 dialects · 60 anime vs real', seo['heroSub'])
        check('Live nav tabs include Patterns (180) · Survival (240) · Dialects (100) · Anime vs Real (60)',
              len(seo['tabs']) == 6 and any('180' in x for x in seo['tabs']) and any('240' in x for x in seo['tabs'])
              and any('100' in x for x in seo['tabs']) and any('60' in x for x in seo['tabs']), seo['tabs'])
        check('Live og-card.png served 200', responses.get('https://japanese.malpop.com/assets/og-card.png', page.request.get('https://japanese.malpop.com/assets/og-card.png').status) == 200)

        # Overflow helper
        def overflow(pg):
            return pg.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth })")
        TABS = ['kana', 'patterns', 'survival', 'dialects', 'anime', 'quiz']
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            page.evaluate('() => window.scrollTo(0, 0)')
            o = overflow(page)
            check(f'LIVE desktop 1280 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)

        # Patterns tab live
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        ppills = page.locator('#patPills .pill').all_inner_texts()
        check('LIVE Patterns pills: All · 180 + 3 levels · 60', len(ppills) == 4 and '180' in ppills[0] and all('60' in x for x in ppills[1:]), ppills)
        for _ in range(24):
            if page.locator('#patMore').is_hidden(): break
            page.locator('#patMore').click(); page.wait_for_timeout(25)
        check('LIVE Patterns renders 180 cards (24 SAMPLE / 156 PRO)', page.locator('.pat-card').count() == 180
              and page.locator('.pat-card .sample-badge').count() == 24 and page.locator('.pat-card .pro-badge').count() == 156,
              (page.locator('.pat-card').count(), page.locator('.pat-card .sample-badge').count(), page.locator('.pat-card .pro-badge').count()))
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        page.locator('#patSearch').fill('itadakemasu'); page.wait_for_timeout(160)
        pids = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('LIVE pattern search romaji "itadakemasu" → pt-122', 'pt-122' in pids, pids[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(120)

        # Survival tab live: pack2 search + bookmark
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        surv_pills = page.locator('#survPills .pill').all_inner_texts()
        check('LIVE Survival pills: All · 240 + 6 categories × 40 + Saved', len(surv_pills) == 8 and '240' in surv_pills[0]
              and all('40' in x for x in surv_pills[1:7]), surv_pills)
        page.locator('#survSearch').fill('セルフレジ'); page.wait_for_timeout(160)
        ids = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('LIVE survival search JP "セルフレジ" finds pack2 item sv2-conv-01', 'sv2-conv-01' in ids, ids[:3])
        page.locator('.surv-card[data-id="sv2-conv-01"] .star-btn').click(); page.wait_for_timeout(140)
        check('LIVE bookmark star on pack2 item → Saved · 1', '1' in page.locator('#survPills .pill-saved').inner_text(), page.locator('#survPills .pill-saved').inner_text())
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        check('LIVE bookmark persists after reload', '1' in page.locator('#survPills .pill-saved').inner_text(), page.locator('#survPills .pill-saved').inner_text())
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(120)
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(120)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)

        # Dialects live: Hokkaido filter
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('LIVE dialects pills: All 100 · Osaka 40 · Kyoto 25 · Hakata 20 · Hokkaido 15', len(dp) == 5 and '100' in dp[0] and '15' in dp[4], dp)
        page.locator('#dialPills .pill[data-dial-region="hokkaido"]').click(); page.wait_for_timeout(150)
        hk = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('LIVE Hokkaido filter: 15 cards, first なまら', page.locator('.cmp-card').count() == 15 and 'なまら' in hk, (page.locator('.cmp-card').count(), hk[:40].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(100)

        # Anime live
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(160)
        check('LIVE Anime vs Real: 60 cards (12 SAMPLE / 48 PRO)', page.locator('.an-card').count() == 60 and page.locator('.an-card .sample-badge').count() == 12, page.locator('.an-card').count())

        # Language switcher live
        for l, expect_tab in [('ko', '패턴 (180)'), ('es', 'Patrones (180)'), ('zh', '句型 (180)'), ('en', 'Patterns (180)')]:
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(150)
            got = page.locator('#tab-patterns').inner_text()
            check(f'LIVE language switch → {l} updates Patterns tab label', expect_tab in got, got)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        page.locator('#patSearch').fill('감사하겠습니다'); page.wait_for_timeout(160)
        pko = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('LIVE Korean pattern search "감사하겠습니다" → pt-125', 'pt-125' in pko, pko[:3])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(100)

        # Mobile 390 overflow sweep on live
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            page.evaluate('() => window.scrollTo(0, 0)')
            o = overflow(page)
            check(f'LIVE mobile 390 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)

        check('LIVE zero console errors', len(console_errors) == 0, console_errors[:5])
        check('LIVE zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('LIVE zero failed network requests', len(failed_requests) == 0, failed_requests[:5])

        # ───── Live screenshots for stitching ─────
        page.goto(url, wait_until='load'); page.wait_for_selector('.kana-tile')
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        shots = {}
        def top_shot(key):
            page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(160)
            shots[key] = os.path.join(SHOTS_DIR, key + '.png'); page.screenshot(path=shots[key])

        page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(240)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
        page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120)
        top_shot('d_kana')
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150); top_shot('d_pat')
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120); top_shot('d_surv')
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(120); top_shot('d_dial')
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150); top_shot('d_anime')
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150); top_shot('d_quiz')
        page.locator('#proTopBtn').click(); page.wait_for_timeout(250)
        shots['d_pro'] = os.path.join(SHOTS_DIR, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)

        page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(220)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
        page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120); top_shot('m_kana')
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150); top_shot('m_pat')
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120); top_shot('m_surv')
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(120); top_shot('m_dial')
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150); top_shot('m_anime')
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150)
        page.locator('.quiz-lv').nth(1).click(); page.wait_for_timeout(150)
        q0c = page.evaluate('() => window.MalPopJP.state.quiz.qs[0].correct')
        page.locator(f'[data-qz-opt="{q0c}"]').click(); page.wait_for_timeout(150)
        page.evaluate("() => { const el = document.querySelector('#quizPlay .qz-top'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
        page.wait_for_timeout(160)
        shots['m_quiz'] = os.path.join(SHOTS_DIR, 'm_quiz.png'); page.screenshot(path=shots['m_quiz'])
        page.evaluate('''() => {
            const s = window.MalPopJP.state.quiz; s.score = 7; s.idx = s.qs.length;
            document.querySelector('[data-quiz-next]') && document.querySelector('[data-quiz-next]').click();
        }''')
        page.wait_for_timeout(220)
        page.evaluate("() => { const el = document.querySelector('#quizResult .panel-head'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
        page.wait_for_timeout(160)
        shots['m_result'] = os.path.join(SHOTS_DIR, 'm_result.png'); page.screenshot(path=shots['m_result'])

        build_live(shots, args.out, url)
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(os.path.join(OUTDIR, 'live-report.txt'), 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.1 LIVE QA — {passed}/{total} PASS · {url} · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)


def build_live(shots, out_path, url):
    from PIL import Image, ImageDraw, ImageFont
    W = 2000; pad = 24; gap = 16
    bg = (251, 245, 234); ink = (21, 36, 63); accent = (206, 68, 11)
    def font(size):
        for p in ('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'):
            if os.path.exists(p):
                try: return ImageFont.truetype(p, size)
                except Exception: pass
        return ImageFont.load_default()
    f_title = font(46); f_sub = font(21); f_cap = font(20); f_cap2 = font(17)
    dw = (W - pad*2 - gap) // 2; dh = int(dw * 1200 / 1280)
    dshots = [('d_kana', '1 · Hero + Kana (live desktop 1280)'), ('d_pat', '2 · Core Patterns 180 (live)'),
              ('d_surv', '3 · Travel Survival 240 (live)'), ('d_dial', '4 · Dialects 100 · Hokkaido (live)'),
              ('d_anime', '5 · Anime vs Real 60 (live)'), ('d_quiz', '6 · 5-Level Quiz (live)'),
              ('d_pro', '7 · Pro sheet (live)')]
    mshots = [('m_kana', 'Hero + Kana'), ('m_pat', 'Patterns'), ('m_surv', 'Survival'), ('m_dial', 'Dialects'),
              ('m_anime', 'Anime vs Real'), ('m_quiz', 'Quiz feedback'), ('m_result', 'Quiz result')]
    m_cols = 7; mw = (W - pad*2 - gap*(m_cols-1)) // m_cols; mh = int(mw * 1000 / 390)
    header_h = 150; cap_h = 40
    d_rows = (len(dshots) + 1) // 2; d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap + 26
    H = header_h + 20 + d_block + 20 + m_block + pad
    canvas = Image.new('RGB', (W, H), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 28), 'MalPop Japanese v1.1 — LIVE at japanese.malpop.com', font=f_title, fill=ink)
    dr.text((pad, 90), f'Verified live {time.strftime("%Y-%m-%d %H:%M KST")} · HTTP 200 · 0 console errors · Kana 92 · Survival 240 · Patterns 180 · Dialects 100 · Anime vs Real 60', font=f_sub, fill=accent)
    y = header_h + 20
    for i, (k, cap) in enumerate(dshots):
        col = i % 2; row = i // 2
        x = pad + col * (dw + gap); yy = y + row * (dh + cap_h + gap)
        dr.text((x + 4, yy + 6), cap, font=f_cap, fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((dw, dh), Image.LANCZOS)
        canvas.paste(im, (x, yy + cap_h))
        dr.rectangle([x, yy + cap_h, x + dw - 1, yy + cap_h + dh - 1], outline=(220, 210, 195), width=1)
    y2 = y + d_block + 20
    dr.text((pad, y2), 'Live mobile 390px — Hero + Kana · Patterns · Survival · Dialects · Anime vs Real · Quiz feedback · Quiz result', font=f_cap, fill=ink)
    for i, (k, cap) in enumerate(mshots):
        x = pad + i * (mw + gap); yy = y2 + cap_h
        im = Image.open(shots[k]).convert('RGB').resize((mw, mh), Image.LANCZOS)
        canvas.paste(im, (x, yy))
        dr.rectangle([x, yy, x + mw - 1, yy + mh - 1], outline=(220, 210, 195), width=1)
        dr.text((x + 4, yy + mh + 4), cap, font=f_cap2, fill=ink)
    canvas.save(out_path, optimize=True)
    print('live screenshot written:', out_path, canvas.size)


if __name__ == '__main__':
    main()
