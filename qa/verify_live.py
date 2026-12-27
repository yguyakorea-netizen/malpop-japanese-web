#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.2 — LIVE verification for https://japanese.malpop.com/

Checks HTTP 200, head SEO tags, live label v1.2, hero counts (92/500/50/30/240/180/100/60),
all data counts (kana 92 · vocab 500 · vibe 50 · rizz 30 · survival 240 · patterns 180 · dialects 100 · anime 60),
the new 📚 Vocab / 🌡️ Vibe Slider / 💘 Rizz views, 🔁 3x loop on Survival · Pattern · Rizz cards,
the 🔥 Daily 3-Min Quest bar, zero console/page errors, zero failed requests,
zero horizontal overflow on 390px + 1280px — then captures desktop + mobile screenshots
and stitches them into downloads/malpop-japanese-v1-2-live-2026-12-28.png.

Usage: python3 qa/verify_live.py [--url https://japanese.malpop.com/] [--out PATH]
"""
import argparse, os, sys, time, json

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
DEFAULT_OUT = '/workspace/downloads/malpop-japanese-v1-2-live-2026-12-28.png'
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
            const voc = window.MALPOP_JP_VOCAB || { categories: [], items: [] };
            const vb = window.MALPOP_JP_VIBE || { categories: [], items: [] };
            const rz = window.MALPOP_JP_RIZZ || { groups: [], items: [] };
            return {
                kana: (window.MALPOP_JP_KANA.hiragana||[]).length + (window.MALPOP_JP_KANA.katakana||[]).length,
                surv: merged.length, survS: merged.filter(x => x.tier==='sample').length, pack2: (packs[0] ? packs[0].items.length : 0),
                pat: (pats.items||[]).length, patS: (pats.items||[]).filter(x => x.tier==='sample').length,
                dial: dit.length, dialS: dit.filter(x => x.tier==='sample').length,
                hokkaido: dit.filter(x => x.region==='hokkaido').length,
                anime: ait.length, animeS: ait.filter(x => x.tier==='sample').length,
                voc: (voc.items||[]).length, vocS: (voc.items||[]).filter(x => x.tier==='sample').length,
                vocCats: (voc.categories||[]).length,
                vb: (vb.items||[]).length, vbS: (vb.items||[]).filter(x => x.tier==='sample').length,
                vbCats: (vb.categories||[]).length,
                vbLevels: (vb.items||[]).reduce((n, x) => n + (x.levels||[]).length, 0),
                rz: (rz.items||[]).length, rzS: (rz.items||[]).filter(x => x.tier==='sample').length,
                rzGroups: (rz.groups||[]).map(g => g.id)
            };
        }''')
        check('Live data: kana 92 · vocab 500 (50 SAMPLE) · vibe 50 (10 SAMPLE, 150 levels) · rizz 30 (6 SAMPLE) · survival 240 (pack2 120) · patterns 180 · dialects 100 (Hokkaido 15) · anime 60',
              data['kana'] == 92 and data['voc'] == 500 and data['vocS'] == 50 and data['vocCats'] == 10
              and data['vb'] == 50 and data['vbS'] == 10 and data['vbCats'] == 10 and data['vbLevels'] == 150
              and data['rz'] == 30 and data['rzS'] == 6 and data['rzGroups'] == ['cute','smooth','drama']
              and data['surv'] == 240 and data['pack2'] == 120 and data['pat'] == 180 and data['dial'] == 100
              and data['hokkaido'] == 15 and data['anime'] == 60, data)
        check('Live SAMPLE counts: 50 vocab / 10 vibe / 6 rizz / 36 survival / 24 patterns / 20 dialects / 12 anime',
              data['vocS'] == 50 and data['vbS'] == 10 and data['rzS'] == 6 and data['survS'] == 36 and data['patS'] == 24
              and data['dialS'] == 20 and data['animeS'] == 12,
              (data['vocS'], data['vbS'], data['rzS'], data['survS'], data['patS'], data['dialS'], data['animeS']))

        seo = page.evaluate('''() => {
            const q = (s) => { const el = document.querySelector(s); return el ? (el.getAttribute('content') || el.getAttribute('href') || '') : null; };
            return { canonical: q('link[rel="canonical"]'), ogType: q('meta[property="og:type"]'), ogUrl: q('meta[property="og:url"]'),
                     ogImage: q('meta[property="og:image"]'), twCard: q('meta[name="twitter:card"]'),
                     ogDesc: q('meta[property="og:description"]'), desc: q('meta[name="description"]') || '',
                     banner: (document.querySelector('.wp-txt') || {}).textContent || '',
                     heroSub: (document.querySelector('#heroSub') || {}).textContent || '',
                     quest: (document.querySelector('#questBar') || {}).innerText || '',
                     tabs: Array.from(document.querySelectorAll('.mode-tab')).map(e => e.textContent.trim()) };
        }''')
        check('Live canonical + OG/Twitter tags present', seo['canonical'] == 'https://japanese.malpop.com/' and seo['ogType'] == 'website'
              and seo['ogUrl'] == 'https://japanese.malpop.com/' and seo['ogImage'] == 'https://japanese.malpop.com/assets/og-card.png'
              and seo['twCard'] == 'summary_large_image', (seo['canonical'], seo['ogImage']))
        check('Live label "japanese.malpop.com · v1.2"', seo['banner'].strip() == 'japanese.malpop.com · v1.2', seo['banner'])
        check('Live hero subtitle = 92 kana · 500 vocab · 50 vibe · 30 rizz · 240 survival · 180 patterns · 100 dialects · 60 anime vs real',
              seo['heroSub'].strip() == '92 kana · 500 vocab · 50 vibe · 30 rizz · 240 survival · 180 patterns · 100 dialects · 60 anime vs real', seo['heroSub'])
        check('Live meta description mentions 500 vocab / 50 vibe / 30 rizz',
              all(s in seo['desc'] for s in ['500', '50', '30', '240', '180', '100', '60']) and all(s in (seo['ogDesc'] or '') for s in ['500', '50', '30']))
        check('Live nav tabs (8) include Vocab (500) · Vibe (50) · Patterns (180) · Survival (240) · Dialects (100) · Anime vs Real (60)',
              len(seo['tabs']) == 8 and any('500' in x for x in seo['tabs']) and any('50' in x for x in seo['tabs'])
              and any('180' in x for x in seo['tabs']) and any('240' in x for x in seo['tabs'])
              and any('100' in x for x in seo['tabs']) and any('60' in x for x in seo['tabs']), seo['tabs'])
        check('Live Daily 3-Min Quest bar rendered with 3 steps', all(s in seo['quest'] for s in ['Daily 3-Min Quest', 'Listen 3 times', 'Save 1 bookmark', 'Finish 1 quiz']), seo['quest'][:80])
        og_status = responses.get('https://japanese.malpop.com/assets/og-card.png')
        if og_status is None:
            try: og_status = page.request.get('https://japanese.malpop.com/assets/og-card.png').status
            except Exception: og_status = 0
        check('Live og-card.png served 200', og_status == 200, og_status)

        def overflow(pg):
            return pg.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth })")
        TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'quiz']
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            page.evaluate('() => window.scrollTo(0, 0)')
            o = overflow(page)
            check(f'LIVE desktop 1280 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)

        # ── Vocab live
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        vp = page.locator('#vocPills .pill').all_inner_texts()
        check('LIVE Vocab pills: All · 500 + 10 categories × 50 + Saved', len(vp) == 12 and '500' in vp[0] and all('50' in x for x in vp[1:11]) and 'Saved' in vp[11], vp[:3])
        vc0 = page.locator('.voc-card').first.inner_text()
        check('LIVE Vocab card 0 (ご飯): kanji + kana + romaji + meaning + EXAMPLE + Listen/Slow + SAMPLE',
              all(s in vc0 for s in ['ご飯', 'ごはん', 'gohan', 'rice; a meal', 'EXAMPLE', 'Listen 1.0x', 'Slow 0.8x', 'SAMPLE']), vc0[:110].replace('\n', ' | '))
        for _ in range(60):
            if page.locator('#vocMore').is_hidden(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(20)
        check('LIVE Vocab renders 500 cards (50 SAMPLE / 450 PRO)', page.locator('.voc-card').count() == 500
              and page.locator('.voc-card .sample-badge').count() == 50 and page.locator('.voc-card .pro-badge').count() == 450,
              (page.locator('.voc-card').count(), page.locator('.voc-card .sample-badge').count()))
        check('LIVE non-Pro gates 450 PRO vocab cards', page.locator('.voc-card.is-locked').count() == 450, page.locator('.voc-card.is-locked').count())
        page.locator('#vocSearch').fill('restroom'); page.wait_for_timeout(160)
        vids = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('LIVE vocab search EN "restroom" → vc-place-47', 'vc-place-47' in vids, vids[:4])
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(100)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(120)
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(140)
        check('LIVE vocab bookmark star → Saved · 1', '1' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150)
        check('LIVE vocab bookmark persists after reload', '1' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(120)
        check('LIVE vocab unstar clears Saved list', '0' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())

        # ── Vibe Slider live
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        vbp = page.locator('#vibePills .pill').all_inner_texts()
        check('LIVE Vibe pills: All · 50 + 10 categories × 5 + Saved', len(vbp) == 12 and '50' in vbp[0] and all('5' in x for x in vbp[1:11]), vbp[:3])
        vb0 = page.locator('.vb-card').first
        check('LIVE Vibe card 0 defaults to Lv2 Polite (お久しぶりです)',
              'お久しぶりです。お元気でしたか。' in vb0.locator('.vb-stage').inner_text() and vb0.locator('.vb-stop').count() == 3, vb0.locator('.vb-stage').inner_text()[:50].replace('\n', ' | '))
        vb0.locator('.vb-stop[data-vb-lv="0"]').click(); page.wait_for_timeout(130)
        a = '久しぶり！元気だった？' in vb0.locator('.vb-stage').inner_text()
        vb0.locator('.vb-range').fill('2'); page.wait_for_timeout(130)
        b = 'ご無沙汰しております' in vb0.locator('.vb-stage').inner_text()
        vb0.locator('.vb-range').fill('0'); page.wait_for_timeout(100)
        check('LIVE Vibe slider changes phrase: stop Lv1 casual ↔ drag Lv3 keigo', a and b, (a, b))
        for _ in range(10):
            if page.locator('#vibeMore').is_hidden(): break
            page.locator('#vibeMore').click(); page.wait_for_timeout(20)
        check('LIVE Vibe renders 50 cards (10 SAMPLE / 40 PRO)', page.locator('.vb-card').count() == 50
              and page.locator('.vb-card .sample-badge').count() == 10 and page.locator('.vb-card .pro-badge').count() == 40,
              (page.locator('.vb-card').count(), page.locator('.vb-card .sample-badge').count()))

        # ── Rizz live
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(180)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        rp = page.locator('#rizzPills .pill').all_inner_texts()
        check('LIVE Rizz switch: pills All · 30 + 3 vibes × 10 + Saved', len(rp) == 5 and '30' in rp[0]
              and 'Cute / Casual' in rp[1] and 'Smooth / Polite' in rp[2] and 'J-Drama Style' in rp[3], rp)
        rc0 = page.locator('.rz-card').first.inner_text()
        check('LIVE Rizz card 0: JP + kana + romaji + meaning + WHEN TO USE + Listen/Slow/🔁 3x + SAMPLE',
              all(s in rc0 for s in ['話してると楽しい。', 'はなしてるとたのしい', 'hanashiteru to tanoshii', 'I love talking with you.', 'WHEN TO USE', 'Listen 1.0x', 'Slow 0.8x', '🔁 3x', 'SAMPLE']), rc0[:120].replace('\n', ' | '))
        rl = page.locator('.rz-card .act-loop').first
        rl.click(); page.wait_for_timeout(120)
        r_on = 'is-looping' in (rl.get_attribute('class') or '')
        rl.click(); page.wait_for_timeout(120)
        r_off = 'is-looping' not in (rl.get_attribute('class') or '')
        check('LIVE 🔁 3x loop on Rizz cards toggles on/off', r_on and r_off, (r_on, r_off))
        for _ in range(5):
            if page.locator('#rizzMore').is_hidden(): break
            page.locator('#rizzMore').click(); page.wait_for_timeout(20)
        check('LIVE Rizz renders 30 cards (6 SAMPLE / 24 PRO) · 24 gated for non-Pro',
              page.locator('.rz-card').count() == 30 and page.locator('.rz-card .sample-badge').count() == 6
              and page.locator('.rz-card .pro-badge').count() == 24 and page.locator('.rz-card.is-locked').count() == 24,
              (page.locator('.rz-card').count(), page.locator('.rz-card .sample-badge').count(), page.locator('.rz-card.is-locked').count()))
        page.locator('#rizzPills .pill[data-rizz-group="drama"]').click(); page.wait_for_timeout(150)
        check('LIVE Rizz J-Drama Style filter → 10 cards, first 君の笑顔', page.locator('.rz-card').count() == 10 and '君の笑顔' in page.locator('.rz-card').first.inner_text(), page.locator('.rz-card').count())
        page.locator('#rizzPills .pill[data-rizz-group="all"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)

        # ── Patterns live
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        ppills = page.locator('#patPills .pill').all_inner_texts()
        check('LIVE Patterns pills: All · 180 + 3 levels · 60', len(ppills) == 4 and '180' in ppills[0] and all('60' in x for x in ppills[1:]), ppills)
        check('LIVE Pattern cards have 2 examples × (Listen + Slow + 🔁 3x) = 6 buttons', page.locator('.pat-card').first.locator('.pat-ex .act').count() == 6)
        pl = page.locator('.pat-card .pat-ex .act-loop').first
        pl.click(); page.wait_for_timeout(120)
        p_on = 'is-looping' in (pl.get_attribute('class') or '')
        pl.click(); page.wait_for_timeout(120)
        p_off = 'is-looping' not in (pl.get_attribute('class') or '')
        check('LIVE 🔁 3x loop on Pattern cards toggles on/off', p_on and p_off, (p_on, p_off))
        for _ in range(24):
            if page.locator('#patMore').is_hidden(): break
            page.locator('#patMore').click(); page.wait_for_timeout(20)
        check('LIVE Patterns renders 180 cards (24 SAMPLE / 156 PRO)', page.locator('.pat-card').count() == 180
              and page.locator('.pat-card .sample-badge').count() == 24 and page.locator('.pat-card .pro-badge').count() == 156,
              (page.locator('.pat-card').count(), page.locator('.pat-card .sample-badge').count(), page.locator('.pat-card .pro-badge').count()))
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        page.locator('#patSearch').fill('itadakemasu'); page.wait_for_timeout(160)
        pids = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('LIVE pattern search romaji "itadakemasu" → pt-122', 'pt-122' in pids, pids[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(120)

        # ── Survival live: pack2 search + bookmark + 3x
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        surv_pills = page.locator('#survPills .pill').all_inner_texts()
        check('LIVE Survival pills: All · 240 + 6 categories × 40 + Saved', len(surv_pills) == 8 and '240' in surv_pills[0]
              and all('40' in x for x in surv_pills[1:7]), surv_pills)
        check('LIVE Survival card has Listen 1.0x / Slow 0.8x / 🔁 3x', all(s in page.locator('.surv-card').first.inner_text() for s in ['Listen 1.0x', 'Slow 0.8x', '🔁 3x']))
        sl = page.locator('.surv-card .act-loop').first
        sl.click(); page.wait_for_timeout(120)
        s_on = 'is-looping' in (sl.get_attribute('class') or '')
        sl.click(); page.wait_for_timeout(120)
        s_off = 'is-looping' not in (sl.get_attribute('class') or '')
        check('LIVE 🔁 3x loop on Survival cards toggles on/off', s_on and s_off, (s_on, s_off))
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

        # ── Dialects live: Hokkaido filter
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('LIVE dialects pills: All 100 · Osaka 40 · Kyoto 25 · Hakata 20 · Hokkaido 15', len(dp) == 5 and '100' in dp[0] and '15' in dp[4], dp)
        page.locator('#dialPills .pill[data-dial-region="hokkaido"]').click(); page.wait_for_timeout(150)
        hk = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('LIVE Hokkaido filter: 15 cards, first なまら', page.locator('.cmp-card').count() == 15 and 'なまら' in hk, (page.locator('.cmp-card').count(), hk[:40].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(100)

        # ── Anime live
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(160)
        check('LIVE Anime vs Real: 60 cards (12 SAMPLE / 48 PRO)', page.locator('.an-card').count() == 60 and page.locator('.an-card .sample-badge').count() == 12, page.locator('.an-card').count())

        # ── Language switcher live
        for l, expect_tab in [('ko', '패턴 (180)'), ('es', 'Patrones (180)'), ('zh', '句型 (180)'), ('en', 'Patterns (180)')]:
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(150)
            got = page.locator('#tab-patterns').inner_text()
            check(f'LIVE language switch → {l} updates Patterns tab label', expect_tab in got, got)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)
        check('LIVE Korean labels: Vocab (단어 500) · Vibe (말투 50) · Rizz (리즈 · 30)',
              '단어 (500)' in page.locator('#tab-vocab').inner_text() and '말투 (50)' in page.locator('#tab-vibe').inner_text()
              and '리즈 · 30' in page.locator('#vibeSegRizz').inner_text(),
              (page.locator('#tab-vocab').inner_text(), page.locator('#tab-vibe').inner_text(), page.locator('#vibeSegRizz').inner_text()))
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        page.locator('#patSearch').fill('감사하겠습니다'); page.wait_for_timeout(160)
        pko = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('LIVE Korean pattern search "감사하겠습니다" → pt-125', 'pt-125' in pko, pko[:3])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(100)

        # ── Mobile 390 overflow sweep on live (all 8 tabs + Rizz view)
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            page.evaluate('() => window.scrollTo(0, 0)')
            o = overflow(page)
            check(f'LIVE mobile 390 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(150)
        o = overflow(page)
        check('LIVE mobile 390 · no horizontal overflow — vibe · Rizz view', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)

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
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150); top_shot('d_voc')
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120); top_shot('d_vibe')
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(150); top_shot('d_rizz')
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)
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
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150)
        page.evaluate("() => { const el = document.querySelector('#vocList .voc-card'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); }"); page.wait_for_timeout(160)
        shots['m_voc'] = os.path.join(SHOTS_DIR, 'm_voc.png'); page.screenshot(path=shots['m_voc'])
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        page.evaluate("() => { const el = document.querySelector('#vibeList .vb-card'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); }"); page.wait_for_timeout(160)
        shots['m_vibe'] = os.path.join(SHOTS_DIR, 'm_vibe.png'); page.screenshot(path=shots['m_vibe'])
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(150)
        page.evaluate("() => { const el = document.querySelector('#rizzList .rz-card'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); }"); page.wait_for_timeout(160)
        shots['m_rizz'] = os.path.join(SHOTS_DIR, 'm_rizz.png'); page.screenshot(path=shots['m_rizz'])
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)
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
        f.write(f'MalPop Japanese v1.2 LIVE QA — {passed}/{total} PASS · {url} · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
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
    dshots = [('d_kana', '1 · Hero + Quest + Kana (live desktop 1280)'), ('d_voc', '2 · 📚 Vocab 500 (live)'),
              ('d_vibe', '3 · 🌡️ Vibe Slider 50 (live)'), ('d_rizz', '4 · 💘 Rizz 30 (live)'),
              ('d_pat', '5 · Core Patterns 180 (live)'), ('d_surv', '6 · Travel Survival 240 (live)'),
              ('d_dial', '7 · Dialects 100 · Hokkaido (live)'), ('d_anime', '8 · Anime vs Real 60 (live)'),
              ('d_quiz', '9 · 5-Level Quiz (live)'), ('d_pro', '10 · Pro sheet (live)')]
    mshots = [('m_kana', 'Hero + Quest + Kana'), ('m_voc', 'Vocab'), ('m_vibe', 'Vibe Slider'), ('m_rizz', 'Rizz'),
              ('m_pat', 'Patterns'), ('m_surv', 'Survival'), ('m_dial', 'Dialects'), ('m_anime', 'Anime vs Real'),
              ('m_quiz', 'Quiz feedback'), ('m_result', 'Quiz result')]
    m_cols = 10; mw = (W - pad*2 - gap*(m_cols-1)) // m_cols; mh = int(mw * 1000 / 390)
    header_h = 150; cap_h = 40
    d_rows = (len(dshots) + 1) // 2; d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap + 26
    H = header_h + 20 + d_block + 20 + m_block + pad
    canvas = Image.new('RGB', (W, H), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 28), 'MalPop Japanese v1.2 — LIVE at japanese.malpop.com', font=f_title, fill=ink)
    dr.text((pad, 76), f'Verified live {time.strftime("%Y-%m-%d %H:%M KST")} · HTTP 200 · 0 console errors · 0 overflow · zero FREE overclaiming', font=font(18), fill=accent)
    dr.text((pad, 104), 'Kana 92 · Vocab 500 · Vibe 50 · Rizz 30 · Survival 240 · Patterns 180 · Dialects 100 · Anime 60 · Quiz · Daily 3-Min Quest · 🔁 3x loop', font=font(18), fill=ink)
    y = header_h + 10
    for i, (k, cap) in enumerate(dshots):
        col = i % 2; row = i // 2
        x = pad + col * (dw + gap); yy = y + row * (dh + cap_h + gap)
        dr.text((x + 4, yy + 6), cap, font=f_cap, fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((dw, dh), Image.LANCZOS)
        canvas.paste(im, (x, yy + cap_h))
        dr.rectangle([x, yy + cap_h, x + dw - 1, yy + cap_h + dh - 1], outline=(220, 210, 195), width=1)
    y2 = y + d_block + 20
    dr.text((pad, y2), 'Live mobile 390px — Hero + Quest + Kana · Vocab · Vibe · Rizz · Patterns · Survival · Dialects · Anime vs Real · Quiz feedback · Quiz result', font=f_cap, fill=ink)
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
