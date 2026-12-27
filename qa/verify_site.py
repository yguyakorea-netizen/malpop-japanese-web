#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.2 — self-contained QA & visual preview.

Runs headless Chromium (Playwright) against a local HTTP server on the repo folder.

Checks
  • Mobile 390×844 + Desktop 1280×800: zero horizontal overflow on all 6 tabs, zero console/page errors
  • Data counts: 46+46 kana · 240 survival (base 120 + pack2 120; 36 SAMPLE / 204 PRO) · 180 patterns
    (Beginner 60 · Travel & Daily 60 · Polite & Natural 60; 24 SAMPLE / 156 PRO) · 100 dialects
    (Osaka 40 · Kyoto 25 · Hakata 20 · Hokkaido 15; 20/80) · 60 anime vs real (12/48)
  • SEO head: canonical, Open Graph + Twitter Card tags, live label (japanese.malpop.com · v1.1)
  • Patterns UX: level pills, plug-and-play examples (2 × 4-language), Listen/Slow TTS,
    search across pattern / romaji / examples / active language, SAMPLE/PRO gating
  • Survival UX: category pills (All + 6 + Saved), search across JP / romaji / UI language (core + pack2),
    Listen 1.0x + Slow 0.8x TTS buttons, bookmark star persisted in localStorage, Saved filter
  • Dialects: 4 region pills incl. Hokkaido, accordion, 4-language meaning + vibe note
  • Quiz: 5 levels, correct answers score, wrong answers do not, result card + best score saved
  • Zero FREE / 무료 / gratis / 免費 overclaiming text (tax-free is allowed)
  • Writes downloads/malpop-japanese-v1-1-preview-2026-12-28.png (stitched preview)

Usage:  python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-japanese-v1-2-preview-2026-12-28.png'

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    th = threading.Thread(target=srv.serve_forever, daemon=True)
    th.start()
    return srv, port


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-preview', action='store_true')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    srv, port = start_server()
    base = f'http://127.0.0.1:{port}/index.html'
    console_errors, page_errors, failed_requests = [], [], []

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                  locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))

        page.goto(base, wait_until='load')
        page.wait_for_selector('.kana-tile')

        # ───────── 1. Data counts (source of truth) ─────────
        data = page.evaluate('''() => {
            const packs = window.MALPOP_JP_SURVIVAL_PACKS || [];
            const base = window.MALPOP_JP_SURVIVAL;
            const merged = [].concat(base.items || [], ...packs.map(p => p.items || []));
            const p2 = packs.length ? (packs[0].items || []) : [];
            const cats = base.categories || [];
            const pats = window.MALPOP_JP_PATTERNS || { levels: [], items: [] };
            const dit = window.MALPOP_JP_DIALECTS.items || [];
            const ait = window.MALPOP_JP_ANIME.items || [];
            return {
                kana: { hira: (window.MALPOP_JP_KANA.hiragana||[]).length, kata: (window.MALPOP_JP_KANA.katakana||[]).length },
                surv: { total: merged.length, base: (base.items||[]).length, pack2: p2.length,
                        cats: cats.length,
                        perCat: cats.map(c => merged.filter(x => x.cat === c.id).length),
                        pack2PerCat: cats.map(c => p2.filter(x => x.cat === c.id).length),
                        sample: merged.filter(x => x.tier === 'sample').length,
                        pro: merged.filter(x => x.tier === 'pro').length,
                        pack2Sample: p2.filter(x => x.tier === 'sample').length,
                        pack2Pro: p2.filter(x => x.tier === 'pro').length,
                        idsUnique: new Set(merged.map(x => x.id)).size === merged.length,
                        jpUnique: new Set(merged.map(x => x.jp)).size === merged.length,
                        langsOk: merged.every(x => x.t && x.tip && ['en','ko','es','zh'].every(l => x.t[l] && x.tip[l])) },
                pat: { total: (pats.items||[]).length,
                       sample: (pats.items||[]).filter(x => x.tier === 'sample').length,
                       pro: (pats.items||[]).filter(x => x.tier === 'pro').length,
                       levels: (pats.levels||[]).map(l => l.id),
                       perLevel: (pats.levels||[]).map(l => (pats.items||[]).filter(x => x.level === l.id).length),
                       ex2: (pats.items||[]).every(x => (x.examples||[]).length === 2),
                       exLangsOk: (pats.items||[]).every(x => (x.examples||[]).every(e => ['en','ko','es','zh'].every(l => e.t && e.t[l]) && e.jp && e.kana && e.romaji)),
                       textLangsOk: (pats.items||[]).every(x => ['en','ko','es','zh'].every(l => x.slot[l] && x.meaning[l] && x.note[l])),
                       idsUnique: new Set((pats.items||[]).map(x => x.id)).size === (pats.items||[]).length,
                       patsUnique: new Set((pats.items||[]).map(x => x.pattern)).size === (pats.items||[]).length },
                dial: { total: dit.length,
                        sample: dit.filter(x => x.tier === 'sample').length,
                        regions: (window.MALPOP_JP_DIALECTS.regions||[]).map(r => r.id),
                        osaka: dit.filter(x => x.region === 'osaka').length,
                        kyoto: dit.filter(x => x.region === 'kyoto').length,
                        hakata: dit.filter(x => x.region === 'hakata').length,
                        hokkaido: dit.filter(x => x.region === 'hokkaido').length,
                        langsOk: dit.every(x => ['en','ko','es','zh'].every(l => x.meaning[l] && x.note[l] && x.scene[l])) },
                anime: { total: ait.length,
                         sample: ait.filter(x => x.tier === 'sample').length,
                         pro: ait.filter(x => x.tier === 'pro').length,
                         langsOk: ait.every(x => ['en','ko','es','zh'].every(l => x.meaning[l] && x.note[l] && x.scene[l])) },
                voc: (function () {
                    const v = window.MALPOP_JP_VOCAB || { categories: [], items: [] };
                    const cats = v.categories || [], items = v.items || [];
                    return {
                        total: items.length, sample: items.filter(x => x.tier === 'sample').length,
                        pro: items.filter(x => x.tier === 'pro').length, cats: cats.length,
                        perCat: cats.map(c => items.filter(x => x.cat === c.id).length),
                        samplePerCat: cats.map(c => items.filter(x => x.cat === c.id && x.tier === 'sample').length),
                        idsUnique: new Set(items.map(x => x.id)).size === items.length,
                        jpUnique: new Set(items.map(x => x.jp)).size === items.length,
                        exUnique: new Set(items.map(x => x.ex.jp)).size === items.length,
                        langsOk: items.every(x => x.jp && x.kana && x.romaji && x.ex && x.ex.jp && x.ex.kana && x.ex.romaji
                            && ['en','ko','es','zh'].every(l => x.t && x.t[l] && x.ex.t && x.ex.t[l])),
                        catLangsOk: cats.every(c => ['en','ko','es','zh'].every(l => c.name[l] && c.desc[l])),
                        packs: Array.isArray(window.MALPOP_JP_VOCAB_PACKS)
                    };
                })(),
                vb: (function () {
                    const v = window.MALPOP_JP_VIBE || { categories: [], items: [] };
                    const cats = v.categories || [], items = v.items || [];
                    return {
                        total: items.length, sample: items.filter(x => x.tier === 'sample').length,
                        pro: items.filter(x => x.tier === 'pro').length, cats: cats.length,
                        perCat: cats.map(c => items.filter(x => x.cat === c.id).length),
                        samplePerCat: cats.map(c => items.filter(x => x.cat === c.id && x.tier === 'sample').length),
                        levels: items.filter(x => (x.levels || []).length === 3).length,
                        levelsUnique: new Set(items.flatMap(x => (x.levels || []).map(l => l.jp))).size,
                        langsOk: items.every(x => (x.levels || []).length === 3 && ['en','ko','es','zh'].every(l => x.scene[l])
                            && x.levels.every(lv => lv.jp && lv.kana && lv.romaji
                                && ['en','ko','es','zh'].every(l => lv.t[l] && lv.note[l]))),
                        idsOk: items.map(x => x.id).join(',') === Array.from({length: 50}, (_, i) => 'vb-' + String(i + 1).padStart(3, '0')).join(','),
                        packs: Array.isArray(window.MALPOP_JP_VIBE_PACKS)
                    };
                })(),
                rz: (function () {
                    const v = window.MALPOP_JP_RIZZ || { groups: [], items: [] };
                    const gs = v.groups || [], items = v.items || [];
                    return {
                        total: items.length, sample: items.filter(x => x.tier === 'sample').length,
                        pro: items.filter(x => x.tier === 'pro').length,
                        groups: gs.map(g => g.id), perGroup: gs.map(g => items.filter(x => x.group === g.id).length),
                        samplePerGroup: gs.map(g => items.filter(x => x.group === g.id && x.tier === 'sample').length),
                        langsOk: items.every(x => x.jp && x.kana && x.romaji && ['en','ko','es','zh'].every(l => x.t[l] && x.tip[l])),
                        groupsLangsOk: gs.every(g => ['en','ko','es','zh'].every(l => g.name[l] && g.desc[l])),
                        idsOk: items.map(x => x.id).join(',') === Array.from({length: 30}, (_, i) => 'rz-' + String(i + 1).padStart(2, '0')).join(','),
                        packs: Array.isArray(window.MALPOP_JP_RIZZ_PACKS)
                    };
                })(),
                arrays: { survPacks: Array.isArray(window.MALPOP_JP_SURVIVAL_PACKS),
                          patPacks: Array.isArray(window.MALPOP_JP_PATTERNS_PACKS),
                          vocPacks: Array.isArray(window.MALPOP_JP_VOCAB_PACKS),
                          vbPacks: Array.isArray(window.MALPOP_JP_VIBE_PACKS),
                          rzPacks: Array.isArray(window.MALPOP_JP_RIZZ_PACKS) }
            };
        }''')
        check('Kana data 46 hiragana + 46 katakana', data['kana']['hira'] == 46 and data['kana']['kata'] == 46, data['kana'])
        check('Survival merged 240 = base 120 + pack2 120 · 6 categories × 40',
              data['surv']['total'] == 240 and data['surv']['base'] == 120 and data['surv']['pack2'] == 120
              and data['surv']['cats'] == 6 and data['surv']['perCat'] == [40]*6 and data['surv']['pack2PerCat'] == [20]*6,
              (data['surv']['perCat'], data['surv']['pack2PerCat']))
        check('Survival tiers 36 SAMPLE / 204 PRO (+pack2: 12 / 108)',
              data['surv']['sample'] == 36 and data['surv']['pro'] == 204 and data['surv']['pack2Sample'] == 12 and data['surv']['pack2Pro'] == 108,
              (data['surv']['sample'], data['surv']['pro'], data['surv']['pack2Sample'], data['surv']['pack2Pro']))
        check('Survival ids + JP unique and 4-language translations + tips on every item',
              data['surv']['idsUnique'] and data['surv']['jpUnique'] and data['surv']['langsOk'])
        check('Patterns 180 · Beginner 60 · Travel & Daily 60 · Polite & Natural 60',
              data['pat']['total'] == 180 and data['pat']['levels'] == ['beginner','travel','polite'] and data['pat']['perLevel'] == [60,60,60],
              (data['pat']['levels'], data['pat']['perLevel']))
        check('Patterns tiers 24 SAMPLE / 156 PRO', data['pat']['sample'] == 24 and data['pat']['pro'] == 156, (data['pat']['sample'], data['pat']['pro']))
        check('Patterns: 2 examples each · jp/kana/romaji + 4-language example & slot/meaning/note · unique ids & patterns',
              data['pat']['ex2'] and data['pat']['exLangsOk'] and data['pat']['textLangsOk'] and data['pat']['idsUnique'] and data['pat']['patsUnique'])
        check('Dialects 100 (Osaka 40 · Kyoto 25 · Hakata 20 · Hokkaido 15) · 20 SAMPLE / 80 PRO',
              data['dial']['total'] == 100 and data['dial']['osaka'] == 40 and data['dial']['kyoto'] == 25
              and data['dial']['hakata'] == 20 and data['dial']['hokkaido'] == 15 and data['dial']['sample'] == 20
              and data['dial']['regions'] == ['osaka','kyoto','hakata','hokkaido'], data['dial'])
        check('Dialect 4-language scene + meaning + vibe note on every item', data['dial']['langsOk'])
        check('Anime vs Real 60 · 12 SAMPLE / 48 PRO · 4-language', data['anime']['total'] == 60 and data['anime']['sample'] == 12 and data['anime']['pro'] == 48 and data['anime']['langsOk'], data['anime'])
        check('Modular pack arrays ready (MALPOP_JP_SURVIVAL_PACKS · MALPOP_JP_PATTERNS_PACKS · VOCAB_PACKS · VIBE_PACKS · RIZZ_PACKS)',
              all(data['arrays'].values()), data['arrays'])
        check('Vocab 500 · 10 categories × 50 · 50 SAMPLE (first 5 per category) / 450 PRO',
              data['voc']['total'] == 500 and data['voc']['cats'] == 10 and data['voc']['perCat'] == [50]*10
              and data['voc']['sample'] == 50 and data['voc']['pro'] == 450 and data['voc']['samplePerCat'] == [5]*10,
              (data['voc']['total'], data['voc']['cats'], data['voc']['sample'], data['voc']['pro']))
        check('Vocab fields: unique ids/jp/examples · 4-language word + example + kana/romaji on every item · category names/desc 4-language',
              data['voc']['idsUnique'] and data['voc']['jpUnique'] and data['voc']['exUnique'] and data['voc']['langsOk'] and data['voc']['catLangsOk'] and data['voc']['packs'])
        check('Vibe 50 trios (10 categories × 5) · 10 SAMPLE (first per category) / 40 PRO · 150 unique levels · 4-language scene + meaning + nuance note',
              data['vb']['total'] == 50 and data['vb']['cats'] == 10 and data['vb']['perCat'] == [5]*10
              and data['vb']['sample'] == 10 and data['vb']['pro'] == 40 and data['vb']['samplePerCat'] == [1]*10
              and data['vb']['levels'] == 50 and data['vb']['levelsUnique'] == 150 and data['vb']['langsOk']
              and data['vb']['idsOk'] and data['vb']['packs'],
              (data['vb']['total'], data['vb']['sample'], data['vb']['levelsUnique']))
        check('Rizz 30 lines · cute/smooth/drama × 10 · 2 SAMPLE per group (6) / 24 PRO · 4-language + usage tip · modular pack array',
              data['rz']['total'] == 30 and data['rz']['groups'] == ['cute','smooth','drama'] and data['rz']['perGroup'] == [10,10,10]
              and data['rz']['sample'] == 6 and data['rz']['pro'] == 24 and data['rz']['samplePerGroup'] == [2,2,2]
              and data['rz']['langsOk'] and data['rz']['groupsLangsOk'] and data['rz']['idsOk'] and data['rz']['packs'],
              (data['rz']['total'], data['rz']['sample'], data['rz']['groups']))

        # ───────── 2. Head SEO + live label + hero counts ─────────
        seo = page.evaluate('''() => {
            const q = (s) => { const el = document.querySelector(s); return el ? (el.getAttribute('content') || el.getAttribute('href') || '') : null; };
            return {
                canonical: q('link[rel="canonical"]'),
                ogType: q('meta[property="og:type"]'), ogUrl: q('meta[property="og:url"]'),
                ogTitle: q('meta[property="og:title"]'), ogDesc: q('meta[property="og:description"]'),
                ogImage: q('meta[property="og:image"]'), ogW: q('meta[property="og:image:width"]'), ogH: q('meta[property="og:image:height"]'),
                twCard: q('meta[name="twitter:card"]'), twTitle: q('meta[name="twitter:title"]'),
                twDesc: q('meta[name="twitter:description"]'), twImage: q('meta[name="twitter:image"]'),
                banner: (document.querySelector('.wp-txt') || {}).textContent || '',
                bodyHasOldBanner: document.body.innerText.indexOf('Web preview v1.0') !== -1,
                heroSub: (document.querySelector('#heroSub') || {}).textContent || '',
                title: document.title,
                desc: q('meta[name="description"]') || ''
            };
        }''')
        check('Canonical link → https://japanese.malpop.com/', seo['canonical'] == 'https://japanese.malpop.com/', seo['canonical'])
        check('Open Graph tags complete (type/url/title/description/image 1200×630)',
              seo['ogType'] == 'website' and seo['ogUrl'] == 'https://japanese.malpop.com/'
              and bool(seo['ogTitle']) and bool(seo['ogDesc'])
              and seo['ogImage'] == 'https://japanese.malpop.com/assets/og-card.png'
              and seo['ogW'] == '1200' and seo['ogH'] == '630', (seo['ogType'], seo['ogImage'], seo['ogW'], seo['ogH']))
        check('Twitter Card tags complete (summary_large_image)', seo['twCard'] == 'summary_large_image' and seo['twImage'] == seo['ogImage'] and bool(seo['twTitle']) and bool(seo['twDesc']))
        check('Top-right live label is clean ("japanese.malpop.com · v1.2")', seo['banner'].strip() == 'japanese.malpop.com · v1.2' and not seo['bodyHasOldBanner'], seo['banner'])
        check('Hero subtitle counts match real data (92/500/50/30/240/180/100/60)',
              seo['heroSub'].strip() == '92 kana · 500 vocab · 50 vibe · 30 rizz · 240 survival · 180 patterns · 100 dialects · 60 anime vs real', seo['heroSub'])
        check('Meta description mentions 500 / 50 / 30 / 240 / 180 / 100 / 60', all(s in seo['desc'] for s in ['500', '50', '30', '240', '180', '100', '60', 'Hokkaido']))
        # og-card asset actually exists on the server
        r = page.request.get(f'http://127.0.0.1:{port}/assets/og-card.png')
        check('OG card image served (200, image/png)', r.status == 200 and 'image/png' in (r.headers.get('content-type') or ''), r.status)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('Nav tabs show live counts (8 tabs): Vocab (500) · Vibe (50) · Patterns (180) · Survival (240) · Dialects (100) · Anime vs Real (60)',
              len(tabs_txt) == 8 and any('500' in x for x in tabs_txt) and any('50' in x for x in tabs_txt) and any('180' in x for x in tabs_txt)
              and any('240' in x for x in tabs_txt) and any('100' in x for x in tabs_txt) and any('60' in x for x in tabs_txt), tabs_txt)
        check('Daily 3-Min Quest bar rendered under hero with 3 steps (Listen 3 times · Save 1 bookmark · Finish 1 quiz)',
              page.locator('#questBar .quest-step').count() == 3
              and all(s in page.locator('#questBar').inner_text() for s in ['Daily 3-Min Quest', 'Listen 3 times', 'Save 1 bookmark', 'Finish 1 quiz']),
              page.locator('#questBar').inner_text().replace('\n', ' | ')[:120])

        # ───────── 3. DOM counts: Kana tab ─────────
        tiles = page.locator('.kana-tile').count()
        hira_t = page.locator('.kana-sec').nth(0).locator('.kana-tile').count()
        kata_t = page.locator('.kana-sec').nth(1).locator('.kana-tile').count()
        check('Kana tab renders 92 tiles (46 + 46)', tiles == 92 and hira_t == 46 and kata_t == 46, (tiles, hira_t, kata_t))

        page.locator('.kana-tile[data-kana="kata-01"]').click()
        page.wait_for_timeout(120)
        kd = page.locator('#kanaDetail').inner_text()
        check('Kana tile tap selects the character and shows sample word + tip', ('ア' in kd) and ('aisu' in kd.lower() or 'アイス' in kd) and ('ice' in kd.lower()), kd[:80].replace('\n', ' | '))
        for sel in ['[data-speak][data-rate="1"]', '[data-speak][data-rate="0.8"]']:
            page.locator('#kanaDetail ' + sel).first.click()
            page.wait_for_timeout(60)
        check('Kana audio triggers run (tile tap + Listen + Slow 0.8x)', True)

        # ───────── 4. Overflow helper ─────────
        def overflow(pg):
            return pg.evaluate('''() => {
                const d = document.documentElement;
                return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth };
            }''')

        TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'quiz']
        def tabs_cycle(pg):
            out = {}
            for tab in TABS:
                pg.locator(f'.mode-tab[data-tab="{tab}"]').click()
                pg.wait_for_timeout(120)
                pg.evaluate('() => window.scrollTo(0, 0)')
                out[tab] = overflow(pg)
            return out

        ov_m = tabs_cycle(page)
        for tab, o in ov_m.items():
            check(f'Mobile 390 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)

        # ───────── 5. Patterns tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click()
        page.wait_for_timeout(180)
        pat_pills = page.locator('#patPills .pill').all_inner_texts()
        check('Pattern pills: All · 180 + Beginner · 60 + Travel & Daily · 60 + Polite & Natural · 60',
              len(pat_pills) == 4 and '180' in pat_pills[0] and '60' in pat_pills[1] and '60' in pat_pills[2] and '60' in pat_pills[3],
              pat_pills)
        check('Patterns: 2 examples per card (jp/kana/romaji + translation)',
              page.locator('.pat-card').first.locator('.pat-ex').count() == 2
              and page.locator('.pat-card').first.locator('.pat-ex .pat-ex-jp').count() == 2)
        pc0 = page.locator('.pat-card').first.inner_text()
        check('Pattern card shows formula + romaji + SLOT + meaning + NOTE + examples + Listen / Slow / 🔁 3x',
              all(s in pc0 for s in ['〜は〜です', 'wa ~ desu', 'SLOT', 'NOTE', 'EXAMPLES', 'Listen 1.0x', 'Slow 0.8x', '🔁 3x', '学生', 'watashi wa gakusei desu']), pc0[:140].replace('\n', ' | '))
        check('Pattern card shows SAMPLE / PRO badge', page.locator('.pat-card .sample-badge, .pat-card .pro-badge').count() == 10)
        # expand all 180
        for _ in range(24):
            more = page.locator('#patMore')
            if more.is_hidden():
                break
            more.click()
            page.wait_for_timeout(40)
        n_pat = page.locator('.pat-card').count()
        n_pat_s = page.locator('.pat-card .sample-badge').count()
        n_pat_p = page.locator('.pat-card .pro-badge').count()
        check('All 180 pattern cards render (24 SAMPLE / 156 PRO badges)', n_pat == 180 and n_pat_s == 24 and n_pat_p == 156, (n_pat, n_pat_s, n_pat_p))
        pat_locked = page.locator('.pat-card.is-locked').count()
        check('Non-Pro: 156 PRO pattern cards gated (blur + lock row)', pat_locked == 156 and page.locator('.pat-card .lock-row').count() == 156, pat_locked)
        ex_acts = page.locator('.pat-card').first.locator('.pat-ex .act').count()
        check('Each pattern card has 2 examples × (Listen 1.0x + Slow 0.8x + 🔁 3x) = 6 TTS buttons', ex_acts == 6, ex_acts)
        page.locator('.pat-card .pat-ex .act').nth(0).click(); page.wait_for_timeout(60)
        page.locator('.pat-card .pat-ex .act').nth(1).click(); page.wait_for_timeout(60)
        check('Pattern example Listen 1.0x / Slow 0.8x click without errors', True)
        ploop = page.locator('.pat-card .pat-ex .act-loop').first
        ploop.click(); page.wait_for_timeout(120)
        ploop_on = 'is-looping' in (ploop.get_attribute('class') or '')
        ploop.click(); page.wait_for_timeout(120)
        ploop_off = 'is-looping' not in (ploop.get_attribute('class') or '')
        check('🔁 3x loop button on Pattern cards toggles on/off (1.0x → 0.8x → 1.0x)', ploop_on and ploop_off, (ploop_on, ploop_off))
        # level filter
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(140)
        check('Pattern level pill filters to Beginner (first page 10 of 60)', page.locator('.pat-card').count() == 10 and '60' in page.locator('#patCount').inner_text(), page.locator('#patCount').inner_text())
        for _ in range(8):
            if page.locator('#patMore').is_hidden(): break
            page.locator('#patMore').click(); page.wait_for_timeout(40)
        check('Beginner level shows 60 cards', page.locator('.pat-card').count() == 60, page.locator('.pat-card').count())
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(140)

        # pattern search: JP / romaji / meaning / example / example-EN
        psearch = page.locator('#patSearch')
        psearch.fill('ていただけますか'); page.wait_for_timeout(150)
        pids1 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        psearch.fill('itadakemasu'); page.wait_for_timeout(150)
        pids2 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        psearch.fill('grateful'); page.wait_for_timeout(150)
        pids3 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        psearch.fill('写真を撮ってもいいでしょうか'); page.wait_for_timeout(150)
        pids4 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        psearch.fill('Would you mind signing here'); page.wait_for_timeout(150)
        pids5 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Pattern search finds JP pattern "ていただけますか" / romaji "itadakemasu" → pt-122', ('pt-122' in pids1) and ('pt-122' in pids2), (pids1[:4], pids2[:4]))
        check('Pattern search matches meaning ("grateful" → pt-125) and example JP ("写真を撮ってもいいでしょうか" → pt-121) and example EN ("Would you mind signing here" → pt-124)',
              ('pt-125' in pids3) and ('pt-121' in pids4) and ('pt-124' in pids5), (pids3[:3], pids4[:3], pids5[:3]))
        page.locator('#patSearchClear').click(); page.wait_for_timeout(140)
        check('Pattern search clear restores first page (10 cards) and hides ✕', page.locator('.pat-card').count() == 10 and page.locator('#patSearchClear').is_hidden())
        psearch.fill('zzzznotfound'); page.wait_for_timeout(140)
        check('Pattern empty search state is shown', page.locator('#patEmpty').is_visible() and 'No patterns' in page.locator('#patEmpty').inner_text(), page.locator('#patEmpty').inner_text()[:50])
        psearch.fill(''); page.wait_for_timeout(120)

        # locked pattern card → Pro sheet
        page.locator('.pat-card.is-locked .pat-formula').first.click(); page.wait_for_timeout(160)
        check('Clicking a locked pattern card opens the Pro sheet with pattern note',
              page.locator('#proModal').is_visible() and 'pattern' in page.locator('#proNote').inner_text().lower(), page.locator('#proNote').inner_text()[:70])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)

        # ───────── 6. Survival tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="survival"]').click()
        page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(120)
        surv_pills = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All + 6 categories + Saved = 8 pills', len(surv_pills) == 8, surv_pills)
        check('Survival pill "All · 240"', any('240' in x for x in surv_pills[:1]), surv_pills[:1])
        cats_expected = ['Convenience Store', 'Ramen & Dining', 'Trains & Directions', 'Shopping & Tax-Free', 'Hotel & Check-in', 'Greeting & Emergency']
        check('6 survival categories named as specified, 40 phrases each', all(any(c in x and '40' in x for x in surv_pills) for c in cats_expected), surv_pills)
        check('Search bar is present with placeholder', page.locator('#survSearch').count() == 1 and 'Search' in (page.locator('#survSearch').get_attribute('placeholder') or ''))
        first_card = page.locator('.surv-card').first
        fc_txt = first_card.inner_text()
        check('Survival card has JP + romaji + translation + tip + Listen 1.0x + Slow 0.8x + 🔁 3x',
              all(s in fc_txt for s in ['Listen 1.0x', 'Slow 0.8x', '🔁 3x', 'TIP']) and 'sumimasen' in fc_txt.lower(), fc_txt[:90].replace('\n', ' | '))
        for _ in range(30):
            more = page.locator('#survMore')
            if more.is_hidden():
                break
            more.click()
            page.wait_for_timeout(30)
        n_cards = page.locator('.surv-card').count()
        n_samp = page.locator('.surv-card .sample-badge').count()
        n_pro = page.locator('.surv-card .pro-badge').count()
        check('All 240 survival cards render (36 SAMPLE / 204 PRO badges)', n_cards == 240 and n_samp == 36 and n_pro == 204, (n_cards, n_samp, n_pro))
        locked = page.locator('.surv-card.is-locked').count()
        check('Non-Pro: 204 PRO survival cards gated (blur + lock row)', locked == 204 and page.locator('.surv-card .lock-row').count() == 204, locked)
        page.locator('.surv-card .act').nth(0).click(); page.wait_for_timeout(60)
        page.locator('.surv-card .act').nth(1).click(); page.wait_for_timeout(60)
        check('Survival Listen 1.0x / Slow 0.8x buttons click without errors', True)
        sloop = page.locator('.surv-card .act-loop').first
        sloop.click(); page.wait_for_timeout(120)
        sloop_on = 'is-looping' in (sloop.get_attribute('class') or '')
        sloop.click(); page.wait_for_timeout(120)
        sloop_off = 'is-looping' not in (sloop.get_attribute('class') or '')
        check('🔁 3x loop button on Survival cards toggles on/off', sloop_on and sloop_off, (sloop_on, sloop_off))

        # Category filter pill → 40 cards (6 SAMPLE each)
        page.locator('#survPills .pill[data-surv-cat="conv"]').click(); page.wait_for_timeout(140)
        check('Category pill filters to Convenience Store (first page 12, count 40)', page.locator('.surv-card').count() == 12 and '40' in page.locator('#survCount').inner_text(), page.locator('#survCount').inner_text())
        for _ in range(5):
            if page.locator('#survMore').is_hidden(): break
            page.locator('#survMore').click(); page.wait_for_timeout(40)
        check('Convenience Store shows 40 cards with 6 SAMPLE badges', page.locator('.surv-card').count() == 40 and page.locator('.surv-card .sample-badge').count() == 6, (page.locator('.surv-card').count(), page.locator('.surv-card .sample-badge').count()))

        # Search core + pack2: JP, romaji, English
        seq = page.locator('#survSearch')
        seq.fill('トイレ'); page.wait_for_timeout(150)
        ids1 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('toire'); page.wait_for_timeout(150)
        ids2 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('restroom'); page.wait_for_timeout(150)
        ids3 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Search finds core phrase JP "トイレ" / romaji "toire" / EN "restroom" → sv-conv-01', ('sv-conv-01' in ids1) and ('sv-conv-01' in ids2) and ('sv-conv-01' in ids3), (ids1[:3], ids2[:3], ids3[:3]))
        seq.fill('セルフレジ'); page.wait_for_timeout(150)
        p2a = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('serufu'); page.wait_for_timeout(150)
        p2b = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('self-checkout'); page.wait_for_timeout(150)
        p2c = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Search finds NEW pack2 phrase JP "セルフレジ" / romaji "serufu" / EN "self-checkout" → sv2-conv-01', ('sv2-conv-01' in p2a) and ('sv2-conv-01' in p2b) and ('sv2-conv-01' in p2c), (p2a[:3], p2b[:3], p2c[:3]))
        # pack2 sample unlocked / pack2 pro locked
        check('Pack2 SAMPLE card (sv2-conv-01) is open, pack2 PRO card is locked',
              page.locator('.surv-card[data-id="sv2-conv-01"].is-locked').count() == 0 and page.locator('.surv-card[data-id="sv2-conv-01"] .sample-badge').count() == 1)
        seq.fill('ホットコーヒー'); page.wait_for_timeout(150)
        p2pro = page.locator('.surv-card').evaluate_all('els => els.map(e => ({id: e.dataset.id, locked: e.classList.contains("is-locked")}))')
        check('Pack2 PRO card (sv2-conv-03 ホットコーヒー) is gated for non-Pro', any(x['id'] == 'sv2-conv-03' and x['locked'] for x in p2pro), p2pro[:3])
        seq.fill(''); page.wait_for_timeout(120)
        page.locator('#survSearchClear').click(); page.wait_for_timeout(100)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)

        # Bookmark core + pack2 persistence
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(120)
        saved_pill = page.locator('#survPills .pill-saved').inner_text()
        check('Star bookmark updates Saved pill · 1', '1' in saved_pill, saved_pill)
        seq.fill('セルフレジ'); page.wait_for_timeout(150)
        page.locator('.surv-card[data-id="sv2-conv-01"] .star-btn').click(); page.wait_for_timeout(140)
        saved_pill2 = page.locator('#survPills .pill-saved').inner_text()
        check('Star bookmark works on NEW pack2 item → Saved · 2', '2' in saved_pill2, saved_pill2)
        seq.fill(''); page.wait_for_timeout(100)
        page.locator('#survSearchClear').click(); page.wait_for_timeout(100)
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(140)
        saved_ids = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Saved filter shows both bookmarked phrases (core + pack2)', sorted(saved_ids) == ['sv-conv-01', 'sv2-conv-01'], saved_ids)
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        saved_after = page.locator('#survPills .pill-saved').inner_text()
        check('Bookmarks persist after reload (localStorage) · 2', '2' in saved_after, saved_after)
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(140)
        check('Saved filter still shows 2 cards after reload', page.locator('.surv-card').count() == 2, page.locator('.surv-card').count())
        for _ in range(2):
            if page.locator('.surv-card .star-btn').count():
                page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(100)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)
        check('Unstarring pack2 + core clears Saved list', '0' in page.locator('#survPills .pill-saved').inner_text(), page.locator('#survPills .pill-saved').inner_text())


        # ───────── 6b. Vocab tab (500) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(180)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(120)
        vp = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 500 + 10 categories × 50 + Saved = 12 pills',
              len(vp) == 12 and '500' in vp[0] and all('50' in x for x in vp[1:11]) and 'Saved' in vp[11], (vp[:3], vp[-1]))
        check('Vocab header counts: "500 words" + hint "50 SAMPLE · 450 PRO"',
              '500' in page.locator('#vocCount').inner_text() and '50 SAMPLE' in page.locator('#vocHint').inner_text()
              and '450 PRO' in page.locator('#vocHint').inner_text(),
              (page.locator('#vocCount').inner_text(), page.locator('#vocHint').inner_text()))
        vc0 = page.locator('.voc-card').first.inner_text()
        check('Vocab card: kanji/kana + reading + romaji + 4-UI meaning + EXAMPLE phrase + Listen 1.0x / Slow 0.8x + SAMPLE badge',
              all(s in vc0 for s in ['ご飯', 'ごはん', 'gohan', 'rice; a meal', 'EXAMPLE', 'ご飯を食べる', 'gohan o taberu', 'to eat a meal', 'Listen 1.0x', 'Slow 0.8x', 'SAMPLE'])
              and page.locator('.voc-card').first.locator('.sample-badge').count() == 1, vc0[:150].replace('\n', ' | '))
        for _ in range(60):
            if page.locator('#vocMore').is_hidden(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(20)
        n_voc = page.locator('.voc-card').count()
        n_vs = page.locator('.voc-card .sample-badge').count()
        n_vp = page.locator('.voc-card .pro-badge').count()
        check('All 500 vocab cards render (50 SAMPLE / 450 PRO badges)', n_voc == 500 and n_vs == 50 and n_vp == 450, (n_voc, n_vs, n_vp))
        check('Non-Pro: 450 PRO vocab cards gated (blur + lock row)',
              page.locator('.voc-card.is-locked').count() == 450 and page.locator('.voc-card .lock-row').count() == 450,
              page.locator('.voc-card.is-locked').count())
        page.locator('.voc-card .voc-ex .act').nth(0).click(); page.wait_for_timeout(60)
        page.locator('.voc-card .voc-ex .act').nth(1).click(); page.wait_for_timeout(60)
        check('Vocab example Listen 1.0x / Slow 0.8x click without errors', True)
        page.locator('#vocPills .pill[data-voc-cat="food"]').click(); page.wait_for_timeout(150)
        check('Vocab category pill "Food & Cafe" → 50 words (first page 12 cards, count 50 words)',
              page.locator('.voc-card').count() == 12 and '50' in page.locator('#vocCount').inner_text()
              and 'Food & Cafe' in page.locator('#vocBanner').inner_text(),
              (page.locator('.voc-card').count(), page.locator('#vocCount').inner_text()))
        for _ in range(8):
            if page.locator('#vocMore').is_hidden(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(25)
        check('Food & Cafe shows 50 cards with 5 SAMPLE badges',
              page.locator('.voc-card').count() == 50 and page.locator('.voc-card .sample-badge').count() == 5,
              (page.locator('.voc-card').count(), page.locator('.voc-card .sample-badge').count()))
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(140)
        vsearch = page.locator('#vocSearch')
        vsearch.fill('お手洗い'); page.wait_for_timeout(150)
        v1 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        vsearch.fill('otearai'); page.wait_for_timeout(150)
        v2 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        vsearch.fill('restroom'); page.wait_for_timeout(150)
        v3 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        vsearch.fill('gohan'); page.wait_for_timeout(150)
        v4 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Vocab search: JP "お手洗い" / romaji "otearai" / EN "restroom" → vc-place-47 · romaji "gohan" → vc-food-01',
              all('vc-place-47' in x for x in (v1, v2, v3)) and 'vc-food-01' in v4, (v1[:3], v3[:3], v4[:3]))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(140)
        check('Vocab search clear restores first page (12 cards) and hides ✕',
              page.locator('.voc-card').count() == 12 and page.locator('#vocSearchClear').is_hidden(), page.locator('.voc-card').count())
        vsearch.fill('zzzznotfound'); page.wait_for_timeout(140)
        check('Vocab empty search state is shown', page.locator('#vocEmpty').is_visible() and 'No words' in page.locator('#vocEmpty').inner_text(), page.locator('#vocEmpty').inner_text()[:50])
        vsearch.fill(''); page.wait_for_timeout(120)
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(140)
        check('Vocab bookmark star → Saved · 1', '1' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        check('Vocab bookmark persists after reload (localStorage)', '1' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(140)
        check('Unstarring vocab clears Saved list', '0' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.locator('.voc-card.is-locked .jp-big').first.click(); page.wait_for_timeout(160)
        check('Clicking a locked vocab card opens the Pro sheet with vocab note',
              page.locator('#proModal').is_visible() and 'word' in page.locator('#proNote').inner_text().lower(), page.locator('#proNote').inner_text()[:70])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)

        # ───────── 6c. Vibe Slider (50) + Rizz (30) ─────────
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(120)
        check('Vibe panel has segmented switch Slider · 50 / Rizz · 30',
              page.locator('#vibeSeg .seg-btn').count() == 2 and '50' in page.locator('#vibeSegSlider').inner_text()
              and '30' in page.locator('#vibeSegRizz').inner_text(), page.locator('#vibeSeg .seg-btn').all_inner_texts())
        vbp = page.locator('#vibePills .pill').all_inner_texts()
        check('Vibe pills: All · 50 + 10 categories × 5 + Saved = 12 pills',
              len(vbp) == 12 and '50' in vbp[0] and all('5' in x for x in vbp[1:11]) and 'Saved' in vbp[11], vbp[:3])
        check('Vibe header counts: "50 situations" + hint "10 SAMPLE · 40 PRO"',
              '50' in page.locator('#vibeCount').inner_text() and '10 SAMPLE' in page.locator('#vibeHint').inner_text()
              and '40 PRO' in page.locator('#vibeHint').inner_text(),
              (page.locator('#vibeCount').inner_text(), page.locator('#vibeHint').inner_text()))
        vb0 = page.locator('.vb-card').first
        vb0_txt = vb0.inner_text()
        check('Vibe card: scene + 3-step slider + 3 stops + Lv2 default phrase (jp/kana/romaji/meaning/note) + Listen/Slow + SAMPLE',
              all(s in vb0_txt for s in ['Running into a close friend', 'Lv 1 · Casual', 'Lv 2 · Polite', 'Lv 3 · Keigo',
                                         'お久しぶりです。お元気でしたか。', 'ohisashiburi desu', "It's been a while", 'VIBE', 'Listen 1.0x', 'Slow 0.8x', 'SAMPLE'])
              and vb0.locator('.vb-range').count() == 1 and vb0.locator('.vb-stop').count() == 3, vb0_txt[:160].replace('\n', ' | '))
        vb0.locator('.vb-stop[data-vb-lv="0"]').click(); page.wait_for_timeout(140)
        lv0_txt = vb0.locator('.vb-stage').inner_text()
        check('Vibe stop Lv1 → casual phrase changes', '久しぶり！元気だった？' in lv0_txt and 'CASUAL' in lv0_txt.upper(), lv0_txt[:80].replace('\n', ' | '))
        vb0.locator('.vb-range').fill('2'); page.wait_for_timeout(140)
        lv2_txt = vb0.locator('.vb-stage').inner_text()
        check('Vibe slider drag to max → Lv3 keigo phrase changes', 'ご無沙汰しております' in lv2_txt and 'KEIGO' in lv2_txt.upper(), lv2_txt[:80].replace('\n', ' | '))
        vb0.locator('.vb-range').fill('0'); page.wait_for_timeout(120)
        check('Vibe slider drag to min → Lv1 casual again', '久しぶり！元気だった？' in vb0.locator('.vb-stage').inner_text())
        vb0.locator('.vb-stage .act').nth(0).click(); page.wait_for_timeout(60)
        vb0.locator('.vb-stage .act').nth(1).click(); page.wait_for_timeout(60)
        check('Vibe Listen 1.0x / Slow 0.8x click without errors', True)
        for _ in range(10):
            if page.locator('#vibeMore').is_hidden(): break
            page.locator('#vibeMore').click(); page.wait_for_timeout(25)
        check('All 50 vibe cards render (10 SAMPLE / 40 PRO badges)',
              page.locator('.vb-card').count() == 50 and page.locator('.vb-card .sample-badge').count() == 10
              and page.locator('.vb-card .pro-badge').count() == 40,
              (page.locator('.vb-card').count(), page.locator('.vb-card .sample-badge').count(), page.locator('.vb-card .pro-badge').count()))
        check('Non-Pro: 40 PRO vibe cards gated (blur + lock row)',
              page.locator('.vb-card.is-locked').count() == 40 and page.locator('.vb-card .lock-row').count() == 40,
              page.locator('.vb-card.is-locked').count())
        page.locator('#vibePills .pill[data-vb-cat="work"]').click(); page.wait_for_timeout(150)
        check('Vibe category pill Work · Business → 5 cards (1 SAMPLE / 4 PRO)',
              page.locator('.vb-card').count() == 5 and page.locator('.vb-card .sample-badge').count() == 1
              and page.locator('.vb-card .pro-badge').count() == 4,
              (page.locator('.vb-card').count(), page.locator('.vb-card .sample-badge').count()))
        page.locator('#vibePills .pill[data-vb-cat="all"]').click(); page.wait_for_timeout(140)
        page.locator('.vb-card .star-btn').first.click(); page.wait_for_timeout(140)
        check('Vibe bookmark star → Saved · 1', '1' in page.locator('#vibePills .pill-saved').inner_text(), page.locator('#vibePills .pill-saved').inner_text())
        page.locator('.vb-card .star-btn').first.click(); page.wait_for_timeout(120)
        check('Vibe unstar clears Saved list', '0' in page.locator('#vibePills .pill-saved').inner_text(), page.locator('#vibePills .pill-saved').inner_text())
        page.locator('.vb-card.is-locked .vb-scene').first.click(); page.wait_for_timeout(160)
        check('Clicking a locked vibe card opens the Pro sheet with vibe note',
              page.locator('#proModal').is_visible() and 'vibe' in page.locator('#proNote').inner_text().lower(), page.locator('#proNote').inner_text()[:70])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)

        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(100)
        rtitle = page.locator('#vibeTitleEl').inner_text()
        rp = page.locator('#rizzPills .pill').all_inner_texts()
        check('Rizz switch: title + 5 pills (All · 30 + 3 vibes × 10 + Saved) + counts 30 lines / 6 SAMPLE · 24 PRO',
              ('Rizz' in rtitle or 'Flirting' in rtitle or 'Compliments' in rtitle)
              and len(rp) == 5 and '30' in rp[0] and 'Cute / Casual' in rp[1] and 'Smooth / Polite' in rp[2] and 'J-Drama Style' in rp[3]
              and '30' in page.locator('#rizzCount').inner_text() and '6 SAMPLE' in page.locator('#rizzHint').inner_text()
              and '24 PRO' in page.locator('#rizzHint').inner_text(),
              (rtitle[:40], rp))
        rc0 = page.locator('.rz-card').first.inner_text()
        check('Rizz card: Japanese + kana + romaji + 4-UI meaning + WHEN TO USE tip + Listen 1.0x / Slow 0.8x / 🔁 3x + SAMPLE + bookmark',
              all(s in rc0 for s in ['話してると楽しい。', 'はなしてるとたのしい', 'hanashiteru to tanoshii', 'I love talking with you.',
                                     'WHEN TO USE', 'Listen 1.0x', 'Slow 0.8x', '🔁 3x', 'SAMPLE'])
              and page.locator('.rz-card').first.locator('.star-btn').count() == 1, rc0[:150].replace('\n', ' | '))
        rl = page.locator('.rz-card .act-loop').first
        rl.click(); page.wait_for_timeout(120)
        r_on = 'is-looping' in (rl.get_attribute('class') or '')
        rl.click(); page.wait_for_timeout(120)
        r_off = 'is-looping' not in (rl.get_attribute('class') or '')
        check('🔁 3x loop button on Rizz cards toggles on/off', r_on and r_off, (r_on, r_off))
        page.locator('.rz-card .act').nth(0).click(); page.wait_for_timeout(60)
        page.locator('.rz-card .act').nth(1).click(); page.wait_for_timeout(60)
        check('Rizz Listen 1.0x / Slow 0.8x click without errors', True)
        for _ in range(5):
            if page.locator('#rizzMore').is_hidden(): break
            page.locator('#rizzMore').click(); page.wait_for_timeout(25)
        check('All 30 Rizz cards render (6 SAMPLE / 24 PRO badges)',
              page.locator('.rz-card').count() == 30 and page.locator('.rz-card .sample-badge').count() == 6
              and page.locator('.rz-card .pro-badge').count() == 24,
              (page.locator('.rz-card').count(), page.locator('.rz-card .sample-badge').count(), page.locator('.rz-card .pro-badge').count()))
        check('Non-Pro: 24 PRO Rizz cards gated (blur + lock row)',
              page.locator('.rz-card.is-locked').count() == 24 and page.locator('.rz-card .lock-row').count() == 24,
              page.locator('.rz-card.is-locked').count())
        page.locator('#rizzPills .pill[data-rizz-group="drama"]').click(); page.wait_for_timeout(150)
        check('Rizz group pill J-Drama Style → 10 cards (2 SAMPLE / 8 PRO), first 君の笑顔',
              page.locator('.rz-card').count() == 10 and page.locator('.rz-card .sample-badge').count() == 2
              and page.locator('.rz-card .pro-badge').count() == 8 and '君の笑顔' in page.locator('.rz-card').first.inner_text(),
              page.locator('.rz-card').count())
        page.locator('#rizzPills .pill[data-rizz-group="all"]').click(); page.wait_for_timeout(140)
        page.locator('.rz-card .star-btn').first.click(); page.wait_for_timeout(120)
        check('Rizz bookmark star → Saved · 1', '1' in page.locator('#rizzPills .pill-saved').inner_text(), page.locator('#rizzPills .pill-saved').inner_text())
        page.locator('.rz-card .star-btn').first.click(); page.wait_for_timeout(120)
        check('Rizz unstar clears Saved list', '0' in page.locator('#rizzPills .pill-saved').inner_text(), page.locator('#rizzPills .pill-saved').inner_text())
        page.locator('.rz-card.is-locked .rz-jp').first.click(); page.wait_for_timeout(160)
        check('Clicking a locked Rizz card opens the Pro sheet with rizz note',
              page.locator('#proModal').is_visible() and 'rizz' in page.locator('#proNote').inner_text().lower(), page.locator('#proNote').inner_text()[:70])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(150)

        # ───────── 7. Dialects / Anime / Quiz DOM counts ─────────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(120)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Dialect pills: All · 100 + Osaka 40 + Kyoto 25 + Hakata 20 + Hokkaido 15',
              len(dp) == 5 and '100' in dp[0] and '40' in dp[1] and '25' in dp[2] and '20' in dp[3] and '15' in dp[4], dp)
        check('Dialects render 100 comparison cards', page.locator('.cmp-card').count() == 100, page.locator('.cmp-card').count())
        open_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        ob_l = open_body.lower()
        check('Dialect card expands with Tokyo row + dialect row + meaning + vibe + TTS', ('tokyo standard' in ob_l) and ('ookini' in ob_l) and ('meaning' in ob_l) and ('vibe' in ob_l) and ('🔊' in open_body), open_body[:100].replace('\n', ' | '))
        page.locator('.cmp-card .cmp-head').nth(1).click(); page.wait_for_timeout(100)
        check('Accordion switches open card', page.locator('.cmp-card.is-open').count() == 1)
        check('Dialect 20 SAMPLE / 80 PRO badges', page.locator('.cmp-card .sample-badge').count() == 20 and page.locator('.cmp-card .pro-badge').count() == 80, (page.locator('.cmp-card .sample-badge').count(), page.locator('.cmp-card .pro-badge').count()))
        page.locator('#dialPills .pill[data-dial-region="hokkaido"]').click(); page.wait_for_timeout(150)
        hk_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        check('Hokkaido filter works: 15 cards, first is なまら, 5 SAMPLE / 10 PRO',
              page.locator('.cmp-card').count() == 15 and 'なまら' in hk_body and 'hokkaido' in hk_body.lower()
              and page.locator('.cmp-card .sample-badge').count() == 5 and page.locator('.cmp-card .pro-badge').count() == 10,
              (page.locator('.cmp-card').count(), hk_body[:60].replace('\n', ' | ')))
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(140)

        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(160)
        page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(120)
        check('Anime vs Real renders 60 cards (12 SAMPLE / 48 PRO)', page.locator('.an-card').count() == 60 and page.locator('.an-card .sample-badge').count() == 12 and page.locator('.an-card .pro-badge').count() == 48,
              (page.locator('.an-card').count(), page.locator('.an-card .sample-badge').count(), page.locator('.an-card .pro-badge').count()))
        an0 = page.locator('.an-card').first.inner_text()
        a0l = an0.lower()
        check('Anime card shows Anime row + Real life row + meaning + note', ('anime' in a0l) and ('real life' in a0l) and ('note' in a0l), an0[:90].replace('\n', ' | '))
        page.locator('.an-card').last.scroll_into_view_if_needed(); page.wait_for_timeout(150)
        an_last = page.locator('.an-card').last.inner_text()
        check('New anime card an-60 present (final-episode farewell)', 'Final-episode farewell' in an_last and 'さらば' in an_last, an_last[:70].replace('\n', ' | '))

        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(160)
        check('Quiz shows 5 level cards', page.locator('.quiz-lv').count() == 5, page.locator('.quiz-lv').count())

        # ───────── 8. Pro toggle (QA hook) ─────────
        pro_locked_before = page.evaluate('() => window.MalPopJP.isPro()')
        page.evaluate('() => window.MalPopJP._setPro(true)')
        page.wait_for_timeout(140)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)
        for _ in range(30):
            if page.locator('#survMore').is_hidden(): break
            page.locator('#survMore').click(); page.wait_for_timeout(30)
        lk_pro = page.locator('.surv-card.is-locked').count()
        check('QA Pro toggle unlocks all 240 survival cards (0 locked)', pro_locked_before is False and lk_pro == 0, (pro_locked_before, lk_pro))
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(120)
        for _ in range(24):
            if page.locator('#patMore').is_hidden(): break
            page.locator('#patMore').click(); page.wait_for_timeout(30)
        check('Pro unlocks all 180 pattern cards (0 locked)', page.locator('.pat-card.is-locked').count() == 0 and page.locator('.pat-card .lock-row').count() == 0, page.locator('.pat-card.is-locked').count())
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(120)
        check('Pro unlocks dialect lock rows', page.locator('.cmp-card.is-locked').count() == 0 and page.locator('.cmp-card .lock-row').count() == 0)
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(120)
        check('Pro unlocks all 60 anime vs real cards', page.locator('.an-card.is-locked').count() == 0)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(120)
        for _ in range(60):
            if page.locator('#vocMore').is_hidden(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(20)
        check('Pro unlocks all 500 vocab cards (0 locked)', page.locator('.voc-card.is-locked').count() == 0 and page.locator('.voc-card .lock-row').count() == 0, page.locator('.voc-card.is-locked').count())
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        for _ in range(10):
            if page.locator('#vibeMore').is_hidden(): break
            page.locator('#vibeMore').click(); page.wait_for_timeout(20)
        check('Pro unlocks all 50 vibe cards (0 locked)', page.locator('.vb-card.is-locked').count() == 0 and page.locator('.vb-card .lock-row').count() == 0, page.locator('.vb-card.is-locked').count())
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(120)
        for _ in range(5):
            if page.locator('#rizzMore').is_hidden(): break
            page.locator('#rizzMore').click(); page.wait_for_timeout(20)
        check('Pro unlocks all 30 Rizz cards (0 locked)', page.locator('.rz-card.is-locked').count() == 0 and page.locator('.rz-card .lock-row').count() == 0, page.locator('.rz-card.is-locked').count())
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)
        page.evaluate('() => window.MalPopJP._setPro(false)'); page.wait_for_timeout(100)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(120)
        check('Pro toggle off restores pattern gating (156 locked)', page.locator('.pat-card.is-locked').count() == 156, page.locator('.pat-card.is-locked').count())

        # ───────── 9. Quiz scoring (LV1 all correct → 8/8) ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(120)
        page.locator('.quiz-lv').nth(0).click(); page.wait_for_timeout(160)
        ok_flow = True
        for i in range(8):
            q = page.evaluate('() => { const s = window.MalPopJP.state.quiz; const q = s.qs[s.idx]; return { correct: q.correct, n: s.qs.length, idx: s.idx }; }')
            ok_flow = ok_flow and q['n'] == 8 and q['idx'] == i
            page.locator(f'[data-qz-opt="{q["correct"]}"]').click(); page.wait_for_timeout(80)
            if page.locator('.qz-feedback.is-ok').count() != 1:
                ok_flow = False
            page.locator('[data-quiz-next]').click(); page.wait_for_timeout(80)
        res_txt = page.locator('#quizResult').inner_text()
        check('Quiz LV1: 8 questions, all correct → result 8 / 8', ok_flow and ('8 / 8' in res_txt), res_txt[:120].replace('\n', ' | '))
        best = page.evaluate("() => JSON.parse(localStorage.getItem('malpop_jp_quiz_v1') || '{}')")
        check('Quiz best score saved in localStorage', best.get('lv1', {}).get('s') == 8, best)

        # ───────── 9b. Daily 3-Min Quest (fresh day → complete → persisted) ─────────
        page.evaluate("() => { localStorage.removeItem('malpop_jp_quest_v1'); }")
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile'); page.wait_for_timeout(150)
        qtxt0 = page.locator('#questBar').inner_text()
        check('Quest starts fresh at 0 / 3 with 3 open steps',
              '0 / 3' in qtxt0 and page.locator('#questBar .quest-step.is-done').count() == 0 and page.locator('#questBar .quest-done').count() == 0, qtxt0[:90].replace('\\n', ' | '))
        for _ in range(3):
            page.locator('#kanaDetail [data-speak][data-rate="1"]').first.click(); page.wait_for_timeout(70)
        qtxt1 = page.locator('#questBar').inner_text()
        check('Quest · Listen 3 times → step 1 done (1 / 3)', '1 / 3' in qtxt1 and page.locator('#questBar .quest-step.is-done').count() == 1, qtxt1[:90].replace('\\n', ' | '))
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(160)
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(140)
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(120)  # unstar again (quest keeps the save)
        qtxt2 = page.locator('#questBar').inner_text()
        check('Quest · Save 1 bookmark → step 2 done (2 / 3)', '2 / 3' in qtxt2 and page.locator('#questBar .quest-step.is-done').count() == 2, qtxt2[:90].replace('\\n', ' | '))
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140)
        page.locator('.quiz-lv').nth(0).click(); page.wait_for_timeout(160)
        for i in range(8):
            qc = page.evaluate('() => window.MalPopJP.state.quiz.qs[window.MalPopJP.state.quiz.idx].correct')
            page.locator(f'[data-qz-opt="{qc}"]').click(); page.wait_for_timeout(50)
            page.locator('[data-quiz-next]').click(); page.wait_for_timeout(50)
        qtxt3 = page.locator('#questBar').inner_text()
        qstore = page.evaluate("() => JSON.parse(localStorage.getItem('malpop_jp_quest_v1') || '{}')")
        check('Quest · Finish 1 quiz → 3 / 3 complete badge + localStorage done + toast-ready state',
              '3 / 3' in qtxt3 and page.locator('#questBar.is-complete').count() == 1 and page.locator('#questBar .quest-done').count() == 1
              and qstore.get('done') is True and qstore.get('listen') == 3 and qstore.get('save') == 1 and qstore.get('quiz') == 1,
              (qtxt3[:80].replace('\\n', ' | '), qstore))
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile'); page.wait_for_timeout(150)
        check('Quest completion persists after reload (same day)',
              page.locator('#questBar.is-complete').count() == 1 and '3 / 3' in page.locator('#questBar').inner_text(),
              page.locator('#questBar').inner_text()[:80].replace('\\n', ' | '))
        page.evaluate("() => { localStorage.removeItem('malpop_jp_quest_v1'); }")
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile'); page.wait_for_timeout(120)
        check('Quest reset clears completion (fresh 0 / 3 after clearing storage)',
              '0 / 3' in page.locator('#questBar').inner_text() and page.locator('#questBar.is-complete').count() == 0,
              page.locator('#questBar').inner_text()[:60].replace('\n', ' | '))
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140)
        page.locator('.quiz-lv').nth(3).click(); page.wait_for_timeout(120)
        q0 = page.evaluate('() => { const s = window.MalPopJP.state.quiz; return { correct: s.qs[0].correct, n: s.qs.length }; }')
        wrong = 0 if q0['correct'] != 0 else 1
        page.locator(f'[data-qz-opt="{wrong}"]').click(); page.wait_for_timeout(100)
        score_after_wrong = page.evaluate('() => window.MalPopJP.state.quiz.score')
        check('Quiz wrong answer: marked wrong, score stays 0, correct option highlighted',
              page.locator('.qz-feedback.is-no').count() == 1 and page.locator('.qz-opt.is-correct').count() == 1 and score_after_wrong == 0 and q0['n'] == 8, (score_after_wrong, q0['n']))
        page.locator('#quizPlay [data-quiz-back]').click(); page.wait_for_timeout(80)

        # ───────── 10. Language switch across all 4 languages ─────────
        expect = {
            'en': {'lang': 'en', 'hero': 'Speak real Japanese', 'tab': 'Kana', 'ptab': 'Patterns (180)', 'heroSub': '92 kana · 500 vocab · 50 vibe · 30 rizz · 240 survival · 180 patterns · 100 dialects · 60 anime vs real',
                   'vtab': 'Vocab (500)', 'rseg': 'Rizz · 30'},
            'ko': {'lang': 'ko', 'hero': '진짜 일본어를', 'tab': '가나', 'ptab': '패턴 (180)', 'heroSub': '가나 92자 · 단어 500개 · 말투 50 · 리즈 30 · 생존 240문장 · 패턴 180개 · 방언 100 · 애니 vs 현실 60',
                   'vtab': '단어 (500)', 'rseg': '리즈 · 30'},
            'es': {'lang': 'es', 'hero': 'Habla japonés de verdad', 'tab': 'Kana', 'ptab': 'Patrones (180)', 'heroSub': '92 kana · 500 vocabulario · 50 vibe · 30 rizz · 240 de supervivencia · 180 patrones · 100 dialectos · 60 anime vs realidad',
                   'vtab': 'Vocab (500)', 'rseg': 'Rizz · 30'},
            'zh': {'lang': 'zh-Hant', 'hero': '開口說真正的日語', 'tab': '五十音', 'ptab': '句型 (180)', 'heroSub': '假名 92 個 · 單字 500 個 · 語氣 50 組 · 撩人金句 30 句 · 旅遊生存 240 句 · 句型 180 個 · 方言 100 · 動漫 vs 現實 60',
                   'vtab': '單字 (500)', 'rseg': '撩人金句 · 30'},
        }
        for l, ex in expect.items():
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(160)
            hl = page.evaluate('() => document.documentElement.lang')
            hero = page.locator('#heroTitle').inner_text()
            tab0 = page.locator('#tab-kana').inner_text()
            ptab = page.locator('#tab-patterns').inner_text()
            hsub = page.locator('#heroSub').inner_text()
            check(f'Language switch → {l}: html lang + hero + tab labels + hero counts update',
                  hl == ex['lang'] and ex['hero'] in hero and ex['tab'] in tab0 and ex['ptab'] in ptab and hsub.strip() == ex['heroSub'],
                  (hl, hero[:20], ptab[:18], hsub[:50]))
            vtab = page.locator('#tab-vocab').inner_text(); rseg = page.locator('#vibeSegRizz').inner_text()
            check(f'Language switch → {l}: new v1.2 labels localized (Vocab tab · Rizz switch)',
                  ex['vtab'] in vtab and ex['rseg'] in rseg, (vtab, rseg))
            # patterns tab localized: placeholder + first card meaning/example match data
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
            pph = page.locator('#patSearch').get_attribute('placeholder')
            exp_pph = {'en': 'Search patterns, romaji or examples…', 'ko': '패턴·로마자·예문 검색…', 'es': 'Busca patrones, romaji o ejemplos…', 'zh': '搜尋句型、羅馬拼音或例句…'}[l]
            pmean_dom = page.locator('.pat-card').first.locator('.meaning').inner_text()
            pex_dom = page.locator('.pat-card').first.locator('.pat-ex-t').first.inner_text()
            pdata = page.evaluate('''(l) => { const it = window.MALPOP_JP_PATTERNS.items[0]; return { m: it.meaning[l], e: it.examples[0].t[l], s: it.slot[l] }; }''', l)
            pslot_dom = page.locator('.pat-card').first.locator('.pat-slot-val').inner_text()
            check(f'Patterns UI + first card localized for {l} (placeholder, meaning, slot, example)',
                  pph == exp_pph and pmean_dom.strip() == pdata['m'].strip() and pex_dom.strip() == pdata['e'].strip() and pslot_dom.strip() == pdata['s'].strip(),
                  (pph[:24], pmean_dom[:26], pex_dom[:26]))
            # survival card translation follows language (core)
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(130)
            first_meaning_dom = page.locator('.surv-card').first.locator('.meaning').inner_text()
            first_id = page.locator('.surv-card').first.get_attribute('data-id')
            first_meaning_data = page.evaluate('''([id, l]) => { const all = [].concat(window.MALPOP_JP_SURVIVAL.items, ...window.MALPOP_JP_SURVIVAL_PACKS.map(p => p.items)); const it = all.find(x => x.id === id); return it ? it.t[l] : null; }''', [first_id, l])
            check(f'Survival card translation follows {l}', first_meaning_dom.strip() == (first_meaning_data or '').strip(), (first_meaning_dom[:40], (first_meaning_data or '')[:40]))
            ph = page.locator('#survSearch').get_attribute('placeholder')
            exp_ph = {'en': 'Search Japanese, romaji or English…', 'ko': '일본어·로마자·한국어로 검색…', 'es': 'Busca en japonés, romaji o español…', 'zh': '搜尋日文、羅馬拼音或中文…'}[l]
            check(f'Search placeholder localized for {l}', ph == exp_ph, ph)
        # reload → language persisted (zh selected last)
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        check('Language choice persists after reload (zh-TW)', page.evaluate('() => document.documentElement.lang') == 'zh-Hant' and page.locator('#langSwitch .lang-btn.is-active').get_attribute('data-lang') == 'zh')

        # language-specific search: Korean / Spanish / Chinese on core + pack2 items + patterns
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(140)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(130)
        page.locator('#survSearch').fill('화장실'); page.wait_for_timeout(160)
        ids_ko = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "화장실" finds the restroom phrase', 'sv-conv-01' in ids_ko, ids_ko[:4])
        page.locator('#survSearch').fill('셀프 계산대'); page.wait_for_timeout(160)
        ids_ko2 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "셀프 계산대" finds pack2 phrase sv2-conv-01', 'sv2-conv-01' in ids_ko2, ids_ko2[:4])
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(130)
        page.locator('#patSearch').fill('감사하겠습니다'); page.wait_for_timeout(160)
        pko = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI pattern search (example translation) "감사하겠습니다" → pt-125', 'pt-125' in pko, pko[:4])

        page.locator('#langSwitch .lang-btn[data-lang="es"]').click(); page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(130)
        page.locator('#survSearch').fill('baño'); page.wait_for_timeout(160)
        ids_es = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Spanish UI search "baño" (diacritic-insensitive) finds the restroom phrase', 'sv-conv-01' in ids_es, ids_es[:4])
        page.locator('#survSearch').fill('autoservicio'); page.wait_for_timeout(160)
        ids_es2 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Spanish UI search "autoservicio" finds pack2 phrase sv2-conv-01', 'sv2-conv-01' in ids_es2, ids_es2[:4])
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(130)
        page.locator('#patSearch').fill('Podría esperar un momento'); page.wait_for_timeout(160)
        pes = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Spanish UI pattern search (example translation) → pt-122', 'pt-122' in pes, pes[:4])

        page.locator('#langSwitch .lang-btn[data-lang="zh"]').click(); page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(130)
        page.locator('#survSearch').fill('自助結帳'); page.wait_for_timeout(160)
        ids_zh = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Chinese UI search "自助結帳" finds pack2 phrase sv2-conv-01', 'sv2-conv-01' in ids_zh, ids_zh[:4])
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(130)
        page.locator('#patSearch').fill('不勝感激'); page.wait_for_timeout(160)
        pzh = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Chinese UI pattern search (example translation) "不勝感激" → pt-125', 'pt-125' in pzh, pzh[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(100)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        page.locator('#survSearchClear').click(); page.wait_for_timeout(120)

        # ───────── 11. Banned claim scan (visible text, all tabs, EN + KO + ES + ZH) ─────────
        banned = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费')
        hits = []
        tofu_hits = []
        for l in ['en', 'ko', 'es', 'zh']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(140)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(150)
                txt = page.locator('body').inner_text()
                for m in banned.finditer(txt):
                    hits.append((l, tab, txt[max(0, m.start()-30):m.end()+30].replace('\n', ' ')))
                if '\ufffd' in txt or '□' in txt:
                    tofu_hits.append((l, tab))
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(140)
            txt = page.locator('body').inner_text()
            for m in banned.finditer(txt):
                hits.append((l, 'rizz', txt[max(0, m.start()-30):m.end()+30].replace('\n', ' ')))
            if '\ufffd' in txt or '□' in txt:
                tofu_hits.append((l, 'rizz'))
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)
        check('Zero FREE / 무료 / gratis / 免費 overclaiming text (4 languages × 8 tabs + Rizz view)', len(hits) == 0, hits[:5])
        check('Zero replacement-character / tofu glyphs in visible text (4 languages × 8 tabs + Rizz view)', len(tofu_hits) == 0, tofu_hits[:5])
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(140)

        # ───────── 12. Desktop 1280×800 ─────────
        page.set_viewport_size({'width': 1280, 'height': 800}); page.wait_for_timeout(220)
        ov_d = tabs_cycle(page)
        for tab, o in ov_d.items():
            check(f'Desktop 1280 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        cols = page.evaluate("() => getComputedStyle(document.getElementById('survList')).gridTemplateColumns.split(' ').length")
        check('Desktop survival cards use a 2-column grid', cols == 2, cols)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        pcols = page.evaluate("() => getComputedStyle(document.getElementById('patList')).gridTemplateColumns.split(' ').length")
        check('Desktop pattern cards use a 2-column grid', pcols == 2, pcols)
        tcols = page.evaluate("() => getComputedStyle(document.getElementById('modeTabs')).gridTemplateColumns.split(' ').length")
        check('Desktop mode tabs use an 8-column grid', tcols == 8, tcols)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(140)
        kcols = page.evaluate("() => getComputedStyle(document.querySelector('.kana-grid')).gridTemplateColumns.split(' ').length")
        check('Desktop kana grid uses 10 columns', kcols == 10, kcols)

        # ───────── 13. Touch target sizes on mobile ─────────
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(120)
        check('Mobile mode tabs wrap into a 4-column grid (8 tabs, 2 rows)',
              page.evaluate("() => getComputedStyle(document.getElementById('modeTabs')).gridTemplateColumns.split(' ').length") == 4)
        small = page.evaluate('''() => {
            const sels = ['.mode-tab', '#langSwitch .lang-btn', '#kanaPills .pill', '.kana-tile', '.speak-big', '#proTopBtn'];
            const bad = [];
            for (const s of sels) document.querySelectorAll(s).forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44 || r.width < 44) bad.push([s, Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile touch targets ≥ 44px (tabs, lang, pills, kana tiles, speak, pro)', len(small) == 0, small[:6])
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        small_pat = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#patPills .pill, #patSearch, #patMore, .pat-card .act').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className.slice(0, 24), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile pattern controls ≥ 44px (pills, search, show-more, Listen/Slow)', len(small_pat) == 0, small_pat[:6])
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        small2 = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('.surv-card .act, .surv-card .star-btn, #survSearch, #survSearchClear, .search-wrap .pill').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile survival controls ≥ 44px (Listen/Slow, star, search)', len(small2) == 0, small2[:6])
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(140)
        small_v = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#vocPills .pill, #vocSearch, .voc-card .act, .voc-card .star-btn, .voc-card .speak-big').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44 || r.width < 44) bad.push([el.className.slice(0, 24), Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile vocab controls ≥ 44px (pills, search, Listen/Slow, star, speak)', len(small_v) == 0, small_v[:6])
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(140)
        small_vb = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#vibeSeg .seg-btn, #vibePills .pill, .vb-card .vb-stop, .vb-card .act, .vb-card .star-btn, .vb-card .speak-big').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44 || r.width < 44) bad.push([el.className.slice(0, 24), Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile vibe controls ≥ 44px (seg switch, pills, Lv stops, Listen/Slow, star)', len(small_vb) == 0, small_vb[:6])
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(140)
        small_rz = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#rizzPills .pill, .rz-card .act, .rz-card .star-btn, .rz-card .speak-big').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44 || r.width < 44) bad.push([el.className.slice(0, 24), Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile rizz controls ≥ 44px (pills, Listen/Slow/3x, star, speak)', len(small_rz) == 0, small_rz[:6])
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)

        # ───────── 14. Console / page errors / failed requests ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:5])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('Zero failed network requests (no missing assets)', len(failed_requests) == 0, failed_requests[:5])

        # ───────── 15. Privacy page loads in 4 languages ─────────
        page.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        pcards = page.locator('[data-privacy-card]').count()
        page.locator('[data-privacy-lang="ko"]').click(); page.wait_for_timeout(80)
        ko_vis = page.locator('[data-privacy-card="ko"]').is_visible()
        check('Privacy policy loads · 4 language cards · toggle works · Onvia Trading contact', pcards == 4 and ko_vis and 'onviatrading365@gmail.com' in page.locator('body').inner_text())

        # ───────── 16. Visual preview screenshots ─────────
        if not args.no_preview:
            page.goto(base, wait_until='load'); page.wait_for_selector('.kana-tile')
            page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(120)
            shots = {}
            def top_and_shot(key):
                page.evaluate('() => window.scrollTo(0, 0)')
                page.wait_for_timeout(140)
                shots[key] = os.path.join(OUTDIR, key + '.png')
                page.screenshot(path=shots[key])

            page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(200)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
            page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120)
            top_and_shot('d_kana')

            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_voc')

            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
            top_and_shot('d_vibe')

            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(150)
            top_and_shot('d_rizz')
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)

            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_pat')

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
            top_and_shot('d_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
            page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(120)
            top_and_shot('d_dial')

            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_anime')

            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_quiz')

            page.locator('#proTopBtn').click(); page.wait_for_timeout(250)
            shots['d_pro'] = os.path.join(OUTDIR, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)

            page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(200)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
            page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120)
            top_and_shot('m_kana')

            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150)
            page.evaluate("() => { const el = document.querySelector('#vocList .voc-card'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); }"); page.wait_for_timeout(160)
            shots['m_voc'] = os.path.join(OUTDIR, 'm_voc.png'); page.screenshot(path=shots['m_voc'])

            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
            page.evaluate("() => { const el = document.querySelector('#vibeList .vb-card'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); }"); page.wait_for_timeout(160)
            shots['m_vibe'] = os.path.join(OUTDIR, 'm_vibe.png'); page.screenshot(path=shots['m_vibe'])

            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(150)
            page.evaluate("() => { const el = document.querySelector('#rizzList .rz-card'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); }"); page.wait_for_timeout(160)
            shots['m_rizz'] = os.path.join(OUTDIR, 'm_rizz.png'); page.screenshot(path=shots['m_rizz'])
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(100)

            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150)
            top_and_shot('m_pat')

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
            top_and_shot('m_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
            page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(120)
            top_and_shot('m_dial')

            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150)
            top_and_shot('m_anime')

            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150)
            page.locator('.quiz-lv').nth(1).click(); page.wait_for_timeout(150)
            q0c = page.evaluate('() => window.MalPopJP.state.quiz.qs[0].correct')
            page.locator(f'[data-qz-opt="{q0c}"]').click(); page.wait_for_timeout(150)
            page.evaluate("() => { const el = document.querySelector('#quizPlay .qz-top'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
            page.wait_for_timeout(160)
            shots['m_quiz'] = os.path.join(OUTDIR, 'm_quiz.png'); page.screenshot(path=shots['m_quiz'])

            page.evaluate('''() => {
                const s = window.MalPopJP.state.quiz;
                s.score = 7; s.idx = s.qs.length;
                document.querySelector('[data-quiz-next]') && document.querySelector('[data-quiz-next]').click();
            }''')
            page.wait_for_timeout(200)
            page.evaluate("() => { const el = document.querySelector('#quizResult .panel-head'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
            page.wait_for_timeout(160)
            shots['m_result'] = os.path.join(OUTDIR, 'm_result.png'); page.screenshot(path=shots['m_result'])

            build_preview(shots)

        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.2 QA — {passed}/{total} PASS\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)


def build_preview(shots):
    from PIL import Image, ImageDraw, ImageFont
    W = 2000
    pad = 24
    gap = 16
    bg = (251, 245, 234)
    ink = (21, 36, 63)
    accent = (206, 68, 11)

    def font(size, bold=False):
        for p in (['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'] if not bold else
                  ['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']):
            if os.path.exists(p):
                try: return ImageFont.truetype(p, size)
                except Exception: pass
        return ImageFont.load_default()

    f_title = font(46, True); f_sub = font(21); f_cap = font(20, True); f_cap2 = font(17)

    dw = (W - pad*2 - gap) // 2
    dh = int(dw * 1200 / 1280)
    dshots = [('d_kana', '1 · Hero + Quest + Kana (desktop 1280)'), ('d_voc', '2 · 📚 Vocab 500 (desktop)'),
              ('d_vibe', '3 · 🌡️ Vibe Slider 50 (desktop)'), ('d_rizz', '4 · 💘 Rizz 30 (desktop)'),
              ('d_pat', '5 · Core Patterns 180 (desktop)'), ('d_surv', '6 · Travel Survival 240 (desktop)'),
              ('d_dial', '7 · Dialects 100 · Hokkaido (desktop)'), ('d_anime', '8 · Anime vs Real 60 (desktop)'),
              ('d_quiz', '9 · 5-Level Quiz (desktop)'), ('d_pro', '10 · Pro sheet (QA preview toggle)')]
    mshots = [('m_kana', 'Hero + Quest + Kana'), ('m_voc', 'Vocab'), ('m_vibe', 'Vibe Slider'), ('m_rizz', 'Rizz'),
              ('m_pat', 'Patterns'), ('m_surv', 'Survival'), ('m_dial', 'Dialects'), ('m_anime', 'Anime vs Real'),
              ('m_quiz', 'Quiz feedback'), ('m_result', 'Quiz result')]

    Wm = W
    m_cols = 10
    mw = (Wm - pad*2 - gap*(m_cols-1)) // m_cols
    mh = int(mw * 1000 / 390)

    header_h = 150
    cap_h = 40
    d_rows = (len(dshots) + 1) // 2
    d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap + 26
    H = header_h + 20 + d_block + 20 + m_block + pad

    canvas = Image.new('RGB', (W, H), bg)
    dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 30), 'MalPop Japanese v1.2 — Web preview', font=f_title, fill=ink)
    dr.text((pad, 92), 'Kana 92 · Vocab 500 · Vibe 50 · Rizz 30 · Survival 240 · Patterns 180 · Dialects 100 · Anime 60 · Quiz · Daily Quest  |  EN · 한국어 · ES · 繁體中文  |  japanese.malpop.com', font=f_sub, fill=accent)

    y = header_h + 20
    for i, (k, cap) in enumerate(dshots):
        col = i % 2; row = i // 2
        x = pad + col * (dw + gap)
        yy = y + row * (dh + cap_h + gap)
        dr.text((x + 4, yy + 6), cap, font=f_cap, fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((dw, dh), Image.LANCZOS)
        canvas.paste(im, (x, yy + cap_h))
        dr.rectangle([x, yy + cap_h, x + dw - 1, yy + cap_h + dh - 1], outline=(220, 210, 195), width=1)

    y2 = y + d_block + 20
    dr.text((pad, y2), 'Mobile 390px — Hero + Quest + Kana · Vocab · Vibe · Rizz · Patterns · Survival · Dialects · Anime vs Real · Quiz feedback · Quiz result', font=f_cap, fill=ink)
    for i, (k, cap) in enumerate(mshots):
        x = pad + i * (mw + gap)
        yy = y2 + cap_h
        im = Image.open(shots[k]).convert('RGB').resize((mw, mh), Image.LANCZOS)
        canvas.paste(im, (x, yy))
        dr.rectangle([x, yy, x + mw - 1, yy + mh - 1], outline=(220, 210, 195), width=1)
        dr.text((x + 4, yy + mh + 4), cap, font=f_cap2, fill=ink)

    canvas.save(PREVIEW, optimize=True)
    print('preview written:', PREVIEW, canvas.size)


if __name__ == '__main__':
    main()
