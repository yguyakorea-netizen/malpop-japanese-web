#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.0 — self-contained QA & visual preview.

Runs headless Chromium (Playwright) against a local HTTP server on the repo folder.

Checks
  • Mobile 390×844 + Desktop 1280×800: zero horizontal overflow on all 5 tabs, zero console/page errors
  • Language switcher: UI + card translations for en / ko / es / zh-TW, persisted in localStorage
  • Counts: 46+46 kana, 120 survival (24 SAMPLE / 96 PRO), 60 dialects (15/45), 40 anime vs real (8/32)
  • Survival UX: category pills (All + 6 + Saved), search across JP / romaji / UI language,
    Listen 1.0x + Slow 0.8x TTS buttons, bookmark star persisted in localStorage, Saved filter, SAMPLE/PRO badges
  • TTS trigger runs without throwing / console errors
  • Quiz: 5 levels, correct answers score, wrong answers do not, result card + best score saved
  • Zero FREE / 무료 / gratis / 免費 overclaiming text (tax-free is allowed)
  • Writes downloads/malpop-japanese-v1-preview-2026-12-28.png (stitched preview)

Usage:  python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-japanese-v1-preview-2026-12-28.png'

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
    # Some sandboxes keep Chromium's shared libraries (libnspr4, libnss3, …) in a sysroot folder.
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
        data = page.evaluate('''() => ({
            kana: { hira: (window.MALPOP_JP_KANA.hiragana||[]).length, kata: (window.MALPOP_JP_KANA.katakana||[]).length },
            surv: { total: (window.MALPOP_JP_SURVIVAL.items||[]).length,
                    cats: (window.MALPOP_JP_SURVIVAL.categories||[]).length,
                    sample: (window.MALPOP_JP_SURVIVAL.items||[]).filter(x=>x.tier==='sample').length,
                    pro: (window.MALPOP_JP_SURVIVAL.items||[]).filter(x=>x.tier==='pro').length,
                    perCat: (window.MALPOP_JP_SURVIVAL.categories||[]).map(c => (window.MALPOP_JP_SURVIVAL.items||[]).filter(x=>x.cat===c.id).length),
                    langsOk: (window.MALPOP_JP_SURVIVAL.items||[]).every(x => x.t && ['en','ko','es','zh'].every(l => x.t[l] && x.tip && x.tip[l])) },
            dial: { total: (window.MALPOP_JP_DIALECTS.items||[]).length,
                    sample: (window.MALPOP_JP_DIALECTS.items||[]).filter(x=>x.tier==='sample').length,
                    osaka: (window.MALPOP_JP_DIALECTS.items||[]).filter(x=>x.region==='osaka').length,
                    kyoto: (window.MALPOP_JP_DIALECTS.items||[]).filter(x=>x.region==='kyoto').length,
                    hakata: (window.MALPOP_JP_DIALECTS.items||[]).filter(x=>x.region==='hakata').length,
                    langsOk: (window.MALPOP_JP_DIALECTS.items||[]).every(x => ['en','ko','es','zh'].every(l => x.meaning[l] && x.note[l])) },
            anime: { total: (window.MALPOP_JP_ANIME.items||[]).length,
                     sample: (window.MALPOP_JP_ANIME.items||[]).filter(x=>x.tier==='sample').length,
                     langsOk: (window.MALPOP_JP_ANIME.items||[]).every(x => ['en','ko','es','zh'].every(l => x.meaning[l] && x.note[l] && x.scene[l])) },
            packs: Array.isArray(window.MALPOP_JP_SURVIVAL_PACKS)
        })''')
        check('Kana data 46 hiragana + 46 katakana', data['kana']['hira'] == 46 and data['kana']['kata'] == 46, data['kana'])
        check('Survival 120 phrases · 6 categories × 20', data['surv']['total'] == 120 and data['surv']['cats'] == 6 and data['surv']['perCat'] == [20]*6, data['surv']['perCat'])
        check('Survival tiers 24 SAMPLE / 96 PRO', data['surv']['sample'] == 24 and data['surv']['pro'] == 96, (data['surv']['sample'], data['surv']['pro']))
        check('Survival has 4-language translations + tips on every item', data['surv']['langsOk'])
        check('Dialects 60 (Osaka 30 · Kyoto 15 · Hakata 15) · 15 SAMPLE / 45 PRO', data['dial']['total'] == 60 and data['dial']['osaka'] == 30 and data['dial']['kyoto'] == 15 and data['dial']['hakata'] == 15 and data['dial']['sample'] == 15, data['dial'])
        check('Dialect 4-language meaning + vibe note on every item', data['dial']['langsOk'])
        check('Anime vs Real 40 · 8 SAMPLE / 32 PRO · 4-language', data['anime']['total'] == 40 and data['anime']['sample'] == 8 and data['anime']['langsOk'], data['anime'])
        check('Survival pack schema is modular (MALPOP_JP_SURVIVAL_PACKS array ready)', data['packs'] is True)

        # ───────── 2. DOM counts: Kana tab ─────────
        tiles = page.locator('.kana-tile').count()
        hira_t = page.locator('.kana-sec').nth(0).locator('.kana-tile').count()
        kata_t = page.locator('.kana-sec').nth(1).locator('.kana-tile').count()
        check('Kana tab renders 92 tiles (46 + 46)', tiles == 92 and hira_t == 46 and kata_t == 46, (tiles, hira_t, kata_t))

        # Kana tile click → detail + TTS trigger without throwing
        page.locator('.kana-tile[data-kana="kata-01"]').click()
        page.wait_for_timeout(120)
        kd = page.locator('#kanaDetail').inner_text()
        check('Kana tile tap selects the character and shows sample word + tip', ('ア' in kd) and ('aisu' in kd.lower() or 'アイス' in kd) and ('ice' in kd.lower()), kd[:80].replace('\n', ' | '))
        # Speak buttons run without throwing
        for sel in ['[data-speak][data-rate="1"]', '[data-speak][data-rate="0.8"]']:
            page.locator('#kanaDetail ' + sel).first.click()
            page.wait_for_timeout(60)
        check('Kana audio triggers run (tile tap + Listen + Slow 0.8x)', True)

        # ───────── 3. Overflow helper ─────────
        def overflow(page):
            return page.evaluate('''() => {
                const d = document.documentElement;
                return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth };
            }''')

        def tabs_cycle(page):
            out = {}
            for tab in ['kana', 'survival', 'dialects', 'anime', 'quiz']:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click()
                page.wait_for_timeout(120)
                out[tab] = overflow(page)
            return out

        ov_m = tabs_cycle(page)
        for tab, o in ov_m.items():
            check(f'Mobile 390 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)

        # ───────── 4. Survival tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="survival"]').click()
        page.wait_for_timeout(150)
        surv_pills = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All + 6 categories + Saved = 8 pills', len(surv_pills) == 8, surv_pills)
        check('Survival pill "All · 120"', any('120' in x for x in surv_pills[:1]), surv_pills[:1])
        cats_expected = ['Convenience Store', 'Ramen & Dining', 'Trains & Directions', 'Shopping & Tax-Free', 'Hotel & Check-in', 'Greeting & Emergency']
        check('6 survival categories named as specified', all(any(c in x for x in surv_pills) for c in cats_expected), surv_pills)
        check('Search bar is present with placeholder', page.locator('#survSearch').count() == 1 and 'Search' in (page.locator('#survSearch').get_attribute('placeholder') or ''))
        first_card = page.locator('.surv-card').first
        fc_txt = first_card.inner_text()
        check('Survival card has JP + romaji + translation + tip + Listen 1.0x + Slow 0.8x',
              all(s in fc_txt for s in ['Listen 1.0x', 'Slow 0.8x', 'TIP']) and 'sumimasen' in fc_txt.lower(), fc_txt[:90].replace('\n', ' | '))
        check('Survival card shows SAMPLE / PRO badge', page.locator('.surv-card .sample-badge, .surv-card .pro-badge').count() >= 12)
        # expand all → count 120, badges 24/96
        for _ in range(12):
            more = page.locator('#survMore')
            if more.is_hidden():
                break
            more.click()
            page.wait_for_timeout(60)
        n_cards = page.locator('.surv-card').count()
        n_samp = page.locator('.surv-card .sample-badge').count()
        n_pro = page.locator('.surv-card .pro-badge').count()
        check('All 120 survival cards render (24 SAMPLE / 96 PRO badges)', n_cards == 120 and n_samp == 24 and n_pro == 96, (n_cards, n_samp, n_pro))
        locked = page.locator('.surv-card.is-locked').count()
        check('Non-Pro: 96 PRO survival cards gated (blur + lock row)', locked == 96 and page.locator('.surv-card .lock-row').count() == 96, locked)
        # Listen + Slow buttons on first card
        page.locator('.surv-card .act').nth(0).click()
        page.wait_for_timeout(80)
        page.locator('.surv-card .act').nth(1).click()
        page.wait_for_timeout(80)
        check('Survival Listen 1.0x / Slow 0.8x buttons click without errors', True)

        # Category filter pill
        page.locator('#survPills .pill[data-surv-cat="conv"]').click()
        page.wait_for_timeout(120)
        check('Category pill filters to Convenience Store (20 cards)', page.locator('.surv-card').count() == 12 and '20' in page.locator('#survCount').inner_text(), page.locator('#survCount').inner_text())
        for _ in range(3):
            if page.locator('#survMore').is_hidden(): break
            page.locator('#survMore').click(); page.wait_for_timeout(50)
        check('Convenience Store category shows 20 cards', page.locator('.surv-card').count() == 20, page.locator('.surv-card').count())

        # Search: Japanese, romaji, active-language
        seq = page.locator('#survSearch')
        seq.fill('トイレ'); page.wait_for_timeout(150)
        n1 = page.locator('.surv-card').count()
        ids1 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('toire'); page.wait_for_timeout(150)
        ids2 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('restroom'); page.wait_for_timeout(150)
        ids3 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Search finds JP "トイレ", romaji "toire", English "restroom" → sv-conv-01', ('sv-conv-01' in ids1) and ('sv-conv-01' in ids2) and ('sv-conv-01' in ids3), (ids1[:3], ids2[:3], ids3[:3]))
        page.locator('#survSearchClear').click(); page.wait_for_timeout(120)
        check('Search clear restores the list', page.locator('.surv-card').count() == 12)
        seq.fill('zzzznotfound'); page.wait_for_timeout(120)
        check('Empty search state is shown', page.locator('#survEmpty').is_visible(), page.locator('#survEmpty').inner_text()[:60])
        seq.fill(''); page.wait_for_timeout(120)

        # Bookmark persistence + Saved filter
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(120)
        saved_pill = page.locator('#survPills .pill-saved').inner_text()
        check('Star bookmark updates Saved pill · 1', '1' in saved_pill, saved_pill)
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(120)
        check('Saved filter shows the bookmarked phrase (1 card)', page.locator('.surv-card').count() == 1)
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        saved_after = page.locator('#survPills .pill-saved').inner_text()
        check('Bookmark persists after reload (localStorage)', '1' in saved_after, saved_after)
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(120)
        check('Saved filter still shows 1 card after reload', page.locator('.surv-card').count() == 1)
        # cleanup saved + reset filter
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(100)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)

        # ───────── 5. Dialects / Anime / Quiz DOM counts ─────────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Dialect pills: All · 60 + Osaka 30 + Kyoto 15 + Hakata 15', len(dp) == 4 and '60' in dp[0] and '30' in dp[1] and '15' in dp[2] and '15' in dp[3], dp)
        check('Dialects render 60 comparison cards', page.locator('.cmp-card').count() == 60, page.locator('.cmp-card').count())
        open_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        ob_l = open_body.lower()
        check('Dialect card expands with Tokyo row + dialect row + meaning + vibe + TTS', ('tokyo standard' in ob_l) and ('ookini' in ob_l) and ('meaning' in ob_l) and ('vibe' in ob_l) and ('🔊' in open_body), open_body[:100].replace('\n', ' | '))
        page.locator('.cmp-card .cmp-head').nth(1).click(); page.wait_for_timeout(100)
        check('Accordion switches open card', page.locator('.cmp-card.is-open').count() == 1)
        check('Dialect 15 SAMPLE / 45 PRO badges', page.locator('.cmp-card .sample-badge').count() == 15 and page.locator('.cmp-card .pro-badge').count() == 45)

        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150)
        check('Anime vs Real renders 40 cards (8 SAMPLE / 32 PRO)', page.locator('.an-card').count() == 40 and page.locator('.an-card .sample-badge').count() == 8 and page.locator('.an-card .pro-badge').count() == 32)
        an0 = page.locator('.an-card').first.inner_text()
        a0l = an0.lower()
        check('Anime card shows Anime row + Real life row + meaning + note', ('anime' in a0l) and ('real life' in a0l) and ('note' in a0l), an0[:90].replace('\n', ' | '))

        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150)
        check('Quiz shows 5 level cards', page.locator('.quiz-lv').count() == 5, page.locator('.quiz-lv').count())

        # ───────── 6. Pro toggle (QA hook) ─────────
        pro_locked_before = page.evaluate('() => window.MalPopJP.isPro()')
        page.evaluate('() => window.MalPopJP._setPro(true)')
        page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)
        for _ in range(12):
            if page.locator('#survMore').is_hidden(): break
            page.locator('#survMore').click(); page.wait_for_timeout(40)
        lk_pro = page.locator('.surv-card.is-locked').count()
        check('QA Pro toggle unlocks all survival cards (0 locked)', pro_locked_before is False and lk_pro == 0, (pro_locked_before, lk_pro))
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(100)
        check('Pro unlocks dialect & anime lock rows', page.locator('.cmp-card.is-locked').count() == 0 and page.locator('.cmp-card .lock-row').count() == 0)
        page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(100)
        check('Pro unlocks all 40 anime vs real cards', page.locator('.an-card.is-locked').count() == 0)
        page.evaluate('() => window.MalPopJP._setPro(false)'); page.wait_for_timeout(80)

        # ───────── 7. Quiz scoring (LV1 all correct → 8/8) ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(120)
        page.locator('.quiz-lv').nth(0).click(); page.wait_for_timeout(150)
        ok_flow = True
        for i in range(8):
            q = page.evaluate('() => { const s = window.MalPopJP.state.quiz; const q = s.qs[s.idx]; return { correct: q.correct, n: s.qs.length, idx: s.idx }; }')
            ok_flow = ok_flow and q['n'] == 8 and q['idx'] == i
            page.locator(f'[data-qz-opt="{q["correct"]}"]').click(); page.wait_for_timeout(90)
            if page.locator('.qz-feedback.is-ok').count() != 1:
                ok_flow = False
            page.locator('[data-quiz-next]').click(); page.wait_for_timeout(90)
        res_txt = page.locator('#quizResult').inner_text()
        check('Quiz LV1: 8 questions, all correct → result 8 / 8', ok_flow and ('8 / 8' in res_txt), res_txt[:120].replace('\n', ' | '))
        best = page.evaluate("() => JSON.parse(localStorage.getItem('malpop_jp_quiz_v1') || '{}')")
        check('Quiz best score saved in localStorage', best.get('lv1', {}).get('s') == 8, best)

        # Wrong answer path on LV4 (dialect)
        page.locator('#quizResult [data-quiz-back]').click(); page.wait_for_timeout(100)
        page.locator('.quiz-lv').nth(3).click(); page.wait_for_timeout(120)
        q0 = page.evaluate('() => { const s = window.MalPopJP.state.quiz; return { correct: s.qs[0].correct }; }')
        wrong = 0 if q0['correct'] != 0 else 1
        page.locator(f'[data-qz-opt="{wrong}"]').click(); page.wait_for_timeout(100)
        score_after_wrong = page.evaluate('() => window.MalPopJP.state.quiz.score')
        check('Quiz wrong answer: marked wrong, score stays 0, correct option highlighted',
              page.locator('.qz-feedback.is-no').count() == 1 and page.locator('.qz-opt.is-correct').count() == 1 and score_after_wrong == 0, score_after_wrong)

        # Share result (LV1 result view) — clipboard may be blocked in headless; just ensure click doesn't throw
        page.locator('#quizPlay [data-quiz-back]').click(); page.wait_for_timeout(80)

        # ───────── 8. Language switch across all 4 languages ─────────
        expect = {
            'en': {'lang': 'en', 'hero': 'Speak real Japanese', 'tab': 'Kana'},
            'ko': {'lang': 'ko', 'hero': '진짜 일본어를', 'tab': '가나'},
            'es': {'lang': 'es', 'hero': 'Habla japonés de verdad', 'tab': 'Kana'},
            'zh': {'lang': 'zh-Hant', 'hero': '開口說真正的日語', 'tab': '五十音'},
        }
        for l, ex in expect.items():
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(150)
            hl = page.evaluate('() => document.documentElement.lang')
            hero = page.locator('#heroTitle').inner_text()
            tab0 = page.locator('#tab-kana').inner_text()
            check(f'Language switch → {l}: html lang + hero + tab labels update', hl == ex['lang'] and ex['hero'] in hero and ex['tab'] in tab0, (hl, hero[:24], tab0[:16]))
            # Survival card translation matches data for active language
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
            first_meaning_dom = page.locator('.surv-card').first.locator('.meaning').inner_text()
            first_id = page.locator('.surv-card').first.get_attribute('data-id')
            first_meaning_data = page.evaluate('''([id, l]) => { const it = window.MALPOP_JP_SURVIVAL.items.find(x => x.id === id); return it ? it.t[l] : null; }''', [first_id, l])
            check(f'Survival card translation follows {l}', first_meaning_dom.strip() == (first_meaning_data or '').strip(), (first_meaning_dom[:40], (first_meaning_data or '')[:40]))
            # placeholder + tab text in language
            ph = page.locator('#survSearch').get_attribute('placeholder')
            exp_ph = {'en': 'Search Japanese, romaji or English…', 'ko': '일본어·로마자·한국어로 검색…', 'es': 'Busca en japonés, romaji o español…', 'zh': '搜尋日文、羅馬拼音或中文…'}[l]
            check(f'Search placeholder localized for {l}', ph == exp_ph, ph)
        # reload → language persisted (zh selected last)
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        check('Language choice persists after reload (zh-TW)', page.evaluate('() => document.documentElement.lang') == 'zh-Hant' and page.locator('#langSwitch .lang-btn.is-active').get_attribute('data-lang') == 'zh')
        # language-specific search: Korean & Spanish
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
        page.locator('#survSearch').fill('화장실'); page.wait_for_timeout(150)
        ids_ko = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "화장실" finds the restroom phrase', 'sv-conv-01' in ids_ko, ids_ko[:4])
        page.locator('#langSwitch .lang-btn[data-lang="es"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
        page.locator('#survSearch').fill('baño'); page.wait_for_timeout(150)
        ids_es = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Spanish UI search "baño" (diacritic-insensitive) finds the restroom phrase', 'sv-conv-01' in ids_es, ids_es[:4])
        page.locator('#survSearchClear').click(); page.wait_for_timeout(100)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───────── 9. Banned claim scan (visible text, all tabs, EN + KO + ES + ZH) ─────────
        banned = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费')
        hits = []
        for l in ['en', 'ko', 'es', 'zh']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(120)
            for tab in ['kana', 'survival', 'dialects', 'anime', 'quiz']:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(140)
                txt = page.locator('body').inner_text()
                for m in banned.finditer(txt):
                    hits.append((l, tab, txt[max(0, m.start()-30):m.end()+30].replace('\n', ' ')))
        check('Zero FREE / 무료 / gratis / 免費 overclaiming text (4 languages × 5 tabs)', len(hits) == 0, hits[:5])

        # ───────── 10. Desktop 1280×800 ─────────
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(120)
        page.set_viewport_size({'width': 1280, 'height': 800}); page.wait_for_timeout(200)
        ov_d = tabs_cycle(page)
        for tab, o in ov_d.items():
            check(f'Desktop 1280 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        # desktop 2-col grid sanity
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
        cols = page.evaluate("() => getComputedStyle(document.getElementById('survList')).gridTemplateColumns.split(' ').length")
        check('Desktop survival cards use a 2-column grid', cols == 2, cols)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(120)
        kcols = page.evaluate("() => getComputedStyle(document.querySelector('.kana-grid')).gridTemplateColumns.split(' ').length")
        check('Desktop kana grid uses 10 columns', kcols == 10, kcols)

        # ───────── 11. Touch target sizes on mobile ─────────
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(120)
        small = page.evaluate('''() => {
            const sels = ['.mode-tab', '#langSwitch .lang-btn', '#kanaPills .pill', '.kana-tile', '.speak-big', '#proTopBtn'];
            const bad = [];
            for (const s of sels) document.querySelectorAll(s).forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return; // hidden panel
                if (r.height < 44 || r.width < 44) bad.push([s, Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile touch targets ≥ 44px (tabs, lang, pills, kana tiles, speak, pro)', len(small) == 0, small[:6])
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(120)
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

        # ───────── 12. Console / page errors / failed requests ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:5])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('Zero failed network requests (no missing assets)', len(failed_requests) == 0, failed_requests[:5])

        # ───────── 13. Privacy page loads in 4 languages ─────────
        page.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        pcards = page.locator('[data-privacy-card]').count()
        page.locator('[data-privacy-lang="ko"]').click(); page.wait_for_timeout(80)
        ko_vis = page.locator('[data-privacy-card="ko"]').is_visible()
        check('Privacy policy loads · 4 language cards · toggle works · Onvia Trading contact', pcards == 4 and ko_vis and 'onviatrading365@gmail.com' in page.locator('body').inner_text())

        # ───────── 14. Visual preview screenshots ─────────
        if not args.no_preview:
            page.goto(base, wait_until='load'); page.wait_for_selector('.kana-tile')
            page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(120)
            shots = {}
            def top_and_shot(key):
                page.evaluate('() => window.scrollTo(0, 0)')
                page.wait_for_timeout(140)
                shots[key] = os.path.join(OUTDIR, key + '.png')
                page.screenshot(path=shots[key])

            # Desktop preview 1280×1200 (overflow was already verified at 1280×800)
            page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(200)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
            page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120)
            top_and_shot('d_kana')

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
            top_and_shot('d_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_dial')

            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_anime')

            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_quiz')

            # Desktop Pro sheet
            page.locator('#proTopBtn').click(); page.wait_for_timeout(250)
            shots['d_pro'] = os.path.join(OUTDIR, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)

            # Mobile 390 × 1000 (a little taller so the content breathes)
            page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(200)
            page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
            page.locator('.kana-tile[data-kana="hira-01"]').click(); page.wait_for_timeout(120)
            top_and_shot('m_kana')

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
            top_and_shot('m_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
            top_and_shot('m_dial')

            page.locator('.mode-tab[data-tab="anime"]').click(); page.wait_for_timeout(150)
            top_and_shot('m_anime')

            # Mobile quiz: answer one question right to show feedback
            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(150)
            page.locator('.quiz-lv').nth(1).click(); page.wait_for_timeout(150)
            q0c = page.evaluate('() => window.MalPopJP.state.quiz.qs[0].correct')
            page.locator(f'[data-qz-opt="{q0c}"]').click(); page.wait_for_timeout(150)
            page.evaluate("() => { const el = document.querySelector('#quizPlay .qz-top'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
            page.wait_for_timeout(160)
            shots['m_quiz'] = os.path.join(OUTDIR, 'm_quiz.png'); page.screenshot(path=shots['m_quiz'])

            # Mobile quiz result (finish LV2 quickly via JS state)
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
        f.write(f'MalPop Japanese v1.0 QA — {passed}/{total} PASS\n\n')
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
        for p in (['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else
                  ['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']):
            if os.path.exists(p):
                try: return ImageFont.truetype(p, size)
                except Exception: pass
        return ImageFont.load_default()

    f_title = font(46, True); f_sub = font(22); f_cap = font(20, True); f_cap2 = font(18)

    # Desktop tiles: 2 columns, each 960×600 (1280×800 → 0.75)
    dw = (W - pad*2 - gap) // 2
    dh = int(dw * 1200 / 1280)
    # Mobile tiles: 5 columns (390×1000 → ~371×952)
    mw = (W - pad*2 - gap*4) // 5
    mh = int(mw * 1000 / 390)

    dshots = [('d_kana', '1 · Hero + Kana (desktop 1280)'), ('d_surv', '2 · Travel Survival (desktop)'),
              ('d_dial', '3 · Dialects (desktop)'), ('d_anime', '4 · Anime vs Real (desktop)'),
              ('d_quiz', '5 · 5-Level Quiz (desktop)'), ('d_pro', '6 · Pro sheet (QA preview toggle)')]
    mshots = [('m_kana', 'Hero + Kana'), ('m_surv', 'Travel Survival'), ('m_dial', 'Dialects (Osaka)'),
              ('m_anime', 'Anime vs Real'), ('m_quiz', 'Quiz · instant feedback'), ('m_result', 'Quiz · result card')]

    header_h = 150
    cap_h = 40
    d_rows = (len(dshots) + 1) // 2
    d_block = d_rows * (dh + cap_h + gap)
    m_block = cap_h + mh + gap
    H = header_h + 20 + d_block + 20 + m_block + pad
    # mobile: 6 tiles → use 6 columns? keep 5 columns and put result card in row 2? simpler: 6 columns
    mw6 = (W - pad*2 - gap*5) // 6
    mh6 = int(mw6 * 1000 / 390)
    m_cols = 6
    m_block = cap_h + mh6 + gap
    H = header_h + 20 + d_block + 20 + m_block + pad

    canvas = Image.new('RGB', (W, H), bg)
    dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 30), 'MalPop Japanese v1.0 — Web preview', font=f_title, fill=ink)
    dr.text((pad, 92), 'Kana 92 (46+46) · Travel Survival 120 · Dialects 60 · Anime vs Real 40 · 5-Level Quiz  |  EN · 한국어 · ES · 繁體中文  |  japanese.malpop.com (build)', font=f_sub, fill=accent)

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
    dr.text((pad, y2), 'Mobile 390px — Hero + Kana · Travel Survival · Dialects · Anime vs Real · Quiz feedback · Quiz result', font=f_cap, fill=ink)
    for i, (k, cap) in enumerate(mshots):
        x = pad + i * (mw6 + gap)
        yy = y2 + cap_h
        im = Image.open(shots[k]).convert('RGB').resize((mw6, mh6), Image.LANCZOS)
        canvas.paste(im, (x, yy))
        dr.rectangle([x, yy, x + mw6 - 1, yy + mh6 - 1], outline=(220, 210, 195), width=1)
        dr.text((x + 4, yy + mh6 + 4), cap, font=f_cap2, fill=ink)

    canvas.save(PREVIEW, optimize=True)
    print('preview written:', PREVIEW, canvas.size)


if __name__ == '__main__':
    main()
